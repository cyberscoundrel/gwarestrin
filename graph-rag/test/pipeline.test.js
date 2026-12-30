// The write pipeline's code-only steps (graph-rag/eval/pipeline): candidate search, form generation and its check,
// validation, the second opinion's comparison, duplicate refusal, the by-reference executor, and one pass of the
// whole queue over fakes. No model, no database, no network.
import { test } from "node:test";
import assert from "node:assert/strict";
import { dataset, COMMIT, MAP, POSITIONS } from "../eval/s0.mjs";
import { TEST_SHAPES } from "../src/sources.js";
import { findCandidates, tableInfo, tokens } from "../eval/pipeline/candidates.mjs";
import { checkAnswer, shapeOf, sourceForm, referencesFor, validateAdd, validateUpdate, formSchema } from "../eval/pipeline/forms.mjs";
import { compareChoices, compareClasses, compareFields, textAgrees } from "../eval/pipeline/agree.mjs";
import { duplicateKey, execute, proposalId, proposalStore, rightsOf } from "../eval/pipeline/proposals.mjs";
import { ask, fakeClient, newStats, parseJson } from "../eval/pipeline/llm.mjs";
import { choosePrompt, fillPrompt, shuffled, splitPrompt } from "../eval/pipeline/prompts.mjs";
import { checkSplit, fileRecord, loadTables, newContext, runQueue } from "../eval/pipeline/pipeline.mjs";
import { fakeGraph, fakePolicy, fakeSource } from "../eval/pipeline/fakes.mjs";

const tablesOf = (data = dataset()) => Object.fromEntries(Object.entries(data).map(([t, v]) => [t, { pk: v.primaryKey[0], rows: v.rows, shape: TEST_SHAPES[t] ?? null }]));
const TABLES = tablesOf();
const keysOf = (s, ids) => ids.map((id) => s.candidates[id].key);
const group = (s, term, table) => s.groups.find((g) => g.term.toLowerCase() === term.toLowerCase() && g.table === table);
const DAY = "2026-11-12T08:00:00.000Z";

// ---- step 2 ----

test("candidates: an exact key is settled by code, a name is not", () => {
  const s = findCandidates({ piece: "Job 3260372 for BSE needs certs with the shipment.", tables: TABLES });
  const job = group(s, "3260372", "dbo_Job");
  assert.ok(job?.auto, "the job number is the key of one row");
  assert.deepEqual(keysOf(s, job.candidates), ["dbo_Job:3260372"]);
  assert.ok(group(s, "BSE", "dbo_Customer")?.auto, "BSE is written as its key");
  const m = findCandidates({ piece: "Feels like quotes stall everywhere lately, not just Montana.", tables: TABLES });
  const mont = group(m, "MONTANA", "dbo_Customer");
  assert.ok(mont && !mont.auto, "Montana in another letter case goes to the model");
});

test("candidates: two rows by one name are one mention with two choices", () => {
  const s = findCandidates({ piece: "Diep heard it grinding at low RPM.", tables: TABLES });
  const g = group(s, "Diep", "dbo_Employee");
  assert.deepEqual(keysOf(s, g.candidates).sort(), ["dbo_Employee:NGDT", "dbo_Employee:NGUD"]);
  assert.equal(g.auto, false);
});

test("candidates: the same number in two tables is settled in neither", () => {
  const s = findCandidates({ piece: "The Toro guy wants their PO 4471 rushed, can we move it ahead of BSE?", tables: TABLES });
  const job = group(s, "4471", "dbo_Job");
  const so = group(s, "4471", "dbo_Sales_Order");
  assert.ok(job && so, "job 4471 and the sales order whose customer PO is 4471");
  assert.equal(job.auto, false);
  assert.equal(so.auto, false);
  assert.ok(group(s, "TORO", "dbo_Customer"));
});

test("candidates: small numbers name no row, and a common word finds nothing", () => {
  const s = findCandidates({ piece: "Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target.", tables: TABLES });
  assert.ok(!s.groups.some((g) => g.table === "dbo_Job_Operation" || g.table === "dbo_Time_Punch"), "4, 6 and 8 are not keys");
  assert.ok(group(s, "CNC 1", "dbo_Work_Center")?.auto);
});

