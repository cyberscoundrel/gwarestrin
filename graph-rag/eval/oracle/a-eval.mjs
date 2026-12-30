#!/usr/bin/env node
// Part A, the sweep: offline over the stored scores (runs/A/scores-*.json). No model is called.
//   node graph-rag/eval/oracle/a-eval.mjs      writes runs/A/summary.md, runs/A/summary.json, runs/A/chosen.json
//
// For each tree and scorer, each of the four descent variants at each threshold: how often every expected class of a
// record is among the classes reached, how many classes are reached, how many scoring calls a note costs. The
// variant and threshold for the end-to-end runs are chosen on the first 22 records only, by the rule frozen in
// hand-rulings.json; the other 46 are the held-out figure.
import { existsSync, writeFileSync } from "node:fs";
import { THRESHOLDS, VARIANTS, descend, treeOf } from "./descent.mjs";
import { HERE, readJson } from "./lib.mjs";

const keys = readJson("keys/keys.json").records;
// a call's cost: what the decision model reported, or for GLM its tokens at list price (dollars a million in / out)
const costOf = (c) => c?.cost ?? (c?.tokens ? (c.tokens.in * 0.0399 + c.tokens.out * 0.0784) / 1e6 : 0);
const ARMS = [
  { id: "A", tree: "hand", scorer: "jev", label: "A: the hand tree (19 classes), the decision model" },
  { id: "A2", tree: "c2", scorer: "jev", label: "A2: run C-2's tree (32 classes), the decision model" },
  { id: "A-glm-rating", tree: "hand", scorer: "rating", label: "comparison: the hand tree, GLM 5.3 Flash rating 0 to 10" },
  { id: "A-glm-pyes", tree: "hand", scorer: "pyes", label: "comparison: the hand tree, GLM 5.3 Flash P(yes)" },
].filter((a) => existsSync(new URL(`runs/A/scores-${a.tree}-${a.scorer}.json`, HERE)));
const mean = (xs) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : 0);
const median = (xs) => (xs.length ? [...xs].sort((x, y) => x - y)[xs.length >> 1] : 0);
const r2 = (x) => Math.round(x * 100) / 100;

const out = [];
for (const arm of ARMS) {
  const S = readJson(`runs/A/scores-${arm.tree}-${arm.scorer}.json`);
  const classes = readJson(arm.tree === "hand" ? "model/classes.json" : "model/tree-c2.json").classes;
  const tree = treeOf(classes);
  const backed = new Set(classes.filter((c) => c.represented_in || c.table).map((c) => c.name));
  const settings = [];
  for (const variant of VARIANTS) {
    for (const threshold of THRESHOLDS[arm.scorer]) {
      const per = [];
      for (const k of keys) {
        const t = S.table[k.note];
        const d = await descend({ tree, variant, threshold, score: (name, text) => t[`${name}|${text}`]?.score ?? -1 });
        const reached = new Set(d.reached);
        const hit = k.expected_classes.filter((alts) => alts.some((c) => reached.has(c)));
        per.push({ note: k.note, first22: k.first22, expected: k.expected_classes.length, hit: hit.length, missed: k.expected_classes.filter((alts) => !alts.some((c) => reached.has(c))).map((x) => x.join(" or ")), reached: d.reached.length, backed: d.reached.filter((c) => backed.has(c)).length, calls: d.calls, call_ms: Object.keys(d.scores).reduce((s, cell) => s + (t[cell]?.ms ?? 0), 0), cost: Object.keys(d.scores).reduce((s, cell) => s + costOf(t[cell]), 0) });
      }
      const part = (rows) => {
        const withKey = rows.filter((r) => r.expected);
        return { records: rows.length, with_key: withKey.length, all_reached: withKey.filter((r) => r.hit === r.expected).length, expected: withKey.reduce((s, r) => s + r.expected, 0), hit: withKey.reduce((s, r) => s + r.hit, 0), mean_reached: r2(mean(rows.map((r) => r.reached))), mean_backed: r2(mean(rows.map((r) => r.backed))), mean_calls: r2(mean(rows.map((r) => r.calls))), mean_call_ms: Math.round(mean(rows.map((r) => r.call_ms))), mean_cost: Number(mean(rows.map((r) => r.cost)).toFixed(6)) };
      };
      settings.push({ variant, threshold, first22: part(per.filter((r) => r.first22)), heldout: part(per.filter((r) => !r.first22)), all: part(per), misses_heldout: per.filter((r) => !r.first22 && r.hit < r.expected).map((r) => `${r.note}: ${r.missed.join(", ")}`), misses_first22: per.filter((r) => r.first22 && r.hit < r.expected).map((r) => `${r.note}: ${r.missed.join(", ")}`) });
    }
  }
  const cells = Object.values(S.table).flatMap((t) => Object.values(t)).filter((c) => c.score !== null);
  out.push({ ...arm, classes: classes.length, no_description: classes.filter((c) => !c.description).length, depth: Math.max(...classes.map((c) => { let d = 1; let p = c; while (p.parents.length) { p = tree.by.get(p.parents[0]); d++; } return d; })), texts_per_note: S.texts_per_note, cells: cells.length, failed: S.failed, call_ms_median: median(cells.map((c) => c.ms)), cost_per_call: Number(mean(cells.map(costOf)).toFixed(7)), total_cost: Number(cells.reduce((s, c) => s + costOf(c), 0).toFixed(4)), wall_s: Math.round((S.wall_ms ?? 0) / 1000), how: cells.reduce((m, c) => ((m[c.how] = (m[c.how] ?? 0) + 1), m), {}), retried: cells.filter((c) => c.calls > 1).length, score_spread: { at_or_below_0_05: cells.filter((c) => c.score <= (arm.scorer === "rating" ? 0 : 0.05)).length, at_or_above_0_95: cells.filter((c) => c.score >= (arm.scorer === "rating" ? 10 : 0.95)).length, between: cells.filter((c) => (arm.scorer === "rating" ? c.score > 0 && c.score < 10 : c.score > 0.05 && c.score < 0.95)).length }, settings });
}

