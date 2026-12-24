/**
 * December: class analysis as its own job (docs/build/december-analysis-status.md). The application's graph pool runs
 * one agent on the admin instance (token claim k "analysis", d its run); graph-rag keeps the run, composes the brief,
 * shows the agent the graph and its signal, and answers the tools that change the class tree. Nothing here runs an agent.
 *
 * The user's words this answers: "the class hierarchy really should be analyzed and modified separately from the
 * process of ingesting notes ... the relationships made between the new node and classes and instances is signal for
 * whatever agent comes along later". Analysis is "only meaningful in an existing environment": with no filed note a
 * run says so and changes nothing.
 *
 * What the agent may change: add a subclass (moving instances into it), give a class other parents, rename a class,
 * merge one class into another (retiring it), move an instance between classes. It never makes an instance or a note,
 * never removes a note, and writes to no source. Every change is recorded (ClassChange) with the agent's own reason and
 * goes live as made (the coordinator's defaults, not the user's).
 */
import { randomUUID } from "node:crypto";
import { adbCommand, adbQuery, ENTITY_LABEL, RID_RE } from "./db.js";
import { positionMap } from "./scope.js";
import { homeName } from "./positions.js";
import { allClasses, createClass, resolveClass, settleHomes, treeIndex } from "./classes.js";
import { assertCreatable, assertParents, assertUnpinned, classIndex, classKey, descendantsOf, mayHaveStages, SEEDED_KEYS } from "./model/classes.js";
import { ShapeError } from "./model/text.js";
import { analysisBrief } from "./discovery.js";
import { findInstance } from "./instances.js";

const STATUSES = new Set(["pending", "running", "done", "failed"]);
const bad = (message, status = 400) => Object.assign(new Error(message), { status });
const refuse = (e) => Object.assign(e instanceof Error ? e : new Error(String(e)), { status: 400 });
const now = () => new Date().toISOString();
const ALL = { homes: null, root: true };

export const EMPTY_SUMMARY = "The graph has no filed notes yet. Class analysis is only meaningful in an existing environment: it reads how filed notes and instances are linked to the classes, and there are none. Nothing was changed.";

/** notes people put on record and workers filed (exploration's notes are not filed notes) */
export async function filedNoteCount(db = { adbQuery }) {
  const r = await db.adbQuery(`SELECT count(*) AS n FROM ${ENTITY_LABEL} WHERE _kind = 'section' AND _explored IS NULL AND _filed_at IS NOT NULL`).catch(() => []);
  return Number(r[0]?.n ?? 0);
}

const runRow = async (run) => (await adbQuery("SELECT FROM AnalysisRun WHERE id = :id", { id: run }).catch(() => []))[0] ?? null;

/**
 * Start an analysis run: its log entry and the agent's brief, or, on a graph with no filed note, a run that is done at
 * once and says why (`empty: true`, no brief: the app starts no agent).
 */
export async function startAnalysisRun(by, { count = filedNoteCount, signals = signalsText } = {}) {
  const id = `an-${now().replace(/[-:.TZ]/g, "").slice(0, 14)}-${Math.random().toString(36).slice(2, 6)}`;
  const filed = await count();
  if (!filed) {
    await adbCommand("INSERT INTO AnalysisRun SET id = :id, started_by = :who, started_at = :at, filed = 0, status = 'done', finished_at = :at, summary = :s", "sql", { id, who: by, at: now(), s: EMPTY_SUMMARY });
    return { run: id, empty: true, filed: 0, summary: EMPTY_SUMMARY };
  }
  await adbCommand("INSERT INTO AnalysisRun SET id = :id, started_by = :who, started_at = :at, filed = :filed, status = 'pending'", "sql", { id, who: by, at: now(), filed });
  const outline = (await adbQuery("SELECT outline FROM DiscoveryRun WHERE outline IS NOT NULL ORDER BY started_at DESC LIMIT 1").catch(() => []))[0]?.outline ?? "";
  return { run: id, empty: false, filed, brief: analysisBrief({ run: id, signals: await signals(), outline, filed }) };
}

