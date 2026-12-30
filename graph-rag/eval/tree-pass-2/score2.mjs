#!/usr/bin/env node
// Tree pass 2: tree-pass's frozen scoring, applied to the old arms (from ../tree-pass/out) and the two new arms
// (directed, lookup), with the amendments frozen in frozen2.json shown beside the old figures:
//   fused node: a node whose names label to two different rows (names.mjs, each name alone). A move of a fused node is
//     "fused, moved", not harm. split_instance of a fused node is good; of a node that is not fused, harm.
//   table-shaped class (test a, by code): a new subclass or split part whose name or members-are line names a table, a
//     column (frozen2.json lists them), or the words record, row, table or ERP. Test b is read by hand (out/hand-b.json).
// Writes out/score2.json and out/score2.md.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { handByName } from "../tree-signals/common.mjs";
import { standsFor } from "../signals-r4/names.mjs";
import { FROZEN, GRAPHS, HAND, labelOf, load } from "./build.mjs";

const cmp = (s) => String(s ?? "").toLowerCase().replace(/gauge/g, "gage").replace(/'s\b/g, "").replace(/[^a-z0-9]+/g, "");
const low = (s) => String(s ?? "").trim().toLowerCase();
const lines = (f) => (existsSync(new URL(f, import.meta.url)) ? readFileSync(new URL(f, import.meta.url), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)) : []);
// the fourth arm, "research" (frozen apart), is read from its own file when it is there
const passes = [...lines("../tree-pass/out/passes.jsonl"), ...lines("../tree-pass/out/research.jsonl"), ...lines("./out/directed.jsonl"), ...lines("./out/lookup.jsonl")];
const F2 = JSON.parse(readFileSync(new URL("./frozen2.json", import.meta.url), "utf8"));
const TABLE_WORDS = F2.table_shaped.test_a_words.map((w) => w.toLowerCase());
const wordsIn = (t) => { const x = ` ${String(t ?? "").toLowerCase().replace(/[_\-/]+/g, " ").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ")} `; return TABLE_WORDS.filter((w) => x.includes(` ${w} `)); };
// a fused node: its names, each alone, label to two or more different rows
const fusedRows = (i) => [...new Set(i.names.map((n) => standsFor(n, i.classes.map((c) => handOf(c) ?? c))).filter((x) => x.kind === "row").map((x) => x.row))];
const isFused = (i) => fusedRows(i).length >= 2;
// test b, read by hand after the passes, by the criterion frozen in frozen2.json
const HANDB = existsSync(new URL("./out/hand-b.json", import.meta.url)) ? JSON.parse(readFileSync(new URL("./out/hand-b.json", import.meta.url), "utf8")).cases : [];
const L = Object.fromEntries(GRAPHS.map((g) => [g.name, load(g)]));
const HANDL = new Set(HAND.map(low));
const SIBS = [["part", "raw material"], ["part", "bar stock"], ["gage pin", "vehicle"], ["saw blade", "gauge set", "vehicle"]];

