#!/usr/bin/env node
// Probe 3, round two, one run: no embedding search. For each question one GLM 5.3 Flash call reads the frozen
// catalogue of every source node (catalogue-r2.txt: 114 entries, name and "Holds" paragraph) and picks the node or
// nodes to hand back; it may pick none or several (catalogue-r2.mjs, wording QUESTION).
//
//   node p3r2-run.mjs --set heldout|round1 --rep 1
//
// heldout: p3r2-questions.json (30 answerable, 10 of them two-table; 8 that no source answers), new for round two.
// round1:  p3-questions.json (round one's 60 and 15), which have been seen and are no longer a clean test.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { chatClient, newStats } from "../pipeline/llm.mjs";
import { NAMES, pick } from "./catalogue-r2.mjs";
import { HERE, args, env, jsonl, pool } from "./lib.mjs";

const a = args();
const SET = String(a.set ?? "heldout");
const REP = String(a.rep ?? "1");
const FILE = { heldout: "p3r2-questions.json", round1: "p3-questions.json" }[SET];
if (!FILE) throw new Error("--set heldout or round1");
const E = env();
const OUT = new URL(`runs/p3r2-${SET}-${REP}/`, HERE);
mkdirSync(OUT, { recursive: true });
const log = jsonl(new URL("calls.jsonl", OUT).pathname);
const Q = JSON.parse(readFileSync(new URL(FILE, HERE), "utf8"));
const questions = [...Q.answerable.map((q) => ({ ...q, answerable: true })), ...Q.none.map((q) => ({ ...q, tables: [], answerable: false }))];
const client = chatClient({ baseUrl: E.litellm, apiKey: E.key, model: E.model, maxTokens: 16384 });
const stats = newStats();
const t0 = Date.now();
console.log(`probe 3 round two, ${SET}, rep ${REP}: ${questions.length} questions, a catalogue of ${NAMES.length} nodes`);
const results = await pool(questions, Number(a.conc ?? 6), async (q) => {
  const p = await pick({ client, text: q.ask, wording: "QUESTION", stats, log: (e) => log({ question: q.id, ...e }) });
  console.log(`  ${q.id} ${q.tables.join("+") || "(none)"} -> ${p.chosen ? p.chosen.join(", ") || "(none)" : "NO USABLE ANSWER"} [${Math.round(p.ms / 1000)} s]`);
  return { id: q.id, ask: q.ask, tables: q.tables, answerable: q.answerable, ...p };
});
writeFileSync(new URL("results.json", OUT), JSON.stringify({ set: SET, rep: REP, round: 2, model: E.model, nodes: NAMES.length, wall_ms: Date.now() - t0, stats, questions: results }, null, 1));
console.log(`done in ${Math.round((Date.now() - t0) / 1000)} s -> ${OUT.pathname}`);