/** the app reports the analysis agent's progress */
export async function setAnalysisStatus(run, { status, summary } = {}) {
  if (!STATUSES.has(status)) throw bad(`status: one of ${[...STATUSES].join(", ")}`);
  if (!(await runRow(run))) throw bad(`no analysis run ${run}`, 404);
  const done = status === "done" || status === "failed";
  await adbCommand(`UPDATE AnalysisRun SET status = :s, summary = :sum${done ? ", finished_at = :at" : status === "running" ? ", running_at = :at" : ""} WHERE id = :id`, "sql", {
    s: status,
    sum: summary == null ? null : String(summary).slice(0, 6000),
    at: now(),
    id: run,
  });
  return analysisState(run);
}

/** a run's state for the panel: the run, its changes (what, from, to, why), and the earlier runs */
export async function analysisState(run = null) {
  const r = run ? await runRow(run) : (await adbQuery("SELECT FROM AnalysisRun ORDER BY started_at DESC LIMIT 1").catch(() => []))[0];
  const runs = (await adbQuery("SELECT id, status, started_at, finished_at, filed FROM AnalysisRun ORDER BY started_at DESC LIMIT 10").catch(() => [])).map((x) => ({ run: x.id, status: x.status ?? null, started_at: x.started_at ?? null, finished_at: x.finished_at ?? null, filed: x.filed ?? 0 }));
  if (!r) return { run: null, runs };
  const changes = (await adbQuery("SELECT FROM ClassChange WHERE run = :run ORDER BY seq", { run: r.id }).catch(() => [])).map((c) => ({ seq: c.seq, kind: c.kind, what: c.what, from: c.from_text ?? null, to: c.to_text ?? null, reason: c.reason, detail: c.detail ?? null, at: c.at }));
  return { run: r.id, status: r.status ?? null, started_by: r.started_by ?? null, started_at: r.started_at ?? null, running_at: r.running_at ?? null, finished_at: r.finished_at ?? null, filed: r.filed ?? 0, summary: r.summary ?? null, changes, runs };
}

/** record one change against the run, with the agent's reason in its own words */
async function record(run, by, { kind, what, from = null, to = null, reason, detail = null }) {
  const n = Number((await adbQuery("SELECT count(*) AS n FROM ClassChange WHERE run = :run", { run }).catch(() => []))[0]?.n ?? 0) + 1;
  const c = { id: randomUUID(), run, seq: n, kind, what: String(what).slice(0, 300), from: from == null ? null : String(from).slice(0, 600), to: to == null ? null : String(to).slice(0, 600), reason: String(reason).slice(0, 4000), detail: detail == null ? null : String(detail).slice(0, 1000), by, at: now() };
  await adbCommand("INSERT INTO ClassChange SET id = :id, run = :run, seq = :seq, kind = :kind, what = :what, from_text = :from, to_text = :to, reason = :reason, detail = :detail, by_agent = :who, at = :at", "sql", { ...c, who: c.by });
  return c;
}

/* ---- the graph as the agent sees it: the tree and its signal ---- */

const clip = (s, n) => {
  const t = String(s ?? "").replace(/\s+/g, " ").trim();
  return t.length > n ? `${t.slice(0, n - 1)}…` : t;
};

/**
 * The class tree with its signal, as plain text: each class (parents, what its members are, its table, its home), its
 * instances (keys, the notes about each, filed or explored, and the relationships each takes part in), and the notes
 * linked to the class itself with the words the workers gave.
 */
