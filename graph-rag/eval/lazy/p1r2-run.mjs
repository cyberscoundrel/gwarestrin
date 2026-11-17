#!/usr/bin/env node
// Probe 1, round two, one arm and one repetition. The agent loop, the tasks (p1-tasks.json), the system text, the
// 8-turn limit and the per-task dumps are round one's (p1-run.mjs). What differs is where the source nodes in the
// prompt come from:
//
//   node p1r2-run.mjs --arm B --rep 1    arm B again, with source-nodes-v2.txt (the 12 nodes with two more hint lines):
//                                        the nodes of the task's tables, taken from the task key, as in round one
//   node p1r2-run.mjs --arm C --rep 1    the chained check: nothing is taken from the key. For each task one GLM call
//                                        (catalogue-r2.mjs, wording TASK) reads the catalogue of all 114 source nodes
//                                        and picks from the task's wording; the caller gets the full text of whatever
//                                        was picked, real (v2) or decoy. If nothing is picked, the caller gets no
//                                        hints at all (round one's arm A prompt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { mcpSession, runAgent, toolsFrom } from "../driver/agent.mjs";
import { openaiClient } from "../driver/models.mjs";
import { chatClient, newStats } from "../pipeline/llm.mjs";
import { TABLES, keyColumn } from "../../../test-sql/data.mjs";
import { pick } from "./catalogue-r2.mjs";
import { HERE, args, env, jsonl, parseNodes, pool } from "./lib.mjs";

const a = args();
const ARM = String(a.arm ?? "");
if (!["B", "C"].includes(ARM)) throw new Error("--arm B or C");
const REP = Number(a.rep ?? 1);
const E = env();
const OUT = new URL(`runs/p1r2-${ARM}-${REP}/`, HERE);
mkdirSync(OUT, { recursive: true });
const log = jsonl(new URL("events.jsonl", OUT).pathname);
const tasks = JSON.parse(readFileSync(new URL("p1-tasks.json", HERE), "utf8"));
const real = parseNodes("source-nodes-v2.txt");
const decoys = parseNodes("decoy-nodes.txt");
const nodes = new Map([...real, ...decoys].map((n) => [n.name, n.text]));
const realNames = new Set(real.map((n) => n.name));
const only = typeof a.only === "string" ? new Set(a.only.split(",")) : null;
const MAX_TURNS = 8;

const SYSTEM = `You work the office computer for a small machine shop. People from the floor and the office ask you things or tell you things, and you look them up or enter them in the shop's ERP database through the mssql tools. Today is Tuesday, ${tasks.today}.
- For a question: find the answer in the database and reply in one or two plain sentences with the facts asked for (ids, names, dates and numbers as the database has them).
- For something to enter or change: make exactly that change in the database and nothing more, then say in one sentence what you changed.
- If the database does not hold it, or the change is refused, say so plainly. Do not guess.`;
const withNodes = (ask, names) => (names.length ? `${ask}\n\n---\nSource nodes the shop's knowledge graph returned for this (where the data lives and how to query it):\n\n${names.map((n) => nodes.get(n) ?? (() => { throw new Error(`no source node ${n}`); })()).join("\n\n")}` : ask);

const client = openaiClient({ baseUrl: E.litellm, apiKey: E.key, model: E.model, maxTokens: 16384, timeoutMs: 300_000 });
const picker = chatClient({ baseUrl: E.litellm, apiKey: E.key, model: E.model, maxTokens: 16384 });
const pickStats = newStats();
const dab = mcpSession(E.dab);
const READ = ["describe_entities", "read_records"];
const WRITE = [...READ, "create_record", "update_record"];

async function dump() {
  const out = {};
  for (const table of Object.keys(TABLES)) {
    const r = await dab.call("read_records", { entity: `dbo_${table}`, first: 1000 });
    if (r.error) throw new Error(`dump ${table}: ${r.text.slice(0, 200)}`);
    const j = JSON.parse(r.text);
    if (j.result?.after) throw new Error(`dump ${table}: more than one page`);
    out[table] = { pk: keyColumn(table), rows: j.result?.value ?? [] };
  }
  return out;
}
const same = (x, y) => {
  if (x === y) return true;
  if (x === null || x === undefined || y === null || y === undefined) return x == y; // eslint-disable-line eqeqeq
  if (typeof x === "number" || typeof y === "number") return Number(x) === Number(y);
  return String(x) === String(y);
};
function diff(before, after) {
  const out = [];
  for (const table of Object.keys(after)) {
    const pk = after[table].pk;
    const b = new Map(before[table].rows.map((r) => [String(r[pk]), r]));
    const n = new Map(after[table].rows.map((r) => [String(r[pk]), r]));
    for (const [k, row] of n) {
      const old = b.get(k);
      if (!old) out.push({ table, key: row[pk], kind: "created", after: row });
      else {
        const columns = Object.keys(row).filter((c) => !same(old[c], row[c]));
        if (columns.length) out.push({ table, key: row[pk], kind: "updated", columns, before: Object.fromEntries(columns.map((c) => [c, old[c]])), after: Object.fromEntries(columns.map((c) => [c, row[c]])) });
      }
    }
    for (const [k, row] of b) if (!n.has(k)) out.push({ table, key: row[pk], kind: "deleted", before: row });
  }
  return out;
}

