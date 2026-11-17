#!/usr/bin/env node
// Probe 3's scores, recomputed from a run's results.json.   node p3-score.mjs runs/p3-full-1 [more run dirs]
import { readFileSync, writeFileSync } from "node:fs";

const pct = (x, n) => (n ? `${x} of ${n} (${Math.round((100 * x) / n)}%)` : "n/a");
const median = (xs) => [...xs].sort((x, y) => x - y)[Math.floor(xs.length / 2)];

export function score(dir) {
  const r = JSON.parse(readFileSync(`${dir}/results.json`, "utf8"));
  const ans = r.questions.filter((q) => q.answerable);
  const none = r.questions.filter((q) => !q.answerable);
  const single = ans.filter((q) => q.tables.length === 1);
  const pair = ans.filter((q) => q.tables.length === 2);
  const inTop = (q, k) => q.tables.filter((t) => q.top10.slice(0, k).some((s) => s.real && s.name === t));
  const chosenRight = (q) => q.tables.filter((t) => (q.chosen ?? []).includes(t));
  const hasChoice = r.questions.some((q) => q.chosen !== undefined);
  const a = {
    all_top3: ans.filter((q) => inTop(q, 3).length === q.tables.length).length,
    single_top3: single.filter((q) => inTop(q, 3).length === 1).length,
    single_top1: single.filter((q) => inTop(q, 1).length === 1).length,
    pair_both_top3: pair.filter((q) => inTop(q, 3).length === 2).length,
    pair_one_top3: pair.filter((q) => inTop(q, 3).length === 1).length,
    tables_top3: ans.reduce((n, q) => n + inTop(q, 3).length, 0),
    all_top10: ans.filter((q) => inTop(q, 10).length === q.tables.length).length,
    single_top10: single.filter((q) => inTop(q, 10).length === 1).length,
    pair_both_top10: pair.filter((q) => inTop(q, 10).length === 2).length,
    tables_top10: ans.reduce((n, q) => n + inTop(q, 10).length, 0),
    tables: ans.reduce((n, q) => n + q.tables.length, 0),
    top1_sim_answerable_median: median(ans.map((q) => q.top10[0].sim)),
    top1_sim_none_median: median(none.map((q) => q.top10[0].sim)),
    top1_sim_none_max: Math.max(...none.map((q) => q.top10[0].sim)),
    top1_sim_answerable_min: Math.min(...ans.map((q) => q.top10[0].sim)),
    misses: ans.filter((q) => inTop(q, 3).length < q.tables.length).map((q) => ({ id: q.id, ask: q.ask, expected: q.tables, missing: q.tables.filter((t) => !inTop(q, 3).includes(t)), rank: q.rank, got: q.top10.slice(0, 3).map((s) => `${s.name}${s.real ? "" : " (decoy)"} ${s.sim}`) })),
  };
  let b = null;
  if (hasChoice) {
    b = {
      all_right: ans.filter((q) => chosenRight(q).length === q.tables.length).length,
      exact: ans.filter((q) => q.chosen && chosenRight(q).length === q.tables.length && q.chosen.length === q.tables.length).length,
      single_right: single.filter((q) => chosenRight(q).length === 1).length,
      pair_both: pair.filter((q) => chosenRight(q).length === 2).length,
      pair_one: pair.filter((q) => chosenRight(q).length === 1).length,
      tables_right: ans.reduce((n, q) => n + chosenRight(q).length, 0),
      chose_none_on_answerable: ans.filter((q) => q.chosen && q.chosen.length === 0).length,
      chose_a_decoy_on_answerable: ans.filter((q) => (q.chosen ?? []).some((c) => !r.questions.length || !["Customer", "Vendor", "Employee", "Work_Center", "Equipment", "Material", "Sales_Order", "Job", "Job_Operation", "Time_Punch", "Purchase_Order", "Maintenance"].includes(c))).length,
      unusable: r.questions.filter((q) => q.chosen === null).length,
      false_returns: none.filter((q) => (q.chosen ?? []).length > 0).length,
      false_return_list: none.filter((q) => (q.chosen ?? []).length > 0).map((q) => ({ id: q.id, ask: q.ask, chosen: q.chosen })),
      // of the misses, how many could not have been right because the node was not among the ten
      misses: ans.filter((q) => chosenRight(q).length < q.tables.length).map((q) => ({ id: q.id, ask: q.ask, expected: q.tables, chosen: q.chosen, not_in_ten: q.tables.filter((t) => !inTop(q, 10).includes(t)) })),
      calls: r.stats?.calls ?? null,
      retries: r.stats?.retries ?? null,
      tokens: { in: r.stats?.input ?? 0, out: r.stats?.output ?? 0 },
      choose_s: Math.round((r.choose_ms ?? 0) / 1000),
    };
  }
  // the diagnostic run (p3-run.mjs --from all) used no embedding search: its (a) rows mean nothing and are left out
  const fromAll = /all114/.test(dir);
  if (fromAll && b) for (const m of b.misses) m.not_in_ten = [];
  return { dir, fromAll, variant: r.variant, rep: r.rep, nodes: r.nodes, real: r.real, answerable: ans.length, single: single.length, pair: pair.length, none: none.length, a, b };
}

