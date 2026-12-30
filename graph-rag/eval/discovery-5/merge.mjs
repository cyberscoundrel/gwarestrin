#!/usr/bin/env node
// Discovery-5, stage 1: an orchestrating agent merges five discovery passes into one class tree (the merge design is
// this agent's). Inputs, unchanged: the five trees of a set in ../discovery-4/out (D1-1..5, or C-1..5) with their
// proposals, the five surveys' checked clues (../discovery-4/out/S-n/survey.json; ids namespaced S<n>.c<k>; contradicted
// clues left out as the structuring passes saw them), and the bare outline. Read access to the sources. Stream client:
// no max_tokens, no turn cap, reasoning sent back.
//   stack.sh run m5 a merge.mjs --outline bare [--concurrency N]   5 repeats on D1, 3 on C: out/merge-<set>-<r>/
//   node merge.mjs --outline bare --plan D1                         prints the system prompt and the input message
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { outlineText, RULED } from "./prompts.mjs";

const HERE = new URL("./", import.meta.url);
const D4 = new URL("../discovery-4/out/", HERE);
const readD4 = (f) => JSON.parse(readFileSync(new URL(f, D4), "utf8"));
const readJ = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
if (!process.argv.includes("--outline") || process.argv[process.argv.indexOf("--outline") + 1] !== "bare") throw new Error("run with --outline bare");
const { oracles } = readJ("model/oracles.json");
export const OUTLINE = outlineText("bare");
export const SETS = { D1: 5, C: 3 };

export const MERGE_SYSTEM = `You are the orchestrating agent of a small machine shop's knowledge graph. The graph is empty. Five discovery agents each structured a class tree from the same outline and the same data sources. Before them, a survey of the data sources found clues, and code checked each clue against the sources. Your task is to make the one class tree the graph will start from.

THE FRAMEWORK
- A class is a kind of thing in the organisation. A subclass is a narrower kind under a parent class. A class may have several parents. An instance is one particular member of a class.
- Six classes are given and stay as the roots and their two subclasses:
${RULED.map((c) => `  - ${c.name}${c.parents.length ? ` (a subclass of ${c.parents.join(", ")})` : ""}: ${c.description}`).join("\n")}

THE OUTLINE, written by the people who run the shop:
"""
${OUTLINE}
"""

THE DATA SOURCES (the graph calls a data source an oracle)
${oracles.map((o) => `- ${o.oracle}: ${o.description}`).join("\n")}
Your read tools are named <oracle>_describe_entities and <oracle>_read_records. Use them to check a point where the passes disagree.

HOW TO MERGE
- A class that recurs across the five passes is a signal for it.
- A kind that no table holds but that rests on a checked clue may be kept even if only one pass made it, because no source can say it. Such a class has no data source.
- A class is for a kind of thing the organization has or does, never for a kind of record. Do not keep a class only because a table exists.
- Where the passes disagree on a parent, a name or a source, choose, and say why in one line.
- Every class lists the passes that had it and the clue ids it rests on. Make no class that is in no pass and rests on no checked clue.
- Map each class with a source to the oracle and table that hold its members, with a read that lists every member (filtered if the table also holds rows that are not members), as the passes did.
- Give each class the populate mark its outline line states: "In the graph from the start" is true; "Leave these in our systems" and "Leave in our systems where a system holds them" are false.

THE ANSWER
When you are done, answer with one JSON object and nothing else:
{"classes": [
  {"name": "...", "outline_line": "the outline line's label as written", "parents": ["..."], "members_are": "one line saying what its members are",
   "populate": true,
   "sources": [{"oracle": "production|people|trade", "table": "dbo_...", "list_all": {"tool": "<oracle>_read_records", "arguments": {"entity": "...", "first": 1000}}}],
   "passes": [1, 3], "clues": ["S1.c3", "..."], "why": "one line where the passes disagreed and you chose, or empty"}
],
 "proposals": [{"name": "...", "why": "..."}]}`;

