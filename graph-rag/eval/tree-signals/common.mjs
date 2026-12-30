// Tree signals, offline: what the recorded runs show. Shared by truth.mjs, signals.mjs and s7.mjs. Reads run files
// only; changes nothing in the run directories. The name labels are round four's scorer's (signals-r4/names.mjs,
// the 85 standard rows and the hand rulings); the class-name matching is round three's tree-rules.json (part E's).
import { readFileSync, existsSync } from "node:fs";
import { standsFor } from "../signals-r4/names.mjs";

const EVAL = new URL("../", import.meta.url);
export const read = (p) => JSON.parse(readFileSync(new URL(p, EVAL), "utf8"));
export const RUNS = [
  { name: "roots-one-1", dir: "signals-r4/runs/roots-one-1", kind: "coarse" },
  { name: "roots-one-2", dir: "signals-r4/runs/roots-one-2", kind: "coarse" },
  { name: "roots-r3-1", dir: "signals-r4/runs/roots-r3-1", kind: "coarse" },
  { name: "roots-r3-2", dir: "signals-r4/runs/roots-r3-2", kind: "coarse" },
  { name: "hand-one-1", dir: "signals-r4/runs/hand-one-1", kind: "fine" },
  { name: "hand-one-2", dir: "signals-r4/runs/hand-one-2", kind: "fine" },
  { name: "guard-on-1", dir: "signals-r5/runs/guard-on-1", kind: "fine" },
  { name: "guard-on-2", dir: "signals-r5/runs/guard-on-2", kind: "fine" },
  { name: "guard-off-1", dir: "signals-r5/runs/guard-off-1", kind: "fine" },
  { name: "guard-off-2", dir: "signals-r5/runs/guard-off-2", kind: "fine" },
  { name: "closing-1", dir: "signals-r7/runs/closing-1", kind: "fine" },
  { name: "closing-2", dir: "signals-r7/runs/closing-2", kind: "fine" },
  { name: "r3-hand-1", dir: "signals-r3/runs/hand-1", kind: "grown" },
  { name: "r3-hand-2", dir: "signals-r3/runs/hand-2", kind: "grown" },
  { name: "r3-roots-1", dir: "signals-r3/runs/roots-1", kind: "grown" },
  { name: "r3-roots-2", dir: "signals-r3/runs/roots-2", kind: "grown" },
];
export const LEAF = { customer: "Customer", vendor: "Vendor", employee: "Employee", job: "Job", job_operation: "Job Operation", sales_order: "Sales Order", purchase_order: "Purchase Order", maintenance: "Maintenance Issue", time_punch: "Time Punch", equipment: "Equipment", material: "Material", work_center: "Work Center" };
export const HAND = read("signals-r4/model/classes.json").classes.map((c) => c.name);
const RULES = read("signals-r3/tree-rules.json").matching_a_grown_class_to_a_hand_class;
const plain = (s) => String(s ?? "").toLowerCase().replace(/[\s_-]+/g, " ").trim().replace(/(?<=[a-z]{4})(?<!s)s$/, "").replace(/\s+/g, "");
const BYNAME = new Map(HAND.flatMap((h) => [h, ...(RULES.other_names[h] ?? [])].map((n) => [plain(n), h])));
/** part E's rule 1 (by name) only: the hand class a class is, by its name, or null */
export const handByName = (name) => (HAND.includes(name) ? name : BYNAME.get(plain(name)) ?? null);
export const KEYNAMES = read("signals-r4/keys/keys.json").names;

/** one run, loaded, with checkpoint times (the "done" event of notes 17, 34, 51, 68) */
export function loadRun(run) {
  const G = read(`${run.dir}/graph.json`);
  const R = read(`${run.dir}/results.json`);
  const ev = readFileSync(new URL(`${run.dir}/events.jsonl`, EVAL), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)).filter((e) => e.done);
  const done = new Map(ev.map((e) => [e.note, e.at]));
  const order = R.records.map((r) => r.note);
  const checkpoints = [17, 34, 51, 68].map((k) => ({ k, at: done.get(order[k - 1]) }));
  return { run, G, R, order, checkpoints };
}
const secNo = (id) => Number(String(id ?? "").slice(1)) || 0;
export { secNo };
/** the label of an instance by its names: { kind, row, hand } (row and hand only for kind "row") */
export function labelOf(inst) {
  const cls = inst.classes.map((c) => handByName(c) ?? c);
  for (const n of inst.names) {
    const s = standsFor(n, cls);
    if (s.kind !== "unlabelled") return { kind: s.kind, row: s.row ?? null, hand: s.kind === "row" ? LEAF[s.row.split(":")[0]] : null, what: s.what ?? null };
  }
  return { kind: "unlabelled", row: null, hand: null };
}
export const compactName = (s) => String(s ?? "").toLowerCase().replace(/gauge/g, "gage").replace(/'s\b/g, "").replace(/[^a-z0-9]+/g, "");
/** "legit" or "unwanted" by the key's graph-only names, or null */
export const keyName = (inst) => { for (const n of inst.names) { const c = compactName(n); if (KEYNAMES.legit[c]) return "legit"; if (KEYNAMES.unwanted[c]) return "unwanted"; } return null; };
export { existsSync };