export function markdown(s) {
  const L = [];
  L.push(`### ${s.dir.split("/").pop()} (embedded text: ${s.variant}; ${s.nodes} nodes, ${s.real} real)`, "");
  L.push("| measure | result |", "|---|---|");
  if (s.fromAll) L.push("| note | a diagnostic, not one of the two methods: no embedding search; the one call chose from all the nodes, each shown by its name and Holds paragraph. The (a) rows are left out, and the (b) rows below are this diagnostic |");
  if (!s.fromAll) L.push(`| (a) every expected node in the top 3 | ${pct(s.a.all_top3, s.answerable)} |`);
  if (!s.fromAll) L.push(`| (a) one-table questions: node in the top 3 | ${pct(s.a.single_top3, s.single)} (first place: ${s.a.single_top1}) |`);
  if (!s.fromAll) L.push(`| (a) two-table questions: both in the top 3 | ${pct(s.a.pair_both_top3, s.pair)} (one of the two: ${s.a.pair_one_top3}) |`);
  if (!s.fromAll) L.push(`| (a) expected nodes in the top 3, counted one by one | ${pct(s.a.tables_top3, s.a.tables)} |`);
  if (!s.fromAll) L.push(`| (a) every expected node in the top 10 (the ceiling for b) | ${pct(s.a.all_top10, s.answerable)}; one-table ${s.a.single_top10} of ${s.single}; both of two ${s.a.pair_both_top10} of ${s.pair} |`);
  if (!s.fromAll) L.push(`| (a) false returns on the ${s.none} | ${s.none} of ${s.none} by construction: a top 3 always returns three nodes. Nearest node's similarity: median ${s.a.top1_sim_none_median} on these against ${s.a.top1_sim_answerable_median} on answerable questions (highest here ${s.a.top1_sim_none_max}, lowest there ${s.a.top1_sim_answerable_min}) |`);
  if (s.b) {
    L.push(`| (b) every expected node chosen | ${pct(s.b.all_right, s.answerable)} (exactly the expected set and nothing else: ${s.b.exact}) |`);
    L.push(`| (b) one-table questions: node chosen | ${pct(s.b.single_right, s.single)} |`);
    L.push(`| (b) two-table questions: both chosen | ${pct(s.b.pair_both, s.pair)} (one of the two: ${s.b.pair_one}) |`);
    L.push(`| (b) answerable questions where it chose none | ${s.b.chose_none_on_answerable} |`);
    L.push(`| (b) answerable questions where it chose a decoy | ${s.b.chose_a_decoy_on_answerable} |`);
    L.push(`| (b) false returns on the ${s.none} | ${pct(s.b.false_returns, s.none)} |`);
    L.push(`| (b) model calls, asked again, seconds | ${s.b.calls}, ${s.b.retries}, ${s.b.choose_s} |`);
  }
  if (!s.fromAll) L.push("", "Misses of (a), with the top 3 returned instead (and the place of each expected node in the whole ranking):", "");
  for (const m of s.fromAll ? [] : s.a.misses) L.push(`- ${m.id} "${m.ask}" expects ${m.expected.join(" + ")}; missing ${m.missing.map((t) => `${t} (place ${m.rank[t]})`).join(", ")}; got ${m.got.join("; ")}`);
  if (s.b) {
    L.push("", "Misses of (b):", "");
    for (const m of s.b.misses) L.push(`- ${m.id} "${m.ask}" expects ${m.expected.join(" + ")}; chose ${m.chosen ? m.chosen.join(", ") || "none" : "no usable answer"}${m.not_in_ten.length ? `; not among the ten: ${m.not_in_ten.join(", ")}` : ""}`);
    L.push("", "False returns of (b):", "");
    for (const m of s.b.false_return_list) L.push(`- ${m.id} "${m.ask}": chose ${m.chosen.join(", ")}`);
  }
  return `${L.join("\n")}\n`;
}

if (process.argv[2]) {
  for (const dir of process.argv.slice(2)) {
    const s = score(dir.replace(/\/$/, ""));
    writeFileSync(`${s.dir}/score.json`, `${JSON.stringify(s, null, 1)}\n`);
    writeFileSync(`${s.dir}/score.md`, markdown(s));
    console.log(markdown(s));
  }
}
