// December class analysis against a real ArcadeDB (analysis.js). Runs only with GR_TEST_ARCADEDB=1 and ARCADEDB_URL,
// ARCADEDB_DB, ARCADEDB_PASSWORD and POSITION_MAP_PATH (test/fixtures/positions.json) set, on an empty database it may
// fill: `test/connections-db.sh test/analysis.db.test.js` starts one, runs this and takes it down.
import { test, before } from "node:test";
import assert from "node:assert/strict";

const ON = process.env.GR_TEST_ARCADEDB === "1";
const t = ON ? test : test.skip;

let db, A, K, ids = {};
const actor = { user: "admin/master:test", agent: "test", run: "an-test-1" };
const rid = (r) => String(r?.[0]?.["@rid"] ?? r?.[0]?.rid);
const classes = async () => (await K.allClasses()).filter((c) => c.status !== "retired");
const byName = async (n) => (await K.allClasses()).find((c) => c.name === n);
const classesOf = async (i) => (await db.adbQuery(`SELECT @in AS c FROM INSTANCE_OF WHERE @out = ${i}`)).map((e) => String(e.c));

before(async () => {
  if (!ON) return;
  db = await import("../src/db.js");
  const scope = await import("../src/scope.js");
  scope.loadPositionMap();
  const { statements } = await import("../src/model/schema.js");
  await db.adbCommand("CREATE VERTEX TYPE Entity IF NOT EXISTS");
  for (const [p, ty] of Object.entries({ _home: "STRING", _kind: "STRING", _homes: "LIST", _doc_id: "STRING", name: "STRING", text_identity: "STRING", _valid_until: "STRING", _written_by: "STRING", label: "STRING", _keys: "LIST", _norm: "STRING", _class_key: "STRING" })) await db.adbCommand(`CREATE PROPERTY Entity.${p} IF NOT EXISTS ${ty}`);
  for (const s of statements()) await db.adbCommand(s);
  A = await import("../src/analysis.js");
  K = await import("../src/classes.js");
});

t("with no filed note a run says so, changes nothing and gets no brief", async () => {
  const before = (await classes()).length;
  const r = await A.startAnalysisRun("admin");
  assert.equal(r.empty, true);
  assert.equal(r.brief, undefined);
  assert.match(r.summary, /only meaningful in an existing environment/);
  const s = await A.analysisState(r.run);
  assert.equal(s.status, "done");
  assert.deepEqual(s.changes, []);
  assert.equal((await classes()).length, before);
});

t("the tree and its signal; then a run on a graph with filed notes gets a brief carrying them", async () => {
  const actorD = { user: "admin/master:disc", run: "run-d" };
  await K.createClass({ name: "Equipment", parents: ["resource"], description: "machines and tools", evidence: [{ kind: "notes", note: "the outline" }] }, actorD);
  await K.createClass({ name: "Work Center", parents: ["resource"], description: "rows of dbo_Work_Center", evidence: [{ kind: "notes", note: "the table" }] }, actorD);
  await K.createClass({ name: "Vendor Record", parents: ["agent"], description: "rows of dbo_Vendor", evidence: [{ kind: "notes", note: "the table" }] }, actorD);
  await K.createClass({ name: "Supplier", parents: ["agent"], description: "companies we buy from", evidence: [{ kind: "notes", note: "the outline" }] }, actorD);
  await K.createClass({ name: "Vendor Contact", parents: ["Vendor Record"], description: "people at vendors", evidence: [{ kind: "notes", note: "x" }] }, actorD);
  const v = async (sql, p) => rid(await db.adbCommand(`CREATE VERTEX Entity SET ${sql}`, "sql", p));
  const thing = async (k, label, keys = []) => (ids[k] = await v("name = :n, label = :n, _norm = :norm, _kind = 'thing', _home = 'everyone', _homes = ['everyone'], _keys = :k", { n: label, norm: label.toLowerCase(), k: keys }));
  await thing("cnc2", "CNC 2", ["mssql:dbo_Work_Center:CNC2"]);
  await thing("fork", "Toyota forklift", ["mssql:dbo_Equipment:FL-TOYOTA"]);
  await thing("toro", "Toro", ["mssql:dbo_Vendor:TORO"]);
  for (const [i, c] of [["cnc2", "Work Center"], ["fork", "Work Center"], ["toro", "Vendor Record"]]) await db.adbCommand(`CREATE EDGE INSTANCE_OF FROM ${ids[i]} TO ${(await byName(c)).rid} SET home = 'everyone'`);
  ids.note = await v("name = 'n1', _kind = 'section', _home = 'everyone', _doc_title = 'forklift near miss', _filed_at = '2026-12-14T00:00:00Z'");
  ids.exp = await v("name = 'e1', _kind = 'section', _home = 'everyone', _doc_title = 'Explored: Work Center', heading = 'CNC 2', _explored = 'run-d'");
  await db.adbCommand(`CREATE EDGE ABOUT FROM ${ids.note} TO ${ids.fork} SET role = 'about'`);
  await db.adbCommand(`CREATE EDGE ABOUT FROM ${ids.note} TO ${(await byName("Vendor Record")).rid} SET role = 'about', words = 'the supplier'`);
  await db.adbCommand(`CREATE EDGE RELATES_TO FROM ${ids.note} TO ${(await byName("Vendor Record")).rid} SET how = 'mentions', by_kind = 'worker'`);
  assert.equal(await A.filedNoteCount(), 1, "exploration notes are not filed notes");
  const s = await A.signalsText();
  assert.match(s, /- Work Center/);
  assert.match(s, /CNC 2 \| key mssql:dbo_Work_Center:CNC2/);
  assert.match(s, /Toyota forklift .*filed notes 1: .*"forklift near miss"/);
  assert.match(s, /is linked to the class as "the supplier"/);
  assert.match(s, /\[a root: not changed\]/);
  const r = await A.startAnalysisRun("admin");
  assert.equal(r.empty, false);
  assert.equal(r.filed, 1);
  assert.match(r.brief, /Class analysis, run an-/);
  assert.match(r.brief, /Toyota forklift/);
  ids.run = r.run;
});

