#!/usr/bin/env node
// connect-1: a separate connecting pass over a saved graph (the mechanism is the coordinator's design; the wording is
// this agent's, from the user's words). It only adds connections (between any two of note, instance and class), each
// with a few words on how, marked as added by the pass and carrying the notes it rests on, so each can be told apart and
// taken out (graph.json "added_connections"). It cannot change or file a note, make or merge an instance, change the
// class tree, remove anything, or read the shop's systems. Graph read calls plus one connect call. Stream client, no caps.
//   --form note   one agent visit per note, in filing order, given the note and what lies within two connections of it
//   --form one    one agent with the same calls and the whole graph to roam (an index of every note's first line given)
//   stack.sh run cp a connect.mjs --graph A-1 --form note|one   -> runs/<graph>-<form>/graph.json, out/pass-<graph>-<form>.json
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { bestMatch, compareMatch } from "./match.mjs";
import { adjacency, load, walk } from "./conn.mjs";
import { runAgentUncapped, streamClient } from "./stream-client.mjs";

export const PASS_SYSTEM = `You are the connecting pass of a machine shop's knowledge graph. The notes people wrote have already been filed: each note is linked to the things it is about (instances), to kinds of things (classes) and to earlier notes, and relationships between things say how they relate. Filing looks at one note at a time, so it misses connections between things that bear on each other across notes.

What a connection is for: a later agent answers a question by starting at the nodes that answer it, and it is shown everything that lies within two connections of them. What it is shown is what it knows. So things that bear on each other should be close in the graph.

Your only job is to add connections that are missing, with connect: between two notes, a note and an instance, a note and a class, two instances, or an instance and a class. Connect things that bear on each other even when no single note says so, for instance through something they share, or because one constrains or affects the other. Do not connect things that have nothing to do with each other. Every connection says how in a few words and names the notes it rests on. You cannot change, file or remove anything. Doing nothing is a fine outcome when nothing is missing.`;

