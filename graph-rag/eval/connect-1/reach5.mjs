#!/usr/bin/env node
// connect-1: retrieval-1's part 4 analysis (reach4.mjs), unchanged in its classes, over the graphs before the pass
// (A-1, B-1, with their part 3 answers copied from retrieval-1 into out/) and after it (A-1-note, A-1-one, B-1-note,
// B-1-one). Adds: the share of the 74 wider facts within three connections; the size of the neighbourhood within two
// connections of each note (nodes, characters); for the 8 facts nobody reached, the shortest path from the direct notes
// to a holding note in each graph.   node reach5.mjs   -> runs/REACH5.md, .json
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
const RUNS = ["A-1", "A-1-note", "A-1-one", "B-1", "B-1-note", "B-1-one"].filter((r) => { try { readFileSync(new URL("./out/answers3-dhood-" + r + ".json", import.meta.url)); return true; } catch { return false; } });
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
  let w2 = 0, w3 = 0, wall = 0;
  const distOf = {};
  for (const q of Q) {
    const direct = [...new Set(FN[q.id].d.flat())].filter((n) => textOf(n) !== null).map((n) => "n:" + n);
    distOf[q.id] = walk(adj, direct, 3);
    FN[q.id].w.forEach((notesFor) => { wall++; if (notesFor.some((n) => (distOf[q.id].get("n:" + n) ?? 99) <= 2)) w2++; if (notesFor.some((n) => (distOf[q.id].get("n:" + n) ?? 99) <= 3)) w3++; });
  }
  within2[run] = { w2, w3, wall };
  // neighbourhood size within two connections of each note
  const sizes = L.notes.map((sct) => { const d = walk(adj, ["n:" + sct.note], 2); const ids = [...d.keys()]; const set = new Set(ids); const body = { nodes: ids.map((id) => (id.startsWith("n:") ? { note: id.slice(2), text: textOf(id.slice(2)) } : id.startsWith("i:") ? { id: id.slice(2), names: L.byId.get(id.slice(2))?.names } : { class: id.slice(2) })), connections: L.edges.filter((e) => set.has(e.a) && set.has(e.b)).map((e) => e.a + " " + e.how + " " + e.b) }; return { nodes: ids.length, chars: JSON.stringify(body).length }; });
  const md = (a) => { const x = [...a].sort((p, q) => p - q); return x[Math.floor(x.length / 2)]; };
  within2[run].hood = { nodes: [md(sizes.map((x) => x.nodes)), Math.max(...sizes.map((x) => x.nodes))], chars: [md(sizes.map((x) => x.chars)), Math.max(...sizes.map((x) => x.chars))] };
  within2[run].edges = L.edges.length;
  // the 8 facts nobody reached in retrieval-1: shortest path from the direct notes
  const NEVER = [["o04", "buy the 4140 bar before the December 1 price increase"], ["o06", "three saw blades ordered for the Hyd-Mech"], ["o07", "inspection has been backed up"], ["o12", "Lucas on Saturday overtime to clear the Exatron backlog"], ["o12", "Exatron's floaters are due December 19"], ["o14", "Tomas strained his back lifting a bundle"], ["o14", "Diep's lifting limit was lifted"], ["o16", "two second-shift operator openings posted"]];
  within2[run].never = NEVER.map(([qid, fact]) => { const q = Q.find((x) => x.id === qid); const wi = q.facts.filter((f) => f.t === "w").findIndex((f) => f.fact === fact); const targets = new Set(FN[qid].w[wi].map((n) => "n:" + n)); const start = [...new Set(FN[qid].d.flat())].filter((n) => textOf(n) !== null).map((n) => "n:" + n); const prev = new Map(start.map((x) => [x, null])); let front = [...start]; let hit = start.find((x) => targets.has(x)) ?? null; for (let d = 0; d < 6 && !hit && front.length; d++) { const nx = []; for (const x of front) for (const e of L.edges) { const y = e.a === x ? e.b : e.b === x ? e.a : null; if (y && !prev.has(y)) { prev.set(y, { from: x, how: e.how, kind: e.kind }); nx.push(y); if (targets.has(y)) hit = hit ?? y; } } front = nx; } const path = []; for (let x = hit; x && prev.get(x); x = prev.get(x).from) path.unshift(prev.get(x).from + " —" + prev.get(x).how + " [" + prev.get(x).kind + "]— " + x); return { q: qid, fact, steps: hit ? path.length : null, path }; });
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
M.push("", "| graph | wider facts with a holding note within 2 / 3 connections of the direct notes (of 74) | connections | neighbourhood within two connections of a note: nodes median / max; characters median / max |", "|---|---|--:|---|", ...RUNS.map((r) => "| " + r + " | " + within2[r].w2 + " / " + within2[r].w3 + " | " + within2[r].edges + " | " + within2[r].hood.nodes.join(" / ") + "; " + within2[r].hood.chars.join(" / ") + " |"), "", "## The 8 facts nobody reached in retrieval-1: shortest path from the direct notes", "", ...RUNS.flatMap((r) => within2[r].never.map((n) => "- " + r + " " + n.q + " " + n.fact + ": " + (n.steps === null ? "not within six connections" : n.steps + " connections: " + n.path.join(" | ")))));
if (false) M.push("", "(retrieval-1 part 4 arm means are left out here)", "", "| arm | way | 1 shown, not used | 2 in reach, not shown | 3 not connected | 4 systems only | wider got | share of the 74 wider facts with a holding note within two connections of the direct nodes |", "|---|---|--:|--:|--:|--:|--:|--:|");
for (const a of []) for (const [way] of WAYS) { const xs = arm(a).map((r) => res[r + " " + way]); const mn = (f) => (xs.reduce((s, x) => s + f(x), 0) / xs.length).toFixed(1); const sh = (arm(a).reduce((s, r) => s + within2[r].w2, 0) / arm(a).reduce((s, r) => s + within2[r].wall, 0)).toFixed(2); M.push("| " + a + " | " + way + " | " + mn((x) => x.cls[1]) + " | " + mn((x) => x.cls[2]) + " | " + mn((x) => x.cls[3]) + " | " + mn((x) => x.cls[4]) + " | " + mn((x) => x.got) + " | " + sh + " |"); }
writeFileSync(new URL("./runs/REACH5" + SUFFIX + ".json", import.meta.url), JSON.stringify({ res, within2, examples }, null, 1));
writeFileSync(new URL("./runs/REACH5" + SUFFIX + ".md", import.meta.url), M.join("\n") + "\n");
console.log(M.join("\n"));
