#!/usr/bin/env node
// retrieval-1: scoring the answers, the updating and the A/B difference. No model.   node rscore.mjs RUN...  -> runs/RSCORE.md
// Answers: for each fact, got = its frozen regex matches the answer; stale given as current = the stale regex matches
// and got does not; missed = neither. (Wrong is read by hand in the report, not here.)
// Updating, per add-on note (out/key-updates.json): found = an update by that note to one of its targets; changed
// correctly = a target's final text matches "current" and not "stale"; changed wrongly = an update by that note to a
// note that is not a target, or any update by a note that should change nothing; previous kept = the target has a
// history; relationship replaced = a replacement made in that note.
import { readFileSync, writeFileSync } from "node:fs";
import { load } from "./conn.mjs";
const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const Q = read("./out/questions.json").questions;
const U = read("./out/key-updates.json").entries;
const runs = process.argv.slice(2);
const M = ["# Answers and updating", "", "| run | facts got / missed / stale given as current (of all) | current facts of changed notes: got / stale | answer turns median | answer cost |", "|---|---|---|--:|--:|"];
const U2 = ["", "| run | add-on changes (11): found / changed correctly / changed wrongly / previous kept / relationship replaced | same-instance group (6): found / correct | no-shared-instance group (5): found / correct | not corrections (4): wrongly changed | other updates by add-on notes to non-targets | updates by the 68 |", "|---|---|---|---|---|---|---|"];
const res = {};
for (const run of runs) {
  const A = read(`./out/answers-${run}.json`);
  let got = 0, missed = 0, stale = 0, all = 0, cg = 0, cs = 0, call = 0;
  const per = [];
  for (const q of Q) {
    const a = A.find((x) => x.q === q.id)?.answer ?? "";
    for (const f of q.facts) {
      all++;
      const g = new RegExp(f.got, "i").test(a);
      const s = f.stale ? new RegExp(f.stale, "i").test(a) && !g : false;
      if (g) got++; else if (s) stale++; else missed++;
      if (f.stale) { call++; if (g) cg++; else if (s) cs++; }
      per.push({ q: q.id, fact: f.fact, verdict: g ? "got" : s ? "stale" : "missed" });
    }
  }
  const med = (x) => { const s = [...x].sort((p, q) => p - q); return s[Math.floor(s.length / 2)]; };
  M.push(`| ${run} | ${got} / ${missed} / ${stale} (of ${all}) | ${cg} / ${cs} (of ${call}) | ${med(A.map((x) => x.turns))} | ${A.reduce((s, x) => s + x.cost, 0).toFixed(3)} |`);
  const G = read(`./runs/${run}/graph.json`);
  const ups = G.note_updates ?? [];
  const reps = G.relation_replacements ?? [];
  const final = new Map(G.sections.map((s) => [s.note, s]));
  const rows = U.map((e) => {
    const mine = ups.filter((u) => u.by_note === e.note);
    if (e.nothing) return { note: e.note, nothing: true, wrong: mine.length, updates: mine.map((u) => u.note) };
    const found = mine.some((u) => e.targets.includes(u.note));
    const correct = e.targets.some((t) => { const s = final.get(t); return s && new RegExp(e.current, "i").test(s.text) && !new RegExp(e.stale, "i").test(s.text) && (s.history ?? []).length; });
    return { note: e.note, found, correct, wrong: mine.filter((u) => !e.targets.includes(u.note)).length, kept: e.targets.some((t) => (final.get(t)?.history ?? []).length), replaced: reps.filter((r) => r.note === e.note).length, updates: mine.map((u) => u.note) };
  });
  const ch = rows.filter((r) => !r.nothing);
  const grp = (k) => U.filter((e) => !e.nothing && e.note >= k[0] && e.note <= k[1]).map((e) => rows.find((r) => r.note === e.note));
  const g1 = grp(["add-01", "add-06"]);
  const g2 = grp(["add-07", "add-11"]);
  const by68 = ups.filter((u) => !u.by_note.startsWith("add-")).length;
  U2.push(`| ${run} | ${ch.filter((r) => r.found).length} / ${ch.filter((r) => r.correct).length} / ${ch.reduce((s, r) => s + r.wrong, 0)} / ${ch.filter((r) => r.kept).length} / ${ch.reduce((s, r) => s + r.replaced, 0)} | ${g1.filter((r) => r.found).length} / ${g1.filter((r) => r.correct).length} | ${g2.filter((r) => r.found).length} / ${g2.filter((r) => r.correct).length} | ${rows.filter((r) => r.nothing).reduce((s, r) => s + r.wrong, 0)} | ${ch.reduce((s, r) => s + r.wrong, 0)} | ${by68} |`);
  res[run] = { per, rows, updates: ups.map((u) => `${u.by_note} → ${u.note}`), replacements: reps };
}
const out = [...M, ...U2, "", "## Every update", ...Object.entries(res).map(([r, x]) => `- ${r}: ${x.updates.join("; ") || "none"}; relationships replaced: ${x.replacements.map((p) => `${p.note}: ${p.old} → ${p.new}`).join("; ") || "none"}`)];
writeFileSync(new URL("./runs/RSCORE.json", import.meta.url), JSON.stringify(res, null, 1));
writeFileSync(new URL("./runs/RSCORE.md", import.meta.url), `${out.join("\n")}\n`);
console.log(out.join("\n"));
