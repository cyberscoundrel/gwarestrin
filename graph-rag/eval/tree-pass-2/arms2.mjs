#!/usr/bin/env node
// Tree pass 2: two arms, "directed" and "lookup", over the same graphs as tree-pass (signals view, the frozen Jev
// odd-one-out marks copied from tree-pass; no new Jev call). GLM 5.3 Flash through this work's own stack.
//   stack.sh run directed a arms2.mjs --arm directed      stack.sh run lookup a arms2.mjs --arm lookup
//   node arms2.mjs --arm lookup --plan                      prints the system prompt only
// directed: the earlier research arm exactly (all the read tools, describe_entities included) plus THE DIRECTION.
// lookup:   the signals view, THE DIRECTION, and one call only, source_lookup {name} (the coordinator's restriction).
// Both may also propose split_instance (the coordinator's). Writes out/<arm>.jsonl.
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { mcpSession, runAgent } from "../driver/agent.mjs";
import { openaiClient } from "../driver/models.mjs";
import { compact, significant, toks } from "../signals-r5/match.mjs";
import { oracleTools } from "../signals-r4/source.mjs";
import { GRAPHS, SYSTEM, load, read, view } from "./build.mjs";
import { RESEARCH_SENTENCE } from "./research-sentence.mjs";

const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };
const ARM = arg("arm");
if (!["directed", "lookup"].includes(ARM)) throw new Error("--arm directed|lookup");

// THE DIRECTION: the user's, worded close to their words
export const DIRECTION = `The direction for this pass (the user's): this process is "intended to coerce the graph to better generalize the organization", not to serve as "an exploration tool" of the data sources. Derive every class proposal only from what the graph shows: its instances, the notes (sections) about them, and the relationships between instances. Use the data sources only to check facts about particular instances: whether a named thing exists there, what it is, which of two things a name means. Never name or shape a class after a data source's tables, columns or record types: those are abstractions that are only meaningful to the ERP software they come from, not kinds of things in the organization.`;
export const LOOKUP_SENTENCE = 'You can look up a particular instance\'s name in the data sources with source_lookup to check a fact about it, and should do so before proposing a change that depends on such a fact; for each proposal also give "checked_in_sources": what you looked up there and what you found.';
export const SPLIT_INSTANCE = `- split_instance: one instance (node) that stands for two different members, divided into two, saying which of its names, sections and relationships belong to each.`;
export const SPLIT_INSTANCE_JSON = `  {"kind": "split_instance", "instance": "i25", "into": [{"is": "one line saying which member this is", "names": ["..."], "sections": ["ux-..."], "relationships": ["..."]}, {"is": "...", "names": ["..."], "sections": ["..."], "relationships": ["..."]}], "evidence": "..."},`;
const add = (s, after, text) => { if (!s.includes(after)) throw new Error(`prompt anchor missing: ${after.slice(0, 50)}`); return s.replace(after, `${after}${text}`); };
export function systemFor(arm) {
  let s = SYSTEM;
  s = add(s, "- move: one instance moved to another existing class.", `\n${SPLIT_INSTANCE}`);
  s = add(s, `  {"kind": "move", "instance": "i7", "to": "...", "evidence": "..."}`, "");
  s = s.replace(`  {"kind": "move", "instance": "i7", "to": "...", "evidence": "..."}\n]`, `  {"kind": "move", "instance": "i7", "to": "...", "evidence": "..."},\n${SPLIT_INSTANCE_JSON.replace(/,$/, "")}\n]`);
  s = add(s, "Nothing you propose is applied now; a person will read it.", ` ${arm === "directed" ? RESEARCH_SENTENCE : LOOKUP_SENTENCE}\n\n${DIRECTION}`);
  if (!s.includes('"kind": "split_instance"')) throw new Error("split_instance not in the JSON template");
  return s;
}
if (process.argv.includes("--plan")) { console.log(systemFor(ARM)); process.exit(0); }

