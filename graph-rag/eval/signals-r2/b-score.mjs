#!/usr/bin/env node
// The second round: every figure of the two full runs and of the pruning pass, recomputed from the runs' files. No
// model. The first round's scorer (eval/signals/b-score.mjs) with the measures the three changes need.
//   node graph-rag/eval/signals-r2/b-score.mjs   reads runs/R2-1, runs/R2-2 (those present); writes runs/R2-summary.md, .json
//
// How a link is counted: a section has an "about" relationship to a node whose RESOLVED key is the expected table and
// key. In this round a key is resolved by a read signal the caller chose to hand back, or by a write receipt filed on
// the node the write named. The scorer also counts expected links whose node has the right oracle relationship and
// names the right row but has no resolved key. "Names the right row" is by names.mjs: code, and the hand rulings
// listed there. Nothing else uses a name.
import { existsSync, writeFileSync } from "node:fs";
import { TABLES, keyColumn } from "../../../test-sql/data.mjs";
import { FIRST22, HERE, PRICE, args, readJson } from "./lib.mjs";
import { RULINGS, compact, rowId, standsFor } from "./names.mjs";
import { canonical, parseCall } from "./source.mjs";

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

function scoreRun(name, subset = null) {
  const R = readJson(`runs/${name}/results.json`);
  const G = readJson(`runs/${name}/graph.json`);
  const after = existsSync(new URL(`runs/${name}/after.json`, HERE)) ? readJson(`runs/${name}/after.json`) : Object.fromEntries(Object.entries(TABLES).map(([t, v]) => [t, { pk: keyColumn(t), rows: v.rows }]));
  const P = existsSync(new URL(`runs/${name}/prune.json`, HERE)) ? readJson(`runs/${name}/prune.json`) : null;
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

  // ---- a label for every node, from its resolved key, else from its name ----
  const firstWith = new Map();
  const labels = new Map();
  for (const i of G.instances.filter((x) => !x.merged_into)) {
    const keyRows = resolved(i).filter((r) => rowKeys.has(r));
    const byName = i.names.map((n) => standsFor(n, i.classes)).find((s) => s.kind !== "unlabelled") ?? { kind: "unlabelled" };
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
        if (about.some((i) => i.names.some((n) => fold(n).includes(fold(w))))) links.found++;
        else links.missing.push(`${r.note}: ${w}`);
        continue;
      }
      const want = expRow(w);
      const tied = about.find((i) => resolved(i).includes(want));
      if (tied) {
        links.found++;
        // added after the freeze (scorer only): the link rests on a relationship that a signal made, not a score
        if (tied.relationships.some((x) => x.state === "resolved" && rowId(x.table, x.key) === want && x.made_by === "signal")) links.found_on_a_relationship_a_signal_made++;
        // second round: the key came from a write receipt filed on the node, not from a read handed back
        if (tied.relationships.some((x) => x.state === "resolved" && rowId(x.table, x.key) === want && x.resolved_by === "receipt")) links.found_on_a_key_from_a_receipt++;
        continue;
      }
      const named = about.filter((i) => !resolved(i).length && labels.get(i.id)?.row === want);
      const amb = about.filter((i) => !resolved(i).length && labels.get(i.id)?.by_name.kind === "more than one row" && labels.get(i.id).by_name.rows.includes(want));
      const dupNamed = about.filter((i) => !resolved(i).length && i.names.map((n) => standsFor(n, i.classes)).some((s) => s.kind === "row" && s.row === want));
      const hit = named[0] ?? dupNamed[0];
      if (hit) (hit.relationships.some((x) => x.oracle === expOracle(w)) ? links.right_oracle_no_key : links.names_row_no_right_oracle).push(`${r.note}: ${w} is named by ${JSON.stringify(hit.names[0])} (${hit.relationships.map((x) => `${x.state} ${x.oracle}`).join(", ") || "no relationship to an oracle"})`);
      else if (amb.length) links.ambiguous_name.push(`${r.note}: ${w} may be meant by ${JSON.stringify(amb[0].names[0])}, which names ${amb[0] && labels.get(amb[0].id).by_name.rows.length} rows`);
      else links.missing.push(`${r.note}: ${w}`);
    }
    const want = k.expected_links.filter(isKey).map(expRow);
    for (const i of about) for (const row of resolved(i)) {
      if (want.some((x) => tableOfRow(x) === tableOfRow(row) && x !== row) && !want.includes(row)) links.wrong.push(`${r.note}: ${JSON.stringify(i.names[0])} is tied to ${row}, not one of ${want.filter((x) => tableOfRow(x) === tableOfRow(row)).join(", ")}`);
      for (const m of k.must_not) if (m.link && expRow(m.link) === row) links.must_not.push(`${r.note}: tied to ${row}, which the key forbids`);
    }
  }

  // ---- instances ----
  const byLabel = (l) => live.filter((i) => labels.get(i.id).label === l);
  const words = (s) => String(s ?? "").toLowerCase().replace(/gauge/g, "gage").replace(/'s\b/g, "").split(/[^a-z0-9]+/).filter((w) => w.length >= 3 || /\d/.test(w)).map((w) => (w.length > 4 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w));
  const rowData = (row) => { const t = Object.keys(after).find((x) => x.toLowerCase() === tableOfRow(row)); return t ? after[t].rows.find((x) => rowId(t, x[after[t].pk]) === row) : null; };
  const noWord = live.filter((i) => resolved(i).some((row) => { const d = rowData(row); if (!d) return false; const rw = new Set(Object.values(d).flatMap(words)); const rc = Object.values(d).map(compact).filter((x) => x.length >= 3); return !i.names.some((n) => words(n).some((w) => rw.has(w)) || rc.some((c) => compact(n).includes(c))); }));
  const dupRows = [...new Map(live.filter((i) => labels.get(i.id).row).map((i) => [labels.get(i.id).row, live.filter((x) => labels.get(x.id).row === labels.get(i.id).row)])).entries()].filter(([, v]) => v.length > 1);
  const instances = {
    made: G.instances.filter((i) => !subset || subset.includes(noteOfSection.get(i.made_in))).length,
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
      const withRow = live.filter((i) => labels.get(i.id).row);
      const leafOf = (i) => LEAF[tableOfRow(labels.get(i.id).row)];
      const above = withRow.filter((i) => !i.classes.includes(leafOf(i)) && i.classes.some((c) => ancestorsOf(leafOf(i)).includes(c)));
      const other = withRow.filter((i) => !i.classes.includes(leafOf(i)) && !above.includes(i));
      const line = (i) => `${JSON.stringify(i.names[0])} is an instance of ${i.classes.join(", ")}; its row ${labels.get(i.id).row} is of ${leafOf(i)}`;
      return { nodes_with_a_row_at_their_outermost_class: withRow.length - above.length - other.length, nodes_with_a_row_at_a_class_above_it: above.map(line), nodes_with_a_row_under_another_class: other.map(line) };
    })(),
    proposed_subclasses: G.proposed_subclasses.filter((p) => !subset || subset.includes(p.note)).map((p) => `${p.name} under ${p.parent} (from ${p.note})`),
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
      sc.nodes++;
      const fin = finalOf(n.id);
      const lab = labels.get(fin.id);
      // the node's true oracle: the one that holds its row. A second node for a row still has that row.
      const row = lab.row ?? (resolved(fin).filter((x) => rowKeys.has(x))[0] ?? null);
      sc[n.by === "class evidence" ? "by_class_evidence" : "by_the_decision_model"]++;
      const line = `${r.note} ${JSON.stringify(n.name)} (${n.classes.join(", ")}): related ${n.related_to.join(", ") || "none"} ${n.scores ? `by score (${Object.entries(n.scores).map(([o, s]) => `${o} ${s}`).join(", ")})` : `by class evidence (${Object.entries(n.evidence).map(([o, s]) => `${o} ${s}`).join(", ")})`}`;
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
    reads_refused_for_a_second_key: (G.reads_refused_for_a_second_key ?? []).filter((x) => !subset || subset.includes(x.section)).map((x) => `${x.section}: ${JSON.stringify(x.name)} (${x.classes.join(", ")}) had ${x.has} from a ${x.given_by}; the read offered ${x.offered}`),
    reads_refused_after_a_receipt_gave_the_key: (G.reads_refused_for_a_second_key ?? []).filter((x) => (!subset || subset.includes(x.section)) && x.given_by === "receipt").length,
    created: byKind("created"),
    updated: byKind("updated"),
    write_calls: writeCalls.length,
    write_calls_naming_a_node: writeCalls.filter(named).length,
    create_calls_naming_a_node: `${writeCalls.filter((c) => c.base === "create_record" && named(c)).length} of ${writeCalls.filter((c) => c.base === "create_record").length}`,
    update_calls_naming_a_node: `${writeCalls.filter((c) => c.base === "update_record" && named(c)).length} of ${writeCalls.filter((c) => c.base === "update_record").length}`,
    receipts_list: allReceipts.map((x) => `${x.note}: ${x.kind} ${x.table} ${x.key}${x.node ? `, named ${x.node}` : ", no node named"}: ${x.filed_by === "node" ? `filed on ${x.attached} ${JSON.stringify(inst.get(x.attached)?.names[0])}${x.gave_key ? " and gave it its key" : x.its_row ? " (its own row)" : " (the node is tied to another row)"}` : x.filed_by === "key" ? `filed by key on ${x.attached} ${JSON.stringify(inst.get(x.attached)?.names[0])}` : "unattached"}`),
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
  const withKey = recs.filter((r) => keyOf.get(r.note)?.expected_classes.length);
  return {
    name, subset: subset ? "first 22" : null, finished: R.finished, records: recs.length, oracle_scoring: R.oracle_scoring,
    links, instances, scoring, views, signals, rows, pruning, worker, caller,
    descent: { calls: descentCalls, per_record: r1(descentCalls / recs.length), wall_ms_mean: Math.round(mean(recs.map((r) => r.descent.wall_ms))), cost: Number(recs.reduce((s, r) => s + r.descent.cost, 0).toFixed(5)), all_expected_classes_reached: withKey.filter((r) => keyOf.get(r.note).expected_classes.every((alts) => alts.some((c) => r.descent.reached.includes(c)))).length, with_key: withKey.length },
    jev_calls_per_record: r1((descentCalls + sc.calls) / recs.length),
    glm_calls_per_record: r1((worker.model_calls + caller.model_calls) / recs.length),
    glm_tokens: { in: glmIn, out: glmOut }, glm_cost_list_price: Number(((glmIn * PRICE.in + glmOut * PRICE.out) / 1e6).toFixed(4)),
    seconds_per_record: r1(mean(recs.map((r) => r.ms / 1000))), minutes: r1(recs.reduce((s, r) => s + r.ms, 0) / 60000),
    rules_broken: recs.flatMap((r) => r.rules_broken),
    sections_with_no_relationship: recs.filter((r) => !(sectionOf.get(r.note)?.about ?? []).length).length,
  };
}

