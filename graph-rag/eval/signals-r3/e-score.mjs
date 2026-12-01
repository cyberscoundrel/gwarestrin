#!/usr/bin/env node
// Part E, the scores: each review's tree before and after, by the rules frozen in e-rules.json and round three's
// tree-rules.json. No model.   node e-score.mjs      reads runs/E/reviews.json; writes runs/E/summary.md, summary.json
import { writeFileSync } from "node:fs";
import { byEvidence, relate } from "./d-jev.mjs";
import { RULED } from "./e-review.mjs";
import { HERE, readJson } from "./lib.mjs";
import { rowId, standsFor } from "./names.mjs";
import { HAND, LEAF, depths, matchTree } from "./tree.mjs";

// --rule-only scores the plumbing check's file (the no-model reviews alone) into runs/E/rule-only-summary.*
// --more (added after the freeze) scores the reviews run again with a larger output allowance into more-summary.*
const RULE_ONLY = process.argv.includes("--rule-only") ? "rule-only" : process.argv.includes("--more") ? "more" : false;
const { reviews } = readJson(`runs/E/${RULE_ONLY === "rule-only" ? "rule-only" : RULE_ONLY === "more" ? "reviews-more" : "reviews"}.json`);
const { tables: owner } = readJson("model/oracles.json");
const ORACLES = ["production", "people", "trade"];
const handUp = (name) => { const out = []; const walk = (n) => (HAND.find((c) => c.name === n)?.parents ?? []).forEach((p) => (out.push(p), walk(p))); walk(name); return out; };
const oracleOfRow = (row) => owner[Object.keys(owner).find((e) => e.toLowerCase() === `dbo_${row.split(":")[0]}`)];
const TO_FIND = HAND.filter((h) => !RULED.includes(h.name));

const loaded = new Map();
function load(graph) {
  if (loaded.has(graph)) return loaded.get(graph);
  const G = readJson(`runs/${graph}/graph.json`);
  const R = readJson(`runs/${graph}/results.json`);
  const after = readJson(`runs/${graph}/after.json`);
  const rowKeys = new Set(Object.entries(after).flatMap(([t, v]) => v.rows.map((r) => rowId(t, r[v.pk]))));
  const inst = new Map(G.instances.map((i) => [i.id, i]));
  const finalOf = (id) => { let i = inst.get(id); while (i?.merged_into) i = inst.get(i.merged_into); return i; };
  // the nodes that have a row, and which row: round three's labels, from the graph as the run left it
  const match = matchTree({ classes: G.classes, instances: G.instances, rowKeys });
  const handOf = (c) => match.get(c)?.hand ?? null;
  const nearestHand = (c) => { if (handOf(c)) return [handOf(c)]; let level = G.classes.find((x) => x.name === c)?.parents ?? []; const seen = new Set(); while (level.length) { const hit = level.filter((p) => handOf(p)).map(handOf); if (hit.length) return hit; level = level.flatMap((p) => (seen.has(p) ? [] : (seen.add(p), G.classes.find((x) => x.name === p)?.parents ?? []))); } return []; };
  const resolved = (i) => i.relationships.filter((r) => r.state === "resolved").map((r) => rowId(r.table, r.key));
  const rowOf = new Map();
  for (const i of G.instances.filter((x) => !x.merged_into)) {
    const keyRows = resolved(i).filter((r) => rowKeys.has(r));
    const byName = i.names.map((n) => standsFor(n, [...new Set(i.classes.flatMap(nearestHand))])).find((s) => s.kind !== "unlabelled") ?? { kind: "unlabelled" };
    const row = keyRows[0] ?? (byName.kind === "row" ? byName.row : null);
    if (row) rowOf.set(i.id, row);
  }
  const out = { G, R, rowKeys, inst, finalOf, rowOf };
  loaded.set(graph, out);
  return out;
}

