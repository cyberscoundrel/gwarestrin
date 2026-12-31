/**
 * December: connections (docs/build/december.md). Links from a note (a section) to instances and classes, the one
 * general relationship RELATES_TO with a few words, earlier notes and their updating, the neighbourhood every search
 * returns, opening a node, and the connecting pass's calls. graph-rag runs no agent and makes no model call here
 * (an updated note's identity embedding is the one call, as every write makes).
 *
 * Who sees what: nodes are checked with scope.js homeFilter (the same SQL filter the other reads use). A connection is
 * shown only to a reader who sees both its ends. One a filing worker wrote carries the note that states it (`seen_with`)
 * and is shown to whoever sees that note too: what the worker read does not count, so a link between two things the
 * note's writer sees is the writer's to see (seenEdges). Every other connection (the connecting pass's, an
 * exploration's, one written before) is shown where its own home is seen, the strictest of its ends and its evidence.
 */
import { randomUUID } from "node:crypto";
import { adbCommand as realCommand, adbQuery as realQuery, ENTITY_LABEL, RID_RE } from "./db.js";
import { homeFilter, positionMap } from "./scope.js";
import { liveClause } from "./extent.js";
import { isActive, subtree } from "./grants.js";
import { effectiveHome, heldPositions, visibleHomes } from "./positions.js";
import { strictestHome } from "./model/classes.js";
import { workerAudienceMode, workerReader } from "./worker-audience.js";
import { guardText, readerSees } from "./write-guard.js";

const realDb = { adbQuery: realQuery, adbCommand: realCommand };
export const refuse = (msg) => Object.assign(new Error(msg), { refused: true });

/** the connections a walk follows: never class membership (INSTANCE_OF) or the tree (SUBCLASS_OF) */
export const WALK_EDGES = ["ABOUT", "RELATES_TO", "DEPENDS_ON"];
export const DEPENDENCIES = ["none", "a depends on b", "b depends on a"];
export const HOW_MAX = 80;
export const NOTE_TEXT_MAX = 4000;
export const DEFAULT_MAX_NODES = 80;
export const MAX_MAX_NODES = 300;
/** a walk stops reading past this many nodes, whatever the bound */
const WALK_HARD_CAP = 2000;
const THIS_NOTE = /^\s*this note\s*$/i;

/* ------------------------------------------------------------------ pure parts */

/** "how" as given: a few words, one line */
export function cleanHow(how, max = HOW_MAX) {
  const t = String(how ?? "").trim().replace(/\s+/g, " ");
  if (!t) throw refuse('give "how": a few words that read "a ... b", for example "is a job for", "is supplied by", "follows up"');
  if (t.length > max) throw refuse(`"how" is a few words, at most ${max} characters`);
  return t;
}

/** "none" | "a depends on b" | "b depends on a" */
export function cleanDependency(d) {
  const t = String(d ?? "none").trim().toLowerCase().replace(/\s+/g, " ") || "none";
  if (!DEPENDENCIES.includes(t)) throw refuse(`"dependency" is one of: ${DEPENDENCIES.join("; ")}`);
  return t;
}

/** is an edge current: never one marked replaced */
export const isCurrent = (e) => !e?.replaced_by;

/** a node's short kind: note, instance or class */
export const kindOf = (row) => (row?._kind === "section" ? "note" : row?._kind === "thing" ? "instance" : row?._kind === "class" ? "class" : row?._kind ?? "entry");

/** the words a connection reads as, "a how b" */
export function connectionReads(e, label) {
  const a = label(String(e.out));
  const b = label(String(e.in));
  if (e.type === "ABOUT") return `${a} is about ${b}${e.words ? ` (in its words: ${e.words})` : ""}`;
  if (e.type === "DEPENDS_ON") return `${a} depends on ${b}${e.note ? ` (${e.note})` : ""}`;
  return `${a} ${e.how ?? "is related to"} ${b}`;
}

/** breadth-first from the seeds over an adjacency map (id -> [id]); returns id -> distance */
export function walk(adj, seeds, depth = 2) {
  const dist = new Map(seeds.map((s) => [s, 0]));
  let frontier = [...seeds];
  for (let d = 1; d <= depth; d++) {
    const next = [];
    for (const id of frontier) for (const o of adj.get(id) ?? []) if (!dist.has(o)) (dist.set(o, d), next.push(o));
    frontier = next;
  }
  return dist;
}

/** keep the nearest `max` (seeds first, then by distance, then as found); the rest are left out */
export function cut(dist, max) {
  const ordered = [...dist.entries()].sort((a, b) => a[1] - b[1]);
  return { kept: ordered.slice(0, max).map(([id]) => id), left: Math.max(0, ordered.length - max) };
}

/** the plain sentence that says the neighbourhood was cut */
export const cutNote = (kept, left) => (left > 0 ? `The neighbourhood was cut at ${kept} nodes: ${left} more within two connections were left out. Open a node or search more narrowly to see them.` : null);

/** the first sentence of a note, with its title */
export function firstLine(title, text, n = 180) {
  const first = String(text ?? "").split(/(?<=[.!?])\s+/)[0];
  return `${title ? `${title}: ` : ""}${first}`.slice(0, n);
}

/** a note's words to look for, as terms: at least three characters, at most eight */
export const searchTerms = (text) => [...new Set(String(text ?? "").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((t) => t.length >= 3))].slice(0, 8);

/** how many of the terms a text holds */
export const termScore = (terms, text) => {
  const t = String(text ?? "").toLowerCase();
  return terms.filter((x) => t.includes(x)).length;
};

/** the class rows (allClasses) by rid and by name; classes as a pass or a worker names them */
export function classIndex(classes) {
  const byRid = new Map(classes.map((c) => [String(c.rid), c]));
  const byName = new Map();
  for (const c of classes) for (const n of [c.name, c.key]) if (n) byName.set(String(n).toLowerCase(), c);
  return { byRid, byName, named: (n) => byName.get(String(n ?? "").trim().toLowerCase()) ?? null };
}

/** a class's ancestors by key (allClasses' parents are keys) */
export function ancestorsOf(classes, key) {
  const byKey = new Map(classes.map((c) => [c.key, c]));
  const out = new Set();
  const stack = [...(byKey.get(key)?.parents ?? [])];
  while (stack.length) {
    const k = stack.pop();
    if (out.has(k)) continue;
    out.add(k);
    stack.push(...(byKey.get(k)?.parents ?? []));
  }
  return out;
}

