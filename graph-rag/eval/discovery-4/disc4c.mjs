#!/usr/bin/env node
// Discovery-4b, arm C (clue-backed classes): five structuring passes, one per existing survey S-1..S-5 (out/S-<n>/
// survey.json, its checked clues reused unchanged: the same clue block arm S saw). Arm S's structuring prompt with two
// steps changed: step 4 replaced by the coordinator's wording (STEP4_C), and step 1's subclass sentence opened just
// enough not to contradict it (STEP1_C). A class whose outline line matches none takes the line (and so the populate
// mark) of its nearest ancestor that has one: code, after treeOf. Same client, lane and exclusions.
//   stack.sh run d4c a disc4c.mjs --outline bare [--concurrency N]   writes out/C-<n>/discovery.json, tree.json
//   node disc4c.mjs --outline bare --plan                            prints arm C's prompt for survey 1
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { cluesBlock } from "./survey.mjs";

export const STEP1_OLD = "Make a subclass under an outline kind only where the outline itself names the narrower kinds (for example customers and vendors under companies).";
export const STEP1_C = "Make a subclass under an outline kind where the outline itself names the narrower kinds (for example customers and vendors under companies), or where step 4 allows it.";
export const STEP4_OLD = "4. Anything you find in the data sources that the outline lacks is NOT a class: return it as a proposal, with its reason and what you found.";
export const STEP4_C = "4. Something you find in the data sources that the outline lacks becomes a class when checked clues show the organization treats it as a kind of thing: place it under the outline line or framework class it belongs to, and list the clue ids it rests on. A low count does not matter. What rests on no checked clue stays a proposal. A class is for a kind of thing the organization has or does, never for a kind of record.";
const HERE = new URL("./", import.meta.url);
if (!process.argv.includes("--outline") || process.argv[process.argv.indexOf("--outline") + 1] !== "bare") throw new Error("run with --outline bare");
const readJ = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const survey = (n) => readJ(`out/S-${n}/survey.json`);
async function systemC(n) {
  const { structuringSystem } = await import("./disc4.mjs");
  let s = structuringSystem("S", cluesBlock(survey(n).clues));
  for (const [a, b] of [[STEP1_OLD, STEP1_C], [STEP4_OLD, STEP4_C]]) { if (s.split(a).length !== 2) throw new Error(`step not found once: ${a.slice(0, 40)}`); s = s.replace(a, b); }
  return s;
}
if (process.argv.includes("--plan")) { process.env.D4_PLAN_ONLY = "1"; console.log(await systemC(1)); process.exit(0); }

if (process.env.ORACLE_MODEL !== "glm-5.3-flash") throw new Error("this test runs on glm-5.3-flash only");
const { mcpSession } = await import("../driver/agent.mjs");
const { oracleTools } = await import("./source.mjs");
const { runAgentUncapped, streamClient } = await import("./stream-client.mjs");
const { treeOf } = await import("./phases.mjs");
const { oracles, tables: owner } = readJ("model/oracles.json");
const client = streamClient({ baseUrl: process.env.ORACLE_LITELLM_URL, apiKey: process.env.ORACLE_LITELLM_KEY, model: process.env.ORACLE_MODEL });
const parseJson = (t) => { const s = String(t ?? "").replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, ""); const a = s.indexOf("{"); const b = s.lastIndexOf("}"); if (a < 0 || b <= a) return null; try { return JSON.parse(s.slice(a, b + 1)); } catch { return null; } };
const sum = (rq) => ({ requests: rq.length, input: rq.reduce((s, q) => s + q.input, 0), output: rq.reduce((s, q) => s + q.output, 0), reasoning: rq.reduce((s, q) => s + (q.reasoning ?? 0), 0), cost: rq.reduce((s, q) => s + (q.cost ?? 0), 0), finishes: rq.map((q) => q.finish), largest_output: Math.max(0, ...rq.map((q) => q.output)) });
const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };
const plan = [1, 2, 3, 4, 5].filter((n) => !existsSync(new URL(`./out/C-${n}/tree.json`, HERE)));
let next = 0;
await Promise.all(Array.from({ length: Number(arg("concurrency") ?? 5) }, async () => {
  while (next < plan.length) {
    const n = plan[next++];
    const tag = `C-${n}`;
    const dir = new URL(`./out/${tag}/`, HERE);
    mkdirSync(dir, { recursive: true });
    const calls = [];
    const session = mcpSession(process.env.ORACLE_DAB_URL);
    let k = 0;
    const tools = (await oracleTools({ session, oracles, owner, onRead: () => `r${++k}`, by: "discovery" })).filter((t) => /_(read_records|describe_entities)$/.test(t.name)).map((t) => ({ ...t, call: async (a) => { const r = await t.call(a); calls.push({ tool: t.name, args: a, error: Boolean(r.error), chars: String(r.text).length }); return r; } }));
    const t0 = Date.now();
    const r = await runAgentUncapped({ client, system: await systemC(n), prompt: "Structure the class hierarchy now. Look at the data sources first.", tools, onRequest: (q) => console.log(`${tag} structure turn ${q.turn}: ${q.seconds} s, out ${q.output}, ${q.finish}`) });
    const answer = parseJson(r.text);
    const tree = answer ? treeOf(answer) : { classes: [], proposals: [], problems: ["no JSON answer"], mismatches: [], lines_without_class: [], usable: false };
    for (const c of tree.classes) c.clues = (answer?.classes ?? []).find((x) => String(x?.name ?? "").trim().toLowerCase() === c.name.toLowerCase())?.clues ?? null;
    // a class beyond the outline takes the line, and so the populate mark, of its nearest ancestor that has one
    const byName = new Map(tree.classes.map((c) => [c.name, c]));
    const lineUp = (c, seen = new Set()) => { for (const p of c.parents) { const q = byName.get(p); if (!q || seen.has(p)) continue; seen.add(p); if (q.line) return q; const u = lineUp(q, seen); if (u) return u; } return null; };
    for (const c of tree.classes) if (!c.given && !c.line) { const u = lineUp(c); if (u) Object.assign(c, { line: u.line, populate: u.populate, line_inherited_from: u.name }); }
    writeFileSync(new URL("discovery.json", dir), JSON.stringify({ arm: "C", pass: n, survey: `S-${n}`, ms: Date.now() - t0, turns: r.turns, stopped: r.stopped, load: sum(r.requests), requests: r.requests, read_calls: calls, text: String(r.text ?? "").slice(0, 100000), answer }, null, 1));
    writeFileSync(new URL("discovery-conv.json", dir), JSON.stringify(r.messages.slice(1)));
    writeFileSync(new URL("tree.json", dir), JSON.stringify(tree, null, 1));
    console.log(`${tag}: DONE ${r.turns} turns, ${calls.length} reads, ${tree.classes.length} classes, usable ${tree.usable}${r.stopped ? `; STOPPED ${r.stopped}` : ""}`);
  }
}));
