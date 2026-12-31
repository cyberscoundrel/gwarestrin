// December connections against a real ArcadeDB (docs/build/december.md). Runs only with GR_TEST_ARCADEDB=1 and
// ARCADEDB_URL, ARCADEDB_DB, ARCADEDB_PASSWORD and POSITION_MAP_PATH (test/fixtures/positions.json) set, on an empty
// database it may fill: test/connections-db.sh starts one, runs this and takes it down.
import { test, before } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

const ON = process.env.GR_TEST_ARCADEDB === "1";
const t = ON ? test : test.skip;

/** the November rule (a worker reads as its note's readers), behind WORKER_AUDIENCE=writer: what these tests were written for */
const asWriter = (name, fn) =>
  t(name, async () => {
    process.env.WORKER_AUDIENCE = "writer";
    try {
      await fn();
    } finally {
      delete process.env.WORKER_AUDIENCE;
    }
  });

let db, C, scope, env, positions, ids = {};
const FLOOR = () => ({ homes: positions.visibleHomes(scope.positionMap, ["floor"]), granted: null });
const OPS = () => ({ homes: positions.visibleHomes(scope.positionMap, ["ops"]), granted: null });
const ORG = { homes: null, root: true };
const rid = (r) => String(r?.[0]?.["@rid"] ?? r?.[0]?.rid);
const worker = (job, entry) => ({ user: "admin/worker:test", agent: "test", role: { kind: "worker", job, entry } });

