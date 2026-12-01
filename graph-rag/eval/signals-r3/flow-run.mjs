#!/usr/bin/env node
// One full run of the signals write flow, third round, over the test records, one record at a time, in order.
//
//   stack.sh run NAME LANE flow-run.mjs --name hand-1 --arm hand|roots [--set all68|first22]
//
// Two arms:
//   hand    the class tree starts as the 19 classes of model/classes.json
//   roots   it starts as the six ruled classes only (agent, commitment, event, resource, with decision and action
//           under event) and grows by subclass admission
// For each record, in the order the user gave:
//   1. descent           the decision model scores the note against the classes of the tree AS IT STANDS NOW, from the
//                        roots down: lookahead by text at 0.05. A class admitted in an earlier note is part of it
//   2. candidates        by code: the classes reached, the instances already under them, and one hop sideways along
//                        the stated relationships between instances
//   3. the write worker  GLM 5.3 Flash, no source access. It matches or makes nodes, may ask for a subclass (decided at
//                        once by the admitting agent, GLM 5.3 Flash, standing in for the orchestrator), and states how
//                        nodes are related
//   4. oracle scoring    only then, and only for a node still new: as round two. Class evidence by code, else the
//                        decision model's kind question with the node's class and the evidence line, top score at 0.5
//                        with a lead of 0.2
//   5. the reply         the nodes made or matched and their relationships to oracles. Nothing about what to write
//   6. the caller        GLM 5.3 Flash with its own task, the three oracles' interfaces and two optional graph calls
// A write receipt is posted to the graph for every write that succeeds and is kept on the node the write named; it
// gives no key. Every read that returned a row is posted under a short reference, which the caller may hand back with
// a key. The source is dumped before the run and after every record, so every changed row is attributed to its
// record. At the end every stored view is run again by code against the final source.
import { mkdirSync, writeFileSync } from "node:fs";
import { mcpSession, runAgent } from "../driver/agent.mjs";
import { openaiClient } from "../driver/models.mjs";
import { ask, chatClient, newStats } from "../pipeline/llm.mjs";
import { TABLES, keyColumn } from "../../../test-sql/data.mjs";
import { CALLER_TURNS, WORKER_SYSTEM, WORKER_TURNS, admitterPrompt, callerGraphTools, callerPrompt, callerSystem, workerPrompt, workerTools } from "./agents.mjs";
import { classText, descend, jevScorer, treeOf } from "./descent.mjs";
import { byEvidence, question, relate } from "./d-jev.mjs";
import { Graph } from "./graph.mjs";
import { askJev } from "./jev.mjs";
import { FIRST22, HERE, args, env, jsonl, noteText, readJson, records } from "./lib.mjs";
import { callText, canonical, oracleTools, rerunView } from "./source.mjs";

const a = args();
const NAME = String(a.name ?? "");
if (!NAME) throw new Error("--name");
const ARM = String(a.arm ?? "");
if (!["hand", "roots"].includes(ARM)) throw new Error("--arm hand|roots");
const SET = String(a.set ?? "all68");
const E = env();
const OUT = new URL(`runs/${NAME}/`, HERE);
mkdirSync(OUT, { recursive: true });
const log = jsonl(new URL("events.jsonl", OUT).pathname);
// the descent's setting is the first probe's; the oracle scoring is the combined variant part D chose
const DESCENT = { variant: "lookahead-text", threshold: 0.05 };
const chosen = { text: "kind-ev", evidence_by_code: true, rule: "top", params: { min: 0.5, margin: 0.2 } };
const ROOTS =["agent", "commitment", "event", "resource", "decision", "action"];

const hand = readJson("model/classes.json").classes;
const classes = ARM === "hand" ? hand : hand.filter((c) => ROOTS.includes(c.name));
const { oracles, tables: owner } = readJson("model/oracles.json");
const graph = new Graph({ classes, oracles, scoring: chosen });
const client = openaiClient({ baseUrl: E.litellm, apiKey: E.key, model: E.model, maxTokens: 16384, timeoutMs: 300_000 });
const admitClient = chatClient({ baseUrl: E.litellm, apiKey: E.key, model: E.model, maxTokens: 16384 });
const admitStats = newStats();
const jev = jevScorer({});
const dab = mcpSession(E.dab);
// --adhoc "text" [--adhoc2 "text"]: made-up notes that are not test records, to check the plumbing only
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
      calls.push({ tool: t.name, side: t.name.startsWith("graph_") ? "graph" : "source", oracle: t.oracle ?? null, base: t.base ?? null, args: argsIn, error: Boolean(r.error), text: String(r.text).slice(0, 1200), ms: Date.now() - t0 });
      return r;
    },
  }));
  const t0 = Date.now();
  const r = await runAgent({ client, system, prompt, tools: wrapped, maxTurns, log: (e) => log({ note, who, ...e }) });
  const offered = new Set(tools.map((t) => t.name));
  const asked = r.messages.filter((m) => m.role === "assistant").flatMap((m) => m.toolCalls ?? []);
  const malformed = asked.filter((c) => !offered.has(c.name) || c.args?._unparsed !== undefined).map((c) => ({ name: c.name, args: c.args }));
  return { said: r.text, stopped: r.stopped, turns: r.turns, model_calls: r.usage.calls, calls, malformed, markup_repairs: r.usage.markup, blank: r.usage.blank, tokens: { in: r.usage.input, out: r.usage.output }, ms: Date.now() - t0 };
}

