#!/usr/bin/env node
// Discovery-6, arm "one": one plain agent builds the whole class tree. One conversation per run, the prompt being the
// coordinator's text (prompt-one.md, verbatim, with <outline-bare.md> replaced by discovery-3's bare outline) followed
// only by the output-format section of discovery-4's prompt (FORMAT below; its "proposals" line cut, see the report).
// Sent as the only message (no system message). Tools: the read tools the discovery-4 structuring passes had. Stream
// client: no max_tokens, no turn cap, reasoning sent back, 15-minute idle abort. A run with no tree is retried once.
//   stack.sh run one a one.mjs --outline bare      writes out/one-<n>/ (tree.json, discovery.json, conv.json; attempt-1/
//                                                  when retried) and out/prompt-final.md
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { outlineText } from "./prompts.mjs";

const HERE = new URL("./", import.meta.url);
const readJ = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
if (!process.argv.includes("--outline") || process.argv[process.argv.indexOf("--outline") + 1] !== "bare") throw new Error("run with --outline bare");
export const FORMAT = `THE ANSWER
When you have looked enough, answer with one JSON object and nothing else:
{"classes": [
  {"name": "...", "outline_line": "the outline line's label as written, for example Our people", "parents": ["..."], "members_are": "one line saying what its members are",
   "populate": true,
   "sources": [{"oracle": "production|people|trade", "table": "the entity as the read tool names it, for example dbo_Customer", "list_all": {"tool": "<oracle>_read_records", "arguments": {"entity": "...", "first": 1000}}}]}
]}`;
export const PROMPT = `${readFileSync(new URL("./prompt-one.md", HERE), "utf8").trim().replace("<outline-bare.md>", outlineText("bare"))}\n\n${FORMAT}`;
const isMain = Boolean(process.argv[1]?.endsWith("/one.mjs"));
if (isMain && process.argv.includes("--plan")) { console.log(PROMPT); process.exit(0); }
if (isMain) {
  if (process.env.ORACLE_MODEL !== "glm-5.3-flash") throw new Error("this test runs on glm-5.3-flash only");
  const { mcpSession } = await import("../driver/agent.mjs");
  const { oracleTools } = await import("./source.mjs");
  const { runAgentUncapped, streamClient } = await import("./stream-client.mjs");
  const { treeOf } = await import("./phases.mjs");
  const { oracles, tables: owner } = readJ("model/oracles.json");
  writeFileSync(new URL("out/prompt-final.md", HERE), `${PROMPT}\n`);
  const client = streamClient({ baseUrl: process.env.ORACLE_LITELLM_URL, apiKey: process.env.ORACLE_LITELLM_KEY, model: process.env.ORACLE_MODEL });
  const parseJson = (t) => { const s = String(t ?? "").replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, ""); const a = s.indexOf("{"); const b = s.lastIndexOf("}"); if (a < 0 || b <= a) return null; try { return JSON.parse(s.slice(a, b + 1)); } catch { return null; } };
  const sum = (rq) => ({ requests: rq.length, input: rq.reduce((s, q) => s + q.input, 0), output: rq.reduce((s, q) => s + q.output, 0), reasoning: rq.reduce((s, q) => s + (q.reasoning ?? 0), 0), cost: rq.reduce((s, q) => s + (q.cost ?? 0), 0), finishes: rq.map((q) => q.finish), largest_output: Math.max(0, ...rq.map((q) => q.output)) });
  const attempt = async (tag) => {
    const calls = [];
    const session = mcpSession(process.env.ORACLE_DAB_URL);
    let k = 0;
    const tools = (await oracleTools({ session, oracles, owner, onRead: () => `r${++k}`, by: "discovery" })).filter((t) => /_(read_records|describe_entities)$/.test(t.name)).map((t) => ({ ...t, call: async (a) => { const r = await t.call(a); calls.push({ tool: t.name, args: a, error: Boolean(r.error), chars: String(r.text).length }); return r; } }));
    const t0 = Date.now();
    const r = await runAgentUncapped({ client, system: null, prompt: PROMPT, tools, onRequest: (q) => console.log(`${tag} turn ${q.turn}: ${q.seconds} s, out ${q.output}, ${q.finish}, ${q.tool_calls} tool calls`) });
    const answer = parseJson(r.text);
    const tree = answer ? treeOf(answer) : { classes: [], proposals: [], problems: ["no JSON answer"], mismatches: [], lines_without_class: [], usable: false };
    return { r, calls, answer, tree, ms: Date.now() - t0 };
  };
  const plan = [1, 2, 3, 4, 5].filter((n) => !existsSync(new URL(`./out/one-${n}/tree.json`, HERE)));
  await Promise.all(plan.map(async (n) => {
    const tag = `one-${n}`;
    const dir = new URL(`./out/${tag}/`, HERE);
    mkdirSync(dir, { recursive: true });
    const save = (d, x) => { mkdirSync(d, { recursive: true }); writeFileSync(new URL("discovery.json", d), JSON.stringify({ ms: x.ms, turns: x.r.turns, stopped: x.r.stopped, finish: x.r.finish ?? null, load: sum(x.r.requests), requests: x.r.requests, read_calls: x.calls, text: String(x.r.text ?? "").slice(0, 150000), answer: x.answer }, null, 1)); writeFileSync(new URL("conv.json", d), JSON.stringify(x.r.messages)); writeFileSync(new URL("tree.json", d), JSON.stringify(x.tree, null, 1)); };
    let x = await attempt(tag);
    if (!x.tree.usable) { save(new URL("attempt-1/", dir), x); console.log(`${tag}: no tree, retrying once`); x = await attempt(`${tag} retry`); }
    save(dir, x);
    console.log(`${tag}: DONE ${x.r.turns} turns, ${x.calls.length} reads, ${x.tree.classes.length} classes, usable ${x.tree.usable}${x.r.stopped ? `; STOPPED ${x.r.stopped}` : ""}`);
  }));
}