/** everything measured on one state of one graph */
function measure(graph, state, cut = null) {
  const { G, R, rowKeys, inst, finalOf, rowOf } = load(graph);
  const pseudo = state.instances.map((i) => ({ id: i.id, classes: [i.cls], relationships: i.found.map((f) => ({ state: "resolved", oracle: f.oracle, table: f.table, key: f.key })) }));
  const match = matchTree({ classes: state.classes, instances: pseudo, rowKeys });
  const handOf = (c) => match.get(c)?.hand ?? null;
  const m = (c) => handOf(c) ?? c;
  const upOf = (name) => { const out = []; const walk = (n) => (state.classes.find((c) => c.name === n)?.parents ?? []).forEach((p) => (out.includes(p) ? null : (out.push(p), walk(p)))); walk(name); return out; };
  const open = state.classes.filter((c) => !RULED.includes(c.name));
  const counterparts = (h) => open.filter((c) => handOf(c.name) === h);
  const members = (n) => state.instances.filter((i) => i.cls === n).length;
  const depth = depths(state.classes);
  // nodes with a row, against the class of that row's table
  const withRow = state.instances.filter((i) => rowOf.has(i.id));
  const leafOf = (i) => LEAF[rowOf.get(i.id).split(":")[0]];
  const at = withRow.filter((i) => m(i.cls) === leafOf(i));
  const below = withRow.filter((i) => !at.includes(i) && upOf(i.cls).some((x) => m(x) === leafOf(i)));
  const above = withRow.filter((i) => !at.includes(i) && !below.includes(i) && handUp(leafOf(i)).includes(m(i.cls)));
  const other = withRow.filter((i) => !at.includes(i) && !below.includes(i) && !above.includes(i));
  // the oracle scoring, replayed by class evidence with these classes
  const clsNow = new Map(state.instances.map((i) => [i.id, i.cls]));
  const clsOf = (id) => clsNow.get(id) ?? clsNow.get(finalOf(id)?.id) ?? null;
  const sIdx = new Map(G.sections.map((s, n) => [s.id, n]));
  const replay = { nodes: 0, with_a_row: 0, right: 0, wrong_relationships: 0, by_class_evidence: 0, by_the_stored_score: 0, left_as_the_run_had_it: 0, wrong_list: [], missed_list: [] };
  const run = { with_a_row: 0, right: 0, wrong_relationships: 0 };
  for (const [n, r] of R.records.entries()) {
    if (cut && n >= cut.sections) break;
    for (const node of r.scoring.nodes) {
      const i = inst.get(node.id);
      const cls = clsOf(i.id);
      if (!cls) continue;
      const T = Date.parse(i.made_at);
      const evidence = Object.fromEntries(ORACLES.map((o) => [o, 0]));
      for (const j of G.instances) {
        if (j.id === i.id || Date.parse(j.made_at) >= T || clsOf(j.id) !== cls) continue;
        for (const rel of j.relationships) if (rel.state === "resolved" && Date.parse(rel.resolved_at) < T) evidence[rel.oracle]++;
      }
      const byCode = byEvidence(evidence);
      const related = byCode ?? (node.scores ? relate(node.scores, "top", { min: 0.5, margin: 0.2 }) : node.related_to);
      replay.nodes++;
      replay[byCode ? "by_class_evidence" : node.scores ? "by_the_stored_score" : "left_as_the_run_had_it"]++;
      const row = rowOf.get(finalOf(i.id).id);
      if (!row) continue;
      const truth = oracleOfRow(row);
      const line = `${r.note} ${JSON.stringify(node.name)} (${cls}): related ${related.join(", ") || "none"} ${byCode ? `by class evidence (${ORACLES.map((o) => `${o} ${evidence[o]}`).join(", ")})` : node.scores ? "by the stored score" : "as the run had it"}; true ${truth}`;
      replay.with_a_row++;
      if (related.includes(truth)) replay.right++;
      else replay.missed_list.push(line);
      const wrong = related.filter((o) => o !== truth);
      replay.wrong_relationships += wrong.length;
      if (wrong.length) replay.wrong_list.push(line);
      run.with_a_row++;
      if (node.related_to.includes(truth)) run.right++;
      run.wrong_relationships += node.related_to.filter((o) => o !== truth).length;
    }
  }
  const kids = (n) => state.classes.filter((c) => c.parents.includes(n)).map((c) => c.name);
  const tree = [];
  const walk = (n, d) => {
    const c = state.classes.find((x) => x.name === n);
    const mm = match.get(n);
    tree.push(`${"    ".repeat(d)}${n} ${members(n)}${RULED.includes(n) ? "" : `   (${c.by_review ? "made by the review; " : ""}${mm ? (mm.by === "the same class" ? "a hand class" : `counterpart of ${mm.hand}, by ${mm.by}`) : "no counterpart"})`}`);
    for (const k of kids(n)) walk(k, d + 1);
  };
  for (const r of state.classes.filter((c) => !c.parents.length)) walk(r.name, 0);
  return {
    classes: state.classes.length, instances: state.instances.length,
    classes_with_one_instance_or_none: open.filter((c) => members(c.name) <= 1).length, of_classes_that_are_not_fixed: open.length,
    deepest: Math.max(...depth.values()),
    hand_classes_with_a_counterpart: TO_FIND.filter((h) => counterparts(h.name).length).length,
    hand_classes_with_none: TO_FIND.filter((h) => !counterparts(h.name).length).map((h) => h.name),
    hand_classes_with_two_or_more: TO_FIND.filter((h) => counterparts(h.name).length > 1).map((h) => `${h.name}: ${counterparts(h.name).map((c) => `${c.name} (by ${match.get(c.name).by})`).join(", ")}`),
    classes_with_no_counterpart: open.filter((c) => !handOf(c.name)).map((c) => `${c.name} under ${c.parents.join(" + ")} (${members(c.name)}): ${c.description}`),
    counterparts: open.filter((c) => handOf(c.name)).map((c) => `${c.name} -> ${handOf(c.name)} (by ${match.get(c.name).by})`),
    nodes_with_a_row: withRow.length, at_the_counterpart_of_their_rows_class: at.length, under_a_subclass_of_it: below.length, at_a_class_above_it: above.length, at_another_class: other.length,
    at_another_class_list: other.map((i) => `${JSON.stringify(i.names[0])} is in ${i.cls}${m(i.cls) === i.cls ? "" : ` (counterpart of ${m(i.cls)})`}; its row ${rowOf.get(i.id)} is of ${leafOf(i)}`),
    replay, run,
    hand_class_instances: Object.fromEntries(TO_FIND.map((h) => [h.name, state.classes.some((c) => c.name === h.name) ? members(h.name) : null])),
    tree,
  };
}

