#!/usr/bin/env node
// retrieval-1: one flash agent per question (out/questions.json) answers from a run's final graph with read calls only.
// The retrieval side is the same in every arm: search instances by name, search notes by word match (no embeddings),
// open a node with its connections and their words, read a note's current text. Stream client, no caps.
//   stack.sh run ans a answer.mjs RUN [RUN...] [--concurrency N]   -> out/answers-<RUN>.json
import { readFileSync, writeFileSync } from "node:fs";
import { bestMatch, compareMatch } from "./match.mjs";
import { load } from "./conn.mjs";
import { runAgentUncapped, streamClient } from "./stream-client.mjs";

export const ANSWER_SYSTEM = "You answer a question someone in a small machine shop asked, from the shop's knowledge graph, using only your read calls. The graph holds notes people wrote, the things they are about (instances), the kinds of things (classes) and the connections between them, each saying how in a few words. Start from what the question names, open the nodes and follow their connections until you have what a fully aware colleague would say. Then answer in a few sentences with the facts. Where notes disagree or one note changes another, give what holds now and say so.";
const Q = JSON.parse(readFileSync(new URL("./out/questions.json", import.meta.url), "utf8")).questions;
const args = process.argv.slice(2);
const runs = args.filter((x, k) => !x.startsWith("--") && !(args[k - 1] ?? "").startsWith("--"));
const N = Number(args[args.indexOf("--concurrency") + 1] || 8);
if (process.env.ORACLE_MODEL !== "glm-5.3-flash") throw new Error("glm-5.3-flash only");
const client = streamClient({ baseUrl: process.env.ORACLE_LITELLM_URL, apiKey: process.env.ORACLE_LITELLM_KEY, model: process.env.ORACLE_MODEL });
const tool = (name, description, properties, required, call) => ({ name, description, schema: { type: "object", properties, required }, call: async (a) => { try { const r = call(a); return { text: JSON.stringify(r), error: Boolean(r?.error) }; } catch (e) { return { text: JSON.stringify({ error: String(e.message) }), error: true }; } } });
function toolsFor(L) {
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
  ];
}
for (const run of runs) {
  const L = load(new URL(`./runs/${run}/graph.json`, import.meta.url));
  const tools = toolsFor(L);
  const out = [];
  let next = 0;
  await Promise.all(Array.from({ length: N }, async () => {
    while (next < Q.length) {
      const q = Q[next++];
      const t0 = Date.now();
      const r = await runAgentUncapped({ client, system: ANSWER_SYSTEM, prompt: `Question: ${q.q}`, tools });
      const calls = r.messages.filter((m) => m.role === "assistant").flatMap((m) => (m.tool_calls ?? []).map((t) => `${t.function.name}(${t.function.arguments})`.slice(0, 120)));
      out.push({ q: q.id, answer: String(r.text ?? ""), turns: r.turns, calls, stopped: r.stopped, ms: Date.now() - t0, output: r.requests.reduce((s, x) => s + x.output, 0), cost: r.requests.reduce((s, x) => s + (x.cost ?? 0), 0) });
    }
  }));
  out.sort((a, b) => a.q.localeCompare(b.q));
  writeFileSync(new URL(`./out/answers-${run}.json`, import.meta.url), JSON.stringify(out, null, 1));
  console.log(`${run}: ${out.length} answers, ${out.filter((x) => !x.answer.trim()).length} empty, cost ${out.reduce((s, x) => s + x.cost, 0).toFixed(4)}`);
}
