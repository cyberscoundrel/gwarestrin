#!/usr/bin/env node
// Part D, the replay. NOT held out: the same notes and names as the cases the numbers were tuned on.
//   node --env-file=$HOME/gwsynth-models.env d-replay.mjs     writes runs/D/replay-scores.json, runs/D/replay.md
// The chosen combined variant (runs/D/chosen.json) is applied to every new node of the signals runs B-1 and B-2, in
// the order the nodes were made. For each node only what existed before it is used (d-jev.mjs signalsState). The
// signals themselves are the runs' own, as they happened: the replay changes which relationships a score would have
// made, not what the caller then did.
// Beside the runs' own figures it gives: the right oracle related for nodes that have a row (the runs: 30 of 44 and
// 29 of 43), and what the code pruning rule would then have marked (prune when the kind belongs in a source, there is
// no read signal and no receipt, and no other note is about the node; a node with a not-found note is set aside).
import { existsSync, writeFileSync } from "node:fs";
import { ORACLES, byEvidence, decide, question, signalsState } from "./d-jev.mjs";
import { askJev } from "./jev.mjs";
import { HERE, noteText, pool, readJson, records } from "./lib.mjs";
import { rowId, standsFor } from "./names.mjs";

const chosen = readJson("runs/D/chosen.json").combined;
const { oracles, tables: owner } = readJson("model/oracles.json");
const textOf = new Map(records().map((r) => [r.note, noteText(r)]));
const oracleOfRow = (row) => owner[Object.keys(owner).find((e) => e.toLowerCase() === `dbo_${row.split(":")[0]}`)];
const saved = existsSync(new URL("runs/D/replay-scores.json", HERE)) ? readJson("runs/D/replay-scores.json") : null;
// scores already saved are kept, so the tables can be made again without calling the model
const out = { at: saved?.at ?? new Date().toISOString(), chosen, calls: saved?.calls ?? 0, cost: saved?.cost ?? 0, runs: {} };
const L = ["# Part D, the replay on B-1 and B-2 (not held out)", "", `The chosen combined variant: ${chosen.name}.`, ""];
const LABELS = ["has a row", "valid without a row", "unwanted", "unlabelled"];

