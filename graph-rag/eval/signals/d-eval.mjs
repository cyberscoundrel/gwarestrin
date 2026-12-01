#!/usr/bin/env node
// Part D, the evaluation: offline over runs/D/scores.json. No model is called.
//   node d-eval.mjs      writes runs/D/summary.md, runs/D/summary.json and runs/D/chosen.json
// Thirty variants: five question texts, with and without class evidence deciding by code, three decision rules.
// Every number is tuned on the tune half by the rules frozen in d-rulings.json; the main figures are the held-out half.
import { writeFileSync } from "node:fs";
import { GRID, ORACLES, RULES, TEXTS, decide } from "./d-jev.mjs";
import { HERE, readJson } from "./lib.mjs";

const { cases, names_on_both_sides: both } = readJson("keys/d-cases.json");
const S = readJson("runs/D/scores.json");
const scoresOf = (c, text) => Object.fromEntries(ORACLES.map((o) => [o, S.table[c.id][`${text}|${o}`].score]));
const tune = cases.filter((c) => c.half === "tune");
const held = cases.filter((c) => c.half === "held out");
const exact = (c, rel) => (c.label ? rel.length === 1 && rel[0] === c.label : rel.length === 0);
const hasEvidence = (c) => ORACLES.some((o) => c.evidence[o] > 0);
const mean = (xs) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : 0);
const median = (xs) => (xs.length ? [...xs].sort((x, y) => x - y)[xs.length >> 1] : null);

const grid = (rule) => (rule === "fixed" ? [{ threshold: 0.5 }] : rule === "top" ? GRID.min.flatMap((min) => GRID.margin.map((margin) => ({ min, margin }))) : GRID.perOracle.flatMap((production) => GRID.perOracle.flatMap((people) => GRID.perOracle.map((trade) => ({ production, people, trade })))));
// the tie-breaks of d-rulings.json: the more careful setting among equals
const tieKey = (rule, p) => (rule === "top" ? [p.min, p.margin] : rule === "per-oracle" ? [p.production + p.people + p.trade, p.production, p.people, p.trade] : [0]);
const later = (x, y) => { for (let i = 0; i < x.length; i++) if (Math.abs(x[i] - y[i]) > 1e-9) return x[i] > y[i]; return false; };
const run = (rows, v, params) => rows.map((c) => ({ c, ...decide({ scores: scoresOf(c, v.text), evidence: c.evidence, rule: v.rule, params, codeEvidence: v.codeEvidence }) }));
function tuned(v) {
  let best = null;
  for (const p of grid(v.rule)) {
    const n = run(tune, v, p).filter((r) => exact(r.c, r.related)).length;
    const k = tieKey(v.rule, p);
    if (!best || n > best.n || (n === best.n && later(k, best.k))) best = { n, p, k };
  }
  return best.p;
}
function measure(rs, text) {
  const due = rs.filter((r) => r.c.label);
  const group = (key) => {
    const out = {};
    for (const r of rs) {
      const g = (out[key(r.c)] ??= { n: 0, exact: 0, due: 0, right_related: 0, wrong_related: 0 });
      g.n++;
      if (exact(r.c, r.related)) g.exact++;
      if (r.c.label) (g.due++, r.related.includes(r.c.label) && g.right_related++);
      if (r.related.some((o) => o !== r.c.label)) g.wrong_related++;
    }
    return out;
  };
  return {
    n: rs.length, exact: rs.filter((r) => exact(r.c, r.related)).length,
    due: due.length, right_related: due.filter((r) => r.related.includes(r.c.label)).length,
    wrong_related: rs.filter((r) => r.related.some((o) => o !== r.c.label)).length,
    nothing_when_due: due.filter((r) => !r.related.length).length,
    calls_per_node: Number(mean(rs.map((r) => r.calls)).toFixed(2)), decided_by_evidence: rs.filter((r) => r.by === "evidence").length,
    sure_only: { n: rs.filter((r) => !r.c.unsure).length, exact: rs.filter((r) => !r.c.unsure && exact(r.c, r.related)).length },
    by_class: group((c) => c.classes.join("+")), by_type: group((c) => c.label_type),
    misses: rs.filter((r) => !exact(r.c, r.related)).map((r) => `${r.c.id} ${r.c.note} ${JSON.stringify(r.c.name)} (${r.c.classes.join("+")}; ${r.c.label_type}${r.c.unsure ? "; unsure" : ""}): due ${r.c.label ?? "none"}, related ${r.related.join(", ") || "none"}${r.by === "evidence" ? " by class evidence" : ""}; scores ${ORACLES.map((o) => `${o} ${scoresOf(r.c, text)[o]}`).join(", ")}`),
  };
}
const variants = [];
for (const text of TEXTS) for (const codeEvidence of [false, true]) for (const rule of RULES) {
  const v = { text, codeEvidence, rule, order: variants.length };
  v.params = tuned(v);
  v.tune = measure(run(tune, v, v.params), text);
  v.held = measure(run(held, v, v.params), text);
  v.name = `${text}${codeEvidence ? " + evidence by code" : ""}, ${rule === "fixed" ? "fixed 0.5" : rule === "top" ? `top score, min ${v.params.min}, margin ${v.params.margin}` : `per oracle ${ORACLES.map((o) => `${o} ${v.params[o]}`).join(", ")}`}`;
  variants.push(v);
}
const find = (text, codeEvidence, rule) => variants.find((v) => v.text === text && v.codeEvidence === codeEvidence && v.rule === rule);
// the choice (d-rulings.json choice_rules.combined)
const rank = (xs) => [...xs].sort((x, y) => y.tune.exact - x.tune.exact || x.tune.wrong_related - y.tune.wrong_related || x.tune.calls_per_node - y.tune.calls_per_node || x.order - y.order);
const allThree = [["kind", true, "top"], ["kind", true, "per-oracle"], ["kind-ev", false, "top"], ["kind-ev", false, "per-oracle"], ["kind-ev", true, "top"], ["kind-ev", true, "per-oracle"]].map((x) => find(...x));
allThree.forEach((v, i) => (v.order3 = i));
const combined = [...allThree].sort((x, y) => y.tune.exact - x.tune.exact || x.tune.wrong_related - y.tune.wrong_related || x.tune.calls_per_node - y.tune.calls_per_node || x.order3 - y.order3)[0];
const bestOfAll = rank(variants)[0];
const pick = (v) => ({ text: v.text, codeEvidence: v.codeEvidence, rule: v.rule, params: v.params, name: v.name });
writeFileSync(new URL("runs/D/chosen.json", HERE), `${JSON.stringify({ combined: pick(combined), best_of_all_on_tune: pick(bestOfAll), rules: readJson("d-rulings.json").choice_rules }, null, 1)}\n`);

