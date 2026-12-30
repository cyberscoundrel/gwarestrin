// Part E: a class review over a whole graph at one point in time, on the trees round three's runs already grew.
// Offline: no database, no container, no worker. What is shared by the part's scripts.
//
// The idea under test is the coordinator's, not the user's: the signals show where the tree is wrong. A class whose
// instances were found in two different tables holds two kinds; classes with one instance, or sibling classes whose
// instances were found in the same table, are one kind cut too fine.
//
// A review reads the tree (for each class: name, parents, description, its instances by name, how many notes are about
// each, and, in the arm that shows them, each instance's signals in brief) and answers with a list of operations.
// Code checks each operation and applies it to a COPY of the graph's classes; the run's graph is never changed.
//   split   a class into named subclasses with descriptions, assigning its instances (one may stay at the parent)
//   merge   classes into one of them, into their parent, or under a new common parent
//   move    instances to another class
// Three arms:
//   signals   GLM 5.3 Flash, shown the signals
//   plain     GLM 5.3 Flash, the same tree and instances with the signals left out
//   rule      no model: the fixed rule in ruleOperations(), numbers in e-rules.json
import { readJson } from "./lib.mjs";

export const RULED = ["agent", "commitment", "event", "resource", "decision", "action"];
const RULES = readJson("e-rules.json");
const fold = (s) => String(s ?? "").toLowerCase().replace(/[\s_-]+/g, " ").trim();
const tableName = (t) => String(t).replace(/^dbo_/, "").replace(/_/g, " ");

// ---------------------------------------------------------------- the state a review works on
/**
 * From a run's graph.json: { classes: [{ name, parents, description }], instances: [{ id, names, cls, notes,
 * found: [{ oracle, table }], not_found: [oracle] }] }. Only live instances. `upTo`: { sections, time } rebuilds the
 * graph as it stood after that many notes (see half()).
 */
export function stateOf(G, upTo = null) {
  const sIdx = new Map(G.sections.map((s, i) => [s.id, i]));
  const inTime = (t) => !upTo || Date.parse(t) < upTo.time;
  const classes = G.classes.filter((c) => !upTo || !c.admitted_in || sIdx.get(c.admitted_in) < upTo.sections).map((c) => ({ name: c.name, parents: [...c.parents], description: c.description }));
  const instances = [];
  for (const i of G.instances) {
    if (upTo ? sIdx.get(i.made_in) >= upTo.sections : Boolean(i.merged_into)) continue;
    // the class as it stood then: later moves are undone
    let cls = [...i.classes];
    if (upTo) for (const h of [...i.class_history].reverse()) if (sIdx.get(h.section) >= upTo.sections) cls = [...h.from];
    if (cls.length !== 1) throw new Error(`${i.id} has ${cls.length} classes; a review needs exactly one`);
    instances.push({
      id: i.id, names: i.names, cls: cls[0],
      notes: G.sections.filter((s, n) => (!upTo || n < upTo.sections) && s.about.some((a) => a.instance === i.id)).length,
      found: i.relationships.filter((r) => r.state === "resolved" && inTime(r.resolved_at)).map((r) => ({ oracle: r.oracle, table: r.table, key: r.key })),
      not_found: i.signals.not_found.filter((x) => inTime(x.at)).map((x) => x.oracle),
    });
  }
  return { classes, instances };
}
/** the cut for the half-way graph: after `n` notes; the time is when the first node of a later note was made */
export function half(G, n = 34) {
  const sIdx = new Map(G.sections.map((s, i) => [s.id, i]));
  const later = G.instances.filter((i) => sIdx.get(i.made_in) >= n).map((i) => Date.parse(i.made_at));
  return { sections: n, time: Math.min(...later) };
}
export const copy = (state) => ({ classes: state.classes.map((c) => ({ ...c, parents: [...c.parents] })), instances: state.instances.map((i) => ({ ...i })) });

