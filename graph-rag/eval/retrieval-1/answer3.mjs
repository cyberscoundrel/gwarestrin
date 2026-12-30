#!/usr/bin/env node
// retrieval-1 part 3 (the coordinator's two ways, marked theirs): the part 2 answering agent and prompt, with
//   --way dhood     every search (instances and notes) returns its matches together with everything within two current
//                   connections of the first five matches (no class membership edges), each node with its connections'
//                   words and every note's current text; no separate neighbourhood call; open and read_note stay;
//   --way dhood-src the same, plus the read-only calls on the shop's data sources the discovery agent had
//                   (<oracle>_describe_entities, <oracle>_read_records; synthetic DB, reads only), opening an instance
//                   shows the source row it stands for where the graph has it, and one sentence added to the prompt.
// Records per answer: read calls, source reads, nodes opened, tokens, seconds; per search, nodes and characters.
//   stack.sh run a3 a answer3.mjs --way dhood|dhood-src RUN...   -> out/answers3-<way>-<RUN>.json
import { readFileSync, writeFileSync } from "node:fs";
import { bestMatch, compareMatch } from "./match.mjs";
import { adjacency, load, walk } from "./conn.mjs";
import { runAgentUncapped, streamClient } from "./stream-client.mjs";
import { ANSWER_SYSTEM as BASE_SYSTEM } from "./answer-system.mjs";

