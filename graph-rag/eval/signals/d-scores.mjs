#!/usr/bin/env node
// Part D, the scores: every case against each of the three oracles under each of the five question texts, by the
// decision model. No agent, no data source, no container.
//   node --env-file=$HOME/gwsynth-models.env d-scores.mjs      writes runs/D/scores.json
import { mkdirSync, writeFileSync } from "node:fs";
import { TEXTS, question } from "./d-jev.mjs";
import { askJev } from "./jev.mjs";
import { HERE, pool, readJson } from "./lib.mjs";

const { cases } = readJson("keys/d-cases.json");
const { oracles } = readJson("model/oracles.json");
const jobs = cases.flatMap((c) => TEXTS.flatMap((text) => oracles.map((o) => ({ c, text, o }))));
console.log(`part D scores: ${cases.length} cases, ${oracles.length} oracles, ${TEXTS.length} question texts, ${jobs.length} calls`);
const t0 = Date.now();
const table = Object.fromEntries(cases.map((c) => [c.id, {}]));
let calls = 0;
let cost = 0;
await pool(jobs, 8, async ({ c, text, o }) => {
  const r = await askJev({ state: { node: c.name, note: c.note_text }, instructions: question({ oracle: o, text, classes: c.classes, related: c.related[o.oracle], evidence: c.evidence }) });
  table[c.id][`${text}|${o.oracle}`] = { score: r.p, ms: r.ms };
  calls += r.calls;
  cost += r.cost ?? 0;
});
const ms = Object.values(table).flatMap((t) => Object.values(t).map((x) => x.ms)).sort((x, y) => x - y);
mkdirSync(new URL("runs/D/", HERE), { recursive: true });
writeFileSync(new URL("runs/D/scores.json", HERE), `${JSON.stringify({ at: new Date().toISOString(), calls, cost: Number(cost.toFixed(5)), median_call_ms: ms[ms.length >> 1], wall_ms: Date.now() - t0, table }, null, 1)}\n`);
console.log(`done in ${Math.round((Date.now() - t0) / 1000)} s: ${jobs.length} scores, ${calls} calls, median call ${ms[ms.length >> 1]} ms, cost $${cost.toFixed(4)}`);