// source_lookup: code searches the three sources for rows that carry a name (the matching is stated in the report):
//   a row matches when (1) one of its text cells, in the compact form of names.mjs/match.mjs (letters and digits only,
//   "gauge" read as "gage", a trailing "'s" off), equals the name's compact form or contains it (the name's compact form
//   three characters or longer), or (2) every significant token of the name is among the tokens of the row's text cells.
//   Cells compared: every column holding text (strings), the key included. At most 10 rows, exact cell matches first.
const LIMIT = 10;
const { oracles, tables: owner } = read("signals-r4/model/oracles.json");
const session = mcpSession(process.env.ORACLE_DAB_URL);
let ROWS = null;
async function allRows() {
  if (ROWS) return ROWS;
  ROWS = [];
  for (const entity of Object.keys(owner)) {
    const r = await session.call("read_records", { entity, first: 1000 });
    if (r.error) throw new Error(`read ${entity}: ${r.text.slice(0, 200)}`);
    for (const row of JSON.parse(r.text).result?.value ?? []) ROWS.push({ oracle: owner[entity], table: entity, row });
  }
  return ROWS;
}
const keyOf = (table, row) => { const k = { dbo_Customer: "Customer", dbo_Vendor: "Vendor", dbo_Work_Center: "Work_Center", dbo_Employee: "Employee", dbo_Equipment: "Equipment", dbo_Material: "Material", dbo_Sales_Order: "Sales_Order", dbo_Job: "Job", dbo_Job_Operation: "Job_Operation", dbo_Time_Punch: "Time_Punch", dbo_Purchase_Order: "Purchase_Order", dbo_Maintenance: "Maintenance" }[table]; return row[k]; };
export async function sourceLookup(name) {
  const n = String(name ?? "").trim();
  if (!n) return { ok: false, error: 'give "name": the instance\'s name as the graph has it' };
  const c = compact(n);
  const sig = significant(toks(n));
  const hits = [];
  for (const x of await allRows()) {
    const cells = Object.values(x.row).filter((v) => typeof v === "string");
    const exact = cells.some((v) => compact(v) === c);
    const contains = c.length >= 3 && cells.some((v) => compact(v).includes(c));
    const rowToks = new Set(cells.flatMap((v) => toks(v)));
    const every = sig.length > 0 && sig.every((w) => rowToks.has(w));
    if (exact || contains || every) hits.push({ exact, x });
  }
  hits.sort((a, b) => Number(b.exact) - Number(a.exact));
  return { ok: true, name: n, rows_found: hits.length, shown: Math.min(LIMIT, hits.length), rows: hits.slice(0, LIMIT).map(({ x }) => ({ source: x.oracle, table: x.table, key: keyOf(x.table, x.row), fields: x.row })) };
}

const OUT = new URL(`./out/${ARM}.jsonl`, import.meta.url);
const odd = JSON.parse(readFileSync(new URL("./out/odd.json", import.meta.url), "utf8"));
const oddSet = (g) => new Set(Object.values(odd[g] ?? {}).flatMap((c) => c.marked));
if (process.env.ORACLE_MODEL !== "glm-5.3-flash") throw new Error("this pass runs on glm-5.3-flash only");
const client = openaiClient({ baseUrl: process.env.ORACLE_LITELLM_URL, apiKey: process.env.ORACLE_LITELLM_KEY, model: process.env.ORACLE_MODEL, maxTokens: 32768, timeoutMs: 600_000 });
const done = new Set(existsSync(OUT) ? readFileSync(OUT, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)).map((r) => `${r.graph}|${r.rep}`) : []);
const plan = GRAPHS.flatMap((g) => [1, 2, 3].map((rep) => ({ g, rep }))).filter((p) => !done.has(`${p.g.name}|${p.rep}`));
const L = Object.fromEntries(GRAPHS.map((g) => [g.name, load(g)]));
const parseJson = (t) => { const s = String(t ?? "").replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, ""); const a = s.indexOf("{"); const b = s.lastIndexOf("}"); if (a < 0 || b <= a) return null; try { return JSON.parse(s.slice(a, b + 1)); } catch { return null; } };
const SYS = systemFor(ARM);
let next = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (next < plan.length) {
    const p = plan[next++];
    const calls = [];
    let tools;
    if (ARM === "directed") {
      const s2 = mcpSession(process.env.ORACLE_DAB_URL);
      let n = 0;
      tools = (await oracleTools({ session: s2, oracles, owner, onRead: () => `r${++n}`, by: "research" })).filter((t) => /_(read_records|describe_entities)$/.test(t.name));
    } else {
      tools = [{ name: "source_lookup", description: "Look up a particular instance's name in the shop's data sources. Code returns the rows that carry that name (which source, which table, the key and the row's fields), at most 10.", schema: { type: "object", properties: { name: { type: "string", description: "The instance's name, as the graph has it." } }, required: ["name"] }, call: async (a) => { const r = await sourceLookup(a.name); return { text: JSON.stringify(r), error: !r.ok }; } }];
    }
    const wrapped = tools.map((t) => ({ ...t, call: async (args) => { const r = await t.call(args); calls.push({ tool: t.name, args, error: Boolean(r.error), chars: String(r.text).length }); return r; } }));
    const t0 = Date.now();
    const r = await runAgent({ client, system: SYS, prompt: view(p.g, L[p.g.name], "signals", oddSet(p.g.name)), tools: wrapped, maxTurns: 20 });
    const parsed = parseJson(r.text);
    appendFileSync(OUT, `${JSON.stringify({ graph: p.g.name, set: p.g.set, arm: ARM, rep: p.rep, ms: Date.now() - t0, turns: r.turns, stopped: r.stopped ?? null, finish: r.finish ?? null, usage: { input: r.usage.input, output: r.usage.output, calls: r.usage.calls }, tools_offered: tools.map((t) => t.name), read_calls: calls, text: String(r.text ?? "").slice(0, 60000), parsed })}\n`);
    console.log(`${p.g.name} ${ARM} ${p.rep}: ${r.turns} turns, ${calls.length} calls, ${parsed?.proposals?.length ?? "no JSON"} proposals${r.stopped ? `; STOPPED ${r.stopped}` : ""}`);
  }
}));