export async function signalsText() {
  const all = (await allClasses()).filter((c) => c.status !== "retired");
  const byRid = new Map(all.map((c) => [c.rid, c]));
  const things = new Map((await adbQuery(`SELECT @rid AS rid, name, label, _keys FROM ${ENTITY_LABEL} WHERE _kind = 'thing'`).catch(() => [])).map((t) => [String(t.rid), t]));
  const sections = new Map((await adbQuery(`SELECT @rid AS rid, _doc_title, heading, _explored, _filed_at FROM ${ENTITY_LABEL} WHERE _kind = 'section'`).catch(() => [])).map((s) => [String(s.rid), s]));
  const inst = (await adbQuery("SELECT @out AS i, @in AS c FROM INSTANCE_OF").catch(() => [])).map((e) => ({ i: String(e.i), c: String(e.c) }));
  const about = (await adbQuery("SELECT @out AS s, @in AS t, words FROM ABOUT").catch(() => [])).map((e) => ({ s: String(e.s), t: String(e.t), words: e.words ?? null }));
  const rel = (await adbQuery("SELECT @out AS a, @in AS b, how, by_kind FROM RELATES_TO WHERE replaced_by IS NULL").catch(() => [])).map((e) => ({ a: String(e.a), b: String(e.b), how: e.how ?? "", by: e.by_kind ?? "" }));
  const dep = (await adbQuery("SELECT @out AS a, @in AS b FROM DEPENDS_ON WHERE replaced_by IS NULL").catch(() => [])).map((e) => ({ a: String(e.a), b: String(e.b) }));
  const nameOf = (rid) => {
    const t = things.get(rid);
    if (t) return t.label ?? t.name;
    const c = byRid.get(rid);
    if (c) return `class ${c.name}`;
    const s = sections.get(rid);
    if (s) return `note "${clip(s._doc_title, 50)}"`;
    return rid;
  };
  const noteTitle = (s) => clip(s._explored ? `${s._doc_title}: ${s.heading ?? ""}` : s._doc_title, 70);
  const lines = [];
  const filedTotal = [...sections.values()].filter((s) => !s._explored && s._filed_at).length;
  lines.push(`${all.length} classes, ${things.size} instances, ${filedTotal} filed notes, ${[...sections.values()].filter((s) => s._explored).length} exploration notes, ${rel.length} relationships.`);
  const seen = new Set();
  const visit = (c, depth) => {
    const pad = "  ".repeat(depth);
    const parents = (c.parent_names ?? []).join(", ");
    if (seen.has(c.key)) {
      lines.push(`${pad}- ${c.name} (again, under ${parents})`);
      return;
    }
    seen.add(c.key);
    const fixed = SEEDED_KEYS.includes(c.key) ? " [a root: not changed]" : c.mirror ? " [mirrors a position: not changed]" : "";
    lines.push(`${pad}- ${c.name}${fixed}${c.description ? `: ${clip(c.description, 160)}` : ""}${c.record_table ? ` | table ${c.record_table} (${c.rows_are_nodes ? "rows are nodes" : "rows stay in the source"})` : ""} | seen from ${homeName(positionMap, c.home)}`);
    const members = inst.filter((e) => e.c === c.rid).map((e) => e.i).filter((i) => things.has(i));
    for (const i of members.slice(0, 60)) {
      const t = things.get(i);
      const notes = about.filter((a) => a.t === i).map((a) => sections.get(a.s)).filter(Boolean);
      const filed = notes.filter((s) => !s._explored);
      const explored = notes.filter((s) => s._explored);
      const others = inst.filter((e) => e.i === i && e.c !== c.rid).map((e) => byRid.get(e.c)?.name).filter(Boolean);
      const rels = rel.filter((r) => r.a === i || r.b === i).map((r) => (r.a === i ? `${clip(r.how, 50)} -> ${clip(nameOf(r.b), 50)}` : `${clip(nameOf(r.a), 50)} ${clip(r.how, 50)} -> it`));
      const deps = dep.filter((d) => d.a === i || d.b === i).map((d) => (d.a === i ? `depends on ${clip(nameOf(d.b), 40)}` : `${clip(nameOf(d.a), 40)} depends on it`));
      const parts = [`${pad}    ${i} ${clip(t.label ?? t.name, 60)}`];
      if ((t._keys ?? []).length) parts.push(`key ${(t._keys ?? []).slice(0, 2).join(", ")}`);
      if (others.length) parts.push(`also in ${others.join(", ")}`);
      if (filed.length) parts.push(`filed notes ${filed.length}: ${filed.slice(0, 4).map((s) => `${s.rid ?? ""}"${noteTitle(s)}"`).join("; ")}`);
      if (explored.length) parts.push(`exploration notes ${explored.length}`);
      if (rels.length + deps.length) parts.push(`related: ${[...rels, ...deps].slice(0, 8).join("; ")}`);
      lines.push(parts.join(" | "));
    }
    if (members.length > 60) lines.push(`${pad}    … and ${members.length - 60} more instances`);
    const linked = about.filter((a) => a.t === c.rid).map((a) => ({ a, s: sections.get(a.s) })).filter((x) => x.s);
    for (const { a, s } of linked.slice(0, 20)) lines.push(`${pad}    note ${a.s} "${noteTitle(s)}" is linked to the class${a.words ? ` as "${clip(a.words, 80)}"` : ""}`);
    const crel = rel.filter((r) => r.a === c.rid || r.b === c.rid);
    for (const r of crel.slice(0, 10)) lines.push(`${pad}    related: ${r.a === c.rid ? `it ${clip(r.how, 50)} -> ${clip(nameOf(r.b), 50)}` : `${clip(nameOf(r.a), 50)} ${clip(r.how, 50)} -> it`}`);
    for (const k of all.filter((x) => x.parents.includes(c.key)).sort((a, b) => a.name.localeCompare(b.name))) visit(k, depth + 1);
  };
  for (const root of all.filter((c) => !c.parents.length).sort((a, b) => a.name.localeCompare(b.name))) visit(root, 0);
  // instances with no class at all
  const classed = new Set(inst.map((e) => e.i));
  const loose = [...things.keys()].filter((i) => !classed.has(i));
  if (loose.length) lines.push(`Instances in no class: ${loose.slice(0, 30).map((i) => `${i} ${clip(nameOf(i), 40)}`).join("; ")}`);
  return lines.join("\n");
}

