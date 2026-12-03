// The tree pass: what each arm shows of a graph, and the prompt. No model here. Reads run files only.
import { readFileSync, existsSync } from "node:fs";
import { compact, significant, toks } from "../signals-r5/match.mjs";
import { HAND, labelOf, loadRun, read } from "../tree-signals/common.mjs";

export const FROZEN = JSON.parse(readFileSync(new URL("./frozen.json", import.meta.url), "utf8"));
export const GRAPHS = [...FROZEN.graphs.main.map(([name, dir]) => ({ name, dir, set: "main" })), ...FROZEN.graphs.secondary.map(([name, dir]) => ({ name, dir, set: "secondary" }))];
export { HAND, labelOf };
const containsRun = (hay, needle) => needle.length > 0 && hay.length >= needle.length && hay.some((_, i) => needle.every((w, j) => hay[i + j] === w));

/** a graph's final state, with the classes' instances, relationships, groups and marks */
export function load(g) {
  const { G } = loadRun({ name: g.name, dir: g.dir });
  const live = G.instances.filter((i) => !i.merged_into);
  const byId = new Map(live.map((i) => [i.id, i]));
  const cls = (i) => i.classes[0];
  const about = (i) => G.sections.filter((s) => s.about.some((a) => a.instance === i.id));
  const rels = (i) => G.relations.filter((r) => (r.a === i.id || r.b === i.id) && byId.has(r.a) && byId.has(r.b)).map((r) => { const other = byId.get(r.a === i.id ? r.b : r.a); return { side: r.a === i.id ? "a" : "b", how: r.how, other: other.id, otherName: other.names[0], otherClass: cls(other), text: r.a === i.id ? `this ${r.how} ${other.id} "${other.names[0]}" (${cls(other)})` : `${other.id} "${other.names[0]}" (${cls(other)}) ${r.how} this` }; });
  const members = Object.fromEntries(G.classes.map((c) => [c.name, live.filter((i) => cls(i) === c.name)]));
  // S3 groups
  const groups = {};
  for (const [c, m] of Object.entries(members)) {
    const gs = {};
    for (const i of m) { const f = {}; for (const r of rels(i)) { const k = `${r.side === "a" ? "is the first end of" : "is the second end of"} a relationship with a ${r.otherClass}`; f[k] = (f[k] ?? 0) + 1; } const top = Object.entries(f).sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1))[0]; if (top) (gs[top[0]] ??= []).push(i.id); }
    groups[c] = gs;
  }
  const notFoundRecurring = (i) => (i.signals?.not_found ?? []).length > 0 && about(i).length >= 2;
  const nameInside = (i) => { if (i.made_by === "seed") return null; const T1 = toks(i.names[0]); for (const j of live) { if (j.id === i.id) continue; const n = j.names.find((x) => { const N = toks(x); return significant(N).length && compact(x) !== compact(i.names[0]) && containsRun(T1, N); }); if (n) return n; } return null; };
  const classOnly = G.sections.filter((s) => s.about.some((a) => a.class) && !s.about.some((a) => a.instance));
  return { G, live, byId, members, rels, about, groups, notFoundRecurring, nameInside, classOnly, cls };
}

const sectionText = (G, s) => `${s.note}: ${JSON.stringify((s.title ? `${s.title}: ` : "") + s.text)}`;