before(async () => {
  if (!ON) return;
  db = await import("../src/db.js");
  scope = await import("../src/scope.js");
  positions = await import("../src/positions.js");
  scope.loadPositionMap();
  const { statements } = await import("../src/model/schema.js");
  await db.adbCommand("CREATE VERTEX TYPE Entity IF NOT EXISTS");
  for (const [p, ty] of Object.entries({ _home: "STRING", _kind: "STRING", _homes: "LIST", _doc_id: "STRING", name: "STRING", text_identity: "STRING", _valid_until: "STRING", _written_by: "STRING", label: "STRING", _keys: "LIST", _norm: "STRING" })) await db.adbCommand(`CREATE PROPERTY Entity.${p} IF NOT EXISTS ${ty}`);
  for (const s of statements()) await db.adbCommand(s);
  await db.adbCommand("CREATE DOCUMENT TYPE Job IF NOT EXISTS");
  await (await import("../src/filing.js")).ensureFilingSchema();
  C = await import("../src/connections.js");
  const v = async (sql, params) => rid(await db.adbCommand(`CREATE VERTEX Entity SET ${sql}`, "sql", params));
  const cls = async (name, home, parent) => {
    const r = await v("name = :n, _kind = 'class', _class_name = :n, _class_key = :k, _home = :h, _origin = :h, _evidence = '[]', _rows_are_nodes = false, _stages = [], _status = 'active', _corrections = '[]', _written_by = 'seed'", { n: name, k: (await import("../src/model/classes.js")).classKey(name), h: home });
    if (parent) await db.adbCommand(`CREATE EDGE SUBCLASS_OF FROM ${r} TO ${ids[parent]}`);
    ids[name] = r;
  };
  await cls("equipment", "floor");
  await cls("machines", "floor", "equipment");
  await cls("cnc machines", "floor", "machines");
  await cls("customers", "ops");
  const sec = async (key, home, doc, text, filed = "2026-12-01T00:00:00.000Z") => (ids[key] = await v("name = :n, _kind = 'section', _home = :h, _origin = :h, _doc_id = :d, _doc_title = :d, _section = 0, text_identity = :t, _filed_at = :f", { n: `${doc} §1`, h: home, d: doc, t: text, f: filed }));
  await sec("sA1", "floor", "doc-A", "CNC 2 bearing arrived; it runs at full speed again.", "2026-12-10T00:00:00.000Z");
  await sec("e1", "floor", "doc-1", "CNC 2 spindle bearing is noisy, Diep heard it on second shift.");
  await sec("e2", "floor", "doc-2", "CNC 2 runs at reduced speed until the bearing arrives.");
  await sec("e3", "ops", "doc-3", "Toro wants PO 4471 rushed ahead of BSE; CNC 2 bearing matters.");
  await sec("e4", "org", "doc-4", "Diep gets a raise to 31 an hour.");
  await sec("sB1", "ops", "doc-B", "Ops note: the bearing story.");
  const thing = async (key, label, homes, keys = []) => (ids[key] = await v("name = :n, label = :n, _norm = :norm, _kind = 'thing', _home = 'org', _homes = :hs, _keys = :k", { n: label, norm: label.toLowerCase(), hs: homes, k: keys }));
  await thing("cnc2", "CNC 2", ["floor"], ["mssql:dbo_Work_Center:CNC2"]);
  await thing("diep", "Diep", ["floor"]);
  await thing("toro", "Toro", ["ops"]);
  await db.adbCommand(`CREATE EDGE INSTANCE_OF FROM ${ids.cnc2} TO ${ids.machines} SET home = 'floor'`);
  for (const [s, i] of [["e1", "cnc2"], ["e1", "diep"], ["e2", "cnc2"], ["e3", "cnc2"], ["e3", "toro"], ["sA1", "cnc2"]]) await db.adbCommand(`CREATE EDGE ABOUT FROM ${ids[s]} TO ${ids[i]} SET role = 'about'`);
  ids.jobA = randomUUID();
  ids.jobB = randomUUID();
  await db.adbCommand("INSERT INTO Job SET id = :id, kind = 'review', payload = :p", "sql", { id: ids.jobA, p: JSON.stringify({ record: "doc-A", sections: [ids.sA1], home: "floor" }) });
  await db.adbCommand("INSERT INTO Job SET id = :id, kind = 'review', payload = :p", "sql", { id: ids.jobB, p: JSON.stringify({ record: "doc-B", sections: [ids.sB1], home: "ops" }) });
  env = await (await import("../src/filing.js")).liveEnv();
  // the earlier notes' filing is finished (a done filing job covers them), so the pass lists them
  ids.jobDone = randomUUID();
  await db.adbCommand("INSERT INTO Job SET id = :id, kind = 'review', status = 'done', payload = :p", "sql", { id: ids.jobDone, p: JSON.stringify({ record: "doc-1", sections: [ids.e1, ids.e2, ids.e3, ids.e4], home: "org" }) });
});

asWriter("relate_section with a class: an ABOUT edge to the class with the note's own words", async () => {
  const r = await C.linkSectionToClass({ section: ids.sA1, class: "machines", words: "the big lathes" }, worker(ids.jobA, ids.sA1), env);
  assert.equal(r.class, "machines");
  const e = await db.adbQuery(`SELECT words FROM ABOUT WHERE @out = ${ids.sA1} AND @in = ${ids.machines}`);
  assert.equal(e[0].words, "the big lathes");
  await assert.rejects(C.linkSectionToClass({ section: ids.sA1, class: "customers" }, worker(ids.jobA, ids.sA1), env), /no class customers that you can see/);
});

