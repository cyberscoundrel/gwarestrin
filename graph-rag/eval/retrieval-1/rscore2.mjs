#!/usr/bin/env node
// retrieval-1 part 2: scoring the open questions (out/questions2.json) for each graph and way of retrieving. No model.
// Each fact: got = its regex matches the answer (with * and _ removed); stale given as current = its stale regex matches
// and got does not; missed otherwise. Direct and wider counted apart. Wrong is read by hand (report), not here.
// Cost: read calls, nodes opened, input and output tokens, seconds (median / max); the neighbourhood call's nodes and
// characters (median / max).   node rscore2.mjs   -> runs/RSCORE2.md, .json
import { existsSync, readFileSync, writeFileSync } from "node:fs";
const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const Q = read("./out/questions2.json").questions;
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : "-"; };
const ND = Q.reduce((s, q) => s + q.facts.filter((f) => f.t === "d").length, 0);
const NW = Q.reduce((s, q) => s + q.facts.filter((f) => f.t === "w").length, 0);
const M = ["# Part 2: open questions", "", `| graph | way | facts got / ${ND + NW} | direct got / ${ND} | wider got / ${NW} | stale given as current | missed | read calls med / max | nodes opened med / max | input tokens med / max | output tokens med / max | seconds med / max | neighbourhood: nodes med / max; characters med / max |`, "|---|---|--:|--:|--:|--:|--:|---|---|---|---|---|---|"];
const res = {};
const perQ = {};
for (const way of ["walk", "hood"]) for (const run of ["A-1", "A-2", "B-1", "B-2", "C-1", "C-2"]) {
  const f = `./out/answers2-${way}-${run}.json`;
  if (!existsSync(new URL(f, import.meta.url))) continue;
  const A = read(f);
  let got = 0, gd = 0, gw = 0, stale = 0, missed = 0;
  const per = [];
  for (const q of Q) {
    const a = String(A.find((x) => x.q === q.id)?.answer ?? "").replace(/[*_]/g, "");
    let qg = 0;
    for (const fa of q.facts) {
      const g = new RegExp(fa.got, "i").test(a);
      const s = !g && fa.stale ? new RegExp(fa.stale, "i").test(a) : false;
      if (g) { got++; qg++; if (fa.t === "d") gd++; else gw++; } else if (s) stale++; else missed++;
      per.push({ q: q.id, t: fa.t, fact: fa.fact, verdict: g ? "got" : s ? "stale" : "missed" });
    }
    (perQ[q.id] ??= {})[way + " " + run] = qg + "/" + q.facts.length;
  }
  const hood = A.flatMap((x) => x.hood ?? []);
  const mm = (k) => med(A.map((x) => x[k])) + " / " + Math.max(...A.map((x) => x[k]));
  const hoodCell = hood.length ? med(hood.map((h) => h.nodes)) + " / " + Math.max(...hood.map((h) => h.nodes)) + "; " + med(hood.map((h) => h.chars)) + " / " + Math.max(...hood.map((h) => h.chars)) + " (" + hood.length + " calls)" : "-";
  M.push(`| ${run} | ${way} | ${got} | ${gd} | ${gw} | ${stale} | ${missed} | ${mm("reads")} | ${mm("opened")} | ${mm("input")} | ${mm("output")} | ${med(A.map((x) => Math.round(x.ms / 1000)))} / ${Math.max(...A.map((x) => Math.round(x.ms / 1000)))} | ${hoodCell} |`);
  res[way + " " + run] = { got, gd, gw, stale, missed, per, cost: A.reduce((s, x) => s + x.cost, 0) };
}
M.push("", "## Facts got per question", "", "| question | " + Object.keys(res).join(" | ") + " |", "|---|" + Object.keys(res).map(() => "--:").join("|") + "|", ...Q.map((q) => "| " + q.id + " " + q.q.slice(0, 50) + " | " + Object.keys(res).map((k) => perQ[q.id]?.[k] ?? "-").join(" | ") + " |"));
M.push("", "Answering cost (USD): " + Object.entries(res).map(([k, x]) => k + " " + x.cost.toFixed(3)).join("; "));
writeFileSync(new URL("./runs/RSCORE2.json", import.meta.url), JSON.stringify(res, null, 1));
writeFileSync(new URL("./runs/RSCORE2.md", import.meta.url), M.join("\n") + "\n");
console.log(M.slice(0, 16).join("\n"));