export const SOURCES_SENTENCE = "The graph holds what people wrote and the shop's systems hold the records; you may use both.";
const Q = JSON.parse(readFileSync(new URL("./out/questions2.json", import.meta.url), "utf8")).questions;
const args = process.argv.slice(2);
const runs = args.filter((x, k) => !x.startsWith("--") && !(args[k - 1] ?? "").startsWith("--"));
const WAY = args[args.indexOf("--way") + 1];
if (!["dhood", "dhood-src"].includes(WAY)) throw new Error("--way dhood|dhood-src");
const SRC = WAY === "dhood-src";
export const SYSTEM = SRC ? `${BASE_SYSTEM} ${SOURCES_SENTENCE}` : BASE_SYSTEM;
const N = Number(args[args.indexOf("--concurrency") + 1] || 8);
if (process.env.ORACLE_MODEL !== "glm-5.3-flash") throw new Error("glm-5.3-flash only");
const client = streamClient({ baseUrl: process.env.ORACLE_LITELLM_URL, apiKey: process.env.ORACLE_LITELLM_KEY, model: process.env.ORACLE_MODEL });
const tool = (name, description, properties, required, call) => ({ name, description, schema: { type: "object", properties, required }, call: async (a) => { try { const r = call(a); return { text: JSON.stringify(r), error: Boolean(r?.error) }; } catch (e) { return { text: JSON.stringify({ error: String(e.message) }), error: true }; } } });
function toolsFor(L, log) {
  const { G, live, byId, notes, edges, label } = L;
  const adj = adjacency(edges);
  const first = (s) => `${s.title ? `${s.title}: ` : ""}${String(s.text).split(/(?<=[.!?])\s+/)[0]}`.slice(0, 180);
  const kindOf = (o) => (o.startsWith("n:") ? "note" : o.startsWith("c:") ? "class" : "instance");
  const conns = (id) => edges.filter((e) => e.a === id || e.b === id).map((e) => { const o = e.a === id ? e.b : e.a; return e.a === id ? `this ${e.how} ${kindOf(o)} ${o.slice(2)} ${o.startsWith("i:") ? JSON.stringify(label(o)) : ""}` : `${kindOf(o)} ${o.slice(2)} ${o.startsWith("i:") ? JSON.stringify(label(o)) : ""} ${e.how} this`; });
  const noteOf = (id) => notes.find((s) => s.note === id);
  const standsFor = (i) => { const r = (i.relationships ?? []).find((x) => x.state === "resolved"); return r ? { source: r.oracle, table: r.table, key: r.key } : null; };
  const readNote = (id) => { const s = noteOf(id); if (!s) return { error: `no note ${id}` }; return { note: s.note, day: s.day, title: s.title, text: s.text, ...(s.history?.length ? { changed_since_written: true } : {}), connections: conns(`n:${s.note}`) }; };
  const hood = (seeds) => {
    const dist = walk(adj, seeds, 2);
    const ids = [...dist.keys()];
    const set = new Set(ids);
    const nodesOut = ids.map((id) => { const base = { node: id.slice(2), kind: kindOf(id), distance: dist.get(id) }; if (id.startsWith("i:")) { const i = byId.get(id.slice(2)); Object.assign(base, { names: i.names, classes: i.classes, ...(SRC && standsFor(i) ? { stands_for: standsFor(i) } : {}) }); } if (id.startsWith("n:")) { const s = noteOf(id.slice(2)); Object.assign(base, { day: s.day, title: s.title, text: s.text }); } return base; });
    const conn = edges.filter((e) => set.has(e.a) && set.has(e.b)).map((e) => `${e.a.slice(2)}${e.a.startsWith("i:") ? ` ${JSON.stringify(label(e.a))}` : ""} ${e.how} ${e.b.slice(2)}${e.b.startsWith("i:") ? ` ${JSON.stringify(label(e.b))}` : ""}`);
    return { nodes: nodesOut, connections: conn };
  };
  const logged = (r) => { log.push({ nodes: r.neighbourhood.nodes.length, chars: JSON.stringify(r).length }); return r; };
  return [
    tool("search_instances", "Find instances (people, companies, machines, jobs, orders, parts…) by name. Returns up to 10 matches, and everything within two connections of the first five, with the connections' words and the notes' current text.", { text: { type: "string" } }, ["text"], (a) => { const m = live.map((i) => ({ i, m: bestMatch(String(a.text), i.names) })).filter((x) => x.m).sort((x, y) => compareMatch(x.m, y.m)).slice(0, 10); return logged({ matches: m.map((x) => ({ id: x.i.id, names: x.i.names, classes: x.i.classes })), neighbourhood: hood(m.slice(0, 5).map((x) => `i:${x.i.id}`)) }); }),
    tool("search_notes", "Find notes whose title or text matches the words. Returns up to 10 matches with the first line, and everything within two connections of the first five, with the connections' words and the notes' current text.", { text: { type: "string" } }, ["text"], (a) => { const m = notes.map((s, k) => ({ s, k, m: bestMatch(String(a.text), [s.title ?? "", s.text]) })).filter((x) => x.m).sort((x, y) => compareMatch(x.m, y.m) || y.k - x.k).slice(0, 10); return logged({ matches: m.map((x) => ({ note: x.s.note, first_line: first(x.s) })), neighbourhood: hood(m.slice(0, 5).map((x) => `n:${x.s.note}`)) }); }),
    tool("open", "Open a node: an instance id, a class name or a note id. Returns it with all its connections and their words.", { node: { type: "string" } }, ["node"], (a) => { const n = String(a.node).trim(); if (byId.has(n)) { const i = byId.get(n); return { id: i.id, names: i.names, classes: i.classes, ...(SRC && standsFor(i) ? { stands_for: standsFor(i) } : {}), connections: conns(`i:${i.id}`) }; } if (noteOf(n)) return readNote(n); const c = G.classes.find((x) => x.name.toLowerCase() === n.toLowerCase()); if (c) return { class: c.name, parents: c.parents, description: c.description, members: live.filter((i) => i.classes.includes(c.name)).length, connections: conns(`c:${c.name}`) }; return { error: `nothing named ${n}` }; }),
    tool("read_note", "Read a note's current text, with its connections.", { note: { type: "string" } }, ["note"], (a) => readNote(String(a.note).trim())),
  ];
}
let sourceTools = [];
if (SRC) {
  const { mcpSession } = await import("../driver/agent.mjs");
  const { oracleTools } = await import("./source.mjs");
  const { oracles, tables: owner } = JSON.parse(readFileSync(new URL("./model/oracles.json", import.meta.url), "utf8"));
  let k = 0;
  sourceTools = (await oracleTools({ session: mcpSession(process.env.ORACLE_DAB_URL), oracles, owner, onRead: () => `r${++k}`, by: "answer" })).filter((t) => /_(read_records|describe_entities)$/.test(t.name));
  if (!sourceTools.length || sourceTools.some((t) => !/_(read_records|describe_entities)$/.test(t.name))) throw new Error("read-only source calls only");
}
for (const run of runs) {
  const L = load(new URL(`./runs/${run}/graph.json`, import.meta.url));
  const out = [];
  let next = 0;
  await Promise.all(Array.from({ length: N }, async () => {
    while (next < Q.length) {
      const q = Q[next++];
      const log = [];
      const srcCalls = [];
      const tools = [...toolsFor(L, log), ...sourceTools.map((t) => ({ ...t, call: async (x) => { const r = await t.call(x); srcCalls.push({ tool: t.name, args: x, chars: String(r.text).length, error: Boolean(r.error) }); return r; } }))];
      const t0 = Date.now();
      const r = await runAgentUncapped({ client, system: SYSTEM, prompt: `Question: ${q.q}`, tools });
      const calls = r.messages.filter((m) => m.role === "assistant").flatMap((m) => (m.tool_calls ?? []).map((t) => `${t.function.name}(${t.function.arguments})`.slice(0, 160)));
      out.push({ q: q.id, answer: String(r.text ?? ""), turns: r.turns, calls, reads: calls.length, source_reads: srcCalls.length, source_calls: srcCalls, opened: calls.filter((c) => /^(open|read_note)\(/.test(c)).length, searches: log, stopped: r.stopped, ms: Date.now() - t0, input: r.requests.reduce((s, x) => s + x.input, 0), output: r.requests.reduce((s, x) => s + x.output, 0), cost: r.requests.reduce((s, x) => s + (x.cost ?? 0), 0) });
    }
  }));
  out.sort((a, b) => a.q.localeCompare(b.q));
  writeFileSync(new URL(`./out/answers3-${WAY}-${run}.json`, import.meta.url), JSON.stringify(out, null, 1));
  console.log(`${WAY} ${run}: ${out.length} answers, ${out.filter((x) => !x.answer.trim()).length} empty, source reads ${out.reduce((s, x) => s + x.source_reads, 0)}, cost ${out.reduce((s, x) => s + x.cost, 0).toFixed(4)}`);
}