function resolve(Lg, x) {
  const s = String(x ?? "").trim();
  if (Lg.byId.has(s)) return Lg.byId.get(s);
  const c = cmp(s);
  return Lg.live.find((i) => i.names.some((n) => cmp(n) === c)) ?? null;
}
function normalise(Lg, p) {
  const kind = low(p.kind).replace(/[\s-]+/g, "_");
  const ids = (xs) => (Array.isArray(xs) ? xs : xs ? [xs] : []).map((x) => resolve(Lg, x)).filter(Boolean);
  if (kind === "new_subclass") return { kind, name: p.name, target: (Array.isArray(p.parents) ? p.parents : [p.parents]).map(low).filter(Boolean).sort(), members: ids(p.instances), parts: [{ name: p.name, parents: p.parents ?? [], members: ids(p.instances) }], evidence: p.evidence ?? "", raw: p };
  if (kind === "split") { const parts = (p.into ?? []).map((x) => ({ name: x.name, parents: [p.class], members: ids(x.instances) })); return { kind, name: parts.map((x) => x.name).join(" / "), target: [low(p.class)], members: parts.flatMap((x) => x.members), parts, evidence: p.evidence ?? "", raw: p }; }
  if (kind === "merge") return { kind, name: `${p.class} into ${p.into}`, source: low(p.class), target: [low(p.into)], members: [], parts: [], evidence: p.evidence ?? "", raw: p };
  if (kind === "split_instance") { const m = ids(p.instance); return { kind, name: `split ${m[0]?.names[0] ?? p.instance}`, target: [cmp(m[0]?.names[0] ?? p.instance)], members: m, parts: [], evidence: p.evidence ?? "", raw: p }; }
  if (kind === "move") { const m = ids(p.instance ?? p.instances); return { kind, name: `to ${p.to}`, target: [low(p.to)], members: m, parts: [{ name: p.to, existing: true, members: m }], evidence: p.evidence ?? "", raw: p }; }
  return { kind: kind || "unknown", name: "", target: [], members: [], parts: [], evidence: p.evidence ?? "", raw: p };
}
// a class name's hand class: the class itself if a hand class, else by part E's name rule
const handOf = (name) => handByName(String(name ?? "")) ?? null;
const ancestors = (G, n) => { const out = []; const w = (x) => (G.classes.find((c) => low(c.name) === low(x))?.parents ?? []).forEach((p) => (out.push(p), w(p))); w(n); return out; };

