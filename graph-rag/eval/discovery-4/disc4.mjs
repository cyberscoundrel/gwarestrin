#!/usr/bin/env node
// Discovery-4: bare-outline discovery with recovery-2's stream client (no max_tokens, no turn cap, reasoning sent back,
// idle abort only), two arms, five passes each:
//   0  discovery-3's discovery prompt as it was, plus one sentence (both arms): RECORD_SENTENCE;
//   S  a clue survey first (survey.mjs; its own agent per pass), the clues checked by code (contradicted ones dropped,
//      unverifiable ones marked), then the structuring agent gets the outline plus the clues and lists on every class
//      the clue ids it rests on ("clues").
//   stack.sh run d4 a disc4.mjs [--concurrency N]     writes out/<arm>-<n>/: survey.json, discovery.json, tree.json
//   node disc4.mjs --plan 0|S                         prints the structuring prompt (S with a placeholder clue)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { mcpSession } from "../driver/agent.mjs";
import { discoverySystem, outlineText } from "./prompts.mjs";
import { oracleTools } from "./source.mjs";
import { runAgentUncapped, streamClient } from "./stream-client.mjs";
import { checkClue, cluesBlock, surveySystem } from "./survey.mjs";

const HERE = new URL("./", import.meta.url);
const readJ = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const { oracles, tables: owner } = readJ("model/oracles.json");
export const OUTLINE = outlineText("bare");
export const RECORD_SENTENCE = "A class is for a kind of thing the organization has or does, never for a kind of record.";
const DIR_END = "never name or shape a class after a table, a column or a record type.";
const STEP2_END = "A kind the outline says no system holds gets no source.";
const TEMPLATE_LINE = `"outline_line": "the outline line's label as written, for example Our people", `;
const SOURCES_END = "Your read tools are named <oracle>_describe_entities (lists a source's tables and their columns) and <oracle>_read_records (reads rows).";
export function structuringSystem(arm, clues = null) {
  let s = discoverySystem(OUTLINE);
  const put = (a, b) => { if (s.split(a).length !== 2) throw new Error(`anchor not once: ${a.slice(0, 40)}`); s = s.replace(a, b); };
  put(DIR_END, `${DIR_END} ${RECORD_SENTENCE}`);
  if (arm === "S") {
    put(SOURCES_END, `${SOURCES_END}\n\n${clues}`);
    put(STEP2_END, `${STEP2_END} List under "clues" the ids of the clues the class rests on, beside its outline line.`);
    put(TEMPLATE_LINE, `${TEMPLATE_LINE}"clues": ["c1", "..."], `);
  }
  return s;
}
const parseJson = (t) => { const s = String(t ?? "").replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, ""); const a = s.indexOf("{"); const b = s.lastIndexOf("}"); if (a < 0 || b <= a) return null; try { return JSON.parse(s.slice(a, b + 1)); } catch { return null; } };
const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };
const isMain = Boolean(process.argv[1]?.endsWith("/disc4.mjs"));
if (isMain && process.argv.includes("--plan")) { const a = arg("plan"); console.log(a === "S" ? structuringSystem("S", cluesBlock([{ id: "c1", type: "category", about: "x", fact: "y", where: { oracle: "trade", table: "dbo_Vendor" }, check: { status: "verified" } }])) : structuringSystem("0")); process.exit(0); }

