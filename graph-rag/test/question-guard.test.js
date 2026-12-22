// The guard on workers' questions (question-guard.js): a worker reads as the top, its question goes to a writer who may
// stand lower. Everything here is invented. The fakes hand facts (rows, nodes, homes); what is refused is the code's.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { findText, giveAccount, holdPiece, keepPiece, resolveName } from "../src/filing.js";
import { parsePositionMap } from "../src/positions.js";
import { hintIn, matches, plainQuestion, watchWorkerReads } from "../src/question-guard.js";

const map = parsePositionMap(JSON.parse(readFileSync(new URL("./fixtures/positions.json", import.meta.url), "utf8")));
const NOTE = "Diep is back on CNC 5 from Monday. Her lifting limit is cleared.";
const PEOPLE = [
  { Employee: 1042, First_Name: "Diep", Last_Name: "Nguyen", Status: "Active", Hourly_Rate: 24 },
  { Employee: 1077, First_Name: "Diep", Last_Name: "Nguyen", Status: "Inactive", Hourly_Rate: 21.5 },
];
const identity = { user: "admin/agent:w1", role: { kind: "worker", job: "11111111-2222-4333-8444-555555555555", entry: "#71:3" } };

/** a job for a note at the floor by bob; dbo_Employee is above him (its class sits at the top), dbo_Job is his to read */
function setup({ note = NOTE, position = "floor", home = "floor", nodes = [], stored = null, entries = [], payload = {} } = {}) {
  const h = { questions: [], stored, payload: { record: "doc-1", home, sections: ["#71:3"], rid: "#71:3", ...payload } };
  const db = {
    async adbCommand(sql, _l, p = {}) {
      if (sql.startsWith("INSERT INTO WorkerQuestion")) h.questions.push(p);
      if (sql.startsWith("UPDATE FilingRead")) h.stored = p.reads;
      if (sql.startsWith("UPDATE Job SET payload")) h.payload = JSON.parse(p.p);
      return [];
    },
    async adbQuery(sql, p = {}) {
      if (h.fail?.test(sql)) throw new Error("the database is away");
      if (sql.includes("FROM FilingRead")) return h.stored ? [{ reads: h.stored }] : [];
      if (sql.includes("FROM Job")) return [{ payload: JSON.stringify(h.payload) }];
      if (sql.includes("_kind = 'document'")) return [{ rid: "#70:1", name: "Diep back", _recorded_by: "bob", _record_position: position }];
      if (sql.includes("_norm LIKE")) return nodes.filter((n) => n.label?.toLowerCase().includes(p.v.replaceAll("%", "")));
      const ids = sql.match(/FROM \[([^\]]+)\]/)?.[1].split(",");
      if (ids) return nodes.filter((n) => ids.includes(n.rid));
      if (sql.includes("FROM #80:1 WHERE")) return [{ rid: "#80:1", label: "CNC 5", _homes: ["floor"], _keys: [] }];
      return [];
    },
  };
  h.log = [...entries];
  let n = 0;
  h.env = {
    db,
    positions: map,
    store: {
      async insertEntry(e) { h.log.push(structuredClone(e)); return e; },
      async entries(f = {}) { return h.log.filter((e) => Object.entries(f).every(([k, v]) => v === undefined || e[k] === v)); },
      async annotateEntry(id, { account }) { h.log.find((e) => e.id === id).account = account; },
    },
    classes: { get: async () => null },
    sectionText: async () => note,
    systems: async () => ["mssql"],
    connectionHome: () => undefined,
    classesForTable: async (t) => [{ key: "x", home: t === "mssql:dbo_Employee" ? "org" : "floor" }],
    searchRows: async ({ table }) => {
      const rows = table === "dbo_Employee" ? PEOPLE : [{ Job: 3260455, Customer: "Brask Tooling", Status: "Active" }];
      return { status: "ambiguous", rows: rows.map((row) => ({ key: `mssql:${table}:1`, row })), matched: rows.length };
    },
    findRows: async () => ({ status: "ok", rows: PEOPLE }),
    now: () => `2026-12-22T00:00:${String(n++).padStart(2, "0")}.000Z`,
  };
  h.readPeople = () => findText({ table: "mssql:dbo_Employee", text: "diep" }, identity, h.env);
  h.hold = (question, piece = "Diep is back on CNC 5") => holdPiece({ section: "#71:3", piece, question, table: "mssql:dbo_Employee" }, identity, h.env);
  return h;
}

test("a hidden surname, employee number or pay figure in a question is refused, and nobody is asked", async () => {
  const h = setup();
  await h.readPeople();
  await assert.rejects(h.hold("Which Diep Nguyen on our employee records does it concern?"), (e) => e.refused && /own words/.test(e.message));
  const more = setup();
  await more.readPeople();
  await assert.rejects(more.hold("Is this employee 1042?"), /Not held/);
  const pay = setup();
  await pay.readPeople();
  await assert.rejects(pay.hold("Is this the Diep who earns $24 an hour?"), /Not held/);
  assert.deepEqual([h, more, pay].map((x) => [x.questions.length, x.log.length]), [[0, 0], [0, 0], [0, 0]]);
});

