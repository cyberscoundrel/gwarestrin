#!/usr/bin/env node
// Part A, the scoring: every labelled case against each of the three oracles, with each of the two question texts.
// The decision model only. No agent, no source.   stack.sh run a-scores - a-scores.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { ORACLE_TEXTS, oracleQuestion, scoreOracle } from "./jev.mjs";
import { HERE, pool, readJson } from "./lib.mjs";

const { oracles } = readJson("model/oracles.json");
const { cases } = readJson("keys/a-cases.json");
mkdirSync(new URL("runs/A/", HERE), { recursive: true });
const jobs = cases.flatMap((c) => ORACLE_TEXTS.flatMap((text) => oracles.map((o) => ({ c, text, o }))));
console.log(`part A scores: ${cases.length} cases, ${oracles.length} oracles, ${ORACLE_TEXTS.length} question texts, ${jobs.length} calls`);
const t0 = Date.now();
const table = Object.fromEntries(cases.map((c) => [c.id, {}]));
await pool(jobs, 12, async ({ c, text, o }) => {
  const r = await scoreOracle({ node: c.name, note: c.note_text, oracle: o, text, classes: [c.class], related: c.related[o.oracle] });
  table[c.id][`${text}|${o.oracle}`] = { score: r.score, ms: r.ms, cost: r.cost };
});
const cells = Object.values(table).flatMap((t) => Object.values(t));
const ms = cells.map((c) => c.ms).sort((x, y) => x - y);
writeFileSync(new URL("runs/A/scores.json", HERE), JSON.stringify({ calls: jobs.length, wall_ms: Date.now() - t0, median_call_ms: ms[ms.length >> 1], cost: Number(cells.reduce((s, c) => s + c.cost, 0).toFixed(5)), example_question: { plain: oracleQuestion({ oracle: oracles[0], text: "plain" }), context: oracleQuestion({ oracle: oracles[0], text: "context", classes: ["Job"], related: ["4471", "CNC 3"] }) }, table }, null, 1));
console.log(`done in ${Math.round((Date.now() - t0) / 1000)} s: ${cells.length} scores, median call ${ms[ms.length >> 1]} ms, cost $${cells.reduce((s, c) => s + c.cost, 0).toFixed(4)}`);
