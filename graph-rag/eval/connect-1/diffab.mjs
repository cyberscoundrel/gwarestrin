#!/usr/bin/env node
// retrieval-1: every connection in run X with no counterpart in run Y (the same two ends, by note id, class name or the
// instance's first name, either order), for the hand sort real / weak / meaningless; a sample of 150 drawn with a fixed
// seed if there are more.   node diffab.mjs B-1 A-1   -> runs/DIFF-B-1-A-1.md
import { writeFileSync } from "node:fs";
import { load } from "./conn.mjs";
const [X, Y] = process.argv.slice(2);
const key = (L, e) => [L.label(e.a), L.label(e.b)].map((s) => s.toLowerCase()).sort().join(" | ");
const LX = load(new URL(`./runs/${X}/graph.json`, import.meta.url));
const LY = load(new URL(`./runs/${Y}/graph.json`, import.meta.url));
const have = new Set(LY.edges.map((e) => key(LY, e)));
let only = LX.edges.filter((e) => !have.has(key(LX, e)));
let rnd = 7;
const next = () => ((rnd = (rnd * 1103515245 + 12345) % 2147483648) / 2147483648);
const total = only.length;
if (only.length > 150) only = only.map((e) => ({ e, r: next() })).sort((a, b) => a.r - b.r).slice(0, 150).map((x) => x.e);
const L = [`# Connections in ${X} with no counterpart in ${Y}`, "", `${total} in all${total > 150 ? "; a seeded sample of 150 below" : ""}.`, "", ...only.map((e, k) => `${k + 1}. [${e.kind}] ${LX.label(e.a)} — ${e.how} — ${LX.label(e.b)}`)];
writeFileSync(new URL(`./runs/DIFF-${X}-${Y}.md`, import.meta.url), `${L.join("\n")}\n`);
console.log(L.slice(0, 5).join("\n"));
