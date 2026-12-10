#!/usr/bin/env node
// Discovery test 3: discovery-2's ingestion with --outline full|half|bare (the tree and the explored graph are
// out/<outline>/tree-<pass>.json and explored-<pass>.json), the switch --stay on|off (stay_at_parent, the coordinator's:
// "on" adds one sentence to the worker's step 4, agents.mjs STAY_SENTENCE), and one change to flagging: a class node
// that indicates several oracles asks the decision model the kind question among those only (the others score 0) and
// relates the top one by round seven's rule (at least 0.5, leading by 0.2); "class node, score".
// Discovery test, phase 3: ingestion of the 68 notes on the graph discovery (phase 1) and exploration (phase 2) built.
//   stack.sh run ingest-1-hb a flow-run.mjs --name ingest-1-hb --pass 1 --handback on|off --evidence one
// Round seven's ingestion with three changes: the classes and the starting graph are out/tree-<pass>.json and
// out/explored-<pass>.json; a new or re-flagged node whose class indicates exactly one oracle is flagged by code from the
// class node; and --handback off gives the caller no graph call at all (its prompt loses the paragraph about them).
// With --handback on the caller has round seven's calls and the same-name marks are on.
//
// Round seven (signals-r7), the closing ingestion run: round six's search worker in the plain order, no Jev ranking.
//   stack.sh run NAME LANE flow-run.mjs --name closing-1 --arm hand --evidence one --seed off|on --same-name on|off
// --seed on: the graph gets a node for every row of round six's enlarged source before note one (a test device; the
// lane must hold the enlarged rows). --seed off: no seeding (the lane holds the 85 standard rows). At the flagging step
// the nodes the note matched that have no oracle relationship are flagged again as new ones are (graph.toReflag). The
// reply lists the relationships stated in the note; the key check is always on; --same-name marks same-named links.
//
// Round six (signals-r6): round five's flow on a seeded graph, with no guard.
//   stack.sh run NAME LANE flow-run.mjs --name plain-1 --arm hand --evidence one --rank plain|jev|full
// Before note one, the graph gets a node for every row of round six's source (seed.mjs; a test device, not the design).
// plain / jev: round five's worker with one example per candidate class (at most 10, classes in descent-score order);
// every search is ranked both ways (the code order, and the decision model's score of each of the first 30 against the
// note) and the configured order returned. full: round four's worker, the whole candidate list in context, no search.
//
// Round five (signals-r5): round four's flow with the candidate pool out of the worker's context.
//   stack.sh run NAME LANE flow-run.mjs --name guard-on-1 --arm hand --evidence one --guard on|off
// The pool is computed as in round four (step 2). The worker is shown each candidate class with the number of pool
// instances under it and up to three examples, and reaches the rest with graph_search_instances, graph_list_instances
// and graph_get_instance. --guard on: graph_new_instance holds back a node whose name is close to an existing node's;
// off: it commits as in round four. Either way every graph_new_instance call is logged with what the guard found.
// Also logged per note: the examples shown, the ids every call returned, and the input tokens of each worker request.
//
// One full run of the signals write flow, fourth round: ingestion alone, with the class tree read-only for the whole
// run. One record at a time, in order.
//
//   stack.sh run NAME LANE flow-run.mjs --name hand-one-1 --arm hand|roots --evidence one|r3 [--set all68|first22]
//
// The user's words this round rests on: "the class hierarchy really should be analyzed and modified separately from
// the process of ingesting notes from calling agents, right now all that matters on immediate ingestion is that the
// new or existing node gets relationships to the proper classes and instances that exist in the current structure
// and get flagged to the correct oracles immediately after and then respond with what was created to the caller".
//
// Two trees (--arm): hand, the 19 classes of model/classes.json; roots, the six ruled classes only. Neither changes.
// For each record:
//   1. descent           the decision model scores the note against the classes of the tree, from the roots down:
//                        lookahead by text at 0.05
//   2. candidates        by code: the classes reached, the instances already under them, and one hop sideways along
//                        the stated relationships between instances
//   3. the write worker  GLM 5.3 Flash, no source access. It matches or makes nodes and states how nodes are related.
//                        It cannot ask for a class
//   4. oracle flagging   only then, and only for a node still new. Two settings of one switch (--evidence); BOTH are
//                        worked out and logged for every node, and the configured one is applied:
//                          r3    round three's: if any earlier instance of the node's own class is resolved against
//                                an oracle, relate the oracle with the most of them (every oracle that ties for the
//                                most), with no call. So when the instances point to more than one oracle, the
//                                majority wins and a tie relates them all
//                          one   (the coordinator's addition) class evidence decides by code only when every
//                                resolved instance of the node's class points to the same oracle
//                        Where code does not decide, the decision model is asked the kind question with the node's
//                        class and the evidence line, once for each oracle, and the top oracle is related when its
//                        score is 0.5 or more and leads the second by 0.2 or more
//   5. the reply         the nodes made or matched and their relationships to oracles. Nothing about what to write
//   6. the caller        GLM 5.3 Flash with its own task, the three oracles' interfaces and two optional graph calls
// A write receipt is kept on the node the write named and gives no key. Every read that returned a row is posted under
// a short reference, which the caller may hand back with a key. The source is dumped before the run and after every
// record. At the end every stored view is run again by code against the final source.
import { readFileSync } from "node:fs";
import { mkdirSync, writeFileSync } from "node:fs";
import { mcpSession, runAgent } from "../driver/agent.mjs";
import { openaiClient } from "../driver/models.mjs";
import { TABLES, keyColumn } from "../../../test-sql/data.mjs";
import { RANK_QUESTION, WORKER_SYSTEM_FULL, workerPromptR4, workerToolsFull } from "./agents.mjs";
import { WORKER_SYSTEM_STAY, WORKER_SYSTEM_GENEROUS } from "./agents.mjs";
import { relate } from "./d-jev.mjs";
import { streamClient } from "./stream-client.mjs";
import { workerStreamClient } from "./worker-client.mjs";
import { CALLER_TURNS, WORKER_SYSTEM, WORKER_TURNS, callerGraphTools, callerPrompt, callerSystem, callerSystemNoGraph, workerPrompt, workerTools } from "./agents.mjs";
import { classText, descend, jevScorer, treeOf } from "./descent.mjs";
import { question } from "./d-jev.mjs";
import { bothSettings, needsScores, pointing as pointsTo } from "./flag.mjs";
import { Graph } from "./graph.mjs";
import { askJev } from "./jev.mjs";
import { FIRST22, HERE, args, env, jsonl, noteText, readJson, records } from "./lib.mjs";
import { callText, canonical, oracleTools, rerunView } from "./source.mjs";

