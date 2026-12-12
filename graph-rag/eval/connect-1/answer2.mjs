#!/usr/bin/env node
// retrieval-1 part 2: answer.mjs (part 1's answering agent and read calls, unchanged) over out/questions2.json, with
// --way walk (as part 1) or hood: one extra read call, neighbourhood (the coordinator's addition): the nodes matching
// the text (instances by name, notes by word match, a class by its name; up to 5 of each) and every node within two
// current connections of them, without class membership edges, each with its connections' words and, for a note, its
// current text. Records per answer: read calls, nodes opened, tokens, seconds; per neighbourhood call, nodes and
// characters returned.   stack.sh run a2 d answer2.mjs --way walk|hood RUN...   -> out/answers2-<way>-<RUN>.json
// (part 1's header follows)
// retrieval-1: one flash agent per question (out/questions.json) answers from a run's final graph with read calls only.
// The retrieval side is the same in every arm: search instances by name, search notes by word match (no embeddings),
// open a node with its connections and their words, read a note's current text. Stream client, no caps.
//   stack.sh run ans a answer.mjs RUN [RUN...] [--concurrency N]   -> out/answers-<RUN>.json
import { readFileSync, writeFileSync } from "node:fs";
import { bestMatch, compareMatch } from "./match.mjs";
import { load } from "./conn.mjs";
import { runAgentUncapped, streamClient } from "./stream-client.mjs";

