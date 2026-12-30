#!/usr/bin/env node
// retrieval-1 part 4: was the agent shown the wider facts it missed? No model, no containers. For the two part 3 ways
// (default neighbourhood; with the systems) on the six graphs, every missed wider fact goes to one class:
//   1 shown, not used: a note holding the fact (out/fact-notes.json) was in what a graph read call returned (each logged
//     call replayed against the saved graph; the calls are deterministic) and the answer left the fact out;
//   2 in reach, not shown: a holding note is within three current connections (no membership edges) of the question's
//     direct nodes (the notes holding its direct facts), and nothing returned contained it;
//   4 systems only: not within three connections, and bridgeable (out/bridges.json); the agent did not make the hop;
//   3 not connected: otherwise.
// A note counts as shown when its id or the first 50 characters of its current text appear in what a call returned.
// With STRICT=1 only the note's text counts as shown (an id in a connection list does not): runs/REACH4-strict.*
// Source reads are not checked: the facts are in notes, which no source row holds.
// Also: per arm, the share of the 74 wider facts with a holding note within two connections of the direct nodes.
//   node reach4.mjs   -> runs/REACH4.md, .json
import { readFileSync, writeFileSync } from "node:fs";
import { bestMatch, compareMatch } from "./match.mjs";
import { adjacency, load, walk } from "./conn.mjs";
const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const Q = read("./out/questions2.json").questions;
const FN = read("./out/fact-notes.json");
const BR = new Set(read("./out/bridges.json").facts.filter((x) => x.bridge).map((x) => x.q + "|" + x.fact));
const STRICT = process.env.STRICT === "1";
const SUFFIX = STRICT ? "-strict" : "";
const RUNS = ["A-1", "A-2", "B-1", "B-2", "C-1", "C-2"];
const WAYS = [["default neighbourhood", "dhood"], ["default neighbourhood + systems", "dhood-src"]];
function replayer(L) {
  const { G, live, byId, notes, edges, label } = L;
  const adj = adjacency(edges);
  const first = (s) => (s.title ? s.title + ": " : "") + String(s.text).split(/(?<=[.!?])\s+/)[0];
  const kindOf = (o) => (o.startsWith("n:") ? "note" : o.startsWith("c:") ? "class" : "instance");
  const conns = (id) => edges.filter((e) => e.a === id || e.b === id).map((e) => { const o = e.a === id ? e.b : e.a; return kindOf(o) + " " + o.slice(2) + " " + (o.startsWith("i:") ? label(o) : "") + " " + e.how; });
  const noteOf = (id) => notes.find((s) => s.note === id);
  const readNote = (id) => { const s = noteOf(id); return s ? { note: s.note, title: s.title, text: s.text, connections: conns("n:" + s.note) } : { error: id }; };
  const hood = (seeds) => { const dist = walk(adj, seeds, 2); return [...dist.keys()].map((id) => id.startsWith("n:") ? { note: id.slice(2), text: noteOf(id.slice(2))?.text } : id.startsWith("i:") ? { id: id.slice(2), names: byId.get(id.slice(2))?.names } : { class: id.slice(2) }).concat(edges.filter((e) => dist.has(e.a) && dist.has(e.b)).map((e) => e.a.slice(2) + " " + e.how + " " + e.b.slice(2))); };
  return (name, a) => {
    if (name === "search_instances") { const m = live.map((i) => ({ i, m: bestMatch(String(a.text), i.names) })).filter((x) => x.m).sort((x, y) => compareMatch(x.m, y.m)).slice(0, 10); return { m: m.map((x) => x.i.names), h: hood(m.slice(0, 5).map((x) => "i:" + x.i.id)) }; }
    if (name === "search_notes") { const m = notes.map((s, k) => ({ s, k, m: bestMatch(String(a.text), [s.title ?? "", s.text]) })).filter((x) => x.m).sort((x, y) => compareMatch(x.m, y.m) || y.k - x.k).slice(0, 10); return { m: m.map((x) => ({ note: x.s.note, first: first(x.s) })), h: hood(m.slice(0, 5).map((x) => "n:" + x.s.note)) }; }
    if (name === "open") { const n = String(a.node).trim(); if (byId.has(n)) return { names: byId.get(n).names, c: conns("i:" + n) }; if (noteOf(n)) return readNote(n); const c = G.classes.find((x) => x.name.toLowerCase() === n.toLowerCase()); return c ? { c: conns("c:" + c.name) } : null; }
    if (name === "read_note") return readNote(String(a.note).trim());
    return null;
  };
}
const parseCall = (s) => { const m = /^([a-z_]+)\(([\s\S]*)\)$/.exec(s) ?? /^([a-z_]+)\(([\s\S]*)$/.exec(s); if (!m) return null; let a = null; try { a = JSON.parse(m[2]); } catch { const t = /"(text|node|note)"\s*:\s*"([^"]*)/.exec(m[2]); a = t ? { [t[1]]: t[2] } : {}; } return { name: m[1], args: a }; };
const res = {};
const examples = [];
const M = ["# Part 4: was the agent shown the wider facts it missed?", "", "| graph | way | wider missed | 1 shown, not used | 2 in reach (3 connections), not shown | 3 not connected | 4 systems only, hop not made | wider got |", "|---|---|--:|--:|--:|--:|--:|--:|"];
const within2 = {};
for (const run of RUNS) {
  const L = load(new URL("./runs/" + run + "/graph.json", import.meta.url));
  const adj = adjacency(L.edges);
  const replay = replayer(L);
  const textOf = (id) => L.notes.find((s) => s.note === id)?.text ?? null;
  let w2 = 0, wall = 0;
  const distOf = {};
  for (const q of Q) {
    const direct = [...new Set(FN[q.id].d.flat())].filter((n) => textOf(n) !== null).map((n) => "n:" + n);
    distOf[q.id] = walk(adj, direct, 3);
    FN[q.id].w.forEach((notesFor) => { wall++; if (notesFor.some((n) => (distOf[q.id].get("n:" + n) ?? 99) <= 2)) w2++; });
  }
  within2[run] = { w2, wall };
  for (const [way, tag] of WAYS) {
    const A = read("./out/answers3-" + tag + "-" + run + ".json");
    const cls = { 1: 0, 2: 0, 3: 0, 4: 0 };
    let missed = 0, got = 0;
    for (const q of Q) {
      const a = A.find((x) => x.q === q.id);
      const ans = String(a?.answer ?? "").replace(/[*_]/g, "");
      const shown = (a?.calls ?? []).map(parseCall).filter(Boolean).map((c) => JSON.stringify(replay(c.name, c.args) ?? "")).join("\n");
      q.facts.forEach((f, k) => {
        if (f.t !== "w") return;
        const wi = q.facts.slice(0, k + 1).filter((x) => x.t === "w").length - 1;
        if (new RegExp(f.got, "i").test(ans)) { got++; return; }
        missed++;
        const notesFor = FN[q.id].w[wi];
        const isShown = notesFor.some((n) => { const t = textOf(n); const byText = t && shown.includes(JSON.stringify(t.slice(0, 50)).slice(1, -1)); return STRICT ? byText : byText || shown.includes('"' + n + '"') || shown.includes(" " + n + " "); });
        const near = notesFor.some((n) => (distOf[q.id].get("n:" + n) ?? 99) <= 3);
        const c = isShown ? 1 : near ? 2 : BR.has(q.id + "|" + f.fact) ? 4 : 3;
        cls[c]++;
        if (c === 1) examples.push({ run, way, q: q.id, fact: f.fact, notes: notesFor, answer: ans });
      });
    }
    res[run + " " + way] = { run, way, missed, got, cls };
    M.push("| " + run + " | " + way + " | " + missed + " | " + cls[1] + " | " + cls[2] + " | " + cls[3] + " | " + cls[4] + " | " + got + " |");
  }
}
const arm = (a) => RUNS.filter((r) => r.startsWith(a));
M.push("", "Means per arm (two graphs each):", "", "| arm | way | 1 shown, not used | 2 in reach, not shown | 3 not connected | 4 systems only | wider got | share of the 74 wider facts with a holding note within two connections of the direct nodes |", "|---|---|--:|--:|--:|--:|--:|--:|");
for (const a of ["A", "B", "C"]) for (const [way] of WAYS) { const xs = arm(a).map((r) => res[r + " " + way]); const mn = (f) => (xs.reduce((s, x) => s + f(x), 0) / xs.length).toFixed(1); const sh = (arm(a).reduce((s, r) => s + within2[r].w2, 0) / arm(a).reduce((s, r) => s + within2[r].wall, 0)).toFixed(2); M.push("| " + a + " | " + way + " | " + mn((x) => x.cls[1]) + " | " + mn((x) => x.cls[2]) + " | " + mn((x) => x.cls[3]) + " | " + mn((x) => x.cls[4]) + " | " + mn((x) => x.got) + " | " + sh + " |"); }
writeFileSync(new URL("./runs/REACH4" + SUFFIX + ".json", import.meta.url), JSON.stringify({ res, within2, examples }, null, 1));
writeFileSync(new URL("./runs/REACH4" + SUFFIX + ".md", import.meta.url), M.join("\n") + "\n");
console.log(M.join("\n"));