/* ------------------------------------------------------------------ reading the graph */

const NODE_FIELDS = "@rid AS rid, _kind, _home, _homes, label, name, _keys, _class_name, _class_key, _description, heading, _doc_id, _doc_title, _section, text_identity, _text_full, _text_now, _history, _filed_at, _changed_at, _written_by, _valid_until";

async function classesNow() {
  const { allClasses } = await import("./classes.js");
  return allClasses();
}

/** the rows of these record ids (any kind) */
export async function nodeRows(rids, db = realDb) {
  const ids = [...new Set(rids.map(String).filter((r) => RID_RE.test(r)))];
  if (!ids.length) return [];
  const rows = await db.adbQuery(`SELECT ${NODE_FIELDS} FROM [${ids.join(",")}]`).catch(() => []);
  return rows.map((r) => ({ ...r, rid: String(r.rid) }));
}

/** which of these record ids the reader sees, by the November filter (homeFilter, and past its end date not at all) */
export async function visibleRids(rids, scope, db = realDb) {
  const ids = [...new Set(rids.map(String).filter((r) => RID_RE.test(r)))];
  if (!ids.length) return new Set();
  const rows = await db.adbQuery(`SELECT @rid AS rid FROM [${ids.join(",")}] WHERE (_kind IN ['section', 'thing', 'class', 'document'])${homeFilter(scope)}${liveClause()}`).catch(() => []);
  return new Set(rows.map((r) => String(r.rid)));
}

/** does the reader see a connection's own home (none: an ABOUT edge, seen with its ends; else the root's) */
export function edgeHomeSeen(e, scope) {
  if (e.type === "ABOUT") return true;
  if (!scope || scope.homes === null || !positionMap) return true;
  const at = effectiveHome(positionMap, e.home ?? positionMap.root);
  return scope.homes.has(at) || Boolean(scope.granted?.homes?.has(at));
}

/**
 * Of these connections, the ones the reader sees by what states them (its ends are the caller's to check). One with
 * `seen_with`: whoever sees the note that states it, wherever its home was put (a note is seen by its writer and by
 * whom it is shared with, too). When that note is gone, and for every other connection, by its own home.
 */
export async function seenEdges(edges, scope, db = realDb) {
  if (!scope || scope.homes === null || !positionMap) return edges;
  const notes = [...new Set(edges.map((e) => e.seen_with).filter((r) => RID_RE.test(String(r ?? ""))).map(String))];
  const [there, seen] = notes.length
    ? await Promise.all(["", homeFilter(scope)].map(async (f) => new Set((await db.adbQuery(`SELECT @rid AS rid FROM [${notes.join(",")}] WHERE _kind = 'section'${f}`).catch(() => [])).map((r) => String(r.rid)))))
    : [new Set(), new Set()];
  return edges.filter((e) => (there.has(String(e.seen_with)) ? seen.has(String(e.seen_with)) : edgeHomeSeen(e, scope)));
}

const edgeOut = (r) => ({ ...r, id: String(r["@rid"] ?? r.rid), type: r["@type"] ?? r.type, out: String(r["@out"] ?? r.out), in: String(r["@in"] ?? r.in) });

/** the current walk connections touching these nodes, each once */
export async function edgesOf(rids, db = realDb) {
  const ids = [...new Set(rids.map(String).filter((r) => RID_RE.test(r)))];
  if (!ids.length) return [];
  const out = [];
  for (let i = 0; i < ids.length; i += 100) {
    const rows = await db.adbQuery(`SELECT FROM (SELECT expand(bothE(${WALK_EDGES.map((t) => `'${t}'`).join(", ")})) FROM [${ids.slice(i, i + 100).join(",")}])`).catch(() => []);
    out.push(...rows.map(edgeOut));
  }
  return [...new Map(out.filter(isCurrent).map((e) => [e.id, e])).values()];
}

/** a section's current text: its updated text, else its text as filed (the document store), else the preview */
export async function sectionText(row) {
  if (row?._text_now) return String(row._text_now);
  if (row?._text_full) return String(row._text_full);
  try {
    const { storedChunks } = await import("./ingest.js");
    const c = (await storedChunks(row._doc_id)).find((x) => x.index === Number(row._section));
    if (c?.text) return c.text;
  } catch {
    /* no document store here: the preview */
  }
  return String(row?.text_identity ?? "");
}

const historyOf = (row) => {
  try {
    const h = typeof row?._history === "string" ? JSON.parse(row._history) : row?._history;
    return Array.isArray(h) ? h : [];
  } catch {
    return [];
  }
};
const dayOf = (row) => (row?._filed_at ? String(row._filed_at).slice(0, 10) : null);
const titleOf = (row) => [row?._doc_title, row?.heading].filter(Boolean).join(": ") || row?.name || null;

/** the classes of these instances, by INSTANCE_OF edges whose home the reader sees */
async function classesOfInstances(rids, scope, cls, db) {
  const ids = rids.filter((r) => RID_RE.test(r));
  const out = new Map();
  if (!ids.length) return out;
  const rows = await db.adbQuery(`SELECT @out AS o, @in AS c, home FROM (SELECT expand(outE('INSTANCE_OF')) FROM [${ids.join(",")}])`).catch(() => []);
  for (const r of rows) {
    const c = cls.byRid.get(String(r.c));
    if (!c || !edgeHomeSeen({ type: "INSTANCE_OF", home: r.home }, scope) || !(await seesClass(scope, c))) continue;
    out.set(String(r.o), [...new Set([...(out.get(String(r.o)) ?? []), c.name])]);
  }
  return out;
}

async function seesClass(scope, c) {
  const { seesHome } = await import("./classes.js");
  return seesHome(scope, c.home);
}