// ---------------------------------------------------------------- what a GLM reviewer is shown and asked
const COMMON = `You stand in for the orchestrating agent over the write workers of a machine shop's knowledge graph. The workers have filed a batch of work notes. While filing they made instance nodes and asked, one note at a time, for new classes. You now review the whole class tree once, with every class and every instance in front of you, and correct it.

The class tree. Classes form a tree of kinds. A subclass is a narrower kind of its parent, so every member of the subclass is also a member of the parent. An instance is one particular member of its deepest class. A good tree has a class for each kind of member the shop will meet again (a kind of company, of person, of machine, of order, of happening), named in the shop's plain words, and no class that is only one member, one note or one property. A class that holds members of plainly different kinds is too coarse. Several classes that are one kind cut into slivers are too fine. A part of something is not a kind of it: a spindle is not a kind of machine.

Six classes are fixed and stay as they are: agent, commitment, event and resource are the roots, and decision and action sit under event. You may split them, move instances into or out of them and put classes under them, but not merge them away.`;
const SIGNALS = `

Beside each instance is what the shop's data sources have shown about it: the table its row was found in when someone read it, or that it was looked for in a data source and not found, or nothing. A table holds rows of one kind. So instances found in the same table are of one kind, and a class whose instances were found in different tables may hold more than one kind. An instance with no row may still be a real member of a kind.`;
const ANSWER = `

Answer with the operations that correct the tree, in the order they should be applied. Leave alone what is already right: an empty list is a good answer for a sound tree. The operations:
- {"op": "split", "class": "a class", "into": [{"name": "a new class", "description": "one line saying what its members are", "instances": ["ids of instances of the class that go into it"]}]}. Instances you do not list stay where they are.
- {"op": "merge", "classes": ["two or more classes"], "into": "one of those classes, or the parent they share"}. Their instances and subclasses go to that class and the others are removed.
- {"op": "merge", "classes": ["two or more classes with the same parent"], "under_new": {"name": "a new class", "description": "one line"}}. The new class goes between them and their parent; nothing is removed.
- {"op": "move", "instances": ["ids"], "to": "an existing class"}.
Every instance must end in exactly one class. Use the ids and the class names exactly as shown.

Answer with one JSON object and nothing else: {"operations": [ ... ], "why": "two or three short sentences"}`;
export const REVIEW_SYSTEM = { signals: COMMON + SIGNALS + ANSWER, plain: COMMON + ANSWER };

/** the tree as text. `signals`: whether each instance's signals are shown */
export function renderTree(state, signals) {
  const L = [];
  const kids = (n) => state.classes.filter((c) => c.parents.includes(n));
  const sig = (i) => {
    if (!signals) return "";
    const xs = [...i.found.map((f) => `found in ${f.oracle}, table ${f.table}`), ...[...new Set(i.not_found)].map((o) => `looked for in ${o} and not found`)];
    return `; ${xs.join("; ") || "nothing read or found"}`;
  };
  const walk = (c, depth, via) => {
    const pad = "  ".repeat(depth);
    const here = state.instances.filter((i) => i.cls === c.name);
    L.push(`${pad}CLASS ${c.name}${via ? ` (under ${c.parents.join(", ")})` : " (a root)"}${RULED.includes(c.name) ? " [fixed]" : ""}: ${c.description}`);
    if (!here.length) L.push(`${pad}  instances: none`);
    for (const i of here) L.push(`${pad}  - ${i.id} ${i.names.map((n) => JSON.stringify(n)).join(" also written ")}: ${i.notes} note${i.notes === 1 ? "" : "s"}${sig(i)}`);
    for (const k of kids(c.name)) walk(k, depth + 1, c.name);
  };
  for (const r of state.classes.filter((c) => !c.parents.length)) walk(r, 0, null);
  return L.join("\n");
}
export function reviewPrompt(state, arm) {
  const check = (v) => (!Array.isArray(v.operations) ? ['"operations" must be a list (it may be empty)'] : v.operations.some((o) => !["split", "merge", "move"].includes(o?.op)) ? ['every operation needs "op": "split", "merge" or "move"'] : []);
  return { system: REVIEW_SYSTEM[arm], user: `THE CLASS TREE, WITH EVERY INSTANCE\n\n${renderTree(state, arm === "signals")}`, check, meta: { step: `review-${arm}` } };
}