/* ---- the changes ---- */

/** a class analysis does not change: a root, a seeded class, a position's mirror, a retired class */
function assertChangeable(c, verb = "changed") {
  if (SEEDED_KEYS.includes(c.key)) throw refuse(new ShapeError("class", `${c.name} is one of the roots or seeded under event (R1): it is not ${verb}`));
  if (c.mirror) throw refuse(new ShapeError("class", `${c.name} mirrors a position from authentik (R6): it is not ${verb} here`));
  if (c.status === "retired") throw refuse(new ShapeError("class", `${c.name} is retired`));
}
const needReason = (reason) => {
  const r = String(reason ?? "").trim();
  if (r.length < 10) throw refuse(new ShapeError("reason", "say in your own words why, naming what it rests on"));
  return r;
};
const runOfActor = (actor) => {
  if (!actor?.run) throw bad("only the class analysis agent changes the class tree here");
  return actor.run;
};
const parentsOf = async (rid) => (await adbQuery(`SELECT @in AS p FROM SUBCLASS_OF WHERE @out = ${rid}`).catch(() => [])).map((e) => String(e.p));

async function linkParents(rid, parentKeys, all, by) {
  const ridOf = new Map(all.map((c) => [c.key, c.rid]));
  for (const p of parentKeys) await adbCommand(`CREATE EDGE SUBCLASS_OF FROM ${rid} TO ${ridOf.get(p)} SET added_by = :who, at = :at`, "sql", { who: by, at: now() });
}

/** an instance by record id, record key or name (any home: the analysis agent sees as the root) */
async function instanceOf(ref) {
  const r = String(ref ?? "").trim();
  const node = await findInstance(RID_RE.test(r) ? { instance: r } : /^[^:\s]+:[^:]+:.+$/.test(r) ? { key: r } : { name: r }, ALL);
  if (!node) throw bad(`no instance ${r}: give its id (#12:3), record key or name`, 404);
  return node;
}

/**
 * Move one instance from a class to another. `from` may be left out when the instance is in one class only, or when the
 * classes it leaves are those above `to`. Its link keeps its home. Not out of a position's mirror (its people come from
 * authentik), not into a retired or mirrored class.
 */
