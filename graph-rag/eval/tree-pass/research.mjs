#!/usr/bin/env node
// The fourth arm, "research" (the coordinator's mechanism; the user said only that analysis needs to be able to
// research the data sources). The same graphs, prompt and view as the "signals" arm, plus the three oracles' READ tools
// (describe_entities and read_records, as the caller holds them in the ingestion rounds; no write tool at all), over at
// most 20 turns, through this work's own stack (stack.sh up; the 85 standard rows). One sentence is added to the
// prompt. Run inside the stack: stack.sh run research a research.mjs
// Writes out/research.jsonl (one line per pass, kept across restarts).
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { mcpSession, runAgent } from "../driver/agent.mjs";
import { openaiClient } from "../driver/models.mjs";
import { oracleTools } from "../signals-r4/source.mjs";
import { GRAPHS, SYSTEM, load, read, view } from "./build.mjs";

export const RESEARCH_SENTENCE = 'You can research the data sources with your read tools to ground a structural decision, and should do so before proposing one; for each proposal also give "checked_in_sources": what you looked up there and what you found.';
export const SYSTEM_RESEARCH = SYSTEM.replace("Nothing you propose is applied now; a person will read it.", `Nothing you propose is applied now; a person will read it. ${RESEARCH_SENTENCE}`);
export const TURNS = 20;
if (SYSTEM_RESEARCH === SYSTEM) throw new Error("the sentence was not placed");
if (process.argv.includes("--plan")) { console.log(SYSTEM_RESEARCH); process.exit(0); }

const OUT = new URL("./out/research.jsonl", import.meta.url);
const odd = JSON.parse(readFileSync(new URL("./out/odd.json", import.meta.url), "utf8"));
const oddSet = (g) => new Set(Object.values(odd[g] ?? {}).flatMap((c) => c.marked));
const { oracles, tables: owner } = read("signals-r4/model/oracles.json");
if (process.env.ORACLE_MODEL !== "glm-5.3-flash") throw new Error("the research arm runs on glm-5.3-flash only");
const client = openaiClient({ baseUrl: process.env.ORACLE_LITELLM_URL, apiKey: process.env.ORACLE_LITELLM_KEY, model: process.env.ORACLE_MODEL, maxTokens: 32768, timeoutMs: 600_000 });
const done = new Set(existsSync(OUT) ? readFileSync(OUT, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)).map((r) => `${r.graph}|${r.rep}`) : []);
const plan = GRAPHS.flatMap((g) => [1, 2, 3].map((rep) => ({ g, rep }))).filter((p) => !done.has(`${p.g.name}|${p.rep}`));
const L = Object.fromEntries(GRAPHS.map((g) => [g.name, load(g)]));
const parseJson = (t) => { const s = String(t ?? "").replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, ""); const a = s.indexOf("{"); const b = s.lastIndexOf("}"); if (a < 0 || b <= a) return null; try { return JSON.parse(s.slice(a, b + 1)); } catch { return null; } };
let next = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (next < plan.length) {
    const p = plan[next++];
    const session = mcpSession(process.env.ORACLE_DAB_URL);
    let n = 0;
    const all = await oracleTools({ session, oracles, owner, onRead: () => `r${++n}`, by: "research" });
    const tools = all.filter((t) => /_(read_records|describe_entities)$/.test(t.name));
    const calls = [];
    const wrapped = tools.map((t) => ({ ...t, call: async (args) => { const r = await t.call(args); calls.push({ tool: t.name, args, error: Boolean(r.error), chars: String(r.text).length }); return r; } }));
    const t0 = Date.now();
    const r = await runAgent({ client, system: SYSTEM_RESEARCH, prompt: view(p.g, L[p.g.name], "signals", oddSet(p.g.name)), tools: wrapped, maxTurns: TURNS });
    const parsed = parseJson(r.text);
    const rec = { graph: p.g.name, set: p.g.set, arm: "research", rep: p.rep, ms: Date.now() - t0, turns: r.turns, stopped: r.stopped ?? null, finish: r.finish ?? null, usage: { input: r.usage.input, output: r.usage.output, calls: r.usage.calls }, tools_offered: tools.map((t) => t.name), read_calls: calls, text: String(r.text ?? "").slice(0, 60000), parsed };
    appendFileSync(OUT, `${JSON.stringify(rec)}\n`);
    console.log(`${p.g.name} research ${p.rep}: ${r.turns} turns, ${calls.length} reads, ${parsed?.proposals?.length ?? "no JSON"} proposals${r.stopped ? `; STOPPED ${r.stopped}` : ""}`);
  }
}));
