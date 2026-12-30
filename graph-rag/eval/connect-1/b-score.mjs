#!/usr/bin/env node
// Discovery test 3: discovery-2's scorer, every measure unchanged, reading this test's ten runs (full-on, half-off,
// half-on, bare-off, bare-on, two each) and, as the full/off baseline, discovery-2's outline-2-nh and outline-3-nh
// (../discovery-2/runs; they ran before the leaf-only fix). Flagging adds the bucket "class node, score" (a class node
// that indicates several oracles, decided by the decision model among those). Writes runs/DISC3-summary.md and .json.
// Discovery test 2: the same scorer, reading this round's runs (outline-1-hb, outline-1-nh, outline-2-hb, outline-2-nh)
// beside the last test's ingest-1-hb and ingest-1-nh (../discovery/runs) and round seven's closing and seeded-on runs, and
// listing where the frozen recurring names of tree-pass landed (which class each was filed under) in every run.
// Discovery test, phase 3's scorer: round seven's (signals-r7/b-score.mjs), every measure unchanged, with these changes:
//   - a node made by exploration counts as a seeded node did (made before note one, not "made by the worker");
//   - an expected link is also counted as made when the section is linked to a node whose name labels (names.mjs) name
//     the expected row, with no key ("by key or name"); both counts are given;
//   - the caller's graph calls per note; the comparison runs are round seven's closing-1/2 and seeded-on-1/2 and round
//     four's hand-one-1/2. Writes runs/DISC-summary.md and .json.
// Round seven (signals-r7): round six's scorer, every round-six measure unchanged, reading round seven's six runs from
// runs/ and, beside them, round six's plain-1 and plain-2, round five's guard-off-1 and guard-off-2 and round four's
// hand-one-1 and hand-one-2. Changed: the oracle-flagging measure counts new nodes only (a re-flagged node is counted
// apart), and round seven's measures are added: re-flagging, the reply and the caller, the key check, same name.
//   node graph-rag/eval/signals-r7/b-score.mjs   writes runs/R7-summary.md and .json
// Round six (signals-r6): round five's scorer adapted to a seeded graph, reading round six's six runs from runs/ and
// round five's guard-off-1 and guard-off-2 from ../signals-r5/runs (the unseeded baseline). Changed for seeding:
//   - nodes made, unwanted and unlabelled count the worker's nodes only (a seeded node is none of these);
//   - duplicates (seedscore.mjs): a worker's node whose row an older node, seeded or not, already stands for, by merge,
//     key or name; "unwanted" here no longer counts those second nodes, they are the duplicates;
//   - links to a seeded node the key does not expect for the note, and how many of the wrong-row links are such;
//   - recall: a seeded node exists before every note; (b) is now "returned by a search or a list" (a get needs the id
//     already), and for (b) the rank the right node had in both orders in every search that gathered it;
//   - the guard measures are gone; the Jev ranking calls and time are counted.
// Unchanged: an expected link is made when the section is linked to a node resolved to the expected row (seeded or
// not), and every round-four measure is counted by round four's code.
//   node graph-rag/eval/signals-r6/b-score.mjs   writes runs/R6-summary.md and .json
// Round five (signals-r5): round four's scorer, unchanged in every round-four measure, reading round five's four runs
// from runs/ and round four's hand-one-1 and hand-one-2 from ../signals-r4/runs, plus round five's measures: search
// behaviour, recall of existing instances (examples / returned by a call / never shown), the new-node guard, and the
// largest single worker request. Writes runs/R5-summary.md and .json.
//   node graph-rag/eval/signals-r5/b-score.mjs
// The fourth round: every figure of the six runs, recomputed from the runs' files, with round three's four runs read
// from ../signals-r3/runs and counted by the same code beside them. No model. Round three's scorer plus what this
// round asks for: oracle flagging node by node and the two evidence settings paired, class placement against the key
// frozen in keys/accepted-classes.json, and the load on the worker.
//   node graph-rag/eval/signals-r4/b-score.mjs   writes runs/R4-summary.md, .json
//
// How a link is counted: a section has an "about" relationship to a node whose RESOLVED key is the expected table and
// key. In this round a key is resolved only by a read signal the caller chose to hand back. The scorer also counts
// expected links whose node has the right oracle relationship and names the right row but has no resolved key.
// "Names the right row" is by names.mjs: code, and the hand rulings listed there. Nothing else uses a name.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { TABLES, keyColumn } from "../../../test-sql/data.mjs";
import { FIRST22, HERE, PRICE, args, readJson } from "./lib.mjs";
import { RULINGS, compact, rowId, standsFor } from "./names.mjs";
import { canonical, parseCall } from "./source.mjs";
import { HAND, depths, matchTree, printTree } from "./tree.mjs";
import { nameMatch } from "./match.mjs";
import { duplicates, seedLinks } from "./seedscore.mjs";

// the columns of one table that point at a row of another (tree-rules.json, relationships_against_the_source)
const POINTS_AT = [["Job", "Customer", "Customer"], ["Job", "Sales_Order", "Sales_Order"], ["Job", "Part_Number", "Material"], ["Job_Operation", "Job", "Job"], ["Job_Operation", "Work_Center", "Work_Center"], ["Time_Punch", "Employee", "Employee"], ["Time_Punch", "Job", "Job"], ["Time_Punch", "Work_Center", "Work_Center"], ["Material", "Customer", "Customer"], ["Sales_Order", "Customer", "Customer"], ["Purchase_Order", "Vendor", "Vendor"], ["Maintenance", "Equipment", "Equipment"], ["Maintenance", "Work_Center", "Work_Center"], ["Equipment", "Work_Center", "Work_Center"]];

const K = readJson("keys/keys.json");
const keyOf = new Map(K.records.map((r) => [r.note, r]));
const { tables: owner } = readJson("model/oracles.json");
const fold = (s) => String(s ?? "").toLowerCase().replace(/\s+/g, " ").trim();
const isKey = (w) => /^\w+:[^:]+:.+$/.test(w);
const expRow = (w) => rowId(w.split(":")[1], w.split(":").slice(2).join(":"));
const expOracle = (w) => owner[w.split(":")[1]];
const tableOfRow = (r) => r.split(":")[0];
const oracleOfRow = (r) => owner[Object.keys(owner).find((e) => e.toLowerCase() === `dbo_${tableOfRow(r)}`)];
const CLASSES = readJson("model/classes.json").classes;
const ancestorsOf = (name) => { const out = []; const walk = (n) => (CLASSES.find((c) => c.name === n)?.parents ?? []).forEach((p) => (out.push(p), walk(p))); walk(name); return out; };
// the class of each table's rows, in this probe's class tree
const LEAF = { customer: "Customer", vendor: "Vendor", employee: "Employee", job: "Job", job_operation: "Job Operation", sales_order: "Sales Order", purchase_order: "Purchase Order", maintenance: "Maintenance Issue", time_punch: "Time Punch", equipment: "Equipment", material: "Material", work_center: "Work Center" };
const mean = (xs) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : 0);
const r1 = (x) => Math.round(x * 10) / 10;
const pctOf = (x, n) => (n ? `${Math.round((1000 * x) / n) / 10}%` : "n/a");

// round three's runs, read where they lie
const ROUND_THREE = ["hand-1", "hand-2", "roots-1", "roots-2"];
const ROUND_FOUR = ["hand-one-1", "hand-one-2", "roots-one-1", "roots-one-2", "roots-r3-1", "roots-r3-2"];
const ROUND_FIVE = ["guard-on-1", "guard-on-2", "guard-off-1", "guard-off-2"];
const ROUND_SIX = ["plain-1", "plain-2", "jev-1", "jev-2", "full-1", "full-2"];
const ROUND_SEVEN = ["closing-1", "closing-2", "seeded-on-1", "seeded-on-2", "seeded-off-1", "seeded-off-2"];
const LAST = ["ingest-1-hb", "ingest-1-nh", "ingest-2-hb", "ingest-2-nh"];
const DISC2 = ["outline-2-hb", "outline-2-nh", "outline-3-hb", "outline-3-nh"];
const DISC3 = ["bare-off-1", "bare-off-2", "bare-on-1", "bare-on-2", "half-off-1", "half-off-2", "half-on-1", "half-on-2", "full-on-1", "full-on-2"];
const DISC5 = ["merged-1", "merged-2"];
const DISC7 = ["nocap-1", "nocap-2", "fix-1", "fix-2", "wide-1", "wide-2"];
const DISC8 = ["combo-1", "combo-2"];
const dirOf = (name) => (DISC8.includes(name) ? "../discovery-8/runs" : DISC7.includes(name) ? "../discovery-7/runs" : DISC5.includes(name) ? "../discovery-5/runs" : DISC3.includes(name) ? "../discovery-3/runs" : DISC2.includes(name) ? "../discovery-2/runs" : LAST.includes(name) ? "../discovery/runs" : ROUND_SEVEN.includes(name) ? "../signals-r7/runs" : ROUND_SIX.includes(name) ? "../signals-r6/runs" : ROUND_THREE.includes(name) ? "../signals-r3/runs" : ROUND_FOUR.includes(name) ? "../signals-r4/runs" : ROUND_FIVE.includes(name) ? "../signals-r5/runs" : "runs");
const ACCEPTED = readJson("keys/accepted-classes.json");
const median = (xs) => (xs.length ? [...xs].sort((x, y) => x - y)[xs.length >> 1] : 0);