async function runTask(t, toolNames) {
  // arm C: the pick comes first, from the task's wording alone
  let picked = null;
  let picking = null;
  if (ARM === "C") {
    picking = await pick({ client: picker, text: t.ask, wording: "TASK", stats: pickStats, log: (e) => log({ task: t.id, pick: true, ...e }) });
    picked = picking.chosen;
    log({ task: t.id, picked, expected: t.tables });
  }
  const given = ARM === "B" ? t.tables : (picked ?? []);
  const base = await toolsFrom([{ prefix: "mssql", session: dab, only: toolNames }]);
  const calls = [];
  const tools = base.map((tool) => ({
    ...tool,
    call: async (argsIn) => {
      const t0 = Date.now();
      const r = await tool.call(argsIn);
      calls.push({ tool: tool.name, args: argsIn, error: Boolean(r.error), text: String(r.text).slice(0, 1500), ms: Date.now() - t0 });
      return r;
    },
  }));
  const t0 = Date.now();
  const r = await runAgent({ client, system: SYSTEM, prompt: withNodes(t.ask, given), tools, maxTurns: MAX_TURNS, log: (e) => log({ task: t.id, ...e }) });
  const offered = new Set(tools.map((x) => x.name));
  const asked = r.messages.filter((m) => m.role === "assistant").flatMap((m) => m.toolCalls ?? []);
  const malformed = asked.filter((c) => !offered.has(c.name) || c.args?._unparsed !== undefined).map((c) => ({ name: c.name, args: c.args }));
  const res = {
    id: t.id, arm: ARM, rep: REP, ask: t.ask, expected_tables: t.tables, given,
    ...(ARM === "C" ? { picked, pick_usable: picked !== null, pick: { calls: picking.calls, ms: picking.ms, tokens: picking.tokens }, picked_decoys: (picked ?? []).filter((n) => !realNames.has(n)), not_picked: t.tables.filter((n) => !(picked ?? []).includes(n)) } : {}),
    answer: r.text, stopped: r.stopped, finish: r.finish ?? null, turns: r.turns, model_calls: r.usage.calls, tool_calls: r.calls, source_calls: calls, malformed, markup_repairs: r.usage.markup, blank: r.usage.blank, tokens: { in: r.usage.input, out: r.usage.output }, providers: r.usage.providers, ms: Date.now() - t0,
  };
  log({ task: t.id, done: true, answer: r.text, stopped: r.stopped, ms: res.ms });
  return res;
}
const line = (t, r) => `  ${t.id}${ARM === "C" ? ` picked ${r.picked ? r.picked.join("+") || "(none)" : "NO USABLE PICK"}${r.not_picked.length ? ` [missing ${r.not_picked.join("+")}]` : ""};` : ""} ${r.turns} turns, ${r.source_calls.length} calls (${r.source_calls.filter((c) => c.error).length} refused), ${Math.round(r.ms / 1000)} s${r.diff ? `, ${r.diff.length} rows changed` : ""}: ${String(r.answer).replace(/\s+/g, " ").slice(0, 100)}`;

const started = Date.now();
const lookups = tasks.lookups.filter((t) => !only || only.has(t.id));
const changes = tasks.changes.filter((t) => !only || only.has(t.id));
const before = await dump();
writeFileSync(new URL("before.json", OUT), JSON.stringify(before, null, 1));
console.log(`probe 1 round two, arm ${ARM}, rep ${REP}: ${lookups.length} lookups, ${changes.length} changes`);
const lookupResults = await pool(lookups, Number(a.conc ?? 6), async (t) => {
  const r = await runTask(t, READ);
  console.log(line(t, r));
  return r;
});
const afterLookups = await dump();
const lookupDiff = diff(before, afterLookups);
const changeResults = [];
let state = afterLookups;
for (const t of changes) {
  const r = await runTask(t, WRITE);
  const now = await dump();
  r.diff = diff(state, now);
  state = now;
  changeResults.push(r);
  console.log(line(t, r));
}
writeFileSync(new URL("after.json", OUT), JSON.stringify(state, null, 1));
writeFileSync(new URL("results.json", OUT), JSON.stringify({ arm: ARM, rep: REP, round: 2, nodes: "source-nodes-v2.txt", model: E.model, max_turns: MAX_TURNS, started: new Date(started).toISOString(), wall_ms: Date.now() - started, pick_stats: ARM === "C" ? pickStats : null, lookup_diff: lookupDiff, lookups: lookupResults, changes: changeResults }, null, 1));
console.log(`done in ${Math.round((Date.now() - started) / 1000)} s -> ${OUT.pathname}`);
