#!/usr/bin/env node
// Probe 3, round two: scores, recomputed from the runs' results.json.
//   node p3r2-score.mjs      (reads runs/p3r2-heldout-1, -2 and runs/p3r2-round1-1, -2; writes runs/p3r2-summary.md and .json)
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const HERE = new URL("./", import.meta.url);
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const REAL = new Set(["Customer", "Vendor", "Employee", "Work_Center", "Equipment", "Material", "Sales_Order", "Job", "Job_Operation", "Time_Punch", "Purchase_Order", "Maintenance"]);
const PRICE = { in: 0.0399, out: 0.0784 };
const mean = (xs) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : 0);
const median = (xs) => (xs.length ? [...xs].sort((x, y) => x - y)[Math.floor(xs.length / 2)] : 0);
const r2 = (x) => Math.round(x * 100) / 100;
const pct = (x, n) => (n ? `${x} of ${n} (${Math.round((100 * x) / n)}%)` : "n/a");

function score(dir) {
  const R = read(`${dir}/results.json`);
  const ans = R.questions.filter((q) => q.answerable);
  const none = R.questions.filter((q) => !q.answerable);
  const single = ans.filter((q) => q.tables.length === 1);
  const pair = ans.filter((q) => q.tables.length === 2);
  const got = (q) => q.tables.filter((t) => (q.chosen ?? []).includes(t));
  const extras = (q) => (q.chosen ?? []).filter((c) => !q.tables.includes(c));
  const right = ans.filter((q) => got(q).length === q.tables.length);
  const tin = R.questions.reduce((s, q) => s + q.tokens.in, 0);
  const tout = R.questions.reduce((s, q) => s + q.tokens.out, 0);
  const dist = {};
  for (const q of ans) dist[(q.chosen ?? []).length] = (dist[(q.chosen ?? []).length] ?? 0) + 1;
  return {
    dir, set: R.set, rep: R.rep, nodes: R.nodes,
    answerable: ans.length, single: single.length, pair: pair.length, none: none.length,
    all_right: right.length,
    exact: right.filter((q) => q.chosen.length === q.tables.length).length,
    single_right: single.filter((q) => got(q).length === 1).length,
    pair_both: pair.filter((q) => got(q).length === 2).length,
    pair_one: pair.filter((q) => got(q).length === 1).length,
    chose_none_on_answerable: ans.filter((q) => q.chosen && q.chosen.length === 0).length,
    unusable: R.questions.filter((q) => q.chosen === null).length,
    // extra nodes chosen beside the right ones: on the questions where every expected node was chosen
    right_with_extras: right.filter((q) => extras(q).length > 0).length,
    extra_nodes_on_right: right.reduce((s, q) => s + extras(q).length, 0),
    // and over all answerable questions
    extra_nodes: ans.reduce((s, q) => s + extras(q).length, 0),
    extra_nodes_per_question: r2(mean(ans.map((q) => extras(q).length))),
    extra_decoys: ans.reduce((s, q) => s + extras(q).filter((c) => !REAL.has(c)).length, 0),
    extra_real: ans.reduce((s, q) => s + extras(q).filter((c) => REAL.has(c)).length, 0),
    questions_with_a_decoy: ans.filter((q) => (q.chosen ?? []).some((c) => !REAL.has(c))).length,
    nodes_per_question: r2(mean(ans.map((q) => (q.chosen ?? []).length))),
    nodes_per_question_dist: dist,
    most_nodes: Math.max(...ans.map((q) => (q.chosen ?? []).length)),
    false_returns: none.filter((q) => (q.chosen ?? []).length > 0).length,
    false_return_list: none.filter((q) => (q.chosen ?? []).length > 0).map((q) => `${q.id} "${q.ask}": chose ${q.chosen.join(", ")}`),
    misses: ans.filter((q) => got(q).length < q.tables.length).map((q) => `${q.id} "${q.ask}" expects ${q.tables.join(" + ")}; chose ${q.chosen ? q.chosen.join(", ") || "none" : "no usable answer"}`),
    extras_list: ans.filter((q) => extras(q).length > 0).map((q) => `${q.id} "${q.ask}" expects ${q.tables.join(" + ")}; also chose ${extras(q).map((c) => `${c}${REAL.has(c) ? "" : " (decoy)"}`).join(", ")}`),
    calls: R.stats.calls, asked_again: R.stats.retries,
    // from the run's totals: a question's own `calls` in results.json is over-counted when questions run side by side
    // (catalogue-r2.mjs pick reads a counter the other questions share), so it is not used
    tokens_in_per_question: Math.round(tin / R.questions.length),
    tokens: { in: tin, out: tout },
    cost_list_price: Number(((tin * PRICE.in + tout * PRICE.out) / 1e6).toFixed(4)),
    seconds_per_question: { mean: r2(mean(R.questions.map((q) => q.ms / 1000))), median: r2(median(R.questions.map((q) => q.ms / 1000))), slowest: r2(Math.max(...R.questions.map((q) => q.ms / 1000))) },
    wall_s: Math.round(R.wall_ms / 1000),
  };
}