export const ANSWER_SYSTEM = "You answer a question someone in a small machine shop asked, from the shop's knowledge graph, using only your read calls. The graph holds notes people wrote, the things they are about (instances), the kinds of things (classes) and the connections between them, each saying how in a few words. Start from what the question names, open the nodes and follow their connections until you have what a fully aware colleague would say. Then answer in a few sentences with the facts. Where notes disagree or one note changes another, give what holds now and say so.";
const Q = JSON.parse(readFileSync(new URL("./out/questions2.json", import.meta.url), "utf8")).questions;
import { adjacency, walk } from "./conn.mjs";
const args = process.argv.slice(2);
const runs = args.filter((x, k) => !x.startsWith("--") && !(args[k - 1] ?? "").startsWith("--"));
const WAY = args[args.indexOf("--way") + 1];
if (!["walk", "hood"].includes(WAY)) throw new Error("--way walk|hood");
const N = Number(args[args.indexOf("--concurrency") + 1] || 8);
if (process.env.ORACLE_MODEL !== "glm-5.3-flash") throw new Error("glm-5.3-flash only");
const client = streamClient({ baseUrl: process.env.ORACLE_LITELLM_URL, apiKey: process.env.ORACLE_LITELLM_KEY, model: process.env.ORACLE_MODEL });
const tool = (name, description, properties, required, call) => ({ name, description, schema: { type: "object", properties, required }, call: async (a) => { try { const r = call(a); return { text: JSON.stringify(r), error: Boolean(r?.error) }; } catch (e) { return { text: JSON.stringify({ error: String(e.message) }), error: true }; } } });
function toolsFor(L, hoodLog) {
  const { G, live, byId, notes, edges, label } = L;
  const first = (s) => `${s.title ? `${s.title}: ` : ""}${String(s.text).split(/(?<=[.!?])\s+/)[0]}`.slice(0, 180);
  const conns = (id) => edges.filter((e) => e.a === id || e.b === id).map((e) => { const o = e.a === id ? e.b : e.a; return { reads: e.a === id ? `this ${e.how} ${o.slice(0, 1) === "n" ? "note" : o.slice(0, 1) === "c" ? "class" : "instance"} ${o.slice(2)} ${o.startsWith("i:") ? JSON.stringify(label(o)) : ""}` : `${o.slice(0, 1) === "n" ? "note" : o.slice(0, 1) === "c" ? "class" : "instance"} ${o.slice(2)} ${o.startsWith("i:") ? JSON.stringify(label(o)) : ""} ${e.how} this`, other: o.slice(2) }; });
  const noteOf = (id) => notes.find((s) => s.note === id);
  const readNote = (id) => { const s = noteOf(id); if (!s) return { error: `no note ${id}` }; return { note: s.note, day: s.day, title: s.title, text: s.text, ...(s.history?.length ? { changed_since_written: true } : {}), connections: conns(`n:${s.note}`).map((c) => c.reads) }; };
  return [
    tool("search_instances", "Find instances (people, companies, machines, jobs, orders, parts…) by name. Up to 10.", { text: { type: "string" } }, ["text"], (a) => live.map((i) => ({ i, m: bestMatch(String(a.text), i.names) })).filter((x) => x.m).sort((x, y) => compareMatch(x.m, y.m)).slice(0, 10).map((x) => ({ id: x.i.id, names: x.i.names, classes: x.i.classes }))),
    tool("search_notes", "Find notes whose title or text matches the words. Up to 10, with the first line.", { text: { type: "string" } }, ["text"], (a) => notes.map((s, k) => ({ s, k, m: bestMatch(String(a.text), [s.title ?? "", s.text]) })).filter((x) => x.m).sort((x, y) => compareMatch(x.m, y.m) || y.k - x.k).slice(0, 10).map((x) => ({ note: x.s.note, first_line: first(x.s) }))),
    tool("open", "Open a node: an instance id, a class name or a note id. Returns it with all its connections and their words.", { node: { type: "string" } }, ["node"], (a) => { const n = String(a.node).trim(); if (byId.has(n)) { const i = byId.get(n); return { id: i.id, names: i.names, classes: i.classes, connections: conns(`i:${i.id}`).map((c) => c.reads) }; } if (noteOf(n)) return readNote(n); const c = G.classes.find((x) => x.name.toLowerCase() === n.toLowerCase()); if (c) return { class: c.name, parents: c.parents, description: c.description, members: live.filter((i) => i.classes.includes(c.name)).length, connections: conns(`c:${c.name}`).map((x) => x.reads) }; return { error: `nothing named ${n}` }; }),
    tool("read_note", "Read a note's current text, with its connections.", { note: { type: "string" } }, ["note"], (a) => readNote(String(a.note).trim())),
    ...(WAY === "hood" ? [tool("neighbourhood", "Give the words you are looking for; get back the matching nodes (instances by name, notes by their words, a class by its name) and everything within two connections of them, each with its connections and their words, and every note's current text.", { text: { type: "string" } }, ["text"], (a) => {
      const t = String(a.text);
      const seeds = [
        ...live.map((i) => ({ i, m: bestMatch(t, i.names) })).filter((x) => x.m).sort((x, y) => compareMatch(x.m, y.m)).slice(0, 5).map((x) => `i:${x.i.id}`),
        ...notes.map((s, k) => ({ s, k, m: bestMatch(t, [s.title ?? "", s.text]) })).filter((x) => x.m).sort((x, y) => compareMatch(x.m, y.m) || y.k - x.k).slice(0, 5).map((x) => `n:${x.s.note}`),
        ...G.classes.filter((c) => c.name.toLowerCase() === t.trim().toLowerCase()).map((c) => `c:${c.name}`),
      ];
      const dist = walk(adjacency(edges), seeds, 2);
      const ids = [...dist.keys()];
      const set = new Set(ids);
      const nodesOut = ids.map((id) => { const kind = id[0]; const base = { node: id.slice(2), kind: kind === "i" ? "instance" : kind === "n" ? "note" : "class", distance: dist.get(id) }; if (kind === "i") { const i = byId.get(id.slice(2)); Object.assign(base, { names: i.names, classes: i.classes }); } if (kind === "n") { const s = noteOf(id.slice(2)); Object.assign(base, { day: s.day, title: s.title, text: s.text }); } return base; });
      const conn = edges.filter((e) => set.has(e.a) && set.has(e.b)).map((e) => `${e.a.slice(2)}${e.a.startsWith("i:") ? ` ${JSON.stringify(label(e.a))}` : ""} ${e.how} ${e.b.slice(2)}${e.b.startsWith("i:") ? ` ${JSON.stringify(label(e.b))}` : ""}`);
      const r = { matched: seeds.map((x) => x.slice(2)), nodes: nodesOut, connections: conn };
      hoodLog.push({ text: t, nodes: nodesOut.length, chars: JSON.stringify(r).length });
      return r;
    })] : []),
  ];
}
for (const run of runs) {
  const L = load(new URL(`./runs/${run}/graph.json`, import.meta.url));

  const out = [];
  let next = 0;
  await Promise.all(Array.from({ length: N }, async () => {
    while (next < Q.length) {
      const q = Q[next++];
      const t0 = Date.now();
      const hoodLog = [];
      const tools = toolsFor(L, hoodLog);
      const r = await runAgentUncapped({ client, system: ANSWER_SYSTEM, prompt: `Question: ${q.q}`, tools });
      const calls = r.messages.filter((m) => m.role === "assistant").flatMap((m) => (m.tool_calls ?? []).map((t) => `${t.function.name}(${t.function.arguments})`.slice(0, 120)));
      out.push({ q: q.id, answer: String(r.text ?? ""), turns: r.turns, calls, reads: calls.length, opened: calls.filter((c) => /^(open|read_note)\(/.test(c)).length, hood: hoodLog, stopped: r.stopped, ms: Date.now() - t0, input: r.requests.reduce((s, x) => s + x.input, 0), output: r.requests.reduce((s, x) => s + x.output, 0), cost: r.requests.reduce((s, x) => s + (x.cost ?? 0), 0) });
    }
  }));
  out.sort((a, b) => a.q.localeCompare(b.q));
  writeFileSync(new URL(`./out/answers2-${WAY}-${run}.json`, import.meta.url), JSON.stringify(out, null, 1));
  console.log(`${run}: ${out.length} answers, ${out.filter((x) => !x.answer.trim()).length} empty, cost ${out.reduce((s, x) => s + x.cost, 0).toFixed(4)}`);
}
