#!/usr/bin/env node
// The Jev odd-one-out marks: every pair within each class of three or more instances, scored with the frozen same-kind
// question of the last check (the variant with relationships); the cut is frozen in frozen.json. Run with the user's
// model env file passed by path to node (--env-file). Writes out/odd-pairs.jsonl and out/odd.json.
import { appendFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { askJev } from "../signals-r4/jev.mjs";
import { GRAPHS, load } from "./build.mjs";

const Q = JSON.parse(readFileSync(new URL("../tree-signals/s7-question.json", import.meta.url), "utf8")).question;
const OUT = new URL("./out/odd-pairs.jsonl", import.meta.url);
const done = new Map(existsSync(OUT) ? readFileSync(OUT, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)).map((r) => [r.key, r]) : []);
const jobs = [];
const L = {};
for (const g of GRAPHS) {
  L[g.name] = load(g);
  const { members, rels } = L[g.name];
  const related = (i) => rels(i).map((r) => (r.side === "a" ? `this ${r.how} ${r.otherName}` : `${r.otherName} ${r.how} this`));
  for (const [c, m] of Object.entries(members)) {
    if (m.length < 3) continue;
    for (let x = 0; x < m.length; x++) for (let y = x + 1; y < m.length; y++) jobs.push({ key: `${g.name}|${c}|${m[x].id}|${m[y].id}`, graph: g.name, cls: c, a: m[x], b: m[y], state: { a: { names: m[x].names, related: related(m[x]) }, b: { names: m[y].names, related: related(m[y]) } } });
  }
}
const todo = jobs.filter((j) => !done.has(j.key));
console.log(`pairs ${jobs.length}; to ask ${todo.length}`);
let cost = 0;
let next = 0;
await Promise.all(Array.from({ length: 16 }, async () => {
  while (next < todo.length) {
    const j = todo[next++];
    const r = await askJev({ state: j.state, instructions: Q });
    cost += r.cost ?? 0;
    const rec = { key: j.key, graph: j.graph, cls: j.cls, a: j.a.id, b: j.b.id, p: r.p };
    appendFileSync(OUT, `${JSON.stringify(rec)}\n`);
    done.set(j.key, rec);
  }
}));
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; };
const out = {};
for (const g of GRAPHS) {
  out[g.name] = {};
  for (const [c, m] of Object.entries(L[g.name].members)) {
    if (m.length < 3) continue;
    const mean = Object.fromEntries(m.map((i) => { const ps = jobs.filter((j) => j.graph === g.name && j.cls === c && (j.a.id === i.id || j.b.id === i.id)).map((j) => done.get(j.key).p); return [i.id, +(ps.reduce((a, b) => a + b, 0) / ps.length).toFixed(3)]; }));
    const med = median(Object.values(mean));
    out[g.name][c] = { median: +med.toFixed(3), means: mean, marked: Object.entries(mean).filter(([, v]) => v < 0.3 && v <= med - 0.2).map(([id]) => id) };
  }
}
writeFileSync(new URL("./out/odd.json", import.meta.url), `${JSON.stringify(out, null, 1)}\n`);
console.log(`asked ${todo.length}; reported cost ${cost.toFixed(4)} dollars; marked ${Object.values(out).reduce((a, g) => a + Object.values(g).reduce((x, c) => x + c.marked.length, 0), 0)}`);
