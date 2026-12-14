/**
 * December: discovery and exploration as two phases of pre-structuring the graph (docs/build/december-discovery-status.md).
 * The application's graph pool runs the agents (one discovery agent, then one exploration agent per class); graph-rag
 * keeps the runs' state, composes the briefs, and answers the tools. Nothing here runs an agent.
 *
 *   discovery    one agent (token claim k "tree") reads the sources and builds the class tree under the roots from the
 *                people's outline; the tree is live as it is made (R5: no person gate)
 *   exploration  one agent per class (k "explore", x the class) populates its class with instances, and notes where
 *                the source holds something worth a note, only where the set is naturally small and lasting
 *
 * Explored instances sit at their class's home (a coordinator's default, not a ruling). Explored notes start there and
 * go through the audience check, which may only move them higher (December, docs/build/december-class-homes.md, the
 * coordinator's call); EXPLORED_NOTES_CHECK=off puts them back at the class's home unchecked, as before.
 */
import { randomUUID } from "node:crypto";
import { adbCommand, adbQuery, ENTITY_LABEL, RID_RE } from "./db.js";
import { positionMap } from "./scope.js";
import { homeName } from "./positions.js";
import { allClasses, startRun } from "./classes.js";
import { pinned, SEEDED_KEYS } from "./model/classes.js";
import { exploreBrief, treeBrief } from "./discovery.js";
import { aboutOnce, findInstance } from "./instances.js";
import { stableUuid } from "./documents.js";
import { settleDocument } from "./document-home.js";

/** is the audience check on for explored notes (default on; EXPLORED_NOTES_CHECK=off is the old behaviour) */
export const exploredNotesChecked = (env = process.env) => !/^(off|0|false|no)$/i.test(String(env.EXPLORED_NOTES_CHECK ?? "").trim());

const STATUSES = new Set(["pending", "running", "done", "failed"]);
const bad = (message, status = 400) => Object.assign(new Error(message), { status });
const now = () => new Date().toISOString();

/** start a December run: the DiscoveryRun log entry (with the outline) and the discovery agent's brief */
export async function startTreeRun(by, outline = "") {
  const text = String(outline ?? "").slice(0, 8000);
  const run = await startRun(by, "");
  await adbCommand("UPDATE DiscoveryRun SET outline = :o, status = 'pending', phase = 'tree' WHERE id = :id", "sql", { o: text, id: run });
  return { run, brief: treeBrief({ run, outline: text }) };
}

const runRow = async (run) => (await adbQuery("SELECT FROM DiscoveryRun WHERE id = :id", { id: run }).catch(() => []))[0] ?? null;

/** the app reports the discovery agent's progress: running, done or failed (with its last answer) */
export async function setRunStatus(run, { status, summary } = {}) {
  if (!STATUSES.has(status)) throw bad(`status: one of ${[...STATUSES].join(", ")}`);
  if (!(await runRow(run))) throw bad(`no discovery run ${run}`, 404);
  const done = status === "done" || status === "failed";
  await adbCommand(`UPDATE DiscoveryRun SET status = :s, summary = :sum${done ? ", finished_at = :at" : status === "running" ? ", running_at = :at" : ""} WHERE id = :id`, "sql", {
    s: status,
    sum: summary == null ? null : String(summary).slice(0, 4000),
    at: now(),
    id: run,
  });
  return runState(run);
}

/** the classes an exploration agent is given: every class but the seeded ones, the position mirrors and retired ones */
export const explorable = (classes) => classes.filter((c) => c.status !== "retired" && !c.mirror && !SEEDED_KEYS.includes(c.key));

/** instances per class (INSTANCE_OF), and explored notes per class of a run */
async function counts(run) {
  const inst = new Map((await adbQuery("SELECT @in AS c, count(*) AS n FROM INSTANCE_OF GROUP BY @in").catch(() => [])).map((r) => [String(r.c), Number(r.n)]));
  const notes = new Map(
    run ? (await adbQuery(`SELECT _explore_class AS k, count(*) AS n FROM ${ENTITY_LABEL} WHERE _kind = 'section' AND _explored = :run GROUP BY _explore_class`, { run }).catch(() => [])).map((r) => [String(r.k), Number(r.n)]) : [],
  );
  return { inst, notes };
}

/**
 * Exploration jobs for a run: one per explorable class (made once; a class made later gets one the next time),
 * each with its brief. Returns every job that isn't done, so the app can run (or re-run) them.
 */
