// The guard on what a filing worker writes (write-guard.js): it reads as the top, and what it writes is read by people who
// may stand lower. Everything here is invented. The fakes hand facts (rows, nodes, homes); what is refused is the code's.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { findText } from "../src/filing.js";
import { parsePositionMap } from "../src/positions.js";
import { guardText, matches, openMemory, readAbove, setWriteGuard, watchWorkerReads } from "../src/write-guard.js";

const map = parsePositionMap(JSON.parse(readFileSync(new URL("./fixtures/positions.json", import.meta.url), "utf8")));
const NOTE = "Diep is back on CNC 5 from Monday. Her lifting limit is cleared.";
const PEOPLE = [
  { Employee: 1042, First_Name: "Diep", Last_Name: "Nguyen", Status: "Active", Hourly_Rate: 24 },
  { Employee: 1077, First_Name: "Diep", Last_Name: "Nguyen", Status: "Inactive", Hourly_Rate: 21.5 },
];
const identity = { user: "admin/agent:w1", role: { kind: "worker", job: "11111111-2222-4333-8444-555555555555", entry: "#71:3" } };


const ctx = (over = {}) => ({ job: identity.role.job, record: "doc-1", sections: ["#71:3"], home: "floor", recorder: { person: "bob", position: "floor" }, ...over });

/** a job for a note at the floor by bob; dbo_Employee is above him (its class sits at the top), dbo_Job is his to read */
async function setup({ note = NOTE, position = "floor", home = "floor", nodes = [], opened = true, stored = null } = {}) {
  setWriteGuard(true);
  const h = { stored, refused: [], ctx: ctx({ home, recorder: { person: "bob", position } }) };
  const db = {
    async adbCommand(sql, _l, p = {}) {
      if (/FilingRead/.test(sql)) h.stored = p.reads;
      return [];
    },
    async adbQuery(sql, p = {}) {
      if (h.fail?.test(sql)) throw new Error("the database is away");
      if (sql.includes("FROM FilingRead")) return h.stored ? [{ job: p.job, reads: h.stored }] : [];
      if (sql.includes("FROM Job")) return [{ payload: JSON.stringify({ record: "doc-1", home, sections: ["#71:3"], rid: "#71:3" }) }];
      if (sql.includes("_kind = 'document'")) return [{ rid: "#70:1", name: "Diep back", _home: home, _recorded_by: "bob", _record_position: position }];
      if (sql.includes("_norm LIKE")) return nodes.filter((n) => n.label?.toLowerCase().includes(p.v.replaceAll("%", "")));
      const ids = sql.match(/FROM \[([^\]]+)\]/)?.[1].split(",");
      if (ids) return nodes.filter((n) => ids.includes(n.rid));
      return [];
    },
  };
  h.db = db;
  h.env = {
    db,
    positions: map,
    refusedWrite: async (_ctx, w) => void h.refused.push(w),
    classes: { get: async () => null },
    sectionText: async () => note,
    systems: async () => ["mssql"],
    connectionHome: () => "floor",
    classesForTable: async (t) => [{ key: "x", home: t === "mssql:dbo_Employee" ? "org" : "floor" }],
    searchRows: async ({ table }) => {
      const rows = table === "dbo_Employee" ? PEOPLE : [{ Job: 3260455, Customer: "Brask Tooling", Status: "Active" }];
      return { status: "ambiguous", rows: rows.map((row) => ({ key: `mssql:${table}:1`, row })), matched: rows.length };
    },
  };
  if (opened && !stored) await openMemory(db, identity.role.job);
  h.readPeople = () => findText({ table: "mssql:dbo_Employee", text: "diep" }, identity, h.env);
  h.write = (text, opts) => guardText(h.env, h.ctx, text, "the relationship's words", opts);
  return h;
}

test("a hidden surname, employee number or pay figure in what a worker writes is refused, and says to say it without", async () => {
  const h = await setup();
  await h.readPeople();
  await assert.rejects(h.write("is about Diep Nguyen"), (e) => e.refused && /^Not written: the relationship's words/.test(e.message) && /in the note's own words/.test(e.message));
  await assert.rejects(h.write("is employee 1042"), /Not written/);
  await assert.rejects(h.write("earns $24 an hour"), /Not written/);
  assert.equal(h.refused.length, 3, "each refusal is counted on the job");
  assert.doesNotMatch(JSON.stringify(h.refused), /nguyen|1042/i, "without the value");
  await h.write("is back on CNC 5 from Monday");
});

test("a name in the note passes, whatever hidden record also carries it", async () => {
  const h = await setup({ note: "Diep Nguyen is back on CNC 5." });
  await h.readPeople();
  await h.write("Diep Nguyen runs CNC 5");
});

test("what the reader can see is not hidden: a table they may read, an instance homed where they stand", async () => {
  const h = await setup();
  await h.readPeople();
  await findText({ table: "mssql:dbo_Job", text: "brask" }, identity, h.env);
  await h.write("runs the Brask Tooling job 3260455");
  const known = await setup({ nodes: [{ rid: "#80:7", _kind: "thing", label: "Nguyen", _homes: ["floor"] }] });
  await known.readPeople();
  await known.write("works with Nguyen");
  await assert.rejects(known.write("works with Diep Nguyen"), /Not written/, "the full name is still only in the hidden rows");
});

test("the earlier text of a note being changed counts as its own words", async () => {
  const h = await setup();
  await h.readPeople();
  await h.write("Diep Nguyen is off CNC 5.", { own: "Diep Nguyen is on CNC 5." });
});

