// For the scorer only: the class tree a run ended with, matched to the hand classes by the rule frozen in
// tree-rules.json, and printed. The graph never uses any of this.
import { readJson } from "./lib.mjs";
import { rowId } from "./names.mjs";

export const HAND = readJson("model/classes.json").classes;
const RULES = readJson("tree-rules.json").matching_a_grown_class_to_a_hand_class;
/** the hand class of each table's rows */
export const LEAF = { customer: "Customer", vendor: "Vendor", employee: "Employee", job: "Job", job_operation: "Job Operation", sales_order: "Sales Order", purchase_order: "Purchase Order", maintenance: "Maintenance Issue", time_punch: "Time Punch", equipment: "Equipment", material: "Material", work_center: "Work Center" };
const plain = (s) => String(s ?? "").toLowerCase().replace(/[\s_-]+/g, " ").trim().replace(/(?<=[a-z]{4})(?<!s)s$/, "").replace(/\s+/g, "");
const NAMES = new Map(HAND.flatMap((h) => [h.name, ...(RULES.other_names[h.name] ?? [])].map((n) => [plain(n), h.name])));

/**
 * `classes`: the run's final classes; `start`: the names the tree started with; `instances`: the run's instances;
 * `rowKeys`: the rows in the source at the end ("table:key", names.mjs rowId).
 * Returns Map(class name -> { hand, by: "the same class" | "name" | "rows" } | null).
 */
export function matchTree({ classes, instances, rowKeys }) {
  const out = new Map();
  for (const c of classes) {
    if (HAND.some((h) => h.name === c.name)) {
      out.set(c.name, { hand: c.name, by: "the same class" });
      continue;
    }
    const byName = NAMES.get(plain(c.name));
    if (byName) {
      out.set(c.name, { hand: byName, by: "name" });
      continue;
    }
    const tally = {};
    for (const i of instances) {
      if (i.merged_into || !i.classes.includes(c.name)) continue;
      for (const r of i.relationships) {
        if (r.state !== "resolved" || !rowKeys.has(rowId(r.table, r.key))) continue;
        const hand = LEAF[rowId(r.table, r.key).split(":")[0]];
        if (hand) tally[hand] = (tally[hand] ?? 0) + 1;
      }
    }
    const ranked = Object.entries(tally).sort((x, y) => y[1] - x[1]);
    out.set(c.name, ranked.length && (ranked.length === 1 || ranked[0][1] > ranked[1][1]) ? { hand: ranked[0][0], by: "rows", rows: tally } : null);
  }
  return out;
}

/** the tree's shape: depth of each class (a root is 1), by the longest way up */
export function depths(classes) {
  const by = new Map(classes.map((c) => [c.name, c]));
  const memo = new Map();
  const depth = (n, seen = new Set()) => {
    if (memo.has(n)) return memo.get(n);
    if (seen.has(n)) return 1;
    seen.add(n);
    const ps = (by.get(n)?.parents ?? []).filter((p) => by.has(p));
    const d = ps.length ? 1 + Math.max(...ps.map((p) => depth(p, seen))) : 1;
    memo.set(n, d);
    return d;
  };
  return new Map(classes.map((c) => [c.name, depth(c.name)]));
}

/** the final tree as indented lines, each class with how many instances have it as their deepest class */
export function printTree({ classes, start, instances, match }) {
  const live = instances.filter((i) => !i.merged_into);
  const count = (n) => live.filter((i) => i.classes.includes(n)).length;
  const kids = (n) => classes.filter((c) => c.parents.includes(n)).map((c) => c.name);
  const L = [];
  const walk = (n, depth, via) => {
    const c = classes.find((x) => x.name === n);
    const m = match.get(n);
    const grown = !start.includes(n);
    const tag = grown ? ` (admitted at ${c.admitted_from}${m ? (m.by === "the same class" ? "" : `; counterpart of ${m.hand}, by ${m.by}`) : "; no counterpart"}${c.parents.length > 1 ? `; also under ${c.parents.filter((p) => p !== via).join(", ")}` : ""})` : "";
    L.push(`${"    ".repeat(depth)}- ${n}: ${count(n)}${tag}`);
    for (const k of kids(n)) walk(k, depth + 1, n);
  };
  for (const r of classes.filter((c) => !c.parents.length)) walk(r.name, 0, null);
  return L;
}
