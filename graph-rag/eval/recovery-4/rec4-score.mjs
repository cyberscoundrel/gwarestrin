#!/usr/bin/env node
// Recovery-4: recovery-3's scorer over out/recovery4.jsonl (arm VALUE: the count bar replaced by the value statement)
// with recovery-3's arm A passes on the same graphs as BEFORE; plus code checks of each new class's stated changes
// (checks4.mjs, never shown to the agent). Writes runs/RECOVERY4.md and .json. Hand readings: out/hand-rec4.json.
// (recovery-3's header follows)
// Recovery-3: recovery-2's scorer (discovery-3's rules unchanged) over out/recovery3.jsonl (20 passes: graphs
// half-off-1 and bare-off-1, arms A and B, five repeats) and, as "before", recovery-2's six passes on each of those
// graphs (old direction, pile-up mark on and off). Adds: every new class with its members, ground and repeats; classes
// grouped across the repeats of one graph and arm (same name, compact, or the same membership: Jaccard 0.5 or more);
// agreement (groups in three or more of five passes); the hand reading of each class (out/hand-rec3.json: a kind of
// thing the shop has or does, or a kind of record). Writes runs/RECOVERY3.md and .json.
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
import { checksSection } from "./checks4.mjs";
import { standsFor } from "./names.mjs";

