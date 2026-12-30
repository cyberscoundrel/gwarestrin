#!/usr/bin/env node
// One end-to-end run of the oracle write flow over the test records, one record at a time, in order.
//
//   stack.sh run NAME LANE flow-run.mjs --name B-1 [--set all68|first22] [--context conventions|outline]
//
// For each record:
//   1. descent (graph side)  the decision model scores the note against classes from the four roots down, with the
//                            variant and threshold part A chose (runs/A/chosen.json)
//   2. candidates (code)     the classes reached, the instances already under them, one hop sideways
//   3. the write worker      GLM 5.3 Flash, the graph's five calls, no source access, at most 6 turns
//   4. the reply (code)      the section, its links, each pending instance with its class's views and conventions
//   5. the caller            GLM 5.3 Flash, the source's own MCP tools plus graph_supply_key and graph_not_in_source,
//                            at most 10 turns; it makes whatever source changes the note states, itself
//   6. code applies each key: fills the views, adds the link, merges on identity (inside graph.supplyKey)
// The source is dumped before the run and after every record by this script (never by a model), so every changed row
// is attributed to its record. The graph object has no source client; only the caller's tools reach the lane's DAB.
import { mkdirSync, writeFileSync } from "node:fs";
import { mcpSession, runAgent, toolsFrom } from "../driver/agent.mjs";
import { openaiClient } from "../driver/models.mjs";
import { TABLES, keyColumn } from "../../../test-sql/data.mjs";
import { CALLER_TURNS, Graph, WORKER_SYSTEM, WORKER_TURNS, callerGraphTools, callerPrompt, callerSystem, workerPrompt, workerTools } from "./agents.mjs";
import { classText, descend, jevScorer, treeOf } from "./descent.mjs";
import { FIRST22, HERE, args, env, jsonl, noteText, readJson, records } from "./lib.mjs";

const a = args();
const NAME = String(a.name ?? "");
if (!NAME) throw new Error("--name");
const SET = String(a.set ?? "all68");
const CONTEXT = String(a.context ?? "conventions");
const E = env();
const OUT = new URL(`runs/${NAME}/`, HERE);
mkdirSync(OUT, { recursive: true });
const log = jsonl(new URL("events.jsonl", OUT).pathname);
const given = typeof a.variant === "string" && a.threshold !== undefined;
const chosen = given ? {} : readJson("runs/A/chosen.json");
const VARIANT = given ? a.variant : chosen.variant;
const THRESHOLD = given ? Number(a.threshold) : chosen.threshold;

const model = readJson("model/classes.json").classes;
const tree = treeOf(model);
const graph = new Graph({ classes: model, oracle: readJson("model/oracle.json"), outline: readJson("model/outline.json"), context: CONTEXT });
const client = openaiClient({ baseUrl: E.litellm, apiKey: E.key, model: E.model, maxTokens: 16384, timeoutMs: 300_000 });
const jev = jevScorer({});
const dab = mcpSession(E.dab);
// --adhoc "text" [more --adhoc2 "text"]: made-up notes that are not test records, to check the plumbing only
const adhoc = [a.adhoc, a.adhoc2].filter((t) => typeof t === "string").map((text, i) => ({ note: `adhoc-${i + 1}`, document: { title: "a made-up note", recorded_by: "alice", recorded_at: "2026-11-17T08:00:00.000Z", sections: [{ text }] } }));
const recs = adhoc.length ? adhoc : SET === "first22" ? records().filter((r) => FIRST22.includes(r.note)) : records();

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

/** one agent: its tools wrapped so every call is kept, and the calls the loop itself refused counted as malformed */
async function agent({ who, note, system, prompt, tools, maxTurns }) {
  const calls = [];
  const wrapped = tools.map((t) => ({
    ...t,
    call: async (argsIn) => {
      const t0 = Date.now();
      const r = await t.call(argsIn);
      calls.push({ tool: t.name, side: t.name.startsWith("graph_") ? "graph" : "source", args: argsIn, error: Boolean(r.error), text: String(r.text).slice(0, 1200), ms: Date.now() - t0 });
      return r;
    },
  }));
  const t0 = Date.now();
  const r = await runAgent({ client, system, prompt, tools: wrapped, maxTurns, log: (e) => log({ note, who, ...e }) });
  const offered = new Set(tools.map((t) => t.name));
  const asked = r.messages.filter((m) => m.role === "assistant").flatMap((m) => m.toolCalls ?? []);
  const malformed = asked.filter((c) => !offered.has(c.name) || c.args?._unparsed !== undefined).map((c) => ({ name: c.name, args: c.args }));
  return { said: r.text, stopped: r.stopped, turns: r.turns, model_calls: r.usage.calls, calls, malformed, markup_repairs: r.usage.markup, blank: r.usage.blank, tokens: { in: r.usage.input, out: r.usage.output }, providers: r.usage.providers, ms: Date.now() - t0 };
}