/** a node as a read shows it */
async function shownNode(row, { distance, classesOf, cls }) {
  const base = { id: row.rid, kind: kindOf(row), ...(distance === undefined ? {} : { distance }) };
  if (row._kind === "section") {
    const h = historyOf(row);
    return { ...base, day: dayOf(row), title: titleOf(row), text: await sectionText(row), ...(h.length ? { changed: h.length } : {}) };
  }
  if (row._kind === "thing") return { ...base, names: [row.label ?? row.name].filter(Boolean), classes: classesOf.get(row.rid) ?? [], ...(row._keys?.length ? { stands_for: row._keys } : {}) };
  if (row._kind === "class") {
    const c = cls.byRid.get(row.rid);
    return { ...base, id: c?.name ?? row._class_name, class: c?.name ?? row._class_name, description: c?.description ?? row._description ?? null };
  }
  return { ...base, name: row.name ?? null };
}

/** a label for a node in a connection's words */
function labeller(rows, cls) {
  const byRid = new Map(rows.map((r) => [r.rid, r]));
  return (rid) => {
    const r = byRid.get(rid);
    if (!r) return rid;
    if (r._kind === "class") return `class ${cls.byRid.get(rid)?.name ?? r._class_name}`;
    if (r._kind === "section") return `note ${rid}`;
    if (r._kind === "thing") return `${rid} ${JSON.stringify(r.label ?? r.name ?? "")}`;
    return `${rid} ${JSON.stringify(r.name ?? "")}`;
  };
}

/** a connection as a read shows it: its id, its ends (classes by name) and its words */
function shownConnection(e, label, cls) {
  const end = (rid) => cls.byRid.get(rid)?.name ?? rid;
  return {
    id: e.id,
    a: end(e.out),
    b: end(e.in),
    reads: connectionReads(e, label),
    ...(e.type === "RELATES_TO" && e.dependency && e.dependency !== "none" ? { dependency: e.dependency } : {}),
    ...(e.by === "pass" ? { added_by: "the connecting pass" } : {}),
  };
}

/**
 * Everything within `depth` current connections of the seeds that the reader sees, without class membership or the
 * tree; each node with its words and a note's current text. Bounded by `maxNodes`; `cut` says plainly when it was.
 * `readHomes` collects the homes of the notes shown (the derived floor, R11.13).
 */
export async function neighbourhood(seeds, scope, { maxNodes = DEFAULT_MAX_NODES, depth = 2, db = realDb, readHomes = null } = {}) {
  const max = Math.max(1, Math.min(MAX_MAX_NODES, Number(maxNodes) || DEFAULT_MAX_NODES));
  const start = [...(await visibleRids(seeds, scope, db))];
  const dist = new Map(start.map((s) => [s, 0]));
  const edges = new Map();
  let frontier = start;
  for (let d = 1; d <= depth && frontier.length && dist.size < WALK_HARD_CAP; d++) {
    const es = await seenEdges(await edgesOf(frontier, db), scope, db);
    const others = [...new Set(es.flatMap((e) => [e.out, e.in]).filter((r) => !dist.has(r)))];
    const seen = await visibleRids(others, scope, db);
    const next = [];
    for (const r of others) if (seen.has(r) && dist.size < WALK_HARD_CAP) (dist.set(r, d), next.push(r));
    for (const e of es) if (dist.has(e.out) && dist.has(e.in)) edges.set(e.id, e);
    frontier = next;
  }
  // the connections among the last ring too
  if (frontier.length) for (const e of await seenEdges(await edgesOf(frontier, db), scope, db)) if (dist.has(e.out) && dist.has(e.in)) edges.set(e.id, e);
  const { kept, left } = cut(dist, max);
  const keep = new Set(kept);
  const rows = await nodeRows(kept, db);
  const cls = classIndex(await classesNow());
  const classesOf = await classesOfInstances(rows.filter((r) => r._kind === "thing").map((r) => r.rid), scope, cls, db);
  const order = new Map(kept.map((id, i) => [id, i]));
  rows.sort((a, b) => order.get(a.rid) - order.get(b.rid));
  const nodes = [];
  for (const r of rows) nodes.push(await shownNode(r, { distance: dist.get(r.rid), classesOf, cls }));
  if (readHomes) for (const r of rows) if (r._kind === "section" && !(scope?.person && r._written_by === scope.person)) readHomes.push(r._home);
  const label = labeller(rows, cls);
  const connections = [...edges.values()].filter((e) => keep.has(e.out) && keep.has(e.in)).map((e) => shownConnection(e, label, cls));
  const note = cutNote(kept.length, left);
  return { nodes, connections, ...(note ? { cut: note } : {}) };
}

/** a node the reader names: a record id (#12:3) or a class name; null when it sees none such */
export async function resolveNode(ref, scope, db = realDb) {
  const t = String(ref ?? "").trim();
  let rid = null;
  let cls = null;
  if (RID_RE.test(t) || /^\d+:\d+$/.test(t)) rid = t.startsWith("#") ? t : `#${t}`;
  else {
    const c = classIndex(await classesNow()).named(t);
    if (c && c.status !== "retired" && (await seesClass(scope, c))) (rid = String(c.rid), (cls = c));
  }
  if (!rid) return null;
  if (!(await visibleRids([rid], scope, db)).has(rid)) return null;
  const row = (await nodeRows([rid], db))[0];
  if (!row || !["section", "thing", "class"].includes(row._kind)) return null;
  return { ...row, kind: kindOf(row), class: cls };
}

/** the current connections of one node the reader sees, with ids and words */
export async function nodeConnections(rid, scope, db = realDb) {
  const es = await seenEdges(await edgesOf([rid], db), scope, db);
  const others = [...new Set(es.flatMap((e) => [e.out, e.in]))];
  const seen = await visibleRids(others, scope, db);
  const shown = es.filter((e) => seen.has(e.out) && seen.has(e.in));
  const rows = await nodeRows([...seen], db); // only what the reader sees: open_node shows these as recent notes
  const cls = classIndex(await classesNow());
  const label = labeller(rows, cls);
  return { edges: shown, connections: shown.map((e) => shownConnection(e, label, cls)), rows };
}

/**
 * open_node: one node with all its current connections. A note: its current text and how often it changed; an
 * instance: its names, classes and the source rows it stands for; a class: its parents, description and members.
 */
