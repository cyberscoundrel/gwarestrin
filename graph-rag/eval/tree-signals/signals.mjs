#!/usr/bin/env node
// STEP 2, the signals S1-S6, S8, S9, per class per run at four checkpoints (after notes 17, 34, 51, 68), and STEP 3's
// evaluation against out/truth.json. No model.   node signals.mjs  -> out/signals.json, out/signals.md
//
// The state at checkpoint k (rebuilt from the run's files):
//   - instances: made in a section numbered k or lower; instances merged away are left out at every checkpoint (the
//     merges carry no time);
//   - an instance's class: its final deepest class; if that class was admitted after section k, the class's parent
//     (climbing until a class that existed at k). Round three keeps no per-instance move history, so an instance moved
//     down into a later class is placed at that class's parent before;
//   - classes: the starting classes and those admitted in section k or lower;
//   - a tie to a row: a relationship resolved by a read handed back, resolved at or before note k's end;
//   - sections and relationships between instances: those of sections k or lower.
//
// S1 tables      distinct tables among the class's instances tied to a row; instances per table. FIRES (S1a): two
//                tables with two or more each. Weaker (S1b): two tables with one or more each.
// S2 flagging    among the class's instances that were flagged when made: the share whose class evidence pointed to
//                more than one oracle; the share decided by the score; "contradicted": flagged to some oracle(s) and
//                later tied by a read to a row of an oracle not flagged. FIRES (S2a): multi-evidence share >= 0.2;
//                (S2b): contradicted >= 2.
// S3 groups      each instance's profile: from the stated relationships it is an end of, features (side, class of the
//                other end at the checkpoint); the phrase's main word (first word that is not "is", "a", "an", "the",
//                "for", "of", "on", "to", "in", "at", "with", "by") is reported, not grouped on. RULE: an instance
//                with a feature belongs to the group of its most frequent feature (ties: the first in sort order);
//                instances with no relationship belong to no group. FIRES (S3a): two groups of two or more
//                instances; (S3b): two groups of three or more. Purity: per group, the share of its instances with a
//                row that have the group's most common row class.
// S4 recurring and not found: instances with a not-found note, no row by name, and two or more sections about them.
// S5 name inside a name: worker-made instances whose first name contains another instance's whole name (a run of
//                its tokens, match.mjs normalising; the contained name must have a significant token).
// S6 sections linked to the class itself with no instance in the section.
// S8 slivers     (S8a) classes with one instance or none; (S8b) sibling classes (the same parents, not roots) whose
//                tied instances all lie in one table, the same for both.
// S9 same kind in two places: a table whose tied instances sit under two or more classes; each such class fires.
import { writeFileSync } from "node:fs";
import { compact, significant, toks } from "../signals-r5/match.mjs";
import { RUNS, keyName, labelOf, loadRun, read, secNo } from "./common.mjs";

