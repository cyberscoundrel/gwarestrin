// Round two: a few counts the report quotes that the scorers do not print. Reads run files only.
//   node graph-rag/eval/lazy/r2-facts.mjs
import { readFileSync } from "node:fs";
const HERE = new URL("./", import.meta.url);
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const PRICE = { in: 0.0399, out: 0.0784 };
const usd = (i, o) => ((i * PRICE.in + o * PRICE.out) / 1e6).toFixed(4);

// probe 2: how many counted links rest on the hand ruling that "Brightline" given kind Vendor is the customer
for (const run of ["all68-1", "all68-2", "first22-1", "first22-2"]) {
  const d = read(`runs/p2r2-${run}/decisions.json`);
  const g = read(`runs/p2r2-${run}/graph.json`);
  const u = read(`runs/p2r2-${run}/usage.json`);
  const b = g.entities.filter((e) => e.name.toLowerCase() === "brightline" && e.kind === "Vendor");
  const first22 = new Set(["ux-al04"]);
  const notes = b.flatMap((e) => e.notes).filter((n) => ["ux-ai04", "ux-al04", "ux-am02"].includes(n));
  const calls = read(`runs/p2r2-${run}/usage.json`).stats;
  const ms = readFileSync(new URL(`runs/p2r2-${run}/calls.jsonl`, HERE), "utf8").trim().split("\n").map((l) => JSON.parse(l)).map((e) => e.ms ?? 0).sort((x, y) => x - y);
  console.log(`p2r2 ${run}: Brightline as Vendor ${b.length ? "yes" : "no"}; expected links resting on that ruling: ${notes.length} (${notes.join(", ")}), of them in the first 22: ${notes.filter((n) => first22.has(n)).length}; calls ${calls.calls}, asked again ${calls.retries}, not JSON ${calls.unparseable}, outside lists ${calls.outside_choices}, unanswered ${calls.unanswered}; minutes ${(u.wall_ms / 60000).toFixed(1)}; median call ${(ms[ms.length >> 1] / 1000).toFixed(1)} s, slowest ${(ms.at(-1) / 1000).toFixed(0)} s, over a minute ${ms.filter((x) => x > 60000).length}; tokens ${calls.input} / ${calls.output}, $${usd(calls.input, calls.output)}; merged by code ${d.reduce((s, x) => s + x.merged_by_code.length, 0)}; writer named in a link: ${g.entities.filter((e) => /^(alice|bob|admin)$/i.test(e.name)).length}`);
}
// totals
let tin = 0, tout = 0, calls = 0;
const add = (i, o, c) => ((tin += i), (tout += o), (calls += c));
const part = {};
const note = (k, i, o, c) => ((part[k] ??= [0, 0, 0]), (part[k][0] += i), (part[k][1] += o), (part[k][2] += c), add(i, o, c));
for (const run of ["all68-1", "all68-2", "first22-1", "first22-2"]) { const s = read(`runs/p2r2-${run}/usage.json`).stats; note("probe 2", s.input, s.output, s.calls); }
for (const run of ["heldout-1", "heldout-2", "round1-1", "round1-2"]) { const s = read(`runs/p3r2-${run}/results.json`).stats; note("probe 3", s.input, s.output, s.calls); }
for (const run of ["B-1", "B-2", "C-1", "C-2"]) {
  const R = read(`runs/p1r2-${run}/results.json`);
  for (const t of [...R.lookups, ...R.changes]) note("probe 1 callers", t.tokens.in, t.tokens.out, t.model_calls);
  if (R.pick_stats) note("probe 1 picks", R.pick_stats.input, R.pick_stats.output, R.pick_stats.calls);
}
for (const [k, [i, o, c]] of Object.entries(part)) console.log(`${k}: ${c} calls, ${i} / ${o} tokens, $${usd(i, o)}`);
console.log(`round two: ${calls} calls, ${tin} / ${tout} tokens, $${usd(tin, tout)} at list price`);