export function inputs(set) {
  const passes = [];
  const clues = [];
  for (let n = 1; n <= 5; n++) {
    const D = readD4(`${set}-${n}/discovery.json`);
    const a = D.answer ?? { classes: [], proposals: [] };
    passes.push({ pass: n, classes: (a.classes ?? []).map((c) => ({ name: c.name, outline_line: c.outline_line, parents: c.parents, members_are: c.members_are, populate: c.populate, sources: (c.sources ?? []).map((s) => ({ oracle: s.oracle, table: s.table, ...(s.list_all?.arguments?.filter ? { filter: s.list_all.arguments.filter } : {}) })), clues: (c.clues ?? []).map((k) => `S${n}.${k}`) })), proposals: (a.proposals ?? []).map((p) => ({ name: p.name, why: p.why })) });
    for (const c of readD4(`S-${n}/survey.json`).clues) if (c.check.status !== "contradicted") clues.push({ id: `S${n}.${c.id}`, type: c.type, checked: c.check.status === "verified" ? "verified" : "unverified", about: c.about, fact: c.fact, where: `${c.where?.oracle ?? "?"} ${c.where?.table ?? "?"}${c.where?.column ? `.${c.where.column}` : ""}` });
  }
  return { passes, clues };
}
export function mergeMessage(set) {
  const { passes, clues } = inputs(set);
  return [`THE FIVE PASSES (each its classes and proposals; a pass with no classes gave no answer):`, ...passes.map((p) => `PASS ${p.pass}\n${JSON.stringify({ classes: p.classes, proposals: p.proposals })}`), "", `THE CLUES (ids S<survey>.c<n>; the survey of pass n is S<n>):`, ...clues.map((c) => `- ${c.id} [${c.type}, ${c.checked}] about ${JSON.stringify(c.about)}: ${c.fact} (where: ${c.where})`), "", "Make the one tree now."].join("\n");
}
const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };
const isMain = Boolean(process.argv[1]?.endsWith("/merge.mjs"));
if (isMain && process.argv.includes("--plan")) { console.log(MERGE_SYSTEM); console.log("\n=====\n"); console.log(mergeMessage(arg("plan") ?? "D1")); process.exit(0); }
if (isMain) {
  if (process.env.ORACLE_MODEL !== "glm-5.3-flash") throw new Error("this test runs on glm-5.3-flash only");
  const { mcpSession } = await import("../driver/agent.mjs");
  const { oracleTools } = await import("./source.mjs");
  const { runAgentUncapped, streamClient } = await import("./stream-client.mjs");
  const { treeOf } = await import("./phases.mjs");
  const { tables: owner } = readJ("model/oracles.json");
  const client = streamClient({ baseUrl: process.env.ORACLE_LITELLM_URL, apiKey: process.env.ORACLE_LITELLM_KEY, model: process.env.ORACLE_MODEL });
  const parseJson = (t) => { const s = String(t ?? "").replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, ""); const a = s.indexOf("{"); const b = s.lastIndexOf("}"); if (a < 0 || b <= a) return null; try { return JSON.parse(s.slice(a, b + 1)); } catch { return null; } };
  const sum = (rq) => ({ requests: rq.length, input: rq.reduce((s, q) => s + q.input, 0), output: rq.reduce((s, q) => s + q.output, 0), reasoning: rq.reduce((s, q) => s + (q.reasoning ?? 0), 0), cost: rq.reduce((s, q) => s + (q.cost ?? 0), 0), finishes: rq.map((q) => q.finish), largest_output: Math.max(0, ...rq.map((q) => q.output)) });
  const plan = Object.entries(SETS).flatMap(([set, k]) => Array.from({ length: k }, (_, i) => ({ set, r: i + 1 }))).filter((p) => !existsSync(new URL(`./out/merge-${p.set}-${p.r}/tree.json`, HERE)));
  let next = 0;
  await Promise.all(Array.from({ length: Number(arg("concurrency") ?? 8) }, async () => {
    while (next < plan.length) {
      const p = plan[next++];
      const tag = `merge-${p.set}-${p.r}`;
      const dir = new URL(`./out/${tag}/`, HERE);
      mkdirSync(dir, { recursive: true });
      const calls = [];
      const session = mcpSession(process.env.ORACLE_DAB_URL);
      let k = 0;
      const tools = (await oracleTools({ session, oracles, owner, onRead: () => `r${++k}`, by: "merge" })).filter((t) => /_(read_records|describe_entities)$/.test(t.name)).map((t) => ({ ...t, call: async (a) => { const r = await t.call(a); calls.push({ tool: t.name, args: a, error: Boolean(r.error), chars: String(r.text).length }); return r; } }));
      const t0 = Date.now();
      const r = await runAgentUncapped({ client, system: MERGE_SYSTEM, prompt: mergeMessage(p.set), tools, onRequest: (q) => console.log(`${tag} turn ${q.turn}: ${q.seconds} s, out ${q.output}, ${q.finish}`) });
      const answer = parseJson(r.text);
      const tree = answer ? treeOf(answer) : { classes: [], proposals: [], problems: ["no JSON answer"], mismatches: [], lines_without_class: [], usable: false };
      for (const c of tree.classes) { const a = (answer?.classes ?? []).find((x) => String(x?.name ?? "").trim().toLowerCase() === c.name.toLowerCase()); Object.assign(c, { passes: a?.passes ?? null, clues: a?.clues ?? null, why: a?.why ?? null }); }
      writeFileSync(new URL("merge.json", dir), JSON.stringify({ set: p.set, repeat: p.r, ms: Date.now() - t0, turns: r.turns, stopped: r.stopped, load: sum(r.requests), requests: r.requests, read_calls: calls, text: String(r.text ?? "").slice(0, 150000), answer }, null, 1));
      writeFileSync(new URL("conv.json", dir), JSON.stringify(r.messages.slice(1)));
      writeFileSync(new URL("tree.json", dir), JSON.stringify(tree, null, 1));
      console.log(`${tag}: DONE ${r.turns} turns, ${calls.length} reads, ${tree.classes.length} classes, usable ${tree.usable}${r.stopped ? `; STOPPED ${r.stopped}` : ""}`);
    }
  }));
}