const started = Date.now();
console.log(`signals flow, third round, ${NAME} (${ARM}): ${recs.length} records; the tree starts with ${classes.length} classes; descent ${DESCENT.variant} at ${DESCENT.threshold}`);
let nRef = 0;
let state = await dump();
writeFileSync(new URL("before.json", OUT), JSON.stringify(state, null, 1));
const results = [];
const write = (finished, extra = {}) => writeFileSync(new URL("results.json", OUT), JSON.stringify({ name: NAME, arm: ARM, set: SET, descent: DESCENT, oracle_scoring: chosen, model: E.model, started: new Date(started).toISOString(), wall_ms: Date.now() - started, finished, admitter: admitStats, ...extra, records: results }, null, 1));
for (const rec of recs) {
  const t0 = Date.now();
  const note = noteText(rec);
  // 1. descent, over the tree as it stands now
  const tree = treeOf([...graph.classes.values()]);
  const classesBefore = graph.classes.size;
  const d = { calls: 0, ms: 0, cost: 0 };
  const dt0 = Date.now();
  const down = await descend({ tree, ...DESCENT, score: async (name, text) => { const r = await jev(note, classText(tree, name, text)); d.calls += r.calls; d.ms += r.ms; d.cost += r.cost ?? 0; return r.score; } });
  const descent = { ...DESCENT, classes_in_the_tree: classesBefore, reached: down.reached, calls: d.calls, call_ms: d.ms, wall_ms: Date.now() - dt0, cost: d.cost };
  // 2. candidates
  const cands = graph.candidates(down.reached);
  const ctx = graph.beginSection(rec, cands);
  // 3. the write worker: match or make, subclass requests (decided at once by the admitting agent), relationships
  const rejectedBefore = graph.counts.deepest_class_rejected;
  const admit0 = { calls: admitStats.calls, input: admitStats.input, output: admitStats.output, unanswered: admitStats.unanswered, retries: admitStats.retries };
  const admissions = [];
  const admit = async (request) => {
    const c0 = Date.now();
    const r = await ask({ client: admitClient, prompt: admitterPrompt({ request, note, graph, reached: ctx.reached }), stats: admitStats, log: (e) => log({ note: rec.note, who: "admitter", ...e }), where: {} });
    // an agent that gives no usable answer admits nothing
    const decision = r.ok ? r.value : { decision: "refuse", why: "the admitting agent gave no usable answer" };
    admissions.push({ name: request.name, parents: request.parents, answered: r.ok, decision, ms: Date.now() - c0 });
    return decision;
  };
  const worker = await agent({ who: "worker", note: rec.note, system: WORKER_SYSTEM, prompt: workerPrompt(note, graph, cands), tools: workerTools(graph, ctx, admit), maxTurns: WORKER_TURNS });
  const admitter = { model_calls: admitStats.calls - admit0.calls, tokens: { in: admitStats.input - admit0.input, out: admitStats.output - admit0.output }, unanswered: admitStats.unanswered - admit0.unanswered, asked_again: admitStats.retries - admit0.retries, requests: admissions };
  // which instances reached only by the sideways hop the worker then used: linked the section to, or related
  const stated = graph.relations.filter((r) => ctx.related.includes(r.id));
  const sidewaysUsed = cands.sideways.filter((id) => ctx.matched.includes(id) || stated.some((r) => r.a === id || r.b === id));
  // 4. oracle scoring, only now, for the nodes still new. The evidence is what the graph holds at this moment.
  const st0 = Date.now();
  const scoring = { calls: 0, call_ms: 0, cost: 0, nodes: [] };
  await Promise.all(graph.stillNew(ctx).map(async (inst) => {
    const evidence = graph.classEvidence(inst.id);
    const byCode = byEvidence(evidence);
    let scores = null;
    if (!byCode) {
      scores = {};
      await Promise.all(oracles.map(async (o) => {
        const r = await askJev({ state: { node: inst.names[0], note }, instructions: question({ oracle: o, text: chosen.text, classes: inst.classes, evidence }) });
        scores[o.oracle] = r.p;
        scoring.calls += r.calls;
        scoring.call_ms += r.ms;
        scoring.cost += r.cost ?? 0;
      }));
    }
    const by = byCode ? "class evidence" : "score";
    const related = byCode ?? relate(scores, chosen.rule, chosen.params);
    graph.applyRelationships(inst.id, { evidence, scores, related, by });
    scoring.nodes.push({ id: inst.id, name: inst.names[0], classes: [...inst.classes], by, evidence, scores, related_to: related });
  }));
  scoring.wall_ms = Date.now() - st0;
  scoring.skipped_matched = ctx.matched.length;
  // 5. the reply
  const reply = graph.reply(ctx);
  // 6. the caller
  const reads = [];
  const receipts = [];
  const source = await oracleTools({
    session: dab, oracles, owner,
    onRead: (r) => {
      const ref = `r${++nRef}`;
      graph.postRead({ ref, oracle: r.oracle, table: r.table, view: callText(r.tool, r.args) });
      reads.push({ ...r, ref });
      return ref;
    },
    onReceipt: (r) => receipts.push({ ...r, ...graph.postReceipt(r) }),
  });
  const storedBefore = new Set(reply.nodes.flatMap((n) => n.views.map((v) => canonical(v.view))));
  const caller = await agent({ who: "caller", note: rec.note, system: callerSystem(ctx.section.day, oracles), prompt: callerPrompt(note, reply), tools: [...source, ...callerGraphTools(graph)], maxTurns: CALLER_TURNS });
  const reused = reads.filter((r) => storedBefore.has(canonical(callText(r.tool, r.args)))).length;
  const now = await dump();
  const changes = diff(state, now);
  state = now;
  const broken = graph.check();
  const res = {
    note: rec.note, section: ctx.section.id, descent,
    candidates: { classes: cands.classes, direct: cands.direct, sideways: cands.sideways, sideways_used: sidewaysUsed },
    worker, admitter, made: [...ctx.made], matched: [...ctx.matched], relations: stated, subclass_requests: graph.classRequests.filter((q) => q.section === ctx.section.id),
    deepest_class_rejected: graph.counts.deepest_class_rejected - rejectedBefore,
    scoring, reply, caller,
    reads_worked: reads.map((r) => ({ ref: r.ref, oracle: r.oracle, table: r.table, call: callText(r.tool, r.args), rows: r.rows, keys: r.keys })),
    stored_views_reused: reused,
    receipts,
    about_after: graph.sections.find((s) => s.id === ctx.section.id).about,
    changes, rules_broken: broken, ms: Date.now() - t0,
  };
  results.push(res);
  log({ note: rec.note, done: true, ms: res.ms });
  const names = res.about_after.map((x) => { if (!x.instance) return `class ${x.class}`; const i = graph.instance(x.instance); const r = i.relationships.map((y) => (y.state === "resolved" ? `${y.oracle}:${y.key}` : `~${y.oracle}`)).join(","); return `${i.names[0]}<${i.classes.join("+")}>[${r || "-"}]`; });
  console.log(`  ${rec.note}: ${down.reached.length} of ${classesBefore} classes; worker ${worker.calls.length} calls (${worker.calls.filter((c) => c.error).length} refused); new ${res.made.length}, matched ${res.matched.length}, related ${stated.length}, subclass requests ${res.subclass_requests.map((q) => `${q.name}: ${q.outcome}`).join("; ") || "none"}; caller ${caller.calls.length} calls (${caller.calls.filter((c) => c.error).length} refused), handed back ${caller.calls.filter((c) => c.tool === "graph_read_worked" && !c.error).length}, receipts ${receipts.length}; about ${names.join(", ") || "nothing"}; rows changed ${changes.length}; ${Math.round(res.ms / 1000)} s${broken.length ? " RULES BROKEN" : ""}`);
  writeFileSync(new URL("graph.json", OUT), JSON.stringify(graph.snapshot(), null, 1));
  write(false);
}
// every stored view, run again by code against the final source
const view_checks = [];
for (const i of graph.live()) for (const v of i.signals.reads) view_checks.push({ node: i.id, name: i.names[0], classes: i.classes, oracle: v.oracle, table: v.table, key: v.key, view: v.view, ...(await rerunView({ session: dab, owner, view: v.view, table: v.table, key: v.key })) });
writeFileSync(new URL("after.json", OUT), JSON.stringify(state, null, 1));
writeFileSync(new URL("graph.json", OUT), JSON.stringify(graph.snapshot(), null, 1));
write(true, { view_checks });
console.log(`done: ${recs.length} records in ${Math.round((Date.now() - started) / 1000)} s; ${graph.live().length} instances; ${graph.classes.size} classes; ${graph.relations.length} relationships between instances; ${view_checks.filter((v) => v.ok).length} of ${view_checks.length} stored views return exactly their row; -> ${OUT.pathname}`);