t("add_subclass: under its parents, where they are seen, with the instances moved from the class above; recorded with its reason", async () => {
  const a = { ...actor, run: ids.run };
  await assert.rejects(A.addSubclass({ name: "Mobile equipment", parents: ["Equipment"], members_are: "vehicles", reason: "short" }, a), /reason/);
  const r = await A.addSubclass({ name: "Machine", parents: ["Work Center"], members_are: "the machines work moves through", instances: [ids.cnc2], reason: "CNC 2 is a machine: notes speak of its bearing and speed, not of a station" }, a);
  assert.deepEqual(r.moved, ["CNC 2"]);
  const m = await byName("Machine");
  assert.equal(m.home, (await byName("Work Center")).home, "seen where its parent is");
  assert.equal(m.home_from, "parents");
  assert.deepEqual(await classesOf(ids.cnc2), [m.rid], "moved, not copied");
  const s = await A.analysisState(ids.run);
  assert.deepEqual(s.changes.map((c) => c.kind), ["add_subclass", "move_instance"]);
  assert.match(s.changes[0].reason, /notes speak of its bearing/);
  assert.equal(s.changes[1].from, "Work Center");
  assert.equal(s.changes[1].to, "Machine");
});

t("move_instance, move_class and rename_class; roots and position mirrors are refused", async () => {
  const a = { ...actor, run: ids.run };
  await A.moveInstance({ instance: "Toyota forklift", to: "Equipment", reason: "a forklift is equipment, not a work center: the near miss note" }, a);
  assert.deepEqual(await classesOf(ids.fork), [(await byName("Equipment")).rid]);
  await A.moveClass({ class: "Machine", parents: ["Equipment"], reason: "machines are equipment the shop owns, a station is a place" }, a);
  assert.deepEqual((await byName("Machine")).parent_names, ["Equipment"]);
  await A.renameClass({ class: "Work Center", to: "Station", reason: "the shop says station; work center is the ERP's word" }, a);
  assert.ok(await byName("Station"));
  assert.equal(await byName("Work Center"), undefined);
  await assert.rejects(A.renameClass({ class: "resource", to: "Stuff", reason: "a root may not be renamed by analysis" }, a), /roots/);
  await assert.rejects(A.moveClass({ class: "Machine", parents: ["Machine"], reason: "a cycle is refused by the tree" }, a), /cycle/);
  const mirror = (await K.allClasses()).find((c) => c.mirror);
  if (mirror) await assert.rejects(A.renameClass({ class: mirror.name, to: "Whatever", reason: "a mirror changes in authentik only" }, a), /mirrors a position/);
});

t("merge_classes: instances, note links, relationships and subclasses go to the other; the class is retired; no note removed", async () => {
  const a = { ...actor, run: ids.run };
  const notes = Number((await db.adbQuery("SELECT count(*) AS n FROM Entity WHERE _kind = 'section'"))[0].n);
  const r = await A.mergeClasses({ class: "Vendor Record", into: "Supplier", reason: "Vendor Record copies dbo_Vendor; the organization's kind is the supplier, as the note says" }, a);
  assert.equal(r.instances, 1);
  assert.equal(r.note_links, 1);
  assert.equal(r.relationships, 1);
  assert.equal(r.subclasses, 1);
  const sup = await byName("Supplier");
  assert.deepEqual(await classesOf(ids.toro), [sup.rid]);
  assert.equal((await byName("Vendor Record")).status, "retired");
  assert.equal((await byName("Vendor Record")).merged_into, "supplier");
  assert.deepEqual((await byName("Vendor Contact")).parent_names, ["Supplier"]);
  const about = await db.adbQuery(`SELECT words FROM ABOUT WHERE @out = ${ids.note} AND @in = ${sup.rid}`);
  assert.equal(about[0]?.words, "the supplier");
  assert.equal(Number((await db.adbQuery("SELECT count(*) AS n FROM Entity WHERE _kind = 'section'"))[0].n), notes);
  const s = await A.analysisState(ids.run);
  assert.deepEqual(s.changes.map((c) => c.kind), ["add_subclass", "move_instance", "move_instance", "move_class", "rename_class", "merge_classes"]);
  await A.setAnalysisStatus(ids.run, { status: "done", summary: "five changes" });
  assert.equal((await A.analysisState()).status, "done");
});