// the choice, by the frozen rule, on arm A's first 22 only
const A = out.find((a) => a.id === "A");
let chosen = null;
if (A) {
  const order = (s) => VARIANTS.indexOf(s.variant);
  const best = Math.max(...A.settings.map((s) => s.first22.all_reached));
  const eligible = A.settings.filter((s) => s.first22.all_reached === best);
  eligible.sort((x, y) => x.first22.mean_reached - y.first22.mean_reached || x.first22.mean_calls - y.first22.mean_calls || y.threshold - x.threshold || order(x) - order(y));
  const c = eligible[0];
  chosen = { tree: "hand", scorer: "jev", variant: c.variant, threshold: c.threshold, rule: readJson("hand-rulings.json").descent_choice_rule.rule, first22: c.first22, heldout: c.heldout, eligible: eligible.length, misses_first22: c.misses_first22, misses_heldout: c.misses_heldout };
  writeFileSync(new URL("runs/A/chosen.json", HERE), `${JSON.stringify(chosen, null, 1)}\n`);
}

const L = ["# Part A: descent, offline", ""];
if (chosen) L.push(`Chosen for the end-to-end runs, on the first 22 records only: **${chosen.variant} at ${chosen.threshold}** (${chosen.eligible} settings tied on first-22 coverage before the tie-breaks). First 22: every expected class reached for ${chosen.first22.all_reached} of ${chosen.first22.with_key} records, ${chosen.first22.mean_reached} classes reached and ${chosen.first22.mean_calls} calls a note. Held-out 46: ${chosen.heldout.all_reached} of ${chosen.heldout.with_key}, ${chosen.heldout.mean_reached} classes, ${chosen.heldout.mean_calls} calls.`, "");
for (const a of out) {
  L.push(`## ${a.label}`, "");
  L.push(`${a.classes} classes, ${a.depth} levels deep, ${a.no_description} scored on the name alone (no description). ${a.cells} scores (${a.failed} failed), ${a.texts_per_note} a note. Median call ${a.call_ms_median} ms; cost per call $${a.cost_per_call}; ${a.retried} needed more than one call; how the score was read: ${JSON.stringify(a.how)}. Scores at or below ${a.scorer === "rating" ? 0 : 0.05}: ${a.score_spread.at_or_below_0_05}; at or above ${a.scorer === "rating" ? 10 : 0.95}: ${a.score_spread.at_or_above_0_95}; in between: ${a.score_spread.between}.`, "");
  L.push("| variant | threshold | first 22: every expected class reached | held-out 46: every expected class reached | held-out: expected classes reached, one by one | classes reached a note (first 22 / held-out) | table-backed classes reached (held-out) | scoring calls a note (first 22 / held-out) |", "|---|--:|--:|--:|--:|--:|--:|--:|");
  for (const s of a.settings) {
    const mark = chosen && a.id === "A" && s.variant === chosen.variant && s.threshold === chosen.threshold ? " **(chosen)**" : "";
    L.push(`| ${s.variant}${mark} | ${s.threshold} | ${s.first22.all_reached} of ${s.first22.with_key} | ${s.heldout.all_reached} of ${s.heldout.with_key} | ${s.heldout.hit} of ${s.heldout.expected} | ${s.first22.mean_reached} / ${s.heldout.mean_reached} | ${s.heldout.mean_backed} | ${s.first22.mean_calls} / ${s.heldout.mean_calls} |`);
  }
  L.push("");
}
if (chosen) {
  L.push("## The chosen setting's misses", "", "First 22:", "", ...(chosen.misses_first22.length ? chosen.misses_first22.map((m) => `- ${m}`) : ["- none"]), "", "Held-out 46:", "", ...(chosen.misses_heldout.length ? chosen.misses_heldout.map((m) => `- ${m}`) : ["- none"]), "");
  // the same setting on the other arms, side by side
  L.push("## The chosen variant and threshold on each arm", "", "| arm | first 22 | held-out 46 | held-out, one by one | classes reached (held-out) | calls a note (held-out) | call time a note, summed (held-out) | cost a note (held-out) |", "|---|--:|--:|--:|--:|--:|--:|--:|");
  for (const a of out) {
    const s = a.settings.find((x) => x.variant === chosen.variant && x.threshold === chosen.threshold);
    if (s) L.push(`| ${a.label} | ${s.first22.all_reached} of ${s.first22.with_key} | ${s.heldout.all_reached} of ${s.heldout.with_key} | ${s.heldout.hit} of ${s.heldout.expected} | ${s.heldout.mean_reached} | ${s.heldout.mean_calls} | ${s.heldout.mean_call_ms} ms | $${s.heldout.mean_cost} |`);
  }
  L.push("");
}
// a compact view for the report: the held-out 46 at three thresholds, each cell "records with every expected class
// reached; classes reached a note; scoring calls a note"
L.push("## Compact: the held-out 46 records at three thresholds", "", "Each cell: records with every expected class reached (of those with a key); classes reached a note; scoring calls a note.", "");
for (const a of out) {
  const ts = a.scorer === "rating" ? [1, 5, 8] : [0.05, 0.25, 0.5];
  L.push(`| ${a.label} | at ${ts[0]} | at ${ts[1]} | at ${ts[2]} |`, "|---|--:|--:|--:|");
  for (const v of VARIANTS) L.push(`| ${v} | ${ts.map((t) => { const s = a.settings.find((x) => x.variant === v && x.threshold === t).heldout; return `${s.all_reached} of ${s.with_key}; ${s.mean_reached}; ${s.mean_calls}`; }).join(" | ")} |`);
  L.push("");
}
L.push("## What each arm's scoring cost", "", "| arm | scores | median call | cost a call | all scores | wall seconds (side by side) |", "|---|--:|--:|--:|--:|--:|");
for (const a of out) L.push(`| ${a.label} | ${a.cells} | ${a.call_ms_median} ms | $${a.cost_per_call} | $${a.total_cost} | ${a.wall_s} |`);
L.push("");
writeFileSync(new URL("runs/A/summary.md", HERE), `${L.join("\n")}\n`);
writeFileSync(new URL("runs/A/summary.json", HERE), `${JSON.stringify({ chosen, arms: out }, null, 1)}\n`);
console.log(L.slice(0, 6).join("\n"));
for (const a of out) console.log(`${a.id}: ${a.cells} scores, median ${a.call_ms_median} ms, in-between scores ${a.score_spread.between}`);