const have = (n) => existsSync(new URL(`runs/${n}/results.json`, HERE));
// --runs a,b scores other runs (a plumbing check on made-up notes) into runs/check-summary.*; the default is R2-1, R2-2
const only = typeof args().runs === "string" ? args().runs.split(",") : null;
const OUT = only ? "check-summary" : "R2-summary";
const B = (only ?? ["R2-1", "R2-2"]).filter(have);
const cols = B.flatMap((n) => (only ? [{ label: n, s: scoreRun(n) }] : [{ label: `${n}, all 68`, s: scoreRun(n) }, { label: `${n}, the first 22 inside it`, s: scoreRun(n, FIRST22) }]));
const L = ["# The second round: the full runs and the pruning pass", "", `Hand rulings behind the labels and the "names the row" counts: ${Object.keys(RULINGS).length} (${Object.values(RULINGS).filter((r) => r.from !== "hand-rulings.json").length} from the lazy probe, ${Object.values(RULINGS).filter((r) => r.from === "hand-rulings.json").length} written for this probe before any run). A link itself is counted by resolved key alone.`, ""];
L.push(`| | ${cols.map((c) => c.label).join(" | ")} |`, `|---|${cols.map(() => "--:").join("|")}|`);
const row = (label, f) => L.push(`| ${label} | ${cols.map((c) => f(c.s)).join(" | ")} |`);
row("Records; run finished", (s) => `${s.records}; ${s.finished ? "yes" : "NO"}`);
row("Expected links made (by resolved key)", (s) => `${s.links.found} of ${s.links.expected}`);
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
row("Deepest-class violations rejected; proposed subclasses (not admitted)", (s) => `${s.instances.deepest_class_rejected.length}; ${s.instances.proposed_subclasses.length}`);
row("Nodes that have a row: at their outermost class / at a class above it / under another class", (s) => `${s.instances.nodes_with_a_row_at_their_outermost_class} / ${s.instances.nodes_with_a_row_at_a_class_above_it.length} / ${s.instances.nodes_with_a_row_under_another_class.length}`);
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
row("Nodes that got their key from a receipt; receipts on a node already tied to another row", (s) => `${s.signals.nodes_that_got_their_key_from_a_receipt}; ${s.signals.receipts_on_a_node_tied_to_another_row}`);
row("Reads handed back and refused because the node already had another key; of them, the key had come from a receipt", (s) => `${s.signals.reads_refused_for_a_second_key.length}; ${s.signals.reads_refused_after_a_receipt_gave_the_key}`);
row("Created rows: receipts; named a node; gave the node its key; filed by key; unattached when posted", (s) => `${s.signals.created.receipts}; ${s.signals.created.named_a_node}; ${s.signals.created.gave_the_node_its_key}; ${s.signals.created.filed_by_key}; ${s.signals.created.unattached_when_posted}`);
row("Updated rows: receipts; named a node; gave the node its key; filed by key; unattached when posted", (s) => `${s.signals.updated.receipts}; ${s.signals.updated.named_a_node}; ${s.signals.updated.gave_the_node_its_key}; ${s.signals.updated.filed_by_key}; ${s.signals.updated.unattached_when_posted}`);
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
row("GLM calls a record (worker + caller)", (s) => `${s.glm_calls_per_record} (${r1(s.worker.model_calls / s.records)} + ${r1(s.caller.model_calls / s.records)})`);
row("Worker: tool calls; refused by the graph; malformed; out of turns", (s) => `${s.worker.tool_calls}; ${s.worker.graph_refusals}; ${s.worker.malformed}; ${s.worker.out_of_turns}`);
row("Caller, on the sources: calls; refused; of those another oracle's table", (s) => `${s.caller.source_calls}; ${s.caller.source_refusals} (${pctOf(s.caller.source_refusals, s.caller.source_calls)}); ${s.caller.other_oracles_table}`);
row("Caller, on the graph: calls; refused; malformed; out of turns", (s) => `${s.caller.graph_calls}; ${s.caller.graph_refusals}; ${s.caller.malformed}; ${s.caller.out_of_turns}`);
row("GLM tokens in / out; cost at list price", (s) => `${s.glm_tokens.in} / ${s.glm_tokens.out}; $${s.glm_cost_list_price}`);
row("Seconds a record; minutes", (s) => `${s.seconds_per_record}; ${s.minutes}`);
row("Sections related to nothing; graph rules found broken", (s) => `${s.sections_with_no_relationship}; ${s.rules_broken.length}`);
L.push("");
for (const { label, s } of cols) {
  if (s.subset || !s.pruning) continue;
  L.push(`## Pruning, ${label}`, "", "| label | nodes | worker: prune | worker: keep | rule: prune | rule: keep | rule: set aside (a not-found note) |", "|---|--:|--:|--:|--:|--:|--:|");
  for (const [l, v] of Object.entries(s.pruning.by_label)) L.push(`| ${l} | ${v.nodes} | ${v.worker_prune} | ${v.worker_keep}${v.worker_no_answer ? ` (${v.worker_no_answer} no answer)` : ""} | ${v.rule_prune} | ${v.rule_keep} | ${v.rule_set_aside} |`);
  L.push("", `Pruning worker: ${s.pruning.calls} GLM calls, ${s.pruning.asked_again} asked again, ${s.pruning.unanswered} unanswered, ${s.pruning.tokens.in} / ${s.pruning.tokens.out} tokens, ${s.pruning.seconds} s.`, "");
}
for (const { label, s } of cols) {
  if (s.subset) continue;
  L.push(`## ${label}`, "");
  const list = (title, xs) => (L.push(`${title} (${xs.length}):`, ""), xs.length ? xs.forEach((x) => L.push(`- ${x}`)) : L.push("- none"), L.push(""));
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
    list("The rule pruned a node that has a row", s.pruning.rule_pruned_with_a_row);
    list("The rule kept an unwanted node", s.pruning.rule_kept_unwanted);
    list("The rule set aside (a not-found note)", s.pruning.rule_set_aside);
  }
  list("Graph rules broken", s.rules_broken);
}
writeFileSync(new URL(`runs/${OUT}.md`, HERE), `${L.join("\n")}\n`);
writeFileSync(new URL(`runs/${OUT}.json`, HERE), `${JSON.stringify(cols, null, 1)}\n`);
console.log(L.slice(0, 52).join("\n"));
