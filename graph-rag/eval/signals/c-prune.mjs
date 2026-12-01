#!/usr/bin/env node
// Part C: the pruning pass over a finished run's graph. No source access.
//   stack.sh run prune-B-1 - c-prune.mjs --name B-1
// Every instance node of the run is new (nothing was seeded) and is treated as aged. For each, one GLM 5.3 Flash call
// sees the node, its classes, the notes about it, its scores against the oracles, its relationships and its signals,
// and answers prune or keep. Beside it, the plain code rule (agents.mjs pruneRule): prune when an oracle score met the
// threshold, there is no read signal and no receipt, and no note but the node's own is about it; a node with a
// "looked for, not found" note is set aside, not pruned by the rule. Nothing is removed: the answers are written out.
import { writeFileSync } from "node:fs";
import { ask, chatClient, newStats } from "../pipeline/llm.mjs";
import { pruneRule, prunerPrompt } from "./agents.mjs";
import { HERE, args, env, jsonl, pool, readJson } from "./lib.mjs";

const a = args();
const NAME = String(a.name ?? "");
if (!NAME) throw new Error("--name");
const E = env();
const G = readJson(`runs/${NAME}/graph.json`);
const log = jsonl(new URL(`runs/${NAME}/prune-calls.jsonl`, HERE).pathname);
const client = chatClient({ baseUrl: E.litellm, apiKey: E.key, model: E.model, maxTokens: 16384 });
const stats = newStats();
const live = G.instances.filter((i) => !i.merged_into);
console.log(`pruning pass on ${NAME}: ${live.length} instance nodes, threshold ${G.threshold}`);
const t0 = Date.now();
const nodes = await pool(live, 6, async (node) => {
  const sections = G.sections.filter((s) => s.about.some((x) => x.instance === node.id));
  const c0 = Date.now();
  const r = await ask({ client, prompt: prunerPrompt(node, sections, G.threshold), stats, log: (e) => log({ node: node.id, ...e }), where: {} });
  return { id: node.id, name: node.names[0], names: node.names, classes: node.classes, notes_about: sections.length, worker: r.ok ? r.value.decision : null, why: r.ok ? String(r.value.why ?? "").slice(0, 300) : null, rule: pruneRule(node, sections, G.threshold), ms: Date.now() - c0 };
});
writeFileSync(new URL(`runs/${NAME}/prune.json`, HERE), JSON.stringify({ name: NAME, threshold: G.threshold, model: E.model, wall_ms: Date.now() - t0, stats, nodes }, null, 1));
const count = (f) => nodes.filter(f).length;
console.log(`done in ${Math.round((Date.now() - t0) / 1000)} s: worker prune ${count((n) => n.worker === "prune")}, keep ${count((n) => n.worker === "keep")}, no usable answer ${count((n) => n.worker === null)}; rule prune ${count((n) => n.rule === "prune")}, keep ${count((n) => n.rule === "keep")}, set aside ${count((n) => n.rule === "set aside")}; ${stats.calls} calls`);