export async function exploreJobs(run, { only = null } = {}) {
  const want = Array.isArray(only) && only.length ? new Set(only.map((x) => String(x).toLowerCase())) : null;
  const r = await runRow(run);
  if (!r) throw bad(`no discovery run ${run}`, 404);
  const all = await allClasses();
  const have = new Map((await adbQuery("SELECT FROM ExploreJob WHERE run = :run", { run }).catch(() => [])).map((j) => [j.class, j]));
  const jobs = [];
  for (const c of explorable(all)) {
    let j = have.get(c.key);
    if (!j) {
      j = { id: randomUUID(), run, class: c.key, name: c.name, status: "pending", created_at: now() };
      await adbCommand("INSERT INTO ExploreJob SET id = :id, run = :run, class = :class, name = :name, status = :status, created_at = :created_at", "sql", j);
    }
    // `only`: these classes again (the admin's "explore again"), done or not; otherwise every class not done
    if (want ? !want.has(c.key.toLowerCase()) && !want.has(c.name.toLowerCase()) : j.status === "done") continue;
    const subclasses = all.filter((x) => x.parents.includes(c.key) && x.status !== "retired").map((x) => x.name);
    jobs.push({ class: c.key, name: c.name, status: j.status, brief: exploreBrief({ run, cls: { ...c, parents: c.parent_names ?? c.parents }, subclasses, outline: r.outline ?? "" }) });
  }
  if (r.phase === "tree") await adbCommand("UPDATE DiscoveryRun SET phase = 'explore' WHERE id = :id", "sql", { id: run });
  return { run, jobs };
}

/** the app reports one exploration agent's progress */
export async function setExploreStatus(run, cls, { status, summary } = {}) {
  if (!STATUSES.has(status)) throw bad(`status: one of ${[...STATUSES].join(", ")}`);
  const j = (await adbQuery("SELECT FROM ExploreJob WHERE run = :run AND class = :c", { run, c: cls }).catch(() => []))[0];
  if (!j) throw bad(`no exploration of ${cls} in run ${run}`, 404);
  const field = status === "running" ? ", started_at = :at" : status === "done" || status === "failed" ? ", finished_at = :at" : "";
  await adbCommand(`UPDATE ExploreJob SET status = :s, summary = :sum${field} WHERE id = :id`, "sql", { s: status, sum: summary == null ? null : String(summary).slice(0, 2000), at: now(), id: j.id });
  return { run, class: cls, status };
}

/** a run's state for the panel: its status, the classes it made, and each exploration's progress and counts */
export async function runState(run = null) {
  const r = run ? await runRow(run) : (await adbQuery("SELECT FROM DiscoveryRun WHERE phase IS NOT NULL ORDER BY started_at DESC LIMIT 1").catch(() => []))[0];
  if (!r) return { run: null };
  const all = await allClasses();
  const { inst, notes } = await counts(r.id);
  const jobs = (await adbQuery("SELECT FROM ExploreJob WHERE run = :run ORDER BY name", { run: r.id }).catch(() => [])).map((j) => {
    const c = all.find((x) => x.key === j.class);
    return { class: j.class, name: j.name, status: j.status, started_at: j.started_at ?? null, finished_at: j.finished_at ?? null, summary: j.summary ?? null, instances: c ? (inst.get(c.rid) ?? 0) : 0, notes: notes.get(j.class) ?? 0 };
  });
  return {
    run: r.id,
    status: r.status ?? null,
    phase: r.phase ?? null,
    started_by: r.started_by ?? null,
    started_at: r.started_at ?? null,
    running_at: r.running_at ?? null,
    finished_at: r.finished_at ?? null,
    outline: r.outline ?? "",
    summary: r.summary ?? null,
    classes: all.filter((c) => c.status !== "retired").length,
    made: all.filter((c) => c.run === r.id).length,
    examined: (r.examined ?? []).length,
    explore: jobs,
  };
}

/** the class tree as a plain indented list a person can read: name, what its members are, home, instance count */
export async function treeList() {
  const all = (await allClasses()).filter((c) => c.status !== "retired");
  const { inst } = await counts(null);
  const out = [];
  const seen = new Set();
  const visit = (c, depth) => {
    // December: the class's key and home id, whether a person can move it (not a root, seeded or mirrored class), and
    // where its home came from (a person's correction, the outline, else evidence and parents)
    const how = pinned(c.corrections).home ? "person" : c.home_from === "outline" && c.home_own ? "outline" : null;
    out.push({ depth, name: c.name, key: c.key, description: c.description ?? null, home: homeName(positionMap, c.home), home_id: c.home, ...(how ? { home_set_by: how } : {}), fixed: Boolean(c.mirror) || SEEDED_KEYS.includes(c.key), record_table: c.record_table ?? null, rows_are_nodes: c.rows_are_nodes, mirror: Boolean(c.mirror), instances: inst.get(c.rid) ?? 0, ...(seen.has(c.key) ? { again: true } : {}) });
    if (seen.has(c.key)) return; // a class under several parents is listed under each, its subtree once
    seen.add(c.key);
    for (const k of all.filter((x) => x.parents.includes(c.key)).sort((a, b) => a.name.localeCompare(b.name))) visit(k, depth + 1);
  };
  for (const root of all.filter((c) => !c.parents.length).sort((a, b) => a.name.localeCompare(b.name))) visit(root, 0);
  return out;
}