const started = Date.now();
console.log(`oracle flow ${NAME}: ${recs.length} records, descent ${VARIANT} at ${THRESHOLD} (Jev), caller context ${CONTEXT}`);
let state = await dump();
writeFileSync(new URL("before.json", OUT), JSON.stringify(state, null, 1));
const results = [];
for (const rec of recs) {
  const t0 = Date.now();
  const note = noteText(rec);
  // 1. descent
  const d = { calls: 0, ms: 0, cost: 0, retries: 0 };
  const dt0 = Date.now();
  const down = await descend({
    tree,
    variant: VARIANT,
    threshold: THRESHOLD,
    score: async (name, text) => {
      const r = await jev(note, classText(tree, name, text));
      d.calls += 1;
      d.retries += r.calls - 1;
      d.ms += r.ms;
      d.cost += r.cost ?? 0;
      return r.score;
    },
  });
  const descent = { variant: VARIANT, threshold: THRESHOLD, reached: down.reached, scores: down.scores, calls: d.calls, retries: d.retries, call_ms: d.ms, wall_ms: Date.now() - dt0, cost: d.cost };
  // 2. candidates
  const cands = graph.candidates(down.reached);
  const ctx = graph.beginSection(rec, cands);
  // 3. the write worker
  const worker = await agent({ who: "worker", note: rec.note, system: WORKER_SYSTEM, prompt: workerPrompt(note, graph, cands), tools: workerTools(graph, ctx), maxTurns: WORKER_TURNS });
  // 4. the reply
  const reply = graph.reply(ctx);
  // 5. the caller (6: the graph applies each key as it is handed back)
  const source = await toolsFrom([{ prefix: "mssql", session: dab, only: ["describe_entities", "read_records", "create_record", "update_record"] }]);
  const caller = await agent({ who: "caller", note: rec.note, system: callerSystem(ctx.section.day), prompt: callerPrompt(note, reply), tools: [...source, ...callerGraphTools(graph)], maxTurns: CALLER_TURNS });
  const now = await dump();
  const changes = diff(state, now);
  state = now;
  let broken = [];
  try {
    graph.check();
  } catch (e) {
    broken = [String(e.message)];
  }
  const res = {
    note: rec.note,
    section: ctx.section.id,
    descent,
    candidates: { classes: cands.classes, direct: cands.direct, sideways: cands.sideways },
    worker,
    reply,
    caller,
    placed: ctx.made,
    about_after: graph.sections.find((s) => s.id === ctx.section.id).about,
    changes,
    rules_broken: broken,
    ms: Date.now() - t0,
  };
  results.push(res);
  log({ note: rec.note, done: true, ms: res.ms });
  const names = res.about_after.map((x) => (x.instance ? `${graph.instance(x.instance).names[0]}[${graph.instance(x.instance).state === "linked" ? graph.instance(x.instance).represented_in.key : graph.instance(x.instance).state}]` : `class ${x.class}`));
  console.log(`  ${rec.note}: reached ${down.reached.length} classes in ${d.calls} calls; worker ${worker.calls.length} calls (${worker.calls.filter((c) => c.error).length} refused); caller ${caller.calls.length} calls (${caller.calls.filter((c) => c.error).length} refused); about ${names.join(", ") || "nothing"}; rows changed ${changes.length}; ${Math.round(res.ms / 1000)} s${broken.length ? " RULES BROKEN" : ""}`);
  // the graph and the results so far, after every record: a stopped run keeps what it did
  writeFileSync(new URL("graph.json", OUT), JSON.stringify(graph.snapshot(), null, 1));
  writeFileSync(new URL("results.json", OUT), JSON.stringify({ name: NAME, set: SET, context: CONTEXT, variant: VARIANT, threshold: THRESHOLD, model: E.model, started: new Date(started).toISOString(), wall_ms: Date.now() - started, finished: results.length === recs.length, records: results }, null, 1));
}
writeFileSync(new URL("after.json", OUT), JSON.stringify(state, null, 1));
console.log(`done: ${recs.length} records in ${Math.round((Date.now() - started) / 1000)} s; ${graph.live().length} instances; -> ${OUT.pathname}`);