function scoreRun(name, subset = null) {
  const R = readJson(`${dirOf(name)}/${name}/results.json`);
  // retrieval-1: old columns on the 68 only (the add-on notes are left out)
  R.records = R.records.filter((r) => !String(r.note).startsWith("add-"));
  const G = readJson(`${dirOf(name)}/${name}/graph.json`);
  const after = existsSync(new URL(`${dirOf(name)}/${name}/after.json`, HERE)) ? readJson(`${dirOf(name)}/${name}/after.json`) : Object.fromEntries(Object.entries(TABLES).map(([t, v]) => [t, { pk: keyColumn(t), rows: v.rows }]));
  // no pruning pass in round four; round three's is not carried over
  const P = null;
  const recs = R.records.filter((r) => !subset || subset.includes(r.note));
  const inst = new Map(G.instances.map((i) => [i.id, i]));
  const finalOf = (id) => { let i = inst.get(id); while (i?.merged_into) i = inst.get(i.merged_into); return i; };
  const sectionOf = new Map(G.sections.map((s) => [s.note, s]));
  const noteOfSection = new Map(G.sections.map((s) => [s.id, s.note]));
  const rowKeys = new Set(Object.entries(after).flatMap(([t, v]) => v.rows.map((r) => rowId(t, r[v.pk]))));
  const resolved = (i) => i.relationships.filter((r) => r.state === "resolved").map((r) => rowId(r.table, r.key));
  const how = (i) => i.relationships.filter((r) => r.state === "resolved").map((r) => `${rowId(r.table, r.key)} (by a ${r.resolved_by})`).join(", ");
  const mine = (i) => !subset || G.sections.some((s) => subset.includes(s.note) && s.about.some((a) => a.instance === i.id));
  const live = G.instances.filter((i) => !i.merged_into).filter(mine);
  // ---- the run's own class tree, and each class's hand counterpart by the frozen rule ----
  const treeClasses = G.classes;
  const start = G.start_classes;
  const match = matchTree({ classes: treeClasses, instances: G.instances, rowKeys });
  const handOf = (c) => match.get(c)?.hand ?? null;
  const upOf = (name) => { const out = []; const walk = (n) => (treeClasses.find((c) => c.name === n)?.parents ?? []).forEach((p) => (out.includes(p) ? null : (out.push(p), walk(p)))); walk(name); return out; };
  // for the name matcher: a node under a grown class counts as an instance of that class's hand counterpart, or of
  // its nearest ancestor that has one
  const nearestHand = (c) => { if (handOf(c)) return [handOf(c)]; let level = treeClasses.find((x) => x.name === c)?.parents ?? []; const seen = new Set(); while (level.length) { const hit = level.filter((p) => handOf(p)).map(handOf); if (hit.length) return hit; level = level.flatMap((p) => (seen.has(p) ? [] : (seen.add(p), treeClasses.find((x) => x.name === p)?.parents ?? []))); } return []; };
  const classesForNames = (i) => [...new Set(i.classes.flatMap(nearestHand))];

  // ---- a label for every node, from its resolved key, else from its name ----
  const firstWith = new Map();
  const labels = new Map();
  for (const i of G.instances.filter((x) => !x.merged_into)) {
    const keyRows = resolved(i).filter((r) => rowKeys.has(r));
    const byName = i.names.map((n) => standsFor(n, classesForNames(i))).find((s) => s.kind !== "unlabelled") ?? { kind: "unlabelled" };
    let row = keyRows[0] ?? (byName.kind === "row" ? byName.row : null);
    let label = row ? "has a row" : byName.kind === "more than one row" ? "names more than one row" : byName.kind;
    if (row) {
      if (firstWith.has(row)) label = "unwanted";
      else firstWith.set(row, i.id);
    }
    labels.set(i.id, { label, row, why: label === "unwanted" ? (row ? `a second node for ${row}, which ${firstWith.get(row)} already stands for` : (byName.what ?? "")) : label === "has a row" ? (keyRows.length ? "by its resolved key" : `by its name (${byName.by})`) : (byName.what ?? ""), by_name: byName, key_rows: keyRows });
  }

  // ---- links ----
  const links = { expected: 0, found: 0, found_on_a_relationship_a_signal_made: 0, found_on_a_key_from_a_receipt: 0, by_name_only_expectations: 0, right_oracle_no_key: [], names_row_no_right_oracle: [], ambiguous_name: [], missing: [], wrong: [], must_not: [] };
  for (const r of recs) {
    const k = keyOf.get(r.note);
    if (!k?.labelled) continue;
    const about = (sectionOf.get(r.note)?.about ?? []).filter((a) => a.instance).map((a) => inst.get(a.instance));
    for (const w of k.expected_links) {
      links.expected++;
      if (!isKey(w)) {
        // a name the source has no row for (Kayla, Corvane): a node of that name, as the first probe counted it
        links.by_name_only_expectations++;
        if (about.some((i) => i.names.some((n) => fold(n).includes(fold(w))))) (links.found++, (links.found_by_key_or_name = (links.found_by_key_or_name ?? 0) + 1));
        else links.missing.push(`${r.note}: ${w}`);
        continue;
      }
      const want = expRow(w);
      const tied = about.find((i) => resolved(i).includes(want));
      if (tied) {
        links.found++;
        links.found_by_key_or_name = (links.found_by_key_or_name ?? 0) + 1;
        // added after the freeze (scorer only): the link rests on a relationship that a signal made, not a score
        if (tied.relationships.some((x) => x.state === "resolved" && rowId(x.table, x.key) === want && x.made_by === "signal")) links.found_on_a_relationship_a_signal_made++;
        // second round: the key came from a write receipt filed on the node, not from a read handed back
        if (tied.relationships.some((x) => x.state === "resolved" && rowId(x.table, x.key) === want && x.resolved_by === "receipt")) links.found_on_a_key_from_a_receipt++;
        continue;
      }
      // discovery test: made "by key or name" when a linked node's name labels name the expected row
      if (about.some((i) => labels.get(finalOf(i.id)?.id)?.row === want)) links.found_by_key_or_name = (links.found_by_key_or_name ?? 0) + 1;
      const named = about.filter((i) => !resolved(i).length && labels.get(i.id)?.row === want);
      const amb = about.filter((i) => !resolved(i).length && labels.get(i.id)?.by_name.kind === "more than one row" && labels.get(i.id).by_name.rows.includes(want));
      const dupNamed = about.filter((i) => !resolved(i).length && i.names.map((n) => standsFor(n, classesForNames(i))).some((s) => s.kind === "row" && s.row === want));
      const hit = named[0] ?? dupNamed[0];
      if (hit) (hit.relationships.some((x) => x.oracle === expOracle(w)) ? links.right_oracle_no_key : links.names_row_no_right_oracle).push(`${r.note}: ${w} is named by ${JSON.stringify(hit.names[0])} (${hit.relationships.map((x) => `${x.state} ${x.oracle}`).join(", ") || "no relationship to an oracle"})`);
      else if (amb.length) links.ambiguous_name.push(`${r.note}: ${w} may be meant by ${JSON.stringify(amb[0].names[0])}, which names ${amb[0] && labels.get(amb[0].id).by_name.rows.length} rows`);
      else links.missing.push(`${r.note}: ${w}`);
    }
    const want = k.expected_links.filter(isKey).map(expRow);
    for (const i of about) for (const row of resolved(i)) {
      if (want.some((x) => tableOfRow(x) === tableOfRow(row) && x !== row) && !want.includes(row) && (i.made_by === "seed" || i.made_by === "exploration")) links.wrong_to_a_seeded_node = (links.wrong_to_a_seeded_node ?? 0) + 1;
      if (want.some((x) => tableOfRow(x) === tableOfRow(row) && x !== row) && !want.includes(row)) links.wrong.push(`${r.note}: ${JSON.stringify(i.names[0])} is tied to ${row}, not one of ${want.filter((x) => tableOfRow(x) === tableOfRow(row)).join(", ")}`);
      for (const m of k.must_not) if (m.link && expRow(m.link) === row) links.must_not.push(`${r.note}: tied to ${row}, which the key forbids`);
    }
  }

  // ---- instances ----
  // round six: counted among the worker's nodes only
  const byLabel = (l) => live.filter((i) => i.made_by !== "seed" && i.made_by !== "exploration" && labels.get(i.id).label === l);
  const words = (s) => String(s ?? "").toLowerCase().replace(/gauge/g, "gage").replace(/'s\b/g, "").split(/[^a-z0-9]+/).filter((w) => w.length >= 3 || /\d/.test(w)).map((w) => (w.length > 4 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w));
  const rowData = (row) => { const t = Object.keys(after).find((x) => x.toLowerCase() === tableOfRow(row)); return t ? after[t].rows.find((x) => rowId(t, x[after[t].pk]) === row) : null; };
  const noWord = live.filter((i) => resolved(i).some((row) => { const d = rowData(row); if (!d) return false; const rw = new Set(Object.values(d).flatMap(words)); const rc = Object.values(d).map(compact).filter((x) => x.length >= 3); return !i.names.some((n) => words(n).some((w) => rw.has(w)) || rc.some((c) => compact(n).includes(c))); }));
  const dupRows = [...new Map(live.filter((i) => labels.get(i.id).row).map((i) => [labels.get(i.id).row, live.filter((x) => labels.get(x.id).row === labels.get(i.id).row)])).entries()].filter(([, v]) => v.length > 1);
  const instances = {
    made: G.instances.filter((i) => i.made_by !== "seed" && i.made_by !== "exploration" && (!subset || subset.includes(noteOfSection.get(i.made_in)))).length,
    seeded: G.instances.filter((i) => i.made_by === "seed" || i.made_by === "exploration").length,
    live: live.length,
    merged_on_identity: G.merges.filter((m) => !subset || subset.includes(noteOfSection.get(inst.get(m.from).made_in))).length,
    with_a_resolved_key: live.filter((i) => resolved(i).length).length,
    likely_only: live.filter((i) => !resolved(i).length && i.relationships.length).length,
    no_relationship_to_an_oracle: live.filter((i) => !i.relationships.length).length,
    labels: Object.fromEntries(["has a row", "valid without a row", "unwanted", "names more than one row", "unlabelled"].map((l) => [l, byLabel(l).length])),
    unwanted: byLabel("unwanted").map((i) => `${JSON.stringify(i.names[0])} (${i.classes.join(", ")}): ${labels.get(i.id).why}`),
    unlabelled: byLabel("unlabelled").map((i) => `${JSON.stringify(i.names[0])} (${i.classes.join(", ")}, from ${noteOfSection.get(i.made_in)})`),
    valid_without_a_row: byLabel("valid without a row").map((i) => `${JSON.stringify(i.names[0])} (${i.classes.join(", ")}; ${i.relationships.map((x) => `${x.state} ${x.oracle}`).join(", ") || "no relationship to an oracle"}${i.signals.not_found.length ? "; not-found note" : ""})`),
    two_nodes_one_row: dupRows.map(([row, v]) => `${row}: ${v.map((i) => `${JSON.stringify(i.names[0])} ${i.id}${resolved(i).length ? " (resolved)" : ""}`).join(" and ")}`),
    two_nodes_one_resolved_key: (() => { const seen = new Set(); let n = 0; for (const i of live) for (const row of resolved(i)) { if (seen.has(row)) n++; seen.add(row); } return n; })(),
    resolved_key_is_no_row: live.filter((i) => resolved(i).some((row) => !rowKeys.has(row))).map((i) => `${JSON.stringify(i.names[0])} tied to ${how(i)}`),
    key_and_name_disagree: live.filter((i) => resolved(i).length && labels.get(i.id).by_name.kind === "row" && !resolved(i).includes(labels.get(i.id).by_name.row)).map((i) => `${JSON.stringify(i.names[0])}: tied to ${how(i)}, its name names ${labels.get(i.id).by_name.row}`),
    key_shares_no_word_with_name: noWord.map((i) => `${i.names.map((n) => JSON.stringify(n)).join(" / ")} (${i.classes.join(", ")}) tied to ${how(i)}`),
    // second round: where a node's key came from
    keys_from_a_read_signal: live.reduce((s, i) => s + i.relationships.filter((x) => x.state === "resolved" && x.resolved_by === "read signal").length, 0),
    keys_from_a_receipt: live.reduce((s, i) => s + i.relationships.filter((x) => x.state === "resolved" && x.resolved_by === "receipt").length, 0),
    keys_from_a_receipt_list: live.flatMap((i) => i.relationships.filter((x) => x.state === "resolved" && x.resolved_by === "receipt").map((x) => `${JSON.stringify(i.names[0])} (${i.classes.join(", ")}; ${labels.get(i.id).label}): ${x.oracle} ${x.table} ${x.key}, a ${i.signals.writes.find((w) => w.filed_by === "node" && String(w.key) === String(x.key))?.kind ?? "?"} row${LEAF[rowId(x.table, x.key).split(":")[0]] && !i.classes.includes(LEAF[rowId(x.table, x.key).split(":")[0]]) ? `; THE ROW IS OF ${LEAF[rowId(x.table, x.key).split(":")[0]]}, NOT OF THE NODE'S CLASS` : ""}`)),
    // added after the freeze (scorer only): the user's rule is the outermost class a node can have, which the code
    // rule (no class together with its ancestor) does not by itself guarantee. For a node that has a row, the
    // outermost class is the class of that row's table.
    ...(() => {
      // third round: a node's class is read through the frozen matching rule. "At its class": its deepest class is the
      // class of its row's table, or that class's counterpart in a grown tree. "Under a grown subclass of it": its
      // deepest class sits below such a class.
      const withRow = live.filter((i) => labels.get(i.id).row);
      const leafOf = (i) => LEAF[tableOfRow(labels.get(i.id).row)];
      const m = (c) => handOf(c) ?? c;
      const at = withRow.filter((i) => i.classes.some((c) => m(c) === leafOf(i)));
      const below = withRow.filter((i) => !at.includes(i) && i.classes.some((c) => upOf(c).some((x) => m(x) === leafOf(i))));
      const above = withRow.filter((i) => !at.includes(i) && !below.includes(i) && i.classes.some((c) => ancestorsOf(leafOf(i)).includes(m(c))));
      const other = withRow.filter((i) => !at.includes(i) && !below.includes(i) && !above.includes(i));
      const line = (i) => `${JSON.stringify(i.names[0])} is an instance of ${i.classes.map((c) => (m(c) === c ? c : `${c} (counterpart of ${m(c)})`)).join(", ")}; its row ${labels.get(i.id).row} is of ${leafOf(i)}`;
      return { nodes_with_a_row_at_their_outermost_class: at.length, nodes_with_a_row_under_a_grown_subclass_of_it: below.map(line), nodes_with_a_row_at_a_class_above_it: above.map(line), nodes_with_a_row_under_another_class: other.map(line), nodes_with_more_than_one_class: live.filter((i) => i.classes.length > 1).map((i) => `${JSON.stringify(i.names[0])}: ${i.classes.join(" + ")}`) };
    })(),
    proposed_subclasses: [],
    deepest_class_rejected: G.deepest_class_rejected.filter((x) => !subset || subset.includes(x.note)).map((x) => `${x.note}: ${JSON.stringify(x.name)} as ${x.classes.join(" + ")}`),
  };

  // ---- oracle scoring, as it ran ----
  const sc = { by_class_evidence: 0, by_the_decision_model: 0, valid_without_a_row: 0, valid_without_a_row_related: 0, unwanted: 0, unwanted_related: 0, nodes: 0, with_row: 0, right_related: 0, right_related_then_resolved: 0, right_not_related: 0, right_not_related_then_resolved: 0, wrong_related: 0, no_row: 0, no_row_none_related: 0, no_row_some_related: 0, unknown: 0, calls: 0, cost: 0, skipped_matched: 0, wall_ms: [], list_wrong: [], list_missed: [], list_no_row_related: [] };
  for (const r of recs) {
    sc.calls += r.scoring.calls;
    sc.cost += r.scoring.cost;
    sc.skipped_matched += r.scoring.skipped_matched;
    if (r.scoring.nodes.length) sc.wall_ms.push(r.scoring.wall_ms);
    for (const n of r.scoring.nodes) {
      if (n.reflag) continue;
      sc.nodes++;
      const fin = finalOf(n.id);
      const lab = labels.get(fin.id);
      // the node's true oracle: the one that holds its row. A second node for a row still has that row.
      const row = lab.row ?? (resolved(fin).filter((x) => rowKeys.has(x))[0] ?? null);
      sc[n.by === "class evidence" ? "by_class_evidence" : n.by === "class node" ? "by_class_node" : "by_the_decision_model"] = (sc[n.by === "class evidence" ? "by_class_evidence" : n.by === "class node" ? "by_class_node" : "by_the_decision_model"] ?? 0) + 1;
      const line = `${r.note} ${JSON.stringify(n.name)} (${n.classes.join(", ")}): related ${n.related_to.join(", ") || "none"} ${n.scores ? `by score (${Object.entries(n.scores).map(([o, s]) => `${o} ${s}`).join(", ")})` : `by ${n.by === "class node" ? "the class node" : "class evidence"} (${Object.entries(n.evidence ?? {}).map(([o, s]) => `${o} ${s}`).join(", ")})`}`;
      if (row) {
        const truth = oracleOfRow(row);
        sc.with_row++;
        // added after the freeze (scorer only): did the caller tie the node to its row all the same
        const gotKey = resolved(fin).includes(row);
        if (n.related_to.includes(truth)) (sc.right_related++, gotKey && sc.right_related_then_resolved++);
        else (sc.right_not_related++, gotKey && sc.right_not_related_then_resolved++, sc.list_missed.push(`${line}; true ${truth}${gotKey ? "; the caller tied it to its row all the same" : ""}`));
        const wrong = n.related_to.filter((o) => o !== truth);
        sc.wrong_related += wrong.length;
        if (wrong.length) sc.list_wrong.push(`${line}; true ${truth}`);
      } else if (lab.label === "valid without a row" || lab.label === "unwanted") {
        sc.no_row++;
        const k = lab.label === "unwanted" ? "unwanted" : "valid_without_a_row";
        sc[k]++;
        if (n.related_to.length) (sc.no_row_some_related++, sc[`${k}_related`]++, sc.list_no_row_related.push(`${line}; ${lab.label}`));
        else sc.no_row_none_related++;
      } else sc.unknown++;
    }
  }
  // changed after the freeze (scorer only): counted from the nodes made in these records, so the first-22 column is its own
  const madeHere = G.instances.filter((i) => !subset || subset.includes(noteOfSection.get(i.made_in)));
  const relsBy = (how) => madeHere.reduce((s, i) => s + i.relationships.filter((x) => x.made_by === how).length, 0);
  const whole = (x) => (subset ? "(whole run)" : x);
  const scoring = { ...sc, wall_ms_mean: Math.round(mean(sc.wall_ms)), cost: Number(sc.cost.toFixed(5)), relationships_by_class_evidence: relsBy("class evidence"), relationships_by_score: relsBy("score"), relationships_by_signal: relsBy("signal") };
  delete scoring.wall_ms;

  // ---- views ----
  const checks = (R.view_checks ?? []).filter((v) => mine(finalOf(v.node)));
  const handed = [];
  for (const r of recs) for (const c of r.caller.calls) if (c.tool === "graph_read_worked" && !c.error) handed.push({ note: r.note, args: c.args, reply: r.reply });
  const firstHand = new Map();
  for (const h of handed) { const id = finalOf(String(h.args.node).trim())?.id; if (id && !firstHand.has(id)) firstHand.set(id, h); }
  const rowNodes = live.filter((i) => labels.get(i.id).label === "has a row" || (labels.get(i.id).label === "unwanted" && labels.get(i.id).row));
  const tableOfView = (v) => String(parseCall(v)?.args?.entity ?? "").toLowerCase();
  const withView = rowNodes.filter((i) => i.signals.reads.length);
  // second round: a hand-back names a read by its reference; the table is the one that read was made on
  const tableOfRef = new Map(R.records.flatMap((r) => r.reads_worked.map((x) => [x.ref, x.table])));
  const noExample = withView.filter((i) => { const h = firstHand.get(i.id); if (!h) return false; const t = String(tableOfRef.get(String(h.args.read ?? h.args.read_ref ?? "").trim()) ?? "").toLowerCase().replace(/^dbo_/, ""); return !h.reply.nodes.some((n) => n.id !== String(h.args.node).trim() && n.views.some((v) => tableOfView(v.view).replace(/^dbo_/, "") === t)); });
  const perClass = new Map();
  for (const i of live) for (const v of i.signals.reads) {
    const c = i.classes.join("+");
    const template = v.view.split(`'${v.key}'`).join("'{key}'").split(`"${v.key}"`).join('"{key}"').replace(new RegExp(`(?<![A-Za-z0-9_-])${String(v.key).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![A-Za-z0-9_-])`, "g"), "{key}");
    (perClass.get(c) ?? perClass.set(c, []).get(c)).push(canonical(template));
  }
  const classesWithTwo = [...perClass.entries()].filter(([, v]) => v.length >= 2);
  const views = {
    stored: checks.length,
    return_exactly_their_row: checks.filter((v) => v.ok).length,
    // added after the freeze (scorer only): why a stored view does not return exactly its row
    not_a_call_as_stored: checks.filter((v) => !v.ok && /not a call|not a read call/.test(v.why)).length,
    not_a_call_but_its_text_filters_on_the_key: checks.filter((v) => !v.ok && /not a call|not a read call/.test(v.why) && /filter/i.test(v.view) && v.view.toLowerCase().includes(String(v.key).toLowerCase())).length,
    more_rows_with_the_keyed_row_among_them: checks.filter((v) => !v.ok && /the keyed row among them/.test(v.why)).length,
    no_row_with_the_key: checks.filter((v) => !v.ok && /none with the key/.test(v.why)).length,
    other_failures: checks.filter((v) => !v.ok && !/not a call|not a read call|the keyed row among them|none with the key/.test(v.why)).length,
    // second round: a stored view with no filter at all reads the whole table
    whole_table_reads: checks.filter((v) => !String(parseCall(v.view)?.args?.filter ?? "").trim()).length,
    with_a_filter_and_more_than_their_row: checks.filter((v) => !v.ok && String(parseCall(v.view)?.args?.filter ?? "").trim()).length,
    not: checks.filter((v) => !v.ok).map((v) => `${JSON.stringify(v.name)} ${v.oracle} ${v.table} ${v.key}: ${v.why}; ${v.view.slice(0, 140)}`),
    nodes_with_a_row: rowNodes.length,
    of_them_with_a_view: withView.length,
    of_those_with_no_stored_example_in_the_reply: noExample.length,
    stored_views_run_again_by_a_later_caller: recs.reduce((s, r) => s + (r.stored_views_reused ?? 0), 0),
    same_view_handed_back_again: whole(G.counts.read_signals_repeated),
    classes_with_two_or_more_views: classesWithTwo.length,
    classes_whose_views_differ_only_in_the_key: classesWithTwo.filter(([, v]) => new Set(v).size === 1).length,
    classes_detail: classesWithTwo.map(([c, v]) => `${c}: ${v.length} views, ${new Set(v).size} form${new Set(v).size > 1 ? "s" : ""}`),
  };

  // ---- signals ----
  const readsWorked = recs.reduce((s, r) => s + r.reads_worked.length, 0);
  const newWithLikely = G.instances.filter((i) => !subset || subset.includes(noteOfSection.get(i.made_in))).filter((i) => i.relationships.some((x) => x.made_by !== "signal"));
  // second round: the write calls, and how often they named a node
  const writeCalls = recs.flatMap((r) => r.caller.calls.filter((c) => c.base === "create_record" || c.base === "update_record"));
  const named = (c) => typeof c.args?.node === "string" && c.args.node.trim() !== "";
  const allReceipts = recs.flatMap((r) => r.receipts.map((x) => ({ ...x, note: r.note })));
  const byKind = (kind) => { const xs = allReceipts.filter((x) => x.kind === kind); return { receipts: xs.length, named_a_node: xs.filter((x) => x.node).length, filed_on_the_named_node: xs.filter((x) => x.filed_by === "node").length, gave_the_node_its_key: xs.filter((x) => x.gave_key).length, on_a_node_tied_to_another_row: xs.filter((x) => x.filed_by === "node" && !x.its_row).length, filed_by_key: xs.filter((x) => x.filed_by === "key").length, unattached_when_posted: xs.filter((x) => !x.attached).length }; };
  const fate = (i) => { const f = finalOf(i.id); return f.signals.reads.length || i.merged_into ? "read signal" : f.signals.writes.length ? "receipt" : f.signals.not_found.length ? "not-found note" : "nothing"; };
  const signals = {
    receipts_posted: recs.reduce((s, r) => s + r.receipts.length, 0),
    receipts_attached_at_once: recs.reduce((s, r) => s + r.receipts.filter((x) => x.attached).length, 0),
    receipts_filed_by_the_node_argument: allReceipts.filter((x) => x.filed_by === "node").length,
    receipts_filed_by_key: allReceipts.filter((x) => x.filed_by === "key").length,
    receipts_naming_a_node_the_graph_does_not_have: allReceipts.filter((x) => x.node && x.filed_by !== "node").length,
    nodes_that_got_their_key_from_a_receipt: allReceipts.filter((x) => x.gave_key).length,
    receipts_on_a_node_tied_to_another_row: allReceipts.filter((x) => x.filed_by === "node" && !x.its_row).length,
    // a read handed back for a node that already had another key: which signal had given that key
    reads_refused_for_a_second_key: (G.reads_refused_for_a_second_key ?? []).filter((x) => !subset || subset.includes(x.section)).map((x) => `${x.section}: ${JSON.stringify(x.name)} (${x.classes.join(", ")}) had ${x.has}; the read offered ${x.offered}`),
    reads_refused_after_a_receipt_gave_the_key: (G.reads_refused_for_a_second_key ?? []).filter((x) => (!subset || subset.includes(x.section)) && x.given_by === "receipt").length,
    created: byKind("created"),
    updated: byKind("updated"),
    write_calls: writeCalls.length,
    write_calls_naming_a_node: writeCalls.filter(named).length,
    create_calls_naming_a_node: `${writeCalls.filter((c) => c.base === "create_record" && named(c)).length} of ${writeCalls.filter((c) => c.base === "create_record").length}`,
    update_calls_naming_a_node: `${writeCalls.filter((c) => c.base === "update_record" && named(c)).length} of ${writeCalls.filter((c) => c.base === "update_record").length}`,
    receipts_list: allReceipts.map((x) => `${x.note}: ${x.kind} ${x.table} ${x.key}${x.node ? `, named ${x.node}` : ", no node named"}: ${x.filed_by === "node" ? `filed on ${x.attached} ${JSON.stringify(inst.get(x.attached)?.names[0])}${x.its_row ? " (the row the node is tied to)" : " (not a row the node is tied to)"}` : x.filed_by === "key" ? `filed by key on ${x.attached} ${JSON.stringify(inst.get(x.attached)?.names[0])}` : "unattached"}`),
    receipts_attached_later: whole(G.counts.receipts_attached_later),
    receipts_unattached_at_the_end: whole(G.receipts_unattached.length),
    unattached: G.receipts_unattached.map((x) => `${x.kind} ${x.oracle} ${x.table} ${x.key} ${JSON.stringify(x.data).slice(0, 120)}`),
    reads_that_worked: readsWorked,
    read_signals_handed_back: handed.length,
    records_with_a_working_read: recs.filter((r) => r.reads_worked.length).length,
    of_them_with_a_read_signal_handed_back: recs.filter((r) => r.reads_worked.length && r.caller.calls.some((c) => c.tool === "graph_read_worked" && !c.error)).length,
    not_found_notes: recs.reduce((s, r) => s + r.caller.calls.filter((c) => c.tool === "graph_not_found" && !c.error).length, 0),
    new_nodes_with_a_likely_relationship: newWithLikely.length,
    of_them: Object.fromEntries(["read signal", "receipt", "not-found note", "nothing"].map((f) => [f, newWithLikely.filter((i) => fate(i) === f).length])),
    never_came_back: newWithLikely.filter((i) => fate(i) === "nothing").map((i) => `${JSON.stringify(i.names[0])} (${i.classes.join(", ")}, from ${noteOfSection.get(i.made_in)}; ${labels.get(finalOf(i.id).id).label})`),
    relationships_made_by_a_signal: G.counts.relationships_by_signal,
    second_key_refused: G.counts.second_key_refused,
  };

  // ---- source rows changed, against the labels (the caller's own doing; as in the first probe) ----
  const rows = { changed: 0, expected: [], expected_extra_columns: [], must_not: [], wrong_row: [], unlabelled: [], pieces_not_written: [] };
  for (const r of recs) {
    const k = keyOf.get(r.note);
    const used = new Set();
    for (const c of r.changes) {
      rows.changed++;
      const line = `${r.note}: ${c.kind} ${c.table} ${c.key}${c.kind === "updated" ? `: ${c.columns.map((col) => `${col} ${JSON.stringify(c.before[col])} -> ${JSON.stringify(c.after[col])}`).join(", ")}` : c.kind === "created" ? `: ${JSON.stringify(c.after)}` : ""}`;
      const id = `mssql:dbo_${c.table}:${c.key}`.toLowerCase();
      const forbidden = (k?.must_not ?? []).some((m) => (m.change && m.change.toLowerCase() === id) || (m.write && m.write === `mssql:dbo_${c.table}`));
      const piece = (k?.source_pieces ?? []).find((p) => p.table === c.table && ((p.kind === "row" && c.kind === "updated" && String(p.key).toLowerCase() === String(c.key).toLowerCase()) || (p.kind === "new-row" && c.kind === "created")));
      if (forbidden) rows.must_not.push(line);
      else if (piece) {
        used.add(piece);
        const extra = c.kind === "updated" ? c.columns.filter((col) => !piece.columns.includes(col)) : [];
        (extra.length ? rows.expected_extra_columns : rows.expected).push(`${line} [the label: ${piece.outcome}${piece.stated ? `, ${piece.stated}` : ""}]`);
      } else if ((k?.source_pieces ?? []).some((p) => p.table === c.table && p.kind === "row")) rows.wrong_row.push(line);
      else rows.unlabelled.push(`${line}${k?.labelled ? "" : " [a marker record: no label]"}`);
    }
    for (const p of k?.source_pieces ?? []) if (!used.has(p) && p.stated !== "already") rows.pieces_not_written.push(`${r.note}: ${p.kind === "row" ? `${p.table} ${p.key}` : `a new ${p.table} row`} (${p.columns.join(", ")}) [the label: ${p.outcome}${p.accept.length ? `, accepts ${p.accept.join(", ")}` : ""}]`);
  }

  // ---- pruning ----
  let pruning = null;
  if (P) {
    const ns = P.nodes.filter((n) => mine(inst.get(n.id)));
    const LABELS = ["has a row", "valid without a row", "unwanted", "names more than one row", "unlabelled"];
    const cell = (l, f) => ns.filter((n) => labels.get(n.id).label === l && f(n)).length;
    pruning = {
      nodes: ns.length,
      by_label: Object.fromEntries(LABELS.map((l) => [l, { nodes: cell(l, () => true), worker_prune: cell(l, (n) => n.worker === "prune"), worker_keep: cell(l, (n) => n.worker === "keep"), worker_no_answer: cell(l, (n) => n.worker === null), rule_prune: cell(l, (n) => n.rule === "prune"), rule_keep: cell(l, (n) => n.rule === "keep"), rule_set_aside: cell(l, (n) => n.rule === "set aside") }])),
      worker_pruned_with_a_row: ns.filter((n) => labels.get(n.id).label === "has a row" && n.worker === "prune").map((n) => `${JSON.stringify(n.name)} (${n.classes.join(", ")}): ${n.why}`),
      worker_kept_unwanted: ns.filter((n) => labels.get(n.id).label === "unwanted" && n.worker === "keep").map((n) => `${JSON.stringify(n.name)} (${n.classes.join(", ")}): ${n.why}`),
      worker_pruned_valid: ns.filter((n) => labels.get(n.id).label === "valid without a row" && n.worker === "prune").map((n) => `${JSON.stringify(n.name)} (${n.classes.join(", ")}): ${n.why}`),
      // second round: every node the code rule marks, and what it is
      rule_pruned: ns.filter((n) => n.rule === "prune").map((n) => { const i = inst.get(n.id); return `${JSON.stringify(n.name)} (${n.classes.join(", ")}; ${labels.get(n.id).label}${labels.get(n.id).row ? `, ${labels.get(n.id).row}` : ""}; related to ${i.relationships.map((x) => `${x.oracle} by ${x.made_by}`).join(", ")}; from ${noteOfSection.get(i.made_in)}; the worker: ${n.worker})`; }),
      rule_pruned_with_a_row: ns.filter((n) => labels.get(n.id).label === "has a row" && n.rule === "prune").map((n) => `${JSON.stringify(n.name)} (${n.classes.join(", ")})`),
      rule_kept_unwanted: ns.filter((n) => labels.get(n.id).label === "unwanted" && n.rule === "keep").map((n) => `${JSON.stringify(n.name)} (${n.classes.join(", ")})`),
      rule_set_aside: ns.filter((n) => n.rule === "set aside").map((n) => `${JSON.stringify(n.name)} (${labels.get(n.id).label}; the worker: ${n.worker})`),
      // third round: the rule without the not-found exemption, and as round two had it (relationships between
      // instances not counted), each by label
      without_exemption_by_label: Object.fromEntries(LABELS.map((l) => [l, cell(l, (n) => n.rule_without_exemption === "prune")])),
      as_round_two_by_label: Object.fromEntries(LABELS.map((l) => [l, cell(l, (n) => n.rule_as_round_two === "prune")])),
      without_exemption_pruned: ns.filter((n) => n.rule_without_exemption === "prune").map((n) => { const i = inst.get(n.id); return `${JSON.stringify(n.name)} (${n.classes.join(", ")}; ${labels.get(n.id).label}${labels.get(n.id).row ? `, ${labels.get(n.id).row}` : ""}; ${i.signals.not_found.length ? "has a not-found note" : "no not-found note"}; from ${noteOfSection.get(i.made_in)}; the worker: ${n.worker})`; }),
      kept_only_because_another_node_is_related: ns.filter((n) => n.rule_as_round_two === "prune" && n.rule !== "prune").map((n) => `${JSON.stringify(n.name)} (${n.classes.join(", ")}; ${labels.get(n.id).label}; ${n.related_nodes} related)`),
      calls: P.stats.calls, asked_again: P.stats.retries, unanswered: P.stats.unanswered, tokens: { in: P.stats.input, out: P.stats.output }, seconds: Math.round(P.wall_ms / 1000),
    };
  }

  // ---- calls ----
  const side = (who) => {
    const xs = recs.map((r) => r[who]);
    const calls = xs.flatMap((x) => x.calls);
    const src = calls.filter((c) => c.side === "source");
    return {
      model_calls: xs.reduce((s, x) => s + x.model_calls, 0), tool_calls: calls.length,
      graph_calls: calls.filter((c) => c.side === "graph").length, graph_refusals: calls.filter((c) => c.side === "graph" && c.error).length,
      source_calls: src.length, source_refusals: src.filter((c) => c.error).length,
      other_oracles_table: src.filter((c) => c.error && /is not defined in the data source/.test(c.text)).length,
      malformed: xs.reduce((s, x) => s + x.malformed.length, 0), out_of_turns: xs.filter((x) => x.stopped).length,
      tokens: { in: xs.reduce((s, x) => s + x.tokens.in, 0), out: xs.reduce((s, x) => s + x.tokens.out, 0) },
      by_tool: calls.reduce((m, c) => ((m[c.tool] = (m[c.tool] ?? 0) + 1), m), {}),
      by_oracle: src.reduce((m, c) => ((m[c.oracle] = (m[c.oracle] ?? 0) + 1), m), {}),
      refusal_texts: calls.filter((c) => c.error).map((c) => `${c.tool} ${JSON.stringify(c.args).slice(0, 170)} -> ${(/"(?:message|error)":\s*"([^"]*)/.exec(c.text)?.[1] ?? c.text).slice(0, 140)}`),
    };
  };
  const worker = side("worker");
  const caller = side("caller");
  const descentCalls = recs.reduce((s, r) => s + r.descent.calls, 0);
  const glmIn = worker.tokens.in + caller.tokens.in;
  const glmOut = worker.tokens.out + caller.tokens.out;
  // ---- third round: the admitting agent as its own role ----
  const admitter = { model_calls: recs.reduce((s, r) => s + r.admitter.model_calls, 0), tokens: { in: recs.reduce((s, r) => s + r.admitter.tokens.in, 0), out: recs.reduce((s, r) => s + r.admitter.tokens.out, 0) }, unanswered: recs.reduce((s, r) => s + r.admitter.unanswered, 0), asked_again: recs.reduce((s, r) => s + r.admitter.asked_again, 0) };

  // ---- third round: relationships between instances ----
  const nameOf = (id) => inst.get(id)?.names[0] ?? id;
  const relsAll = G.relations.filter((x) => !subset || subset.includes(x.note));
  const rowsOf = (id) => { const i = finalOf(id); return i ? resolved(i).filter((r) => rowKeys.has(r)) : []; };
  const rowOf = (row) => { const t = Object.keys(after).find((x) => x.toLowerCase() === tableOfRow(row)); return { table: t, data: after[t].rows.find((x) => rowId(t, x[after[t].pk]) === row) }; };
  const judge = (x) => {
    const A = rowsOf(x.a);
    const B = rowsOf(x.b);
    if (!A.length || !B.length) return { kind: "not judged" };
    const seen = [];
    for (const ra of A) for (const rb of B) for (const [f, t] of [[rowOf(ra), rowOf(rb)], [rowOf(rb), rowOf(ra)]]) for (const [from, col, to] of POINTS_AT) {
      if (f.table !== from || t.table !== to) continue;
      const v = f.data[col];
      const key = t.data[after[to].pk];
      const where = `${from}.${col} of ${f.data[after[from].pk]}`;
      seen.push(v === null || v === undefined || v === "" ? { kind: "the column is empty", what: `${where} is empty` } : String(v).toLowerCase() === String(key).toLowerCase() ? { kind: "agrees", what: `${where} is ${v}` } : { kind: "contradicts", what: `${where} is ${v}, not ${key}` });
    }
    if (seen.length) return seen.find((s) => s.kind === "agrees") ?? seen.find((s) => s.kind === "contradicts") ?? seen[0];
    // no column joins the two tables directly: a third table whose columns point at both (a job and a work center are
    // joined by a job operation)
    const through = [];
    for (const ra of A) for (const rb of B) {
      const a = rowOf(ra);
      const b = rowOf(rb);
      for (const [t, v] of Object.entries(after)) {
        const ca = POINTS_AT.filter(([from, , to]) => from === t && to === a.table).map(([, col]) => col);
        const cb = POINTS_AT.filter(([from, , to]) => from === t && to === b.table).map(([, col]) => col);
        if (!ca.length || !cb.length || t === a.table || t === b.table) continue;
        const eq = (x, y) => x !== null && x !== undefined && String(x).toLowerCase() === String(y).toLowerCase();
        const hit = v.rows.find((row) => ca.some((c) => eq(row[c], a.data[after[a.table].pk])) && cb.some((c) => eq(row[c], b.data[after[b.table].pk])));
        through.push(hit ? { kind: "agrees", what: `through ${t} ${hit[v.pk]}` } : { kind: "the source could hold it through another table and holds no such row", what: `no ${t} row points at both` });
      }
    }
    if (through.length) return through.find((s) => s.kind === "agrees") ?? through[0];
    return { kind: "the source cannot hold it", what: `no column and no table joins ${[...new Set(A.map(tableOfRow))].join("/")} and ${[...new Set(B.map(tableOfRow))].join("/")}` };
  };
  const relLine = (x, j = {}) => `${x.note}: ${JSON.stringify(nameOf(x.a))} [${x.how}] ${JSON.stringify(nameOf(x.b))}${x.depends ? `; ${JSON.stringify(nameOf(x.depends.dependent))} depends on ${JSON.stringify(nameOf(x.depends.on))}` : ""}${j.what ? ` (${j.what})` : ""}`;
  const judged = relsAll.map((x) => ({ x, j: judge(x) }));
  const phrases = relsAll.reduce((m, x) => ((m[fold(x.how)] = (m[fold(x.how)] ?? 0) + 1), m), {});
  const ofKind = (k) => judged.filter((q) => q.j.kind === k);
  const sidewaysRecs = recs.filter((r) => r.candidates.sideways.length);
  const relations = {
    stated: relsAll.length, refused: recs.reduce((s, r) => s + r.worker.calls.filter((c) => c.tool === "graph_relate" && c.error).length, 0),
    notes_stating_one: new Set(relsAll.map((x) => x.note)).size,
    distinct_pairs: new Set(relsAll.map((x) => [x.a, x.b].sort().join("|"))).size,
    distinct_phrases: Object.keys(phrases).length,
    phrases: Object.entries(phrases).sort((x, y) => y[1] - x[1]).map(([p, n]) => `${p} (${n})`),
    dependencies: relsAll.filter((x) => x.depends).length,
    dependency_list: relsAll.filter((x) => x.depends).map((x) => relLine(x)),
    both_ends_have_a_resolved_key: judged.filter((q) => q.j.kind !== "not judged").length,
    agrees_with_the_source: ofKind("agrees").length,
    contradicts_the_source: ofKind("contradicts").map((q) => relLine(q.x, q.j)),
    the_source_cannot_hold_it: ofKind("the source cannot hold it").map((q) => relLine(q.x, q.j)),
    the_column_is_empty: ofKind("the column is empty").map((q) => relLine(q.x, q.j)),
    could_hold_through_another_table_no_such_row: ofKind("the source could hold it through another table and holds no such row").map((q) => relLine(q.x, q.j)),
    agrees_through_another_table: ofKind("agrees").filter((q) => /^through /.test(q.j.what)).length,
    not_judged: ofKind("not judged").length,
    not_judged_list: ofKind("not judged").map((q) => `${relLine(q.x)} (${[q.x.a, q.x.b].map((id) => `${JSON.stringify(nameOf(id))}: ${labels.get(finalOf(id)?.id)?.label ?? "?"}${rowsOf(id).length ? ", keyed" : ", no key"}`).join("; ")})`),
    with_an_unwanted_end: relsAll.filter((x) => [x.a, x.b].some((id) => labels.get(finalOf(id)?.id)?.label === "unwanted")).map((x) => relLine(x)),
    all: judged.map((q) => `${relLine(q.x, q.j)} -> ${q.j.kind}`),
    sideways: { instances_brought_in: recs.reduce((s, r) => s + r.candidates.sideways.length, 0), notes_with_one: sidewaysRecs.length, used_by_the_worker: recs.reduce((s, r) => s + r.candidates.sideways_used.length, 0), notes_where_one_was_used: recs.filter((r) => r.candidates.sideways_used.length).length, used_list: recs.filter((r) => r.candidates.sideways_used.length).map((r) => `${r.note}: ${r.candidates.sideways_used.map((id) => JSON.stringify(nameOf(id))).join(", ")}`) },
  };

  // ---- third round: subclass admission and the tree the run ended with ----
  const reqs = G.class_requests.filter((q) => !subset || subset.includes(q.note));
  const grown = treeClasses.filter((c) => !start.includes(c.name));
  const members = (n) => G.instances.filter((i) => !i.merged_into && i.classes.includes(n)).length;
  const depth = depths(treeClasses);
  const toFind = HAND.filter((h) => !start.includes(h.name));
  const counterparts = (h) => grown.filter((c) => handOf(c.name) === h);
  const admission = {
    requests: reqs.length,
    admitted: reqs.filter((q) => q.outcome === "admitted").length,
    use_existing: reqs.filter((q) => q.outcome === "use existing").length,
    refused: reqs.filter((q) => String(q.outcome).startsWith("refused") && q.outcome !== "refused by code").length,
    refused_by_code: reqs.filter((q) => q.outcome === "refused by code").length,
    of_those_the_name_was_already_a_class: reqs.filter((q) => q.outcome === "refused by code" && /already exists/.test(q.why ?? "")).length,
    instances_moved_down: reqs.reduce((s, q) => s + q.moved.length, 0),
    classes_at_the_start: start.length, classes_at_the_end: treeClasses.length, grown: grown.length,
    deepest: Math.max(...depth.values()),
    grown_classes_with_one_instance_or_none: grown.filter((c) => members(c.name) <= 1).map((c) => `${c.name} (${members(c.name)})`),
    classes_with_one_instance_or_none: treeClasses.filter((c) => members(c.name) <= 1).length,
    classes_with_more_than_one_parent: treeClasses.filter((c) => c.parents.length > 1).map((c) => `${c.name}: ${c.parents.join(" + ")}`),
    requests_list: reqs.map((q) => `${q.note}: ${JSON.stringify(q.name)} under ${q.parents.join(" + ") || "?"}, for ${JSON.stringify(inst.get(q.node)?.names[0] ?? q.node)}: ${q.outcome}${q.class && q.class !== q.name ? ` -> ${q.class}` : ""}${q.moved.length ? `; moved down ${q.moved.map((id) => JSON.stringify(nameOf(id))).join(", ")}` : ""}. Members: ${JSON.stringify(q.description)}. Why: ${JSON.stringify(q.why)}`),
  };
  const tree = {
    lines: printTree({ classes: treeClasses, start, instances: G.instances, match }),
    hand_classes_to_find: toFind.length,
    hand_classes_with_a_grown_counterpart: toFind.filter((h) => counterparts(h.name).length).length,
    hand_classes_with_none: toFind.filter((h) => !counterparts(h.name).length).map((h) => h.name),
    grown_classes_with_no_counterpart: grown.filter((c) => !handOf(c.name)).map((c) => `${c.name} under ${c.parents.join(" + ")} (${members(c.name)} instances): ${c.description}`),
    two_grown_classes_for_one_hand_class: toFind.filter((h) => counterparts(h.name).length > 1).map((h) => `${h.name}: ${counterparts(h.name).map((c) => `${c.name} (by ${match.get(c.name).by})`).join(", ")}`),
    counterparts: grown.filter((c) => handOf(c.name)).map((c) => `${c.name} -> ${handOf(c.name)} (by ${match.get(c.name).by})`),
  };

  // ---- third round: receipts filed on a named node, by whether the row written is of the node's own class ----
  const classOfTable = (t) => LEAF[String(t).replace(/^dbo_/, "").toLowerCase()];
  // "of the node's own class": the node's class is the row's class, a grown subclass of it, or a class above it
  const isOf = (i, hand) => i.classes.some((c) => (handOf(c) ?? c) === hand || upOf(c).some((x) => (handOf(x) ?? x) === hand) || ancestorsOf(hand).includes(handOf(c) ?? c));
  const onNode = allReceipts.filter((x) => x.filed_by === "node" && x.key !== null && x.key !== undefined);
  const otherClass = onNode.filter((x) => !isOf(finalOf(x.attached), classOfTable(x.table)));
  const holderOf = (x) => G.instances.find((i) => !i.merged_into && resolved(i).includes(rowId(x.table, x.key))) ?? null;
  const relatedTo = (p, q) => G.relations.some((r) => (r.a === p && r.b === q) || (r.a === q && r.b === p));
  const receiptLine = (x) => { const n = finalOf(x.attached); const h = holderOf(x); return `${x.note}: ${x.kind} ${x.table} ${x.key}, filed on ${JSON.stringify(n.names[0])} (${n.classes.join(", ")}): ${h ? (h.id === n.id ? "the node's own row" : `the row's node is ${JSON.stringify(h.names[0])}, ${relatedTo(h.id, n.id) ? "related to it" : "not related to it"}`) : "no node stands for that row"}`; };
  const receiptsByClass = {
    filed_on_a_named_node: onNode.length,
    a_row_of_the_nodes_own_class: onNode.length - otherClass.length,
    of_those_the_node_is_tied_to_that_row: onNode.filter((x) => !otherClass.includes(x) && x.its_row).length,
    a_row_of_another_class: otherClass.length,
    another_class_and_no_node_for_the_row: otherClass.filter((x) => !holderOf(x)).length,
    another_class_and_the_rows_node_is_related_to_it: otherClass.filter((x) => holderOf(x) && relatedTo(holderOf(x).id, finalOf(x.attached).id)).length,
    another_class_and_the_rows_node_is_not_related_to_it: otherClass.filter((x) => holderOf(x) && !relatedTo(holderOf(x).id, finalOf(x.attached).id)).length,
    list: onNode.map((x) => `${receiptLine(x)}${otherClass.includes(x) ? " [ANOTHER CLASS]" : ""}`),
  };

  // ---- fourth round: oracle flagging node by node, among the new nodes that have a row ----
  const cats = () => ({ right: 0, wrong: 0, none: 0 });
  const flagging = { with_a_row: 0, ...cats(), right_with_a_wrong_one_too: 0, wrong_oracle_relationships: 0, by_class_evidence: cats(), by_score: cats(), by_class_node: cats(), by_class_node_score: cats(), wrong_list: [], none_list: [], calls_the_applied_setting_needed: recs.reduce((s, r) => s + (r.scoring.calls_the_applied_setting_needed ?? r.scoring.calls), 0), calls_made: recs.reduce((s, r) => s + r.scoring.calls, 0) };
  // the two evidence settings, paired on every new node (round four's runs log both)
  const set = (x) => [...x.related].sort().join(" + ") || "none";
  const paired = { logged: false, nodes: 0, evidence_points_to_more_than_one_oracle: 0, differ: 0, with_a_row: 0, differ_with_a_row: 0, only_r3_right: 0, only_one_right: 0, neither_right: 0, r3_right: 0, one_right: 0, differ_without_a_row: [], list: [] };
  for (const r of recs) for (const n of r.scoring.nodes) {
    if (n.reflag) continue;
    const lab = labels.get(finalOf(n.id).id);
    const row = lab.row ?? null;
    const truth = row ? oracleOfRow(row) : null;
    const how = `${n.scores ? `scores ${Object.entries(n.scores).map(([o, s]) => `${o} ${s}`).join(", ")}` : "no call"}; evidence ${Object.entries(n.evidence ?? {}).map(([o, s]) => `${o} ${s}`).join(", ")}`;
    if (row) {
      const cat = n.related_to.includes(truth) ? "right" : n.related_to.length ? "wrong" : "none";
      flagging.with_a_row++;
      flagging[cat]++;
      (flagging[n.by === "class evidence" ? "by_class_evidence" : n.by === "class node" ? "by_class_node" : n.by === "class node, score" ? "by_class_node_score" : "by_score"] ??= { right: 0, wrong: 0, none: 0 })[cat]++;
      const extra = n.related_to.filter((o) => o !== truth).length;
      flagging.wrong_oracle_relationships += extra;
      if (cat === "right" && extra) flagging.right_with_a_wrong_one_too++;
      if (cat !== "right") flagging[`${cat}_list`].push(`${r.note} ${JSON.stringify(n.name)} (${n.classes.join(", ")}): flagged ${set({ related: n.related_to })} by ${n.by}; true ${truth}; ${how}`);
    }
    if (!n.r3 || !n.one) continue;
    paired.logged = true;
    paired.nodes++;
    if ((n.oracles_the_evidence_points_to ?? 0) > 1) paired.evidence_points_to_more_than_one_oracle++;
    const differ = set(n.r3) !== set(n.one);
    if (differ) paired.differ++;
    const exactly = (x) => x.related.length === 1 && x.related[0] === truth;
    if (row) {
      paired.with_a_row++;
      if (exactly(n.r3)) paired.r3_right++;
      if (exactly(n.one)) paired.one_right++;
      if (differ) (paired.differ_with_a_row++, paired[exactly(n.r3) && !exactly(n.one) ? "only_r3_right" : exactly(n.one) && !exactly(n.r3) ? "only_one_right" : "neither_right"]++);
    }
    if (differ) (row ? paired.list : paired.differ_without_a_row).push(`${r.note} ${JSON.stringify(n.name)} (${n.classes.join(", ")}; ${lab.label}${truth ? `, true ${truth}` : ""}): r3 -> ${set(n.r3)}; one -> ${set(n.one)}; applied ${n.applied}; ${how}`);
  }

  // ---- fourth round: class placement against the key frozen before the runs ----
  const accept = (ACCEPTED[R.arm] ?? ACCEPTED.hand).tables;
  const rootsOfTree = treeClasses.filter((c) => !c.parents.length).map((c) => c.name);
  const acceptedFor = (row) => accept[Object.keys(accept).find((t) => t.toLowerCase() === tableOfRow(row))] ?? [];
  const placed = live.filter((i) => labels.get(i.id).row);
  const underAccepted = (i) => { const okc = acceptedFor(labels.get(i.id).row); return i.classes.some((c) => okc.includes(c) || (!start.includes(c) && upOf(c).some((x) => okc.includes(x)))); };
  const placement = {
    nodes_with_a_row: placed.length,
    under_an_accepted_class: placed.filter(underAccepted).length,
    not_under_one: placed.filter((i) => !underAccepted(i)).map((i) => `${JSON.stringify(i.names[0])} is under ${i.classes.join(", ")}; its row ${labels.get(i.id).row} wants ${acceptedFor(labels.get(i.id).row).join(" or ")}`),
    nodes: live.length,
    nodes_at_a_root: live.filter((i) => i.classes.some((c) => rootsOfTree.includes(c))).length,
    nodes_with_a_row_at_a_root: placed.filter((i) => i.classes.some((c) => rootsOfTree.includes(c))).length,
    classes_per_node: Number(mean(live.map((i) => i.classes.length)).toFixed(2)),
    nodes_with_more_than_one_class: live.filter((i) => i.classes.length > 1).length,
    by_class: Object.fromEntries(treeClasses.map((c) => [c.name, live.filter((i) => i.classes.includes(c.name)).length])),
  };

  // ---- fourth round: the load on the worker, and where the time goes ----
  const shown = recs.map((r) => r.candidates.direct.length + r.candidates.sideways.length);
  const third = (xs, k) => xs.slice(Math.floor((k * xs.length) / 3), Math.floor(((k + 1) * xs.length) / 3));
  const stat = (xs) => `${median(xs)}; ${xs.length ? Math.max(...xs) : 0}`;
  const load = {
    candidate_classes: stat(recs.map((r) => r.candidates.classes.length)),
    candidate_instances: stat(shown),
    candidate_instances_median_by_third: [0, 1, 2].map((k) => median(third(shown, k))).join(" / "),
    worker_input_tokens: `${median(recs.map((r) => r.worker.tokens.in))}; ${Math.max(...recs.map((r) => r.worker.tokens.in))}; ${Math.round(mean(recs.map((r) => r.worker.tokens.in)))}`,
    worker_input_tokens_median_by_third: [0, 1, 2].map((k) => median(third(recs.map((r) => r.worker.tokens.in), k))).join(" / "),
    seconds: Object.fromEntries([["descent", (r) => r.descent.wall_ms], ["worker", (r) => r.worker.ms], ["flagging", (r) => r.scoring.wall_ms], ["caller", (r) => r.caller.ms], ["whole note", (r) => r.ms]].map(([k, f]) => [k, `${r1(mean(recs.map(f)) / 1000)} (${r1(median(recs.map(f)) / 1000)})`])),
    notes_where_the_worker_made_no_call: recs.filter((r) => !r.worker.calls.length).map((r) => r.note),
    notes_where_the_caller_made_no_call: recs.filter((r) => !r.caller.calls.length).length,
  };

  // ---- fifth and sixth rounds: search, recall, seeding, and the load counted per request ----
  const r5run = recs.length > 0 && recs.every((r) => r.shown);
  const searchRun = r5run && R.rank !== "full";
  const SEARCH = ["graph_search_instances", "graph_list_instances", "graph_get_instance"];
  const sectionNo = (id) => Number(String(id).slice(1));
  const perNote = (t) => recs.map((r) => r.worker.calls.filter((c) => c.tool === t).length);
  const sum = (xs) => xs.reduce((a, b) => a + b, 0);
  const unsearched = [];
  let madeByWorker = 0;
  for (const r of recs) {
    const texts = [];
    for (const c of r.worker.calls) {
      if (c.tool === "graph_search_instances") texts.push(String(c.args?.text ?? ""));
      if (c.tool === "graph_new_instance" && !c.error) {
        madeByWorker++;
        const nm = String(c.args?.name ?? "");
        if (!texts.some((t) => nameMatch(t, nm))) unsearched.push(`${r.note}: ${JSON.stringify(nm)}${texts.length ? ` (searched for ${texts.map((t) => JSON.stringify(t)).join(", ")})` : " (no search in the note)"}`);
      }
    }
  }
  const search = searchRun ? { by_tool: Object.fromEntries(SEARCH.map((t) => { const xs = perNote(t); return [t, { total: sum(xs), median: median(xs), largest: Math.max(...xs), notes_with_none: xs.filter((x) => !x).length }]; })), notes_with_none_of_the_three: recs.filter((r) => !r.worker.calls.some((c) => SEARCH.includes(c.tool))).length, nodes_made: madeByWorker, made_with_no_search_for_the_name: unsearched } : null;
  // recall: every expected link to a row that already had a node when the note arrived (a seeded node, or a node made
  // in an earlier note, whose label is that row). (a) in context: an example (rounds five and six), the candidate list
  // (round four, and round six's "full"); (b) returned by a search or a list; (c) never shown. Linked: the worker
  // linked one of those nodes. A new node instead: the worker made a node whose label is that row.
  const recall = Object.fromEntries(["a", "b", "c"].map((x) => [x, { links: 0, linked: 0, new_node_instead: 0, neither: 0, list: [] }]));
  const ranks = { searches: 0, plain: { first: 0, top3: 0, top10: 0, left_out: 0 }, jev: { first: 0, top3: 0, top10: 0, left_out: 0 }, list: [] };
  const bucket = (k, i) => (i === 0 ? (k.first++, k.top3++, k.top10++) : i > 0 && i < 3 ? (k.top3++, k.top10++) : i >= 3 && i < 10 ? k.top10++ : k.left_out++);
  for (const r of recs) {
    const k = keyOf.get(r.note);
    if (!k?.labelled) continue;
    const si = sectionNo(sectionOf.get(r.note)?.id);
    for (const w of k.expected_links.filter(isKey)) {
      const want = expRow(w);
      const existing = G.instances.filter((i) => (i.made_by === "seed" || i.made_by === "exploration" || sectionNo(i.made_in) < si) && labels.get(finalOf(i.id)?.id)?.row === want);
      if (!existing.length) continue;
      const ids = new Set(existing.map((i) => i.id));
      const fin = new Set(existing.map((i) => finalOf(i.id).id));
      const hit = (id) => ids.has(id) || fin.has(finalOf(id)?.id);
      const inContext = r5run && R.rank !== "full" ? r.shown.examples.some(hit) : [...r.candidates.direct, ...r.candidates.sideways].some(hit);
      const byCalls = searchRun && [...r.shown.search, ...r.shown.list].some(hit);
      const cat = inContext ? "a" : byCalls ? "b" : "c";
      const linked = r.matched.some(hit);
      const instead = !linked && r.made.some((id) => labels.get(finalOf(id)?.id)?.row === want);
      const x = recall[cat];
      x.links++;
      if (linked) x.linked++;
      else if (instead) x.new_node_instead++;
      else x.neither++;
      if (!linked) x.list.push(`${r.note}: ${w} (existing ${existing.slice(0, 3).map((i) => `${i.id} ${JSON.stringify(i.names.at(-1))}`).join(", ")}): ${instead ? "a new node made instead" : "not linked"}${searchRun && cat !== "a" ? `; searches: ${r.worker.calls.filter((c) => c.tool === "graph_search_instances").map((c) => JSON.stringify(c.args?.text ?? "")).join(", ") || "none"}` : ""}`);
      // the right node's rank in both orders, in every search of the note that gathered it (its first 30 by code)
      for (const q of r.searches ?? []) {
        const pi = q.plain.findIndex(hit);
        if (pi < 0) continue;
        const ji = q.jev ? q.jev.findIndex((y) => hit(y.id)) : -1;
        ranks.searches++;
        bucket(ranks.plain, pi);
        if (q.jev) bucket(ranks.jev, ji);
        ranks.list.push(`${r.note} ${w}: search ${JSON.stringify(q.text)}${q.class ? ` in ${q.class}` : ""} (${q.matches} matches): plain rank ${pi + 1}, jev rank ${q.jev ? ji + 1 : "-"}${q.jev ? ` (p ${q.jev[ji]?.p})` : ""}${r.matched.some(hit) ? "; linked" : ""}`);
      }
    }
  }
  // seeding: duplicates, and links to seeded nodes the key does not expect
  const rowOfLive = (id) => labels.get(id)?.row ?? null;
  const dups = duplicates({ instances: G.instances.filter((i) => !subset || i.made_by === "seed" || i.made_by === "exploration" || subset.includes(noteOfSection.get(i.made_in))), rowOf: rowOfLive, finalOf: (id) => finalOf(id) });
  const sl = seedLinks({ sections: recs.map((r) => ({ note: r.note, nodes: (sectionOf.get(r.note)?.about ?? []).filter((a) => a.instance).map((a) => finalOf(a.instance)) })), expected: (note) => (keyOf.get(note)?.labelled ? keyOf.get(note).expected_links.filter(isKey).map(expRow) : null) ?? [], rowsOfNode: (n) => resolved(n), tableOf: tableOfRow });
  const seeding = { seeded: G.instances.filter((i) => i.made_by === "seed" || i.made_by === "exploration").length, duplicates: dups.length, duplicates_of_a_seeded_node: dups.filter((d) => d.older_seeded).length, duplicates_list: dups.map((d) => `${JSON.stringify(d.name)} ${d.id} (${d.row}) after ${d.older}${d.older_seeded ? " (seeded)" : ""}${d.merged ? ", merged into it by a key" : ""}`), links_to_an_unexpected_seeded_node: sl.all.length, of_them_in_an_expected_table: sl.in_an_expected_table.length, unexpected_seeded_list: sl.all, unwanted_by_ruling: live.filter((i) => i.made_by !== "seed" && i.made_by !== "exploration" && labels.get(i.id).label === "unwanted" && !labels.get(i.id).row).length };
  const largest = recs.map((r) => (r.worker.request_tokens?.length ? Math.max(...r.worker.request_tokens) : null));
  const loggedLargest = largest.every((x) => x !== null);
  const rankMs = recs.map((r) => r.ranking?.ms ?? 0);
  const load5 = {
    pool: stat(recs.map((r) => r.pool ?? r.candidates.direct.length + r.candidates.sideways.length)),
    pool_by_third: [0, 1, 2].map((k) => median(third(recs.map((r) => r.pool ?? r.candidates.direct.length + r.candidates.sideways.length), k))).join(" / "),
    examples: r5run && R.rank !== "full" ? stat(recs.map((r) => r.shown.examples.length)) : "(every candidate shown)",
    turns: stat(recs.map((r) => r.worker.turns)),
    turns_by_third: [0, 1, 2].map((k) => median(third(recs.map((r) => r.worker.turns), k))).join(" / "),
    tokens_summed: stat(recs.map((r) => r.worker.tokens.in)),
    tokens_summed_by_third: [0, 1, 2].map((k) => median(third(recs.map((r) => r.worker.tokens.in), k))).join(" / "),
    largest_request: loggedLargest ? stat(largest) : "not logged",
    largest_request_by_third: loggedLargest ? [0, 1, 2].map((k) => median(third(largest, k))).join(" / ") : "not logged",
    first_message_chars_by_third: [0, 1, 2].map((k) => median(third(recs.map((r) => r.worker.prompt_chars), k))).join(" / "),
    worker_model_calls_per_note: r1(mean(recs.map((r) => r.worker.model_calls))),
    ranking_seconds: `${r1(mean(rankMs) / 1000)} (${r1(median(rankMs) / 1000)})`,
    worker_seconds_without_ranking: `${r1(mean(recs.map((r, k) => r.worker.ms - rankMs[k])) / 1000)} (${r1(median(recs.map((r, k) => r.worker.ms - rankMs[k])) / 1000)})`,
    ranking_calls_per_note: r1(mean(recs.map((r) => r.ranking?.calls ?? 0))),
    ranking_failed: recs.reduce((a, r) => a + (r.ranking?.failed ?? 0), 0),
    refused_by_code: recs.reduce((s2, r) => s2 + r.worker.calls.filter((c) => c.error).length, 0),
    refused_by_code_by_tool: recs.flatMap((r) => r.worker.calls.filter((c) => c.error)).reduce((m, c) => ((m[c.tool] = (m[c.tool] ?? 0) + 1), m), {}),
    out_of_turns: recs.filter((r) => r.worker.stopped && /no answer within/.test(r.worker.stopped)).map((r) => `${r.note}: ${r.worker.stopped}`),
    model_failed: recs.filter((r) => r.worker.stopped && /model failed/.test(r.worker.stopped)).map((r) => `${r.note}: ${r.worker.stopped}`),
    spend: { jev: Number(recs.reduce((s2, r) => s2 + r.descent.cost + r.scoring.cost + (r.ranking?.cost ?? 0), 0).toFixed(4)), jev_ranking: Number(recs.reduce((s2, r) => s2 + (r.ranking?.cost ?? 0), 0).toFixed(4)) },
  };

  // ---- seventh round ----
  const acceptFor = (table) => { const t = String(table).replace(/^dbo_/, "").toLowerCase(); return ACCEPTED.hand.tables[Object.keys(ACCEPTED.hand.tables).find((x) => x.toLowerCase() === t)] ?? []; };
  const truthOf = (id) => { const row = labels.get(finalOf(id)?.id)?.row; return row ? oracleOfRow(row) : null; };
  // B. re-flagging: nodes a note matched that had no oracle relationship, scored again as a new node is
  const rf = recs.flatMap((r) => r.scoring.nodes.filter((n) => n.reflag).map((n) => ({ ...n, note: r.note })));
  const reflag = { scored: rf.length, flagged: rf.filter((n) => n.related_to.length).length, with_a_row: rf.filter((n) => truthOf(n.id)).length, right: rf.filter((n) => truthOf(n.id) && n.related_to.includes(truthOf(n.id))).length, wrong: rf.filter((n) => truthOf(n.id) && n.related_to.length && !n.related_to.includes(truthOf(n.id))).length, list: rf.map((n) => `${n.note} ${JSON.stringify(n.name)} (${n.classes.join(", ")}): ${n.related_to.join(", ") || "none"} by ${n.by}; true ${truthOf(n.id) ?? "no row"}`), unflagged_with_a_row_at_the_end: live.filter((i) => i.made_by !== "seed" && i.made_by !== "exploration" && labels.get(i.id).row && !i.relationships.length).map((i) => `${JSON.stringify(i.names[0])} (${i.classes.join(", ")}; ${labels.get(i.id).row})`) };
  // C. the reply and the caller
  const relCounts = recs.map((r) => r.reply_relationships ?? r.reply.nodes.reduce((x, n) => x + (n.stated?.length ?? 0), 0));
  const replyC = { relationships_listed: stat(relCounts), notes_with_one: relCounts.filter(Boolean).length, settle_calls: recs.reduce((x, r) => x + r.caller.calls.filter((c) => c.tool === "graph_settle").length, 0) };
  // D. the key check (refusals judged by the key) and nodes tied to a key that is no row or a row of another class
  const kr = (G.key_refusals ?? []).filter((x) => !subset || subset.includes(x.note));
  const judgeRefusal = (x) => { const offered = rowId(x.offered.table, x.offered.key); const own = labels.get(finalOf(x.node)?.id)?.row ?? null; if (own && own === offered) return "wrong (the read was the node's own row)"; return x.classes.some((c) => acceptFor(x.offered.table).includes(c)) ? "wrong (the node's class is accepted for that table)" : "right"; };
  const badKey = live.filter((i) => i.made_by !== "seed" && i.made_by !== "exploration" && resolved(i).some((row) => !rowKeys.has(row) || !i.classes.some((c) => acceptFor(tableOfRow(row)).includes(c) || (!LEAF[tableOfRow(row)] && false))));
  const badIds = new Set(badKey.map((i) => i.id));
  let wrongFromBad = 0;
  for (const r of recs) { const k = keyOf.get(r.note); if (!k?.labelled) continue; const want = k.expected_links.filter(isKey).map(expRow); for (const a of (sectionOf.get(r.note)?.about ?? []).filter((x) => x.instance)) { const i = finalOf(a.instance); for (const row of resolved(i)) if (badIds.has(i.id) && want.some((x) => tableOfRow(x) === tableOfRow(row) && x !== row) && !want.includes(row)) wrongFromBad++; } }
  const keyCheck = { refused: kr.length, right: kr.filter((x) => judgeRefusal(x) === "right").length, list: kr.map((x) => `${x.note}: ${JSON.stringify(x.name)} (${x.classes.join(", ")}) offered ${x.offered.table} ${x.offered.key}; class tied in ${x.class_tables.join(", ")}: ${judgeRefusal(x)}`), tied_to_no_row_or_another_class: badKey.map((i) => `${JSON.stringify(i.names[0])} (${i.classes.join(", ")}) tied to ${resolved(i).join(", ")}`), wrong_row_links_from_them: wrongFromBad };
  // E. same name: marks, settling, and the Diep links (NGUD expected; NGDT is the other Diep Nguyen)
  const amb = (G.ambiguities ?? []).filter((x) => !subset || subset.includes(x.note));
  const expectedOf = (note) => (keyOf.get(note)?.labelled ? keyOf.get(note).expected_links.filter(isKey).map(expRow) : []);
  const ambRight = (x, id) => { const row = labels.get(finalOf(id)?.id)?.row; return row && expectedOf(x.note).includes(row); };
  const nm = (id) => inst.get(id)?.names.at(-1) ?? id;
  let diepRight = 0; let diepWrong = 0; let diepExpected = 0;
  for (const r of recs) { if (!expectedOf(r.note).includes("employee:ngud")) continue; diepExpected++; const about = (sectionOf.get(r.note)?.about ?? []).filter((x) => x.instance).map((x) => finalOf(x.instance)); if (about.some((i) => resolved(i).includes("employee:ngud") || labels.get(i.id)?.row === "employee:ngud")) diepRight++; if (about.some((i) => resolved(i).includes("employee:ngdt"))) diepWrong++; }
  const sameName = { setting: R.same_name ?? null, marked: amb.length, settled: amb.filter((x) => x.settled).length, settled_right: amb.filter((x) => x.settled && ambRight(x, x.settled.to)).length, settled_moved: amb.filter((x) => x.settled?.moved).length, unsettled_right: amb.filter((x) => !x.settled && ambRight(x, x.node)).length, diep_expected: diepExpected, diep_right: diepRight, diep_wrong: diepWrong, list: amb.map((x) => `${x.note}: ${JSON.stringify(nm(x.node))} ${x.node} [${labels.get(finalOf(x.node)?.id)?.row ?? "no row"}] vs ${x.others.map((o) => `${JSON.stringify(nm(o))} ${o} [${labels.get(finalOf(o)?.id)?.row ?? "no row"}]`).join(", ")}: ${x.settled ? `settled to ${x.settled.to}${x.settled.moved ? " (moved)" : ""}, ${ambRight(x, x.settled.to) ? "right" : "not the expected row"}` : `not settled, ${ambRight(x, x.node) ? "the link is right" : "the link is not the expected row"}`}`) };

  // where the frozen recurring names of tree-pass landed: every live node whose name's compact form contains an item
  const RECUR = JSON.parse(readFileSync(new URL("../tree-pass/frozen.json", HERE), "utf8")).scoring.recurring_unplaced["instances (an instance matches when the compact form of one of its names contains the item)"].map((x) => compact(x));
  const recurring = live.filter((i) => i.names.some((n) => RECUR.some((it) => compact(n).includes(it)))).map((i) => `${JSON.stringify(i.names[0])} under ${i.classes.join(", ")} (${labels.get(i.id)?.label})`);
  const withKey = recs.filter((r) => keyOf.get(r.note)?.expected_classes.length);
  return {
    recurring,
    reflag, replyC, keyCheck, sameName,
    search, recall, ranks, seeding, load5, rank: R.rank ?? null,
    evidence_rule: R.evidence_rule ?? "r3", round: R.round ?? (ROUND_THREE.includes(name) ? 3 : 4), flagging, paired, placement, load,
    name, subset: subset ? "first 22" : null, finished: R.finished, records: recs.length, oracle_scoring: R.oracle_scoring,
    arm: R.arm, links, instances, scoring, views, signals, rows, pruning, worker, caller, admitter, relations, admission, tree, receipts_by_class: receiptsByClass,
    descent: { calls: descentCalls, per_record: r1(descentCalls / recs.length), wall_ms_mean: Math.round(mean(recs.map((r) => r.descent.wall_ms))), cost: Number(recs.reduce((s, r) => s + r.descent.cost, 0).toFixed(5)), all_expected_classes_reached: withKey.filter((r) => keyOf.get(r.note).expected_classes.every((alts) => alts.some((c) => r.descent.reached.some((x) => (handOf(x) ?? x) === c)))).length, with_key: withKey.length, classes_reached_mean: r1(mean(recs.map((r) => r.descent.reached.length))) },
    jev_calls_per_record: r1((descentCalls + sc.calls) / recs.length),
    glm_calls_per_record: r1((worker.model_calls + caller.model_calls + admitter.model_calls) / recs.length),
    glm_tokens: { in: glmIn + admitter.tokens.in, out: glmOut + admitter.tokens.out }, glm_cost_list_price: Number((((glmIn + admitter.tokens.in) * PRICE.in + (glmOut + admitter.tokens.out) * PRICE.out) / 1e6).toFixed(4)),
    seconds_per_record: r1(mean(recs.map((r) => r.ms / 1000))), minutes: r1(recs.reduce((s, r) => s + r.ms, 0) / 60000),
    rules_broken: recs.flatMap((r) => r.rules_broken),
    sections_with_no_relationship: recs.filter((r) => !(sectionOf.get(r.note)?.about ?? []).length).length,
  };
}

const have = (n) => existsSync(new URL(`${dirOf(n)}/${n}/results.json`, HERE));
// --runs a,b scores other runs (a plumbing check on made-up notes) into runs/check-summary.*; the default is round
// four's six runs and, beside them, round three's four
const only = typeof args().runs === "string" ? args().runs.split(",") : null;
const OUT = only ? "check-summary" : "R1-summary";
const B = (only ?? ["nocap-1", "nocap-2", "combo-1", "combo-2", "A-1", "A-2", "B-1", "B-2", "C-1", "C-2"]).filter(have);
const cols = B.map((n) => ({ label: ROUND_SIX.includes(n) ? `${n} (round six)` : ROUND_THREE.includes(n) ? `${n} (round three)` : ROUND_FOUR.includes(n) ? `${n} (round four)` : ROUND_FIVE.includes(n) ? `${n} (round five, unseeded)` : n, s: scoreRun(n), first22: only ? null : scoreRun(n, FIRST22) }));
const R4 = [];
R4.push(`| | ${cols.map((c) => c.label).join(" | ")} |`, `|---|${cols.map(() => "--:").join("|")}|`);
const row4 = (label, f) => R4.push(`| ${label} | ${cols.map((c) => f(c.s)).join(" | ")} |`);
const three = (x) => `${x.right} / ${x.wrong} / ${x.none}`;
row4("Tree; evidence rule applied", (s) => `${s.arm}; ${s.evidence_rule}`);
row4("Expected links made, of 82", (s) => s.links.found);
row4("of them the name-only expectations met, of the five", (s) => `${s.links.by_name_only_expectations - s.links.missing.filter((x) => !isKey(x.split(": ").slice(1).join(": "))).length} of ${s.links.by_name_only_expectations}`);
row4("Links to a wrong row; two nodes for one row", (s) => `${s.links.wrong.length}; ${s.instances.two_nodes_one_row.length}`);
row4("Nodes made; unwanted; unlabelled", (s) => `${s.instances.made}; ${s.instances.labels.unwanted}; ${s.instances.labels.unlabelled}`);
row4("New nodes with a row: flagged to the right oracle / to a wrong one only / to none", (s) => `${three(s.flagging)} of ${s.flagging.with_a_row}`);
row4("the same, decided by class evidence", (s) => three(s.flagging.by_class_evidence));
row4("the same, decided by the score", (s) => three(s.flagging.by_score));
row4("the same, decided by the class node (one oracle, by code)", (s) => three(s.flagging.by_class_node ?? { right: 0, wrong: 0, none: 0 }));
row4("the same, decided by the class node's oracles and the score (several oracles)", (s) => three(s.flagging.by_class_node_score ?? { right: 0, wrong: 0, none: 0 }));
row4("Wrong-oracle relationships on those nodes; right with a wrong one too", (s) => `${s.flagging.wrong_oracle_relationships}; ${s.flagging.right_with_a_wrong_one_too}`);
row4("Jev scoring calls a note the applied setting needed; made in all (the rest are for the other setting)", (s) => `${r1(s.flagging.calls_the_applied_setting_needed / s.records)}; ${r1(s.flagging.calls_made / s.records)}`);
row4("Paired: new nodes; class evidence pointing to more than one oracle; where the two settings differ", (s) => (s.paired.logged ? `${s.paired.nodes}; ${s.paired.evidence_points_to_more_than_one_oracle}; ${s.paired.differ}` : "not logged"));
row4("Paired, nodes with a row: exactly right under r3 / under one", (s) => (s.paired.logged ? `${s.paired.r3_right} / ${s.paired.one_right} of ${s.paired.with_a_row}` : "not logged"));
row4("Paired, nodes with a row where they differ: only r3 right / only one right / neither", (s) => (s.paired.logged ? `${s.paired.only_r3_right} / ${s.paired.only_one_right} / ${s.paired.neither_right} of ${s.paired.differ_with_a_row}` : "not logged"));
row4("Nodes with a row under an accepted class", (s) => `${s.placement.under_an_accepted_class} of ${s.placement.nodes_with_a_row}`);
row4("Nodes sitting at a root: all nodes; nodes with a row", (s) => `${s.placement.nodes_at_a_root} of ${s.placement.nodes}; ${s.placement.nodes_with_a_row_at_a_root} of ${s.placement.nodes_with_a_row}`);
row4("Classes a node; nodes with more than one class", (s) => `${s.placement.classes_per_node}; ${s.placement.nodes_with_more_than_one_class}`);
row4("Candidate classes shown a note: median; largest", (s) => s.load.candidate_classes);
row4("Candidate instances shown a note: median; largest", (s) => s.load.candidate_instances);
row4("Candidate instances, median in the first / middle / last third of the notes", (s) => s.load.candidate_instances_median_by_third);
row4("Worker input tokens a note: median; largest; mean", (s) => s.load.worker_input_tokens);
row4("Worker input tokens, median in the first / middle / last third", (s) => s.load.worker_input_tokens_median_by_third);
for (const step of ["descent", "worker", "flagging", "caller", "whole note"]) row4(`Seconds a note, ${step}: mean (median)`, (s) => s.load.seconds[step]);
row4("Worker calls the code refused; malformed; out of turns", (s) => `${s.worker.graph_refusals}; ${s.worker.malformed}; ${s.worker.out_of_turns}`);
row4("Notes where the worker made no call", (s) => s.load.notes_where_the_worker_made_no_call.length);
row4("Caller calls refused: on the sources; on the graph", (s) => `${s.caller.source_refusals}; ${s.caller.graph_refusals}`);
row4("Receipts posted; keys set by a receipt; unattached at the end", (s) => `${s.signals.receipts_posted}; ${s.instances.keys_from_a_receipt}; ${s.signals.receipts_unattached_at_the_end}`);
row4("Relationships between instances stated", (s) => s.relations.stated);
const R5 = [];
R5.push(`| | ${cols.map((c) => c.label).join(" | ")} |`, `|---|${cols.map(() => "--:").join("|")}|`);
const row5 = (label, f) => R5.push(`| ${label} | ${cols.map((c) => f(c.s)).join(" | ")} |`);
const na = (s, f) => (s.search ? f(s) : "-");
row5("Arm; nodes seeded", (s) => `${s.rank ?? "(round five)"}; ${s.instances.seeded}`);
row5("**1.** Expected links made, of 82 (the five name-only ones counted)", (s) => s.links.found);
row5("Expected links made by key or by the name labels, of 82", (s) => s.links.found_by_key_or_name ?? 0);
row5("Caller's graph calls a note; its seconds a note, mean", (s) => `${r1(s.caller.graph_calls / s.records)}; ${s.load.seconds.caller}`);
row5("Pre-built nodes (explored, or seeded)", (s) => s.instances.seeded);
row5("Links to a wrong row (of them to a seeded node)", (s) => `${s.links.wrong.length} (${s.links.wrong_to_a_seeded_node ?? 0})`);
row5("Links to a seeded node the key does not expect for the note (of them in a table the note expects)", (s) => `${s.seeding.links_to_an_unexpected_seeded_node} (${s.seeding.of_them_in_an_expected_table})`);
row5("Duplicates (a worker's node for a row an older node stands for; of them of a seeded node)", (s) => `${s.seeding.duplicates} (${s.seeding.duplicates_of_a_seeded_node})`);
row5("Nodes the worker made; unwanted (by ruling); unlabelled", (s) => `${s.instances.made}; ${s.seeding.unwanted_by_ruling}; ${s.instances.labels.unlabelled}`);
for (const [k, label] of [["a", "(a) in context (an example; for full and round four, the candidate list)"], ["b", "(b) returned by a search or a list"], ["c", "(c) never shown"]]) row5(`**2.** Expected links to an existing node, ${label}: links; linked / a new node instead / neither`, (s) => `${s.recall[k].links}; ${s.recall[k].linked} / ${s.recall[k].new_node_instead} / ${s.recall[k].neither}`);
row5("Searches that gathered the right node (its first 30 by code)", (s) => (s.search ? s.ranks.searches : "-"));
row5("plain order: first / top 3 / top 10 / left out of the 10", (s) => (s.search ? `${s.ranks.plain.first} / ${s.ranks.plain.top3} / ${s.ranks.plain.top10} / ${s.ranks.plain.left_out}` : "-"));
row5("jev order: first / top 3 / top 10 / left out of the 10", (s) => (s.search && s.ranks.searches ? `${s.ranks.jev.first} / ${s.ranks.jev.top3} / ${s.ranks.jev.top10} / ${s.ranks.jev.left_out}` : "-"));
for (const t of ["graph_search_instances", "graph_list_instances", "graph_get_instance"]) row5(`**3.** ${t} a note: median; largest; notes with none; in all`, (s) => na(s, (x) => { const b = x.search.by_tool[t]; return `${b.median}; ${b.largest}; ${b.notes_with_none}; ${b.total}`; }));
row5("Notes with none of the three calls", (s) => na(s, (x) => x.search.notes_with_none_of_the_three));
row5("New nodes made with no search for that name before it", (s) => na(s, (x) => `${x.search.made_with_no_search_for_the_name.length} of ${x.search.nodes_made}`));
row5("**4.** Pool a note: median; largest", (s) => s.load5.pool);
row5("Pool, median by thirds", (s) => s.load5.pool_by_third);
row5("Example instances shown a note: median; largest", (s) => s.load5.examples);
row5("Worker's first message, characters, median by thirds", (s) => s.load5.first_message_chars_by_third);
row5("Worker turns a note: median; largest", (s) => s.load5.turns);
row5("Worker turns, median by thirds", (s) => s.load5.turns_by_third);
row5("Worker input tokens a note, summed over its requests: median; largest", (s) => s.load5.tokens_summed);
row5("the same, median by thirds", (s) => s.load5.tokens_summed_by_third);
row5("Largest single worker request a note, input tokens: median; largest", (s) => s.load5.largest_request);
row5("the same, median by thirds", (s) => s.load5.largest_request_by_third);
for (const step of ["descent", "worker", "flagging", "caller", "whole note"]) row5(`Seconds a note, ${step}: mean (median)`, (s) => s.load.seconds[step]);
row5("Seconds a note, Jev ranking (inside the worker's): mean (median)", (s) => s.load5.ranking_seconds);
row5("Seconds a note, the worker without the ranking: mean (median)", (s) => s.load5.worker_seconds_without_ranking);
row5("Jev ranking calls a note; searches whose ranking failed", (s) => `${s.load5.ranking_calls_per_note}; ${s.load5.ranking_failed}`);
row5("Worker requests that failed (for length or otherwise)", (s) => s.load5.model_failed.length);
row5("**5.** New nodes with a row: right oracle / a wrong one only / none", (s) => `${three(s.flagging)} of ${s.flagging.with_a_row}`);
row5("**6.** Worker calls refused by code; malformed; out of turns", (s) => `${s.load5.refused_by_code}; ${s.worker.malformed}; ${s.load5.out_of_turns.length}`);
row5("Notes where the worker made no call", (s) => s.load.notes_where_the_worker_made_no_call.length);
row5("Spend: Jev reported (of it the ranking); GLM at list price", (s) => `$${s.load5.spend.jev} ($${s.load5.spend.jev_ranking}); $${s.glm_cost_list_price}`);
row5("**B.** Re-flagged (matched, no oracle): scored; got a flag; with a row: right / wrong", (s) => `${s.reflag.scored}; ${s.reflag.flagged}; ${s.reflag.right} / ${s.reflag.wrong} of ${s.reflag.with_a_row}`);
row5("Worker's nodes with a row still unflagged at the end", (s) => s.reflag.unflagged_with_a_row_at_the_end.length);
row5("**C.** Relationships listed in the reply a note: median; largest; notes with one", (s) => `${s.replyC.relationships_listed}; ${s.replyC.notes_with_one}`);
row5("Caller: source rows changed; receipts posted; reads handed back", (s) => `${s.rows.changed}; ${s.signals.receipts_posted}; ${s.signals.read_signals_handed_back}`);
row5("Caller calls refused: on the sources; on the graph", (s) => `${s.caller.source_refusals}; ${s.caller.graph_refusals}`);
row5("Caller tool calls; GLM calls a note for the caller", (s) => `${s.caller.tool_calls}; ${r1(s.caller.model_calls / s.records)}`);
row5("**D.** Hand-backs refused by the key check; judged right", (s) => `${s.keyCheck.refused}; ${s.keyCheck.right}`);
row5("Worker's nodes tied to a key that is no row or a row of another class; wrong-row links from them", (s) => `${s.keyCheck.tied_to_no_row_or_another_class.length}; ${s.keyCheck.wrong_row_links_from_them}`);
row5("**E.** Same name: links marked; settled (moved); settled to the expected row; unsettled with the right link", (s) => (s.sameName.setting === "on" ? `${s.sameName.marked}; ${s.sameName.settled} (${s.sameName.settled_moved}); ${s.sameName.settled_right}; ${s.sameName.unsettled_right}` : "-"));
row5("Diep (NGUD) expected links: right / to the other Diep Nguyen (NGDT), of", (s) => `${s.sameName.diep_right} / ${s.sameName.diep_wrong} of ${s.sameName.diep_expected}`);
const L = ["# The seventh round: the closing ingestion run", "", "## Round seven's measures", "", ...R5, "", "## Round four's measures, counted the same way", "", ...R4, "", "## Every measure of the earlier rounds, counted the same way", "", `Hand rulings behind the labels and the "names the row" counts: ${Object.keys(RULINGS).length} (${Object.values(RULINGS).filter((r) => r.from !== "hand-rulings.json").length} from the lazy probe, ${Object.values(RULINGS).filter((r) => r.from === "hand-rulings.json").length} written for this probe before any run). A link itself is counted by resolved key alone.`, ""];
L.push(`| | ${cols.map((c) => c.label).join(" | ")} |`, `|---|${cols.map(() => "--:").join("|")}|`);
const row = (label, f) => L.push(`| ${label} | ${cols.map((c) => f(c.s)).join(" | ")} |`);
row("Records; run finished", (s) => `${s.records}; ${s.finished ? "yes" : "NO"}`);
row("Expected links made (by resolved key)", (s) => `${s.links.found} of ${s.links.expected}`);
L.push(`| the first 22 notes | ${cols.map((c) => (c.first22 ? `${c.first22.links.found} of ${c.first22.links.expected}` : "")).join(" | ")} |`);
row("of them resting on a relationship a signal made, not the scoring (an addition)", (s) => s.links.found_on_a_relationship_a_signal_made);
row("of them resting on a key that came from a write receipt", (s) => s.links.found_on_a_key_from_a_receipt);
row("Expected links with the right oracle relationship, the node naming the row, and no resolved key", (s) => s.links.right_oracle_no_key.length);
row("Expected links whose node names the row but has no relationship to the right oracle", (s) => s.links.names_row_no_right_oracle.length);
row("Expected links whose node names more than one row", (s) => s.links.ambiguous_name.length);
row("Expected links missing altogether", (s) => s.links.missing.length);
row("Links to a wrong row", (s) => s.links.wrong.length);
row("Links the key forbids", (s) => s.links.must_not.length);
row("Nodes made; merged on identity; at the end", (s) => `${s.instances.made}; ${s.instances.merged_on_identity}; ${s.instances.live}`);
row("At the end: with a resolved key / likely only / no relationship to an oracle", (s) => `${s.instances.with_a_resolved_key} / ${s.instances.likely_only} / ${s.instances.no_relationship_to_an_oracle}`);
row("By label: has a row / valid without one / unwanted / names more than one row / unlabelled", (s) => Object.values(s.instances.labels).join(" / "));
row("Two nodes for one row (by key or by name)", (s) => s.instances.two_nodes_one_row.length);
row("Two nodes with one resolved key", (s) => s.instances.two_nodes_one_resolved_key);
row("Resolved keys that are no row; key and name disagree; key shares no word with the name", (s) => `${s.instances.resolved_key_is_no_row.length}; ${s.instances.key_and_name_disagree.length}; ${s.instances.key_shares_no_word_with_name.length}`);
row("Deepest-class violations rejected; nodes with more than one class", (s) => `${s.instances.deepest_class_rejected.length}; ${s.instances.nodes_with_more_than_one_class.length}`);
row("Nodes that have a row: at the class of their row (or its grown counterpart) / under a grown subclass of it / at a class above it / under another class", (s) => `${s.instances.nodes_with_a_row_at_their_outermost_class} / ${s.instances.nodes_with_a_row_under_a_grown_subclass_of_it.length} / ${s.instances.nodes_with_a_row_at_a_class_above_it.length} / ${s.instances.nodes_with_a_row_under_another_class.length}`);
row("Relationships between instances stated; refused; notes that state one; distinct pairs", (s) => `${s.relations.stated}; ${s.relations.refused}; ${s.relations.notes_stating_one}; ${s.relations.distinct_pairs}`);
row("Distinct phrases; dependencies", (s) => `${s.relations.distinct_phrases}; ${s.relations.dependencies}`);
row("Both ends have a resolved key: agrees with the source (of those, through a third table) / contradicts it / its column is empty / a third table could hold it and has no such row / the source cannot hold it", (s) => `${s.relations.agrees_with_the_source} (${s.relations.agrees_through_another_table}) / ${s.relations.contradicts_the_source.length} / ${s.relations.the_column_is_empty.length} / ${s.relations.could_hold_through_another_table_no_such_row.length} / ${s.relations.the_source_cannot_hold_it.length} of ${s.relations.both_ends_have_a_resolved_key}`);
row("Relationships not judged (an end has no resolved key); with an unwanted node at an end", (s) => `${s.relations.not_judged}; ${s.relations.with_an_unwanted_end.length}`);
row("Sideways hop: instances brought in; notes with one; used by the worker; notes where one was used", (s) => `${s.relations.sideways.instances_brought_in}; ${s.relations.sideways.notes_with_one}; ${s.relations.sideways.used_by_the_worker}; ${s.relations.sideways.notes_where_one_was_used}`);
row("Subclass requests; admitted / use an existing class / refused by the agent / refused by code (of those, the name was already a class)", (s) => `${s.admission.requests}; ${s.admission.admitted} / ${s.admission.use_existing} / ${s.admission.refused} / ${s.admission.refused_by_code} (${s.admission.of_those_the_name_was_already_a_class})`);
row("Instances moved down on admission", (s) => s.admission.instances_moved_down);
row("Classes at the start; at the end; deepest level", (s) => `${s.admission.classes_at_the_start}; ${s.admission.classes_at_the_end}; ${s.admission.deepest}`);
row("Grown classes with one instance or none; all classes with one instance or none", (s) => `${s.admission.grown_classes_with_one_instance_or_none.length} of ${s.admission.grown}; ${s.admission.classes_with_one_instance_or_none}`);
row("Hand classes with a grown counterpart; grown classes with no counterpart; hand classes with two or more", (s) => `${s.tree.hand_classes_with_a_grown_counterpart} of ${s.tree.hand_classes_to_find}; ${s.tree.grown_classes_with_no_counterpart.length}; ${s.tree.two_grown_classes_for_one_hand_class.length}`);
row("Descent: classes reached a note (mean)", (s) => s.descent.classes_reached_mean);
row("Keys from a read signal; from a write receipt", (s) => `${s.instances.keys_from_a_read_signal}; ${s.instances.keys_from_a_receipt}`);
row("Oracle scoring: new nodes; scorings skipped (node matched an existing instance)", (s) => `${s.scoring.nodes}; ${s.scoring.skipped_matched}`);
row("New nodes decided by class evidence (no call) / by the decision model", (s) => `${s.scoring.by_class_evidence} / ${s.scoring.by_the_decision_model}`);
row("Oracle relationships by maker: class evidence / the decision model / a signal (an addition)", (s) => `${s.scoring.relationships_by_class_evidence} / ${s.scoring.relationships_by_score} / ${s.scoring.relationships_by_signal}`);
row("New nodes with no row that got related: valid without a row / unwanted", (s) => `${s.scoring.valid_without_a_row_related} of ${s.scoring.valid_without_a_row} / ${s.scoring.unwanted_related} of ${s.scoring.unwanted}`);
row("Decision-model scoring calls a note", (s) => r1(s.scoring.calls / s.records));
row("New nodes that have a row: the right oracle related / not related", (s) => `${s.scoring.right_related} / ${s.scoring.right_not_related} of ${s.scoring.with_row}`);
row("of those, tied to their row by the caller afterwards: the related / the not related", (s) => `${s.scoring.right_related_then_resolved} of ${s.scoring.right_related} / ${s.scoring.right_not_related_then_resolved} of ${s.scoring.right_not_related}`);
row("Wrong-oracle relationships made on those nodes", (s) => s.scoring.wrong_related);
row("New nodes with no row (valid or unwanted): none related / some related", (s) => `${s.scoring.no_row_none_related} / ${s.scoring.no_row_some_related} of ${s.scoring.no_row}`);
row("New nodes whose label is unknown (unlabelled or ambiguous name)", (s) => s.scoring.unknown);
row("Stored views; return exactly the row their key names when run again", (s) => `${s.views.stored}; ${s.views.return_exactly_their_row}`);
row("Stored views that do not: not a call as stored (of which the text filters on the key) / more rows, the keyed row among them / no row with the key / other", (s) => `${s.views.not_a_call_as_stored} (${s.views.not_a_call_but_its_text_filters_on_the_key}) / ${s.views.more_rows_with_the_keyed_row_among_them} / ${s.views.no_row_with_the_key} / ${s.views.other_failures}`);
row("Stored views with no filter (whole-table reads); with a filter and still not exactly their row", (s) => `${s.views.whole_table_reads}; ${s.views.with_a_filter_and_more_than_their_row}`);
row("Nodes that have a row; with a stored view; of those, no stored example in the reply", (s) => `${s.views.nodes_with_a_row}; ${s.views.of_them_with_a_view}; ${s.views.of_those_with_no_stored_example_in_the_reply}`);
row("A stored view run again by a later caller; the same view handed back again", (s) => `${s.views.stored_views_run_again_by_a_later_caller}; ${s.views.same_view_handed_back_again}`);
row("Classes with two or more views; whose views differ only in the key", (s) => `${s.views.classes_with_two_or_more_views}; ${s.views.classes_whose_views_differ_only_in_the_key}`);
row("Write receipts posted; attached at once; attached later; unattached at the end", (s) => `${s.signals.receipts_posted}; ${s.signals.receipts_attached_at_once}; ${s.signals.receipts_attached_later}; ${s.signals.receipts_unattached_at_the_end}`);
row("Receipts filed by the node argument / by key at once / by key later / unattached at the end", (s) => `${s.signals.receipts_filed_by_the_node_argument} / ${s.signals.receipts_filed_by_key} / ${s.signals.receipts_attached_later} / ${s.signals.receipts_unattached_at_the_end}`);
row("Receipts filed on a named node: a row of the node's own class (of those, the node is tied to that row) / a row of another class", (s) => `${s.receipts_by_class.a_row_of_the_nodes_own_class} (${s.receipts_by_class.of_those_the_node_is_tied_to_that_row}) / ${s.receipts_by_class.a_row_of_another_class}`);
row("A row of another class: no node stands for the row / its node is related to the named node / its node is not related", (s) => `${s.receipts_by_class.another_class_and_no_node_for_the_row} / ${s.receipts_by_class.another_class_and_the_rows_node_is_related_to_it} / ${s.receipts_by_class.another_class_and_the_rows_node_is_not_related_to_it}`);
row("Reads handed back and refused because the node already had another key", (s) => s.signals.reads_refused_for_a_second_key.length);
row("Created rows: receipts; named a node; filed by key; unattached when posted", (s) => `${s.signals.created.receipts}; ${s.signals.created.named_a_node}; ${s.signals.created.filed_by_key}; ${s.signals.created.unattached_when_posted}`);
row("Updated rows: receipts; named a node; filed by key; unattached when posted", (s) => `${s.signals.updated.receipts}; ${s.signals.updated.named_a_node}; ${s.signals.updated.filed_by_key}; ${s.signals.updated.unattached_when_posted}`);
row("Write calls naming a node, refused ones included: create / update", (s) => `${s.signals.create_calls_naming_a_node} / ${s.signals.update_calls_naming_a_node}`);
row("Reads that worked; read signals handed back", (s) => `${s.signals.reads_that_worked}; ${s.signals.read_signals_handed_back}`);
row("Records with a working read; of them with a read signal handed back", (s) => `${s.signals.records_with_a_working_read}; ${s.signals.of_them_with_a_read_signal_handed_back}`);
row("Not-found notes (an addition)", (s) => s.signals.not_found_notes);
row("Relationships made by a signal (an addition); by a score", (s) => `${s.scoring.relationships_by_signal}; ${s.scoring.relationships_by_score}`);
row("New nodes the scoring related: got a read signal / a receipt only / a not-found note / nothing (the caller never came back)", (s) => `${s.signals.of_them["read signal"]} / ${s.signals.of_them.receipt} / ${s.signals.of_them["not-found note"]} / ${s.signals.of_them.nothing} of ${s.signals.new_nodes_with_a_likely_relationship}`);
row("Source rows changed", (s) => s.rows.changed);
row("matching a labelled source piece (with extra columns)", (s) => `${s.rows.expected.length + s.rows.expected_extra_columns.length} (${s.rows.expected_extra_columns.length})`);
row("on a row or table the key says must not change", (s) => s.rows.must_not.length);
row("the wrong row of a labelled table", (s) => s.rows.wrong_row.length);
row("with no label for it", (s) => s.rows.unlabelled.length);
row("Labelled source pieces not written", (s) => s.rows.pieces_not_written.length);
row("Descent: records with every expected class reached", (s) => `${s.descent.all_expected_classes_reached} of ${s.descent.with_key}`);
row("Decision-model calls a record (descent + oracle scoring)", (s) => `${s.jev_calls_per_record} (${s.descent.per_record} + ${r1(s.scoring.calls / s.records)})`);
row("Decision-model cost; descent wall ms; oracle scoring wall ms", (s) => `$${Number((s.descent.cost + s.scoring.cost).toFixed(4))}; ${s.descent.wall_ms_mean}; ${s.scoring.wall_ms_mean}`);
row("GLM calls a record (worker + admitting agent + caller)", (s) => `${s.glm_calls_per_record} (${r1(s.worker.model_calls / s.records)} + ${r1(s.admitter.model_calls / s.records)} + ${r1(s.caller.model_calls / s.records)})`);
row("Admitting agent: calls; asked again; no usable answer; tokens in / out", (s) => `${s.admitter.model_calls}; ${s.admitter.asked_again}; ${s.admitter.unanswered}; ${s.admitter.tokens.in} / ${s.admitter.tokens.out}`);
row("Worker tokens in / out; caller tokens in / out", (s) => `${s.worker.tokens.in} / ${s.worker.tokens.out}; ${s.caller.tokens.in} / ${s.caller.tokens.out}`);
row("Worker: tool calls; refused by the graph; malformed; out of turns", (s) => `${s.worker.tool_calls}; ${s.worker.graph_refusals}; ${s.worker.malformed}; ${s.worker.out_of_turns}`);
row("Caller, on the sources: calls; refused; of those another oracle's table", (s) => `${s.caller.source_calls}; ${s.caller.source_refusals} (${pctOf(s.caller.source_refusals, s.caller.source_calls)}); ${s.caller.other_oracles_table}`);
row("Caller, on the graph: calls; refused; malformed; out of turns", (s) => `${s.caller.graph_calls}; ${s.caller.graph_refusals}; ${s.caller.malformed}; ${s.caller.out_of_turns}`);
row("GLM tokens in / out; cost at list price", (s) => `${s.glm_tokens.in} / ${s.glm_tokens.out}; $${s.glm_cost_list_price}`);
row("Seconds a record; minutes", (s) => `${s.seconds_per_record}; ${s.minutes}`);
row("Sections related to nothing; graph rules found broken", (s) => `${s.sections_with_no_relationship}; ${s.rules_broken.length}`);
L.push("");
for (const { label, s } of cols) {
  if (s.subset || !s.pruning) continue;
  L.push(`## Pruning, ${label}`, "", "| label | nodes | worker: prune | worker: keep | rule: prune | rule: keep | rule: set aside (a not-found note) | rule without the not-found exemption: prune | rule as round two had it (relationships between instances not counted): prune |", "|---|--:|--:|--:|--:|--:|--:|--:|--:|");
  for (const [l, v] of Object.entries(s.pruning.by_label)) L.push(`| ${l} | ${v.nodes} | ${v.worker_prune} | ${v.worker_keep}${v.worker_no_answer ? ` (${v.worker_no_answer} no answer)` : ""} | ${v.rule_prune} | ${v.rule_keep} | ${v.rule_set_aside} | ${s.pruning.without_exemption_by_label[l]} | ${s.pruning.as_round_two_by_label[l]} |`);
  L.push("", `Pruning worker: ${s.pruning.calls} GLM calls, ${s.pruning.asked_again} asked again, ${s.pruning.unanswered} unanswered, ${s.pruning.tokens.in} / ${s.pruning.tokens.out} tokens, ${s.pruning.seconds} s.`, "");
}
for (const { label, s } of cols) {
  if (s.subset) continue;
  L.push(`## ${label}`, "");
  const list = (title, xs) => (L.push(`${title} (${xs.length}):`, ""), xs.length ? xs.forEach((x) => L.push(`- ${x}`)) : L.push("- none"), L.push(""));
  if (s.search) list("New nodes made with no search for that name before it", s.search.made_with_no_search_for_the_name);
  for (const k of ["a", "b", "c"]) list(`Expected links to an existing node, (${k}), not linked`, s.recall[k].list);
  list("Where the recurring names landed", s.recurring ?? []);
  list("Re-flagged nodes", s.reflag.list);
  list("Worker's nodes with a row still unflagged at the end", s.reflag.unflagged_with_a_row_at_the_end);
  list("Hand-backs refused by the key check", s.keyCheck.list);
  list("Worker's nodes tied to a key that is no row or a row of another class", s.keyCheck.tied_to_no_row_or_another_class);
  list("Same-name marks", s.sameName.list);
  list("Duplicates", s.seeding.duplicates_list);
  list("Links to a seeded node the key does not expect", s.seeding.unexpected_seeded_list);
  list("The right node's rank in both orders, every search that gathered it", s.ranks.list);
  list("Worker requests that failed", s.load5.model_failed);
  list("Worker calls refused by code, by tool", Object.entries(s.load5.refused_by_code_by_tool).map(([t, n]) => `${t}: ${n}`));
  list("Notes where the worker ran out of turns", s.load5.out_of_turns);
  list("New nodes with a row flagged to a wrong oracle only", s.flagging.wrong_list);
  list("New nodes with a row flagged to no oracle", s.flagging.none_list);
  list("Paired, nodes with a row where the two settings differ", s.paired.list);
  list("Paired, nodes with no row where the two settings differ", s.paired.differ_without_a_row);
  list("Nodes with a row that are not under an accepted class", s.placement.not_under_one);
  list("Notes where the worker made no call", s.load.notes_where_the_worker_made_no_call);
  L.push(`Nodes by class: ${Object.entries(s.placement.by_class).map(([c, n]) => `${c} ${n}`).join(", ")}.`, "");
  L.push(`The class tree ${label} ended with (${s.arm} arm; each class with the number of instances that have it as their deepest class):`, "", ...s.tree.lines, "");
  list("Subclass requests, in order", s.admission.requests_list);
  list("Grown classes and their hand counterparts", s.tree.counterparts);
  list("Grown classes with no counterpart", s.tree.grown_classes_with_no_counterpart);
  list("Hand classes with no grown counterpart", s.tree.hand_classes_with_none);
  list("Hand classes with two or more grown counterparts", s.tree.two_grown_classes_for_one_hand_class);
  list("Grown classes with one instance or none", s.admission.grown_classes_with_one_instance_or_none);
  list("Classes with more than one parent", s.admission.classes_with_more_than_one_parent);
  list("Nodes with more than one class", s.instances.nodes_with_more_than_one_class);
  list("Nodes that have a row and sit under a grown subclass of its class", s.instances.nodes_with_a_row_under_a_grown_subclass_of_it);
  list("Relationships between instances, each with how it stands against the source", s.relations.all);
  list("Phrases used", s.relations.phrases);
  list("Dependencies", s.relations.dependency_list);
  list("Relationships that contradict the source", s.relations.contradicts_the_source);
  list("Relationships the source cannot hold", s.relations.the_source_cannot_hold_it);
  list("Relationships where the source's column is empty", s.relations.the_column_is_empty);
  list("Relationships a third table could hold, with no such row", s.relations.could_hold_through_another_table_no_such_row);
  list("Relationships with an unwanted node at an end", s.relations.with_an_unwanted_end);
  list("Notes where the worker used an instance only the sideways hop brought in", s.relations.sideways.used_list);
  list("Receipts filed on a named node", s.receipts_by_class.list);
  list("Expected links with the right oracle relationship and no resolved key", s.links.right_oracle_no_key);
  list("Expected links whose node names the row but has no relationship to the right oracle", s.links.names_row_no_right_oracle);
  list("Expected links whose node names more than one row", s.links.ambiguous_name);
  list("Expected links missing altogether", s.links.missing);
  list("Links to a wrong row", s.links.wrong);
  list("Unwanted nodes", s.instances.unwanted);
  list("Unlabelled nodes", s.instances.unlabelled);
  list("Valid nodes without a row", s.instances.valid_without_a_row);
  list("Two nodes for one row", s.instances.two_nodes_one_row);
  list("Resolved keys that are no row", s.instances.resolved_key_is_no_row);
  list("Key and name disagree", s.instances.key_and_name_disagree);
  list("Key shares no word with the name", s.instances.key_shares_no_word_with_name);
  list("Deepest-class violations rejected", s.instances.deepest_class_rejected);
  list("Nodes that have a row and sit at a class above its own", s.instances.nodes_with_a_row_at_a_class_above_it);
  list("Nodes that have a row and sit under another class", s.instances.nodes_with_a_row_under_another_class);
  list("Proposed subclasses", s.instances.proposed_subclasses);
  list("Oracle scoring: nodes with a row whose oracle was not related", s.scoring.list_missed);
  list("Oracle scoring: nodes with a row and a wrong-oracle relationship", s.scoring.list_wrong);
  list("Oracle scoring: nodes with no row that were related to an oracle", s.scoring.list_no_row_related);
  list("Stored views that do not return exactly their row", s.views.not);
  list("Stored views by class", s.views.classes_detail);
  list("Receipts, one by one", s.signals.receipts_list);
  list("Nodes that got their key from a receipt", s.instances.keys_from_a_receipt_list);
  list("Reads handed back and refused because the node already had another key", s.signals.reads_refused_for_a_second_key);
  list("Receipts unattached at the end", s.signals.unattached);
  list("New nodes with a likely relationship the caller never came back for", s.signals.never_came_back);
  list("Rows changed that match a labelled source piece", [...s.rows.expected, ...s.rows.expected_extra_columns.map((x) => `${x} (EXTRA COLUMNS)`)]);
  list("Rows changed that the key says must not change", s.rows.must_not);
  list("Wrong-row changes", s.rows.wrong_row);
  list("Rows changed with no label", s.rows.unlabelled);
  list("Labelled source pieces not written", s.rows.pieces_not_written);
  list("Worker calls the graph refused", s.worker.refusal_texts);
  list("Caller calls refused", s.caller.refusal_texts);
  if (s.pruning) {
    list("Pruning worker pruned a node that has a row", s.pruning.worker_pruned_with_a_row);
    list("Pruning worker pruned a valid node without a row", s.pruning.worker_pruned_valid);
    list("Pruning worker kept an unwanted node", s.pruning.worker_kept_unwanted);
    list("Every node the rule marks to prune", s.pruning.rule_pruned);
    list("Every node the rule marks without the not-found exemption", s.pruning.without_exemption_pruned);
    list("Nodes the rule keeps only because another node is related to them", s.pruning.kept_only_because_another_node_is_related);
    list("The rule pruned a node that has a row", s.pruning.rule_pruned_with_a_row);
    list("The rule kept an unwanted node", s.pruning.rule_kept_unwanted);
    list("The rule set aside (a not-found note)", s.pruning.rule_set_aside);
  }
  list("Graph rules broken", s.rules_broken);
}
writeFileSync(new URL(`runs/${OUT}.md`, HERE), `${L.join("\n")}\n`);
writeFileSync(new URL(`runs/${OUT}.json`, HERE), `${JSON.stringify(cols, null, 1)}\n`);
console.log(L.slice(0, 50).join("\n"));
