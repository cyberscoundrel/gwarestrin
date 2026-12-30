#!/usr/bin/env node
// S7, the only paid part: Jev asked whether two instances of one class are the same kind of thing. The question, the
// state and the sample are frozen in s7-question.json. Run with the user's model env file passed by path to node
// (--env-file). Writes out/s7-pairs.jsonl and out/s7.json. With --plan it only prints the sample's size.
import { appendFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { askJev } from "../signals-r4/jev.mjs";
import { RUNS, labelOf, loadRun } from "./common.mjs";

const Q = JSON.parse(readFileSync(new URL("./s7-question.json", import.meta.url), "utf8"));
const PAIRS = new URL("./out/s7-pairs.jsonl", import.meta.url);
const MAX = 2000;
let seed = 0x57a7e;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const shuffle = (xs) => { const a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const pool = [];
for (const run of RUNS) {
  const { G } = loadRun(run);
  const live = G.instances.filter((i) => !i.merged_into);
  const nameOf = (id) => G.instances.find((x) => x.id === id)?.names[0] ?? id;
  for (const c of G.classes) {
    const m = live.filter((i) => i.classes[0] === c.name).map((i) => ({ i, l: labelOf(i) })).filter((x) => x.l.kind === "row");
    if (m.length < 2) continue;
    const items = m.map(({ i, l }) => ({ id: i.id, names: i.names, hand: l.hand, related: G.relations.filter((r) => r.a === i.id || r.b === i.id).map((r) => (r.a === i.id ? `this ${r.how} ${nameOf(r.b)}` : `${nameOf(r.a)} ${r.how} this`)) }));
    pool.push({ run: run.name, kind: run.kind, cls: c.name, items });
  }
}
const allPairs = (items) => items.flatMap((a, x) => items.slice(x + 1).map((b) => [a, b]));
const isGrouping = (g) => g.run === "roots-one-1" && ["agent", "resource", "commitment"].includes(g.cls);
const chosen = [];
const keyOf = (p) => `${p.run}|${p.cls}|${p.a.id}|${p.b.id}`;
for (const g of pool.filter(isGrouping)) for (const [a, b] of allPairs(g.items)) chosen.push({ set: "grouping", run: g.run, cls: g.cls, a, b, same: a.hand === b.hand });
const others = pool.filter((g) => !isGrouping(g)).flatMap((g) => allPairs(g.items).map(([a, b]) => ({ set: "sample", run: g.run, cls: g.cls, a, b, same: a.hand === b.hand })));
const sameP = shuffle(others.filter((p) => p.same));
const diffP = shuffle(others.filter((p) => !p.same));
const half = Math.floor((MAX - chosen.length) / 2);
const nd = Math.min(half, diffP.length);
const ns = Math.min(MAX - chosen.length - nd, sameP.length, nd);
chosen.push(...diffP.slice(0, nd), ...sameP.slice(0, ns));
console.log(`pairs: grouping ${chosen.filter((p) => p.set === "grouping").length}; sample ${nd} different kind, ${ns} same kind (of ${diffP.length} and ${sameP.length} available)`);
if (process.argv.includes("--plan")) process.exit(0);

const done = new Map(existsSync(PAIRS) ? readFileSync(PAIRS, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)).map((r) => [r.key, r]) : []);
const todo = chosen.filter((p) => !done.has(keyOf(p)));
let cost = 0;
let next = 0;
await Promise.all(Array.from({ length: 16 }, async () => {
  while (next < todo.length) {
    const p = todo[next++];
    const ask = (state) => askJev({ state, instructions: Q.question });
    const [n, r] = await Promise.all([ask({ a: { names: p.a.names }, b: { names: p.b.names } }), ask({ a: { names: p.a.names, related: p.a.related }, b: { names: p.b.names, related: p.b.related } })]);
    cost += (n.cost ?? 0) + (r.cost ?? 0);
    const rec = { key: keyOf(p), set: p.set, run: p.run, cls: p.cls, a: p.a.names[0], b: p.b.names[0], a_hand: p.a.hand, b_hand: p.b.hand, same: p.same, p_names: n.p, p_profiles: r.p, a_id: p.a.id, b_id: p.b.id };
    appendFileSync(PAIRS, `${JSON.stringify(rec)}\n`);
    done.set(rec.key, rec);
  }
}));
console.log(`asked ${todo.length} pairs this time; reported cost ${cost.toFixed(4)} dollars`);

// evaluation: the area under the curve (the chance a same-kind pair scores above a different-kind one), per class and
// overall, and the grouping on roots-one-1
const recs = chosen.map((p) => done.get(keyOf(p)));
const auc = (xs, f) => { const pos = xs.filter((x) => x.same).map(f); const neg = xs.filter((x) => !x.same).map(f); if (!pos.length || !neg.length) return null; let w = 0; for (const a of pos) for (const b of neg) w += a > b ? 1 : a === b ? 0.5 : 0; return +(w / (pos.length * neg.length)).toFixed(3); };
const at = (xs, f, th) => ({ same_at_or_above: xs.filter((x) => x.same && f(x) >= th).length, same: xs.filter((x) => x.same).length, different_below: xs.filter((x) => !x.same && f(x) < th).length, different: xs.filter((x) => !x.same).length });
const byCls = {};
for (const r of recs) (byCls[r.cls] ??= []).push(r);
const res = { overall: { pairs: recs.length, auc_names: auc(recs, (x) => x.p_names), auc_profiles: auc(recs, (x) => x.p_profiles), at_half_names: at(recs, (x) => x.p_names, 0.5), at_half_profiles: at(recs, (x) => x.p_profiles, 0.5) }, by_class: Object.fromEntries(Object.entries(byCls).map(([c, xs]) => [c, { pairs: xs.length, same: xs.filter((x) => x.same).length, auc_names: auc(xs, (x) => x.p_names), auc_profiles: auc(xs, (x) => x.p_profiles), at_half_names: at(xs, (x) => x.p_names, 0.5) }])), grouping: {} };
for (const c of ["agent", "resource", "commitment"]) {
  for (const v of ["p_names", "p_profiles"]) {
    const xs = recs.filter((r) => r.set === "grouping" && r.cls === c);
    const ids = [...new Set(xs.flatMap((r) => [r.a_id, r.b_id]))];
    const hand = new Map(xs.flatMap((r) => [[r.a_id, r.a_hand], [r.b_id, r.b_hand]]));
    const parent = new Map(ids.map((i) => [i, i]));
    const find = (x) => (parent.get(x) === x ? x : (parent.set(x, find(parent.get(x))), parent.get(x)));
    for (const r of xs) if (r[v] >= 0.5) parent.set(find(r.a_id), find(r.b_id));
    const groups = {};
    for (const i of ids) (groups[find(i)] ??= []).push(hand.get(i));
    res.grouping[`${c} (${v === "p_names" ? "names" : "names and relationships"})`] = Object.values(groups).map((hs) => hs.reduce((a, h) => ((a[h] = (a[h] ?? 0) + 1), a), {})).sort((a, b) => Object.values(b).reduce((x, y) => x + y) - Object.values(a).reduce((x, y) => x + y));
  }
}
writeFileSync(new URL("./out/s7.json", import.meta.url), `${JSON.stringify(res, null, 1)}\n`);
console.log(JSON.stringify(res.overall));
console.log(JSON.stringify(res.grouping));