// discovery-4b: the run below only when this file is the one started (disc4c.mjs imports structuringSystem)
if (isMain) {
if (process.env.ORACLE_MODEL !== "glm-5.3-flash") throw new Error("this test runs on glm-5.3-flash only");
// fixed after the first launch (crash before any tree was written): prompts.mjs reads --outline when first imported,
// so the outline must be on the command line; pushing it here came too late
if (!process.argv.includes("--outline") || process.argv[process.argv.indexOf("--outline") + 1] !== "bare") throw new Error("run with --outline bare");
const { treeOf } = await import("./phases.mjs");
const client = streamClient({ baseUrl: process.env.ORACLE_LITELLM_URL, apiKey: process.env.ORACLE_LITELLM_KEY, model: process.env.ORACLE_MODEL });
async function readTools(calls) {
  const session = mcpSession(process.env.ORACLE_DAB_URL);
  let n = 0;
  const all = (await oracleTools({ session, oracles, owner, onRead: () => `r${++n}`, by: "discovery" })).filter((t) => /_(read_records|describe_entities)$/.test(t.name));
  return all.map((t) => ({ ...t, call: async (a) => { const r = await t.call(a); calls.push({ tool: t.name, args: a, error: Boolean(r.error), chars: String(r.text).length }); return r; } }));
}
async function allRows() {
  const s = mcpSession(process.env.ORACLE_DAB_URL);
  const out = {};
  for (const t of Object.keys(owner)) { const r = await s.call("read_records", { entity: t, first: 1000 }); out[t] = JSON.parse(r.text).result?.value ?? []; }
  return out;
}
const sum = (rq) => ({ requests: rq.length, input: rq.reduce((s, q) => s + q.input, 0), output: rq.reduce((s, q) => s + q.output, 0), reasoning: rq.reduce((s, q) => s + (q.reasoning ?? 0), 0), cost: rq.reduce((s, q) => s + (q.cost ?? 0), 0), finishes: rq.map((q) => q.finish), largest_output: Math.max(0, ...rq.map((q) => q.output)) });
const ROWS = await allRows();
const plan = ["0", "S"].flatMap((arm) => [1, 2, 3, 4, 5].map((n) => ({ arm, n }))).filter((p) => !existsSync(new URL(`./out/${p.arm}-${p.n}/tree.json`, HERE)));
let next = 0;
await Promise.all(Array.from({ length: Number(arg("concurrency") ?? 5) }, async () => {
  while (next < plan.length) {
    const p = plan[next++];
    const tag = `${p.arm}-${p.n}`;
    const dir = new URL(`./out/${tag}/`, HERE);
    mkdirSync(dir, { recursive: true });
    let clues = null;
    if (p.arm === "S") {
      const calls = [];
      const t0 = Date.now();
      const r = await runAgentUncapped({ client, system: surveySystem(OUTLINE, oracles), prompt: "Survey the data sources now.", tools: await readTools(calls), onRequest: (q) => console.log(`${tag} survey turn ${q.turn}: ${q.seconds} s, out ${q.output}, ${q.finish}`) });
      const parsed = parseJson(r.text);
      const checked = (Array.isArray(parsed?.clues) ? parsed.clues : []).map((c) => ({ ...c, check: checkClue(c, ROWS, owner) }));
      writeFileSync(new URL("survey.json", dir), JSON.stringify({ ms: Date.now() - t0, turns: r.turns, stopped: r.stopped, load: sum(r.requests), requests: r.requests, read_calls: calls, text: String(r.text ?? "").slice(0, 100000), json: Boolean(parsed), clues: checked }, null, 1));
      writeFileSync(new URL("survey-conv.json", dir), JSON.stringify(r.messages.slice(1)));
      clues = cluesBlock(checked);
      console.log(`${tag} survey: ${r.turns} turns, ${calls.length} reads, ${checked.length} clues (${["verified", "unverifiable", "contradicted"].map((s) => `${checked.filter((c) => c.check.status === s).length} ${s}`).join(", ")})${parsed ? "" : " NO JSON"}`);
    }
    const calls = [];
    const t0 = Date.now();
    const r = await runAgentUncapped({ client, system: structuringSystem(p.arm, clues), prompt: "Structure the class hierarchy now. Look at the data sources first.", tools: await readTools(calls), onRequest: (q) => console.log(`${tag} structure turn ${q.turn}: ${q.seconds} s, out ${q.output}, ${q.finish}`) });
    const answer = parseJson(r.text);
    const tree = answer ? treeOf(answer) : { classes: [], proposals: [], problems: ["no JSON answer"], mismatches: [], lines_without_class: [], usable: false };
    for (const c of tree.classes) c.clues = (answer?.classes ?? []).find((x) => String(x?.name ?? "").trim().toLowerCase() === c.name.toLowerCase())?.clues ?? null;
    writeFileSync(new URL("discovery.json", dir), JSON.stringify({ arm: p.arm, pass: p.n, ms: Date.now() - t0, turns: r.turns, stopped: r.stopped, load: sum(r.requests), requests: r.requests, read_calls: calls, text: String(r.text ?? "").slice(0, 100000), answer }, null, 1));
    writeFileSync(new URL("discovery-conv.json", dir), JSON.stringify(r.messages.slice(1)));
    writeFileSync(new URL("tree.json", dir), JSON.stringify(tree, null, 1));
    console.log(`${tag}: DONE ${r.turns} turns, ${calls.length} reads, ${tree.classes.length} classes, usable ${tree.usable}${r.stopped ? `; STOPPED ${r.stopped}` : ""}`);
  }
}));
}