const out = [];
for (const r of reviews) {
  const before = measure(r.graph, r.before, r.cut);
  const after = measure(r.graph, r.after, r.cut);
  const kinds = ["split", "merge into one of them", "merge into the parent", "merge under a new parent", "move"];
  const ops = Object.fromEntries(kinds.map((k) => [k, { proposed: r.applied.filter((x) => x.kind === k).length, applied: r.applied.filter((x) => x.kind === k && x.applied).length }]));
  const cls0 = new Map(r.before.instances.map((i) => [i.id, i.cls]));
  const lost = TO_FIND.filter((h) => (before.hand_class_instances[h.name] ?? 0) > 0 && !(after.hand_class_instances[h.name] > 0)).map((h) => h.name);
  const noCounterpart = TO_FIND.filter((h) => !before.hand_classes_with_none.includes(h.name) && after.hand_classes_with_none.includes(h.name)).map((h) => h.name);
  out.push({
    id: r.id, graph: r.graph, arm: r.arm, rep: r.rep, half: Boolean(r.half), answered: r.answered, why: r.why,
    operations: { proposed: r.applied.length, applied: r.applied.filter((x) => x.applied).length, refused_by_code: r.applied.filter((x) => !x.applied).length, by_kind: ops, refusals: r.applied.filter((x) => !x.applied).map((x) => `${x.kind}: ${x.why}`), list: r.applied.map((x) => `${x.applied ? "applied" : `REFUSED (${x.why})`}: ${JSON.stringify(x.op).slice(0, 700)}`) },
    instances_moved: r.after.instances.filter((i) => cls0.get(i.id) !== i.cls).length,
    harm: { hand_classes_that_lost_their_instances: lost, hand_classes_that_lost_their_counterpart: noCounterpart },
    calls: r.calls, asked_again: r.asked_again, tokens: r.tokens, cost: r.cost, seconds: Math.round(r.ms / 1000),
    before, after,
  });
}