for (const run of ["B-1", "B-2"]) {
  const g = readJson(`runs/${run}/graph.json`);
  const after = readJson(`runs/${run}/after.json`);
  const P = readJson(`runs/${run}/prune.json`);
  const noteOf = new Map(g.sections.map((s) => [s.id, s.note]));
  const nodes = [...g.instances].sort((x, y) => Date.parse(x.made_at) - Date.parse(y.made_at));
  // ---- the scores, in the order the nodes were made ----
  const table = saved?.runs?.[run]?.table ?? {};
  await pool(nodes.filter((i) => !table[i.id]), 8, async (i) => {
    const st = signalsState(g, i);
    // class evidence decides by code, when the chosen variant has that and there is evidence: no call
    if (chosen.codeEvidence && byEvidence(st.evidence)) return void (table[i.id] = { evidence: st.evidence, scores: null, ms: [] });
    const scores = {};
    const ms = [];
    await Promise.all(oracles.map(async (o) => {
      const r = await askJev({ state: { node: i.names[0], note: textOf.get(noteOf.get(i.made_in)) }, instructions: question({ oracle: o, text: chosen.text, classes: i.classes, related: st.related[o.oracle], evidence: st.evidence }) });
      scores[o.oracle] = r.p;
      ms.push(r.ms);
      out.calls += r.calls;
      out.cost += r.cost ?? 0;
    }));
    table[i.id] = { evidence: st.evidence, scores, ms };
  });
  out.runs[run] = { table };
  // ---- labels, as b-score.mjs makes them: from the resolved key, else from the name (a name that names more than
  // one row counts as unlabelled here; none came up in the runs) ----
  const rowKeys = new Set(Object.entries(after).flatMap(([t, v]) => v.rows.map((r) => rowId(t, r[v.pk]))));
  const resolved = (i) => i.relationships.filter((r) => r.state === "resolved").map((r) => rowId(r.table, r.key));
  const firstWith = new Map();
  const label = new Map();
  for (const i of g.instances) {
    const byName = i.names.map((n) => standsFor(n, i.classes)).find((s) => s.kind !== "unlabelled") ?? { kind: "unlabelled" };
    const row = resolved(i).filter((r) => rowKeys.has(r))[0] ?? (byName.kind === "row" ? byName.row : null);
    let l = row ? "has a row" : byName.kind === "more than one row" ? "unlabelled" : byName.kind;
    if (row) (firstWith.has(row) ? (l = "unwanted") : firstWith.set(row, i.id));
    label.set(i.id, { label: l, row });
  }
  // ---- the two ways side by side ----
  const rows = nodes.map((i) => {
    const t = table[i.id];
    const now = decide({ scores: t.scores, evidence: t.evidence, rule: chosen.rule, params: chosen.params, codeEvidence: chosen.codeEvidence });
    const then = ORACLES.filter((o) => (i.scores?.[o] ?? 0) >= g.threshold);
    const sections = g.sections.filter((s) => s.about.some((a) => a.instance === i.id)).length;
    const signal = i.signals.reads.length + i.signals.writes.length > 0;
    const rule = (related) => (i.signals.not_found.length ? "set aside" : related.length && !signal && sections <= 1 ? "prune" : "keep");
    const lab = label.get(i.id);
    return { i, lab, truth: lab.row ? oracleOfRow(lab.row) : null, now: now.related, by: now.by, then, rule_now: rule(now.related), rule_then: rule(then), rule_run: P.nodes.find((n) => n.id === i.id)?.rule ?? null };
  });
  const withRow = rows.filter((r) => r.lab.row);
  const noRow = (l) => rows.filter((r) => !r.lab.row && r.lab.label === l);
  const n = (xs, f) => xs.filter(f).length;
  const calls = rows.filter((r) => r.by === "score").length * 3;
  L.push(`## ${run}`, "", `${rows.length} new nodes. Class evidence decided ${n(rows, (r) => r.by === "evidence")} of them by code and the decision model the other ${n(rows, (r) => r.by === "score")}: ${calls} calls, ${(calls / rows.length).toFixed(2)} a node (the run: 3 a node).`, "");
  L.push("| | the run (context text, fixed 0.5) | the chosen variant |", "|---|--:|--:|");
  L.push(`| Nodes that have a row: the right oracle related | ${n(withRow, (r) => r.then.includes(r.truth))} of ${withRow.length} | ${n(withRow, (r) => r.now.includes(r.truth))} of ${withRow.length} |`);
  L.push(`| Nodes that have a row: exactly the right oracle | ${n(withRow, (r) => r.then.length === 1 && r.then[0] === r.truth)} of ${withRow.length} | ${n(withRow, (r) => r.now.length === 1 && r.now[0] === r.truth)} of ${withRow.length} |`);
  L.push(`| Wrong-oracle relationships on those nodes | ${withRow.reduce((s, r) => s + r.then.filter((o) => o !== r.truth).length, 0)} | ${withRow.reduce((s, r) => s + r.now.filter((o) => o !== r.truth).length, 0)} |`);
  for (const l of ["valid without a row", "unwanted", "unlabelled"]) L.push(`| ${l}: related to an oracle | ${n(noRow(l), (r) => r.then.length)} of ${noRow(l).length} | ${n(noRow(l), (r) => r.now.length)} of ${noRow(l).length} |`);
  L.push("", "The code pruning rule, with the run's own signals:", "", "| label | nodes | the run: prune / keep / set aside | the chosen variant: prune / keep / set aside |", "|---|--:|--:|--:|");
  for (const l of LABELS) {
    const xs = rows.filter((r) => r.lab.label === l);
    const cell = (k) => ["prune", "keep", "set aside"].map((d) => n(xs, (r) => r[k] === d)).join(" / ");
    L.push(`| ${l} | ${xs.length} | ${cell("rule_then")} | ${cell("rule_now")} |`);
  }
  const line = (r) => `${JSON.stringify(r.i.names[0])} (${r.i.classes.join("+")}; ${r.lab.label}${r.truth ? `, ${r.truth}` : ""}): the run related ${r.then.join(", ") || "none"}; the chosen variant ${r.now.join(", ") || "none"}${r.by === "evidence" ? ` by class evidence (${ORACLES.map((o) => `${o} ${table[r.i.id].evidence[o]}`).join(", ")})` : ` (${ORACLES.map((o) => `${o} ${table[r.i.id].scores[o]}`).join(", ")})`}`;
  const list = (title, xs) => L.push("", `${title} (${xs.length}):`, "", ...(xs.length ? xs.map((r) => `- ${line(r)}`) : ["- none"]));
  list("Nodes that have a row and are not exactly right under the chosen variant", withRow.filter((r) => !(r.now.length === 1 && r.now[0] === r.truth)));
  list("Nodes the rule would prune under the chosen variant", rows.filter((r) => r.rule_now === "prune"));
  list("Nodes with no row that the chosen variant relates to an oracle", rows.filter((r) => !r.lab.row && r.now.length));
  list("Nodes with no row that the chosen variant relates to none", rows.filter((r) => !r.lab.row && !r.now.length));
  L.push("");
  const check = rows.filter((r) => r.rule_run && r.rule_run !== r.rule_then).length;
  if (check) L.push(`(${check} nodes where this script's rule on the run's own scores differs from part C's file.)`, "");
}
out.cost = Number(out.cost.toFixed(5));
writeFileSync(new URL("runs/D/replay-scores.json", HERE), `${JSON.stringify(out, null, 1)}\n`);
writeFileSync(new URL("runs/D/replay.md", HERE), `${L.join("\n")}\n`);
console.log(L.join("\n").slice(0, 6000));