export async function moveInstance({ instance, from = null, to, reason }, actor, { all: given = null } = {}) {
  const run = runOfActor(actor);
  const why = needReason(reason);
  const all = given ?? (await allClasses());
  const node = await instanceOf(instance);
  const target = resolveClass(to, all, "to");
  if (target.status === "retired" || target.mirror) throw refuse(new ShapeError("to", `${target.name} ${target.mirror ? "mirrors a position" : "is retired"}: nothing moves into it`));
  const links = (await adbQuery(`SELECT @rid AS rid, @in AS c, home FROM INSTANCE_OF WHERE @out = ${node.rid}`).catch(() => [])).map((e) => ({ rid: String(e.rid), c: String(e.c), home: e.home ?? null }));
  const classOf = new Map(all.map((c) => [c.rid, c]));
  const current = links.map((l) => ({ ...l, cls: classOf.get(l.c) })).filter((l) => l.cls);
  let leaving;
  if (from) {
    const f = resolveClass(from, all, "from");
    leaving = current.filter((l) => l.cls.key === f.key);
    if (!leaving.length) throw refuse(new ShapeError("from", `${node.label ?? node.name} is not an instance of ${f.name}: it is in ${current.map((l) => l.cls.name).join(", ") || "no class"}`));
  } else {
    const index = treeIndex(all);
    const above = new Set(all.filter((c) => descendantsOf(c.key, index).includes(target.key)).map((c) => c.key));
    leaving = current.filter((l) => above.has(l.cls.key));
    if (!leaving.length && current.length === 1 && current[0].cls.key !== target.key) leaving = current;
    if (!leaving.length && current.length > 1 && !current.some((l) => l.cls.key === target.key)) throw refuse(new ShapeError("from", `${node.label ?? node.name} is in ${current.map((l) => l.cls.name).join(", ")}: say which class it moves from`));
  }
  for (const l of leaving) if (l.cls.mirror) throw refuse(new ShapeError("from", `${l.cls.name} mirrors a position from authentik (R6): its people come from there`));
  const had = current.some((l) => l.cls.key === target.key);
  if (!had) {
    const home = leaving[0]?.home ?? current[0]?.home ?? positionMap.root;
    await adbCommand(`CREATE EDGE INSTANCE_OF FROM ${node.rid} TO ${target.rid} SET added_by = :who, at = :at, home = :home`, "sql", { who: actor.user, at: now(), home });
  }
  for (const l of leaving) if (l.cls.key !== target.key) await adbCommand(`DELETE FROM INSTANCE_OF WHERE @rid = ${l.rid}`, "sql");
  if (had && !leaving.length) throw refuse(new ShapeError("to", `${node.label ?? node.name} is an instance of ${target.name} already`));
  const c = await record(run, actor.user, { kind: "move_instance", what: `${node.label ?? node.name} (${node.rid})`, from: leaving.map((l) => l.cls.name).join(", ") || "(no class)", to: target.name, reason: why });
  return { instance: node.rid, name: node.label ?? node.name, from: leaving.map((l) => l.cls.name), to: target.name, change: c.seq };
}

/** add a subclass under existing classes, sitting where its parents are, and move the named instances into it */
export async function addSubclass({ name, parents, members_are, evidence = [], instances = [], reason }, actor) {
  const run = runOfActor(actor);
  const why = needReason(reason);
  const ev = [...(Array.isArray(evidence) ? evidence : []), { kind: "notes", note: `class analysis ${run}: ${why}`.slice(0, 600) }];
  const cls = await createClass({ name, parents, description: members_are, evidence: ev }, { user: actor.user, run, identity: actor.identity });
  await adbCommand(`UPDATE ${cls.rid} SET _home_from = 'parents'`, "sql");
  await settleHomes();
  const all = await allClasses();
  const made = all.find((c) => c.rid === cls.rid);
  const c = await record(run, actor.user, { kind: "add_subclass", what: made.name, from: null, to: (made.parent_names ?? []).join(", "), reason: why, detail: members_are ? `members: ${members_are}` : null });
  const moved = [];
  const failed = [];
  for (const i of (Array.isArray(instances) ? instances : []).slice(0, 100)) {
    try {
      moved.push(await moveInstance({ instance: i, to: made.key, reason: `into the new subclass ${made.name}: ${why}` }, actor, { all }));
    } catch (e) {
      failed.push({ instance: i, error: String(e?.message ?? e).slice(0, 200) });
    }
  }
  return { class: made.name, parents: made.parent_names, home: homeName(positionMap, made.home), change: c.seq, moved: moved.map((m) => m.name), ...(failed.length ? { not_moved: failed } : {}) };
}