const TRUTH = read("tree-signals/out/truth.json").runs;
const STOP = new Set("is a an the for of on to in at with by".split(" "));
const tableOf = (r) => String(r.table).replace(/^dbo_/, "");
const containsRun = (hay, needle) => needle.length > 0 && hay.length >= needle.length && hay.some((_, i) => needle.every((w, j) => hay[i + j] === w));
const out = { runs: {} };
for (const run of RUNS) {
  const L = loadRun(run);
  const { G, R } = L;
  const live = G.instances.filter((i) => !i.merged_into);
  const byId = new Map(G.instances.map((i) => [i.id, i]));
  const label = new Map(live.map((i) => [i.id, labelOf(i)]));
  const scored = new Map(R.records.flatMap((r) => r.scoring.nodes.map((n) => [n.id, n])));
  const cls = new Map(G.classes.map((c) => [c.name, c]));
  const res = { checkpoints: {} };
  for (const { k, at } of L.checkpoints) {
    const T = Date.parse(at);
    const exists = (c) => G.start_classes.includes(c) || secNo(cls.get(c)?.admitted_in) <= k;
    const classAt = (name) => { let c = name; const seen = new Set(); while (c && !exists(c) && !seen.has(c)) (seen.add(c), (c = cls.get(c)?.parents[0])); return c; };
    const inst = live.filter((i) => secNo(i.made_in) <= k);
    const ofClass = new Map();
    for (const i of inst) { const c = classAt(i.classes[0]); (ofClass.get(c) ?? ofClass.set(c, []).get(c)).push(i); }
    const tied = (i) => i.relationships.filter((r) => r.state === "resolved" && r.resolved_by !== "seed" && Date.parse(r.resolved_at) <= T).map(tableOf);
    const secs = G.sections.filter((s) => secNo(s.id) <= k);
    const rels = G.relations.filter((r) => secNo(r.section) <= k);
    const classOfId = new Map(inst.map((i) => [i.id, classAt(i.classes[0])]));
    const C = {};
    // S9 first: tables spanning two or more classes
    const tableClasses = {};
    for (const i of inst) for (const t of new Set(tied(i))) (tableClasses[t] ??= new Set()).add(classOfId.get(i.id));
    const s9 = new Map();
    for (const [t, cs] of Object.entries(tableClasses)) if (cs.size >= 2) for (const c of cs) (s9.get(c) ?? s9.set(c, []).get(c)).push(t);
    const classesNow = G.classes.filter((c) => exists(c.name));
    for (const c of classesNow) {
      const m = ofClass.get(c.name) ?? [];
      // S1
      const tables = {};
      for (const i of m) for (const t of new Set(tied(i))) tables[t] = (tables[t] ?? 0) + 1;
      const s1 = { tables, S1a: Object.values(tables).filter((n) => n >= 2).length >= 2, S1b: Object.keys(tables).length >= 2 };
      // S2
      const fl = m.map((i) => scored.get(i.id)).filter(Boolean);
      const pointing = (n) => n.oracles_the_evidence_points_to ?? Object.values(n.evidence ?? {}).filter((x) => x > 0).length;
      const multi = fl.filter((n) => pointing(n) > 1).length;
      const byScore = fl.filter((n) => n.by === "score").length;
      const contra = m.filter((i) => { const n = scored.get(i.id); if (!n?.related_to?.length) return false; return i.relationships.some((r) => r.state === "resolved" && r.resolved_by !== "seed" && Date.parse(r.resolved_at) <= T && !n.related_to.includes(r.oracle)); });
      const s2 = { flagged: fl.length, multi_evidence_share: fl.length ? +(multi / fl.length).toFixed(2) : 0, by_score_share: fl.length ? +(byScore / fl.length).toFixed(2) : 0, contradicted: contra.length, contradicted_names: contra.map((i) => i.names[0]), S2a: fl.length > 0 && multi / fl.length >= 0.2, S2b: contra.length >= 2 };
      // S3
      const feats = new Map();
      const words = {};
      for (const r of rels) for (const [me, other, side] of [[r.a, r.b, "a"], [r.b, r.a, "b"]]) {
        if (classOfId.get(me) !== c.name || !classOfId.has(other)) continue;
        const f = `${side}:${classOfId.get(other)}`;
        const fm = feats.get(me) ?? feats.set(me, {}).get(me);
        fm[f] = (fm[f] ?? 0) + 1;
        const w = String(r.how).toLowerCase().split(/[^a-z]+/).find((x) => x && !STOP.has(x)) ?? "";
        words[f] = words[f] ?? {};
        words[f][w] = (words[f][w] ?? 0) + 1;
      }
      const groups = {};
      for (const i of m) { const fm = feats.get(i.id); if (!fm) continue; const key = Object.entries(fm).sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1))[0][0]; (groups[key] ??= []).push(i.id); }
      const gl = Object.entries(groups).map(([g, ids]) => { const hands = ids.map((id) => label.get(id)?.hand).filter(Boolean); const tally = hands.reduce((a, h) => ((a[h] = (a[h] ?? 0) + 1), a), {}); const top = Object.entries(tally).sort((x, y) => y[1] - x[1])[0]; return { group: g, size: ids.length, word: Object.entries(words[g] ?? {}).sort((x, y) => y[1] - x[1])[0]?.[0] ?? "", row_classes: tally, majority: top?.[0] ?? null, purity: hands.length ? +(top[1] / hands.length).toFixed(2) : null }; }).sort((x, y) => y.size - x.size);
      const big2 = gl.filter((g) => g.size >= 2);
      const s3 = { groups: gl, with_no_relationship: m.filter((i) => !feats.has(i.id)).length, S3a: big2.length >= 2, S3b: gl.filter((g) => g.size >= 3).length >= 2, distinct_majorities_in_groups_of_two: new Set(big2.map((g) => g.majority).filter(Boolean)).size };
      // S4
      const about = (i) => secs.filter((s) => s.about.some((a) => a.instance === i.id)).length;
      const s4 = m.filter((i) => (i.signals.not_found ?? []).some((x) => Date.parse(x.at) <= T) && label.get(i.id)?.kind !== "row" && about(i) >= 2).map((i) => ({ name: i.names[0], sections: about(i), label: label.get(i.id).kind, key: keyName(i) }));
      // S5
      const s5 = m.filter((i) => i.made_by !== "seed").flatMap((i) => { const T1 = toks(i.names[0]); const hit = inst.find((j) => j.id !== i.id && j.names.some((n) => { const N = toks(n); return significant(N).length && compact(n) !== compact(i.names[0]) && containsRun(T1, N); })); return hit ? [{ name: i.names[0], contains: hit.names.find((n) => containsRun(T1, toks(n))), label: label.get(i.id).kind, key: keyName(i) }] : []; });
      // S6
      const s6 = secs.filter((s) => s.about.some((a) => a.class === c.name) && !s.about.some((a) => a.instance)).map((s) => s.note);
      // S8a
      const s8a = m.length <= 1;
      C[c.name] = { instances: m.length, S1: s1, S2: s2, S3: s3, S4: s4, S5: s5, S6: s6, S8a: s8a, S9: s9.get(c.name) ?? [] };
    }
    // S8b: sibling classes whose tied instances all lie in one table, the same for both
    for (const c of classesNow) {
      if (!c.parents.length || !C[c.name]) continue;
      const t = Object.keys(C[c.name].S1.tables);
      C[c.name].S8b = t.length === 1 ? classesNow.filter((d) => d.name !== c.name && d.parents.length && d.parents.join() === c.parents.join() && Object.keys(C[d.name]?.S1.tables ?? {}).join() === t[0]).map((d) => d.name) : [];
    }
    for (const c of Object.keys(C)) C[c].S8b ??= [];
    res.checkpoints[k] = C;
  }
  out.runs[run.name] = res;
}
writeFileSync(new URL("./out/signals.json", import.meta.url), `${JSON.stringify(out, null, 1)}\n`);