test("candidates: a find that only occurs inside a longer one belongs to the longer one", () => {
  const v = findCandidates({ piece: "John Henry Foster quoted $1,840 a year for quarterly compressor service.", tables: TABLES });
  assert.ok(!v.groups.some((g) => g.table === "dbo_Employee"), "John Fraley is not found by the John of John Henry Foster");
  const s = findCandidates({ piece: "Lucas says INSPECT-2 is down.", tables: TABLES });
  assert.ok(!s.groups.some((g) => g.term === "inspect"), "the word inside the key finds nothing of its own");
  const j = findCandidates({ piece: "Ask John F. about the assembly fixtures.", tables: TABLES });
  assert.deepEqual(keysOf(j, group(j, "John", "dbo_Employee").candidates), ["dbo_Employee:FRAJ"]);
  const e = findCandidates({ piece: "Correction: only Exatron job 3260356 shipped Thursday.", tables: TABLES });
  assert.ok(group(e, "EXATRON", "dbo_Customer").auto, "its key in another letter case, with its name as written");
});

test("candidates: rows connected to what the piece names are offered as places to write, never as mentions", () => {
  const s = findCandidates({ piece: "Exatron moved the floater due date to December 12 and will take partial shipments.", tables: TABLES });
  const related = keysOf(s, s.related);
  assert.ok(related.includes("dbo_Job:3260357") && related.includes("dbo_Job:3260410"), `the two floater jobs: ${related}`);
  assert.ok(!s.groups.some((g) => g.table === "dbo_Job"));
  assert.ok(related.indexOf("dbo_Job:3260357") < related.indexOf("dbo_Job:3260356") || !related.includes("dbo_Job:3260356"), "jobs for both the customer and the part come first");
});

test("candidates: names found nowhere are offered for a decision; note codes too", () => {
  const k = findCandidates({ piece: "Kayla accepted the permanent job; she starts as permanent December 1.", tables: TABLES });
  assert.deepEqual(k.unmatched.map((u) => u.term), ["Kayla"]);
  const v = findCandidates({ piece: "Per ux-z03, John Henry Foster quoted $1,840 a year for quarterly compressor service.", tables: TABLES });
  assert.ok(v.unmatched.some((u) => u.term === "ux-z03"));
  assert.ok(!v.unmatched.some((u) => /John|Foster/.test(u.term)), "a name the search found is not offered as new");
  assert.deepEqual(keysOf(v, group(v, "John Henry Foster", "dbo_Vendor").candidates), ["dbo_Vendor:JOHNH"]);
  const t = findCandidates({ piece: "The holiday schedule is posted next to the time clock.", tables: TABLES });
  assert.deepEqual(t.unmatched, [], "ordinary lower-case words are never offered as things");
});

test("candidates: a graph node with no source row is found by its name", () => {
  const s = findCandidates({ piece: "Kayla wants her forklift certification.", tables: TABLES, things: [{ rid: "#1:9", name: "Kayla", classes: ["employee"] }] });
  const g = group(s, "Kayla", "graph");
  assert.equal(s.candidates[g.candidates[0]].rid, "#1:9");
  assert.ok(!s.unmatched.some((u) => u.term === "Kayla"));
  assert.deepEqual(keysOf(s, group(s, "forklift", "dbo_Equipment").candidates).sort(), ["dbo_Equipment:FL-HYSTER", "dbo_Equipment:FL-TOYOTA"]);
});

test("candidates: table shapes say what each column takes", () => {
  const m = tableInfo("dbo_Maintenance", TABLES.dbo_Maintenance, TABLES);
  const col = (n) => m.columns.find((c) => c.name === n);
  assert.equal(m.adds, true);
  assert.equal(col("Maintenance").kind, "key");
  assert.deepEqual(col("Status"), { name: "Status", kind: "choice", values: ["Open", "Closed"], required: true });
  assert.equal(col("Equipment").references, "dbo_Equipment");
  assert.equal(col("Opened").kind, "date");
  const j = tableInfo("dbo_Job", TABLES.dbo_Job, TABLES);
  assert.equal(j.columns.find((c) => c.name === "Certs_Required").kind, "yesno");
  const e = tableInfo("dbo_Equipment", TABLES.dbo_Equipment, TABLES);
  assert.equal(e.columns.find((c) => c.name === "Work_Center").references, "dbo_Work_Center", "a column named as another table's key is read as holding its keys");
  assert.deepEqual(tokens("Exatron's floaters"), ["exatron", "floater"]);
});

// ---- steps 4 and 5 ----

const formFor = (table, row, offered = {}) => {
  const info = tableInfo(table, TABLES[table], TABLES);
  const shape = shapeOf(info, TEST_SHAPES[table] ?? null);
  return { info, shape, form: sourceForm({ info, row, offered, recordedAt: DAY }), references: referencesFor(shape, TABLES) };
};

