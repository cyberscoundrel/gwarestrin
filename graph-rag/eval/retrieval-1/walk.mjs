#!/usr/bin/env node
// retrieval-1: the walk, no model. For each question (out/questions.json) and run: its Direct items resolved in the
// run's graph are the start; walk 1, 2 and 3 connections out over current connections; the share of the Wider context
// items reached at each distance (an item not in the graph counts as not reached) and how many nodes were reached.
// Twice: without, and with, membership and subclass edges.   node walk.mjs RUN...   -> runs/WALK.md, .json
import { writeFileSync } from "node:fs";
import { adjacency, load, resolve, walk } from "./conn.mjs";
const Q = JSON.parse((await import("node:fs")).readFileSync(new URL("./out/questions.json", import.meta.url), "utf8")).questions;
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const runs = process.argv.slice(2);
const res = {};
const M = ["# The walk", "", "| run | edges | share of Wider reached at 1 / 2 / 3 (mean over questions) | nodes reached at 1 / 2 / 3: median | max at 3 | the same with membership and subclass edges: share at 1 / 2 / 3; nodes at 3 median / max |", "|---|--:|---|---|--:|---|"];
for (const run of runs) {
  const L = load(new URL(`./runs/${run}/graph.json`, import.meta.url));
  const out = {};
  for (const [label, edges] of [["plain", L.edges], ["with membership", [...L.edges, ...L.member]]]) {
    const adj = adjacency(edges);
    const per = Q.map((q) => {
      const start = [...new Set([...q.direct.notes, ...q.direct.instances].flatMap((x) => resolve(L, x)))];
      const wider = [...q.wider.notes, ...q.wider.instances];
      const dist = walk(adj, start, 3);
      const reachedAt = (d) => wider.filter((w) => resolve(L, w).some((id) => (dist.get(id) ?? 99) <= d)).length;
      const nodesAt = (d) => [...dist.values()].filter((x) => x <= d).length;
      return { q: q.id, start: start.length, wider: wider.length, reached: [1, 2, 3].map(reachedAt), nodes: [1, 2, 3].map(nodesAt) };
    });
    const share = (d) => (per.reduce((s, p) => s + (p.wider ? p.reached[d - 1] / p.wider : 1), 0) / per.length).toFixed(2);
    out[label] = { edges: edges.length, share: [1, 2, 3].map(share), nodes_median: [0, 1, 2].map((k) => med(per.map((p) => p.nodes[k]))), nodes_max3: Math.max(...per.map((p) => p.nodes[2])), per };
  }
  res[run] = out;
  M.push(`| ${run} | ${out.plain.edges} | ${out.plain.share.join(" / ")} | ${out.plain.nodes_median.join(" / ")} | ${out.plain.nodes_max3} | ${out["with membership"].share.join(" / ")}; ${out["with membership"].nodes_median[2]} / ${out["with membership"].nodes_max3} |`);
}
writeFileSync(new URL("./runs/WALK.json", import.meta.url), JSON.stringify(res, null, 1));
writeFileSync(new URL("./runs/WALK.md", import.meta.url), `${M.join("\n")}\n`);
console.log(M.join("\n"));