// ---------------------------------------------------------------- checking and applying operations
const classNamed = (state, name) => state.classes.find((c) => fold(c.name) === fold(name)) ?? null;
function ancestors(state, name) {
  const out = [];
  const walk = (n) => (classNamed(state, n)?.parents ?? []).forEach((p) => (out.includes(p) ? null : (out.push(p), walk(p))));
  walk(name);
  return out;
}
/** what code requires of a state: every violation found */
export function violations(state, before) {
  const bad = [];
  const names = state.classes.map((c) => fold(c.name));
  if (new Set(names).size !== names.length) bad.push("two classes share a name");
  for (const c of state.classes) {
    if (!String(c.description ?? "").trim()) bad.push(`class ${c.name} has no description`);
    for (const p of c.parents) if (!classNamed(state, p)) bad.push(`class ${c.name}: its parent ${p} is no class`);
    if (ancestors(state, c.name).some((a) => fold(a) === fold(c.name))) bad.push(`class ${c.name}: a cycle`);
    // the roots stay the roots: no class may become a new one
    if (!c.parents.length && !before.classes.some((b) => b.name === c.name && !b.parents.length)) bad.push(`class ${c.name} would be a new root`);
  }
  for (const r of RULED) if (before.classes.some((c) => c.name === r) && !state.classes.some((c) => c.name === r)) bad.push(`the fixed class ${r} is gone`);
  if (state.instances.length !== before.instances.length) bad.push("an instance was lost");
  for (const i of state.instances) if (!classNamed(state, i.cls)) bad.push(`${i.id} is in no class`);
  return bad;
}
/**
 * One operation applied to a copy. Returns { ok: true, state, moved } or { ok: false, why }. An operation that would
 * leave the state breaking a rule is refused whole.
 */
export function applyOperation(state, op, before = state) {
  const s = copy(state);
  const no = (why) => ({ ok: false, why });
  const inst = (id) => s.instances.find((i) => i.id === String(id ?? "").trim()) ?? null;
  const newClass = (name, description, parents) => {
    const nm = String(name ?? "").trim();
    if (!nm || nm.length > 60) return "a new class needs a name of at most 60 characters";
    if (classNamed(s, nm)) return `a class named ${nm} already exists`;
    if (!String(description ?? "").trim()) return `the new class ${nm} has no description`;
    s.classes.push({ name: nm, parents, description: String(description).trim().slice(0, 300), by_review: true });
    return null;
  };
  let moved = 0;
  if (op?.op === "split") {
    const c = classNamed(s, op.class);
    if (!c) return no(`no class ${JSON.stringify(op.class)}`);
    const into = Array.isArray(op.into) ? op.into : [];
    if (!into.length) return no('a split needs "into": one or more new subclasses');
    const taken = new Set();
    for (const part of into) {
      const err = newClass(part?.name, part?.description, [c.name]);
      if (err) return no(err);
      for (const id of Array.isArray(part.instances) ? part.instances : []) {
        const i = inst(id);
        if (!i) return no(`no instance ${JSON.stringify(id)}`);
        if (i.cls !== c.name && !taken.has(i.id)) return no(`${i.id} is not an instance of ${c.name}`);
        if (taken.has(i.id)) return no(`${i.id} is put into two subclasses`);
        taken.add(i.id);
        i.cls = String(part.name).trim();
        moved++;
      }
    }
  } else if (op?.op === "merge") {
    const cs = [...new Set((Array.isArray(op.classes) ? op.classes : []).map((n) => classNamed(s, n)?.name ?? null))];
    if (cs.includes(null)) return no(`a class to merge does not exist: ${JSON.stringify(op.classes)}`);
    if (op.under_new) {
      if (cs.length < 1) return no("name the classes to put under the new class");
      const shared = classNamed(s, cs[0]).parents.filter((p) => cs.every((n) => classNamed(s, n).parents.includes(p)));
      if (!shared.length) return no("the classes do not share a parent");
      const err = newClass(op.under_new.name, op.under_new.description, shared);
      if (err) return no(err);
      const nm = String(op.under_new.name).trim();
      for (const n of cs) { const c = classNamed(s, n); c.parents = [...c.parents.filter((p) => !shared.includes(p)), nm]; }
    } else {
      const target = classNamed(s, op.into);
      if (!target) return no(`no class ${JSON.stringify(op.into)} to merge into`);
      const gone = cs.filter((n) => n !== target.name);
      if (!gone.length) return no("a merge needs at least one class other than the one merged into");
      if (!cs.includes(target.name) && !gone.every((n) => classNamed(s, n).parents.includes(target.name))) return no(`${target.name} is neither one of the classes nor the parent they share`);
      const fixed = gone.filter((n) => RULED.includes(n));
      if (fixed.length) return no(`${fixed.join(", ")} is fixed and cannot be merged away`);
      for (const n of gone) {
        for (const i of s.instances) if (i.cls === n) (i.cls = target.name, moved++);
        // a class merged into its own subclass: the subclass takes its place under its parents
        if (target.parents.includes(n)) target.parents = [...new Set([...target.parents.filter((p) => p !== n), ...classNamed(s, n).parents.filter((p) => p !== target.name)])];
        for (const k of s.classes) if (k !== target && k.parents.includes(n)) k.parents = [...new Set(k.parents.map((p) => (p === n ? target.name : p)))];
      }
      s.classes = s.classes.filter((c) => !gone.includes(c.name));
    }
  } else if (op?.op === "move") {
    const target = classNamed(s, op.to);
    if (!target) return no(`no class ${JSON.stringify(op.to)}`);
    const ids = Array.isArray(op.instances) ? op.instances : [];
    if (!ids.length) return no("a move needs instances");
    for (const id of ids) {
      const i = inst(id);
      if (!i) return no(`no instance ${JSON.stringify(id)}`);
      if (i.cls !== target.name) (i.cls = target.name, moved++);
    }
  } else return no(`an operation is "split", "merge" or "move", not ${JSON.stringify(op?.op)}`);
  const bad = violations(s, before);
  if (bad.length) return no(bad[0]);
  return { ok: true, state: s, moved };
}
/** a list of operations applied in order; each refused one is counted and the rest go on */
export function applyAll(state, operations) {
  let s = copy(state);
  const log = [];
  for (const op of operations) {
    const r = applyOperation(s, op, state);
    const kind = op?.op === "merge" ? (op.under_new ? "merge under a new parent" : classNamed(s, op.into) && (Array.isArray(op.classes) ? op.classes : []).some((n) => fold(n) === fold(op.into)) ? "merge into one of them" : "merge into the parent") : String(op?.op);
    log.push({ kind, op, applied: r.ok, why: r.ok ? null : r.why, moved: r.ok ? r.moved : 0 });
    if (r.ok) s = r.state;
  }
  return { state: s, log };
}