asWriter("relate: words on one edge, a dependency beside it, homed at the note; class to class and a note's dependency refused", async () => {
  const w = worker(ids.jobA, ids.sA1);
  const r = await C.relate({ section: ids.sA1, a: ids.diep, b: ids.cnc2, how: "runs", dependency: "none" }, w, env);
  ids.rel1 = r.relationship;
  const e = (await db.adbQuery(`SELECT how, home, by_kind, source FROM ${r.relationship}`))[0];
  assert.deepEqual([e.how, e.home, e.by_kind, e.source], ["runs", "floor", "worker", ids.sA1]);
  const d = await C.relate({ section: ids.sA1, a: ids.cnc2, b: "machines", how: "waits on spare parts for", dependency: "a depends on b" }, w, env);
  const dep = await db.adbQuery(`SELECT @in AS i, relation FROM DEPENDS_ON WHERE @out = ${ids.cnc2}`);
  assert.equal(String(dep[0].i), ids.machines, "a dependency may end at a class");
  assert.equal(dep[0].relation, d.relationship);
  await assert.rejects(C.relate({ section: ids.sA1, a: "machines", b: "equipment", how: "x", dependency: "none" }, w, env), /two classes/);
  await assert.rejects(C.relate({ section: ids.sA1, a: "this note", b: ids.cnc2, how: "fixes", dependency: "a depends on b" }, w, env), /a note does not depend/);
  await assert.rejects(C.relate({ section: ids.sA1, a: ids.toro, b: ids.cnc2, how: "x", dependency: "none" }, w, env), /that you can see/);
  await assert.rejects(C.relate({ section: ids.sA1, a: ids.diep, b: ids.cnc2, how: "runs again", dependency: "none" }, w, env), /already related in this note/);
});

asWriter("search_notes and read_note: only what the audience sees, never this record's own", async () => {
  const w = worker(ids.jobA, ids.sA1);
  const s = await C.workerSearchNotes({ text: "CNC bearing" }, w, env);
  const found = s.notes.map((n) => n.note);
  assert.ok(found.includes(ids.e1) && found.includes(ids.e2));
  assert.ok(!found.includes(ids.e3) && !found.includes(ids.sA1), "an ops note and this record's own are left out");
  assert.equal((await C.workerSearchNotes({ text: "Toro" }, w, env)).notes.length, 0);
  await assert.rejects(C.workerReadNote({ note: ids.e3 }, w, env), /that you can see/);
  const n = await C.workerReadNote({ note: ids.e1 }, w, env);
  assert.match(n.text, /spindle bearing/);
  assert.ok(n.connections.some((c) => /is about/.test(c.reads)));
  assert.ok(!n.connections.some((c) => c.a === ids.e3 || c.b === ids.e3));
});

asWriter("search_notes matches the whole text of a note, a word past character 400 included, and keeps the filter", async () => {
  const long = "The coolant on CNC 5 was checked. " + "Nothing else of note happened on the shift that day. ".repeat(10) + "Then the zirconfloat gasket split.";
  assert.ok(long.indexOf("zirconfloat") > 400);
  const preview = long.slice(0, 399) + "…";
  for (const [key, home] of [["long", "floor"], ["longOps", "ops"]]) ids[key] = rid(await db.adbCommand("CREATE VERTEX Entity SET name = :n, _kind = 'section', _home = :h, _origin = :h, _doc_id = :d, _doc_title = :d, _section = 0, text_identity = :p, _text_full = :t, _filed_at = '2026-12-02T00:00:00.000Z'", "sql", { n: key + " §1", h: home, d: "doc-" + key, p: preview, t: long }));
  const s = await C.workerSearchNotes({ text: "zirconfloat gasket" }, worker(ids.jobA, ids.sA1), env);
  assert.deepEqual(s.notes.map((n) => n.note), [ids.long], "found past character 400; the ops note is not shown to the floor");
  const r = await C.workerReadNote({ note: ids.long }, worker(ids.jobA, ids.sA1), env);
  assert.match(r.text, /zirconfloat gasket split/, "read in full");
});

asWriter("list_notes: the notes on an instance the audience sees, newest first", async () => {
  const l = await C.workerListNotes({ instance: ids.cnc2 }, worker(ids.jobA, ids.sA1), env);
  const notes = l.notes.map((n) => n.note);
  assert.ok(notes.includes(ids.e1) && notes.includes(ids.e2) && !notes.includes(ids.e3));
  assert.equal(notes[0], ids.sA1, "newest first");
});