export async function openNode({ node }, scope, { db = realDb, readHomes = null } = {}) {
  const row = await resolveNode(node, scope, db);
  if (!row) throw refuse(`nothing you can see is "${String(node ?? "").slice(0, 80)}": give an instance or note id (#12:3) or a class name`);
  const cls = classIndex(await classesNow());
  const classesOf = await classesOfInstances(row._kind === "thing" ? [row.rid] : [], scope, cls, db);
  const out = await shownNode(row, { classesOf, cls });
  const { connections, rows } = await nodeConnections(row.rid, scope, db);
  out.connections = connections;
  if (row._kind === "section") {
    if (readHomes && !(scope?.person && row._written_by === scope.person)) readHomes.push(row._home);
  }
  if (row._kind === "thing") {
    const notes = rows.filter((r) => r._kind === "section").sort((a, b) => String(b._filed_at ?? "").localeCompare(String(a._filed_at ?? ""))).slice(0, 5);
    out.recent_notes = notes.map((r) => ({ note: r.rid, day: dayOf(r), first_line: firstLine(titleOf(r), r._text_now ?? r._text_full ?? r.text_identity) }));
  }
  if (row._kind === "class") {
    const c = row.class ?? cls.byRid.get(row.rid);
    out.parents = (c?.parents ?? []).map((k) => classIndex([...cls.byRid.values()]).named(k)?.name ?? k);
    out.instances = (await db.adbQuery(`SELECT count(*) AS n FROM (SELECT expand(in('INSTANCE_OF')) FROM ${row.rid})${homeFilter(scope) ? ` WHERE 1 = 1${homeFilter(scope)}` : ""}`).catch(() => []))[0]?.n ?? 0;
  }
  return out;
}

/* ------------------------------------------------------------------ writing connections */

/** the home of a new connection: the strictest of the homes given (its ends, and what states it) */
export function connectionHome(homes, positions = positionMap) {
  const hs = homes.filter(Boolean);
  if (!positions) return hs[0] ?? null;
  return strictestHome(positions, hs.length ? hs : [positions.root]);
}

/** is there a current RELATES_TO between these two, either way */
export async function connected(a, b, db = realDb) {
  const rows = await db.adbQuery(`SELECT replaced_by FROM RELATES_TO WHERE (@out = ${a} AND @in = ${b}) OR (@out = ${b} AND @in = ${a})`).catch(() => []);
  return rows.some(isCurrent);
}

/**
 * One RELATES_TO from a to b with its words, and with a dependency one DEPENDS_ON (dependent -> what it depends on)
 * that names it. `seenWith`: the note it is seen with (seenEdges). Returns the new edge's id.
 */
export async function createRelation({ a, b, how, dependency = "none", by, statedBy, source = null, restsOn = [], pass = null, home, seenWith = null }, db = realDb) {
  const at = new Date().toISOString();
  const r = await db.adbCommand(
    `CREATE EDGE RELATES_TO FROM ${a} TO ${b} SET how = :how, dependency = :dependency, home = :home, by_kind = :bykind, stated_by = :who, source = :source, rests_on = :rests, pass = :pass, at = :at, seen_with = :seen`,
    "sql",
    { how, dependency, home, bykind: by, who: statedBy ?? null, source, rests: restsOn, pass, at, seen: seenWith },
  );
  const id = String(r?.[0]?.["@rid"] ?? "");
  if (dependency !== "none") {
    const [from, to] = dependency === "a depends on b" ? [a, b] : [b, a];
    await db.adbCommand(
      `CREATE EDGE DEPENDS_ON FROM ${from} TO ${to} SET stated_as = 'agent', stated_by = :who, source = :source, note = :how, stated_at = :at, home = :home, relation = :rel, seen_with = :seen`,
      "sql",
      { who: statedBy ?? null, source, how, at, home, rel: id, seen: seenWith },
    );
  }
  return id;
}

/* ------------------------------------------------------------------ the worker's calls (a filing job) */

async function workerJob(identity, env) {
  const { jobContext } = await import("./filing.js");
  const ctx = await jobContext(identity, env.db);
  if (!ctx) throw refuse("this thread has no record to file");
  // what the worker reads as (worker-audience.js): the top by default (the user's ruling), the note's home with WORKER_AUDIENCE=writer
  const scope = { homes: env.positions ? visibleHomes(env.positions, [workerReader(ctx.home, env.positions)]) : null, granted: null };
  return { ctx, scope };
}
function ownSection(ctx, section) {
  const s = String(section ?? "").trim();
  if (!ctx.sections.includes(s)) throw refuse(`no section ${s || "(none given)"} in your brief: give a section id from your brief`);
  return s;
}
/** an earlier note: a section the audience sees that is not one of this record's */
async function earlierNote(ref, ctx, scope, db) {
  const n = await resolveNode(ref, scope, db);
  if (!n || n._kind !== "section") throw refuse(`no earlier note ${String(ref ?? "").slice(0, 60)} you can see: take its id from search_notes, list_notes or open_node`);
  if (ctx.sections.includes(n.rid) || n._doc_id === ctx.record) throw refuse(`${n.rid} is a section of this record, not an earlier note`);
  return n;
}

/** one end of a relationship as the worker names it: an instance id, a class name, or "this note" */
async function workerEnd(ref, section, scope, db) {
  if (THIS_NOTE.test(String(ref ?? ""))) {
    const row = (await nodeRows([section], db))[0];
    return { ...row, kind: "note" };
  }
  const n = await resolveNode(ref, scope, db);
  if (!n) throw refuse(`"${String(ref ?? "").slice(0, 60)}" is not an instance id, a class name or "this note" that you can see`);
  return n;
}

const homeOfEnd = (n) => (n._kind === "thing" ? null : n._home ?? null);

/** relate_section with a class: the section is about a kind, in the note's own words when given */
export async function linkSectionToClass(args, identity, env) {
  const { ctx, scope } = await workerJob(identity, env);
  const section = ownSection(ctx, args.section);
  const c = await resolveNode(args.class, scope, env.db);
  if (!c || c._kind !== "class") throw refuse(`no class ${String(args.class ?? "").slice(0, 60)} that you can see: list_classes shows them`);
  const words = String(args.words ?? "").trim().replace(/\s+/g, " ").slice(0, HOW_MAX) || null;
  await guardText(env, ctx, [words, args.role].filter(Boolean).join(" "), "the link's words");
  const had = await env.db.adbQuery(`SELECT @rid AS rid FROM ABOUT WHERE @out = ${section} AND @in = ${c.rid}`).catch(() => []);
  if (had.length) await env.db.adbCommand(`UPDATE ${had[0].rid} SET words = :w`, "sql", { w: words });
  else await env.db.adbCommand(`CREATE EDGE ABOUT FROM ${section} TO ${c.rid} SET role = :role, words = :w, at = :at`, "sql", { role: String(args.role ?? "about").slice(0, 40), w: words, at: new Date().toISOString() });
  if (!had.length) await env.wrote?.(ctx, { kind: "link", a: section, b: c.rid, words });
  return { section, class: c.class?.name ?? c._class_name, ...(words ? { words } : {}), linked: true };
}