// ---- STEP 3: evaluation ----
const fires = {
  S1a: (x) => x.S1.S1a, S1b: (x) => x.S1.S1b, S2a: (x) => x.S2.S2a, S2b: (x) => x.S2.S2b, S3a: (x) => x.S3.S3a, S3b: (x) => x.S3.S3b,
  S8a: (x) => x.S8a, S8b: (x) => x.S8b.length > 0, S9: (x) => x.S9.length > 0,
};
const target = { S1a: "split", S1b: "split", S2a: "split", S2b: "split", S3a: "split", S3b: "split", S8a: "merge", S8b: "merge", S9: "merge" };
const M = ["# Tree signals: the results", ""];
for (const [sig, f] of Object.entries(fires)) {
  const need = target[sig];
  const hitNeed = [];
  const missNeed = [];
  const hitFine = [];
  for (const run of RUNS) {
    const t = TRUTH[run.name].classes;
    const cps = out.runs[run.name].checkpoints;
    const finalC = cps[68];
    for (const [c, x] of Object.entries(finalC)) {
      const needs = need === "split" ? t[c]?.split_needed : t[c]?.merge_needed;
      const fired = f(x);
      const seq = [17, 34, 51, 68].map((k) => (cps[k][c] ? (f(cps[k][c]) ? "Y" : "n") : "-")).join("");
      const line = `${run.name} ${c} (${x.instances}) [${seq}]`;
      if (needs) (fired ? hitNeed : missNeed).push(line);
      else if (fired && (need === "split" || run.kind === "grown")) hitFine.push(line);
    }
  }
  M.push(`## ${sig} (set against ${need} needed)`, "", `Fires on ${hitNeed.length} of ${hitNeed.length + missNeed.length} classes that need a ${need}; on ${hitFine.length} classes that do not${need === "merge" ? " (grown runs only)" : ""}. Each class: run, class (instances at the end) [fired at checkpoints 17/34/51/68: Y fired, n not, - no class yet].`, "", "Needs the change, fires:", ...hitNeed.map((x) => `- ${x}`), "", "Needs the change, does not fire:", ...(missNeed.length ? missNeed.map((x) => `- ${x}`) : ["- none"]), "", "Does not need it, fires:", ...(hitFine.length ? hitFine.map((x) => `- ${x}`) : ["- none"]), "");
}
// S4-S6 lists
for (const run of RUNS) {
  const C = out.runs[run.name].checkpoints[68];
  const s4 = Object.entries(C).flatMap(([c, x]) => x.S4.map((y) => `${c}: ${JSON.stringify(y.name)} (${y.sections} sections; ${y.label}${y.key ? `; key: ${y.key}` : ""})`));
  const s5 = Object.entries(C).flatMap(([c, x]) => x.S5.map((y) => `${c}: ${JSON.stringify(y.name)} contains ${JSON.stringify(y.contains)} (${y.label}${y.key ? `; key: ${y.key}` : ""})`));
  const s6 = Object.entries(C).filter(([, x]) => x.S6.length).map(([c, x]) => `${c}: ${x.S6.length} (${x.S6.join(", ")})`);
  M.push(`## ${run.name}: S4, S5, S6`, "", `S4 (${s4.length}): ${s4.join("; ") || "none"}`, "", `S5 (${s5.length}): ${s5.join("; ") || "none"}`, "", `S6: ${s6.join("; ") || "none"}`, "");
}
// per-class table at the end, for the classes that need a change and the coarse runs' six
M.push("## Per class at the end of each coarse and grown run, and the fine runs' classes where any signal fires", "", "| run | class | inst. | split / merge needed | S1 tables (instances) | S2 multi-ev share; by score; contradicted | S3 groups (size: majority row class, purity) | S8a | S8b | S9 |", "|---|---|--:|---|---|---|---|---|---|---|");
for (const run of RUNS) {
  const C = out.runs[run.name].checkpoints[68];
  const t = TRUTH[run.name].classes;
  for (const [c, x] of Object.entries(C)) {
    const any = Object.values(fires).some((f) => f(x));
    if (run.kind === "fine" && !any && !t[c]?.split_needed) continue;
    if (run.kind !== "fine" && !x.instances && !any) continue;
    M.push(`| ${run.name} | ${c} | ${x.instances} | ${t[c]?.split_needed ? "split" : ""}${t[c]?.merge_needed ? `merge into ${t[c].merge_into}` : ""} | ${Object.entries(x.S1.tables).map(([a, n]) => `${a} ${n}`).join(", ")} | ${x.S2.multi_evidence_share}; ${x.S2.by_score_share}; ${x.S2.contradicted} | ${x.S3.groups.filter((g) => g.size >= 2).map((g) => `${g.group} "${g.word}" ${g.size}: ${g.majority ?? "-"} ${g.purity ?? ""}`).join("; ")} | ${x.S8a ? "Y" : ""} | ${x.S8b.join(", ")} | ${x.S9.join(", ")} |`);
  }
}
writeFileSync(new URL("./out/signals.md", import.meta.url), `${M.join("\n")}\n`);
console.log(M.filter((l) => l.startsWith("## S") || l.startsWith("Fires on")).join("\n"));
