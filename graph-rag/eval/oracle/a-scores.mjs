#!/usr/bin/env node
// Part A, the scoring: every class of a tree scored against every one of the 68 notes, once on its own text and,
// for a class that has subclasses, once more on text that names them. From that table every descent variant and
// threshold is worked out offline (a-eval.mjs), so the sweep costs no further calls.
//
//   stack.sh run NAME - a-scores.mjs --tree hand|c2 --scorer jev|pyes|rating
//
// jev: the decision model (the scorer of the measured descent). pyes, rating: GLM 5.3 Flash, the comparison arm, on
// the hand tree only. Scoring calls only: no worker, no caller, no source.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { classText, jevScorer, liveScorer, treeOf } from "./descent.mjs";
import { HERE, args, env, jsonl, noteText, pool, readJson, records } from "./lib.mjs";

const a = args();
const TREE = String(a.tree ?? "hand");
const SCORER = String(a.scorer ?? "jev");
if (!["hand", "c2"].includes(TREE) || !["jev", "pyes", "rating"].includes(SCORER)) throw new Error("--tree hand|c2 --scorer jev|pyes|rating");
if (SCORER !== "jev" && TREE !== "hand") throw new Error("the GLM comparison arm is on the hand tree only");
const E = env();
mkdirSync(new URL("runs/A/", HERE), { recursive: true });
const log = jsonl(new URL(`runs/A/calls-${TREE}-${SCORER}.jsonl`, HERE).pathname);
const tree = treeOf(readJson(TREE === "hand" ? "model/classes.json" : "model/tree-c2.json").classes);
const score = SCORER === "jev" ? jevScorer({}) : liveScorer({ url: E.litellm, apiKey: E.key, model: E.model, kind: SCORER });
const cellsOf = tree.names.flatMap((n) => [[n, "plain"], ...(tree.children(n).length ? [[n, "subs"]] : [])]);
const recs = records();
const jobs = recs.flatMap((rec) => cellsOf.map(([name, text]) => ({ rec, name, text })));
console.log(`part A scores: tree ${TREE} (${tree.names.length} classes, ${cellsOf.length} texts a note), scorer ${SCORER}, ${recs.length} notes, ${jobs.length} cells`);
const t0 = Date.now();
const table = Object.fromEntries(recs.map((r) => [r.note, {}]));
let failed = 0;
await pool(jobs, Number(a.conc ?? (SCORER === "jev" ? 12 : 16)), async ({ rec, name, text }) => {
  try {
    const r = await score(noteText(rec), classText(tree, name, text));
    table[rec.note][`${name}|${text}`] = { score: r.score, ms: r.ms, calls: r.calls, how: r.how, cost: r.cost ?? null, tokens: r.tokens ?? null };
    log({ note: rec.note, class: name, text, score: r.score, ms: r.ms, how: r.how });
  } catch (e) {
    failed++;
    table[rec.note][`${name}|${text}`] = { score: null, error: String(e?.message ?? e).slice(0, 200) };
    log({ note: rec.note, class: name, text, error: String(e?.message ?? e).slice(0, 200) });
    // the decision model is the primary scorer: if it refuses, stop; nothing is substituted
    if (SCORER === "jev") throw e;
  }
});
const out = new URL(`runs/A/scores-${TREE}-${SCORER}.json`, HERE);
writeFileSync(out, JSON.stringify({ tree: TREE, scorer: SCORER, classes: tree.names.length, texts_per_note: cellsOf.length, notes: recs.length, cells: jobs.length, failed, wall_ms: Date.now() - t0, table }, null, 1));
const all = Object.values(table).flatMap((t) => Object.values(t)).filter((c) => c.score !== null);
const ms = all.map((c) => c.ms).sort((x, y) => x - y);
console.log(`done in ${Math.round((Date.now() - t0) / 1000)} s: ${all.length} scores, ${failed} failed; median call ${ms[ms.length >> 1]} ms; by how: ${JSON.stringify(all.reduce((m, c) => ((m[c.how] = (m[c.how] ?? 0) + 1), m), {}))}; cost reported ${all.reduce((s, c) => s + (c.cost ?? 0), 0).toFixed(4)} -> ${existsSync(out) ? out.pathname : "?"}`);
