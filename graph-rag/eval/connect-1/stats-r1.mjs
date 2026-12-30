#!/usr/bin/env node
// Discovery-8: per note, for nocap-1/2 (../discovery-7/runs) and combo-1/2: output tokens,
// turns and seconds (median, max); worker replies cut ("length") or blank; notes with no worker call; idle aborts.
//   node stats7.mjs   -> runs/STATS-R1.md
import { existsSync, readFileSync, writeFileSync } from "node:fs";
const HERE = new URL("./", import.meta.url);
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : null; };
const L = ["| run | output tokens per note: median / max | turns: median / max | seconds: median / max | worker replies cut (length) / blank | notes with no worker call | idle aborts |", "|---|---|---|---|---|---|---|"];
for (const n of ["nocap-1", "nocap-2", "combo-1", "combo-2", "A-1", "A-2", "B-1", "B-2", "C-1", "C-2"]) {
  const d = n.startsWith("nocap") ? "../discovery-7/runs" : n.startsWith("combo") ? "../discovery-8/runs" : "runs";
  if (!existsSync(new URL(`${d}/${n}/results.json`, HERE))) continue;
  const R = JSON.parse(readFileSync(new URL(`${d}/${n}/results.json`, HERE), "utf8")).records;
  const ev = readFileSync(new URL(`${d}/${n}/events.jsonl`, HERE), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)).filter((e) => e.who === "worker" && "finish" in e);
  const out = R.map((r) => r.worker.tokens?.out ?? 0);
  const t = R.map((r) => r.worker.turns);
  const s = R.map((r) => Math.round((r.worker.ms ?? 0) / 1000));
  L.push(`| ${n} | ${med(out)} / ${Math.max(...out)} | ${med(t)} / ${Math.max(...t)} | ${med(s)} / ${Math.max(...s)} | ${ev.filter((e) => e.finish === "length").length} / ${ev.filter((e) => e.blank).length} | ${R.filter((r) => !r.worker.calls.length).map((r) => r.note).join(", ") || "none"} | ${R.filter((r) => /no bytes/.test(String(r.worker.stopped ?? ""))).length} |`);
}
writeFileSync(new URL("runs/STATS7.md", HERE), `${L.join("\n")}\n`);
console.log(L.join("\n"));
