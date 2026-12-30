#!/usr/bin/env node
// Part A, the sweep: offline over runs/A/scores.json. No model is called.
//   node a-eval.mjs      writes runs/A/summary.md, runs/A/summary.json and runs/A/chosen.json
// The threshold and the question text are chosen on the tuning half by the rule frozen in hand-rulings.json; every
// figure reported for the choice is from the held-out half.
import { writeFileSync } from "node:fs";
import { ORACLE_TEXTS, ORACLE_THRESHOLDS } from "./jev.mjs";
import { HERE, readJson } from "./lib.mjs";

const { cases } = readJson("keys/a-cases.json");
const S = readJson("runs/A/scores.json");
const ORACLES = ["production", "people", "trade"];
const median = (xs) => (xs.length ? [...xs].sort((x, y) => x - y)[xs.length >> 1] : null);
const scoresOf = (c, text) => Object.fromEntries(ORACLES.map((o) => [o, S.table[c.id][`${text}|${o}`].score]));

function measure(rows, text, t) {
  const row = rows.filter((c) => c.label === "row");
  const nis = rows.filter((c) => c.label === "not in source");
  const go = rows.filter((c) => c.label === "graph only");
  const over = (c) => ORACLES.filter((o) => scoresOf(c, text)[o] >= t);
  const right = row.filter((c) => over(c).includes(c.oracle));
  const noWrong = row.filter((c) => over(c).every((o) => o === c.oracle));
  const exact = row.filter((c) => over(c).length === 1 && over(c)[0] === c.oracle);
  return {
    text, threshold: t,
    row: row.length, right_clears: right.length, others_stay_under: noWrong.length, exactly_right: exact.length,
    wrong_oracles_related: row.reduce((s, c) => s + over(c).filter((o) => o !== c.oracle).length, 0),
    not_in_source: nis.length,
    nis_class_oracle_clears: nis.filter((c) => c.class_oracle && over(c).includes(c.class_oracle)).length,
    nis_any_clears: nis.filter((c) => over(c).length).length,
    nis_none: nis.filter((c) => !over(c).length).length,
    nis_median_top: median(nis.map((c) => Math.max(...Object.values(scoresOf(c, text))))),
    graph_only: go.length, go_none: go.filter((c) => !over(c).length).length, go_any: go.filter((c) => over(c).length).length,
    go_median_top: median(go.map((c) => Math.max(...Object.values(scoresOf(c, text))))),
    row_median_right: median(row.map((c) => scoresOf(c, text)[c.oracle])),
    row_median_best_wrong: median(row.map((c) => Math.max(...ORACLES.filter((o) => o !== c.oracle).map((o) => scoresOf(c, text)[o])))),
    // the objective of the choice: cases whose true oracle is known and whose relationships come out exactly right
    objective: exact.length + go.filter((c) => !over(c).length).length,
    objective_of: row.length + go.length,
    misses: [...row.filter((c) => !exact.includes(c)).map((c) => `${c.note} ${JSON.stringify(c.name)} (${c.class}): true ${c.oracle}; scores ${ORACLES.map((o) => `${o} ${scoresOf(c, text)[o]}`).join(", ")}`), ...go.filter((c) => over(c).length).map((c) => `${c.note} ${JSON.stringify(c.name)} (${c.class}): graph only; scores ${ORACLES.map((o) => `${o} ${scoresOf(c, text)[o]}`).join(", ")}`)],
    nis_list: nis.map((c) => `${c.note} ${JSON.stringify(c.name)} (${c.class}): ${ORACLES.map((o) => `${o} ${scoresOf(c, text)[o]}`).join(", ")}`),
  };
}
const tune = cases.filter((c) => c.half === "tune");
const held = cases.filter((c) => c.half === "held out");
const settings = ORACLE_TEXTS.flatMap((text) => ORACLE_THRESHOLDS.map((t) => ({ text, threshold: t, tune: measure(tune, text, t), held: measure(held, text, t) })));
const best = Math.max(...settings.map((s) => s.tune.objective));
const eligible = settings.filter((s) => s.tune.objective === best).sort((x, y) => y.threshold - x.threshold || ORACLE_TEXTS.indexOf(x.text) - ORACLE_TEXTS.indexOf(y.text));
const c = eligible[0];
const chosen = { text: c.text, threshold: c.threshold, rule: readJson("hand-rulings.json").oracle_choice_rule.rule, tune: c.tune, held_out: c.held, tied: eligible.length };
writeFileSync(new URL("runs/A/chosen.json", HERE), `${JSON.stringify(chosen, null, 1)}\n`);

const L = ["# Part A: a new node against the three oracles, offline", ""];
L.push(`${cases.length} cases from the first probe's two runs: ${cases.filter((x) => x.label === "row").length} with a row, ${cases.filter((x) => x.label === "not in source").length} looked for and not in the source, ${cases.filter((x) => x.label === "graph only").length} graph only. ${tune.length} tune, ${held.length} held out. ${S.calls} calls to the decision model, median ${S.median_call_ms} ms, $${S.cost}.`, "");
L.push(`Chosen on the tuning half: **question text "${c.text}" at ${c.threshold}** (${eligible.length} settings tied before the tie-breaks).`, "");
for (const [title, key] of [["Held-out half", "held"], ["Tuning half", "tune"]]) {
  L.push(`## ${title}`, "", "| question text | threshold | row cases: right oracle clears | no other oracle clears | exactly the right one | wrong relationships made | not in source: its class's oracle clears / any clears / none | graph only: none clears |", "|---|--:|--:|--:|--:|--:|--:|--:|");
  for (const s of settings) {
    const m = s[key];
    L.push(`| ${s.text}${s.text === c.text && s.threshold === c.threshold ? " **(chosen)**" : ""} | ${s.threshold} | ${m.right_clears} of ${m.row} | ${m.others_stay_under} of ${m.row} | ${m.exactly_right} of ${m.row} | ${m.wrong_oracles_related} | ${m.nis_class_oracle_clears} / ${m.nis_any_clears} / ${m.nis_none} of ${m.not_in_source} | ${m.go_none} of ${m.graph_only} |`);
  }
  L.push("");
}
L.push("## The chosen setting on the held-out half", "", `Median score of the right oracle on row cases: ${c.held.row_median_right}; of the best wrong oracle: ${c.held.row_median_best_wrong}. Median top score of a not-in-source case: ${c.held.nis_median_top}; of a graph-only case: ${c.held.go_median_top}.`, "", "Row and graph-only cases that did not come out exactly right:", "", ...(c.held.misses.length ? c.held.misses.map((m) => `- ${m}`) : ["- none"]), "", "The not-in-source cases:", "", ...c.held.nis_list.map((m) => `- ${m}`), "");
writeFileSync(new URL("runs/A/summary.md", HERE), `${L.join("\n")}\n`);
writeFileSync(new URL("runs/A/summary.json", HERE), `${JSON.stringify({ chosen, settings }, null, 1)}\n`);
console.log(L.slice(0, 5).join("\n"));
