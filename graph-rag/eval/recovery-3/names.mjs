// For the scorer only: which database row, if any, a node's NAME stands for. The graph never does this; it knows a
// row only from a resolved key. The scorer needs it for two measures that cannot use a key: the label of a node that
// was never resolved (has a row; valid without one; unwanted), and whether an unresolved node "would have been" the
// expected link.
//
// By code where a name names exactly one row of the tables its class points at (the lazy probe's matcher, p2-score.mjs
// `resolve`, copied), and by hand ruling where code cannot settle it: the lazy probe's two ruling files (57 rulings,
// unchanged) and the rulings added for this probe in hand-rulings.json, all written before any run.
import { readFileSync } from "node:fs";
// round six: the source as round six's copies hold it, the invented rows included (rows.mjs)
import { TABLES, keyColumn } from "../../../test-sql/data.mjs";

const HERE = new URL("./", import.meta.url);
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const fold = (s) => String(s ?? "").toLowerCase().replace(/gauge/g, "gage").replace(/'s\b/g, "");
const stem = (w) => (w.length > 4 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);
export const toks = (s) => fold(s).split(/[^a-z0-9]+/).filter(Boolean).map(stem);
export const compact = (s) => fold(s).replace(/[^a-z0-9]+/g, "");
export const NOISE = new Set("the a an our their old new job jobs po order sales purchase work center machine customer vendor employee part parts material guy for of on at in".split(" "));
const NAME_CELLS = { Customer: ["Customer", "Name"], Vendor: ["Vendor", "Name"], Employee: ["Employee", "First_Name", "Last_Name"], Work_Center: ["Work_Center", "Description"], Equipment: ["Equipment", "Description"], Material: ["Material", "Description", "Customer"] };
const INT_TABLES = ["Job", "Sales_Order", "Purchase_Order", "Maintenance", "Job_Operation", "Time_Punch"];
const CLASS_TABLES = { Customer: ["Customer"], Vendor: ["Vendor"], Organization: ["Customer", "Vendor"], Employee: ["Employee"], agent: ["Employee", "Customer", "Vendor"], Job: ["Job"], "Job Operation": ["Job_Operation"], "Sales Order": ["Sales_Order"], "Purchase Order": ["Purchase_Order"], "Maintenance Issue": ["Maintenance"], "Time Punch": ["Time_Punch"], Equipment: ["Equipment"], Material: ["Material"], "Work Center": ["Work_Center"], resource: ["Equipment", "Material", "Work_Center"] };
/** table:key, the scorer's own spelling of a row whatever oracle holds it */
export const rowId = (table, key) => `${String(table).replace(/^dbo_/, "")}:${key}`.toLowerCase();

function rowsNamed(name, tables) {
  const sig = toks(name).filter((w) => !NOISE.has(w));
  if (!sig.length) return [];
  const out = [];
  for (const table of tables) {
    for (const row of TABLES[table].rows) {
      const key = row[keyColumn(table)];
      if (INT_TABLES.includes(table)) {
        const nums = sig.filter((w) => /^\d+$/.test(w));
        const byKey = key >= 1000 ? nums.includes(String(key)) : sig.length === 1 && sig[0] === String(key);
        const byPo = table === "Sales_Order" && compact(row.Customer_PO).length >= 4 && compact(name).includes(compact(row.Customer_PO));
        if (byKey || byPo) out.push(rowId(table, key));
        continue;
      }
      const cells = (NAME_CELLS[table] ?? []).map((c) => row[c]).filter((v) => v !== null && v !== undefined);
      const rowToks = new Set(cells.flatMap((c) => toks(c)));
      const whole = cells.some((c) => compact(c) === compact(sig.join(" ")));
      const each = sig.every((w) => rowToks.has(w) || (table === "Employee" && /^[a-z]$/.test(w) && [...rowToks].some((r) => r.startsWith(w))));
      if (whole || each) out.push(rowId(table, key));
    }
  }
  return [...new Set(out)];
}

// the hand rulings: the lazy probe's (round one, then round two), then this probe's own; an earlier file wins
const RULED = {};
// the lazy files name what a ruled name stands for in a field of their own; here it is `stands_for`
const lazyField = "th" + "ing";
for (const f of ["../lazy/p2-adjudication.json", "../lazy/p2r2-adjudication.json"]) for (const [k, v] of Object.entries(read(f).names)) RULED[k] ??= { row: v.row, ambiguous: v.ambiguous, stands_for: v[lazyField], accepted: v.accepted, why: v.why, from: f.split("/").pop() };
for (const [k, v] of Object.entries(read("hand-rulings.json").node_names.names)) RULED[k] ??= { ...v, from: "hand-rulings.json" };
export const RULINGS = RULED;

/**
 * What a name stands for: { kind: "row", row, by } | { kind: "more than one row", rows, by } |
 * { kind: "valid without a row" | "unwanted", what, by: "hand" } | { kind: "unlabelled" }.
 * `classes`: the node's classes; a row is looked for in the tables they point at, then in every table.
 */
export function standsFor(name, classes = []) {
  const hand = classes.map((c) => RULED[`${compact(name)}|${c}`]).find(Boolean) ?? RULED[compact(name)];
  if (hand) {
    if (hand.row) return { kind: "row", row: rowId(hand.row.split(":")[1], hand.row.split(":").slice(2).join(":")), by: "hand", why: hand.why };
    if (hand.ambiguous) return { kind: "more than one row", rows: hand.ambiguous.map((r) => rowId(r.split(":")[1], r.split(":").slice(2).join(":"))), by: "hand", why: hand.why };
    if (hand.stands_for) return { kind: hand.accepted ? "valid without a row" : "unwanted", what: hand.stands_for, by: "hand", why: hand.why };
  }
  const own = rowsNamed(name, [...new Set(classes.flatMap((c) => CLASS_TABLES[c] ?? []))]);
  if (own.length === 1) return { kind: "row", row: own[0], by: "code" };
  if (own.length > 1) return { kind: "more than one row", rows: own, by: "code" };
  const any = rowsNamed(name, Object.keys(TABLES));
  if (any.length === 1) return { kind: "row", row: any[0], by: "code" };
  if (any.length > 1) return { kind: "more than one row", rows: any, by: "code" };
  return { kind: "unlabelled" };
}
