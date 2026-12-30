#!/usr/bin/env node
// Part D, three readings ADDED AFTER THE FREEZE, from the scores already taken. No model is called and no label,
// number or choice is changed.   node d-extra.mjs      writes runs/D/extra.md
//   1. Which part of the kind-ev text does the work: the class it names, or the evidence line. Cases split by whether
//      any class evidence existed when their node was made (without it the line only says that nothing was found yet).
//   2. How far apart the right oracle's score and the best wrong oracle's score sit, by question text.
//   3. How much of the label a plain table of class -> oracle already gives, with no model and no signal.
//   4. How many added cases stand for a row that a part A case also stands for.
import { writeFileSync } from "node:fs";
import { ORACLES, TEXTS, relate } from "./d-jev.mjs";
import { HERE, readJson } from "./lib.mjs";

const { cases } = readJson("keys/d-cases.json");
const S = readJson("runs/D/scores.json");
const scoresOf = (c, text) => Object.fromEntries(ORACLES.map((o) => [o, S.table[c.id][`${text}|${o}`].score]));
const exact = (c, rel) => (c.label ? rel.length === 1 && rel[0] === c.label : rel.length === 0);
const hasEvidence = (c) => ORACLES.some((o) => c.evidence[o] > 0);
const median = (xs) => (xs.length ? [...xs].sort((x, y) => x - y)[xs.length >> 1] : null);
const of = (xs, f) => `${xs.filter(f).length} of ${xs.length}`;
const held = cases.filter((c) => c.half === "held out");
const L = ["# Part D: readings added after the freeze (no new score, no changed label)", ""];

L.push("## 1. Fixed 0.5, no evidence by code: cases exactly right, by whether class evidence existed at the time", "", "| question text | held out, no evidence yet | held out, evidence existed | all cases, no evidence yet | all cases, evidence existed |", "|---|--:|--:|--:|--:|");
for (const t of TEXTS) {
  const ok = (c) => exact(c, relate(scoresOf(c, t), "fixed"));
  L.push(`| ${t} | ${of(held.filter((c) => !hasEvidence(c)), ok)} | ${of(held.filter(hasEvidence), ok)} | ${of(cases.filter((c) => !hasEvidence(c)), ok)} | ${of(cases.filter(hasEvidence), ok)} |`);
}
L.push("", "## 2. Scores of cases due an oracle, held out: median for the right oracle, median for the best wrong one, and how many have the right oracle on top", "", "| question text | right oracle | best wrong oracle | right oracle has the top score |", "|---|--:|--:|--:|");
const due = held.filter((c) => c.label);
for (const t of TEXTS) {
  const right = due.map((c) => scoresOf(c, t)[c.label]);
  const wrong = due.map((c) => Math.max(...ORACLES.filter((o) => o !== c.label).map((o) => scoresOf(c, t)[o])));
  L.push(`| ${t} | ${median(right)} | ${median(wrong)} | ${due.filter((c, i) => right[i] > wrong[i]).length} of ${due.length} |`);
}
const none = held.filter((c) => !c.label);
L.push("", `Cases due none, held out (${none.length}): median top score by text: ${TEXTS.map((t) => `${t} ${median(none.map((c) => Math.max(...Object.values(scoresOf(c, t)))))}`).join(", ")}.`, "");

// a table by code: the oracle that holds the table of the node's class, none for a class with no table
const CLASS_ORACLE = { Customer: "trade", Vendor: "trade", "Sales Order": "trade", "Purchase Order": "trade", Employee: "people", "Time Punch": "people", Job: "production", "Job Operation": "production", "Work Center": "production", Equipment: "production", Material: "production", "Maintenance Issue": "production" };
const byClass = (c) => [...new Set(c.classes.map((x) => CLASS_ORACLE[x]).filter(Boolean))];
const ok3 = (c) => exact(c, byClass(c));
L.push("## 3. A plain table of class to oracle, no model and no signal", "", `Held out: ${of(held, ok3)} exactly right (sure cases only: ${of(held.filter((c) => !c.unsure), ok3)}). All cases: ${of(cases, ok3)}. By label type, all cases: ${["has a row", "kind belongs, no row yet", "graph only"].map((t) => `${t} ${of(cases.filter((c) => c.label_type === t), ok3)}`).join("; ")}.`, "", "Cases it gets wrong:", "", ...cases.filter((c) => !ok3(c)).map((c) => `- ${c.id} ${c.half} ${JSON.stringify(c.name)} (${c.classes.join("+")}; ${c.label_type}${c.unsure ? "; unsure" : ""}): due ${c.label ?? "none"}, the table gives ${byClass(c).join(", ") || "none"}`), "");

const rowOf = (c) => (c.by === "key" ? c.why.replace(/^dbo_/, "").toLowerCase() : null);
const aRows = new Map(cases.filter((c) => c.from === "part A" && rowOf(c)).map((c) => [rowOf(c), c]));
const shared = cases.filter((c) => c.from === "signals" && rowOf(c) && aRows.has(rowOf(c)));
L.push("## 4. Added cases that stand for a row a part A case also stands for (under another name)", "", ...(shared.length ? shared.map((c) => `- ${c.id} ${c.half} ${JSON.stringify(c.name)} and ${aRows.get(rowOf(c)).id} ${aRows.get(rowOf(c)).half} ${JSON.stringify(aRows.get(rowOf(c)).name)}: ${c.why}`) : ["- none"]), "");
writeFileSync(new URL("runs/D/extra.md", HERE), `${L.join("\n")}\n`);
console.log(L.join("\n"));