test("the piece is shown to the writer too, so a hidden name in it is refused as well", async () => {
  const h = setup();
  await h.readPeople();
  await assert.rejects(h.hold("Who is this about?", "Diep Nguyen is back on CNC 5"), /Not held/);
});

test("a name in the note passes, whatever hidden record also carries it", async () => {
  const plain = setup();
  await plain.readPeople();
  assert.equal((await plain.hold("Who is Diep? Please give the full name.")).outcome, "held");
  assert.equal(plain.questions[0].q, "Who is Diep? Please give the full name.");
  const named = setup({ note: "Diep Nguyen is back on CNC 5." });
  await named.readPeople();
  assert.equal((await named.hold("Do you mean Diep Nguyen of the day shift?")).outcome, "held");
});

test("what the writer can see is not hidden: a table they may read, an instance homed where they stand", async () => {
  const h = setup();
  await h.readPeople();
  await findText({ table: "mssql:dbo_Job", text: "brask" }, identity, h.env);
  assert.equal((await h.hold("Is it the Brask Tooling job, 3260455?")).outcome, "held");
  const known = setup({ nodes: [{ rid: "#80:7", _kind: "thing", label: "Nguyen", _homes: ["floor"] }] });
  await known.readPeople();
  assert.equal((await known.hold("Did Nguyen say so?")).outcome, "held", "an instance the writer sees carries the name");
  await assert.rejects(known.hold("Is it Diep Nguyen?"), /Not held/, "the full name is still only in the hidden rows");
});

test("a hint that tells hidden candidates apart is refused; the same words about things the writer sees pass", async () => {
  const h = setup();
  await h.readPeople();
  await assert.rejects(h.hold("Which Diep does this note mean — the one currently active, or the inactive one?"), /how many records there are/);
  await assert.rejects(h.hold("There are two people called Diep. Which one?"), /how many records there are/);
  // what gwnext showed on 2026-12-22: no value, but it says what the hidden record lacks
  const lacks = setup();
  await lacks.readPeople();
  await assert.rejects(lacks.hold("Diep's pay rate is not yet set in the employee system. Should it be entered as this record says?"), /what a system/);
  const seen = [{ p: ["hyster forklift"], n: ["hyster"] }];
  assert.equal(hintIn("We have two forklifts on record, a Hyster and a Toyota. Which one?", "the forklift has a fraying chain", [{ n: ["diep"] }], seen), null);
});

test("what matching can't catch, on record: a plain question that only implies there is more than one, or a paraphrase", async () => {
  const h = setup();
  await h.readPeople();
  assert.equal((await h.hold("Has her pay been raised since she was let go?", "her pay")).outcome, "held");
  assert.equal((await h.hold("Which Diep do you mean?")).outcome, "held");
});

test("after two refusals of a piece the third is held with a question built from the note's own words", async () => {
  const h = setup();
  await h.readPeople();
  for (let i = 0; i < 2; i++) await assert.rejects(h.hold("Is it Diep Nguyen?"), /Not held/);
  const r = await h.hold("Which Nguyen is it?");
  assert.equal(r.outcome, "held");
  assert.equal(h.questions.length, 1);
  assert.equal(h.questions[0].q, plainQuestion("Diep is back on CNC 5"));
  assert.match(h.log[0].reason, /built by code/);
  // a piece that carries the name itself falls back to the note's text
  const p = setup();
  await p.readPeople();
  for (let i = 0; i < 2; i++) await assert.rejects(p.hold("Who?????", "Diep Nguyen is back"), /Not held/);
  await p.hold("Who?????", "Diep Nguyen is back");
  assert.equal(p.log[0].piece, NOTE);
  assert.ok(!/nguyen/i.test(JSON.stringify([p.questions, p.log])), "nothing written for the writer carries the name");
});

test("a refused hold the worker never sends again is held when it gives its account; one it settled is not held twice", async () => {
  const h = setup();
  await h.readPeople();
  await assert.rejects(h.hold("Is it Diep Nguyen?"), /Not held/);
  await giveAccount({ pieces: [] }, identity, h.env);
  assert.deepEqual(h.questions.map((q) => q.q), [plainQuestion("Diep is back on CNC 5")]);
  const again = setup();
  await again.readPeople();
  await assert.rejects(again.hold("Is it Diep Nguyen?"), /Not held/);
  await again.hold("Who is this about?");
  await giveAccount({ pieces: [{ entry: again.log[0].id, said: "asked" }] }, identity, again.env);
  assert.equal(again.questions.length, 1);
});

test("nothing changes when the worker reads as the writer (WORKER_AUDIENCE=writer), or the writer stands at the top", async (t) => {
  const top = setup({ position: "org", home: "org" });
  await top.readPeople();
  assert.equal((await top.hold("Is it Diep Nguyen, the active one?")).outcome, "held");
  assert.equal(top.stored, null, "nothing is remembered");
  const was = process.env.WORKER_AUDIENCE;
  process.env.WORKER_AUDIENCE = "writer";
  t.after(() => (was === undefined ? delete process.env.WORKER_AUDIENCE : (process.env.WORKER_AUDIENCE = was)));
  const h = setup();
  assert.equal((await h.hold("Is it Diep Nguyen, the active one?")).outcome, "held");
  assert.equal(h.questions[0].q, "Is it Diep Nguyen, the active one?");
  assert.equal(h.stored, null);
});

