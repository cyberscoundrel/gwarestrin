// What a filing worker that reads as the top leaves for people who stand lower (connections.js seenEdges, write-guard.js,
// job-writes.js), against a real ArcadeDB: test/connections-db.sh test/visibility.db.test.js. The brief's rule: a reader
// below never gets, through search, a read, the neighbourhood or a job's result, an edge end, a name or a value from
// above their position. Everything here is invented; positions: org > ops > floor.
import { before, test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const t = process.env.GR_TEST_ARCADEDB === "1" ? test : test.skip;
const HIDDEN = /Quillfeather|8875|Marisol|Vantrell|raise/i; // what only the top's note and the top's instance say

let db, C, F, G, W, P, R, scope, env, map;
const ids = {};
const jobs = {};
const rid = (r) => String(r?.[0]?.["@rid"] ?? r?.[0]?.rid);
const reader = (user, at) => scope.scopeOf({ user, positions: [at], caps: { read: true } });
const BOB = () => reader("bob", "floor");
const ALICE = () => reader("alice", "ops");
const ADMIN = () => reader("admin", "org");
const worker = (key) => ({ user: "admin/worker:t", agent: "t", role: { kind: "worker", job: jobs[key], entry: ids[key] } });

before(async () => {
  if (process.env.GR_TEST_ARCADEDB !== "1") return;
  process.env.DOC_STORE = `fs:${mkdtempSync(join(tmpdir(), "gr-docs-"))}`;
  db = await import("../src/db.js");
  scope = await import("../src/scope.js");
  scope.loadPositionMap();
  map = scope.positionMap;
  for (const sql of ["CREATE VERTEX TYPE Entity IF NOT EXISTS", ...Object.entries({ _home: "STRING", _kind: "STRING", _homes: "LIST", _doc_id: "STRING", name: "STRING", text_identity: "STRING", _valid_until: "STRING", _written_by: "STRING", label: "STRING", _keys: "LIST", _norm: "STRING" }).map(([p, ty]) => `CREATE PROPERTY Entity.${p} IF NOT EXISTS ${ty}`)]) await db.adbCommand(sql);
  for (const s of (await import("../src/model/schema.js")).statements()) await db.adbCommand(s);
  P = await import("../src/worker-pool.js");
  await P.ensureWorkerSchema();
  await (await import("../src/write.js")).ensurePendingSchema();
  C = await import("../src/connections.js");
  F = await import("../src/filing.js");
  G = await import("../src/write-guard.js");
  W = await import("../src/job-writes.js");
  R = await import("../src/ingest.js");
  env = await F.liveEnv();
  const v = async (sql, params) => rid(await db.adbCommand(`CREATE VERTEX Entity SET ${sql}`, "sql", params));
  const cls = async (name, home) => (ids[name] = await v("name = :n, _kind = 'class', _class_name = :n, _class_key = :n, _home = :h, _origin = :h, _evidence = '[]', _rows_are_nodes = false, _stages = [], _status = 'active', _corrections = '[]', _written_by = 'seed'", { n: name, h: home }));
  await cls("machines", "floor");
  await cls("people", "floor");
  await cls("severances", "org");
  const thing = async (key, label, home, klass) => {
    ids[key] = await v("name = :n, label = :n, _norm = :norm, _kind = 'thing', _home = :h, _homes = [:h], _origin = :h, _keys = []", { n: label, norm: label.toLowerCase(), h: home });
    await db.adbCommand(`CREATE EDGE INSTANCE_OF FROM ${ids[key]} TO ${ids[klass]} SET home = :h`, "sql", { h: home });
  };
  await thing("mill", "Ferrowick mill", "floor", "machines");
  await thing("vendor", "Quillfeather", "org", "people");
  const note = async (key, who, home, text) => {
    const doc = randomUUID();
    ids[`${key}Doc`] = doc;
    await R.docStore.put(doc, text, { by: who, sections: [{ index: 0, heading: "", start: 0, end: text.length }] });
    const d = await v("name = :n, _kind = 'document', _home = :h, _origin = :h, _doc_id = :d, _doc_status = 'ready', _on_record = true, _recorded_by = :w, _record_position = :h, _written_by = :w", { n: `${key} note`, h: home, d: doc, w: who });
    ids[key] = await v("name = :n, _kind = 'section', _home = :h, _origin = :h, _doc_id = :d, _doc_title = :t, _section = 0, text_identity = :x, _text_full = :x, _written_by = :w, _filed_at = '2026-12-02T00:00:00.000Z'", { n: `${key} note 1`, h: home, d: doc, t: `${key} note`, x: text, w: who });
    await db.adbCommand(`CREATE EDGE PART_OF FROM ${ids[key]} TO ${d}`).catch(() => {});
    jobs[key] = randomUUID();
    await db.adbCommand("INSERT INTO Job SET id = :id, kind = 'review', job_key = :k, status = 'running', attempts = 0, payload = :p", "sql", { id: jobs[key], k: `file:${doc}:${home}`, p: JSON.stringify({ record: doc, sections: [ids[key]], home, rid: ids[key] }) });
    await G.openMemory(db, jobs[key]);
  };
  await note("top", "admin", "org", "The Ferrowick mill is to be sold to Quillfeather for 8875; Marisol Vantrell gets no raise after it goes.");
  await db.adbCommand(`CREATE EDGE ABOUT FROM ${ids.top} TO ${ids.mill} SET role = 'about'`);
  await note("early", "bob", "floor", "The Ferrowick mill is down for a belt.");
  await db.adbCommand(`CREATE EDGE ABOUT FROM ${ids.early} TO ${ids.mill} SET role = 'about'`);
  await note("mine", "bob", "floor", "The Ferrowick mill has its new belt from Osk and runs again.");
});

/** the worker reads the top's note as it does live: through a watched tool, so the guard remembers it */
async function readTop(key) {
  const tools = {};
  const server = G.watchWorkerReads({ tool: (n, ...rest) => (tools[n] = rest.at(-1)) }, worker(key), async (id) => ({ env, ctx: await F.jobContext(id) }));
  server.tool("read_note", "", {}, async (a) => ({ content: [{ type: "text", text: JSON.stringify(await C.workerReadNote(a, worker(key), env)) }] }));
  const out = await tools.read_note({ note: ids.top });
  assert.match(out.content[0].text, /8875/, "the worker reads as the top");
}

t("after reading a higher note, the worker's links stand where their ends are, and its words can't carry what it read", async () => {
  await readTop("mine");
  const w = worker("mine");
  await F.relateSection({ section: ids.mine, instance: ids.mill }, w, env);
  const osk = await F.createInstance({ section: ids.mine, name: "Osk", class: "people" }, w, env);
  ids.osk = osk.instance;
  assert.equal(osk.created, true);
  const rel = await C.relate({ section: ids.mine, a: ids.osk, b: ids.mill, how: "supplied the belt for", dependency: "none" }, w, env);
  ids.rel = rel.relationship;
  assert.equal((await db.adbQuery(`SELECT home FROM ${ids.rel}`))[0].home, "floor", "homed by its ends, not by what the worker read");
  ids.toTop = (await C.linkNote({ section: ids.mine, note: ids.top, how: "same machine" }, w, env)).relationship;
  await F.relateSection({ section: ids.mine, instance: ids.vendor }, w, env);
  for (const how of ["is sold to Quillfeather with", "is worth 8875 to", "belongs to Marisol Vantrell with"]) await assert.rejects(C.relate({ section: ids.mine, a: ids.mill, b: "machines", how, dependency: "none" }, w, env), /^Error: Not written/);
  await assert.rejects(F.createInstance({ section: ids.mine, name: "Marisol Vantrell", class: "people" }, w, env), /Not written/);
  await assert.rejects(C.updateNote({ section: ids.mine, note: ids.early, text: "The Ferrowick mill has a new belt and is sold for 8875." }, w, env), /Not written/);
  const u = await C.updateNote({ section: ids.mine, note: ids.early, text: "The Ferrowick mill has its new belt and runs again." }, w, env);
  assert.equal(u.previous_kept, true, "what the worker read elsewhere refuses no update by itself");
  const after = (await db.adbQuery(`SELECT _home FROM ${ids.mine}`))[0];
  assert.equal(after._home, "floor", "the note stays at its home");
});

t("the job's end: done, with what was written; the worker read above the writer, so its closing words are kept back, even without a hidden value", async () => {
  await P.finishThread(jobs.mine, { status: "done", summary: "Linked it, and to the earlier note on replacing the mill: it is to be sold off." });
  const job = (await db.adbQuery("SELECT status, result FROM Job WHERE id = :id", { id: jobs.mine }))[0];
  assert.equal(job.status, "done");
  const { writes, report } = JSON.parse(job.result);
  assert.equal(report, null);
  assert.equal(writes.filter((w) => w.kind === "refused").length, 5);
  assert.doesNotMatch(JSON.stringify(writes.filter((w) => w.kind === "refused")), HIDDEN);
});

t("the writer below gets no end, name or value from above: result, search, read, open, neighbourhood", async () => {
  const s = BOB();
  const result = await R.noteResult({ reference: ids.mineDoc }, { user: "bob" }, s);
  assert.equal(result.status, "filed");
  assert.deepEqual(result.instances_created, [{ id: ids.osk, name: "Osk", class: "people" }]);
  assert.deepEqual(result.relationships, [{ a: "Osk", how: "supplied the belt for", b: "Ferrowick mill" }]);
  assert.ok(result.earlier_notes_changed.some((n) => n.id === ids.early));
  const { searchGraph, aboutThing } = await import("../src/search.js");
  const views = {
    result,
    search: await searchGraph({ query: "Ferrowick mill belt", neighbourhood: true }, s, []),
    searchHidden: await searchGraph({ query: "Quillfeather 8875", neighbourhood: true }, s, []),
    notes: await C.searchNotes({ text: "Ferrowick mill" }, s),
    read: await C.readNote({ note: ids.mine }, s),
    document: await R.readDocument({ document: ids.mineDoc }, { user: "bob" }, s),
    open: await C.openNode({ node: ids.mill }, s),
    about: await aboutThing({ name: "Ferrowick mill" }, { user: "bob" }, s),
    hood: await C.neighbourhood([ids.mine], s),
  };
  for (const [name, view] of Object.entries(views)) {
    const text = JSON.stringify(view);
    assert.doesNotMatch(text.replace(/"query":"[^"]*"/g, ""), HIDDEN, name);
    for (const hidden of [ids.top, ids.vendor, ids.toTop, ids.topDoc]) assert.ok(!text.includes(`"${hidden}"`), `${name}: ${hidden}`);
  }
  assert.ok(views.hood.connections.some((c) => c.id === ids.rel), "the links among what they see are there");
  await assert.rejects(C.readNote({ note: ids.top }, s), /that you can see/);
  await assert.rejects(C.openNode({ node: ids.vendor }, s), /nothing you can see/);
  // someone in between sees no more of it
  assert.doesNotMatch(JSON.stringify(await C.neighbourhood([ids.mine], ALICE())), HIDDEN);
});

t("the top sees the link between the two notes, and the whole result", async () => {
  const s = ADMIN();
  const hood = await C.neighbourhood([ids.mine], s);
  assert.ok(hood.connections.some((c) => c.id === ids.toTop));
  assert.ok(hood.nodes.some((n) => n.id === ids.top));
  const writes = JSON.parse((await db.adbQuery("SELECT result FROM Job WHERE id = :id", { id: jobs.mine }))[0].result).writes;
  const between = await W.resultFor([{ kind: "relationship", a: ids.mine, b: ids.early, words: "follows" }], s, undefined, [ids.mine]);
  assert.deepEqual(between.relationships, [{ a: "this note", how: "follows", b: 'the note "early note"' }]);
  const all = await W.resultFor(writes, s);
  assert.ok(all.earlier_notes_linked.some((n) => n.id === ids.top));
  assert.ok(all.linked_to.some((x) => x.name === "Quillfeather"));
});

t("a relationship a higher note states between two things seen below is not seen below: its words are that note's", async () => {
  await db.adbCommand("UPDATE Job SET status = 'running' WHERE id = :id", "sql", { id: jobs.top });
  const r = await C.relate({ section: ids.top, a: ids.mill, b: ids.osk, how: "is sold away from", dependency: "a depends on b" }, worker("top"), env);
  assert.ok(!JSON.stringify(await C.openNode({ node: ids.mill }, BOB())).includes("sold away"));
  assert.ok(JSON.stringify(await C.openNode({ node: ids.mill }, ADMIN())).includes("sold away"));
  await assert.rejects(C.updateNote({ section: ids.top, note: ids.early, text: "The mill is to be sold." }, worker("top"), env), /seen more widely/);
  assert.ok(r.relationship);
});

t("only the person who wrote a note, and their agents, gets its result; an agent below its position gets no closing words", async () => {
  await assert.rejects(R.noteResult({ reference: ids.mineDoc }, { user: "alice" }, ALICE()), /no note of this person's/);
  await assert.rejects(R.noteResult({ reference: "nope" }, { user: "bob" }, BOB()), /no note of this person's/);
  await P.finishThread(jobs.top, { status: "done", summary: "Nothing was unclear." });
  const own = await R.noteResult({ reference: ids.topDoc }, { user: "admin" }, ADMIN());
  assert.equal(own.worker_said, "Nothing was unclear.");
  const low = await R.noteResult({ reference: ids.topDoc }, { user: "admin", agent: "a1" }, reader("admin", "floor"));
  assert.equal(low.worker_said, undefined);
});

t("how a thread ends: nothing written is done with the worker's words; a failure is tried again, then failed with what it made", async () => {
  await db.adbCommand("UPDATE Job SET agent_id = 'a-1' WHERE id = :id", "sql", { id: jobs.early });
  await P.finishThread(jobs.early, { status: "failed", summary: "the turn ran out of time" });
  const agent = async () => (await db.adbQuery("SELECT agent_id FROM Job WHERE id = :id", { id: jobs.early }))[0].agent_id ?? null;
  assert.equal(await agent(), "a-1", "the next try goes on in the same conversation");
  await P.finishThread(jobs.early, { status: "failed", summary: "stopped in a loop", fresh: true });
  assert.equal(await agent(), null, "after a loop it doesn't");
  await db.adbCommand("UPDATE Job SET attempts = 1 WHERE id = :id", "sql", { id: jobs.early });
  const at = async () => (await db.adbQuery("SELECT status, attempts, result FROM Job WHERE id = :id", { id: jobs.early }))[0];
  assert.deepEqual([(await at()).status, (await at()).result ?? null], ["pending", null]);
  await db.adbCommand("UPDATE Job SET status = 'running', attempts = 2 WHERE id = :id", "sql", { id: jobs.early });
  await P.finishThread(jobs.early, { status: "failed", summary: "the turn ran out of time" });
  assert.equal((await at()).status, "failed");
  assert.equal((await R.noteResult({ reference: ids.earlyDoc }, { user: "bob" }, BOB())).status, "kept, but filing failed");
  await db.adbCommand("UPDATE Job SET status = 'running', attempts = 0 WHERE id = :id", "sql", { id: jobs.early });
  await P.finishThread(jobs.early, { status: "done", summary: "The note names nothing the graph could link." });
  const r = await R.noteResult({ reference: ids.earlyDoc }, { user: "bob" }, BOB());
  assert.deepEqual([r.status, r.worker_said], ["filed", "The note names nothing the graph could link."]);
  assert.match(r.note, /Nothing you can see was created/);
});

t("a share an agent proposed is listed for the person it works for, and for nobody else", async () => {
  const S = await import("../src/sharing.js");
  const at = new Date().toISOString();
  const grant = { kind: "entity", target: ids.mine, target_name: "mine note 1", target_home: "floor", origin: "floor", to: "ops", reason: "the belt", expires_at: null };
  const put = (id, by, status, g = grant) => db.adbCommand("INSERT INTO PendingWrite SET id = :id, kind = 'grant', payload = :p, language = 'grant', requested_by = :who, created_at = :at, status = :s", "sql", { id, p: JSON.stringify(g), who: by, at, s: status });
  const [open, decided, others, person, above] = Array.from({ length: 5 }, () => randomUUID());
  await put(open, "bob/agent:one", "pending");
  await put(decided, "bob/agent:one", "approved");
  await put(others, "alice/agent:two", "pending");
  await put(person, "bob", "pending");
  await put(above, "bob/agent:one", "pending", { ...grant, target: ids.top, target_name: "top note 1", target_home: "org" });
  const list = async (user, home, agent) => (await S.ownProposals({ user, ...(agent ? { agent } : {}), positions: [home] }, reader(user, home))).map((p) => p.id);
  assert.deepEqual(await list("bob", "floor"), [open]);
  assert.deepEqual(await list("alice", "ops"), [others]);
  assert.deepEqual(await list("bob", "floor", "one"), [], "an agent can't list them, as it can't confirm them");
});
