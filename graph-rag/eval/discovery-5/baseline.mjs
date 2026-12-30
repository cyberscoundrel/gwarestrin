#!/usr/bin/env node
// Discovery-5: the two code baselines on the D1 set, no model (the coordinator's idea, this grouping mine, written down
// once before scoring). GROUPS puts every class of the five D1 trees (../discovery-4/out/D1-n/tree.json) in a group by
// hand; the first member listed is the representative whose class (sources, line, populate, description) is kept.
//   (a) majority: the groups in three or more of the five passes;
//   (b) majority plus every group whose classes have no source and rest on a verified clue in any pass.
// A kept class's parents are its representative's parents mapped to their groups' kept names; a parent whose group is
// not kept is replaced by that parent's own parents, up to a given class. Writes out/baseline-a.json, out/baseline-b.json
// (tree format, with "passes"). A group whose representative is one of the six given classes (decision) stays the given class.   node baseline.mjs
import { readFileSync, writeFileSync } from "node:fs";

const HERE = new URL("./", import.meta.url);
const tree = (n) => JSON.parse(readFileSync(new URL(`../discovery-4/out/D1-${n}/tree.json`, HERE), "utf8"));
const survey = (n) => JSON.parse(readFileSync(new URL(`../discovery-4/out/S-${n}/survey.json`, HERE), "utf8"));
export const GROUPS = {
  people: [[3, "person"], [1, "employee"], [2, "Person"], [4, "person"], [5, "person"]],
  employee: [[4, "employee"], [2, "Employee"], [5, "employee"]],
  "temporary worker": [[2, "Temporary worker"], [5, "temporary worker"]],
  company: [[3, "company"], [1, "company"], [2, "Company"], [4, "company"], [5, "company"]],
  customer: [[3, "customer"], [1, "customer"], [2, "Customer"], [4, "customer"], [5, "customer"]],
  vendor: [[3, "vendor"], [1, "vendor"], [2, "Vendor"], [4, "vendor"], [5, "vendor"]],
  department: [[4, "department"], [3, "department"], [5, "department"]],
  station: [[4, "work center"], [1, "station"], [2, "Machine"], [3, "machine"], [5, "work center"]],
  "machine (under station)": [[1, "machine"]],
  equipment: [[3, "equipment"], [1, "equipment"], [2, "Equipment"], [4, "equipment"], [5, "equipment"]],
  material: [[1, "material"], [2, "Material"], [3, "raw material"], [4, "material"], [5, "material"]],
  part: [[1, "part"], [2, "Part"], [3, "part"], [4, "part"], [5, "part"]],
  supply: [[1, "supply"]],
  "storage place": [[5, "storage place"]],
  work: [[4, "work"], [5, "work"]],
  job: [[3, "production job"], [1, "production job"], [2, "Production job"], [4, "job"], [5, "job"]],
  "certified job": [[5, "certified job"]],
  "job step": [[3, "job step"], [1, "job step"], [2, "Job step"], [4, "operation"], [5, "operation"]],
  order: [[4, "order"], [1, "order"], [2, "Order"], [5, "order"]],
  "sales order": [[4, "sales order"], [1, "sales order"], [2, "Sales order"], [3, "sales order"], [5, "sales order"]],
  "purchase order": [[4, "purchase order"], [1, "purchase order"], [2, "Purchase order"], [3, "purchase order"], [5, "purchase order"]],
  "customer purchase order": [[3, "customer purchase order"], [1, "customer purchase order"], [5, "customer purchase order"]],
  "work done": [[4, "work session"], [1, "work done"], [2, "Work done"], [3, "clock punch"], [5, "clock punch"]],
  maintenance: [[3, "maintenance ticket"], [1, "problem"], [2, "Maintenance ticket"], [4, "maintenance ticket"], [5, "maintenance"]],
  "problem (no table)": [[5, "problem"]],
  decision: [[1, "decision"], [2, "decision"], [3, "decision"], [4, "decision"], [5, "decision"]],
};
const isMain = Boolean(process.argv[1]?.endsWith("/baseline.mjs"));
if (isMain) {
  const T = Object.fromEntries([1, 2, 3, 4, 5].map((n) => [n, tree(n)]));
  const S = Object.fromEntries([1, 2, 3, 4, 5].map((n) => [n, survey(n)]));
  const find = (n, name) => { const c = T[n].classes.find((x) => x.name === name); if (!c) throw new Error(`D1-${n} has no class ${name}`); return c; };
  // every non-given class of every D1 tree must be in exactly one group
  for (const n of [1, 2, 3, 4, 5]) for (const c of T[n].classes.filter((x) => !x.given)) { const g = Object.entries(GROUPS).filter(([, ms]) => ms.some(([p, nm]) => p === n && nm === c.name)); if (g.length !== 1) throw new Error(`D1-${n} ${c.name}: in ${g.length} groups`); }
  const groupOf = (n, name) => Object.entries(GROUPS).find(([, ms]) => ms.some(([p, nm]) => p === n && nm === name))?.[0] ?? null;
  const passes = (g) => [...new Set(GROUPS[g].map(([p]) => p))].sort();
  const noSourceVerified = (g) => GROUPS[g].every(([p, nm]) => !(find(p, nm).sources ?? []).length) && GROUPS[g].some(([p, nm]) => (find(p, nm).clues ?? []).some((id) => S[p].clues.find((c) => c.id === id)?.check.status === "verified"));
  const build = (keep) => {
    const kept = new Set(keep);
    const nameOf = (g) => find(...GROUPS[g][0]).name;
    const given = T[1].classes.filter((c) => c.given).map((c) => ({ ...c, sources: [], oracles: [], line: c.line, passes: null }));
    const mapParents = (n, parents) => { const out = []; for (const p of parents) { const pc = T[n].classes.find((x) => x.name === p); if (!pc || pc.given) { out.push(p); continue; } const g = groupOf(n, p); if (g && kept.has(g)) out.push(nameOf(g)); else out.push(...mapParents(n, pc.parents)); } return [...new Set(out)]; };
    const classes = [...given, ...keep.filter((g) => !find(...GROUPS[g][0]).given).map((g) => { const [n, nm] = GROUPS[g][0]; const c = find(n, nm); return { ...c, parents: mapParents(n, c.parents), passes: passes(g), clues: (c.clues ?? []).map((k) => `S${n}.${k}`), group: g }; })];
    return { classes, proposals: [], problems: [], mismatches: [], lines_without_class: [], usable: true, baseline: true };
  };
  const a = Object.keys(GROUPS).filter((g) => passes(g).length >= 3);
  const b = [...a, ...Object.keys(GROUPS).filter((g) => !a.includes(g) && noSourceVerified(g))];
  writeFileSync(new URL("out/baseline-a.json", HERE), JSON.stringify(build(a), null, 1));
  writeFileSync(new URL("out/baseline-b.json", HERE), JSON.stringify(build(b), null, 1));
  console.log(`(a) ${a.length} groups: ${a.join(", ")}\n(b) adds: ${b.filter((g) => !a.includes(g)).join(", ")}`);
}