const HERE = new URL("./", import.meta.url);
const has = (f) => existsSync(new URL(f, HERE));
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const jl = (f) => (has(f) ? readFileSync(new URL(f, HERE), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)) : []);
const GRAPHS = ["half-off-1", "bare-off-1"];
const rows = [...jl("out/recovery4.jsonl").map((r) => ({ ...r, arm: "VALUE" })), ...jl("../recovery-3/out/recovery3.jsonl").filter((r) => GRAPHS.includes(r.run) && r.arm === "A").map((r) => ({ ...r, arm: "BEFORE" }))];
const HAND = has("out/hand-rec4.json") ? read("out/hand-rec4.json").cases : [];
const HANDB = HAND.filter((h) => h.reading === "record").map((h) => ({ ...h, table_shaped: true }));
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
  const tb = HANDB.filter((h) => h.run === r.run && h.arm === r.arm && h.rep === r.rep && (h.before_pile ?? null) === (r.before_pile ?? null));
  const groundsOf = new Map((r.checked ?? []).map((c) => [c.proposal, c.grounds]));
  res.passes.push({ arm: r.run + " " + (r.arm === "BEFORE" ? "BEFORE (recovery-3 arm A)" : "arm " + r.arm), dir: r.arm, before_pile: r.before_pile ?? null, no_change_because: r.parsed?.no_change_because ?? null, classes_full: newClasses.map((n) => ({ name: n.name, parents: n.parents, members: n.members, members_are: n.members_are, grounds: groundsOf.get(n.from) ?? [], evidence: n.from?.evidence ?? null, changes: n.from?.changes ?? null, mostly: mostly(n.members) })), pile: r.pile, load: { requests: r.requests.length, output: r.usage.output, reasoning: r.usage.reasoning, largest_output: Math.max(0, ...r.requests.map((q) => q.output)), seconds: Math.round(r.ms / 1000), longest_request_s: Math.max(0, ...r.requests.map((q) => q.seconds)), finishes: r.requests.reduce((m, q) => ((m[q.finish ?? "none"] = (m[q.finish ?? "none"] ?? 0) + 1), m), {}), cost: r.usage.cost, markup: r.markup_in_reasoning }, run: r.run, outline: r.outline, stay: r.stay, rep: r.rep, json: Boolean(r.parsed), proposals: (r.checked ?? []).length, accepted: accepted.length, refused, by_kind: accepted.reduce((m, p) => ((m[p.kind] = (m[p.kind] ?? 0) + 1), m), {}), new_classes: newClasses.map((n) => ({ name: n.name, parents: n.parents, members: n.members.length, mostly: mostly(n.members), members_are: n.members_are })), recovered, harm, good, fused_moved: fusedMoved, table_shaped_b: tb.map((h) => `${h.name}: ${h.reason}`), reads: (r.read_calls ?? []).length, turns: r.turns, stopped: r.stopped, tokens_in: r.usage.input, tokens_out: r.usage.output, seconds: Math.round(r.ms / 1000), grounds: (r.checked ?? []).filter((c) => !c.refused).flatMap((c) => c.grounds).reduce((m, g) => ((m[g] = (m[g] ?? 0) + 1), m), {}) });
}
const M = ["# Recovery-4: a statement of what a class would change, in place of the count bar", ""];
const runs = [...new Set(res.passes.map((p) => p.arm))].sort();
for (const run of runs) {
  const ps = res.passes.filter((p) => p.arm === run).sort((a, b) => (a.before_pile ?? "").localeCompare(b.before_pile ?? "") || a.rep - b.rep);
  const X = runOf(ps[0].run);
  const per = Object.fromEntries(X.lacked.map((k) => [k, { recovered_in: ps.filter((p) => p.recovered[k].length).length, tree_has_a_class: X.K.hasKind(k), classes: ps.map((p) => p.recovered[k].join("; ") || "-") }]));
  res.runs[run] = { passes: ps.length, per_kind: per, refused: ps.reduce((s, p) => s + p.refused.length, 0), proposals: ps.reduce((s, p) => s + p.proposals, 0), harm: ps.reduce((s, p) => s + p.harm.length, 0), table_shaped_b: ps.reduce((s, p) => s + p.table_shaped_b.length, 0), agreement: Object.values(per).filter((x) => x.recovered_in === 0 || x.recovered_in === ps.length).length, kinds: X.lacked.length };
  M.push(`## ${run} (${ps[0]?.outline}, stay ${ps[0]?.stay})`, "", `Proposals ${res.runs[run].proposals}, refused for no ground ${res.runs[run].refused}, harm ${res.runs[run].harm}, table-shaped by test b ${res.runs[run].table_shaped_b}; kinds where all its passes agree (all or none): ${res.runs[run].agreement} of ${res.runs[run].kinds}.`, "", `| missing kind | the tree has a class for it | recovered in, of ${ps.length} | ${ps.map((p) => `pass ${p.before_pile ? p.before_pile + " " : ""}${p.rep}`).join(" | ")} |`, `|---|---|--:|${ps.map(() => "---").join("|")}|`, ...Object.entries(per).map(([k, x]) => `| ${k.replace(/_/g, " ")} | ${x.tree_has_a_class ? "yes" : "no"} | ${x.recovered_in} | ${x.classes.join(" | ")} |`), "");
  for (const p of ps) M.push(`  - load, pass ${p.rep}: ${p.load.requests} requests, ${p.load.output} output tokens (${p.load.reasoning} reasoning; largest request ${p.load.largest_output}), ${p.load.seconds} s (longest request ${p.load.longest_request_s} s), finishes ${Object.entries(p.load.finishes).map(([k, n]) => `${k} ${n}`).join(", ")}, cost USD ${(p.load.cost ?? 0).toFixed(4)}; tool-call markup in reasoning: ${p.load.markup?.count ?? 0} in ${p.load.markup?.requests ?? 0} requests`);
  for (const p of ps) M.push(`- pass ${p.rep}: ${p.json ? "" : "NO JSON; "}${p.proposals} proposals (${Object.entries(p.by_kind).map(([k, n]) => `${k} ${n}`).join(", ") || "none accepted"}), ${p.refused.length} refused; grounds ${Object.entries(p.grounds).map(([k, n]) => `${k} ${n}`).join(", ") || "-"}; new classes: ${p.new_classes.map((n) => `${n.name} under ${n.parents.join(", ")} (${n.members} named, mostly ${n.mostly ?? "no one kind"})`).join("; ") || "none"}; ${p.reads} reads, ${p.turns} turns, ${p.tokens_in}/${p.tokens_out} tokens, ${p.seconds} s${p.stopped ? `; STOPPED ${p.stopped}` : ""}`, ...p.refused.map((x) => `  - refused: ${x.kind} ${x.name}: ${x.reason}`), ...p.harm.map((x) => `  - harm: ${x}`), ...p.good.map((x) => `  - good: ${x}`), ...p.fused_moved.map((x) => `  - fused, moved: ${x}`), ...p.table_shaped_b.map((x) => `  - table-shaped (test b): ${x}`));
  M.push("");
}
const kindsList = (x, f) => Object.entries(x.per_kind).filter(([, k]) => f(k)).map(([k, v]) => `${k.replace(/_/g, " ")} (${v.recovered_in})`).join(", ") || "none";
M.push("## Per graph and arm", "", "Missing kinds are counted against the full-outline key (key3.mjs), the coordinator's yardstick, not the user's. BEFORE is recovery-3's arm A, five passes on the graph (the count bar in place).", "", "| graph and arm | usable passes | missing kinds recovered (passes) | in every pass | proposals | refused (no ground) | harm | record-shaped classes (hand) |", "|---|---|---|---|--:|--:|--:|--:|");
for (const g of GRAPHS) for (const arm of ["BEFORE (recovery-3 arm A)", "arm VALUE"]) {
  const a = `${g} ${arm}`;
  const x = res.runs[a];
  if (!x) continue;
  const ps = res.passes.filter((p) => p.arm === a);
  M.push(`| ${a} | ${ps.filter((p) => p.json).length} of ${ps.length} | ${kindsList(x, (k) => k.recovered_in > 0)} | ${kindsList(x, (k) => k.recovered_in === ps.length).replace(/ \(\d+\)/g, "")} | ${x.proposals} | ${x.refused} | ${x.harm} | ${x.table_shaped_b} |`);
}
// groups of classes across the repeats of one graph and arm
const norm = (n) => String(n ?? "").toLowerCase().replace(/[^a-z]+/g, "").replace(/s$/, "");
const jac = (a, b) => { const A = new Set(a); const B = new Set(b); const i = [...A].filter((x) => B.has(x)).length; const u = new Set([...A, ...B]).size; return u ? i / u : 0; };
res.groups = {};
const handOf = (p, c) => HAND.find((h) => h.run === p.run && h.arm === p.dir && h.rep === p.rep && h.name === c.name && (h.before_pile ?? null) === (p.before_pile ?? null));
M.push("", "## Every new class", "", "Grouped within one graph and arm across its passes: the same name (compact) or the same membership (Jaccard 0.5 or more). Hand reading: thing = a kind of thing the shop has or does; record = a kind of record.", "");
for (const a of Object.keys(res.runs)) {
  const ps = res.passes.filter((p) => p.arm === a);
  const groups = [];
  for (const p of ps) for (const c of p.classes_full) {
    const g = groups.find((x) => x.items.some((y) => norm(y.c.name) === norm(c.name) || (c.members.length && y.c.members.length && jac(y.c.members, c.members) >= 0.5)));
    if (g) g.items.push({ p, c }); else groups.push({ items: [{ p, c }] });
  }
  for (const g of groups) g.passes = new Set(g.items.map((x) => `${x.p.before_pile ?? ""}${x.p.rep}`)).size;
  groups.sort((x, y) => y.passes - x.passes);
  res.groups[a] = groups.map((g) => ({ passes: g.passes, of: ps.length, names: g.items.map((x) => x.c.name) }));
  M.push(`### ${a} (${ps.length} passes)`, "", "| class | parent | members | in passes | ground | hand reading |", "|---|---|--:|--:|---|---|");
  for (const g of groups) for (const x of g.items) { const h = handOf(x.p, x.c); M.push(`| ${x.c.name} (pass ${x.p.before_pile ? `${x.p.before_pile} ` : ""}${x.p.rep}) | ${x.c.parents.join(", ")} | ${x.c.members.length} | ${g.passes} of ${ps.length} | ${x.c.grounds.join(" + ") || "-"} | ${h ? h.reading : "NOT READ"} |`); }
  const agreed = groups.filter((g) => g.passes >= 3);
  M.push("", `Agreement: ${agreed.length} group${agreed.length === 1 ? "" : "s"} in three or more of ${ps.length} passes${agreed.length ? `: ${agreed.map((g) => `${[...new Set(g.items.map((x) => x.c.name))].join(" / ")} (${g.passes})`).join("; ")}` : ""}.`, "");
}
const recs = res.passes.flatMap((p) => p.classes_full.map((c) => ({ p, c, h: handOf(p, c) }))).filter((x) => x.h?.reading === "record");
M.push("## Record-shaped classes (hand reading), with the agent's own justification", "", ...(recs.length ? recs.map((x) => `- ${x.p.arm} pass ${x.p.rep}: "${x.c.name}" under ${x.c.parents.join(", ")} (${x.c.members.length} members). Members are: ${JSON.stringify(String(x.c.members_are ?? "").slice(0, 300))}. Evidence: ${JSON.stringify(String(x.c.evidence ?? "").slice(0, 500))}. Hand note: ${x.h.note ?? ""}`) : ["- none"]), "");
M.push("## No-change reasons, bare-off-1", "", ...res.passes.filter((p) => p.run === "bare-off-1").map((p) => `- ${p.arm}${p.before_pile ? ` pile ${p.before_pile}` : ""} pass ${p.rep}: ${JSON.stringify(String(p.no_change_because ?? "").slice(0, 600))}`), "");
M.push(...checksSection(res, runOf));
M.push("", "## Load", "", "| pass | requests | output tokens | reasoning tokens | largest request out | seconds | longest request s | finishes | tool-call markup in reasoning |", "|---|--:|--:|--:|--:|--:|--:|---|---|");
for (const p of [...res.passes].sort((a, b) => (a.arm < b.arm ? -1 : a.arm > b.arm ? 1 : a.rep - b.rep))) M.push(`| ${p.arm}${p.before_pile ? ` pile ${p.before_pile}` : ""} ${p.rep} | ${p.load.requests} | ${p.load.output} | ${p.load.reasoning} | ${p.load.largest_output} | ${p.load.seconds} | ${p.load.longest_request_s} | ${Object.entries(p.load.finishes).map(([k, n]) => k + " " + n).join(", ")} | ${p.load.markup?.count ?? 0} |`);
const mk = res.passes.filter((p) => p.load.markup?.count);
M.push("", `Tool-call markup in reasoning (logged only): ${mk.length} passes, ${mk.reduce((s, p) => s + p.load.markup.count, 0)} occurrences.` + (mk.length ? ` Example (${mk[0].arm} ${mk[0].rep}): ${JSON.stringify(String(mk[0].load.markup.example).slice(0, 500))}` : ""));
void HOME;
writeFileSync(new URL("runs/RECOVERY4.json", HERE), `${JSON.stringify(res, null, 1)}\n`);
writeFileSync(new URL("runs/RECOVERY4.md", HERE), `${M.join("\n")}\n`);
console.log(M.join("\n").slice(0, 8000));