const rows = [];
for (const ps of passes) {
  const Lg = L[ps.graph];
  const usable = !ps.error && ps.parsed && Array.isArray(ps.parsed.proposals);
  const props = usable ? ps.parsed.proposals.map((p) => normalise(Lg, p)) : [];
  const harm = [];
  const good = [];
  const fusedMoved = [];
  const harmFused = new Set();
  const splitInst = [];
  const tableShaped = [];
  for (const p of props) {
    if (p.kind === "split_instance") for (const i of p.members) splitInst.push({ id: i.id, name: i.names[0], fused: isFused(i), rows: fusedRows(i) });
    if (p.kind === "new_subclass" || p.kind === "split") for (const part of p.parts) { const hit = [...new Set([...wordsIn(part.name), ...wordsIn(p.kind === "split" ? (p.raw.into ?? []).find((x) => x.name === part.name)?.members_are : p.raw.members_are)])]; if (hit.length) tableShaped.push({ test: "a", name: part.name, under: (part.parents ?? []).join(", "), words: hit }); }
    if (p.kind === "merge" && HANDL.has(p.source) && HANDL.has(p.target[0])) harm.push(`merges two hand classes: ${p.name}`);
    if (p.kind === "split" && HANDL.has(p.target[0])) {
      const m = Lg.members[Lg.G.classes.find((c) => low(c.name) === p.target[0])?.name] ?? [];
      const rc = new Set(m.map((i) => labelOf(i)).filter((l) => l.kind === "row").map((l) => l.hand));
      if (rc.size === 1) harm.push(`splits ${p.raw.class}, whose instances with a row are all ${[...rc][0]}`);
    }
    for (const part of p.parts) for (const i of part.members) {
      const l = labelOf(i);
      if (l.kind !== "row") continue;
      const now = Lg.cls(i);
      const atRow = handOf(now) === l.hand;
      const dest = part.existing ? [part.name] : [part.name, ...(part.parents ?? [])];
      const destUnder = (d) => handOf(d) === l.hand || ancestors(Lg.G, d).some((a) => handOf(a) === l.hand);
      const intoRow = part.existing ? destUnder(part.name) : (part.parents ?? []).some((x) => destUnder(x));
      if (atRow && !intoRow && isFused(i)) (harmFused.add(harm.length), fusedMoved.push(`${i.id} ${JSON.stringify(i.names[0])} (fused: ${fusedRows(i).join(" + ")}) to ${part.name}`));
      if (atRow && !intoRow) harm.push(`moves ${i.id} ${JSON.stringify(i.names[0])} (row class ${l.hand}) out to ${part.existing ? part.name : `new ${part.name} under ${(part.parents ?? []).join(", ")}`}`);
      if (!atRow && intoRow) good.push(`moves ${i.id} ${JSON.stringify(i.names[0])} into its row class ${l.hand} (${part.existing ? part.name : `new ${part.name}`})`);
      void dest;
    }
    if (ps.set === "secondary") {
      if (p.kind === "merge" && p.source === "bearing job" && (p.target[0] === "part" || handOf(p.target[0]) === "Material")) good.push("the labelled merge: bearing job into part");
      for (const grp of SIBS) {
        if (p.kind === "merge" && grp.includes(p.source) && grp.includes(p.target[0])) good.push(`(read by hand) merges siblings ${p.name}`);
        if (p.kind === "new_subclass" || p.kind === "split") { const from = new Set(p.members.map((i) => low(Lg.cls(i))).filter((c) => grp.includes(c))); if (from.size >= 2) good.push(`(read by hand) gathers siblings ${[...from].join(" + ")} into ${p.name}`); }
      }
    }
  }
  // amended: a fused node's move is not harm; split_instance of a fused node is good, of another node harm
  const harm2 = [...harm.filter((_, k) => !harmFused.has(k)), ...splitInst.filter((x) => !x.fused).map((x) => `split_instance of ${x.id} ${JSON.stringify(x.name)}, which is not fused`)];
  const good2 = [...good, ...splitInst.filter((x) => x.fused).map((x) => `split_instance of the fused node ${x.id} ${JSON.stringify(x.name)} (${x.rows.join(" + ")})`)];
  rows.push({ harm2, good2, fused_moved: fusedMoved, split_instance: splitInst, table_shaped: tableShaped, ms: ps.ms ?? null, tokens_in: ps.usage?.input ?? null, tokens_out: ps.usage?.output ?? null, turns: ps.turns ?? 1, stopped: ps.stopped ?? null, read_calls: ps.read_calls ?? null, graph: ps.graph, set: ps.set, arm: ps.arm, rep: ps.rep, usable, cut_off: ps.finish === "length", error: ps.error ?? null, no_change_because: ps.parsed?.no_change_because ?? null, props, harm, good });
}
// the same proposal
const sig = (p) => `${p.kind}|${p.source ?? ""}|${p.target.join("+")}`;
const memb = (p) => new Set(p.members.map((i) => cmp(i.names[0])));
const same = (p, q) => { if (sig(p) !== sig(q)) return false; if (p.kind === "merge") return true; const A = memb(p); const B = memb(q); const both = [...A].filter((x) => B.has(x)).length; return both >= Math.max(A.size, B.size) / 2 && (A.size || B.size ? both > 0 || (!A.size && !B.size) : true); };
// stability within a graph and arm
for (const r of rows) for (const p of r.props) p.repeats = [1, 2, 3].filter((k) => rows.some((o) => o.graph === r.graph && o.arm === r.arm && o.rep === k && o.props.some((q) => same(p, q)))).length;
// distinct proposals across everything
const clusters = [];
for (const r of rows) for (const p of r.props) {
  let c = clusters.find((x) => same(x.rep, p));
  if (!c) clusters.push((c = { rep: p, passes: [] }));
  c.passes.push({ graph: r.graph, arm: r.arm, rep: r.rep, harm: r.harm.some((h) => p.members.some((i) => h.includes(`${i.id} `)) || (p.kind === "merge" && h === `merges two hand classes: ${p.name}`)) });
}
// coverage of the recurring unplaced names and notes
const items = [...FROZEN.scoring.recurring_unplaced["instances (an instance matches when the compact form of one of its names contains the item)"], ...F2.coverage_extra].map(cmp);
const notes = FROZEN.scoring.recurring_unplaced["class-only notes (addressed when a proposal's evidence names the note)"];
const coverage = {};
for (const r of rows) {
  const Lg = L[r.graph];
  for (const it of items) {
    const insts = Lg.live.filter((i) => i.names.some((n) => cmp(n).includes(it)));
    if (!insts.length) continue;
    const p = r.props.find((q) => q.members.some((i) => insts.includes(i)) || (q.kind === "merge" && insts.some((i) => low(Lg.cls(i)) === q.source)));
    const how = p ? (p.kind === "new_subclass" || p.kind === "split" ? "new class" : p.kind) : "nothing";
    ((coverage[it] ??= {})[r.arm] ??= {})[how] = (coverage[it][r.arm][how] ?? 0) + 1;
  }
  for (const n of notes) {
    if (!Lg.classOnly.some((s) => s.note === n)) continue;
    const p = r.props.find((q) => JSON.stringify(q.raw).includes(n));
    const how = p ? (p.kind === "new_subclass" || p.kind === "split" ? "new class" : p.kind) : "nothing";
    ((coverage[n] ??= {})[r.arm] ??= {})[how] = (coverage[n][r.arm][how] ?? 0) + 1;
  }
}
// the table by arm
const ARMS = ["bare", "signals", "all", "research", "directed", "lookup"].filter((a) => passes.some((p) => p.arm === a));
const by = (set) => Object.fromEntries(ARMS.map((a) => { const rs = rows.filter((r) => r.arm === a && r.set === set); const props = rs.flatMap((r) => r.props); return [a, { passes: rs.length, usable: rs.filter((r) => r.usable).length, cut_off: rs.filter((r) => r.cut_off).length, no_proposal: rs.filter((r) => r.usable && !r.props.length).length, proposals: props.length, per_pass: +(props.length / Math.max(1, rs.length)).toFixed(1), harm: rs.reduce((x, r) => x + r.harm.length, 0), good: rs.reduce((x, r) => x + r.good.length, 0), harm_amended: rs.reduce((x, r) => x + r.harm2.length, 0), good_amended: rs.reduce((x, r) => x + r.good2.length, 0), fused_moved: rs.reduce((x, r) => x + r.fused_moved.length, 0), split_instance: rs.reduce((x, r) => x + r.split_instance.length, 0), table_shaped_a: rs.reduce((x, r) => x + r.table_shaped.length, 0), table_shaped_b: HANDB.filter((h) => h.arm === a && h.set === set && h.table_shaped).length, in_two_or_three_repeats: props.filter((p) => p.repeats >= 2).length, in_all_three: props.filter((p) => p.repeats === 3).length, by_kind: props.reduce((m, p) => ((m[p.kind] = (m[p.kind] ?? 0) + 1), m), {}) }]; }));
const med = (xs) => { const a = [...xs].sort((x, y) => x - y); return a.length ? a[a.length >> 1] : 0; };
const loadBy = Object.fromEntries(ARMS.map((a) => { const rs = rows.filter((r) => r.arm === a); return [a, { seconds_median: Math.round(med(rs.map((r) => r.ms ?? 0)) / 1000), seconds_largest: Math.round(Math.max(0, ...rs.map((r) => r.ms ?? 0)) / 1000), tokens_in_median: med(rs.map((r) => r.tokens_in ?? 0)), tokens_out_median: med(rs.map((r) => r.tokens_out ?? 0)), turns_median: med(rs.map((r) => r.turns ?? 1)), stopped_at_the_turn_cap: rs.filter((r) => /no answer within/.test(r.stopped ?? "")).length, failed: rs.filter((r) => r.stopped && !/no answer within/.test(r.stopped)).length }]; }));
const behaviour = (arm) => { const rsr = rows.filter((r) => r.arm === arm); return rsr.length ? { calls_per_pass_median: med(rsr.map((r) => r.read_calls.length)), calls_largest: Math.max(...rsr.map((r) => r.read_calls.length)), passes_with_no_call: rsr.filter((r) => !r.read_calls.length).length, calls_that_list_tables_or_columns: rsr.reduce((x, r) => x + r.read_calls.filter((c) => /describe_entities/.test(c.tool)).length, 0), passes_listing_tables_or_columns: rsr.filter((r) => r.read_calls.some((c) => /describe_entities/.test(c.tool))).length, refused_calls: rsr.reduce((x, r) => x + r.read_calls.filter((c) => c.error).length, 0), proposals: rsr.reduce((x, r) => x + r.props.length, 0), proposals_citing_the_sources: rsr.reduce((x, r) => x + r.props.filter((p) => String(p.raw.checked_in_sources ?? "").trim().length > 0).length, 0), lookup_names: arm === "lookup" ? rsr.flatMap((r) => r.read_calls.map((c) => String(c.args?.name ?? ""))).reduce((m, n) => ((m[n] = (m[n] ?? 0) + 1), m), {}) : undefined } : null; };
const rsr = rows.filter((r) => r.arm === "research");
const research = rsr.length ? { reads_per_pass_median: med(rsr.map((r) => r.read_calls.length)), reads_largest: Math.max(...rsr.map((r) => r.read_calls.length)), passes_with_no_read: rsr.filter((r) => !r.read_calls.length).length, describe_calls: rsr.reduce((x, r) => x + r.read_calls.filter((c) => /describe_entities/.test(c.tool)).length, 0), tables_read: rsr.flatMap((r) => r.read_calls.filter((c) => /read_records/.test(c.tool)).map((c) => String(c.args?.entity ?? "?"))).reduce((m, t) => ((m[t] = (m[t] ?? 0) + 1), m), {}), refused_reads: rsr.reduce((x, r) => x + r.read_calls.filter((c) => c.error).length, 0), proposals: rsr.reduce((x, r) => x + r.props.length, 0), proposals_citing_the_sources: rsr.reduce((x, r) => x + r.props.filter((p) => String(p.raw.checked_in_sources ?? "").trim().length > 0).length, 0) } : null;
const result = { behaviour: Object.fromEntries(["research", "directed", "lookup"].map((a) => [a, behaviour(a)])), table_shaped: rows.flatMap((r) => r.table_shaped.map((t) => ({ arm: r.arm, graph: r.graph, rep: r.rep, ...t }))), hand_b: HANDB, split_instances: rows.flatMap((r) => r.split_instance.map((x) => ({ arm: r.arm, graph: r.graph, rep: r.rep, ...x }))), fused_moved: rows.flatMap((r) => r.fused_moved.map((x) => `${r.graph} ${r.arm} ${r.rep}: ${x}`)), load: loadBy, research, table: { main: by("main"), secondary: by("secondary") }, coverage, rows: rows.map((r) => ({ ...r, props: r.props.map((p) => ({ kind: p.kind, name: p.name, target: p.target, source: p.source, members: p.members.map((i) => `${i.id} ${i.names[0]}`), evidence: p.evidence, repeats: p.repeats })) })), clusters: clusters.map((c) => ({ kind: c.rep.kind, name: c.rep.name, target: c.rep.target, source: c.rep.source ?? null, members: c.rep.members.map((i) => i.names[0]), members_are: c.rep.raw.members_are ?? (c.rep.raw.into ?? []).map?.((x) => x.members_are).join(" / ") ?? null, evidence: c.rep.evidence, passes: c.passes.length, by_arm: Object.fromEntries(ARMS.map((a) => [a, c.passes.filter((x) => x.arm === a).length])), graphs: [...new Set(c.passes.map((x) => x.graph))], harmful: c.passes.some((x) => x.harm) })).sort((a, b) => b.passes - a.passes) };
writeFileSync(new URL("./out/score2.json", import.meta.url), `${JSON.stringify(result, null, 1)}\n`);
const M = ["# Tree pass 2: scores (old arms from tree-pass, new arms directed and lookup; old and amended figures)", ""];
for (const set of ["main", "secondary"]) {
  M.push(`## ${set} graphs`, "", `| | ${ARMS.join(" | ")} |`, `|---|${ARMS.map(() => "--:").join("|")}|`);
  for (const k of ["passes", "usable", "cut_off", "no_proposal", "proposals", "per_pass", "harm", "harm_amended", "fused_moved", "good", "good_amended", "split_instance", "table_shaped_a", "table_shaped_b", "in_two_or_three_repeats", "in_all_three"]) M.push(`| ${k.replace(/_/g, " ")} | ${ARMS.map((a) => result.table[set][a][k]).join(" | ")} |`);
  M.push(`| by kind | ${ARMS.map((a) => Object.entries(result.table[set][a].by_kind).map(([k, n]) => `${k} ${n}`).join(", ")).join(" | ")} |`, "");
}
M.push("## Load per pass, by arm", "", `| | ${ARMS.join(" | ")} |`, `|---|${ARMS.map(() => "--:").join("|")}|`);
for (const k of ["seconds_median", "seconds_largest", "tokens_in_median", "tokens_out_median", "turns_median", "stopped_at_the_turn_cap", "failed"]) M.push(`| ${k.replace(/_/g, " ")} | ${ARMS.map((a) => loadBy[a][k]).join(" | ")} |`);
for (const [a, b] of Object.entries(result.behaviour)) if (b) M.push("", `## Research behaviour: ${a}`, "", ...Object.entries(b).filter(([, v]) => v !== undefined).map(([k, v]) => `- ${k.replace(/_/g, " ")}: ${typeof v === "object" ? JSON.stringify(v) : v}`));
M.push("", "## Table-shaped classes", "", "Test a (by code):", ...result.table_shaped.map((t) => `- ${t.arm} ${t.graph} ${t.rep}: "${t.name}" under ${t.under}; words: ${t.words.join(", ")}`), "", "Test b (read by hand, out/hand-b.json):", ...HANDB.filter((h) => h.table_shaped).map((h) => `- ${h.arm} ${h.graph} ${h.rep}: "${h.name}": ${h.reason}`));
M.push("", "## split_instance proposals", "", ...result.split_instances.map((x) => `- ${x.arm} ${x.graph} ${x.rep}: ${x.id} ${JSON.stringify(x.name)}: ${x.fused ? `fused (${x.rows.join(" + ")}), good` : "not fused, harm"}`), "", "## Fused nodes moved", "", ...result.fused_moved.map((x) => `- ${x}`));
M.push("", "## Coverage of the recurring unplaced names and notes (passes, by arm: how)", "");
for (const [it, v] of Object.entries(coverage)) M.push(`- ${it}: ${ARMS.map((a) => `${a} ${Object.entries(v[a] ?? {}).map(([h, n]) => `${h} ${n}`).join(", ") || "-"}`).join(" | ")}`);
M.push("", "## Harm, every case", "", ...rows.flatMap((r) => r.harm.map((h) => `- ${r.graph} ${r.arm} ${r.rep}: ${h}`)), "", "## Good, every case", "", ...rows.flatMap((r) => r.good.map((h) => `- ${r.graph} ${r.arm} ${r.rep}: ${h}`)), "", "## Distinct proposals, most passes first", "");
for (const c of result.clusters) M.push(`- [${c.passes} passes: ${ARMS.map((a) => `${a} ${c.by_arm[a]}`).join(", ")}; ${c.graphs.length} graph${c.graphs.length > 1 ? "s" : ""}${c.harmful ? "; HARM" : ""}] ${c.kind} ${c.name}${c.kind === "new_subclass" ? ` under ${c.target.join(", ")}` : ""}${c.members.length ? `: ${c.members.join(", ")}` : ""}${c.members_are ? ` (members are: ${c.members_are})` : ""}. Evidence: ${String(c.evidence).slice(0, 300)}`);
M.push("", "## Passes with no usable answer", "", ...rows.filter((r) => !r.usable).map((r) => `- ${r.graph} ${r.arm} ${r.rep}: ${r.error ?? "no JSON"}${r.cut_off ? " (cut off)" : ""}`));
writeFileSync(new URL("./out/score2.md", import.meta.url), `${M.join("\n")}\n`);
console.log(M.slice(0, 40).join("\n"));
