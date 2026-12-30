#!/usr/bin/env node
// Discovery-7 part 3: the cost of removing the worker's limits, per note, for fix-1/2 and nocap-1/2: output tokens,
// turns and seconds (median, max); worker replies cut ("length") or blank; notes with no worker call; idle aborts.
//   node stats7.mjs   -> runs/STATS7.md
import { existsSync, readFileSync, writeFileSync } from "node:fs";
const HERE = new URL("./", import.meta.url);
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : null; };
const L = ["| run | output tokens per note: median / max | turns: median / max | seconds: median / max | worker replies cut (length) / blank | notes with no worker call | idle aborts |", "|---|---|---|---|---|---|---|"];
for (const n of ["fix-1", "fix-2", "nocap-1", "nocap-2"]) {
  if (!existsSync(new URL(`runs/${n}/results.json`, HERE))) continue;
  const R = JSON.parse(readFileSync(new URL(`runs/${n}/results.json`, HERE), "utf8")).records;
  const ev = readFileSync(new URL(`runs/${n}/events.jsonl`, HERE), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)).filter((e) => e.who === "worker" && "finish" in e);
  const out = R.map((r) => r.worker.tokens?.out ?? 0);
  const t = R.map((r) => r.worker.turns);
  const s = R.map((r) => Math.round((r.worker.ms ?? 0) / 1000));
  L.push(`| ${n} | ${med(out)} / ${Math.max(...out)} | ${med(t)} / ${Math.max(...t)} | ${med(s)} / ${Math.max(...s)} | ${ev.filter((e) => e.finish === "length").length} / ${ev.filter((e) => e.blank).length} | ${R.filter((r) => !r.worker.calls.length).map((r) => r.note).join(", ") || "none"} | ${R.filter((r) => /no bytes/.test(String(r.worker.stopped ?? ""))).length} |`);
}
writeFileSync(new URL("runs/STATS7.md", HERE), `${L.join("\n")}\n`);
console.log(L.join("\n"));
