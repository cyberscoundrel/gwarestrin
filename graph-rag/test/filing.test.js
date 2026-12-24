// Filing a note (filing.js) and the log of source writes (source-log.js), decided in code from facts, never from the
// model. The fakes hand the code facts: a DAB over fake-dab-core.mjs (DAB 2.0.12's answers), an in-memory log, a database
// that answers the few reads filing makes.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { dabTool } from "../e2e/fake-dab-core.mjs";
import { commitRow, describeSource, describeTable, forgetPrimaryKeys, forgetSources, removeAdded, searchRows, tableRows } from "../src/data-entry.js";
import { sourceFor } from "../src/sources.js";
import { tableShape, writable as declaredWritable } from "../src/model/sources.js";
import { createInstance, describeSourceFor, findText, readSourceRow, relateSection, resolveName } from "../src/filing.js";
import { arcadeStore, makeJournal, settleProposals, undoFiled } from "../src/source-log.js";
import { normalizeClass } from "../src/model/classes.js";
import { parsePositionMap } from "../src/positions.js";

/** the November rule (a worker sees only its writer's audience), kept behind WORKER_AUDIENCE=writer (worker-audience.js) */
function writerAudience(t) {
  const was = process.env.WORKER_AUDIENCE;
  process.env.WORKER_AUDIENCE = "writer";
  t.after(() => (was === undefined ? delete process.env.WORKER_AUDIENCE : (process.env.WORKER_AUDIENCE = was)));
}

const read = (f) => JSON.parse(readFileSync(new URL(`./fixtures/${f}`, import.meta.url), "utf8"));
const map = parsePositionMap(read("positions.json"));
const classes = new Map(
  [
    ...read("classes.json").classes,
    { name: "deliveries", parents: ["commitment"], home: "floor", record_table: "mssql:dbo_Job", rows_are_nodes: false },
    { name: "people", parents: ["agent"], home: "floor", record_table: "mssql:dbo_Crew", rows_are_nodes: true },
    // seen on the floor, its table the jobs table, and no entry in the map
    { name: "tools", parents: ["resource"], home: "floor", record_table: "mssql:dbo_Job", rows_are_nodes: false },
    // the reviewer's probe (F-B1): pay sits in an org-level table
    { name: "payroll", parents: ["agent"], home: "org", record_table: "mssql:dbo_Pay", rows_are_nodes: false },
  ].map((c) => {
    const n = normalizeClass(c, { positions: map });
    return [n.key, { ...n, rid: `#40:${n.key.length}` }];
  }),
);

/** a fake DAB over fetch: the read-only endpoint and the write-capable one, or none that answers */
function fakeDab(rows, { down = false } = {}) {
  const tables = {
    dbo_Job: { primaryKey: ["Job"], rows },
    dbo_Crew: { primaryKey: ["Emp"], rows: [{ Emp: "E1", Name: "Diep" }, { Emp: "E2", Name: "Sam" }] },
    // R19: a table that takes new rows, its key made by the source, deletable only to undo an add
    dbo_Equipment: { primaryKey: ["Equipment"], rows: [{ Equipment: "FL-HYSTER", Description: "Hyster forklift" }, { Equipment: "FL-TOYOTA", Description: "Toyota forklift" }] },
    dbo_Maintenance: { primaryKey: ["Maintenance"], identity: true, deletes: true, rows: [{ Maintenance: 1, Work_Center: "CNC 2", Opened: "2026-10-27", Description: "Warm-up runs long", Status: "Open" }, { Maintenance: 2, Work_Center: null, Opened: "2026-09-14", Description: "Annual inspection", Status: "Closed" }] },
  };
  const calls = [];
  const fetch = async (url, init) => {
    if (down) throw new Error("fetch failed: ECONNREFUSED");
    const body = JSON.parse(init.body);
    const reply = (result) => ({ ok: true, status: 200, headers: { get: () => null }, text: async () => JSON.stringify({ jsonrpc: "2.0", id: body.id, result }) });
    if (body.method === "initialize") return reply({ protocolVersion: "2025-03-26" });
    const { name, arguments: args } = body.params;
    calls.push({ url, name, args });
    const write = String(url).includes("write");
    // the write side's identity view: the guard asks it which server and database the write connection holds
    return reply(dabTool(write ? { ...tables, dbo_GwConnectionIdentity: { primaryKey: ["id"], rows: [{ id: 1, server_name: "gwsynth-sql", database_name: "GwSynthMfg", login_name: "gwsynth_write" }] } } : tables, name, args, { write }));
  };
  return { fetch, calls, rows, tables };
}