test("form: a fixed choice is written as the column spells it; text must be the note's own words", () => {
  const row = TABLES.dbo_Work_Center.rows.find((r) => r.Work_Center === "INSPECT-2");
  const { form, shape, references } = formFor("dbo_Work_Center", row);
  const text = "Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait.";
  const ok = checkAnswer({ fields: { Status: "down", Status_Note: "down until the gauge is recalibrated" } }, form, { text, recordedAt: DAY, shape, references, row });
  assert.deepEqual(ok.fields, { Status: "Down", Status_Note: "down until the gauge is recalibrated" });
  assert.deepEqual(ok.errors, []);
  const bad = checkAnswer({ fields: { Status: "Broken", Status_Note: "Gauge needs recalibration", Name: "x", Department: "Quality" } }, form, { text, recordedAt: DAY, shape, references, row });
  assert.deepEqual(bad.fields, {});
  assert.deepEqual(bad.errors.map((e) => [e.column, e.kind]), [["Status", "value"], ["Status_Note", "value"], ["Name", "column"]]);
  assert.deepEqual(bad.dropped, ["Department"], "a value the row already holds is not a write");
  assert.equal(formSchema(form).properties.fields.properties.Status.enum.includes("Down"), true);
});

test("form: a new row's date defaults to the record's day, and a key column takes only a found key", () => {
  const { form, shape, references } = formFor("dbo_Maintenance", null, { dbo_Work_Center: ["CNC 1"], dbo_Equipment: [] });
  const text = "Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7.";
  assert.equal(form.columns.find((c) => c.name === "Opened").default, "2026-11-12");
  const r = checkAnswer({ fields: { Work_Center: "CNC 1", Description: "Topped up and rechecked at 7", Status: "Closed", Maintenance: 99 } }, form, { text, recordedAt: DAY, shape, references });
  assert.deepEqual(r.fields, { Work_Center: "CNC 1", Description: "Topped up and rechecked at 7", Status: "Closed", Opened: "2026-11-12" });
  assert.deepEqual(r.defaulted, ["Opened"]);
  assert.deepEqual(r.dropped, ["Maintenance"], "the key is the source's");
  const t = "Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.";
  const e = checkAnswer({ fields: { Equipment: "the Hyd-Mech blade", Description: "Swapped the Hyd-Mech blade", Status: "Closed" } }, formFor("dbo_Maintenance", null, { dbo_Equipment: ["SAW-BLADE"] }).form, { text: t, recordedAt: DAY, shape, references });
  assert.equal(e.errors.find((x) => x.column === "Equipment").kind, "value", "words from the note are not a key");
  assert.ok(!("Equipment" in e.fields));
  const miss = checkAnswer({ fields: { Work_Center: "CNC 1" } }, form, { text, recordedAt: DAY, shape, references });
  assert.deepEqual(miss.errors.filter((x) => x.kind === "required").map((x) => x.column), ["Description", "Status"]);
});

test("form: a date must be the note's, in the year nearest the record's day", () => {
  const row = TABLES.dbo_Job.rows.find((r) => r.Job === 3260357);
  const { form, shape, references } = formFor("dbo_Job", row);
  const text = "Exatron moved the floater due date to December 12 and will take partial shipments.";
  const at = (v) => checkAnswer({ fields: { Promised_Date: v } }, form, { text, recordedAt: DAY, shape, references, row });
  assert.deepEqual(at("2026-12-12").fields, { Promised_Date: "2026-12-12" });
  assert.equal(at("2025-12-12").errors.length, 1);
  assert.equal(at("December 12").errors.length, 1);
  assert.equal(at("2026-12-15").errors.length, 1);
  assert.equal(checkAnswer({ fields: { Order_Quantity: 1200 } }, form, { text, recordedAt: DAY, shape, references, row }).errors.length, 1, "a number the note doesn't give");
});