/** give a class other parents (its subclasses and instances go with it); its home follows */
export async function moveClass({ class: name, parents, reason }, actor) {
  const run = runOfActor(actor);
  const why = needReason(reason);
  const all = await allClasses();
  const cur = resolveClass(name, all);
  assertChangeable(cur, "moved");
  const index = treeIndex(all);
  let keys;
  try {
    assertUnpinned(cur, "parents");
    keys = assertParents(cur.key, (Array.isArray(parents) ? parents : [parents]).map((p, i) => resolveClass(p, all, `parents[${i}]`).key), index);
    const trial = classIndex(all.map((x) => (x.key === cur.key ? { ...x, parents: keys } : x)));
    if (cur.stages?.length && !mayHaveStages(cur.key, trial)) throw new ShapeError("parents", `${cur.name} has stages, and only a class under commitment has them`);
  } catch (e) {
    throw refuse(e);
  }
  const before = cur.parent_names ?? [];
  await adbCommand(`DELETE FROM SUBCLASS_OF WHERE @out = ${cur.rid}`, "sql");
  await linkParents(cur.rid, keys, all, actor.user);
  const moved = await settleHomes();
  const nameOf = new Map(all.map((c) => [c.key, c.name]));
  const c = await record(run, actor.user, { kind: "move_class", what: cur.name, from: before.join(", "), to: keys.map((k) => nameOf.get(k) ?? k).join(", "), reason: why });
  return { class: cur.name, parents: keys.map((k) => nameOf.get(k) ?? k), homes_moved: moved.length, change: c.seq };
}

/** give a class the name of the kind of thing it is */
export async function renameClass({ class: name, to, reason }, actor) {
  const run = runOfActor(actor);
  const why = needReason(reason);
  const all = await allClasses();
  const cur = resolveClass(name, all);
  assertChangeable(cur, "renamed");
  const next = String(to ?? "").trim();
  if (!next || next.length > 80) throw refuse(new ShapeError("to", "a name of 1 to 80 characters"));
  const key = classKey(next);
  if (!key) throw refuse(new ShapeError("to", "a name with letters or digits"));
  try {
    assertUnpinned(cur, "name");
    if (key !== cur.key) assertCreatable({ key, name: next, record_table: null }, all.filter((c) => c.key !== cur.key));
  } catch (e) {
    throw refuse(e);
  }
  const former = [...new Set([...(await adbQuery(`SELECT _former_names FROM ${cur.rid}`).catch(() => []))[0]?._former_names ?? [], cur.name])];
  await adbCommand(`UPDATE ${cur.rid} SET name = :n, _class_name = :n, _class_key = :k, _former_names = :f`, "sql", { n: next, k: key, f: former });
  await adbCommand("UPDATE ExploreJob SET class = :k, name = :n WHERE class = :old", "sql", { k: key, n: next, old: cur.key }).catch(() => undefined);
  const c = await record(run, actor.user, { kind: "rename_class", what: cur.name, from: cur.name, to: next, reason: why });
  return { class: next, was: cur.name, change: c.seq };
}

/**
 * Fold one class into another: its instances, the links notes have to it (ABOUT, RELATES_TO) and its subclasses go to
 * the other; it is retired (merged_into names the other). No note is removed; no instance is made.
 */