/** a fake database: the Job and document rows filing reads, OrgPolicy (sources), and every statement it saw */
function fakeDb({ writable = true, payload } = {}) {
  const db = {
    statements: [],
    payload: payload ?? { record: "doc-1", home: "floor", sections: ["#71:3", "#71:4"], rid: "#71:3" },
    pending: new Map(),
    async adbCommand(sql, _lang, params = {}) {
      db.statements.push(sql);
      if (sql.startsWith("UPDATE FilingRead")) db.reads = params.reads;
      if (sql.startsWith("UPDATE Job SET payload")) db.payload = JSON.parse(params.p);
      return [{ count: 1 }];
    },
    async adbQuery(sql, params = {}) {
      // the declaration (model/sources.js): read at the floor's home, written to dbo_Job behind the guard
      if (sql.includes("FROM OrgPolicy")) return sql.includes("'sources'") ? [{ json: JSON.stringify([{ system: "mssql", read: { via: "dab-mcp", url: "http://fake/read", home: db.readHome ?? "floor" }, commit: writable ? { via: "dab-mcp", url: "http://fake/write", tables: [{ name: "dbo_Job", columns: db.jobColumns ?? {} }, { name: "dbo_Maintenance", adds: true, columns: { Status: { values: ["Open", "Closed"] }, Equipment: { references: "dbo_Equipment" } }, required: ["Opened", "Description", "Status"] }], actions: ["create", "update", "delete"], guard: { server: "gwsynth-sql", database: "GwSynthMfg" } } : { via: "none" } }]) }] : [];
      if (sql.includes("FROM Job WHERE id")) return [{ payload: JSON.stringify(db.payload) }];
      if (sql.includes("_kind = 'document'")) return [{ rid: "#70:1", _recorded_by: db.recorder ?? "bob", _record_position: db.position ?? "floor", _recorded_at: "2026-11-09T08:00:00.000Z" }];
      if (sql.includes("FROM FilingRead")) return [{ job: params.job, reads: db.reads ?? JSON.stringify({ items: [], lost: false }) }];
      if (sql.includes("FROM PendingWrite")) return db.pending.has(params.id) ? [db.pending.get(params.id)] : [];
      // R15: a section's own text, and the instances the worker related to it (ABOUT edges)
      if (/FROM #71:\d+ WHERE _kind = 'section'/.test(sql)) return [{ rid: sql.match(/#71:\d+/)[0], _doc_id: "doc-1", _home: "floor", text_identity: `the text of ${sql.match(/#71:\d+/)[0]}` }];
      if (sql.includes("expand(outE('ABOUT'))")) return (db.about ?? {})[sql.match(/FROM (#\d+:\d+)\)/)?.[1]] ?? [];
      if (sql.includes("FROM #80:1 WHERE _kind = 'thing'")) return [{ rid: "#80:1", label: "forklift 2", _homes: ["floor"], _keys: [] }];
      if (sql.includes("FROM #80:9 WHERE _kind = 'thing'")) return [{ rid: "#80:9", label: "the payroll", _homes: ["org"], _keys: [] }];
      // instances by name (resolve_name, and a name where an id is wanted, I-42): db.things [{ rid, norm, _homes }]
      if (sql.includes("_norm = :n")) return (db.things ?? []).filter((t) => t.norm === params.n).map((t) => ({ rid: t.rid, label: t.norm, _homes: t._homes, _keys: [] }));
      return [];
    },
  };
  return db;
}

/** an in-memory log, as source-log.js arcadeStore keeps it */
function memoryStore() {
  const entries = [];
  const match = (row, filter) => Object.entries(filter).every(([k, v]) => v === undefined || k === "limit" || row[k] === v);
  return {
    entries_: entries,
    async insertEntry(e) {
      entries.push(structuredClone(e));
      return e;
    },
    async annotateEntry(id, { account, verdict, undone }) {
      const e = entries.find((x) => x.id === id);
      if (account !== undefined) e.account = account;
      if (verdict !== undefined) e.verdict = verdict;
      if (undone !== undefined) e.undone = undone;
    },
    async entries(filter = {}) {
      return entries.filter((e) => match(e, filter)).map((e) => structuredClone(e));
    },
    attempts_: [],
    async insertAttempt(a) {
      this.attempts_.push(structuredClone(a));
      return a;
    },
    async updateAttempt(id, { status, detail }) {
      Object.assign(this.attempts_.find((a) => a.id === id), { status, detail });
    },
    async attempt(id) {
      const a = this.attempts_.find((x) => x.id === id);
      return a ? structuredClone(a) : null;
    },
    async createAttempts({ system, table }) {
      return this.attempts_.filter((a) => a.action === "create" && a.system === system && a.table === table).map((a) => structuredClone(a));
    },
  };
}

const identity = { user: "admin/agent:w1", role: { kind: "worker", job: "11111111-2222-4333-8444-555555555555", entry: "#71:3" } };

function setup({ rows = [{ Job: 4471, Status: null, Quantity: 500 }, { Job: 4472, Status: "planned", Quantity: 20 }], down = false, writable = true, payload } = {}) {
  forgetSources();
  forgetPrimaryKeys();
  const dab = fakeDab(rows, { down });
  const db = fakeDb({ writable, payload });
  const store = memoryStore();
  let n = 0;
  const h = { found: [], related: [] };
  const env = {
    db,
    store,
    positions: map,
    classes: { get: async (k) => classes.get(String(k).toLowerCase()) ?? null },
    readRow: (key, o = {}) => readSourceRow(key, { db, fetch: dab.fetch, positions: map, ...o }),
    findRows: async (...a) => (h.found.push(a), { status: "ok", rows: [{ Name: "Bob", Pay: 41 }] }),
    // R16: the section's own text (env.texts by rid), and the table's rows from the fake DAB, as the audience reads them
    // R16's undo: the write adapter over the fake DAB; who holds the authority for the class, as an approver must
    commit: (args, o = {}) => commitRow(args, { db, fetch: dab.fetch, journal: makeJournal(env), ...o }),
    removeAdded: (args, o = {}) => removeAdded(args, { db, fetch: dab.fetch, journal: makeJournal(env), ...o }),
    tableShape: async (system, table) => {
      const d = await sourceFor(system, db);
      return { ...tableShape(d, table), adds: declaredWritable(d, table, "create") };
    },
    approverHolds: async (p, person) => {
      if (person !== "bob") throw new Error(`not applied: ${person} doesn't hold the authority the map names for ${p.class}`);
    },
    sectionText: async (rid) => env.texts?.[rid] ?? "Job 4471 is complete.",
    tableRows: (system, table, o = {}) => tableRows({ system, table }, { db, fetch: dab.fetch, positions: map, ...o }),
    classesForTable: async (table) => [...classes.values()].filter((c) => c.record_table === table).map((c) => ({ key: c.key, home: c.home })),
    connectionHome: () => undefined,
    instances: {
      relate: async (args, scope, actor, opts) => (h.related.push({ args, scope, actor, opts }), h.relateAnswer ?? { instance: "#80:1", name: args.name, class: args.class, created: true, related: true }),
    },
    now: () => `2026-11-10T00:00:${String(n++).padStart(2, "0")}.000Z`,
  };
  return { env, dab, db, store, found: h.found, related: h.related, h };
}

/** an entry an earlier version's worker wrote, as the log holds it */
const entry = (over = {}) => ({ id: `e-${Math.random().toString(36).slice(2, 8)}`, outcome: "filed", record: "doc-1", section: "#71:3", home: "floor", piece: "job 4471 is complete", class: "jobs", instances: [], target: { table: "mssql:dbo_Job", key: "mssql:dbo_Job:4471", fields: { Status: "complete" } }, recorder: "bob", worker: identity.role.job, reason: null, pending_id: null, account: { said: "writing Status complete to job 4471", at: "2026-11-10T00:00:00.000Z" }, at: "2026-11-10T00:00:00.000Z", ...over });
const proposed = (id, over = {}) => entry({ outcome: "proposed", class: "deliveries", reason: "needs approval", pending_id: id, ...over });

test("an approved Proposed piece becomes Filed in the log, pointing back; a rejected one stays Proposed (R11, F6)", async () => {
  const h = setup();
  h.store.entries_.push(proposed("pend-1"), proposed("pend-2", { target: { table: "mssql:dbo_Job", key: "mssql:dbo_Job:4472", fields: { Quantity: 25 } } }));
  h.db.pending.set("pend-1", { status: "approved", approved_by: "alice" });
  h.db.pending.set("pend-2", { status: "rejected", approved_by: "alice" });
  assert.deepEqual(await settleProposals(h.env), { filed: 1 });
  assert.deepEqual(await settleProposals(h.env), { filed: 0 }, "idempotent");
  const filed = h.store.entries_.filter((e) => e.outcome === "filed");
  assert.equal(filed.length, 1);
  assert.equal(filed[0].refiled_from, h.store.entries_[0].id);
  assert.match(filed[0].reason, /approved by alice/);
});

test("the source-write journal (the sources stream's adapter writes only through it): an approval settled written files the Proposed piece, once (R9, R11)", async () => {
  const h = setup();
  const p = proposed("pend-1");
  h.store.entries_.push(p);
  const journal = makeJournal(h.env);
  await assert.rejects(journal.begin({ system: "mssql", key: "mssql:dbo_Job:4471" }), /names its system, table and action/, "no attempt, no write");
  const attempt = { system: "mssql", table: "dbo_Job", key: "mssql:dbo_Job:4471", action: "update", fields: { Status: "complete" }, before: { Status: null }, piece: { pending_id: "pend-1", approved_by: "alice" } };
  const refused = await journal.begin(attempt);
  await journal.settle(refused, "refused", { error: "permission denied" });
  assert.equal(h.store.entries_.filter((e) => e.outcome === "filed").length, 0, "a refused write files nothing");
  const id = await journal.begin(attempt);
  assert.equal(h.store.attempts_.find((a) => a.id === id).status, "begun", "begun before the write");
  await journal.settle(id, "written", { after: { Status: "complete" } });
  await journal.settle(id, "written", { after: { Status: "complete" } });
  const filed = h.store.entries_.filter((e) => e.outcome === "filed");
  assert.equal(filed.length, 1, "once");
  assert.deepEqual([filed[0].refiled_from, filed[0].account.said, filed[0].reason], [p.id, "writing Status complete to job 4471", "approved by alice"]);
  assert.equal(h.store.entries_.find((e) => e.id === p.id).outcome, "proposed", "the Proposed entry stays");
  await assert.rejects(journal.settle(id, "maybe"), /not a write's status/);
  // the loop's sweep doesn't file it twice
  h.db.pending.set("pend-1", { status: "approved", approved_by: "alice" });
  assert.deepEqual(await settleProposals(h.env), { filed: 0 });
});

test("the journal's store names no column ArcadeDB reads as a keyword (before, table and key are stored renamed)", async () => {
  const seen = [];
  const store = arcadeStore({ adbCommand: async (sql, _l, params) => (seen.push([sql, params]), [{ count: 1 }]), adbQuery: async () => [{ id: "a1", source_table: "dbo_Job", row_key: "mssql:dbo_Job:1", row_before: '{"Status":null}', fields: "{}", piece: "{}" }] });
  await store.insertAttempt({ id: "a1", system: "mssql", table: "dbo_Job", key: "mssql:dbo_Job:1", action: "update", fields: { Status: "x" }, before: { Status: null }, piece: null, status: "begun", detail: null, at: "t", settled_at: null });
  const [sql, params] = seen[0];
  const columns = sql.replace(/^INSERT INTO FilingAttempt SET /, "").split(", ").map((x) => x.split(" = ")[0]);
  for (const kw of ["before", "table", "key"]) assert.ok(!columns.includes(kw), `${kw} is not a column`);
  assert.equal(params.row_before, '{"Status":null}');
  assert.deepEqual((await store.attempt("a1")).before, { Status: null });
});

test("a Filed write can be undone by a person with authority for its class: the old value back, the entry marked; never by an agent, never over a row that moved", async () => {
  const h = setup({ rows: [{ Job: 4471, Status: "complete", Quantity: 500 }, { Job: 4472, Status: "planned", Quantity: 20 }] });
  const f = entry({ reason: 'before: {"Status":"open"}' });
  h.store.entries_.push(f);
  await assert.rejects(undoFiled(f.id, "bob/agent:w9", h.env), /never an agent/);
  await assert.rejects(undoFiled(f.id, "alice", h.env), /doesn't hold the authority/);
  const u = await undoFiled(f.id, "bob", h.env);
  assert.deepEqual([u.restored, h.dab.rows[0].Status], [{ Status: "open" }, "open"]);
  assert.equal(h.store.entries_.find((e) => e.id === f.id).undone.by, "bob", "the entry stays, marked undone");
  assert.equal(h.dab.calls.filter((c) => c.name === "update_record").length, 1, "the undo went through the write adapter");
  await assert.rejects(undoFiled(f.id, "bob", h.env), /undone already/);
  // the row changed after the write: the undo doesn't write over it
  const g = entry({ reason: 'before: {"Status":"open"}' });
  h.store.entries_.push(g);
  h.dab.rows[0].Status = "shipped";
  await assert.rejects(undoFiled(g.id, "bob", h.env), /changed since entry .* wrote it: nothing is undone/);
  assert.equal(h.dab.rows[0].Status, "shipped");
  const k = entry({ id: "e-kept", outcome: "kept", target: null, instances: ["#80:1"] });
  h.store.entries_.push(k);
  await assert.rejects(undoFiled(k.id, "bob", h.env), /not a Filed write/);
});

test("undo removes an added row while it holds what was added; a row changed since is never removed", async () => {
  const h = setup();
  const rows = h.dab.tables.dbo_Maintenance.rows;
  const row = { Work_Center: "CNC 2", Description: "Coolant low", Status: "Open" };
  rows.push({ Maintenance: 3, ...row }, { Maintenance: 4, ...row, Status: "Closed" });
  const added = (n) => entry({ class: "maintenance", reason: "added: a new row", target: { table: "mssql:dbo_Maintenance", key: `mssql:dbo_Maintenance:${n}`, fields: row, added: true } });
  const [r, again] = [added(3), added(4)];
  h.store.entries_.push(r, again);
  assert.equal((await undoFiled(r.id, "bob", h.env)).removed, true);
  assert.deepEqual(rows.map((x) => x.Maintenance), [1, 2, 4]);
  const del = h.store.attempts_.find((a) => a.action === "delete");
  assert.deepEqual([del.status, del.key], ["written", "mssql:dbo_Maintenance:3"]);
  await assert.rejects(undoFiled(again.id, "bob", h.env), /changed since entry .* added it: it isn't removed/);
  assert.equal(rows.length, 3);
});

/** ---- briefs and claim gates (worker-pool.js) ---- */

const { composeFilingBrief, filingJob, logBrief } = await import("../src/worker-pool.js");
const { taskBrief } = await import("../src/pool.js");

/** a graph as rows: sections, a document, classes, instances and edges, answering the reads a brief and a claim make */
function graphDb({ onRecord = true, ungraded = null, docHome = "floor", jobs = [] } = {}) {
  const sections = [
    { rid: "#71:3", name: "s1", heading: "Handover", text_identity: "Job 4471 is done. floor-marker", _home: "floor", _doc_id: "doc-1", _ungraded: ungraded },
    { rid: "#71:4", name: "s2", heading: "Prices", text_identity: "Toro pays 4.10 a part. ZEBRA-OPS-TEXT", _home: "ops", _doc_id: "doc-1", _ungraded: null },
  ];
  const classRows = [
    { rid: "#40:1", _class_key: "jobs", _class_name: "jobs", _home: "floor", _record_table: "mssql:dbo_Job", _rows_are_nodes: false },
    { rid: "#40:2", _class_key: "zebra_pay_class", _class_name: "ZEBRA-ORG-CLASS", _home: "org" },
  ];
  const things = [
    { rid: "#80:1", label: "CNC 5", _homes: ["floor"], _keys: [] },
    { rid: "#80:2", label: "ZEBRA-INSTANCE", _homes: ["org"], _keys: [] },
    { rid: "#80:3", label: "the dock", _homes: ["floor"], _keys: [] },
  ];
  const enq = [];
  return {
    enq,
    jobs,
    async adbCommand() {
      return [{ count: 1 }];
    },
    async adbQuery(sql, params = {}) {
      if (sql.includes("out('ABOUT')")) return things;
      if (/FROM \[#71/.test(sql)) return sections.filter((s) => sql.includes(s.rid));
      if (sql.startsWith("SELECT _doc_id, _home, _kind FROM #71")) return sections.filter((s) => sql.includes(s.rid)).map((s) => ({ ...s, _kind: "section" }));
      if (sql.includes("_kind = 'document'")) return [{ name: "ZEBRA-TITLE", _home: docHome, _on_record: onRecord, _recorded_by: "bob", _record_position: "floor" }];
      if (sql.includes("_kind = 'section' AND _doc_id")) return sections;
      if (sql.includes("_kind = 'class'")) return classRows;
      if (sql.includes("FROM SUBCLASS_OF")) return [];
      if (sql.includes("outE('INSTANCE_OF')")) return sql.includes("#80:1") ? [{ cls: "#40:1", home: "floor" }, { cls: "#40:2", home: "org" }, { cls: "#40:1", home: null }] : [{ cls: "#40:2", home: "org" }];
      if (sql.includes("outE('DEPENDS_ON')")) return [{ src: "#80:1", dst: "#80:2", note: "ZEBRA-EDGE", home: "org" }, { src: "#80:1", dst: "#80:3", note: "ZEBRA-LINK-ABOVE", home: "ops" }, { src: "#80:3", dst: "#80:1", note: "a link with no home", home: null }, { src: "#80:3", dst: "#80:1", note: "floor-link", home: "floor" }];
      if (sql.includes("FROM Job WHERE kind = 'review'")) return jobs.filter((j) => !params.k || j.job_key === params.k || (params.k.endsWith("%") && j.job_key.startsWith(params.k.slice(0, -1))));
      return [];
    },
  };
}

test("a brief holds only what its audience sees (R7, R11): marked items above the floor never reach a floor worker's brief [the November rule: WORKER_AUDIENCE=writer]", async (t) => {
  writerAudience(t);
  const db = graphDb({ docHome: "ops" });
  // the declarations (model/sources.js): one read at the floor's home, one read at the top (above a floor worker)
  const sources = {
    mssql: { system: "mssql", description: null, read: { via: "dab-mcp", url: "http://r", home: "floor" }, commit: { via: "dab-mcp", url: "http://w", tables: ["dbo_Job"], actions: ["update"] } },
    zebra: { system: "zebra", description: "ZEBRA-PAYROLL-SOURCE", read: { via: "dab-mcp", url: "http://z", home: "org" }, commit: { via: "none" } },
  };
  const composed = await composeFilingBrief({ record: "doc-1", home: "floor", sections: ["#71:3"] }, { db, positions: map, sources });
  assert.deepEqual(composed.brief.sources, [{ system: "mssql", description: null, commits: true, actions: ["update"], tables: ["dbo_Job"] }], "each source as declared, only those read within the audience");
  const text = taskBrief(composed);
  assert.doesNotMatch(text, /ZEBRA/, "no class, instance, edge, title or section text above the audience");
  assert.match(text, /Job 4471 is done/);
  assert.match(text, /CNC 5 \(jobs\)/, "its classes by links the audience sees: the org link and the homeless one are left out");
  assert.doesNotMatch(text, /zebra_pay_class/);
  assert.match(text, /Classes \(1; 1 more above your audience\)/);
  assert.match(text, /Record: its title is above your audience/, "the title takes the strictest home among the sections (R11)");
  assert.deepEqual(composed.dependencies.map((d) => d.note), ["floor-link"], "a dependency is seen by someone who sees both ends (R11) and its link's home; none counts as the root");
  assert.doesNotMatch(JSON.stringify(composed.brief.sources), /http/, "a brief says how a source is committed to, never where it is");
  // the Operations worker of the same record sees the title and its own section, not the floor's alone
  const ops = taskBrief(await composeFilingBrief({ record: "doc-1", home: "ops", sections: ["#71:4"] }, { db, positions: map, sources: {} }));
  assert.match(ops, /ZEBRA-TITLE/);
  assert.match(ops, /ZEBRA-OPS-TEXT/);
  assert.doesNotMatch(ops, /ZEBRA-ORG-CLASS|ZEBRA-INSTANCE|ZEBRA-EDGE/);
});

test("a claim's gates: nothing off record reaches a worker (R11); an unchecked section waits (F11); a record is split by home (R11)", async () => {
  assert.deepEqual((await filingJob("j1", { rid: "#71:3" }, graphDb({ onRecord: false }), map)).skip, "done");
  assert.deepEqual((await filingJob("j1", { rid: "#71:3" }, graphDb({ ungraded: "{}" }), map)).skip, "later");
  const setup1 = await filingJob("j1", { rid: "#71:3" }, graphDb(), map);
  assert.deepEqual([setup1.payload.record, setup1.payload.home, setup1.payload.sections], ["doc-1", "floor", ["#71:3"]], "only the sections at its home");
  // the per-section path: a section another filing job of the record and home holds isn't filed twice
  const held = graphDb({ jobs: [{ id: "j0", job_key: "file:doc-1:floor", payload: JSON.stringify({ sections: ["#71:3"] }) }] });
  assert.equal((await filingJob("j1", { rid: "#71:3" }, held, map)).skip, "done");
});

test("F-B1: a worker reads no table above its audience: resolve_name is refused before anything is read (R7, R11.6, R11.9) [the November rule: WORKER_AUDIENCE=writer]", async (t) => {
  writerAudience(t);
  const h = setup();
  await assert.rejects(resolveName({ name: "Bob", table: "mssql:dbo_Pay", column: "Name" }, identity, h.env), /mssql:dbo_Pay is above what you read/);
  assert.deepEqual(h.found, [], "the source was never asked");
  await assert.rejects(resolveName({ name: "Bob", table: "mssql:dbo_Secret", column: "Name" }, identity, h.env), /no class you can see records mssql:dbo_Secret/, "a table no class vouches for counts as the root's");
  assert.equal(h.dab.calls.filter((c) => c.args?.entity === "dbo_Pay").length, 0, "no pay row was read");
  // a connection whose home is above the audience refuses even a table a floor class vouches for (once sources declare homes)
  h.env.connectionHome = (system) => (system === "mssql" ? "ops" : undefined);
  await assert.rejects(resolveName({ name: "Bob", table: "mssql:dbo_Job", column: "Name" }, identity, h.env), /connection above what you read/);
  h.env.connectionHome = () => "floor";
  assert.equal((await resolveName({ name: "Bob", table: "mssql:dbo_Job", column: "Name" }, identity, h.env)).source.status, "ok");
});

test("every brief is logged as sent (BriefLog, for the leak gate), and one that can't be logged is refused [the November rule: WORKER_AUDIENCE=writer]", async (t) => {
  writerAudience(t);
  const composed = await composeFilingBrief({ record: "doc-1", home: "floor", sections: ["#71:3"] }, { db: graphDb({ docHome: "ops" }), positions: map, sources: {} });
  const seen = [];
  const message = taskBrief({ ...composed, why: "re-filing: a class may fit now" });
  const row = await logBrief({ record: "doc-1", worker: "job-1", composed, why: "re-filing: a class may fit now", message }, { adbCommand: async (sql, _l, params) => (seen.push([sql, params]), [{ count: 1 }]) });
  assert.match(seen[0][0], /^INSERT INTO BriefLog SET id = :id, record = :record, audience = :audience, worker = :worker, brief = :brief, dropped = :dropped, at = :at$/);
  assert.deepEqual([row.record, row.audience, row.worker], ["doc-1", "floor", "job-1"]);
  const logged = JSON.parse(row.brief);
  assert.deepEqual(Object.keys(logged).sort(), ["audience", "classes", "dependencies", "instances", "message", "record", "sections", "sources", "why"]);
  assert.equal(logged.message, message, "the message exactly as the worker gets it");
  assert.match(row.brief, /re-filing: a class may fit now/, "the why it carries is logged too");
  assert.equal(logged.sections[0].rid, "#71:3");
  assert.doesNotMatch(row.brief, /ZEBRA/, "the log holds what the worker got, nothing above it");
  assert.deepEqual(JSON.parse(row.dropped), composed.dropped);
  await assert.rejects(logBrief({ record: "doc-1", worker: "job-1", composed }, { adbCommand: async () => { throw new Error("no such type BriefLog"); } }), /couldn't be logged, so it isn't sent/);
});

test("F-B1, the connection's home: a worker's reads go through the read adapter with its audience, and a connection above it refuses them (R11.6, R11.9) [the November rule: WORKER_AUDIENCE=writer]", async (t) => {
  writerAudience(t);
  const h = setup();
  h.db.readHome = "ops";
  const refused = await readSourceRow("mssql:dbo_Job:4471", { db: h.db, fetch: h.dab.fetch, positions: map, audience: "floor" });
  assert.equal(refused.status, "refused");
  assert.match(refused.error, /above this audience/);
  assert.equal(h.dab.calls.filter((c) => c.name === "read_records" && c.args?.entity === "dbo_Job").length, 0, "nothing was read");
  // read with no audience, the same row is there
  assert.equal((await readSourceRow("mssql:dbo_Job:4471", { db: h.db, fetch: h.dab.fetch, positions: map })).status, "ok");
});

test("create_instance goes through the classes stream's relateInstance (C-B7): the row is read first, the audience and the section's home are handed over, and the section relates to it after [the November rule: WORKER_AUDIENCE=writer]", async (t) => {
  writerAudience(t);
  const h = setup();
  await assert.rejects(createInstance({ section: "#71:3", name: "Nobody", class: "people", key: "mssql:dbo_Crew:E9" }, identity, h.env), /no such row/);
  assert.equal(h.related.length, 0, "no node without its row (R3)");
  const r = await createInstance({ section: "#71:3", name: "Diep", class: "people", key: "mssql:dbo_Crew:E1" }, identity, h.env);
  assert.deepEqual([r.instance, r.created], ["#80:1", true]);
  const [call] = h.related;
  assert.deepEqual(call.args, { class: "people", key: "mssql:dbo_Crew:E1", name: "Diep" });
  assert.deepEqual([...call.scope.homes].sort(), ["everyone", "floor"], "the worker's audience, never wider");
  assert.deepEqual(call.opts, { home: "floor", exact: true, keyHome: null }, "a new node is homed at the section's home (R11.8)");
  assert.equal(call.actor.identity, identity, "the write floor is the worker's (R11.13)");
  assert.ok(h.db.statements.some((st) => st.startsWith("CREATE EDGE ABOUT FROM #71:3 TO #80:1")), "the section relates to it");
  // a refusal of the classes stream's reaches the worker, and the section relates to nothing
  h.env.instances.relate = async () => { throw new Error("mssql:dbo_Crew:E2 is held where you can't see it: ask the orchestrator"); };
  const before = h.db.statements.length;
  await assert.rejects(createInstance({ section: "#71:3", name: "Sam", class: "people", key: "mssql:dbo_Crew:E2" }, identity, h.env), /held where you can't see it/);
  assert.equal(h.db.statements.slice(before).filter((st) => st.startsWith("CREATE EDGE ABOUT")).length, 0);
  // filing makes no node itself any more
  assert.ok(!h.db.statements.some((st) => st.startsWith("CREATE VERTEX") || st.startsWith("CREATE EDGE INSTANCE_OF") || st.startsWith("CREATE EDGE DEPENDS_ON")));
});

test("I-40: find_rows finds rows by words the source's filter can't take, refuses an unknown table or column with the real ones, and reads only what the worker's audience may [the November rule: WORKER_AUDIENCE=writer]", async (t) => {
  writerAudience(t);
  const h = setup();
  h.env.searchRows = (args, o = {}) => searchRows(args, { db: h.db, fetch: h.dab.fetch, positions: map, ...o });
  h.env.systems = async () => ["mssql"];
  const diep = await findText({ table: "mssql:dbo_Crew", text: "diep" }, identity, h.env);
  assert.deepEqual([diep.status, diep.rows.map((r) => r.key)], ["found", ["mssql:dbo_Crew:E1"]]);
  assert.equal(diep.filing, undefined, "a read decides no outcome");
  const filters = h.dab.calls.map((c) => String(c.args?.filter ?? ""));
  assert.ok(filters.every((f) => !/contains|startswith|endswith/.test(f)), "no string function reaches the source");
  // a number column takes a number given as text; anything else is explained
  const job = await findText({ table: "mssql:dbo_Job", where: { Job: "4471" } }, identity, h.env);
  assert.deepEqual([job.status, job.rows[0].key], ["found", "mssql:dbo_Job:4471"]);
  await assert.rejects(findText({ table: "mssql:dbo_Job", where: { Job: "job 4471" } }, identity, h.env), /Job is a number column: compare it with a number/);
  await assert.rejects(findText({ table: "mssql:dbo_Crew", text: "x", columns: ["First_Name"] }, identity, h.env), /has no column First_Name: it has Emp, Name/);
  await assert.rejects(findText({ table: "erp:dbo_Job", text: "x" }, identity, h.env), /no connected source called erp: the sources are mssql/);
  // the audience rules: a table above the worker's audience is refused before anything is read
  const before = h.dab.calls.length;
  await assert.rejects(findText({ table: "mssql:dbo_Pay", text: "Bob" }, identity, h.env), /above what you read/);
  assert.equal(h.dab.calls.length, before, "the source was never asked");
  // a table the source doesn't have, once the connection vouches for the system: refused with the real ones
  h.env.connectionHome = () => "floor";
  await assert.rejects(findText({ table: "mssql:dbo_Nope", text: "x" }, identity, h.env), /mssql has no table dbo_Nope: it has dbo_Job, dbo_Crew/);
  h.env.connectionHome = () => "ops";
  await assert.rejects(findText({ table: "mssql:dbo_Crew", text: "diep" }, identity, h.env), /connection above what you read/);
});

test("I-42: a name where an instance id is wanted is taken when exactly one instance the worker sees has it; otherwise refused as before [the November rule: WORKER_AUDIENCE=writer]", async (t) => {
  writerAudience(t);
  const h = setup();
  h.db.things = [{ rid: "#80:1", norm: "forklift 2", _homes: ["floor"] }];
  const about = () => h.db.statements.filter((s) => s.startsWith("CREATE EDGE ABOUT")).length;
  assert.equal((await relateSection({ section: "#71:4", instance: "Forklift 2" }, identity, h.env)).instance, "#80:1");
  // an id without its #
  assert.equal((await relateSection({ section: "#71:4", instance: "80:1" }, identity, h.env)).instance, "#80:1");
  const before = about();
  // two by that name, or one the worker can't see: refused, nothing written
  h.db.things = [{ rid: "#80:1", norm: "forklift 2", _homes: ["floor"] }, { rid: "#80:2", norm: "forklift 2", _homes: ["floor"] }];
  await assert.rejects(relateSection({ section: "#71:4", instance: "Forklift 2" }, identity, h.env), /no one instance you can see is called that/);
  h.db.things = [{ rid: "#80:9", norm: "the payroll", _homes: ["org"] }];
  await assert.rejects(relateSection({ section: "#71:4", instance: "the payroll" }, identity, h.env), /no one instance you can see is called that/);
  assert.equal(about(), before);
});

test("I-59: describe_source and find_rows read a source as the agent's audience: a worker its record's, a discovery part its part's, the orchestrator none [the November rule: WORKER_AUDIENCE=writer]", async (t) => {
  writerAudience(t);
  const h = setup();
  Object.assign(h.env, {
    systems: async () => ["mssql"],
    describeSource: (system, o = {}) => describeSource(system, { db: h.db, fetch: h.dab.fetch, positions: map, ...o }),
    describeTable: (args, o = {}) => describeTable(args, { db: h.db, fetch: h.dab.fetch, positions: map, ...o }),
    searchRows: (args, o = {}) => searchRows(args, { db: h.db, fetch: h.dab.fetch, positions: map, ...o }),
    discoveryPart: async (rid) => (rid === "#90:1" ? { run: "run-1", home: "floor" } : null),
  });
  const all = await describeSourceFor({}, identity, h.env);
  assert.ok(all.sources[0].tables.includes("dbo_Job"), JSON.stringify(all).slice(0, 200));
  const job = await describeSourceFor({ table: "mssql:dbo_Job" }, identity, h.env);
  assert.deepEqual([job.primary_key, Object.keys(job.columns), job.rows, job.values], [["Job"], ["Job", "Status", "Quantity"], 2, { Status: ["planned"] }], "a column with fewer values than rows lists them; one unique per row doesn't");
  const m = await describeSourceFor({ table: "mssql:dbo_Maintenance", sample: 1 }, identity, h.env);
  assert.equal(m.sample.length, 1);
  // read above the audience: refused before anything is read
  h.db.readHome = "ops";
  forgetSources();
  await assert.rejects(describeSourceFor({ table: "mssql:dbo_Job" }, identity, h.env), /above/);
  await assert.rejects(findText({ table: "mssql:dbo_Job", where: { Job: 4471 } }, identity, h.env), /above/);
  // the orchestrator reads with no audience; a discovery part reads as its part's home (floor, below ops: refused)
  assert.equal((await describeSourceFor({ table: "mssql:dbo_Job" }, { user: "admin/agent:o", role: { kind: "master" } }, h.env, { orchestrator: true })).rows, 2);
  const part = { user: "admin/agent:p", role: { kind: "worker", discovery: true, entry: "#90:1" } };
  await assert.rejects(describeSourceFor({ table: "mssql:dbo_Job" }, part, h.env), /above/);
  h.db.readHome = "floor";
  forgetSources();
  assert.equal((await findText({ table: "mssql:dbo_Job", where: { Job: 4471 } }, part, h.env)).rows[0].key, "mssql:dbo_Job:4471");
});

/* ---- December: filing workers read as the top (the user's ruling, "Linking workers should run admin for full link") ---- */

test("worker-audience: the top by default, the note's own home with WORKER_AUDIENCE=writer; LINKS_WIDEN off by default", async (t) => {
  const { workerAudienceMode, workerReader, linksWiden } = await import("../src/worker-audience.js");
  const was = { a: process.env.WORKER_AUDIENCE, l: process.env.LINKS_WIDEN };
  t.after(() => {
    for (const [k, v] of [["WORKER_AUDIENCE", was.a], ["LINKS_WIDEN", was.l]]) v === undefined ? delete process.env[k] : (process.env[k] = v);
  });
  delete process.env.WORKER_AUDIENCE;
  delete process.env.LINKS_WIDEN;
  assert.equal(workerAudienceMode(), "top");
  assert.equal(workerReader("floor", map), "org");
  assert.equal(workerReader("floor", null), "floor", "no positions: nothing to read above");
  assert.equal(linksWiden(), false);
  process.env.WORKER_AUDIENCE = "writer";
  assert.equal(workerReader("floor", map), "floor");
  process.env.LINKS_WIDEN = "on";
  assert.equal(linksWiden(), true);
});

test("a floor worker reads as the top by default: an org table, an org class and an org instance are open to it, and its note stays at the floor", async () => {
  const h = setup();
  const r = await resolveName({ name: "Bob", table: "mssql:dbo_Pay", column: "Name" }, identity, h.env);
  assert.equal(r.source.status, "ok");
  assert.equal(h.found[0][4].audience, "org", "the read adapter is asked as the top");
  // its reads go through the adapter as the top: a connection read at Operations no longer refuses a floor worker
  h.env.connectionHome = (system) => (system === "mssql" ? "ops" : undefined);
  assert.equal((await resolveName({ name: "Bob", table: "mssql:dbo_Job", column: "Name" }, identity, h.env)).source.status, "ok");
  h.env.connectionHome = () => undefined;
  // an instance only the top sees can be linked
  assert.deepEqual(await relateSection({ section: "#71:3", instance: "#80:9" }, identity, h.env), { section: "#71:3", instance: "#80:9", related: true });
  // a new instance: the worker sees everything, the node is still homed from the note's home
  await createInstance({ section: "#71:3", name: "Diep", class: "people", key: "mssql:dbo_Crew:E1" }, identity, h.env);
  const call = h.related.at(-1);
  assert.equal(call.scope.homes, null, "the worker's scope is the top's");
  assert.deepEqual(call.opts, { home: "floor", exact: true, keyHome: null }, "a new node is homed at the section's home, as before");
});

test("a link does not widen who sees the linked thing (the coordinator's default); LINKS_WIDEN=on gives the old widening back", async (t) => {
  const was = process.env.LINKS_WIDEN;
  t.after(() => (was === undefined ? delete process.env.LINKS_WIDEN : (process.env.LINKS_WIDEN = was)));
  delete process.env.LINKS_WIDEN;
  const h = setup();
  const homesOf = { "#80:9": { _home: "org", _homes: ["org"] }, "#80:1": { _home: "floor", _homes: ["floor"] }, "#80:5": { _home: "org", _homes: ["org"] }, "#80:6": { _home: "org", _homes: ["org"] } };
  const query = h.db.adbQuery.bind(h.db);
  h.db.adbQuery = async (sql, params) => {
    const m = sql.match(/^SELECT _home, _homes FROM (#\d+:\d+)$/);
    return m ? [homesOf[m[1]] ?? { _home: "org", _homes: ["org"] }] : query(sql, params);
  };
  const widened = (rid) => h.db.statements.filter((s) => s.startsWith(`UPDATE ${rid} SET _homes`)).length;
  // an existing instance above the note: the link is made, the instance stays where it is seen
  await relateSection({ section: "#71:3", instance: "#80:9" }, identity, h.env);
  assert.ok(h.db.statements.some((s) => s.startsWith("CREATE EDGE ABOUT FROM #71:3 TO #80:9")), "the link is made");
  assert.equal(widened("#80:9"), 0, "the floor does not come to see the org instance by the link");
  // made by the worker from a row of a table the writer can't read (pay): not widened
  const answer = (a) => (h.env.instances.relate = async () => a);
  answer({ instance: "#80:6", name: "Bob", class: "payroll", created: true, related: true });
  await createInstance({ section: "#71:3", name: "Bob", class: "payroll", key: "mssql:dbo_Pay:E1" }, identity, h.env).catch(() => {});
  assert.equal(widened("#80:6"), 0, "a node made from a row the writer can't read is not shown to the writer");
  // made by the worker from the note's own words: seen from the note's home, as before
  answer({ instance: "#80:5", name: "the new press", class: "tools", created: true, related: true });
  await createInstance({ section: "#71:3", name: "the new press", class: "tools" }, identity, h.env);
  assert.equal(widened("#80:5"), 1, "a new instance from the note is seen where the note is (homed as before)");
  // the switch: every link adds the note's home, as before December
  process.env.LINKS_WIDEN = "on";
  await relateSection({ section: "#71:3", instance: "#80:9" }, identity, h.env);
  assert.equal(widened("#80:9"), 1, "LINKS_WIDEN=on widens");
});

test("a brief carries each section's whole text as it stands now, not the preview made for the embedding", async () => {
  const long = `Swapped the blade on the saw. ${"The old one goes back for resharpening. ".repeat(300)}THE-VERY-END`;
  const base = graphDb({ docHome: "floor" });
  const withText = (over) => ({ ...base, adbQuery: async (sql, p) => (/FROM \[#71/.test(sql) ? (await base.adbQuery(sql, p)).map((r) => ({ ...r, text_identity: long.slice(0, 400), ...over })) : base.adbQuery(sql, p)) });
  const textOf = async (over) => taskBrief(await composeFilingBrief({ record: "doc-1", home: "floor", sections: ["#71:3"] }, { db: withText(over), positions: map, sources: {} }));
  assert.ok(long.length > 8000);
  assert.ok((await textOf({ _text_full: long })).includes(long), "the whole text, past the old cuts at 400 and 4000 characters");
  const updated = await textOf({ _text_full: long, _text_now: "The blade stays on the saw." });
  assert.match(updated, /The blade stays on the saw\./, "an updated note's current text");
  assert.doesNotMatch(updated, /THE-VERY-END/);
});

test("the brief of a worker reading as the top: audience the top, the note's home named as the writer's, classes above the writer marked, and the rule on its words", async () => {
  const db = graphDb({ docHome: "floor" });
  const sources = { zebra: { system: "zebra", description: null, read: { via: "dab-mcp", url: "http://z", home: "org" }, commit: { via: "none" } } };
  const composed = await composeFilingBrief({ record: "doc-1", home: "floor", sections: ["#71:3"] }, { db, positions: map, sources });
  assert.equal(composed.brief.audience, "org");
  assert.equal(composed.brief.writer, "floor");
  assert.deepEqual(composed.brief.sections.map((s) => s.home), ["floor"], "the note's sections keep their home");
  assert.deepEqual(composed.brief.classes.map((c) => [c.key, Boolean(c.above_writer)]), [["jobs", false], ["zebra_pay_class", true]]);
  assert.equal(composed.brief.sources.length, 1, "a source read at the top is listed");
  const text = taskBrief(composed);
  assert.match(text, /Your audience: the top of the organization \(org\)/);
  assert.match(text, /The note stays at floor/);
  assert.match(text, /Never put into a relationship's words, a name, a changed note or your report a figure, a name or a row you found only in what is above them/);
  assert.match(text, /zebra_pay_class.*, above the writer/);
  assert.match(text, /ZEBRA-INSTANCE/, "instances only the top sees are in the brief");
});
