#!/usr/bin/env node
// retrieval-1 part 3: scoring the two new ways (default neighbourhood; with sources) beside part 2's walking and
// optional neighbourhood, with part 2's fact patterns unchanged. No model.   node rscore3.mjs   -> runs/RSCORE3.md, .json
// Adds: wider facts got among the bridgeable ones (out/bridges.json); the 15 facts no arm got in part 2, now got by
// which way; source reads; what a search returned (nodes, characters).
import { existsSync, readFileSync, writeFileSync } from "node:fs";
const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const Q = read("./out/questions2.json").questions;
const BR = new Set(read("./out/bridges.json").facts.filter((x) => x.bridge).map((x) => x.q + "|" + x.fact));
const NBR = BR.size;
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : "-"; };
const RUNS = ["A-1", "A-2", "B-1", "B-2", "C-1", "C-2"];
const WAYS = [["walk", "answers2-walk"], ["neighbourhood on call", "answers2-hood"], ["default neighbourhood", "answers3-dhood"], ["default neighbourhood + sources", "answers3-dhood-src"]];
const res = {};
const gotSet = {};
for (const [way, prefix] of WAYS) for (const run of RUNS) {
  const f = "./out/" + prefix + "-" + run + ".json";
  if (!existsSync(new URL(f, import.meta.url))) continue;
  const A = read(f);
  let got = 0, gd = 0, gw = 0, gb = 0, stale = 0, missed = 0;
  const per = [];
  for (const q of Q) {
    const a = String(A.find((x) => x.q === q.id)?.answer ?? "").replace(/[*_]/g, "");
    for (const fa of q.facts) {
      const g = new RegExp(fa.got, "i").test(a);
      const s = !g && fa.stale ? new RegExp(fa.stale, "i").test(a) : false;
      const key = q.id + "|" + fa.fact;
      if (g) { got++; if (fa.t === "d") gd++; else { gw++; if (BR.has(key)) gb++; } (gotSet[key] ??= new Set()).add(way); } else if (s) stale++; else missed++;
      per.push({ q: q.id, t: fa.t, fact: fa.fact, verdict: g ? "got" : s ? "stale" : "missed" });
    }
  }
  const searches = A.flatMap((x) => x.searches ?? x.hood ?? []);
  res[way + " " + run] = { way, run, got, gd, gw, gb, stale, missed, per, cost: A.reduce((s, x) => s + x.cost, 0), reads: [med(A.map((x) => x.reads)), Math.max(...A.map((x) => x.reads))], src: A[0]?.source_reads === undefined ? null : [med(A.map((x) => x.source_reads)), Math.max(...A.map((x) => x.source_reads)), A.reduce((s, x) => s + x.source_reads, 0)], input: [med(A.map((x) => x.input)), Math.max(...A.map((x) => x.input))], output: [med(A.map((x) => x.output)), Math.max(...A.map((x) => x.output))], secs: [med(A.map((x) => Math.round(x.ms / 1000))), Math.max(...A.map((x) => Math.round(x.ms / 1000)))], search: searches.length ? [med(searches.map((h) => h.nodes)), Math.max(...searches.map((h) => h.nodes)), med(searches.map((h) => h.chars)), Math.max(...searches.map((h) => h.chars)), searches.length] : null, empty: A.filter((x) => !x.answer.trim()).length };
}
const P2NEVER = Q.flatMap((q) => q.facts.filter((f) => f.t === "w").map((f) => q.id + "|" + f.fact)).filter((k) => !["walk", "neighbourhood on call"].some((w) => gotSet[k]?.has(w)));
const M = ["# Part 3: default neighbourhood, and with the shop's systems", "", "Bridgeable wider facts (out/bridges.json): " + NBR + " of 74.", "", "| graph | way | facts got / 127 | direct / 53 | wider / 74 | bridgeable wider got / " + NBR + " | stale | read calls med / max | source reads med / max (all) | input tokens med / max | output tokens med / max | seconds med / max | a search returned: nodes med / max; characters med / max (searches) | empty answers |", "|---|---|--:|--:|--:|--:|--:|---|---|---|---|---|---|--:|"];
for (const [way] of WAYS) for (const run of RUNS) { const x = res[way + " " + run]; if (!x) continue; M.push("| " + run + " | " + way + " | " + x.got + " | " + x.gd + " | " + x.gw + " | " + x.gb + " | " + x.stale + " | " + x.reads.join(" / ") + " | " + (x.src ? x.src[0] + " / " + x.src[1] + " (" + x.src[2] + ")" : "-") + " | " + x.input.join(" / ") + " | " + x.output.join(" / ") + " | " + x.secs.join(" / ") + " | " + (x.search ? x.search[0] + " / " + x.search[1] + "; " + x.search[2] + " / " + x.search[3] + " (" + x.search[4] + ")" : "-") + " | " + x.empty + " |"); }
const mean = (way, k) => { const xs = RUNS.map((r) => res[way + " " + r]?.[k]).filter((v) => v !== undefined); return (xs.reduce((s, v) => s + v, 0) / xs.length).toFixed(1); };
M.push("", "Means over the six graphs: " + WAYS.map(([w]) => w + ": got " + mean(w, "got") + ", wider " + mean(w, "gw") + ", bridgeable wider " + mean(w, "gb")).join("; "));
M.push("", "## The facts no way got in part 2 (" + P2NEVER.length + "), got in part 3 by", "", ...P2NEVER.map((k) => "- " + k.replace("|", ": ") + " [" + (BR.has(k) ? "bridgeable" : "no bridge") + "]: " + (["default neighbourhood", "default neighbourhood + sources"].filter((w) => gotSet[k]?.has(w)).join(", ") || "nobody")));
const NEVER3 = Q.flatMap((q) => q.facts.map((f) => q.id + "|" + f.fact)).filter((k) => !gotSet[k]);
M.push("", "## Facts no way got in any part (" + NEVER3.length + ")", "", ...NEVER3.map((k) => "- " + k.replace("|", ": ") + (BR.has(k) ? " [bridgeable]" : "")));
M.push("", "Answering cost (USD), part 3: " + Object.values(res).filter((x) => x.way.startsWith("default")).reduce((s, x) => s + x.cost, 0).toFixed(3));
writeFileSync(new URL("./runs/RSCORE3.json", import.meta.url), JSON.stringify(res, null, 1));
writeFileSync(new URL("./runs/RSCORE3.md", import.meta.url), M.join("\n") + "\n");
console.log(M.join("\n").slice(0, 6000));