/** add_class: one more class for an instance; a class below one it has moves it down, one above is already implied */
export async function addClass(args, identity, env) {
  const { ctx, scope } = await workerJob(identity, env);
  const section = ownSection(ctx, args.section);
  const inst = await resolveNode(args.instance, scope, env.db);
  if (!inst || inst._kind !== "thing") throw refuse(`no instance ${String(args.instance ?? "").slice(0, 60)} that you can see`);
  const all = await classesNow();
  const idx = classIndex(all);
  const c = idx.named(args.class);
  if (!c || !(await seesClass(scope, c))) throw refuse(`no class ${String(args.class ?? "").slice(0, 60)} that you can see`);
  const links = await env.db.adbQuery(`SELECT @rid AS rid, @in AS c FROM (SELECT expand(outE('INSTANCE_OF')) FROM ${inst.rid})`).catch(() => []);
  const has = links.map((l) => ({ rid: String(l.rid), cls: idx.byRid.get(String(l.c)) })).filter((l) => l.cls);
  if (has.some((l) => l.cls.key === c.key)) throw refuse(`${inst.rid} is already an instance of ${c.name}`);
  const below = has.filter((l) => ancestorsOf(all, l.cls.key).has(c.key));
  if (below.length) return { instance: inst.rid, classes: has.map((l) => l.cls.name), note: `already implied: ${below.map((l) => l.cls.name).join(", ")} is below ${c.name}` };
  const above = has.filter((l) => ancestorsOf(all, c.key).has(l.cls.key));
  const { relateInstance } = await import("./instances.js");
  await relateInstance({ class: c.key, instance: inst.rid, source: section }, scope, { user: identity.user, agent: true, run: null, identity }, { home: ctx.home });
  for (const l of above) await env.db.adbCommand(`DELETE FROM ${l.rid}`);
  await env.wrote?.(ctx, { kind: "class", a: inst.rid, words: c.key });
  await linkOnce(ctx, env, section, inst.rid);
  const classes = [...has.filter((l) => !above.includes(l)).map((l) => l.cls.name), c.name];
  return { instance: inst.rid, classes, ...(above.length ? { moved_down_from: above.map((l) => l.cls.name) } : {}) };
}

/** the note is about this instance too, once */
async function linkOnce(ctx, env, section, instance) {
  const { aboutOnce } = await import("./instances.js");
  if (await aboutOnce(section, instance, "about")) await env.wrote?.(ctx, { kind: "link", a: section, b: instance });
}

/** relate: a relationship between any two of instance, class and this note, with words and an optional dependency */
export async function relate(args, identity, env, { replacing = null } = {}) {
  const { ctx, scope } = await workerJob(identity, env);
  const section = ownSection(ctx, args.section);
  const A = await workerEnd(args.a, section, scope, env.db);
  const B = await workerEnd(args.b, section, scope, env.db);
  if (A.rid === B.rid) throw refuse("a node is not related to itself");
  if (A._kind === "class" && B._kind === "class") throw refuse("two classes are not related: the class tree is not changed while notes are filed");
  const how = cleanHow(args.how);
  const dependency = cleanDependency(args.dependency);
  if (dependency !== "none" && (A._kind === "section" || B._kind === "section")) throw refuse('a note does not depend on anything: give "dependency": "none", or relate the two instances or classes');
  const dup = await env.db.adbQuery(`SELECT @rid AS rid, replaced_by FROM RELATES_TO WHERE source = :s AND ((@out = ${A.rid} AND @in = ${B.rid}) OR (@out = ${B.rid} AND @in = ${A.rid}))`, { s: section }).catch(() => []);
  if (dup.some((d) => isCurrent(d) && String(d.rid) !== replacing)) throw refuse(`${args.a} and ${args.b} are already related in this note`);
  await guardText(env, ctx, how, 'the relationship\'s words ("how")');
  const sectionHome = (await nodeRows([section], env.db))[0]?._home ?? ctx.home;
  const home = connectionHome([sectionHome, homeOfEnd(A), homeOfEnd(B)], env.positions);
  const id = await createRelation({ a: A.rid, b: B.rid, how, dependency, by: "worker", statedBy: identity.user, source: section, home, seenWith: section }, env.db);
  await env.wrote?.(ctx, { kind: "relationship", edge: id, a: A.rid, b: B.rid, words: how, dependency });
  for (const e of [A, B]) if (e._kind === "thing") await linkOnce(ctx, env, section, e.rid);
  return { relationship: id, a: A.class?.name ?? A.rid, b: B.class?.name ?? B.rid, how, dependency };
}

/** replace_relationship: the new one stands; the old one is kept, marked replaced, and never returned as current */
export async function replaceRelationship(args, identity, env) {
  const { ctx, scope } = await workerJob(identity, env);
  const section = ownSection(ctx, args.section);
  const id = String(args.relationship ?? "").trim();
  if (!RID_RE.test(id)) throw refuse('give "relationship": its id (#45:0) as open_node shows it');
  const old = (await env.db.adbQuery(`SELECT @rid AS rid, @out AS o, @in AS i, home, seen_with, replaced_by FROM RELATES_TO WHERE @rid = ${id}`).catch(() => []))[0];
  const seen = old ? await visibleRids([String(old.o), String(old.i)], scope, env.db) : new Set();
  if (!old || seen.size < 2 || !(await seenEdges([{ ...old, type: "RELATES_TO" }], scope, env.db)).length) throw refuse(`no relationship ${id} that you can see`);
  if (old.replaced_by) throw refuse(`${id} was already replaced by ${old.replaced_by}`);
  const r = await relate(args, identity, env, { replacing: id });
  const at = new Date().toISOString();
  await env.db.adbCommand(`UPDATE ${id} SET replaced_by = :newrel, replaced_in = :s, replaced_at = :at`, "sql", { newrel: r.relationship, s: section, at });
  await env.db.adbCommand(`UPDATE DEPENDS_ON SET replaced_by = :newrel, replaced_at = :at WHERE relation = :old`, "sql", { newrel: r.relationship, at, old: id });
  await env.wrote?.(ctx, { kind: "replaced", edge: r.relationship, b: id });
  return { replaced: id, by: r.relationship };
}