test("validate: the row must be named in the note, or be its only match", () => {
  const text = "Exatron moved the floater due date to December 12 and will take partial shipments.";
  const row = TABLES.dbo_Job.rows.find((r) => r.Job === 3260357);
  const shape = shapeOf(tableInfo("dbo_Job", TABLES.dbo_Job, TABLES), TEST_SHAPES.dbo_Job);
  const v = validateUpdate({ text, table: "dbo_Job", row, fields: { Promised_Date: "2026-12-12" }, tables: TABLES, shape, recordedAt: DAY });
  assert.equal(v.ok, false);
  assert.equal(v.failed, 2);
  const named = validateUpdate({ text: "Correction: only Exatron job 3260356 shipped Thursday.", table: "dbo_Job", row: TABLES.dbo_Job.rows.find((r) => r.Job === 3260356), fields: { Status: "Complete", Shipped_Quantity: 800 }, tables: TABLES, shape, recordedAt: DAY });
  assert.equal(named.failed, 3);
  assert.deepEqual(named.passing, { Status: "Complete" });
  assert.deepEqual(Object.keys(named.failing), ["Shipped_Quantity"]);
  const mshape = shapeOf(tableInfo("dbo_Maintenance", TABLES.dbo_Maintenance, TABLES), TEST_SHAPES.dbo_Maintenance);
  const add = validateAdd({ text: "Coolant on CNC 1 read 4 percent. Topped up and rechecked at 7.", table: "dbo_Maintenance", data: { Work_Center: "CNC 1", Description: "Topped up and rechecked at 7", Status: "Closed", Opened: "2026-11-12" }, tables: TABLES, shape: mshape, recordedAt: DAY });
  assert.equal(add.ok, true);
  assert.equal(add.existing, null);
});

// ---- step 7 ----

test("second opinion: agreement lands links and the target; disagreement is a question or a dropped link", () => {
  const s = findCandidates({ piece: "Diep says CNC 2 is down, the forklift too.", tables: TABLES });
  const diep = group(s, "Diep", "dbo_Employee");
  const fork = group(s, "forklift", "dbo_Equipment");
  const wc = group(s, "CNC 2", "dbo_Work_Center");
  assert.equal(wc.auto, true);
  const base = { unmatched: {}, destination: "source", target: wc.candidates[0] };
  const same = compareChoices({ ...base, mentions: { [diep.id]: diep.candidates[0], [fork.id]: "none" } }, { ...base, mentions: { [diep.id]: diep.candidates[0], [fork.id]: "none" } }, s);
  assert.deepEqual(same.links.sort(), [wc.candidates[0], diep.candidates[0]].sort());
  assert.equal(same.source.target, wc.candidates[0]);
  assert.equal(same.question, null);
  assert.deepEqual(same.disagreements, []);
  const differ = compareChoices({ ...base, mentions: { [diep.id]: diep.candidates[0], [fork.id]: fork.candidates[0] } }, { ...base, destination: "graph", target: "none", mentions: { [diep.id]: diep.candidates[1], [fork.id]: "none" } }, s);
  assert.equal(differ.question.kind, "destination");
  assert.deepEqual(differ.linkQuestions.map((q) => q.group), [diep.id], "a strong mention they disagree on is asked");
  assert.deepEqual(differ.weakDropped.map((q) => q.group), [fork.id], "a word-level mention they disagree on is dropped, not asked");
  assert.deepEqual(differ.links, [wc.candidates[0]], "the row code settled is linked either way");
  const unclear = compareChoices({ ...base, mentions: {}, target: "cant_tell" }, { ...base, mentions: {}, target: "cant_tell" }, s);
  assert.equal(unclear.question.kind, "target-unclear");
  const graphOnly = compareChoices({ ...base, mentions: {}, destination: "both" }, { ...base, mentions: {} }, s);
  assert.equal(graphOnly.question, null);
  assert.equal(graphOnly.graph.wants, false, "a graph note needs both calls");
  assert.equal(graphOnly.source.wants, true);
});

test("second opinion: something new needs both calls", () => {
  const s = findCandidates({ piece: "Kayla accepted the permanent job.", tables: TABLES });
  const u = s.unmatched[0].id;
  const base = { mentions: {}, destination: "graph", target: "none" };
  assert.deepEqual(compareChoices({ ...base, unmatched: { [u]: "new:employee" } }, { ...base, unmatched: { [u]: "new:employee" } }, s).newThings, [u]);
  assert.deepEqual(compareChoices({ ...base, unmatched: { [u]: "new:employee" } }, { ...base, unmatched: { [u]: "not_a_thing" } }, s).newThings, []);
});

