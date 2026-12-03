#!/usr/bin/env node
// STEP 1, the truth, written before any signal is computed.   node truth.mjs  -> out/truth.json
//
// Labels: every live instance is labelled by its NAMES (common.mjs labelOf: round four's scorer's names.mjs, the 85
// standard rows and the hand rulings, given the hand class its class is by name, else every table). Not by the
// graph's own read signals. An instance "with a row" has kind "row"; its row class is the hand class made for the
// row's table (common.mjs LEAF).
//
// split needed: a class (as the deepest class of its instances) whose instances with a row belong to two or more row
//   classes with at least two instances in each.
// merge needed (round three's grown trees only): a class not in the starting tree, with no hand counterpart by name
//   (part E's tree-rules.json rule 1), whose instances with a row are mostly (a strict majority) of one row class H,
//   where H already existed in that run's tree when the class was admitted: a class that is H, or is H by name, was in
//   the starting tree or admitted in an earlier section. Part E's rule 2 (by rows) used read signals; here the rows are
//   the name labels, so this is part E's counterpart rule with the truth's rows in place of the reads.
// new class needed: no key. The only labels set against those signals are the key's "legit" and "unwanted" names.
import { writeFileSync } from "node:fs";
import { RUNS, handByName, labelOf, loadRun, secNo } from "./common.mjs";

const out = { about: "Frozen before any signal was computed. See truth.mjs for the rules.", runs: {} };
for (const run of RUNS) {
  const { G } = loadRun(run);
  const live = G.instances.filter((i) => !i.merged_into);
  const classes = {};
  for (const c of G.classes) {
    const members = live.filter((i) => i.classes.includes(c.name));
    const tally = {};
    for (const i of members) { const l = labelOf(i); if (l.kind === "row") tally[l.hand] = (tally[l.hand] ?? 0) + 1; }
    const big = Object.entries(tally).filter(([, n]) => n >= 2);
    const grown = !G.start_classes.includes(c.name);
    let merge = false;
    let mergeInto = null;
    if (run.kind === "grown" && grown && !handByName(c.name)) {
      const ranked = Object.entries(tally).sort((a, b) => b[1] - a[1]);
      const total = ranked.reduce((a, [, n]) => a + n, 0);
      if (ranked.length && ranked[0][1] * 2 > total) {
        const H = ranked[0][0];
        const at = secNo(c.admitted_in);
        const before = G.classes.find((x) => (x.name === H || handByName(x.name) === H) && (G.start_classes.includes(x.name) || secNo(x.admitted_in) < at));
        if (before) (merge = true), (mergeInto = before.name);
      }
    }
    classes[c.name] = { grown, parents: c.parents, instances: members.length, with_a_row: Object.values(tally).reduce((a, b) => a + b, 0), row_classes: tally, split_needed: big.length >= 2, merge_needed: merge, merge_into: mergeInto };
  }
  out.runs[run.name] = { kind: run.kind, classes };
}
writeFileSync(new URL("./out/truth.json", import.meta.url), `${JSON.stringify(out, null, 1)}\n`);
for (const [r, v] of Object.entries(out.runs)) {
  const s = Object.entries(v.classes).filter(([, c]) => c.split_needed).map(([n, c]) => `${n} ${JSON.stringify(c.row_classes)}`);
  const m = Object.entries(v.classes).filter(([, c]) => c.merge_needed).map(([n, c]) => `${n} -> ${c.merge_into} ${JSON.stringify(c.row_classes)}`);
  console.log(`${r} (${v.kind}): split needed ${s.length ? s.join("; ") : "none"}${v.kind === "grown" ? ` | merge needed ${m.length ? m.join("; ") : "none"}` : ""}`);
}