/** search_notes: notes the reader sees whose title or text holds the words, best first, newest first among equals */
export async function searchNotes({ text, exclude = [], limit = 10 }, scope, db = realDb) {
  const terms = searchTerms(text);
  if (!terms.length) throw refuse('give "text": a few words to look for (three letters or more)');
  const like = (t) => t.replace(/[%_'\\]/g, "");
  const conds = terms.map((t) => `(text_identity ILIKE '%${like(t)}%' OR _text_full ILIKE '%${like(t)}%' OR _text_now ILIKE '%${like(t)}%' OR name ILIKE '%${like(t)}%' OR heading ILIKE '%${like(t)}%')`);
  const rows = await db.adbQuery(`SELECT ${NODE_FIELDS} FROM ${ENTITY_LABEL} WHERE _kind = 'section' AND (${conds.join(" OR ")})${homeFilter(scope)}${liveClause()} LIMIT 300`).catch(() => []);
  const skip = new Set(exclude.map(String));
  const hits = rows
    .map((r) => ({ ...r, rid: String(r.rid) }))
    .filter((r) => !skip.has(r.rid))
    .map((r) => ({ r, s: termScore(terms, `${r.name ?? ""} ${r.heading ?? ""} ${r._text_now ?? r._text_full ?? r.text_identity ?? ""}`) }))
    .sort((a, b) => b.s - a.s || String(b.r._filed_at ?? "").localeCompare(String(a.r._filed_at ?? "")));
  return { matches: hits.length, notes: hits.slice(0, limit).map(({ r }) => ({ note: r.rid, day: dayOf(r), title: titleOf(r), first_line: firstLine(null, r._text_now ?? r._text_full ?? r.text_identity) })) };
}
export async function workerSearchNotes(args, identity, env) {
  const { ctx, scope } = await workerJob(identity, env);
  return searchNotes({ text: args.text, exclude: ctx.sections }, scope, env.db);
}

/** read_note: one note's current text, with its connections */
export async function readNote({ note }, scope, { db = realDb, readHomes = null } = {}) {
  const n = await resolveNode(note, scope, db);
  if (!n || n._kind !== "section") throw refuse(`no note ${String(note ?? "").slice(0, 60)} that you can see`);
  if (readHomes && !(scope?.person && n._written_by === scope.person)) readHomes.push(n._home);
  const { connections } = await nodeConnections(n.rid, scope, db);
  const h = historyOf(n);
  return { note: n.rid, day: dayOf(n), title: titleOf(n), text: await sectionText(n), ...(h.length ? { changed: h.length } : {}), connections };
}
export async function workerReadNote(args, identity, env) {
  const { scope } = await workerJob(identity, env);
  return readNote({ note: args.note }, scope, { db: env.db });
}

/** list_notes: every note the reader sees on an instance, newest first, with its current text */
export async function listNotes({ instance }, scope, db = realDb) {
  const inst = await resolveNode(instance, scope, db);
  if (!inst || inst._kind !== "thing") throw refuse(`no instance ${String(instance ?? "").slice(0, 60)} that you can see`);
  const rows = await db.adbQuery(`SELECT ${NODE_FIELDS} FROM (SELECT expand(in('ABOUT')) FROM ${inst.rid}) WHERE _kind = 'section'${homeFilter(scope)}${liveClause()} LIMIT 200`).catch(() => []);
  rows.sort((a, b) => String(b._filed_at ?? "").localeCompare(String(a._filed_at ?? "")));
  const notes = [];
  for (const r of rows) {
    const row = { ...r, rid: String(r.rid) };
    const h = historyOf(row);
    notes.push({ note: row.rid, day: dayOf(row), title: titleOf(row), text: await sectionText(row), ...(h.length ? { changed: h.length } : {}) });
  }
  return { instance: inst.rid, name: inst.label ?? inst.name, notes };
}
export async function workerListNotes(args, identity, env) {
  const { scope } = await workerJob(identity, env);
  return listNotes({ instance: args.instance }, scope, env.db);
}

/** link_note: this note bears on an earlier one; a RELATES_TO with its words */
export async function linkNote(args, identity, env) {
  const { ctx, scope } = await workerJob(identity, env);
  const section = ownSection(ctx, args.section);
  const n = await earlierNote(args.note, ctx, scope, env.db);
  const how = cleanHow(args.how);
  if (await connected(section, n.rid, env.db)) throw refuse(`this note is already linked to ${n.rid}`);
  await guardText(env, ctx, how, 'the link\'s words ("how")');
  const id = await noteRelation(ctx, env, identity, section, n, how);
  return { relationship: id, to: n.rid };
}

/** the relationship from this note to an earlier one, seen by whoever sees both notes */
async function noteRelation(ctx, env, identity, section, n, how) {
  const sectionHome = (await nodeRows([section], env.db))[0]?._home ?? ctx.home;
  const id = await createRelation({ a: section, b: n.rid, how, by: "worker", statedBy: identity.user, source: section, home: connectionHome([sectionHome, n._home], env.positions), seenWith: section }, env.db);
  await env.wrote?.(ctx, { kind: "note_link", edge: id, a: section, b: n.rid, words: how });
  return id;
}

/** who reads an earlier note: people at its home, whoever wrote it, and whoever a share shows it but not a note at `mine` */
async function noteReaders(n, mine, positions) {
  const { entriesByUser } = await import("./scope.js");
  const { grantCache } = await import("./sharing.js");
  const home = effectiveHome(positions, n._home);
  const shares = grantCache.filter((g) => {
    if (!isActive(g)) return false;
    if (g.kind === "entity") return String(g.target) === n.rid;
    const homes = subtree(positions, g.target);
    return homes.has(home) && !homes.has(mine);
  });
  const personAt = (person) => ({ positions: heldPositions(positions, entriesByUser.get(person)?.positions), person });
  return [{ positions: [home] }, ...(n._written_by ? [personAt(n._written_by)] : []), ...shares.map((g) => (g.to_user ? personAt(g.to_user) : { positions: [g.to] }))];
}

/**
 * update_note: an earlier note's text changes in place. The previous version is kept behind it with this note's id,
 * and this note is linked to it ("changes"). It stays at its home. Refused when someone who reads the earlier note can't
 * see this one: its new text would carry this note's content to them (R11.13). What the worker read elsewhere refuses
 * nothing by itself; its words are checked for it (write-guard.js), against the note as it was and this one.
 */
export async function updateNote(args, identity, env) {
  const { ctx, scope } = await workerJob(identity, env);
  const section = ownSection(ctx, args.section);
  const n = await earlierNote(args.note, ctx, scope, env.db);
  const text = String(args.text ?? "").trim();
  if (!text) throw refuse('give "text": the earlier note\'s whole new text');
  if (text.length > NOTE_TEXT_MAX) throw refuse(`"text" is at most ${NOTE_TEXT_MAX} characters`);
  const before = await sectionText(n);
  if (text === before.trim()) throw refuse("that is the note's text already");
  const positions = env.positions;
  if (positions) {
    const own = (await nodeRows([section], env.db))[0];
    const mine = effectiveHome(positions, own?._home ?? ctx.home);
    const readers = await noteReaders(n, mine, positions);
    if (readers.some((r) => !readerSees(positions, r, { h: [mine], by: own?._written_by }))) throw refuse(`${n.rid} is seen more widely than this note, so it can't carry this note's words: link to it with link_note and say how instead`);
    await guardText(env, ctx, text, "the note's new text", { readers, own: before });
  }
  const at = new Date().toISOString();
  const history = [...historyOf(n), { text: before, changed_by: section, changed_by_record: ctx.record, at }];
  const { preview } = await import("./documents.js");
  let vec = null;
  try {
    const { embedBatch } = await import("./models.js");
    vec = (await embedBatch([text]))[0] ?? null;
  } catch {
    vec = null; // the sweep embeds it later
  }
  await env.db.adbCommand(`UPDATE ${n.rid} SET _text_now = :t, _history = :h, _changed_at = :at, text_identity = :p, embed_identity = :v`, "sql", { t: text, h: JSON.stringify(history), at, p: preview(text), v: vec });
  await env.wrote?.(ctx, { kind: "note_changed", a: section, b: n.rid });
  const linked = (await connected(section, n.rid, env.db)) ? null : await noteRelation(ctx, env, identity, section, n, "changes");
  return { note: n.rid, text, previous_kept: true, versions: history.length + 1, ...(linked ? { linked } : {}) };
}

/* ------------------------------------------------------------------ the connecting pass (role connector) */

const PASS_FIELDS = ["id", "agent", "status", "started_at", "finished_at", "since", "added"];
const passOut = (r) => Object.fromEntries(PASS_FIELDS.map((k) => [k, r[k] ?? null]));

export async function passes(db = realDb) {
  return (await db.adbQuery("SELECT FROM ConnectPass ORDER BY started_at DESC LIMIT 200").catch(() => [])).map(passOut);
}

/** this agent's open pass, or a new one listing from the start of the last finished pass */
export async function openPass(agent, db = realDb) {
  const open = (await db.adbQuery("SELECT FROM ConnectPass WHERE agent = :a AND status = 'open' ORDER BY started_at DESC LIMIT 1", { a: agent }).catch(() => []))[0];
  if (open) return passOut(open);
  const last = (await db.adbQuery("SELECT started_at FROM ConnectPass WHERE status = 'finished' ORDER BY started_at DESC LIMIT 1").catch(() => []))[0];
  const p = { id: randomUUID(), agent, status: "open", started_at: new Date().toISOString(), finished_at: null, since: last?.started_at ?? null, added: 0 };
  await db.adbCommand(`INSERT INTO ConnectPass SET ${PASS_FIELDS.map((k) => `${k} = :${k}`).join(", ")}`, "sql", p);
  return p;
}

/**
 * The notes whose filing is finished, as the November build marks it: a filing job (Job, kind review) that covers
 * the section is done, and none that covers it is still pending, running or waiting (a kick-back's fresh worker).
 */
export async function filingFinished(rids, db = realDb) {
  const want = new Set(rids.map(String));
  const done = new Set();
  const open = new Set();
  const jobs = await db.adbQuery("SELECT status, payload FROM Job WHERE kind = 'review' LIMIT 50000").catch(() => []);
  for (const j of jobs) {
    let p = null;
    try {
      p = typeof j.payload === "string" ? JSON.parse(j.payload) : j.payload;
    } catch {
      continue;
    }
    for (const s of Array.isArray(p?.sections) ? p.sections.map(String) : []) {
      if (!want.has(s)) continue;
      if (j.status === "done") done.add(s);
      else if (["pending", "running", "waiting", "new"].includes(j.status)) open.add(s);
    }
  }
  return new Set([...done].filter((s) => !open.has(s)));
}

/** the notes filed or changed since `since` whose filing is finished, oldest first */
async function newFinished(since, db) {
  const where = since ? " AND (_filed_at >= :since OR _changed_at >= :since)" : "";
  const rows = (await db.adbQuery(`SELECT ${NODE_FIELDS} FROM ${ENTITY_LABEL} WHERE _kind = 'section'${where} ORDER BY _filed_at ASC, @rid ASC LIMIT 5000`, { since }).catch(() => [])).map((r) => ({ ...r, rid: String(r.rid) }));
  const fin = await filingFinished(rows.map((r) => r.rid), db);
  return rows.filter((r) => fin.has(r.rid));
}

/** pass_sections: the notes filed or changed since the last finished pass started, whose filing is finished */
export async function passSections({ limit = 50, offset = 0 }, identity, db = realDb) {
  // a pass opens only when at least one filed note waits that no pass has listed: an empty pass left open would become
  // the next pass's starting point and make it visit again everything filed meanwhile (the rehearsal's stage 4)
  const agent = identity.agent ?? identity.user;
  const open = (await db.adbQuery("SELECT id FROM ConnectPass WHERE agent = :a AND status = 'open' LIMIT 1", { a: agent }).catch(() => []))[0];
  if (!open) {
    const since = await lastSince(db);
    if (!(await newFinished(since, db)).length) return { pass: null, since, total: 0, sections: [] };
  }
  const p = await openPass(agent, db);
  const lim = Math.max(1, Math.min(200, Number(limit) || 50));
  const off = Math.max(0, Number(offset) || 0);
  const all = await newFinished(p.since, db);
  const total = all.length;
  const rows = all.slice(off, off + lim);
  const sections = [];
  for (const r of rows) {
    const row = { ...r, rid: String(r.rid) };
    sections.push({ note: row.rid, day: dayOf(row), title: titleOf(row), text: await sectionText(row) });
  }
  return { pass: p.id, since: p.since, total, sections, ...(off + rows.length < total ? { next_offset: off + rows.length } : {}) };
}

/** pass_connect: a connection marked as the pass's own, with the notes it rests on */
export async function passConnect(args, identity, db = realDb) {
  const p = await openPass(identity.agent ?? identity.user, db);
  const scope = { homes: null, root: true };
  const A = await resolveNode(args.a, scope, db);
  const B = await resolveNode(args.b, scope, db);
  if (!A || !B) throw refuse(`both ends must be an instance id, a note id or a class name: ${!A ? args.a : args.b}`);
  if (A.rid === B.rid) throw refuse("a node is not connected to itself");
  if (A._kind === "class" && B._kind === "class") throw refuse("the class tree is not changed: two classes are not connected");
  const how = cleanHow(args.how);
  const refs = [...new Set((Array.isArray(args.notes) ? args.notes : [args.notes]).map((x) => String(x ?? "").trim()).filter(Boolean))];
  const notes = (await nodeRows(refs.map((r) => (r.startsWith("#") ? r : `#${r}`)), db)).filter((r) => r._kind === "section");
  if (!notes.length) throw refuse('give "notes": the ids of the notes this connection rests on');
  if (await connected(A.rid, B.rid, db)) throw refuse("they are already connected");
  // the pass reads as the top; with WORKER_AUDIENCE=writer it follows the filing workers' November rule (the coordinator's
  // default, worker-audience.js): both ends must be seen from the home of every note the connection rests on
  if (workerAudienceMode() === "writer" && positionMap) {
    for (const n of notes) {
      const from = { homes: visibleHomes(positionMap, [effectiveHome(positionMap, n._home ?? positionMap.root)]), granted: null };
      if ((await visibleRids([A.rid, B.rid], from, db)).size < 2) throw refuse(`an end is not seen from where note ${n.rid} is: connect only what its writer sees`);
    }
  }
  const home = connectionHome([homeOfEnd(A), homeOfEnd(B), ...notes.map((n) => n._home)]);
  const id = await createRelation({ a: A.rid, b: B.rid, how, by: "pass", statedBy: identity.user, restsOn: notes.map((n) => n.rid), pass: p.id, home }, db);
  await db.adbCommand("UPDATE ConnectPass SET added = added + 1 WHERE id = :id", "sql", { id: p.id });
  return { connection: id, pass: p.id };
}

/** pass_finish: the pass is done; the next one lists from this one's start */
export async function passFinish(identity, db = realDb) {
  const open = (await db.adbQuery("SELECT FROM ConnectPass WHERE agent = :a AND status = 'open' LIMIT 1", { a: identity.agent ?? identity.user }).catch(() => []))[0];
  if (!open) throw refuse("no pass of yours is open: pass_sections opens one");
  await db.adbCommand("UPDATE ConnectPass SET status = 'finished', finished_at = :at WHERE id = :id", "sql", { id: open.id, at: new Date().toISOString() });
  return { pass: open.id, added: open.added ?? 0, finished: true };
}

/** take out every connection a pass added (`all`: every pass); the pass is marked undone */
export async function undoPass(id, db = realDb) {
  const all = id === "all";
  if (!all && !(await db.adbQuery("SELECT id FROM ConnectPass WHERE id = :id", { id }).catch(() => [])).length) throw Object.assign(refuse(`no pass ${id}`), { status: 404 });
  const where = all ? "by_kind = 'pass'" : "by_kind = 'pass' AND pass = :id";
  const n = (await db.adbQuery(`SELECT count(*) AS n FROM RELATES_TO WHERE ${where}`, { id }))[0]?.n ?? 0;
  await db.adbCommand(`DELETE FROM RELATES_TO WHERE ${where}`, "sql", { id });
  await db.adbCommand(`UPDATE ConnectPass SET status = 'undone' WHERE ${all ? "status <> 'undone'" : "id = :id"}`, "sql", { id });
  return { removed: n, pass: id };
}

/** the start of the last finished pass: the next pass lists the notes filed or changed from then */
export async function lastSince(db = realDb) {
  return (await db.adbQuery("SELECT started_at FROM ConnectPass WHERE status = 'finished' ORDER BY started_at DESC LIMIT 1").catch(() => []))[0]?.started_at ?? null;
}

/** for the app's pool over HTTP: the notes a new pass would list, without opening one (ids, days and titles) */
export async function pendingSections({ limit = 500 } = {}, db = realDb) {
  const since = await lastSince(db);
  const lim = Math.max(1, Math.min(5000, Number(limit) || 500));
  const rows = (await newFinished(since, db)).slice(0, lim);
  return { since, sections: rows.map((r) => ({ note: r.rid, day: dayOf(r), title: titleOf(r) })) };
}

/** for the app's pool over HTTP: finish an open pass by its id (pass_finish is the agent's own way) */
export async function finishPassById(id, db = realDb) {
  const p = (await db.adbQuery("SELECT FROM ConnectPass WHERE id = :id", { id }).catch(() => []))[0];
  if (!p) throw Object.assign(refuse(`no pass ${id}`), { status: 404 });
  if (p.status !== "open") throw refuse(`pass ${id} is ${p.status}, not open`);
  await db.adbCommand("UPDATE ConnectPass SET status = 'finished', finished_at = :at WHERE id = :id", "sql", { id, at: new Date().toISOString() });
  return { pass: id, added: p.added ?? 0, finished: true };
}