const DIRS = ["heldout-1", "heldout-2", "round1-1", "round1-2"].map((d) => `runs/p3r2-${d}`).filter((d) => existsSync(new URL(`${d}/results.json`, HERE)));
const S = DIRS.map(score);
const L = ["# Probe 3, round two: scores", "", "No embedding search: one GLM call per question picks from the catalogue of all 114 source nodes (name and Holds paragraph).", ""];
L.push(`| | ${S.map((s) => `${s.set === "heldout" ? "held-out" : "round one's questions"}, run ${s.rep}`).join(" | ")} |`, `|---|${S.map(() => "--:").join("|")}|`);
const row = (label, f) => L.push(`| ${label} | ${S.map(f).join(" | ")} |`);
row("Answerable questions (one table, two tables); no-source questions", (s) => `${s.answerable} (${s.single}, ${s.pair}); ${s.none}`);
row("Every expected node chosen (pass mark 95%)", (s) => pct(s.all_right, s.answerable));
row("exactly the expected nodes and no other", (s) => s.exact);
row("One-table questions: node chosen", (s) => pct(s.single_right, s.single));
row("Two-table questions: both chosen", (s) => `${pct(s.pair_both, s.pair)}; one of the two: ${s.pair_one}`);
row("Answerable questions where it chose none", (s) => s.chose_none_on_answerable);
row("Right answers that also carry extra nodes: questions, extra nodes", (s) => `${s.right_with_extras}, ${s.extra_nodes_on_right}`);
row("Extra nodes over all answerable questions: count (real, decoy), mean per question", (s) => `${s.extra_nodes} (${s.extra_real}, ${s.extra_decoys}), ${s.extra_nodes_per_question}`);
row("Answerable questions where a decoy was chosen", (s) => s.questions_with_a_decoy);
row("Nodes chosen per answerable question: mean, most", (s) => `${s.nodes_per_question}, ${s.most_nodes}`);
row("how many questions got 0 / 1 / 2 / 3 / 4 or more nodes", (s) => `${s.nodes_per_question_dist[0] ?? 0} / ${s.nodes_per_question_dist[1] ?? 0} / ${s.nodes_per_question_dist[2] ?? 0} / ${s.nodes_per_question_dist[3] ?? 0} / ${Object.entries(s.nodes_per_question_dist).filter(([k]) => Number(k) >= 4).reduce((n, [, v]) => n + v, 0)}`);
row("False returns on the no-source questions", (s) => pct(s.false_returns, s.none));
row("No usable answer", (s) => s.unusable);
row("Model calls; asked again", (s) => `${s.calls}; ${s.asked_again}`);
row("Tokens in per question", (s) => s.tokens_in_per_question);
row("Seconds per question: mean, median, slowest", (s) => `${s.seconds_per_question.mean}, ${s.seconds_per_question.median}, ${s.seconds_per_question.slowest}`);
row("Tokens in / out; cost at list price", (s) => `${s.tokens.in} / ${s.tokens.out}; $${s.cost_list_price}`);
L.push("");
for (const s of S) {
  L.push(`## ${s.set === "heldout" ? "Held-out questions" : "Round one's questions"}, run ${s.rep}`, "");
  const list = (title, xs) => (L.push(`${title} (${xs.length}):`, ""), xs.length ? xs.forEach((x) => L.push(`- ${x}`)) : L.push("- none"), L.push(""));
  list("Misses", s.misses);
  list("False returns", s.false_return_list);
  list("Extra nodes chosen", s.extras_list);
}
writeFileSync(new URL("runs/p3r2-summary.md", HERE), `${L.join("\n")}\n`);
writeFileSync(new URL("runs/p3r2-summary.json", HERE), `${JSON.stringify(S, null, 1)}\n`);
console.log(L.join("\n"));