const arg = (k) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : null; };
const GRAPH = arg("graph");
const FORM = arg("form");
if (!["A-1", "B-1"].includes(GRAPH) || !["note", "one"].includes(FORM)) throw new Error("--graph A-1|B-1 --form note|one");
if (process.env.ORACLE_MODEL !== "glm-5.3-flash") throw new Error("glm-5.3-flash only");
const client = streamClient({ baseUrl: process.env.ORACLE_LITELLM_URL, apiKey: process.env.ORACLE_LITELLM_KEY, model: process.env.ORACLE_MODEL });
const HERE = new URL("./", import.meta.url);
const G = JSON.parse(readFileSync(new URL("./runs/" + GRAPH + "/graph.json", HERE), "utf8"));
G.added_connections = [];
const OUTDIR = new URL("./runs/" + GRAPH + "-" + FORM + "/", HERE);
mkdirSync(OUTDIR, { recursive: true });
const save = () => writeFileSync(new URL("graph.json", OUTDIR), JSON.stringify(G));
const L0 = () => { save(); return load(new URL("graph.json", OUTDIR)); };
let L = L0();
const tool = (name, description, properties, required, call) => ({ name, description, schema: { type: "object", properties, required }, call: async (a) => { try { const r = call(a); return { text: JSON.stringify(r), error: Boolean(r?.error) }; } catch (e) { return { text: JSON.stringify({ error: String(e.message) }), error: true }; } } });
const kindOf = (o) => (o.startsWith("n:") ? "note" : o.startsWith("c:") ? "class" : "instance");
const show = (o) => kindOf(o) + " " + o.slice(2) + (o.startsWith("i:") ? " " + JSON.stringify(L.label(o)) : "");
const conns = (id) => L.edges.filter((e) => e.a === id || e.b === id).map((e) => (e.a === id ? "this " + e.how + " " + show(e.b) : show(e.a) + " " + e.how + " this"));
const noteOf = (id) => L.notes.find((s) => s.note === id);
const first = (s) => ((s.title ? s.title + ": " : "") + String(s.text).split(/(?<=[.!?])\s+/)[0]).slice(0, 160);
const nodeId = (x) => { const t = String(x ?? "").trim(); if (L.byId.has(t)) return "i:" + t; if (noteOf(t)) return "n:" + t; const c = G.classes.find((k) => k.name.toLowerCase() === t.toLowerCase()); return c ? "c:" + c.name : null; };
const hood = (start) => { const dist = walk(adjacency(L.edges), [start], 2); const set = new Set(dist.keys()); return { nodes: [...set].map((id) => (id.startsWith("n:") ? { note: id.slice(2), day: noteOf(id.slice(2))?.day, text: noteOf(id.slice(2))?.text, distance: dist.get(id) } : id.startsWith("i:") ? { instance: id.slice(2), names: L.byId.get(id.slice(2))?.names, classes: L.byId.get(id.slice(2))?.classes, distance: dist.get(id) } : { class: id.slice(2), distance: dist.get(id) })), connections: L.edges.filter((e) => set.has(e.a) && set.has(e.b)).map((e) => show(e.a) + " — " + e.how + " — " + show(e.b)) }; };
let visitNote = null;
const tools = () => [
  tool("search_instances", "Find instances by name. Up to 10.", { text: { type: "string" } }, ["text"], (a) => L.live.map((i) => ({ i, m: bestMatch(String(a.text), i.names) })).filter((x) => x.m).sort((x, y) => compareMatch(x.m, y.m)).slice(0, 10).map((x) => ({ id: x.i.id, names: x.i.names, classes: x.i.classes }))),
  tool("search_notes", "Find notes whose title or text matches the words. Up to 10, with the first line.", { text: { type: "string" } }, ["text"], (a) => L.notes.map((s, k) => ({ s, k, m: bestMatch(String(a.text), [s.title ?? "", s.text]) })).filter((x) => x.m).sort((x, y) => compareMatch(x.m, y.m) || y.k - x.k).slice(0, 10).map((x) => ({ note: x.s.note, first_line: first(x.s) }))),
  tool("open", "Open a node (an instance id, a class name or a note id) with all its connections and their words.", { node: { type: "string" } }, ["node"], (a) => { const id = nodeId(a.node); if (!id) return { error: "nothing named " + a.node }; if (id.startsWith("n:")) { const s = noteOf(id.slice(2)); return { note: s.note, day: s.day, title: s.title, text: s.text, connections: conns(id) }; } if (id.startsWith("i:")) { const i = L.byId.get(id.slice(2)); return { id: i.id, names: i.names, classes: i.classes, connections: conns(id) }; } const c = G.classes.find((k) => "c:" + k.name === id); return { class: c.name, parents: c.parents, description: c.description, connections: conns(id) }; }),
  tool("read_note", "Read a note's text, with its connections.", { note: { type: "string" } }, ["note"], (a) => { const s = noteOf(String(a.note).trim()); return s ? { note: s.note, day: s.day, title: s.title, text: s.text, connections: conns("n:" + s.note) } : { error: "no note " + a.note }; }),
  tool("connect", "Add one connection that is missing: between two notes, a note and an instance, a note and a class, two instances, or an instance and a class. Say how in a few words, and name the notes it rests on.", { a: { type: "string", description: "An instance id, a class name or a note id." }, b: { type: "string", description: "An instance id, a class name or a note id." }, how: { type: "string", description: "A few words that read: a ... b." }, notes: { type: "array", items: { type: "string" }, description: "The ids of the notes this connection rests on." } }, ["a", "b", "how", "notes"], (a) => {
    const A = nodeId(a.a), B = nodeId(a.b);
    if (!A || !B) return { error: "both ends must be an instance id, a class name or a note id: " + (!A ? a.a : a.b) };
    if (A === B) return { error: "a node is not connected to itself" };
    if (A.startsWith("c:") && B.startsWith("c:")) return { error: "the class tree is not changed: two classes are not connected" };
    if (L.edges.some((e) => (e.a === A && e.b === B) || (e.a === B && e.b === A))) return { error: "they are already connected" };
    const how = String(a.how ?? "").trim().replace(/\s+/g, " ");
    if (!how || how.length > 80) return { error: 'give "how": a few words' };
    const rests = [...new Set((Array.isArray(a.notes) ? a.notes : [a.notes]).map((x) => String(x ?? "").trim()).filter((x) => noteOf(x)))];
    if (!rests.length) return { error: 'give "notes": the ids of the notes this rests on' };
    const end = (x) => (x.startsWith("n:") ? { kind: "note", ref: noteOf(x.slice(2)).id } : x.startsWith("c:") ? { kind: "class", ref: x.slice(2) } : { kind: "instance", ref: x.slice(2) });
    const c = { id: "ac" + (G.added_connections.length + 1), a: end(A), b: end(B), how, notes: rests, by: "connect pass", form: FORM, visit: visitNote, at: new Date().toISOString() };
    G.added_connections.push(c);
    L = L0();
    return { ok: true, connection: c.id };
  }),
];
const sum = (rq) => ({ requests: rq.length, input: rq.reduce((s, q) => s + q.input, 0), output: rq.reduce((s, q) => s + q.output, 0), cost: rq.reduce((s, q) => s + (q.cost ?? 0), 0), largest_output: Math.max(0, ...rq.map((q) => q.output)), finishes: [...new Set(rq.map((q) => q.finish))] });
const log = [];
const t0 = Date.now();
if (FORM === "note") {
  for (const s of L.notes) {
    visitNote = s.note;
    const before = G.added_connections.length;
    const t1 = Date.now();
    const prompt = "THE NOTE " + s.note + " (" + s.day + "): " + JSON.stringify((s.title ? s.title + ": " : "") + s.text) + "\n\nWHAT LIES WITHIN TWO CONNECTIONS OF IT:\n" + JSON.stringify(hood("n:" + s.note)) + "\n\nAdd the connections this note's part of the graph is missing, if any; then answer with one short sentence.";
    const r = await runAgentUncapped({ client, system: PASS_SYSTEM, prompt, tools: tools() });
    log.push({ visit: s.note, turns: r.turns, stopped: r.stopped, added: G.added_connections.length - before, ms: Date.now() - t1, ...sum(r.requests) });
    console.log(GRAPH + " note " + s.note + ": " + r.turns + " turns, added " + (G.added_connections.length - before) + (r.stopped ? "; STOPPED " + r.stopped : ""));
  }
} else {
  visitNote = null;
  const index = L.notes.map((s) => "- " + s.note + " (" + s.day + "): " + first(s)).join("\n");
  const prompt = "THE GRAPH: " + L.notes.length + " notes, " + L.live.length + " instances, and the classes " + G.classes.map((c) => c.name).join(", ") + ".\nEVERY NOTE, with its first line:\n" + index + "\n\nLook through the graph and add the connections that are missing, until you judge you are done; then answer with one short sentence.";
  const r = await runAgentUncapped({ client, system: PASS_SYSTEM, prompt, tools: tools() });
  log.push({ visit: "whole graph", turns: r.turns, stopped: r.stopped, added: G.added_connections.length, ms: Date.now() - t0, ...sum(r.requests), said: String(r.text ?? "").slice(0, 500) });
  console.log(GRAPH + " one: " + r.turns + " turns, added " + G.added_connections.length + (r.stopped ? "; STOPPED " + r.stopped : ""));
}
save();
writeFileSync(new URL("./out/pass-" + GRAPH + "-" + FORM + ".json", HERE), JSON.stringify({ graph: GRAPH, form: FORM, ms: Date.now() - t0, visits: log, total: { turns: log.reduce((s, x) => s + x.turns, 0), output: log.reduce((s, x) => s + x.output, 0), input: log.reduce((s, x) => s + x.input, 0), cost: log.reduce((s, x) => s + x.cost, 0), added: G.added_connections.length } }, null, 1));
console.log("done: " + G.added_connections.length + " connections added");
