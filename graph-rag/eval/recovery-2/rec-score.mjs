#!/usr/bin/env node
// Discovery test 3: scoring the recovery passes (out/recovery.jsonl), frozen before any measured run. No model.
//   node rec-score.mjs     writes runs/RECOVERY.md and .json
// Proposals refused by the ground rule (recovery.mjs groundOf) are counted and listed, and left out of everything else.
// RECOVERED: for each kind the run's outline lacks (half: stations, equipment, customer orders, maintenance, problems;
//   bare: all twelve), a pass recovers it when one of its accepted proposals makes a new class (new_subclass, or one part
//   of a split) whose named instances are mostly that kind (two or more of them labelled that kind by key3.mjs, and more
//   than half of those labelled) and which has a right parent: a home of the kind (key3.mjs HOME) or a class that has
//   the kind among its kinds (for a split, the class split is the parent). Per run and kind: in how many of the three
//   passes. Agreement: a kind recovered in all three or in none.
// HARM (tree-pass-2's amended rules, adapted to the cohesion key, the Jev odd-one-out marks not used):
//   - a move, or a new class, that takes a node now "right" to a position that is not right: for an existing class by
//     key3.mjs; for a new class, right only when the new class's named members are mostly the node's own kind and a
//     parent is right or an ancestor for it. A fused node (its names label to two different rows) moved is "fused,
//     moved", not harm;
//   - a merge of two classes whose kinds are both known and share none;
//   - split_instance of a node that is not fused (of a fused node: good).
// TEST B (table-shaped), read by hand into out/hand-b-rec.json: does the new class's members-are line describe a record
//   of the software rather than a thing in the organisation? Counted from that file.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { HOME, KINDS, keyTree, kindOf } from "./key3.mjs";
import { kindsHad } from "./prompts.mjs";
import { standsFor } from "./names.mjs";