t("link_note and update_note: the earlier text changes in place, the old one kept with this note's id, the two linked", async () => {
  const w = worker(ids.jobA, ids.sA1);
  const l = await C.linkNote({ section: ids.sA1, note: ids.e1, how: "follows up" }, w, env);
  assert.ok(l.relationship);
  await assert.rejects(C.linkNote({ section: ids.sA1, note: ids.e1, how: "again" }, w, env), /already linked/);
  await assert.rejects(C.linkNote({ section: ids.sA1, note: ids.sA1, how: "x" }, w, env), /this record/);
  const u = await C.updateNote({ section: ids.sA1, note: ids.e2, text: "CNC 2 ran at reduced speed until the bearing arrived; it is back at full speed." }, w, env);
  assert.equal(u.previous_kept, true);
  const row = (await db.adbQuery(`SELECT _text_now, _history FROM ${ids.e2}`))[0];
  assert.match(row._text_now, /back at full speed/);
  const h = JSON.parse(row._history);
  assert.equal(h[0].changed_by, ids.sA1);
  assert.match(h[0].text, /runs at reduced speed/);
  const r = await C.workerReadNote({ note: ids.e2 }, w, env);
  assert.equal(r.changed, 1);
  assert.match(r.text, /back at full speed/);
  assert.ok(r.connections.some((c) => /changes/.test(c.reads)));
  // an ops note may not write into a floor note, seen more widely than it
  await assert.rejects(C.updateNote({ section: ids.sB1, note: ids.e1, text: "Ops knows more" }, worker(ids.jobB, ids.sB1), env), /seen more widely/);
});

t("replace_relationship: the old one kept, marked replaced, never current", async () => {
  const w = worker(ids.jobA, ids.sA1);
  const r = await C.replaceRelationship({ section: ids.sA1, relationship: ids.rel1, a: ids.diep, b: ids.cnc2, how: "no longer runs", dependency: "none" }, w, env);
  const old = (await db.adbQuery(`SELECT replaced_by FROM ${ids.rel1}`))[0];
  assert.equal(old.replaced_by, r.by);
  const o = await C.openNode({ node: ids.cnc2 }, FLOOR());
  assert.ok(o.connections.some((c) => c.id === r.by));
  assert.ok(!o.connections.some((c) => c.id === ids.rel1), "a replaced relationship is not current");
  await assert.rejects(C.replaceRelationship({ section: ids.sA1, relationship: ids.rel1, a: ids.diep, b: ids.cnc2, how: "x", dependency: "none" }, w, env), /already replaced/);
});

t("add_class: a class below moves it down; a class above is already implied", async () => {
  const w = worker(ids.jobA, ids.sA1);
  const r = await C.addClass({ section: ids.sA1, instance: ids.cnc2, class: "cnc machines" }, w, env);
  assert.deepEqual(r.moved_down_from, ["machines"]);
  const of = await db.adbQuery(`SELECT @in AS c FROM INSTANCE_OF WHERE @out = ${ids.cnc2}`);
  assert.deepEqual(of.map((x) => String(x.c)), [ids["cnc machines"]]);
  const again = await C.addClass({ section: ids.sA1, instance: ids.cnc2, class: "equipment" }, w, env);
  assert.match(again.note, /already implied/);
  const two = await C.addClass({ section: ids.sA1, instance: ids.diep, class: "machines" }, w, env);
  assert.deepEqual(two.classes, ["machines"]);
});