test("second opinion: fields are compared one by one; free text by what it quotes", () => {
  const { form } = formFor("dbo_Work_Center", TABLES.dbo_Work_Center.rows[0]);
  const r = compareFields({ Status: "Down", Status_Note: "down until the gauge is recalibrated" }, { Status: "Down", Status_Note: "INSPECT-2 is down until the gauge is recalibrated" }, form);
  assert.deepEqual(r.agreed, { Status: "Down", Status_Note: "down until the gauge is recalibrated" });
  const d = compareFields({ Status: "Down", Status_Note: "down until the gauge is recalibrated" }, { Status: "Up" }, form);
  assert.deepEqual(d.agreed, {});
  assert.deepEqual(d.disagreed.map((x) => x.column).sort(), ["Status", "Status_Note"]);
  assert.equal(textAgrees("Topped up and rechecked at 7", "rechecked at 7"), true);
  assert.equal(textAgrees("worn spindle bearing", "run CNC 2 at reduced speed"), false);
});

test("second opinion: classes agree on the nearest class both sit under, or not at all", () => {
  const classes = fakeGraphClasses();
  assert.deepEqual(compareClasses({ class: "event" }, { class: "event" }, classes), { ok: true, how: "same", class: "event" });
  assert.equal(compareClasses({ class: "decision" }, { class: "maintenance_issue" }, classes).class, "event");
  assert.equal(compareClasses({ class: "commitment" }, { class: "event" }, classes).ok, false);
  const bothNew = compareClasses({ class: "new", name: "Vendor Quote", parent: "commitment" }, { class: "new", name: "Quote", parent: "commitment" }, classes);
  assert.deepEqual(bothNew, { ok: true, how: "same", class: "new", new: { name: "Vendor Quote", parent: "commitment" } });
  assert.deepEqual(compareClasses({ class: "new", name: "Vendor Quote", parent: "commitment" }, { class: "commitment" }, classes), { ok: true, how: "ancestor", class: "commitment" }, "one call saying new makes nothing new");
});
function fakeGraphClasses() {
  return fakeGraph().state.classes;
}

// ---- step 6 ----

const ENV = { map: MAP, positions: POSITIONS, commit: COMMIT, shapes: TEST_SHAPES };

test("rights: the authority map stands in for database permissions", () => {
  assert.equal(rightsOf({ position: "floor", table: "dbo_Job", action: "update", columns: ["Status"] }, ENV).allowed, true);
  assert.equal(rightsOf({ position: "ops", table: "dbo_Job", action: "update", columns: ["Status"] }, ENV).allowed, true, "a position above holds it too");
  assert.match(rightsOf({ position: "floor", table: "dbo_Purchase_Order", action: "add", columns: ["Vendor"] }, ENV).why, /Operations/);
  assert.match(rightsOf({ position: "org", table: "dbo_Employee", action: "add", columns: ["First_Name"] }, ENV).why, /takes no writes/);
  assert.match(rightsOf({ position: "ops", table: "dbo_Job", action: "add", columns: ["Status"] }, ENV).why, /no new rows/);
  assert.equal(rightsOf({ position: "ops", table: "dbo_Maintenance", action: "add", columns: ["Description"] }, ENV).allowed, true);
});

const proposal = (over = {}) => ({ record: "doc:1", piece: 0, action: "update", table: "dbo_Job", key: 3260356, fields: { Status: "Complete" }, expected: { ...dataset().dbo_Job.rows.find((r) => r.Job === 3260356) }, writer: { person: "bob", position: "floor" }, ...over });
const rights = (p) => rightsOf({ position: p.writer.position, table: p.table, action: p.action, columns: Object.keys(p.fields) }, ENV);

test("store: a duplicate of the same piece and target is refused", () => {
  const store = proposalStore();
  const first = store.put(proposal());
  assert.equal(first.duplicate, false);
  const again = store.put(proposal({ fields: { Status: "Closed" } }));
  assert.equal(again.duplicate, true);
  assert.equal(again.id, first.id);
  assert.deepEqual(store.get(first.id).fields, { Status: "Complete" }, "the first one stands, unchanged");
  assert.equal(store.put(proposal({ piece: 1 })).duplicate, false, "another piece is another write");
  assert.equal(store.put(proposal({ key: 3260357 })).duplicate, false, "another row is another write");
  assert.equal(duplicateKey(proposal({ action: "add", key: null })), "doc:1|0|add|dbo_Job|new");
});

test("executor: applies exactly the stored proposal, by its id, once", async () => {
  const src = fakeSource(dataset());
  const store = proposalStore();
  const { id } = store.put(proposal());
  const r = await execute(id, { store, write: src.write, rights });
  assert.equal(r.status, "written");
  assert.deepEqual(src.writes, [{ action: "update", table: "dbo_Job", key: 3260356, fields: { Status: "Complete" } }]);
  assert.equal((await execute(id, { store, write: src.write, rights })).status, "refused", "a settled proposal is not executed again");
  assert.equal((await execute("nope", { store, write: src.write, rights })).status, "refused");
  assert.equal(src.writes.length, 1);
  assert.equal(proposalId(store.get(id)), id, "the id is the content's hash");
  assert.throws(() => (store.get(id).fields = {}), "a stored proposal can't be changed");
});

