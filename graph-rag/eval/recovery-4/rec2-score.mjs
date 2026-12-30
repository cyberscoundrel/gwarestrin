#!/usr/bin/env node
// Recovery-2: discovery-3's recovery scorer, every rule unchanged, over out/recovery2.jsonl (24 passes); the graphs and
// trees are read from ../discovery-3. An arm is a graph and the pile-up mark (on/off). Test b read by hand into
// out/hand-b-rec2.json. Beside each arm, discovery-3's 12 passes ("before", ../discovery-3/runs/RECOVERY.json: pile-up on,
// 32768-token cap, reasoning dropped between turns, 20-turn cap). Adds the load of every pass: requests, output and
// reasoning tokens, seconds, finish reasons, turns, reads, tool-call markup in reasoning.
//   node rec2-score.mjs     writes runs/RECOVERY2.md and .json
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
const rows = has("out/recovery2.jsonl") ? readFileSync(new URL("out/recovery2.jsonl", HERE), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)) : [];
const HANDB = has("out/hand-b-rec2.json") ? read("out/hand-b-rec2.json").cases : [];
const fusedRows = (i) => [...new Set(i.names.map((n) => standsFor(n, [])).filter((x) => x.kind === "row").map((x) => x.row))];
const res = { passes: [], runs: {} };
const cache = {};
const runOf = (name) => {
  if (cache[name]) return cache[name];
  const R = read(`../discovery-3/runs/${name}/results.json`);
  const G = read(`../discovery-3/runs/${name}/graph.json`);
  const tree = read(`../discovery-3/out/${R.outline}/tree-${R.pass}.json`);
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
  const tb = HANDB.filter((h) => h.run === r.run && h.pile === r.pile && h.rep === r.rep && h.table_shaped);
  res.passes.push({ arm: r.run + " pile " + r.pile, pile: r.pile, load: { requests: r.requests.length, output: r.usage.output, reasoning: r.usage.reasoning, largest_output: Math.max(0, ...r.requests.map((q) => q.output)), seconds: Math.round(r.ms / 1000), longest_request_s: Math.max(0, ...r.requests.map((q) => q.seconds)), finishes: r.requests.reduce((m, q) => ((m[q.finish ?? "none"] = (m[q.finish ?? "none"] ?? 0) + 1), m), {}), cost: r.usage.cost, markup: r.markup_in_reasoning }, run: r.run, outline: r.outline, stay: r.stay, rep: r.rep, json: Boolean(r.parsed), proposals: (r.checked ?? []).length, accepted: accepted.length, refused, by_kind: accepted.reduce((m, p) => ((m[p.kind] = (m[p.kind] ?? 0) + 1), m), {}), new_classes: newClasses.map((n) => ({ name: n.name, parents: n.parents, members: n.members.length, mostly: mostly(n.members), members_are: n.members_are })), recovered, harm, good, fused_moved: fusedMoved, table_shaped_b: tb.map((h) => `${h.name}: ${h.reason}`), reads: (r.read_calls ?? []).length, turns: r.turns, stopped: r.stopped, tokens_in: r.usage.input, tokens_out: r.usage.output, seconds: Math.round(r.ms / 1000), grounds: (r.checked ?? []).filter((c) => !c.refused).flatMap((c) => c.grounds).reduce((m, g) => ((m[g] = (m[g] ?? 0) + 1), m), {}) });
}
const M = ["# Recovery-2: class analysis passes with no output cap, reasoning kept, no turn cap", ""];
const runs = [...new Set(res.passes.map((p) => p.arm))].sort();
for (const run of runs) {
  const ps = res.passes.filter((p) => p.arm === run).sort((a, b) => a.rep - b.rep);
  const X = runOf(ps[0].run);
  const per = Object.fromEntries(X.lacked.map((k) => [k, { recovered_in: ps.filter((p) => p.recovered[k].length).length, tree_has_a_class: X.K.hasKind(k), classes: ps.map((p) => p.recovered[k].join("; ") || "-") }]));
  res.runs[run] = { passes: ps.length, per_kind: per, refused: ps.reduce((s, p) => s + p.refused.length, 0), proposals: ps.reduce((s, p) => s + p.proposals, 0), harm: ps.reduce((s, p) => s + p.harm.length, 0), table_shaped_b: ps.reduce((s, p) => s + p.table_shaped_b.length, 0), agreement: Object.values(per).filter((x) => x.recovered_in === 0 || x.recovered_in === ps.length).length, kinds: X.lacked.length };
  M.push(`## ${run} (${ps[0]?.outline}, stay ${ps[0]?.stay}, pile-up mark ${ps[0]?.pile})`, "", `Proposals ${res.runs[run].proposals}, refused for no ground ${res.runs[run].refused}, harm ${res.runs[run].harm}, table-shaped by test b ${res.runs[run].table_shaped_b}; kinds where the three passes agree (all or none): ${res.runs[run].agreement} of ${res.runs[run].kinds}.`, "", "| missing kind | the tree has a class for it | recovered in, of 3 | pass 1 | pass 2 | pass 3 |", "|---|---|--:|---|---|---|", ...Object.entries(per).map(([k, x]) => `| ${k.replace(/_/g, " ")} | ${x.tree_has_a_class ? "yes" : "no"} | ${x.recovered_in} | ${x.classes.join(" | ")} |`), "");
  for (const p of ps) M.push(`  - load, pass ${p.rep}: ${p.load.requests} requests, ${p.load.output} output tokens (${p.load.reasoning} reasoning; largest request ${p.load.largest_output}), ${p.load.seconds} s (longest request ${p.load.longest_request_s} s), finishes ${Object.entries(p.load.finishes).map(([k, n]) => `${k} ${n}`).join(", ")}, cost USD ${(p.load.cost ?? 0).toFixed(4)}; tool-call markup in reasoning: ${p.load.markup?.count ?? 0} in ${p.load.markup?.requests ?? 0} requests`);
  for (const p of ps) M.push(`- pass ${p.rep}: ${p.json ? "" : "NO JSON; "}${p.proposals} proposals (${Object.entries(p.by_kind).map(([k, n]) => `${k} ${n}`).join(", ") || "none accepted"}), ${p.refused.length} refused; grounds ${Object.entries(p.grounds).map(([k, n]) => `${k} ${n}`).join(", ") || "-"}; new classes: ${p.new_classes.map((n) => `${n.name} under ${n.parents.join(", ")} (${n.members} named, mostly ${n.mostly ?? "no one kind"})`).join("; ") || "none"}; ${p.reads} reads, ${p.turns} turns, ${p.tokens_in}/${p.tokens_out} tokens, ${p.seconds} s${p.stopped ? `; STOPPED ${p.stopped}` : ""}`, ...p.refused.map((x) => `  - refused: ${x.kind} ${x.name}: ${x.reason}`), ...p.harm.map((x) => `  - harm: ${x}`), ...p.good.map((x) => `  - good: ${x}`), ...p.fused_moved.map((x) => `  - fused, moved: ${x}`), ...p.table_shaped_b.map((x) => `  - table-shaped (test b): ${x}`));
  M.push("");
}
const BEFORE = has("../discovery-3/runs/RECOVERY.json") ? read("../discovery-3/runs/RECOVERY.json") : null;
const kindsList = (x, f) => Object.entries(x.per_kind).filter(([, k]) => f(k)).map(([k]) => k.replace(/_/g, " ")).join(", ") || "none";
const line = (label, x, ps) => `| ${label} | ${ps.filter((p) => p.json).length} of ${ps.length} | ${kindsList(x, (k) => k.recovered_in > 0)} | ${kindsList(x, (k) => k.recovered_in === ps.length)} | ${x.proposals} | ${x.refused} | ${x.harm} | ${x.table_shaped_b} |`;
M.push("## Per arm, with discovery-3's passes as before", "", "Before and after differ in three things at once (the output cap, reasoning kept between tool calls, the turn cap), so a difference cannot be assigned to one of them.", "", "| arm | usable passes | missing kinds recovered in any pass | in all three | proposals | refused (no ground) | harm | table-shaped (b) |", "|---|---|---|---|--:|--:|--:|--:|");
for (const g of ["half-off-1", "half-on-1", "bare-off-1", "bare-on-1"]) {
  if (BEFORE && BEFORE.runs && BEFORE.runs[g]) { const ps = BEFORE.passes.filter((p) => p.run === g); M.push(line(g + " BEFORE (discovery-3, pile on)", BEFORE.runs[g], ps)); }
  for (const pile of ["on", "off"]) { const a = g + " pile " + pile; if (res.runs[a]) M.push(line(a, res.runs[a], res.passes.filter((p) => p.arm === a))); }
}
M.push("", "## Pile-up mark on against off (all four graphs together)", "", "| pile-up | usable passes | (graph, kind) recovered in any pass | in all three | proposals | refused | harm | table-shaped (b) |", "|---|--:|--:|--:|--:|--:|--:|--:|");
for (const pile of ["on", "off"]) {
  const arms = Object.keys(res.runs).filter((a) => a.endsWith("pile " + pile));
  const sum = (f) => arms.reduce((s, a) => s + f(res.runs[a]), 0);
  M.push(`| ${pile} | ${res.passes.filter((p) => p.pile === pile && p.json).length} of ${res.passes.filter((p) => p.pile === pile).length} | ${sum((x) => Object.values(x.per_kind).filter((k) => k.recovered_in > 0).length)} | ${sum((x) => Object.values(x.per_kind).filter((k) => k.recovered_in === x.passes).length)} | ${sum((x) => x.proposals)} | ${sum((x) => x.refused)} | ${sum((x) => x.harm)} | ${sum((x) => x.table_shaped_b)} |`);
}
M.push("", "## Load", "", "| pass | requests | output tokens | reasoning tokens | largest request out | seconds | longest request s | finishes | tool-call markup in reasoning |", "|---|--:|--:|--:|--:|--:|--:|---|---|");
for (const p of [...res.passes].sort((a, b) => (a.arm < b.arm ? -1 : a.arm > b.arm ? 1 : a.rep - b.rep))) M.push(`| ${p.arm} ${p.rep} | ${p.load.requests} | ${p.load.output} | ${p.load.reasoning} | ${p.load.largest_output} | ${p.load.seconds} | ${p.load.longest_request_s} | ${Object.entries(p.load.finishes).map(([k, n]) => k + " " + n).join(", ")} | ${p.load.markup?.count ?? 0} |`);
const mk = res.passes.filter((p) => p.load.markup?.count);
M.push("", `Tool-call markup in reasoning (logged only): ${mk.length} passes, ${mk.reduce((s, p) => s + p.load.markup.count, 0)} occurrences.` + (mk.length ? ` Example (${mk[0].arm} ${mk[0].rep}): ${JSON.stringify(String(mk[0].load.markup.example).slice(0, 500))}` : ""));
void HOME;
writeFileSync(new URL("runs/RECOVERY2.json", HERE), `${JSON.stringify(res, null, 1)}\n`);
writeFileSync(new URL("runs/RECOVERY2.md", HERE), `${M.join("\n")}\n`);
console.log(M.join("\n").slice(0, 8000));