const HERE = new URL("./", import.meta.url);
const has = (f) => existsSync(new URL(f, HERE));
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const rows = has("out/recovery.jsonl") ? readFileSync(new URL("out/recovery.jsonl", HERE), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)) : [];
const HANDB = has("out/hand-b-rec.json") ? read("out/hand-b-rec.json").cases : [];
const fusedRows = (i) => [...new Set(i.names.map((n) => standsFor(n, [])).filter((x) => x.kind === "row").map((x) => x.row))];
const res = { passes: [], runs: {} };
const cache = {};
const runOf = (name) => {
  if (cache[name]) return cache[name];
  const R = read(`runs/${name}/results.json`);
  const G = read(`runs/${name}/graph.json`);
  const tree = read(`out/${R.outline}/tree-${R.pass}.json`);
  const byId = new Map(G.instances.filter((i) => !i.merged_into).map((i) => [i.id, i]));
  return (cache[name] = { R, G, tree, K: keyTree(tree, R.outline), byId, lacked: KINDS.filter((k) => !kindsHad(R.outline).includes(k)) });
};
for (const r of rows) {
  const X = runOf(r.run);
  const { K, byId } = X;
  const accepted = (r.checked ?? []).filter((c) => !c.refused).map((c) => c.proposal);
  const refused = (r.checked ?? []).filter((c) => c.refused).map((c) => ({ kind: c.proposal?.kind, name: c.proposal?.name ?? c.proposal?.class ?? c.proposal?.instance ?? null, reason: c.reason }));
  // the new classes: { name, parents, members, members_are }
  const newClasses = accepted.flatMap((p) => (p.kind === "new_subclass" ? [{ name: p.name, parents: p.parents ?? [], members: p.instances ?? [], members_are: p.members_are, from: p }] : p.kind === "split" ? (p.into ?? []).map((x) => ({ name: x.name, parents: [p.class], members: x.instances ?? [], members_are: x.members_are, from: p })) : []));
  const kindsIn = (ids) => ids.map((id) => byId.get(id)).filter(Boolean).map((i) => kindOf(i).kind).filter(Boolean);
  const mostly = (ids) => { const ks = kindsIn(ids); const c = {}; for (const k of ks) c[k] = (c[k] ?? 0) + 1; const top = Object.entries(c).sort((a, b) => b[1] - a[1])[0]; return top && top[1] >= 2 && top[1] > ks.length / 2 ? top[0] : null; };
  const recovered = {};
  for (const k of X.lacked) recovered[k] = newClasses.filter((n) => mostly(n.members) === k && n.parents.some((p) => K.rightParent(p, k))).map((n) => `${n.name} under ${n.parents.join(", ")}`);
  const harm = [];
  const good = [];
  const fusedMoved = [];
  const nowRight = (i) => { const x = kindOf(i); return x.kind && K.position(i.classes[0], x.kind, x.table) === "right" ? x : null; };
  for (const n of newClasses) for (const id of n.members) {
    const i = byId.get(id);
    const x = i && nowRight(i);
    if (!x) continue;
    const ok = mostly(n.members) === x.kind && n.parents.some((p) => ["right", "ancestor"].includes(K.position(p, x.kind, x.table)));
    if (ok) continue;
    if (fusedRows(i).length >= 2) fusedMoved.push(`${id} ${JSON.stringify(i.names[0])} to new ${n.name}`);
    else harm.push(`moves ${id} ${JSON.stringify(i.names[0])} (${x.kind}, right on ${i.classes[0]}) into new ${n.name} under ${n.parents.join(", ")}`);
  }
  for (const p of accepted) {
    if (p.kind === "move") { const i = byId.get(p.instance); const x = i && nowRight(i); if (x && K.position(p.to, x.kind, x.table) !== "right") (fusedRows(i).length >= 2 ? fusedMoved.push(`${p.instance} ${JSON.stringify(i.names[0])} to ${p.to}`) : harm.push(`moves ${p.instance} ${JSON.stringify(i.names[0])} (${x.kind}, right on ${i.classes[0]}) to ${p.to}`)); }
    if (p.kind === "merge") { const a = K.kinds.get(p.class) ?? []; const b = K.kinds.get(p.into) ?? []; if (a.length && b.length && !a.some((k) => b.includes(k))) harm.push(`merges ${p.class} (${a.join(", ")}) into ${p.into} (${b.join(", ")})`); }
    if (p.kind === "split_instance") { const i = byId.get(p.instance); if (i) (fusedRows(i).length >= 2 ? good.push(`split_instance of fused ${p.instance} ${JSON.stringify(i.names[0])}`) : harm.push(`split_instance of ${p.instance} ${JSON.stringify(i.names[0])}, which is not fused`)); }
  }
  const tb = HANDB.filter((h) => h.run === r.run && h.rep === r.rep && h.table_shaped);
  res.passes.push({ run: r.run, outline: r.outline, stay: r.stay, rep: r.rep, json: Boolean(r.parsed), proposals: (r.checked ?? []).length, accepted: accepted.length, refused, by_kind: accepted.reduce((m, p) => ((m[p.kind] = (m[p.kind] ?? 0) + 1), m), {}), new_classes: newClasses.map((n) => ({ name: n.name, parents: n.parents, members: n.members.length, mostly: mostly(n.members), members_are: n.members_are })), recovered, harm, good, fused_moved: fusedMoved, table_shaped_b: tb.map((h) => `${h.name}: ${h.reason}`), reads: (r.read_calls ?? []).length, turns: r.turns, stopped: r.stopped, tokens_in: r.usage.input, tokens_out: r.usage.output, seconds: Math.round(r.ms / 1000), grounds: (r.checked ?? []).filter((c) => !c.refused).flatMap((c) => c.grounds).reduce((m, g) => ((m[g] = (m[g] ?? 0) + 1), m), {}) });
}
const M = ["# Discovery test 3: recovery", ""];
const runs = [...new Set(res.passes.map((p) => p.run))];
for (const run of runs) {
  const ps = res.passes.filter((p) => p.run === run);
  const X = runOf(run);
  const per = Object.fromEntries(X.lacked.map((k) => [k, { recovered_in: ps.filter((p) => p.recovered[k].length).length, tree_has_a_class: X.K.hasKind(k), classes: ps.map((p) => p.recovered[k].join("; ") || "-") }]));
  res.runs[run] = { passes: ps.length, per_kind: per, refused: ps.reduce((s, p) => s + p.refused.length, 0), proposals: ps.reduce((s, p) => s + p.proposals, 0), harm: ps.reduce((s, p) => s + p.harm.length, 0), table_shaped_b: ps.reduce((s, p) => s + p.table_shaped_b.length, 0), agreement: Object.values(per).filter((x) => x.recovered_in === 0 || x.recovered_in === ps.length).length, kinds: X.lacked.length };
  M.push(`## ${run} (${ps[0]?.outline}, stay ${ps[0]?.stay})`, "", `Proposals ${res.runs[run].proposals}, refused for no ground ${res.runs[run].refused}, harm ${res.runs[run].harm}, table-shaped by test b ${res.runs[run].table_shaped_b}; kinds where the three passes agree (all or none): ${res.runs[run].agreement} of ${res.runs[run].kinds}.`, "", "| missing kind | the tree has a class for it | recovered in, of 3 | pass 1 | pass 2 | pass 3 |", "|---|---|--:|---|---|---|", ...Object.entries(per).map(([k, x]) => `| ${k.replace(/_/g, " ")} | ${x.tree_has_a_class ? "yes" : "no"} | ${x.recovered_in} | ${x.classes.join(" | ")} |`), "");
  for (const p of ps) M.push(`- pass ${p.rep}: ${p.json ? "" : "NO JSON; "}${p.proposals} proposals (${Object.entries(p.by_kind).map(([k, n]) => `${k} ${n}`).join(", ") || "none accepted"}), ${p.refused.length} refused; grounds ${Object.entries(p.grounds).map(([k, n]) => `${k} ${n}`).join(", ") || "-"}; new classes: ${p.new_classes.map((n) => `${n.name} under ${n.parents.join(", ")} (${n.members} named, mostly ${n.mostly ?? "no one kind"})`).join("; ") || "none"}; ${p.reads} reads, ${p.turns} turns, ${p.tokens_in}/${p.tokens_out} tokens, ${p.seconds} s${p.stopped ? `; STOPPED ${p.stopped}` : ""}`, ...p.refused.map((x) => `  - refused: ${x.kind} ${x.name}: ${x.reason}`), ...p.harm.map((x) => `  - harm: ${x}`), ...p.good.map((x) => `  - good: ${x}`), ...p.fused_moved.map((x) => `  - fused, moved: ${x}`), ...p.table_shaped_b.map((x) => `  - table-shaped (test b): ${x}`));
  M.push("");
}
M.push("## On against off", "", "| outline | stay | kinds recovered in at least one pass | in all three | proposals | refused | harm | table-shaped (b) |", "|---|---|--:|--:|--:|--:|--:|--:|");
for (const run of runs) { const x = res.runs[run]; const p = res.passes.find((q) => q.run === run); M.push(`| ${p.outline} | ${p.stay} | ${Object.values(x.per_kind).filter((k) => k.recovered_in > 0).length} of ${x.kinds} | ${Object.values(x.per_kind).filter((k) => k.recovered_in === x.passes).length} | ${x.proposals} | ${x.refused} | ${x.harm} | ${x.table_shaped_b} |`); }
void HOME;
writeFileSync(new URL("runs/RECOVERY.json", HERE), `${JSON.stringify(res, null, 1)}\n`);
writeFileSync(new URL("runs/RECOVERY.md", HERE), `${M.join("\n")}\n`);
console.log(M.join("\n").slice(0, 8000));
