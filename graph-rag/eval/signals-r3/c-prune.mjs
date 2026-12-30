#!/usr/bin/env node
// The pruning pass over a finished run's graph. No source access.
//   stack.sh run prune-hand-1 - c-prune.mjs --name hand-1
// Every instance node of the run is new (nothing was seeded) and is treated as aged. For each, one GLM 5.3 Flash call
// sees the node, its classes, the notes about it, its relationships to oracles and to other nodes, and its signals,
// and answers prune or keep. Beside it, the plain code rule (agents.mjs pruneRule): prune when the scoring related the
// node to an oracle, there is no read signal and no receipt, and nothing else relates to it (no other note is about
// it, no other node is related to it). The rule is recorded both with the "looked for, not found" exemption and
// without it, and as round two had it. Nothing is removed: the answers are written out.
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
const nameOf = (id) => G.instances.find((i) => i.id === id)?.names[0] ?? id;
console.log(`pruning pass on ${NAME}: ${live.length} instance nodes`);
const t0 = Date.now();
const nodes = await pool(live, 6, async (node) => {
  const sections = G.sections.filter((s) => s.about.some((x) => x.instance === node.id));
  const relations = G.relations.filter((r) => r.a === node.id || r.b === node.id);
  const c0 = Date.now();
  const r = await ask({ client, prompt: prunerPrompt(node, sections, relations, nameOf), stats, log: (e) => log({ node: node.id, ...e }), where: {} });
  const rule = pruneRule(node, sections, relations);
  return { id: node.id, name: node.names[0], names: node.names, classes: node.classes, notes_about: sections.length, related_nodes: relations.length, worker: r.ok ? r.value.decision : null, why: r.ok ? String(r.value.why ?? "").slice(0, 300) : null, rule: rule.with_exemption, rule_without_exemption: rule.without_exemption, rule_as_round_two: rule.as_round_two, ms: Date.now() - c0 };
});
writeFileSync(new URL(`runs/${NAME}/prune.json`, HERE), JSON.stringify({ name: NAME, scoring: G.scoring, model: E.model, wall_ms: Date.now() - t0, stats, nodes }, null, 1));
const count = (f) => nodes.filter(f).length;
console.log(`done in ${Math.round((Date.now() - t0) / 1000)} s: worker prune ${count((n) => n.worker === "prune")}, keep ${count((n) => n.worker === "keep")}, no usable answer ${count((n) => n.worker === null)}; rule prune ${count((n) => n.rule === "prune")}, keep ${count((n) => n.rule === "keep")}, set aside ${count((n) => n.rule === "set aside")}; without the exemption prune ${count((n) => n.rule_without_exemption === "prune")}; ${stats.calls} calls`);