t("open_node: an instance with its classes, the row it stands for and its notes; a connection homed higher is not shown", async () => {
  const hidden = rid(await db.adbCommand(`CREATE EDGE RELATES_TO FROM ${ids.cnc2} TO ${ids.diep} SET how = 'is owed overtime by', home = 'org', by_kind = 'worker'`));
  const f = await C.openNode({ node: ids.cnc2 }, FLOOR());
  assert.deepEqual(f.stands_for, ["mssql:dbo_Work_Center:CNC2"]);
  assert.deepEqual(f.classes, ["cnc machines"]);
  assert.ok(!f.connections.some((c) => c.id === hidden), "its home is above the reader");
  assert.ok(!f.connections.some((c) => c.a === ids.e3 || c.b === ids.e3), "an end above the reader");
  const o = await C.openNode({ node: ids.cnc2 }, ORG);
  assert.ok(o.connections.some((c) => c.id === hidden));
  await assert.rejects(C.openNode({ node: ids.toro }, FLOOR()), /nothing you can see/);
  const c = await C.openNode({ node: "machines" }, FLOOR());
  assert.equal(c.kind, "class");
  assert.deepEqual(c.parents, ["equipment"]);
  await db.adbCommand(`DELETE FROM ${hidden}`);
});

t("neighbourhood: two current connections out, words and current text, nothing above the reader, cut said plainly", async () => {
  const h = await C.neighbourhood([ids.e1], FLOOR());
  const nodes = new Map(h.nodes.map((n) => [n.id, n]));
  assert.ok(nodes.has(ids.cnc2) && nodes.has(ids.diep) && nodes.has(ids.sA1));
  assert.ok(nodes.has(ids.e2), "two connections out through CNC 2");
  assert.match(nodes.get(ids.e2).text, /back at full speed/, "a note's current text");
  assert.ok(!nodes.has(ids.e3) && !nodes.has(ids.e4) && !nodes.has(ids.toro));
  assert.ok(!h.nodes.some((n) => n.kind === "class" && n.class === "cnc machines"), "no class membership edges");
  assert.ok(h.connections.every((c) => typeof c.reads === "string" && c.reads.length));
  assert.equal(h.cut, undefined);
  const small = await C.neighbourhood([ids.e1], FLOOR(), { maxNodes: 2 });
  assert.equal(small.nodes.length, 2);
  assert.match(small.cut, /cut at 2 nodes: \d+ more/);
  const wide = await C.neighbourhood([ids.e1], ORG);
  assert.ok(wide.nodes.some((n) => n.id === ids.e3), "the root sees the ops note");
});

t("search_graph returns the neighbourhood of its matches", async () => {
  const { searchGraph } = await import("../src/search.js");
  const r = await searchGraph({ query: "spindle bearing noisy", neighbourhood: true }, FLOOR(), []);
  assert.ok(r.neighbourhood, "a neighbourhood comes back");
  assert.ok(r.neighbourhood.nodes.length > 0);
  assert.ok(!r.neighbourhood.nodes.some((n) => n.id === ids.e3));
});

t("the pass: lists new notes, connects with the notes it rests on at the strictest home, finishes, and is undone", async () => {
  const p = { user: "admin/connector:test", agent: "pass-1", role: { kind: "connector" } };
  const s = await C.passSections({}, p);
  assert.equal(s.since, null);
  assert.ok(s.sections.some((x) => x.note === ids.e3));
  assert.ok(!s.sections.some((x) => x.note === ids.sA1 || x.note === ids.sB1), "a note whose filing is not finished is not listed");
  const c = await C.passConnect({ a: ids.e3, b: ids.e2, how: "same bearing matter", notes: [ids.e3, ids.e2] }, p);
  const e = (await db.adbQuery(`SELECT home, by_kind, pass, rests_on FROM ${c.connection}`))[0];
  assert.deepEqual([e.home, e.by_kind, e.pass], ["ops", "pass", s.pass]);
  assert.deepEqual(e.rests_on.map(String).sort(), [ids.e2, ids.e3].sort());
  await assert.rejects(C.passConnect({ a: ids.e3, b: ids.e2, how: "again", notes: [ids.e3] }, p), /already connected/);
  await assert.rejects(C.passConnect({ a: "machines", b: "customers", how: "x", notes: [ids.e3] }, p), /two classes/);
  await assert.rejects(C.passConnect({ a: ids.e1, b: ids.toro, how: "x", notes: [] }, p), /notes/);
  const n = await C.neighbourhood([ids.e2], FLOOR());
  assert.ok(!n.connections.some((x) => x.id === c.connection), "a floor reader does not see a connection homed at ops");
  const f = await C.passFinish(p);
  assert.equal(f.added, 1);
  const next = await C.passSections({}, p);
  assert.ok(next.since);
  assert.equal(next.total, 0, "nothing filed since");
  const u = await C.undoPass(s.pass);
  assert.equal(u.removed, 1);
  assert.equal((await db.adbQuery(`SELECT count(*) AS n FROM RELATES_TO WHERE pass = :p`, { p: s.pass }))[0].n, 0);
});