/**
 * explore_note: one short note on an instance of the explorer's own class, from what its row says. A note is a
 * section of the class's exploration document, at the class's home, about the instance (ABOUT). It is not a record
 * put on record by a person: no filing worker files it, and the connecting pass does not list it.
 */
export async function exploreNote({ instance, text }, identity) {
  const run = identity?.role?.run;
  const key = identity?.role?.class;
  if (!run || !key) throw bad("only an exploration agent writes an exploration note");
  const cls = (await allClasses()).find((c) => c.key === key || c.name === key);
  if (!cls) throw bad(`no class ${key}`, 404);
  const body = String(text ?? "").trim();
  if (body.length < 3) throw bad("text: a few plain sentences");
  if (body.length > 2000) throw bad("text: at most 2000 characters");
  const ref = String(instance ?? "").trim();
  const node = await findInstance(RID_RE.test(ref) ? { instance: ref } : /^[^:]+:[^:]+:.+$/.test(ref) ? { key: ref } : { name: ref }, { homes: null, root: true });
  if (!node) throw bad(`no instance ${ref}: make it first with relate_instance`, 404);
  const of = await adbQuery(`SELECT @rid AS rid FROM INSTANCE_OF WHERE @out = ${node.rid} AND @in = ${cls.rid}`).catch(() => []);
  if (!of.length) throw bad(`${node.label ?? node.name} is not an instance of ${cls.name}: only your own class's instances get your notes`);
  const { upsertEntities } = await import("./write.js"); // lazily: write.js reaches the worker pool
  const home = cls.home;
  const docId = stableUuid("explore", run, cls.key);
  const docTitle = `Explored: ${cls.name}`;
  const index = Number((await adbQuery(`SELECT count(*) AS n FROM ${ENTITY_LABEL} WHERE _kind = 'section' AND _doc_id = :d`, { d: docId }))[0]?.n ?? 0) + 1;
  // found again by a token only this note has (its name is rewritten as a section's when it is written, and an agent's
  // calls can run at once and count the same index)
  const mint = randomUUID();
  const name = `${docTitle} ${index}: ${String(node.label ?? node.name).slice(0, 60)} (${mint.slice(0, 8)})`;
  const decided = [{ home, note: `at its class's home (${homeName(positionMap, home)})`, graded: true }];
  const checked = exploredNotesChecked();
  await upsertEntities({
    entities: [
      {
        name,
        facets: { identity: body.slice(0, 400) },
        _text: body,
        properties: { heading: String(node.label ?? node.name).slice(0, 120) },
        _system: { _kind: "section", _doc_id: docId, _doc_title: docTitle, _section: index, _text_full: body, _explored: run, _explore_class: cls.key, _mint: mint },
      },
    ],
    home,
    written_by: identity.user,
    floor: home,
    // the check starts it at its class's home and may only raise it; off: placed there, unchecked (before December)
    ...(checked ? { check_everyone: true } : { decided }),
  });
  const sec = (await adbQuery(`SELECT @rid AS rid, _home, _grade FROM ${ENTITY_LABEL} WHERE _kind = 'section' AND _mint = :m LIMIT 1`, { m: mint }))[0];
  if (!sec) throw new Error("the note wasn't written");
  let doc = (await adbQuery(`SELECT @rid AS rid FROM ${ENTITY_LABEL} WHERE _kind = 'document' AND _doc_id = :d LIMIT 1`, { d: docId }))[0];
  if (!doc) {
    await upsertEntities({
      entities: [{ name: docTitle, facets: { identity: `${docTitle}: what the data sources say about the members of ${cls.name}` }, properties: { description: `Notes written by exploration (run ${run}) from the data sources of ${cls.name}` }, _system: { _kind: "document", _doc_id: docId, _doc_status: "ready", _explored: run } }],
      home,
      written_by: identity.user,
      floor: home,
      decided,
    });
    doc = (await adbQuery(`SELECT @rid AS rid FROM ${ENTITY_LABEL} WHERE _kind = 'document' AND _doc_id = :d LIMIT 1`, { d: docId }))[0];
  }
  if (doc) await adbCommand(`CREATE EDGE PART_OF FROM ${String(sec.rid)} TO ${String(doc.rid)}`).catch(() => undefined);
  // the title follows its sections (R11.13): the first note's check ran before its document existed
  if (checked) await settleDocument(docId).catch(() => undefined);
  await aboutOnce(String(sec.rid), node.rid, "about");
  return { note: String(sec.rid), instance: node.rid, class: cls.name, home: homeName(positionMap, sec._home ?? home) };
}