const main = [
  ["Baseline, as the runs scored: context text, fixed 0.5", find("context", false, "fixed")],
  ["Part A's plain text, fixed 0.5", find("plain", false, "fixed")],
  ["Fix 1 alone: the kind text, fixed 0.5", find("kind", false, "fixed")],
  ["Fix 2 (a) alone: context text, class evidence decides by code, fixed 0.5", find("context", true, "fixed")],
  ["Fix 2 (b) alone: context text with the evidence in it, fixed 0.5", find("context-ev", false, "fixed")],
  ["Fix 3 (b) alone: context text, top score with a minimum and a margin", find("context", false, "top")],
  ["Fix 3 (c) alone: context text, a threshold per oracle", find("context", false, "per-oracle")],
  ["Combined (chosen on the tune half)", combined],
  ["Best of all thirty on the tune half", bestOfAll],
];
const latency = Object.fromEntries(TEXTS.map((t) => [t, median(cases.flatMap((c) => ORACLES.map((o) => S.table[c.id][`${t}|${o}`].ms)))]));
const of = (x, n) => `${x} of ${n}`;
const cls = (m, c) => (m.by_class[c] ? of(m.by_class[c].exact, m.by_class[c].n) : "none");
const typ = (m, t) => (m.by_type[t] ? of(m.by_type[t].exact, m.by_type[t].n) : "none");
const count = (f) => cases.filter(f).length;
const L = ["# Part D: three fixes to the oracle score, offline", ""];
L.push("The score answers: is this kind of data held in this source. It does not answer whether this row exists; only a read can, and the signals record that. A case's label is the oracle its kind belongs in, or none.", "");
L.push(`${cases.length} cases: part A's ${count((c) => c.from === "part A")} and ${count((c) => c.from === "signals")} added from the signals runs. Labelled by a resolved key ${count((c) => c.by === "key")}, by hand ruling ${count((c) => c.by === "hand")} (${count((c) => c.unsure)} of them marked unsure before scoring). Has a row ${count((c) => c.label_type === "has a row")}; kind belongs, no row yet ${count((c) => c.label_type === "kind belongs, no row yet")}; graph only ${count((c) => c.label_type === "graph only")}. Tune ${tune.length}, held out ${held.length}. Class evidence was available at the time for ${cases.filter(hasEvidence).length} of ${cases.length} cases (held out: ${held.filter(hasEvidence).length} of ${held.length}).`, "");
L.push(`${S.calls} calls to the decision model, median ${S.median_call_ms} ms, $${S.cost}. Median call by question text: ${TEXTS.map((t) => `${t} ${latency[t]} ms`).join(", ")}.`, "");
L.push(`Names on both sides of the split (all from part A's own split, which is kept): ${both.join(", ") || "none"}.`, "");
L.push(`**Combined variant chosen: ${combined.name}.** Best of all thirty on the tune half: ${bestOfAll.name}.`, "");
for (const [title, key] of [["Held-out half", "held"], ["Tune half (the numbers were set here)", "tune"]]) {
  L.push(`## ${title}`, "", "| variant | setting | exactly right | right oracle related | a wrong oracle related | nothing related when one was due | Vendor | Customer | has a row | kind belongs, no row yet | graph only | Jev calls a node |", "|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|");
  for (const [label, v] of main) {
    const m = v[key];
    L.push(`| ${label} | ${v.name} | ${of(m.exact, m.n)} | ${of(m.right_related, m.due)} | ${m.wrong_related} | ${m.nothing_when_due} | ${cls(m, "Vendor")} | ${cls(m, "Customer")} | ${typ(m, "has a row")} | ${typ(m, "kind belongs, no row yet")} | ${typ(m, "graph only")} | ${m.calls_per_node} |`);
  }
  L.push("", "Vendor, Customer and the three label types show cases exactly right.", "");
}
L.push("## All thirty variants", "", "| question text | evidence by code | rule and its tuned numbers | tune: exactly right | held out: exactly right | held out: right oracle related | held out: a wrong oracle related | held out, sure cases only: exactly right | held out: Jev calls a node |", "|---|---|---|--:|--:|--:|--:|--:|--:|");
for (const v of variants) L.push(`| ${v.text} | ${v.codeEvidence ? "yes" : "no"} | ${v.name.split(", ").slice(1).join(", ")} | ${of(v.tune.exact, v.tune.n)} | ${of(v.held.exact, v.held.n)} | ${of(v.held.right_related, v.held.due)} | ${v.held.wrong_related} | ${of(v.held.sure_only.exact, v.held.sure_only.n)} | ${v.held.calls_per_node} |`);
L.push("");
const classesSeen = [...new Set(held.map((c) => c.classes.join("+")))].sort();
L.push("## Held out, by class: cases exactly right", "", `| variant | ${classesSeen.join(" | ")} |`, `|---|${classesSeen.map(() => "--:").join("|")}|`);
for (const [label, v] of main) L.push(`| ${label} | ${classesSeen.map((c) => cls(v.held, c)).join(" | ")} |`);
L.push("", "## Held out, by label type: right oracle related, and a wrong oracle related", "", "| variant | has a row: right related | has a row: a wrong one related | kind belongs, no row yet: right related | kind belongs, no row yet: a wrong one related | graph only: any related |", "|---|--:|--:|--:|--:|--:|");
for (const [label, v] of main) {
  const t = v.held.by_type;
  const g = (k) => t[k] ?? { n: 0, due: 0, right_related: 0, wrong_related: 0 };
  L.push(`| ${label} | ${of(g("has a row").right_related, g("has a row").due)} | ${g("has a row").wrong_related} | ${of(g("kind belongs, no row yet").right_related, g("kind belongs, no row yet").due)} | ${g("kind belongs, no row yet").wrong_related} | ${of(g("graph only").wrong_related, g("graph only").n)} |`);
}
L.push("");
for (const [label, v] of [main[0], main[7]]) L.push(`## Held-out cases not exactly right: ${label}`, "", ...(v.held.misses.length ? v.held.misses.map((m) => `- ${m}`) : ["- none"]), "");
writeFileSync(new URL("runs/D/summary.json", HERE), `${JSON.stringify({ chosen: pick(combined), best_of_all_on_tune: pick(bestOfAll), latency, variants: variants.map(({ order, order3, ...v }) => v) }, null, 1)}\n`);
writeFileSync(new URL("runs/D/summary.md", HERE), `${L.join("\n")}\n`);
console.log(L.slice(0, 26).join("\n"));