test("executor: a row that changed since it was read is not written", async () => {
  const src = fakeSource(dataset());
  const store = proposalStore();
  const { id } = store.put(proposal());
  await src.write.update("dbo_Job", { key_value: 3260356 }, { Priority: 1 });
  const r = await execute(id, { store, write: src.write, rights });
  assert.equal(r.status, "stale");
  assert.deepEqual(r.changed, ["Priority"]);
  assert.equal(src.tables.dbo_Job.rows.find((x) => x.Job === 3260356).Status, "Active");
});

test("executor: a write the writer's rights don't allow stays stored, marked as needing someone who has them", async () => {
  const src = fakeSource(dataset());
  const store = proposalStore();
  const { id } = store.put(proposal({ action: "add", table: "dbo_Purchase_Order", key: null, expected: null, fields: { Vendor: "HYDMECH", Description: "three saw blades", Order_Date: "2026-11-12", Status: "Open" } }));
  const r = await execute(id, { store, write: src.write, rights });
  assert.equal(r.status, "needs_rights");
  assert.equal(src.writes.length, 0);
  assert.equal(store.state(id).status, "needs_rights");
  const asAlice = store.put(proposal({ record: "doc:2", action: "add", table: "dbo_Purchase_Order", key: null, expected: null, writer: { person: "alice", position: "ops" }, fields: { Vendor: "HYDMECH", Description: "three saw blades", Order_Date: "2026-11-12", Status: "Open" } }));
  const w = await execute(asAlice.id, { store, write: src.write, rights });
  assert.equal(w.status, "written");
  assert.equal(w.row.Purchase_Order, 3, "the key is the source's");
});

// ---- the model call ----

test("model answers: JSON only, checked against the choices, one retry", async () => {
  assert.deepEqual(parseJson('```json\n{"a": 1}\n```').value, { a: 1 });
  assert.deepEqual(parseJson('Here you go: {"a": {"b": 2}} thanks').value, { a: { b: 2 } });
  assert.equal(parseJson("no").ok, false);
  assert.equal(parseJson("").ok, false);
  const prompt = { system: "s", user: "u", meta: { step: "choose" }, check: (v) => (v.destination === "graph" ? [] : ["destination must be graph"]) };
  let n = 0;
  const flaky = fakeClient(() => (++n === 1 ? "not json at all" : { destination: "graph" }));
  const stats = newStats();
  const r = await ask({ client: flaky, prompt, stats });
  assert.equal(r.ok, true);
  assert.equal(r.attempts, 2);
  assert.deepEqual([stats.calls, stats.unparseable, stats.retries, stats.unanswered], [2, 1, 1, 0]);
  const wrong = await ask({ client: fakeClient(() => ({ destination: "source" })), prompt, stats });
  assert.equal(wrong.ok, false);
  assert.deepEqual([stats.outside_choices, stats.unanswered], [2, 1]);
});