const a = args();
const NAME = String(a.name ?? "");
if (!NAME) throw new Error("--name");
const ARM = "discovered";
const PASS = String(a.pass ?? "");
if (!/^[1-3]$/.test(PASS)) throw new Error("--pass 1|2|3");
const HANDBACK = String(a.handback ?? "");
if (!["on", "off"].includes(HANDBACK)) throw new Error("--handback on|off");
const EVIDENCE = String(a.evidence ?? "");
if (!["one", "r3"].includes(EVIDENCE)) throw new Error("--evidence one|r3");
const SET = String(a.set ?? "all68");
const OUTLINE = String(a.outline ?? "");
if (!["full", "half", "bare"].includes(OUTLINE)) throw new Error("--outline full|half|bare");
const STAY = String(a.stay ?? "");
if (!["on", "off"].includes(STAY)) throw new Error("--stay on|off");
// retrieval-1: --wording tight (discovery-8's) | generous (B, C); --embed on (C); --addons FILE (notes filed after the 68)
const WORDING = String(a.wording ?? "tight");
if (!["tight", "generous"].includes(WORDING)) throw new Error("--wording tight|generous");
const EMBED = String(a.embed ?? "off") === "on";
const WORKER_SYS = STAY === "on" ? WORKER_SYSTEM_STAY : WORDING === "generous" ? WORKER_SYSTEM_GENEROUS : WORKER_SYSTEM;
// round seven: the search returns the code order; no ranker, no "full" arm
const RANK = "plain";
const SEED = "off";
const SAME = HANDBACK === "on" ? "on" : "off";
const E = env();
const OUT = new URL(`runs/${NAME}/`, HERE);
mkdirSync(OUT, { recursive: true });
const log = jsonl(new URL("events.jsonl", OUT).pathname);
const DESCENT = { variant: "lookahead-text", threshold: 0.05 };
const chosen = { text: "kind-ev", evidence_rule: EVIDENCE, rule: "top", params: { min: 0.5, margin: 0.2 } };
const ROOTS = ["agent", "commitment", "event", "resource", "decision", "action"];