export async function mergeClasses({ class: name, into, reason }, actor) {
  const run = runOfActor(actor);
  const why = needReason(reason);
  const all = await allClasses();
  const cur = resolveClass(name, all);
  assertChangeable(cur, "merged away");
  const target = resolveClass(into, all, "into");
  if (target.key === cur.key) throw refuse(new ShapeError("into", "a class is not merged into itself"));
  if (target.status === "retired" || target.mirror) throw refuse(new ShapeError("into", `${target.name} ${target.mirror ? "mirrors a position" : "is retired"}`));
  const index = treeIndex(all);
  if (descendantsOf(cur.key, index).includes(target.key)) throw refuse(new ShapeError("into", `${target.name} is below ${cur.name}: move it out first, or merge the other way`));
  try {
    assertUnpinned(cur, "parents");
  } catch (e) {
    throw refuse(e);
  }
  const counts = { instances: 0, note_links: 0, relationships: 0, subclasses: 0 };
  // instances
  const targetMembers = new Set((await adbQuery(`SELECT @out AS i FROM INSTANCE_OF WHERE @in = ${target.rid}`).catch(() => [])).map((e) => String(e.i)));
  for (const e of await adbQuery(`SELECT @rid AS rid, @out AS i, home, added_by, at FROM INSTANCE_OF WHERE @in = ${cur.rid}`).catch(() => [])) {
    const i = String(e.i);
    if (!targetMembers.has(i)) await adbCommand(`CREATE EDGE INSTANCE_OF FROM ${i} TO ${target.rid} SET added_by = :who, at = :at, home = :home`, "sql", { who: actor.user, at: now(), home: e.home ?? positionMap.root });
    await adbCommand(`DELETE FROM INSTANCE_OF WHERE @rid = ${String(e.rid)}`, "sql");
    counts.instances++;
  }
  // notes linked to the class
  const targetAbout = new Set((await adbQuery(`SELECT @out AS s FROM ABOUT WHERE @in = ${target.rid}`).catch(() => [])).map((e) => String(e.s)));
  for (const e of await adbQuery(`SELECT @rid AS rid, @out AS s, role, words, at FROM ABOUT WHERE @in = ${cur.rid}`).catch(() => [])) {
    const s = String(e.s);
    if (!targetAbout.has(s)) await adbCommand(`CREATE EDGE ABOUT FROM ${s} TO ${target.rid} SET role = :role, words = :words, at = :at`, "sql", { role: e.role ?? "about", words: e.words ?? null, at: e.at ?? now() });
    await adbCommand(`DELETE FROM ABOUT WHERE @rid = ${String(e.rid)}`, "sql");
    counts.note_links++;
  }
  // relationships with the class (never class to class: one to the target itself stays on the retired class)
  const RCOLS = "how, dependency, home, by_kind, stated_by, source, rests_on, pass, at, seen_with";
  for (const e of await adbQuery(`SELECT @rid AS rid, @out AS a, @in AS b, ${RCOLS} FROM RELATES_TO WHERE (@out = ${cur.rid} OR @in = ${cur.rid}) AND replaced_by IS NULL`).catch(() => [])) {
    const a = String(e.a) === cur.rid ? target.rid : String(e.a);
    const b = String(e.b) === cur.rid ? target.rid : String(e.b);
    if (a === b || a === String(e.b) && b === String(e.a)) continue;
    await adbCommand(`CREATE EDGE RELATES_TO FROM ${a} TO ${b} SET how = :how, dependency = :dependency, home = :home, by_kind = :by_kind, stated_by = :stated_by, source = :source, rests_on = :rests_on, pass = :pass, at = :at, seen_with = :seen`, "sql", {
      how: e.how ?? null, dependency: e.dependency ?? null, home: e.home ?? null, by_kind: e.by_kind ?? null, stated_by: e.stated_by ?? null, source: e.source ?? null, rests_on: e.rests_on ?? [], pass: e.pass ?? null, at: e.at ?? now(), seen: e.seen_with ?? null,
    });
    await adbCommand(`DELETE FROM RELATES_TO WHERE @rid = ${String(e.rid)}`, "sql");
    counts.relationships++;
  }
  // subclasses
  for (const e of await adbQuery(`SELECT @rid AS rid, @out AS c FROM SUBCLASS_OF WHERE @in = ${cur.rid}`).catch(() => [])) {
    const child = String(e.c);
    const has = (await parentsOf(child)).includes(target.rid);
    if (!has) await adbCommand(`CREATE EDGE SUBCLASS_OF FROM ${child} TO ${target.rid} SET added_by = :who, at = :at`, "sql", { who: actor.user, at: now() });
    await adbCommand(`DELETE FROM SUBCLASS_OF WHERE @rid = ${String(e.rid)}`, "sql");
    counts.subclasses++;
  }
  await adbCommand(`UPDATE ${cur.rid} SET _status = 'retired', _merged_into = :k`, "sql", { k: target.key });
  await settleHomes();
  const detail = `moved ${counts.instances} instance(s), ${counts.note_links} note link(s), ${counts.relationships} relationship(s), ${counts.subclasses} subclass(es); ${cur.name} retired`;
  const c = await record(run, actor.user, { kind: "merge_classes", what: cur.name, from: cur.name, to: target.name, reason: why, detail });
  return { merged: cur.name, into: target.name, ...counts, change: c.seq };
}
