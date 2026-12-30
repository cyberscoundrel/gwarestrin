// Round six: what the graph is seeded with before note one. A TEST DEVICE, not the design: the design keeps rows in
// the source and never seeds the graph from it. One node per row of the source as round six's copies hold it (the 85
// standard rows and the invented ones, rows.mjs), an instance of the hand-tree class made for its table, resolved to its
// row, made_by "seed". No sections and no relationships between instances. The rows are seeded in a fixed shuffled
// order, so the oldest node of a class (the examples' last tie-break) is not always a standard row.
//
// Names, as separate names of the node, per table:
//   Customer, Vendor        the key; Name
//   Employee                the key; First_Name Last_Name
//   Work_Center, Equipment  the key; Description
//   Material                the key; Description
//   Sales_Order             the key (the number); "customer PO P from C" (Customer_PO, Customer)
//   Job                     the key (the number); "job J for C, part P" (Customer, Part_Number): a job has no name
//                           column, and with the number alone no note's "the Toro shaft job" could be found by name
//   Job_Operation           "operation " + key; "job J step S at W"
//   Time_Punch              "punch " + key; "E punch on DATE"
//   Purchase_Order          "PO " + key; Description
//   Maintenance             "maintenance " + key; Description
import { TABLES, keyColumn } from "./rows.mjs";

export const LEAF = { Customer: "Customer", Vendor: "Vendor", Employee: "Employee", Job: "Job", Job_Operation: "Job Operation", Sales_Order: "Sales Order", Purchase_Order: "Purchase Order", Maintenance: "Maintenance Issue", Time_Punch: "Time Punch", Equipment: "Equipment", Material: "Material", Work_Center: "Work Center" };
const NAMES = {
  Customer: (r) => [r.Customer, r.Name],
  Vendor: (r) => [r.Vendor, r.Name],
  Employee: (r) => [r.Employee, `${r.First_Name} ${r.Last_Name}`],
  Work_Center: (r) => [r.Work_Center, r.Description],
  Equipment: (r) => [r.Equipment, r.Description],
  Material: (r) => [r.Material, r.Description],
  Sales_Order: (r) => [String(r.Sales_Order), `customer PO ${r.Customer_PO} from ${r.Customer}`],
  Job: (r) => [String(r.Job), `job ${r.Job} for ${r.Customer}, part ${r.Part_Number}`],
  Job_Operation: (r) => [`operation ${r.Job_Operation}`, `job ${r.Job} step ${r.Sequence} at ${r.Work_Center}`],
  Time_Punch: (r) => [`punch ${r.Time_Punch}`, `${r.Employee} punch on ${String(r.Punch_In).slice(0, 10)}`],
  Purchase_Order: (r) => [`PO ${r.Purchase_Order}`, r.Description],
  Maintenance: (r) => [`maintenance ${r.Maintenance}`, r.Description],
};
/** every row as a seed: { table, key, oracle, cls, names }, in a fixed shuffled order. `owner`: model/oracles.json tables */
export function seedList(owner) {
  const all = Object.entries(TABLES).flatMap(([t, v]) => v.rows.map((r) => ({ table: `dbo_${t}`, key: r[keyColumn(t)], oracle: owner[`dbo_${t}`], cls: LEAF[t], names: NAMES[t](r) })));
  let s = 0x0b5e6;
  const rnd = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  return all;
}