void ROOTS;
const TREE = readJson(`out/${OUTLINE}/tree-${PASS}.json`);
const classes = TREE.classes.map((c) => ({ name: c.name, parents: c.parents, description: c.description, oracles: c.oracles ?? [] }));
const { oracles, tables: owner } = readJson("model/oracles.json");
// the decision model's score of each gathered match against the note, for the "jev" order (worked out in both search arms)
let noteNow = "";
const ranker = async (ctx, text, entries) => Promise.all(entries.map((e) => askJev({ state: { note: noteNow, search: text, node: { names: e.names, classes: e.classes, stands_for: e.oracles } }, instructions: RANK_QUESTION })));
void ranker;
const graph = new Graph({ classes, oracles, scoring: chosen, rank: "plain", ranker: null, sameName: SAME === "on" });
// discovery-7 fix 1: move down instead of refusing (runs fix-1, fix-2)
graph.moveDown = true;
// retrieval-1: discovery-8's change 2 removed (no refusing or dropping of class links)
graph.classRule = false;
// retrieval-1, arm C: embeddings for graph_search_notes, through this lane's litellm (embed-minilm), cached by text
const embedUse = { calls: 0, tokens: 0, texts: 0, errors: 0 };
if (EMBED) {
  const cache = new Map();
  graph.embed = async (texts) => {
    const todo = [...new Set(texts.filter((t) => !cache.has(t)))];
    for (let i = 0; i < todo.length; i += 64) {
      const batch = todo.slice(i, i + 64);
      const res = await fetch(`${E.litellm.replace(/\/$/, "")}/embeddings`, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${E.key}` }, body: JSON.stringify({ model: "embed-minilm", input: batch }), signal: AbortSignal.timeout(120_000) });
      if (!res.ok) { embedUse.errors++; throw new Error(`embeddings: ${res.status}`); }
      const j = await res.json();
      embedUse.calls++;
      embedUse.tokens += j.usage?.prompt_tokens ?? 0;
      embedUse.texts += batch.length;
      j.data.forEach((d, k) => cache.set(batch[k], d.embedding));
    }
    return texts.map((t) => cache.get(t));
  };
}
graph.loadPrebuilt(readJson(`out/${OUTLINE}/explored-${PASS}.json`));
const SEEDED = graph.instances.filter((i) => i.made_by === "exploration").length;
// the tree is read-only for the whole run
const tree = treeOf(classes);
const base = openaiClient({ baseUrl: E.litellm, apiKey: E.key, model: E.model, maxTokens: 16384, timeoutMs: 300_000 });
// round five: the input tokens of every request, so the largest single request of a note can be counted
let requests = [];
const client = { ...base, complete: async (x) => { const r = await base.complete(x); requests.push(r.usage?.input ?? 0); return r; } };
// discovery-7 part 3, --nocap on: the note worker runs on recovery-2's stream client (worker-client.mjs adapter): no
// max_tokens, no whole-request timeout, reasoning sent back, the 15-minute idle abort only; and no worker turn cap.
// The caller keeps the old client.
const NOCAP = String(a.nocap ?? "off") === "on";
const workerClient = NOCAP ? (() => { const sc = streamClient({ baseUrl: E.litellm, apiKey: E.key, model: E.model }); const w = workerStreamClient(sc); return { ...w, complete: async (x) => { const r = await w.complete(x); requests.push(r.usage?.input ?? 0); return r; } }; })() : client;
const WORKER_CAP = NOCAP ? Infinity : WORKER_TURNS;
const jev = jevScorer({});
const dab = mcpSession(E.dab);
// --adhoc "text" [--adhoc2 "text"]: made-up notes that are not test records, to check the plumbing only
const adhoc = [a.adhoc, a.adhoc2].filter((t) => typeof t === "string").map((text, i) => ({ note: `adhoc-${i + 1}`, document: { title: "a made-up note", recorded_by: "alice", recorded_at: "2026-11-17T08:00:00.000Z", sections: [{ text }] } }));
const ADDONS = typeof a.addons === "string" ? JSON.parse(readFileSync(new URL(a.addons, HERE), "utf8")).records.map((r, k) => ({ note: r.note, batch: "addons", order: 1000 + k, person: "alice", addon: true, document: { title: r.doc[0], recorded_by: "alice", position: "ops", reason: "add-on note (retrieval-1, this agent's)", recorded_at: `2026-12-${String(1 + k).padStart(2, "0")}T08:00:00.000Z`, sections: [{ text: r.doc[1] }] } })) : [];
const recs = adhoc.length ? adhoc : SET === "first22" ? records().filter((r) => FIRST22.includes(r.note)) : [...records(), ...ADDONS];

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
  requests = [];
  const r = await runAgent({ client: who === "worker" ? workerClient : client, system, prompt, tools: wrapped, maxTurns, log: (e) => log({ note, who, ...e }) });
  const offered = new Set(tools.map((t) => t.name));
  const asked = r.messages.filter((m) => m.role === "assistant").flatMap((m) => m.toolCalls ?? []);
  const malformed = asked.filter((c) => !offered.has(c.name) || c.args?._unparsed !== undefined).map((c) => ({ name: c.name, args: c.args }));
  return { said: r.text, stopped: r.stopped, turns: r.turns, model_calls: r.usage.calls, calls, malformed, markup_repairs: r.usage.markup, blank: r.usage.blank, tokens: { in: r.usage.input, out: r.usage.output }, request_tokens: [...requests], prompt_chars: prompt.length, ms: Date.now() - t0 };
}

const started = Date.now();
console.log(`discovery test 3, outline ${OUTLINE}, stay ${STAY}, ingestion on tree ${PASS}, handback ${HANDBACK}, same-name ${SAME}, ${classes.length} classes, ${SEEDED} explored instances; ${SEEDED} nodes seeded, worker turn cap ${WORKER_TURNS}, ${NAME} (${ARM} tree of ${classes.length} classes, read-only; evidence rule ${EVIDENCE}): ${recs.length} records; descent ${DESCENT.variant} at ${DESCENT.threshold}`);
let nRef = 0;
let state = await dump();
writeFileSync(new URL("before.json", OUT), JSON.stringify(state, null, 1));
const results = [];
const write = (finished, extra = {}) => writeFileSync(new URL("results.json", OUT), JSON.stringify({ name: NAME, arm: ARM, evidence_rule: EVIDENCE, set: SET, round: "discovery-3", outline: OUTLINE, stay: STAY, pass: Number(PASS), handback: HANDBACK, rank: RANK, seed: SEED, same_name: SAME, seeded: SEEDED, wording: WORDING, embed: EMBED, embed_use: embedUse, addons: ADDONS.length, worker_turns: NOCAP ? "none" : WORKER_TURNS, worker_client: NOCAP ? "stream, no max_tokens" : "old, max_tokens 16384", descent: DESCENT, oracle_scoring: chosen, model: E.model, started: new Date(started).toISOString(), wall_ms: Date.now() - started, finished, ...extra, records: results }, null, 1));
for (const rec of recs) {
  const t0 = Date.now();
  const note = noteText(rec);
  noteNow = note;
  // 1. descent
  const d = { calls: 0, ms: 0, cost: 0 };
  const dt0 = Date.now();
  const down = await descend({ tree, ...DESCENT, score: async (name, text) => { const r = await jev(note, classText(tree, name, text)); d.calls += r.calls; d.ms += r.ms; d.cost += r.cost ?? 0; return r.score; } });
  const descent = { ...DESCENT, classes_in_the_tree: graph.classes.size, reached: down.reached, calls: d.calls, call_ms: d.ms, wall_ms: Date.now() - dt0, cost: d.cost };
  // 2. candidates
  const cands = graph.candidates(down.reached);
  const ctx = graph.beginSection(rec, cands);
  // round six: the candidate classes in descent-score order, for the examples
  // (descend keys a score "class|subs" for a class with subclasses, "class|plain" for one without; ties keep tree order)
  const sc = (c) => down.scores?.[`${c}|subs`] ?? down.scores?.[`${c}|plain`] ?? 0;
  ctx.classOrder = [...cands.classes].sort((x, y) => sc(y) - sc(x));
  // 3. the write worker: match or make, and relationships between instances. No class can be asked for.
  const rejectedBefore = graph.counts.deepest_class_rejected;
  const worker = RANK === "full"
    ? await agent({ who: "worker", note: rec.note, system: WORKER_SYSTEM_FULL, prompt: workerPromptR4(note, graph, cands), tools: workerToolsFull(graph, ctx), maxTurns: WORKER_TURNS })
    : await agent({ who: "worker", note: rec.note, system: WORKER_SYS, prompt: workerPrompt(note, graph, cands, ctx), tools: workerTools(graph, ctx), maxTurns: WORKER_CAP });
  const stated = graph.relations.filter((r) => ctx.related.includes(r.id));
  const sidewaysUsed = cands.sideways.filter((id) => ctx.matched.includes(id) || stated.some((r) => r.a === id || r.b === id));
  // 4. oracle flagging, only now, for the nodes still new. The evidence is what the graph holds at this moment.
  const st0 = Date.now();
  const scoring = { calls: 0, calls_the_applied_setting_needed: 0, call_ms: 0, cost: 0, nodes: [] };
  // round seven: the nodes the note matched that have no oracle relationship are flagged again, exactly as new ones
  const reflag = new Set(graph.toReflag(ctx).map((i) => i.id));
  await Promise.all([...graph.stillNew(ctx), ...graph.toReflag(ctx)].map(async (inst) => {
    // discovery test: a class that indicates exactly one oracle flags its node by code
    const indicated = [...new Set(graph.classes.get(inst.classes[0])?.oracles ?? [])];
    if (indicated.length === 1) {
      graph.applyRelationships(inst.id, { evidence: null, scores: null, related: indicated, by: "class node" });
      scoring.nodes.push({ reflag: reflag.has(inst.id), id: inst.id, name: inst.names[0], classes: [...inst.classes], evidence: null, oracles_the_evidence_points_to: 0, scores: null, r3: { related: indicated, by: "class node" }, one: { related: indicated, by: "class node" }, applied: "class node", by: "class node", related_to: indicated });
      return;
    }
    if (indicated.length > 1) {
      const evidence = graph.classEvidence(inst.id);
      const scores = Object.fromEntries(oracles.map((o) => [o.oracle, 0]));
      await Promise.all(oracles.filter((o) => indicated.includes(o.oracle)).map(async (o) => {
        const r = await askJev({ state: { node: inst.names[0], note }, instructions: question({ oracle: o, text: chosen.text, classes: inst.classes, evidence }) });
        scores[o.oracle] = r.p;
        scoring.calls += r.calls;
        scoring.call_ms += r.ms;
        scoring.cost += r.cost ?? 0;
      }));
      const related = relate(scores, "top", chosen.params);
      scoring.calls_the_applied_setting_needed += indicated.length;
      graph.applyRelationships(inst.id, { evidence, scores, related, by: "class node, score" });
      scoring.nodes.push({ reflag: reflag.has(inst.id), id: inst.id, name: inst.names[0], classes: [...inst.classes], evidence, oracles_the_evidence_points_to: pointsTo(evidence), indicated, scores, r3: { related, by: "class node, score" }, one: { related, by: "class node, score" }, applied: "class node, score", by: "class node, score", related_to: related });
      return;
    }
    const evidence = graph.classEvidence(inst.id);
    const pointing = pointsTo(evidence);
    // a call is made whenever either setting needs the score: no evidence at all, or evidence for more than one oracle
    let scores = null;
    if (needsScores(evidence)) {
      scores = {};
      await Promise.all(oracles.map(async (o) => {
        const r = await askJev({ state: { node: inst.names[0], note }, instructions: question({ oracle: o, text: chosen.text, classes: inst.classes, evidence }) });
        scores[o.oracle] = r.p;
        scoring.calls += r.calls;
        scoring.call_ms += r.ms;
        scoring.cost += r.cost ?? 0;
      }));
    }
    const both = bothSettings(evidence, scores, chosen.params);
    const applied = both[EVIDENCE];
    if (applied.by === "score") scoring.calls_the_applied_setting_needed += oracles.length;
    graph.applyRelationships(inst.id, { evidence, scores: applied.by === "score" ? scores : null, related: applied.related, by: applied.by });
    scoring.nodes.push({ reflag: reflag.has(inst.id), id: inst.id, name: inst.names[0], classes: [...inst.classes], evidence, oracles_the_evidence_points_to: pointing, scores, r3: both.r3, one: both.one, applied: EVIDENCE, by: applied.by, related_to: applied.related });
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
  const caller = await agent({ who: "caller", note: rec.note, system: HANDBACK === "on" ? callerSystem(ctx.section.day, oracles, true) : callerSystemNoGraph(ctx.section.day, oracles), prompt: callerPrompt(note, reply), tools: [...source, ...(HANDBACK === "on" ? callerGraphTools(graph) : [])], maxTurns: CALLER_TURNS });
  const reused = reads.filter((r) => storedBefore.has(canonical(callText(r.tool, r.args)))).length;
  const now = await dump();
  const changes = diff(state, now);
  state = now;
  const broken = graph.check();
  const res = {
    note: rec.note, section: ctx.section.id, descent,
    candidates: { classes: cands.classes, direct: cands.direct, sideways: cands.sideways, sideways_used: sidewaysUsed },
    ambiguities: graph.ambiguities.filter((x) => x.section === ctx.section.id), key_refusals: graph.keyRefusals.filter((x) => x.section === ctx.section.id),
    reply_relationships: reply.nodes.reduce((x, n) => x + (n.stated?.length ?? 0), 0),
    shown: ctx.shown, pool: cands.instances.length, class_order: ctx.classOrder, searches: ctx.searches,
    ranking: { calls: ctx.searches.reduce((x, y) => x + y.jev_calls, 0), ms: ctx.searches.reduce((x, y) => x + y.jev_ms, 0), cost: ctx.searches.reduce((x, y) => x + y.jev_cost, 0), failed: ctx.searches.filter((y) => y.jev_failed).length },
    worker, admitter: { model_calls: 0, tokens: { in: 0, out: 0 }, unanswered: 0, asked_again: 0, requests: [] }, made: [...ctx.made], matched: [...ctx.matched], relations: stated,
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
  const differ = scoring.nodes.filter((n) => [...n.r3.related].sort().join() !== [...n.one.related].sort().join()).length;
  console.log(`  ${rec.note}: ${down.reached.length} of ${graph.classes.size} classes, pool ${cands.instances.length}, examples ${ctx.shown.examples.length}; worker ${worker.turns} turns, ${worker.calls.length} calls (search ${worker.calls.filter((c) => c.tool === "graph_search_instances").length}, list ${worker.calls.filter((c) => c.tool === "graph_list_instances").length}, get ${worker.calls.filter((c) => c.tool === "graph_get_instance").length}; ranking ${ctx.searches.reduce((x, y) => x + y.jev_calls, 0)} Jev calls, ${Math.round(ctx.searches.reduce((x, y) => x + y.jev_ms, 0) / 1000)} s${worker.stopped ? `; STOPPED: ${String(worker.stopped).slice(0, 80)}` : ""}) (${worker.calls.filter((c) => c.error).length} refused); new ${res.made.length}, matched ${res.matched.length}, related ${stated.length}; flagged ${scoring.nodes.length} (${differ} where the two settings differ); caller ${caller.calls.length} calls (${caller.calls.filter((c) => c.error).length} refused), handed back ${caller.calls.filter((c) => c.tool === "graph_read_worked" && !c.error).length}, receipts ${receipts.length}; about ${names.join(", ") || "nothing"}; rows changed ${changes.length}; ${Math.round(res.ms / 1000)} s${broken.length ? " RULES BROKEN" : ""}`);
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
