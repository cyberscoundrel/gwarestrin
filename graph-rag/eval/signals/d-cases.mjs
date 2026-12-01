#!/usr/bin/env node
// Part D's labelled cases (keys/d-cases.json), made by code. No model.   node d-cases.mjs
//
// Cases: part A's 77 (new instances of the first probe's two runs), plus every new node of the signals runs B-1 and
// B-2 that part A does not already cover by name (a leading "the" and letter case aside).
// Label: the oracle the case's kind belongs in, or none. By code where a key was resolved (the key's oracle); by the
// hand rulings in d-rulings.json for every other case. The script stops if a case has neither.
// Label type: has a row; kind belongs, no row yet; graph only.
// Split: part A's cases keep part A's halves; an added case goes by its note's place in the 68 (even: tune).
// Each case also carries what the graph knew just before its node was made, in the run it comes from, and nothing
// later: `evidence` (per oracle, earlier instances of the same class already resolved there) and `related` (per
// oracle, names of earlier instances related to it). Part A's own `related` lists looked at the whole run; these do not.
import { readFileSync, writeFileSync } from "node:fs";
import { ORACLES, signalsState } from "./d-jev.mjs";
import { HERE, noteText, readJson, records } from "./lib.mjs";

const { tables: owner } = readJson("model/oracles.json");
const A = readJson("keys/a-cases.json").cases;
const RULED = readJson("d-rulings.json").labels.cases;
const recs = records();
const place = new Map(recs.map((r, i) => [r.note, i]));
const textOf = new Map(recs.map((r) => [r.note, noteText(r)]));
const nrm = (s) => String(s).toLowerCase().replace(/^the\s+/, "").replace(/[^a-z0-9]+/g, "");
const used = new Set();
function ruling(note, name, cls) {
  const k = `${note}|${name}|${cls}`;
  const r = RULED[k];
  if (!r) throw new Error(`no hand ruling for ${k}`);
  used.add(k);
  return { label: r.label === "none" ? null : r.label, label_type: r.label === "none" ? "graph only" : r.row ? "has a row" : "kind belongs, no row yet", by: "hand", unsure: Boolean(r.unsure), other: r.other ?? null, why: r.why };
}

// ---- the first probe's runs: the state before a note's section began ----
const firstProbe = new Map();
function firstState(run, note) {
  if (!firstProbe.has(run)) firstProbe.set(run, JSON.parse(readFileSync(new URL(`../oracle/runs/${run}/graph.json`, HERE), "utf8")));
  const g = firstProbe.get(run);
  const idx = new Map(g.sections.map((s, i) => [s.id, i]));
  const s = g.sections.findIndex((x) => x.note === note);
  // the earliest moment known to lie inside this section or a later one: the first instance placed there
  const start = Math.min(Infinity, ...g.instances.filter((i) => idx.get(i.placed_in) >= s).map((i) => Date.parse(i.placed_at)));
  const tied = g.instances.filter((i) => idx.get(i.placed_in) < s && i.represented_in && Date.parse(i.represented_in.supplied_at ?? i.placed_at) < start);
  const of = (i) => owner[i.represented_in.identity.split(":")[1]];
  return { tied, of };
}

const cases = [];
for (const c of A) {
  const run = c.runs[0];
  const { tied, of } = firstState(run, c.note);
  const evidence = Object.fromEntries(ORACLES.map((o) => [o, tied.filter((i) => of(i) === o && i.classes[0] === c.class).length]));
  const related = Object.fromEntries(ORACLES.map((o) => [o, tied.filter((i) => of(i) === o).map((i) => i.names[0])]));
  const lab = c.label === "row" ? { label: c.oracle, label_type: "has a row", by: "key", unsure: false, other: null, why: `${c.table} ${c.key}` } : ruling(c.note, c.name, c.class);
  cases.push({ id: c.id, half: c.half, from: "part A", run: `first probe ${run}`, note: c.note, name: c.name, classes: [c.class], ...lab, part_a_label: c.label, evidence, related, note_text: c.note_text });
}
const covered = new Set(A.map((c) => nrm(c.name)));
const added = new Map();
for (const run of ["B-1", "B-2"]) {
  const g = readJson(`runs/${run}/graph.json`);
  const noteOf = new Map(g.sections.map((s) => [s.id, s.note]));
  for (const i of g.instances) {
    if (covered.has(nrm(i.names[0]))) continue;
    const note = noteOf.get(i.made_in);
    const k = `${note}|${nrm(i.names[0])}|${i.classes.join("+")}`;
    if (added.has(k)) {
      added.get(k).also_in.push(run);
      continue;
    }
    const key = i.relationships.find((r) => r.state === "resolved");
    const lab = key ? { label: key.oracle, label_type: "has a row", by: "key", unsure: false, other: null, why: `${key.table} ${key.key}` } : ruling(note, i.names[0], i.classes.join("+"));
    added.set(k, { half: place.get(note) % 2 === 0 ? "tune" : "held out", from: "signals", run, also_in: [], note, name: i.names[0], classes: i.classes, ...lab, ...signalsState(g, i), note_text: textOf.get(note) });
  }
}
const extra = [...added.values()].sort((x, y) => place.get(x.note) - place.get(y.note) || x.name.localeCompare(y.name)).map((c, n) => ({ id: `d${n + 1}`, ...c }));
for (const side of ["tune", "held out"]) {
  const other = new Set(extra.filter((c) => c.half !== side).map((c) => nrm(c.name)));
  const clash = extra.filter((c) => c.half === side && other.has(nrm(c.name)));
  if (clash.length) throw new Error(`an added name sits on both sides: ${clash.map((c) => c.name).join(", ")}`);
}
cases.push(...extra);
const unusedRulings = Object.keys(RULED).filter((k) => !used.has(k));
if (unusedRulings.length) throw new Error(`rulings that match no case: ${unusedRulings.join("; ")}`);
// said, not hidden: part A's own split has names on both sides, and an added case can share a row with a part A case
const sideOf = (h) => new Set(cases.filter((c) => c.half === h).map((c) => nrm(c.name)));
const both = [...sideOf("tune")].filter((n) => sideOf("held out").has(n));
writeFileSync(new URL("keys/d-cases.json", HERE), `${JSON.stringify({ about: "Made by d-cases.mjs; see its header.", names_on_both_sides: both, cases }, null, 1)}\n`);
const count = (f) => cases.filter(f).length;
console.log(`part D cases: ${cases.length} (part A ${count((c) => c.from === "part A")}, added from the signals runs ${extra.length}); labelled by key ${count((c) => c.by === "key")}, by hand ${count((c) => c.by === "hand")} (${count((c) => c.unsure)} unsure)`);
console.log(`label types: has a row ${count((c) => c.label_type === "has a row")}, kind belongs and no row yet ${count((c) => c.label_type === "kind belongs, no row yet")}, graph only ${count((c) => c.label_type === "graph only")}; by oracle: ${ORACLES.map((o) => `${o} ${count((c) => c.label === o)}`).join(", ")}, none ${count((c) => !c.label)}`);
console.log(`tune ${count((c) => c.half === "tune")} (added ${extra.filter((c) => c.half === "tune").length}), held out ${count((c) => c.half === "held out")} (added ${extra.filter((c) => c.half === "held out").length}); with class evidence at the time ${count((c) => ORACLES.some((o) => c.evidence[o] > 0))}; names on both sides (part A's own split): ${both.join(", ") || "none"}`);