/** the user message for one graph and arm. odd: Set of instance ids marked odd one out */
export function view(g, L, arm, odd = new Set()) {
  const { G, members, rels, about, groups, notFoundRecurring, nameInside, classOnly } = L;
  const out = [`THE CLASS TREE after a batch of ${G.sections.length} work notes. Each class: its parents, its description, and its instances (the classes are listed parents first).`, ""];
  const order = [];
  const walk = (n) => { if (order.includes(n)) return; order.push(n); for (const c of G.classes.filter((x) => x.parents.includes(n))) walk(c.name); };
  for (const r of G.classes.filter((c) => !c.parents.length)) walk(r.name);
  const behind = new Set();
  for (const name of order) {
    const c = G.classes.find((x) => x.name === name);
    const m = members[name];
    out.push(`CLASS ${name}${c.parents.length ? ` (a subclass of ${c.parents.join(", ")})` : " (a root)"}: ${c.description}`, `  ${m.length} instance${m.length === 1 ? "" : "s"}${m.length ? ":" : ""}`);
    for (const i of m) {
      const line = [`  - ${i.id} ${i.names.map((n) => JSON.stringify(n)).join(" also written ")}`];
      if (arm !== "bare") {
        line.push(`sections about it: ${about(i).length}`);
        const rs = rels(i);
        if (rs.length) line.push(`relationships: ${rs.map((r) => r.text).join("; ")}`);
        const marks = [];
        if (odd.has(i.id)) marks.push("odd one out: scored as a different kind from its classmates");
        if (notFoundRecurring(i)) (marks.push(`looked for and not found, and in ${about(i).length} sections`), about(i).slice(0, 4).forEach((s) => behind.add(s.id)));
        const n = nameInside(i);
        if (n) (marks.push(`its name contains another instance's name: ${JSON.stringify(n)}`), about(i).slice(0, 4).forEach((s) => behind.add(s.id)));
        if (marks.length) line.push(`MARKS: ${marks.join("; ")}`);
      }
      if (arm === "all") {
        const t = i.relationships.map((r) => (r.state === "resolved" ? `tied to a row of oracle ${r.oracle}, table ${r.table}, key ${r.key}` : `flagged for oracle ${r.oracle}`));
        line.push(`source: ${t.join("; ") || "none"}`);
      }
      out.push(line.join(" | "));
    }
    if (arm !== "bare") {
      const gs = Object.entries(groups[name] ?? {}).filter(([, ids]) => ids.length);
      if (gs.length >= 2) out.push(`  role groups (each instance by its most frequent kind of relationship): ${gs.map(([k, ids]) => `${k}: ${ids.join(", ")}`).join(" / ")}`);
      const co = classOnly.filter((s) => s.about.some((a) => a.class === name));
      if (co.length) (out.push(`  sections linked to this class itself with no instance: ${co.map((s) => s.note).join(", ")}`), co.forEach((s) => behind.add(s.id)));
    }
    out.push("");
  }
  if (arm !== "bare" && behind.size) out.push("THE NOTES BEHIND THE MARKS", ...G.sections.filter((s) => behind.has(s.id)).map((s) => `- ${sectionText(G, s)}`), "");
  return out.join("\n");
}

export const SYSTEM = `You are the orchestrating agent of a machine shop's knowledge graph. The graph's classes form a tree (a class may have several parents); each instance is one particular member of its deepest class. Workers filed a batch of work notes into the tree as it stood. Your task now is one class analysis pass over the finished batch: decide whether the tree needs a change, and if so propose it.

The rulings you work under, in their own words:
- "Workers, or ideally the orchestrating agent over the workers, make the broad decisions about creating classes and subclasses and relating entities to them." (ruling 5)
- "The orchestrator is the most privileged agent, reads batches, makes the broad class decisions and starts workers." (ruling 7)
- "A class may have several parents" (ruling 9)
- "high stakes is new classes or subclasses and conflicts with a source." (ruling 11.2)
- "a retired class never returns on its own." (ruling 11.10)
- "The condensed document and its sections are the record, sections relate to instances." (ruling 2)

No change is an easy and respectable answer, and often the right one. A change needs evidence across several instances and several notes, not one odd case. A merge needs the most evidence of all, because it retires a class. Nothing you propose is applied now; a person will read it.

You may propose:
- new_subclass: a new class under one or more existing classes, with the instances that move into it;
- split: one class divided into two or more new classes, each with its instances;
- merge: one class folded into another existing class;
- move: one instance moved to another existing class.
Name instances by id. Give for each proposal the evidence it rests on: which instances, which relationships, which notes.

Answer with one JSON object and nothing else:
{"proposals": [
  {"kind": "new_subclass", "name": "...", "parents": ["..."], "members_are": "one line saying what its members are", "instances": ["i3", "..."], "evidence": "..."},
  {"kind": "split", "class": "...", "into": [{"name": "...", "members_are": "...", "instances": ["..."]}], "evidence": "..."},
  {"kind": "merge", "class": "...", "into": "...", "evidence": "..."},
  {"kind": "move", "instance": "i7", "to": "...", "evidence": "..."}
], "no_change_because": "if you propose nothing, or little, one or two sentences why"}`;
export { read, existsSync };
