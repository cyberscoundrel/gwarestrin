// retrieval-1: a run's graph as connections, for the walk, the answering agent and the A/B difference. No model.
// Nodes: "i:<id>" live instances, "n:<note>" notes (sections the notes made; exploration's are left out), "c:<class>".
// Current connections: note-instance, note-class (with words), instance-instance relationships, relationships with a
// class or a note at an end, note-note links; a replaced relationship is not current. Optional: membership
// (instance-class) and subclass (class-parent) edges.
import { readFileSync } from "node:fs";

const fold = (s) => String(s ?? "").toLowerCase();
export const toks = (s) => fold(s).split(/[^a-z0-9]+/).filter(Boolean);
export function load(path) {
  const G = JSON.parse(readFileSync(path, "utf8"));
  const live = G.instances.filter((i) => !i.merged_into);
  const byId = new Map(live.map((i) => [i.id, i]));
  const notes = G.sections.filter((s) => s.writer !== "exploration");
  const secNote = new Map(G.sections.map((s) => [s.id, s.note]));
  const edges = [];
  const add = (a, b, how, kind) => edges.push({ a, b, how, kind });
  for (const s of notes) for (const x of s.about) { if (x.instance && byId.has(x.instance)) add(`n:${s.note}`, `i:${x.instance}`, "is about", "note-instance"); else if (x.class) add(`n:${s.note}`, `c:${x.class}`, x.words ? `is about (${x.words})` : "is about", "note-class"); }
  for (const r of G.relations) if (!r.replaced_by && byId.has(r.a) && byId.has(r.b)) add(`i:${r.a}`, `i:${r.b}`, r.how, "relationship");
  const endId = (e) => (e.kind === "note" ? `n:${secNote.get(e.ref)}` : e.kind === "class" ? `c:${e.ref}` : `i:${e.ref}`);
  for (const r of G.class_relations ?? []) if (!r.replaced_by) add(endId(r.a), endId(r.b), r.how, "class relationship");
  for (const l of G.note_links ?? []) add(`n:${l.from}`, `n:${l.to}`, l.how, "note-note");
  // connect-1: connections added by the connecting pass (current, marked, with the notes they rest on)
  for (const c of G.added_connections ?? []) if (!c.removed) add(endId(c.a), endId(c.b), c.how, "added by the pass");
  const member = [];
  for (const i of live) for (const c of i.classes) member.push({ a: `i:${i.id}`, b: `c:${c}`, how: "is a", kind: "membership" });
  for (const c of G.classes) for (const p of c.parents) member.push({ a: `c:${c.name}`, b: `c:${p}`, how: "is a kind of", kind: "subclass" });
  const label = (id) => (id.startsWith("i:") ? byId.get(id.slice(2))?.names[0] ?? id : id.slice(2));
  return { G, live, byId, notes, edges, member, label };
}
/** an item of a key: a note id, or an instance name (every name token among one of the instance's names' tokens) */
export function resolve(L, item) {
  if (L.notes.some((s) => s.note === item)) return [`n:${item}`];
  const want = toks(item);
  return L.live.filter((i) => i.names.some((n) => { const t = new Set(toks(n)); return want.every((w) => t.has(w)); })).map((i) => `i:${i.id}`);
}
export function adjacency(edges) {
  const adj = new Map();
  for (const e of edges) { (adj.get(e.a) ?? adj.set(e.a, []).get(e.a)).push(e.b); (adj.get(e.b) ?? adj.set(e.b, []).get(e.b)).push(e.a); }
  return adj;
}
export function walk(adj, start, maxD) {
  const dist = new Map(start.map((s) => [s, 0]));
  let front = [...start];
  for (let d = 1; d <= maxD; d++) { const nx = []; for (const x of front) for (const y of adj.get(x) ?? []) if (!dist.has(y)) (dist.set(y, d), nx.push(y)); front = nx; }
  return dist;
}