test("a note the check raised above its writer is still guarded: the question goes to the writer", async () => {
  const h = setup({ home: "org", position: "floor" });
  await h.readPeople();
  await assert.rejects(h.hold("Is it Diep Nguyen?"), /Not held/);
});

test("graph nodes a tool shows are remembered: an instance and a note above the writer are hidden, the writer's own note is not", async () => {
  const nodes = [
    { rid: "#80:9", _kind: "thing", label: "Tomas Reyes", _homes: ["org"] },
    { rid: "#71:8", _kind: "section", _home: "org", _doc_id: "doc-8", text_identity: "We will let Traernax Lindqvist go in March, code QX77." },
    { rid: "#71:9", _kind: "section", _home: "org", _doc_id: "doc-9", _written_by: "bob", text_identity: "The new press comes from Ondreval." },
  ];
  const ask = async (q) => {
    const h = setup({ nodes });
    const tools = {};
    const server = watchWorkerReads({ tool: (name, ...rest) => (tools[name] = rest.at(-1)) }, identity, async () => ({ env: h.env, ctx: { job: identity.role.job, record: "doc-1", sections: ["#71:3"], home: "floor", recorder: { person: "bob", position: "floor" } } }));
    server.tool("search_graph", "d", {}, async () => ({ content: [{ type: "text", text: JSON.stringify({ nodes: [{ id: "#80:9" }, { id: "#71:8" }, { id: "#71:9" }] }) }] }));
    await tools.search_graph({});
    return h.hold(q);
  };
  await assert.rejects(ask("Does Reyes cover for her?"), /Not held/);
  await assert.rejects(ask("Is this about Lindqvist?"), /Not held/);
  await assert.rejects(ask("Is this under QX77?"), /Not held/);
  assert.equal((await ask("Is this the press from Ondreval?")).outcome, "held");
});

test("the memory outlives the process; a job that filed before there was one, or whose memory can't be read, asks by code only", async () => {
  const h = setup();
  await h.readPeople();
  const later = setup({ stored: h.stored, entries: [{ id: "e0", worker: identity.role.job, record: "doc-1", home: "floor", outcome: "kept" }] });
  await assert.rejects(later.hold("Is it Diep Nguyen?"), /Not held/);
  const old = setup({ entries: [{ id: "e0", worker: identity.role.job, record: "doc-1", home: "floor", outcome: "kept" }] });
  assert.equal((await old.hold("Is it Diep Nguyen?")).outcome, "held");
  assert.equal(old.questions[0].q, plainQuestion(NOTE));
  const down = setup();
  down.fail = /FilingRead/;
  assert.equal((await down.hold("Is it Diep Nguyen?")).outcome, "held");
  assert.equal(down.questions[0].q, plainQuestion(NOTE));
});

test("a worker whose first call files a piece is not taken for one from before the guard", async () => {
  const h = setup();
  const tools = {};
  const server = watchWorkerReads({ tool: (name, ...rest) => (tools[name] = rest.at(-1)) }, identity, async () => ({ env: h.env, ctx: { job: identity.role.job, record: "doc-1", sections: ["#71:3"], home: "floor", recorder: { person: "bob", position: "floor" } } }));
  server.tool("keep_piece", "d", {}, async (a) => ({ content: [{ type: "text", text: JSON.stringify(await keepPiece(a, identity, h.env)) }] }));
  await tools.keep_piece({ section: "#71:3", piece: "CNC 5 is staffed", instances: ["#80:1"] }).catch(() => {});
  assert.equal((await h.hold("Who is Diep?")).outcome, "held");
  assert.equal(h.questions[0].q, "Who is Diep?");
});

test("what is logged of a refusal is a count and a kind, never the value", async (t) => {
  const lines = [];
  t.mock.method(console, "log", (...a) => lines.push(a.join(" ")));
  const h = setup();
  await h.readPeople();
  await assert.rejects(h.hold("Is it Diep Nguyen, number 1042?"));
  const mine = lines.filter((l) => l.includes("question guard"));
  assert.equal(mine.length, 1);
  assert.match(mine[0], /refused a question, 1 of 2: 2 names, 1 number/);
  assert.ok(!/nguyen|1042/i.test(mine[0]));
});

test("thresholds: short words, two-digit numbers, years and ordinary words match nothing; a surname that is an ordinary word only when written as a name", () => {
  const hidden = [{ n: ["long"], c: [], d: ["1042"], p: ["kim li"] }];
  assert.deepEqual(matches("How long will it take? Is it 42, or in 2026?", "", hidden, []), []);
  assert.deepEqual(matches("Did Long say so?", "", hidden, []).map((m) => m.value), ["long"]);
  assert.deepEqual(matches("Was it Kim Li?", "", hidden, []).map((m) => m.value), ["kim li"]);
  assert.ok(resolveName);
});