t("the pool's HTTP side: pending lists what a new pass would, opening nothing; a pass is finished by its id", async () => {
  const p00 = { user: "admin/connector:t0", agent: "pass-0", role: { kind: "connector" } };
  // the pass above was undone: what it listed waits again, so a pass opens and finishes here
  assert.ok((await C.passSections({}, p00)).pass);
  await C.passFinish(p00);
  const before = (await db.adbQuery("SELECT count(*) AS n FROM ConnectPass"))[0].n;
  const empty = await C.passSections({}, p00);
  assert.equal(empty.pass, null, "nothing filed since the last pass: no pass opens");
  assert.equal(empty.total, 0);
  await assert.rejects(C.passFinish(p00), /no pass of yours is open/);
  assert.equal((await db.adbQuery("SELECT count(*) AS n FROM ConnectPass"))[0].n, before, "an empty graph or nothing new opens no pass");
  const p0 = await C.pendingSections();
  assert.ok(p0.since, "after the finished pass above");
  assert.equal(p0.sections.length, 0);
  assert.equal((await db.adbQuery("SELECT count(*) AS n FROM ConnectPass"))[0].n, before, "pending opens no pass");
  const newRid = rid(await db.adbCommand(`CREATE VERTEX Entity SET name = 'new §1', _kind = 'section', _home = 'floor', _doc_id = 'doc-new', _doc_title = 'doc-new', _section = 0, text_identity = 'A new note.', _filed_at = :f`, "sql", { f: new Date(Date.now() + 1000).toISOString() }));
  const newJob = randomUUID();
  await db.adbCommand("INSERT INTO Job SET id = :id, kind = 'review', status = 'running', payload = :p", "sql", { id: newJob, p: JSON.stringify({ record: "doc-new", sections: [newRid], home: "floor" }) });
  assert.equal((await C.pendingSections()).sections.length, 0, "approved and on record, but its filing is still running: not listed");
  await db.adbCommand("UPDATE Job SET status = 'done' WHERE id = :id", "sql", { id: newJob });
  const kick = randomUUID();
  await db.adbCommand("INSERT INTO Job SET id = :id, kind = 'review', status = 'pending', payload = :p", "sql", { id: kick, p: JSON.stringify({ record: "doc-new", sections: [newRid], home: "floor" }) });
  assert.equal((await C.pendingSections()).sections.length, 0, "a fresh worker still to file it (a kick-back): not listed");
  await db.adbCommand("UPDATE Job SET status = 'done' WHERE id = :id", "sql", { id: kick });
  const p1 = await C.pendingSections();
  assert.equal(p1.sections.length, 1);
  assert.deepEqual(Object.keys(p1.sections[0]).sort(), ["day", "note", "title"]);
  const p = { user: "admin/connector:test2", agent: "pass-2", role: { kind: "connector" } };
  const s = await C.passSections({}, p);
  assert.equal(s.total, 1);
  const f = await C.finishPassById(s.pass);
  assert.equal(f.finished, true);
  await assert.rejects(C.finishPassById(s.pass), /not open/);
  await assert.rejects(C.finishPassById("nope"), /no pass/);
});