test("prompts: the second reader sees the same choices in another order", () => {
  const rec = { note: "ux-x", person: "bob", document: { title: "t", recorded_by: "bob", position: "floor", recorded_at: DAY, sections: [{ text: "Diep heard CNC 2 grinding. Kayla saw it too." }] } };
  const piece = { section: 1, text: "Diep heard CNC 2 grinding." };
  const s = findCandidates({ piece: piece.text, tables: TABLES });
  const classes = fakeGraphClasses().filter((c) => c.rows_are_nodes);
  const a = choosePrompt({ rec, piece, shortlist: s, thingClasses: classes, reader: "A", seed: 7 });
  const b = choosePrompt({ rec, piece, shortlist: s, thingClasses: classes, reader: "B", seed: 7 });
  assert.notEqual(a.system, b.system);
  for (const id of Object.keys(s.candidates)) assert.ok(a.user.includes(`${id}:`) && b.user.includes(`${id}:`), `${id} is in both`);
  const g = group(s, "Diep", "dbo_Employee");
  assert.deepEqual(a.check({ mentions: { [g.id]: g.candidates[0] }, unmatched: {}, destination: "graph", target: "none" }), []);
  assert.ok(a.check({ mentions: { [g.id]: "c99" }, unmatched: {}, destination: "source", target: "none" }).length >= 2);
  assert.deepEqual(a.check({ mentions: { [g.id]: "cant_tell" }, unmatched: {}, destination: "source", target: "new_row:Maintenance" }), []);
  assert.notDeepEqual(shuffled([1, 2, 3, 4, 5, 6, 7, 8], 3), [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(shuffled([1, 2, 3], null), [1, 2, 3]);
  assert.deepEqual(splitPrompt(rec).check({ pieces: [{ section: 2, text: "x" }] }).length, 2);
  const f = fillPrompt({ rec, piece, form: null, graph: { classes: fakeGraphClasses() }, reader: "A" });
  assert.deepEqual(f.check({ class: "event", content: "Diep heard CNC 2 grinding." }), []);
  assert.equal(f.check({ class: "new", new_class: { name: "Noise", parent: "nope" }, content: "Diep heard CNC 2 grinding." }).length, 1);
});

// ---- the whole queue over fakes ----

const record = (note, person, position, text, title = note) => ({ note, person, document: { title, recorded_by: person, position, recorded_at: DAY, reason: "test", sections: [{ text }] } });

async function run(records, { variantB = "plain", data = dataset() } = {}) {
  const src = fakeSource(data);
  const graph = fakeGraph();
  const policy = { A: fakeClient(fakePolicy("plain")), B: fakeClient(fakePolicy(variantB)) };
  const ctx = newContext({ clients: { split: policy.A, A: policy.A, B: policy.B }, stats: newStats(), seed: 1, shapes: TEST_SHAPES, write: src.write, store: proposalStore(), graph, classes: graph.classes });
  ctx.tables = await loadTables(src.read, TEST_SHAPES);
  ctx.reload = async (t) => Object.assign(ctx.tables, await loadTables(src.read, TEST_SHAPES, [t]));
  ctx.rights = rights;
  await runQueue(ctx, records, { concurrency: 2 });
  return { ctx, src, graph };
}

test("pipeline: split, find, choose, fill, validate, write; the outcomes in the label vocabulary", async () => {
  const { ctx, src, graph } = await run([
    record("ux-z01", "bob", "floor", "Correction: only Exatron job 3260356 shipped Thursday. 3260357 is still waiting on FINAL INSP."),
    record("ux-t06", "bob", "floor", "Job 3260372 for BSE needs certs with the shipment."),
    record("ux-aa03", "alice", "ops", "Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7."),
    record("ux-aq07", "bob", "floor", "Diep heard it grinding at low RPM."),
  ]);
  const of = (note) => ctx.entries.filter((e) => e.note === note).map((e) => [e.outcome, e.target?.key ?? null]);
  assert.deepEqual(of("ux-z01"), [["filed", "mssql:dbo_Job:3260356"], ["kept", null]]);
  assert.deepEqual(of("ux-t06"), [["filed", "mssql:dbo_Job:3260372"]]);
  assert.deepEqual(of("ux-aa03"), [["kept", null], ["filed", "mssql:dbo_Maintenance:3"]]);
  assert.deepEqual(
    src.writes.map((w) => [w.action, w.table, w.key, w.fields]).sort((x, y) => String(x[2]).localeCompare(String(y[2]))),
    [
      ["add", "dbo_Maintenance", 3, { Work_Center: "CNC 1", Opened: "2026-11-12", Description: "Topped up and rechecked at 7", Status: "Closed" }],
      ["update", "dbo_Job", 3260356, { Status: "Complete" }],
      ["update", "dbo_Job", 3260372, { Certs_Required: true }],
    ],
  );
  // links: what code settled and what both calls picked; the two Dieps are one pick (the fake takes the first)
  const linkedKeys = graph.state.links.map((l) => graph.state.things.find((t) => t.rid === l.rid).keys[0]);
  for (const k of ["mssql:dbo_Job:3260356", "mssql:dbo_Customer:EXATRON", "mssql:dbo_Job:3260357", "mssql:dbo_Work_Center:FINAL INSP", "mssql:dbo_Customer:BSE", "mssql:dbo_Work_Center:CNC 1"]) assert.ok(linkedKeys.includes(k), `linked ${k}`);
  assert.equal(new Set(graph.state.things.map((t) => t.keys[0])).size, graph.state.things.length, "one node per row");
  assert.equal(ctx.questions.length, 0);
  assert.equal(ctx.stats.unanswered, 0);
  assert.ok(graph.state.notes.every((n) => n.classKey === "event"));
  assert.equal(ctx.splits.every((s) => s.pieces.every((p) => p.verbatim) && s.uncovered_words === 0), true);
});

test("pipeline: a disagreement becomes a question to the writer, and nothing is written", async () => {
  const { ctx, src } = await run([record("ux-m01", "alice", "ops", "INSPECT-2 is down until the gauge is recalibrated.")], { variantB: "B-disagrees" });
  assert.deepEqual(ctx.entries.map((e) => [e.outcome, e.kind, e.target?.key]), [["held", "destination", "mssql:dbo_Work_Center:INSPECT-2"]]);
  assert.equal(src.writes.length, 0);
  assert.equal(ctx.questions.length, 1);
  assert.equal(ctx.questions[0].to, "alice");
  assert.deepEqual(ctx.disagreements.map((d) => d.kind).sort(), ["destination", "graph-part"]);
});

test("pipeline: rights the writer lacks leave the write stored and Proposed; the same piece filed again is refused", async () => {
  const data = dataset();
  const recs = [record("ux-x1", "bob", "floor", "Job 3260372 for BSE needs certs with the shipment.")];
  const floorOnlyReads = (p) => ({ allowed: false, why: "test: no rights" });
  const src = fakeSource(data);
  const graph = fakeGraph();
  const client = fakeClient(fakePolicy());
  const ctx = newContext({ clients: { split: client, A: client, B: client }, stats: newStats(), seed: 1, shapes: TEST_SHAPES, write: src.write, store: proposalStore(), graph, classes: graph.classes, rights: floorOnlyReads });
  ctx.tables = await loadTables(src.read, TEST_SHAPES);
  ctx.reload = async () => {};
  const doc = await fileRecord(ctx, recs[0]);
  assert.deepEqual(ctx.entries.map((e) => e.outcome), ["proposed"]);
  assert.equal(src.writes.length, 0);
  assert.equal(ctx.store.list()[0].state.status, "needs_rights");
  // the same record's same piece again (a retry): the stored proposal stands, the second is refused
  graph.record = async () => doc;
  await fileRecord(ctx, recs[0]);
  assert.equal(ctx.stats.duplicates_refused, 1);
  assert.equal(ctx.store.list().length, 1);
  assert.equal(src.writes.length, 0);
});

test("split guard: a piece that isn't from the note is dropped, and a sentence left out becomes a piece", async () => {
  const text = "The CNC 2 warm-up problem is a worn spindle bearing. Diep heard it grinding at low RPM.";
  const badSplit = (meta) => (meta.step === "split" ? { pieces: [{ section: 1, text: "Written by: bob (position: floor)." }, { section: 1, text: "The CNC 2 warm-up problem is a worn spindle bearing." }] } : fakePolicy()(meta));
  const go = async (splitGuard) => {
    const src = fakeSource(dataset());
    const graph = fakeGraph();
    const client = fakeClient(badSplit);
    const ctx = newContext({ clients: { split: client, A: client, B: client }, stats: newStats(), seed: 1, shapes: TEST_SHAPES, write: src.write, store: proposalStore(), graph, classes: graph.classes, rights, splitGuard });
    ctx.tables = await loadTables(src.read, TEST_SHAPES);
    ctx.reload = async () => {};
    await fileRecord(ctx, record("ux-ab02", "bob", "floor", text));
    return ctx;
  };
  const off = await go(false);
  assert.deepEqual(off.entries.map((e) => e.piece), ["Written by: bob (position: floor).", "The CNC 2 warm-up problem is a worn spindle bearing."], "without the guard the split stands as the model gave it");
  const on = await go(true);
  assert.deepEqual(on.entries.map((e) => e.piece), ["The CNC 2 warm-up problem is a worn spindle bearing.", "Diep heard it grinding at low RPM."]);
  assert.deepEqual([on.stats.split_pieces_dropped, on.stats.split_pieces_recovered], [1, 1]);
  assert.match(splitPrompt(record("n", "bob", "floor", text), { fenced: true }).user, /not part of the note/);
});

test("split check: says which pieces are the note's own words and what was left out", () => {
  const r = checkSplit(["Shipped the first 250 Exatron floaters this afternoon. More tomorrow."], [{ section: 1, text: "Shipped the first 250 Exatron floaters this afternoon." }, { section: 1, text: "More will ship tomorrow." }]);
  assert.deepEqual(r.pieces.map((p) => p.verbatim), [true, false]);
  assert.equal(r.uncovered_words, 2);
});
