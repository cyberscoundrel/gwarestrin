#!/usr/bin/env node
// Part E, the reviews. No database, no container: the model is called at OpenRouter directly, with the same model and
// the same provider exclusion as the stack's own route (litellm-config.example: z-ai/glm-5.3-flash, OpenInference
// ignored). The key is read from the environment the run was started with (the env file is passed by path); nothing
// here prints or logs it.
//   node --env-file=$HOME/gwsynth-models.env e-run.mjs      writes runs/E/reviews.json and runs/E/calls.jsonl
// The plan, fixed here:
//   roots-1, roots-2 (final graphs)   signals arm twice, plain arm twice, the no-model rule once
//   hand-1, hand-2 (final graphs)     signals arm once: the harm check
//   roots-1, roots-2 after 34 notes   signals arm once
import { mkdirSync, writeFileSync } from "node:fs";
import { ask, newStats } from "../pipeline/llm.mjs";
import { applyAll, half, reviewPrompt, ruleOperations, stateOf } from "./e-review.mjs";
import { HERE, jsonl, pool, readJson } from "./lib.mjs";

const MODEL = "z-ai/glm-5.3-flash";
const URL_ = "https://openrouter.ai/api/v1/chat/completions";
/** a client for pipeline/llm.mjs ask(): one chat call, the reply's text, its usage and its cost */
function glmClient() {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) throw new Error("no OPENROUTER_API_KEY in the environment (the env file is passed by path)");
  return {
    model: MODEL,
    async chat({ messages }) {
      const body = { model: MODEL, max_tokens: MAX_TOKENS, messages, response_format: { type: "json_object" }, provider: { ignore: ["OpenInference"] }, usage: { include: true } };
      const t0 = Date.now();
      let res = null;
      let last = null;
      let httpRetries = 0;
      for (let attempt = 0; attempt < 4; attempt++) {
        try {
          res = await fetch(URL_, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${key}` }, body: JSON.stringify(body), signal: AbortSignal.timeout(300_000) });
          if (res.status !== 429 && res.status < 500) break;
          last = `HTTP ${res.status}`;
        } catch (e) {
          last = String(e?.message ?? e).slice(0, 200);
          res = null;
        }
        httpRetries++;
        await new Promise((r) => setTimeout(r, 1500 * 2 ** attempt));
      }
      if (!res) throw new Error(`${MODEL}: no answer (${last})`);
      const text = (await res.text()).replace(/"user_id":"[^"]*"/g, '"user_id":"(removed)"');
      if (!res.ok) throw new Error(`${MODEL}: ${res.status} ${text.slice(0, 300)}`);
      const j = JSON.parse(text);
      if (j.error) throw new Error(`${MODEL}: ${JSON.stringify(j.error).slice(0, 300)}`);
      return { text: j.choices?.[0]?.message?.content ?? "", finish: j.choices?.[0]?.finish_reason ?? null, provider: j.provider ?? null, usage: { input: j.usage?.prompt_tokens ?? 0, output: j.usage?.completion_tokens ?? 0 }, cost: j.usage?.cost ?? null, ms: Date.now() - t0, httpRetries, toolCalls: 0 };
    },
  };
}

const FULL = [
  ...["roots-1", "roots-2"].flatMap((graph) => [{ graph, arm: "signals", rep: 1 }, { graph, arm: "signals", rep: 2 }, { graph, arm: "plain", rep: 1 }, { graph, arm: "plain", rep: 2 }, { graph, arm: "rule", rep: 1 }]),
  ...["hand-1", "hand-2"].map((graph) => ({ graph, arm: "signals", rep: 1 })),
  ...["roots-1", "roots-2"].map((graph) => ({ graph, arm: "signals", rep: 1, half: true })),
];
// two plumbing checks that are no part of the measures and write to files of their own:
//   --rule-only   the no-model reviews alone (no call), to try the scorer
//   --made-up     one call on a small made-up tree, to try the route to the model
const RULE_ONLY = process.argv.includes("--rule-only");
const MADE_UP = process.argv.includes("--made-up");
const madeUp = {
  sections: [{ id: "s1", about: [] }],
  classes: [{ name: "agent", parents: [], description: "A person, an organization or an AI agent." }, { name: "resource", parents: [], description: "Anything of value the organization controls." }, { name: "Drill", parents: ["resource"], description: "A drill press." }, { name: "Grinder", parents: ["resource"], description: "A grinder." }],
  instances: [["i1", "agent", "Olaf", "dbo_Employee"], ["i2", "agent", "Petra", "dbo_Employee"], ["i3", "agent", "Norsk Steel", "dbo_Vendor"], ["i4", "agent", "Fjord Tooling", "dbo_Vendor"], ["i5", "Drill", "drill press 2", "dbo_Work_Center"], ["i6", "Grinder", "the surface grinder", "dbo_Work_Center"]].map(([id, c, name, table]) => ({ id, names: [name], classes: [c], class_history: [], relationships: [{ oracle: "x", state: "resolved", table, key: id, resolved_at: "2026-01-01T00:00:00Z" }], signals: { not_found: [] }, made_in: "s1", made_at: "2026-01-01T00:00:00Z" })),
};
// ADDED AFTER THE FREEZE, and reported apart from the frozen results: --unanswered runs again, with twice the output
// allowance, only the reviews of runs/E/reviews.json that ended with no usable answer (every one of them was a reply
// cut off at the output limit before any answer was written). It writes runs/E/reviews-more.json.
const UNANSWERED = process.argv.includes("--unanswered");
const MAX_TOKENS = UNANSWERED ? 32768 : 16384;
const PLAN = MADE_UP ? [{ graph: "made-up", arm: "signals", rep: 1 }] : RULE_ONLY ? FULL.filter((p) => p.arm === "rule") : UNANSWERED ? readJson("runs/E/reviews.json").reviews.filter((r) => !r.answered).map((r) => ({ graph: r.graph, arm: r.arm, rep: r.rep, ...(r.half ? { half: true } : {}) })) : FULL;
const OUT = MADE_UP ? "made-up" : RULE_ONLY ? "rule-only" : UNANSWERED ? "reviews-more" : "reviews";
mkdirSync(new URL("runs/E/", HERE), { recursive: true });
const log = jsonl(new URL(`runs/E/${OUT === "reviews" ? "calls" : `${OUT}-calls`}.jsonl`, HERE).pathname);
const client = RULE_ONLY ? null : glmClient();
const graphs = new Map([["made-up", madeUp]]);
const graphOf = (name) => graphs.get(name) ?? graphs.set(name, readJson(`runs/${name}/graph.json`)).get(name);
console.log(`part E: ${PLAN.length} reviews (${PLAN.filter((p) => p.arm !== "rule").length} by ${MODEL}, ${PLAN.filter((p) => p.arm === "rule").length} by the no-model rule)`);
const t0 = Date.now();
const reviews = await pool(PLAN, 4, async (p) => {
  const G = graphOf(p.graph);
  const cut = p.half ? half(G) : null;
  const before = stateOf(G, cut);
  const id = `${p.graph}${p.half ? " after 34 notes" : ""}, ${p.arm}, repeat ${p.rep}`;
  if (p.arm === "rule") {
    const operations = ruleOperations(before);
    const { state, log: applied } = applyAll(before, operations);
    return { ...p, id, cut, answered: true, operations, why: "the fixed rule", applied, before, after: state, calls: 0, asked_again: 0, tokens: { in: 0, out: 0 }, cost: 0, ms: 0 };
  }
  const stats = newStats();
  let cost = 0;
  const counting = { model: client.model, chat: async (x) => { const r = await client.chat(x); cost += r.cost ?? 0; return r; } };
  const c0 = Date.now();
  const prompt = reviewPrompt(before, p.arm);
  const r = await ask({ client: counting, prompt, stats, log: (e) => log({ review: id, ...e }), where: {} });
  const operations = r.ok ? r.value.operations : [];
  const { state, log: applied } = applyAll(before, operations);
  console.log(`  ${id}: ${r.ok ? `${operations.length} operations, ${applied.filter((x) => x.applied).length} applied, ${applied.filter((x) => !x.applied).length} refused by code` : "NO USABLE ANSWER"}; ${stats.input} / ${stats.output} tokens; ${Math.round((Date.now() - c0) / 1000)} s`);
  return { ...p, id, cut, answered: r.ok, operations, why: r.ok ? String(r.value.why ?? "").slice(0, 600) : null, applied, before, after: state, prompt_chars: prompt.user.length, calls: stats.calls, asked_again: stats.retries, failed_calls: stats.failed_calls, providers: stats.providers, tokens: { in: stats.input, out: stats.output }, cost: Number(cost.toFixed(6)), ms: Date.now() - c0 };
});
writeFileSync(new URL(`runs/E/${OUT}.json`, HERE), `${JSON.stringify({ at: new Date().toISOString(), model: MODEL, provider_ignored: ["OpenInference"], wall_ms: Date.now() - t0, reviews }, null, 1)}\n`);
if (MADE_UP) console.log(JSON.stringify({ why: reviews[0].why, applied: reviews[0].applied.map((x) => [x.kind, x.applied, x.why]), after: reviews[0].after.instances.map((i) => [i.names[0], i.cls]) }));
const sum = (f) => reviews.reduce((s, r) => s + f(r), 0);
console.log(`done in ${Math.round((Date.now() - t0) / 1000)} s: ${sum((r) => r.calls)} calls, ${sum((r) => r.tokens.in)} / ${sum((r) => r.tokens.out)} tokens, $${sum((r) => r.cost).toFixed(4)}, ${reviews.filter((r) => !r.answered).length} with no usable answer`);