test("the closing words are kept back once the worker was shown anything the note's readers can't see, whatever they say", async () => {
  const h = await setup();
  assert.equal(await readAbove(h.env, h.ctx), false, "nothing read yet");
  await h.readPeople();
  assert.equal(await readAbove(h.env, h.ctx), true);
  const lost = await setup({ opened: false });
  assert.equal(await readAbove(lost.env, lost.ctx), true, "nothing says what it read");
  const top = await setup({ position: "org", home: "org" });
  await top.readPeople();
  assert.equal(await readAbove(top.env, top.ctx), false, "at the top there is nothing above");
});

test("a hidden note's title in ordinary words is a name for it", async () => {
  const h = await setup({ nodes: [{ rid: "#71:8", _kind: "section", _home: "org", _doc_id: "doc-8", _doc_title: "Mill replacement plan", text_identity: "We buy another one." }] });
  const tools = {};
  watchWorkerReads({ tool: (name, ...rest) => (tools[name] = rest.at(-1)) }, identity, async () => ({ env: h.env, ctx: h.ctx })).tool("read_note", "d", {}, async () => ({ content: [{ type: "text", text: '{"id":"#71:8"}' }] }));
  await tools.read_note({});
  await assert.rejects(h.write("bears on the mill replacement plan"), /Not written/);
  await h.write("bears on the mill");
});

test("what matching can't catch, on record: a paraphrase", async () => {
  const h = await setup();
  await h.readPeople();
  await h.write("was let go once before");
});

test("nothing is refused when the note's writer and readers stand at the top", async () => {
  const top = await setup({ position: "org", home: "org" });
  await top.readPeople();
  await top.write("is Diep Nguyen, employee 1042");
});

test("a note the check raised above its writer is still guarded: the writer reads it", async () => {
  const h = await setup({ home: "org", position: "floor" });
  await h.readPeople();
  await assert.rejects(h.write("is Diep Nguyen"), /Not written/);
});

test("graph nodes a tool shows are remembered: an instance and a note above the writer are hidden, the writer's own note is not", async () => {
  const nodes = [
    { rid: "#80:9", _kind: "thing", label: "Tomas Reyes", _homes: ["org"] },
    { rid: "#71:8", _kind: "section", _home: "org", _doc_id: "doc-8", text_identity: "We will let Traernax Lindqvist go in March, code QX77." },
    { rid: "#71:9", _kind: "section", _home: "org", _doc_id: "doc-9", _written_by: "bob", text_identity: "The new press comes from Ondreval." },
  ];
  const h = await setup({ nodes });
  const tools = {};
  const server = watchWorkerReads({ tool: (name, ...rest) => (tools[name] = rest.at(-1)) }, identity, async () => ({ env: h.env, ctx: h.ctx }));
  server.tool("search_graph", "d", {}, async () => ({ content: [{ type: "text", text: JSON.stringify({ nodes: [{ id: "#80:9" }, { id: "#71:8" }, { id: "#71:9" }] }) }] }));
  await tools.search_graph({});
  await assert.rejects(h.write("covers for Reyes"), /Not written/);
  await assert.rejects(h.write("replaces Lindqvist"), /Not written/);
  await assert.rejects(h.write("goes under QX77"), /Not written/);
  // seen by the writer, who wrote it, but not by the others at the note's home
  await assert.rejects(h.write("is the press from Ondreval"), /Not written/);
  await h.write("is the press from Ondreval", { readers: [{ positions: ["floor"], person: "bob" }] });
});

test("the memory outlives the process; a job with none, or whose memory can't be read, writes only the note's own names and numbers", async () => {
  const h = await setup();
  await h.readPeople();
  const later = await setup({ stored: h.stored });
  await assert.rejects(later.write("is Diep Nguyen"), /Not written/);
  for (const lost of [await setup({ opened: false }), Object.assign(await setup(), { fail: /FilingRead/ })]) {
    await assert.rejects(lost.write("is Diep Nguyen"), /Not written/);
    await assert.rejects(lost.write("is job 3260455"), /Not written/);
    await lost.write("is back on CNC 5 from Monday");
  }
});

test("a brief can't go out when the memory can't be opened, and a read isn't shown when it can't be stored", async () => {
  const h = await setup({ opened: false });
  h.db.adbCommand = async () => { throw new Error("away"); };
  await assert.rejects(openMemory(h.db, "j9"), /away/);
  await assert.rejects(h.readPeople(), /it isn't shown/);
});

test("thresholds: short words, two-digit numbers, years and ordinary words match nothing; a surname that is an ordinary word only when written as a name", () => {
  const hidden = [{ n: ["long"], c: [], d: ["1042"], p: ["kim li"] }];
  assert.deepEqual(matches("How long will it take? Is it 42, or in 2026?", "", hidden, []), []);
  assert.deepEqual(matches("Did Long say so?", "", hidden, []).map((m) => m.value), ["long"]);
  assert.deepEqual(matches("Was it Kim Li?", "", hidden, []).map((m) => m.value), ["kim li"]);
});

test("the toggle: enforcement off passes guarded text through; on refuses the same text", async () => {
  const h = await setup();
  await h.readPeople();
  setWriteGuard(false);
  await h.write("is about Diep Nguyen").then(
    () => assert.ok(true, "off: no refusal"),
    (e) => assert.fail(`off: should not refuse: ${e.message}`),
  );
  setWriteGuard(true);
  await assert.rejects(h.write("is about Diep Nguyen"), /Not written/, "on: the same text is refused");
  setWriteGuard(false);
  const w = (await import("../src/worker-pool.js")).worker;
  assert.equal(w.writeGuard, false, "the worker policy's default is off");
});