const L = ["# Part E: a class review over a batch, on the trees round three grew", ""];
const of = (x, n) => `${x} of ${n}`;
const cell = (m) => [
  `${m.classes}; ${of(m.classes_with_one_instance_or_none, m.of_classes_that_are_not_fixed)}; ${m.deepest}`,
  of(m.hand_classes_with_a_counterpart, TO_FIND.length), m.hand_classes_with_two_or_more.length, m.classes_with_no_counterpart.length,
  `${of(m.at_the_counterpart_of_their_rows_class, m.nodes_with_a_row)} / ${m.under_a_subclass_of_it} / ${m.at_a_class_above_it} / ${m.at_another_class}`,
  `${of(m.replay.right, m.replay.with_a_row)}; ${m.replay.wrong_relationships}`,
  `${m.replay.by_class_evidence} / ${m.replay.by_the_stored_score} / ${m.replay.left_as_the_run_had_it}`,
];
const ROWS = ["Classes; with one instance or none, of those not fixed; deepest level", "Hand classes with a counterpart", "Hand classes with two or more", "Classes with no counterpart", "Nodes with a row: at the counterpart of their row's class / under a subclass of it / above it / at another class", "Oracle scoring replayed: right oracle for nodes with a row; wrong-oracle relationships", "Replay decided by class evidence / the stored score / left as the run had it"];
const groups = [...new Set(out.map((o) => `${o.graph}${o.half ? " after 34 notes" : ""}`))];
for (const g of groups) {
  const rs = out.filter((o) => `${o.graph}${o.half ? " after 34 notes" : ""}` === g);
  const b = rs[0].before;
  L.push(`## ${g}`, "", `The run's own oracle scoring on these nodes: right oracle for ${of(b.run.right, b.run.with_a_row)} nodes with a row, ${b.run.wrong_relationships} wrong-oracle relationships.`, "", `| | before | ${rs.map((o) => `${o.arm}, repeat ${o.rep}`).join(" | ")} |`, `|---|--:|${rs.map(() => "--:").join("|")}|`);
  const before = cell(b);
  ROWS.forEach((label, n) => L.push(`| ${label} | ${before[n]} | ${rs.map((o) => cell(o.after)[n]).join(" | ")} |`));
  L.push(`| Operations proposed; applied; refused by code | | ${rs.map((o) => `${o.operations.proposed}; ${o.operations.applied}; ${o.operations.refused_by_code}`).join(" | ")} |`);
  L.push(`| Applied: split / merge into one of them / merge into the parent / merge under a new parent / move | | ${rs.map((o) => Object.values(o.operations.by_kind).map((k) => k.applied).join(" / ")).join(" | ")} |`);
  L.push(`| Instances whose class changed | | ${rs.map((o) => o.instances_moved).join(" | ")} |`);
  L.push(`| Hand classes that lost their instances; that lost their counterpart | | ${rs.map((o) => `${o.harm.hand_classes_that_lost_their_instances.length}; ${o.harm.hand_classes_that_lost_their_counterpart.length}`).join(" | ")} |`);
  L.push(`| Calls; asked again; usable answer; tokens in / out; cost; seconds | | ${rs.map((o) => `${o.calls}; ${o.asked_again}; ${o.answered ? "yes" : "NO"}; ${o.tokens.in} / ${o.tokens.out}; $${o.cost}; ${o.seconds}`).join(" | ")} |`, "");
  L.push(`The tree before (${g}):`, "", "```", ...b.tree, "```", "");
  for (const o of rs) {
    L.push(`### ${o.id}`, "", `Why, in the reviewer's words: ${o.why ?? "(none)"}`, "", "The tree after:", "", "```", ...o.after.tree, "```", "");
    const list = (title, xs) => L.push(`${title} (${xs.length}):`, "", ...(xs.length ? xs.map((x) => `- ${x}`) : ["- none"]), "");
    list("Operations, in order", o.operations.list);
    list("Classes with no counterpart", o.after.classes_with_no_counterpart);
    list("Hand classes with no counterpart", o.after.hand_classes_with_none);
    list("Hand classes with two or more counterparts", o.after.hand_classes_with_two_or_more);
    list("Nodes with a row at another class", o.after.at_another_class_list);
    list("Replay: nodes with a row whose oracle was not related", o.after.replay.missed_list);
    list("Replay: nodes with a row and a wrong-oracle relationship", o.after.replay.wrong_list);
    list("Hand classes that lost their instances", o.harm.hand_classes_that_lost_their_instances);
    list("Hand classes that lost their counterpart", o.harm.hand_classes_that_lost_their_counterpart);
  }
}
const total = (f) => out.reduce((s, o) => s + f(o), 0);
L.push("## Calls", "", `${total((o) => o.calls)} model calls, ${total((o) => o.asked_again)} asked again, ${out.filter((o) => !o.answered).length} with no usable answer; ${total((o) => o.tokens.in)} / ${total((o) => o.tokens.out)} tokens; $${total((o) => o.cost).toFixed(4)}.`, "");
writeFileSync(new URL(`runs/E/${RULE_ONLY ? `${RULE_ONLY}-` : ""}summary.md`, HERE), `${L.join("\n")}\n`);
writeFileSync(new URL(`runs/E/${RULE_ONLY ? `${RULE_ONLY}-` : ""}summary.json`, HERE), `${JSON.stringify(out, null, 1)}\n`);
console.log(L.filter((x) => x.startsWith("|") || x.startsWith("## ")).join("\n"));