// ---------------------------------------------------------------- the no-model rule (numbers in e-rules.json)
/**
 * The operations the fixed rule makes, in its fixed order: merge sibling classes whose found instances share one
 * table; merge a class with one instance or none into its parent; split a class whose instances were found in two or
 * more tables with at least `split.min_instances_in_each_table` in each; then the sibling merge once more. A new
 * class takes its table's name as a placeholder.
 */
export function ruleOperations(state) {
  const N = RULES.no_model_rule.numbers;
  let s = copy(state);
  const ops = [];
  const run = (op) => { const r = applyOperation(s, op, state); ops.push(op); if (r.ok) s = r.state; };
  const here = (n) => s.instances.filter((i) => i.cls === n);
  const oneTable = (n) => { const ts = new Set(here(n).flatMap((i) => i.found.map((f) => f.table))); return ts.size === 1 ? [...ts][0] : null; };
  const siblings = () => {
    for (const p of [...s.classes]) {
      const groups = new Map();
      for (const c of s.classes.filter((k) => k.parents.includes(p.name) && !RULED.includes(k.name))) { const t = oneTable(c.name); if (t) (groups.get(t) ?? groups.set(t, []).get(t)).push(c.name); }
      for (const names of groups.values()) if (names.length >= 2) run({ op: "merge", classes: names, into: [...names].sort((x, y) => here(y).length - here(x).length)[0] });
    }
  };
  siblings();
  for (const c of [...s.classes]) {
    const cur = classNamed(s, c.name);
    if (cur && !RULED.includes(cur.name) && cur.parents.length && here(cur.name).length <= N.fold_a_class_with_at_most_this_many_instances) run({ op: "merge", classes: [cur.name], into: cur.parents[0] });
  }
  for (const c of [...s.classes]) {
    const tally = new Map();
    for (const i of here(c.name)) for (const t of new Set(i.found.map((f) => f.table))) (tally.get(t) ?? tally.set(t, []).get(t)).push(i.id);
    const big = [...tally.entries()].filter(([, ids]) => ids.length >= N.split_needs_this_many_instances_in_each_table);
    if (big.length < N.split_needs_this_many_tables) continue;
    const seen = new Set();
    run({ op: "split", class: c.name, into: big.map(([t, ids]) => ({ name: classNamed(s, tableName(t)) ? `${tableName(t)} (under ${c.name})` : tableName(t), description: `Rows of the table ${t}.`, instances: ids.filter((id) => (seen.has(id) ? false : (seen.add(id), true))) })) });
  }
  siblings();
  return ops;
}
