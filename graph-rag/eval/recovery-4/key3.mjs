// Discovery test 3: the cohesion key, frozen before any measured run. No model.
//
// A NODE'S TRUE KIND is its line in the FULL outline (prompts.mjs FULL_LINES; KINDS), found in this order:
//   1. the table of the row it is resolved to (a relationship in state "resolved");
//   2. the frozen recurring names of tree-pass (the compact form of one of its names contains the item): events named
//      after a member are Problems (exatronburrproblem, tomasinjury, tomasbackstrain, diepliftinglimit); the listed
//      decisions are Decisions (brightlinepricehold, exatronpriceincrease, kaylastempassignment);
//   3. its name labels (names.mjs standsFor, each name alone, no class): one row, or several rows of one table;
//   otherwise unlabelled, and left out.
// Tables to kinds: Employee people; Customer, Vendor companies; Work_Center stations; Equipment equipment; Material
// material; Job jobs; Sales_Order customer_orders; Purchase_Order purchases; Maintenance maintenance; Job_Operation,
// Time_Punch work_done.
//
// A CLASS'S KINDS: the kinds of its own source tables, and a kind by its name for a class that is not one of the six
// given ("problem", "incident" or "injur" in the name: problems; "decision": decisions); when neither gives a kind, the
// kinds its outline line covers (a full or half line covers its own kind; a bare line covers several); else none.
// A class ACCEPTS a node of kind K when K is among its kinds and the class has no tables of its own, or the node has no
// table, or the node's table is one of the class's tables.
//
// THE NODE'S POSITION, on its class D (its deepest class):
//   right     D accepts it and K is D's only kind (the class for its kind, or a subclass of it);
//   ancestor  otherwise, when D accepts it (a class gathering several kinds), or D is a proper ancestor of a class that
//             accepts it, or D is a home of K: agent (people, companies), resource (stations, equipment, material),
//             commitment (jobs, customer orders, purchases, maintenance), event (work done, problems, decisions), and
//             also action for work done and decision for decisions;
//   wrong     everything else (a wrong branch).
// For a kind the tree has no class for (no class whose only kind it is), ancestor is the best possible.
import { TABLES } from "../../../test-sql/data.mjs";
import { compact, standsFor } from "./names.mjs";
import { FULL_LINES, KINDS, LINES_OF } from "./prompts.mjs";

export const GIVEN = ["agent", "commitment", "event", "resource", "decision", "action"];
export const TABLE_KIND = { employee: "people", customer: "companies", vendor: "companies", work_center: "stations", equipment: "equipment", material: "material", job: "jobs", sales_order: "customer_orders", purchase_order: "purchases", maintenance: "maintenance", job_operation: "work_done", time_punch: "work_done" };
export const HOME = { people: ["agent"], companies: ["agent"], stations: ["resource"], equipment: ["resource"], material: ["resource"], jobs: ["commitment"], customer_orders: ["commitment"], purchases: ["commitment"], maintenance: ["commitment"], work_done: ["event", "action"], problems: ["event"], decisions: ["event", "decision"] };
export const NOTE_ONLY = { problems: ["exatronburrproblem", "tomasinjury", "tomasbackstrain", "diepliftinglimit"], decisions: ["brightlinepricehold", "exatronpriceincrease", "kaylastempassignment"] };
export { KINDS, FULL_LINES };
const tbl = (t) => String(t ?? "").replace(/^dbo_/, "").toLowerCase();
void TABLES;

/** { kind, table, by } or { kind: null } */
export function kindOf(inst) {
  const res = (inst.relationships ?? []).find((r) => r.state === "resolved" && TABLE_KIND[tbl(r.table)]);
  if (res) return { kind: TABLE_KIND[tbl(res.table)], table: tbl(res.table), by: "resolved row" };
  for (const [k, items] of Object.entries(NOTE_ONLY)) if (inst.names.some((n) => items.some((it) => compact(n).includes(it)))) return { kind: k, table: null, by: "recurring names" };
  for (const n of inst.names) {
    const s = standsFor(n, []);
    if (s.kind === "row") { const t = s.row.split(":")[0]; if (TABLE_KIND[t]) return { kind: TABLE_KIND[t], table: t, by: "name label" }; }
    if (s.kind === "more than one row") { const ts = [...new Set(s.rows.map((r) => r.split(":")[0]))]; if (ts.length === 1 && TABLE_KIND[ts[0]]) return { kind: TABLE_KIND[ts[0]], table: ts[0], by: "name label (several rows of one table)" }; }
  }
  return { kind: null, table: null, by: null };
}

/** the tree as the key reads it. tree: { classes: [{ name, parents, sources:[{table}], line, given }] }, outline name */
export function keyTree(tree, outline) {
  const lines = LINES_OF[outline];
  const cls = new Map(tree.classes.map((c) => [c.name, c]));
  const own = new Map(tree.classes.map((c) => [c.name, [...new Set((c.sources ?? []).map((s) => tbl(s.table)))]]));
  const kinds = new Map();
  for (const c of tree.classes) {
    const k = new Set(own.get(c.name).map((t) => TABLE_KIND[t]).filter(Boolean));
    if (!GIVEN.includes(c.name)) { if (/problem|incident|injur/i.test(c.name)) k.add("problems"); if (/decision/i.test(c.name)) k.add("decisions"); }
    if (!k.size && c.line) for (const x of lines.find((l) => l.id === c.line)?.covers ?? []) k.add(x);
    kinds.set(c.name, [...k]);
  }
  const parents = (n) => cls.get(n)?.parents ?? [];
  const ancestors = (n, seen = new Set()) => { for (const p of parents(n)) if (!seen.has(p)) (seen.add(p), ancestors(p, seen)); return seen; };
  const accepts = (c, k, t) => (kinds.get(c) ?? []).includes(k) && (!t || !own.get(c)?.length || own.get(c).includes(t));
  const isFor = (c, k) => { const ks = kinds.get(c) ?? []; return ks.length === 1 && ks[0] === k; };
  const position = (c, k, t) => {
    if (!cls.has(c)) return "wrong";
    if (accepts(c, k, t) && isFor(c, k)) return "right";
    if (accepts(c, k, t)) return "ancestor";
    if (HOME[k].includes(c)) return "ancestor";
    if (tree.classes.some((x) => accepts(x.name, k, t) && ancestors(x.name).has(c))) return "ancestor";
    return "wrong";
  };
  const hasKind = (k) => tree.classes.some((c) => isFor(c.name, k));
  /** a right parent for a new class of kind k: a home of k, or a class that has k among its kinds */
  const rightParent = (p, k) => HOME[k].includes(p) || (kinds.get(p) ?? []).includes(k);
  return { kinds, own, accepts, isFor, position, hasKind, ancestors, rightParent, cls };
}
