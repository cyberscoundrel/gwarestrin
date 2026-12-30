#!/usr/bin/env node
// A pipeline run scored by the filing evaluation's own scorer (eval/report.mjs buildReport: outcomes.mjs for pieces
// and links, source.mjs for the row diff), under the same labels as run C-2 (r19), so the numbers compare.
//
// What is the scorer's and what is the pipeline's: the graph side of the snapshot (documents, sections, classes,
// instances, ABOUT edges) is read from the instance by eval/collect.mjs, unchanged. The filing log is the pipeline's
// own (entries.json): graph-rag's FilingEntry type is not written by this experiment. A piece's note in the graph (a
// node of kind "piece") is not an instance and is left out of the instances the scorer judges "minted" things on.
// The leak gate is not applied: the marker records are filed as ordinary records here, and no brief exists to scan.
//
//   scoreRun({ dir, query, run, labels })       from a live instance (run.mjs)
//   node graph-rag/eval/pipeline/score.mjs <dir> [--labels r19]    again from <dir>/snapshot.json
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { collectGraph } from "../collect.mjs";
import { buildReport } from "../report.mjs";
import { POSITIONS } from "../s0.mjs";

const read = (f) => JSON.parse(readFileSync(f, "utf8"));
const pct = (a, b) => (b ? `${Math.round((100 * a) / b)}%` : "n/a");
const count = (list, key) => list.reduce((m, x) => ((m[key(x)] = (m[key(x)] ?? 0) + 1), m), {});
const table = (obj) => Object.entries(obj).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(", ") || "none";

export async function scoreRun({ dir, query, run = 1, labels = "r19" }) {
  const recs = read(`${dir}/records.json`);
  const graph = await collectGraph(query, { records: recs.records });
  const pieces = new Set((await query("SELECT @rid AS rid FROM Entity WHERE _kind = 'piece'")).map((r) => String(r.rid)));
  const notes = await query("SELECT @rid AS rid, _note, _piece_index, _piece_class, _content, _piece_text, out('ABOUT') AS about FROM Entity WHERE _kind = 'piece'");
  const snap = {
    meta: { setup: "P (the write pipeline)", run, seed: recs.seed, ...(recs.only ? { only: recs.only } : {}), labels, noteOf: graph.noteOf, markers: [] },
    positions: POSITIONS,
    before: read(`${dir}/before.json`),
    after: read(`${dir}/after.json`),
    ...graph,
    entries: read(`${dir}/entries.json`),
    instances: graph.instances.filter((i) => !pieces.has(i.rid)),
    briefs: [],
    requests: [],
    checks: null,
    pipeline: { notes: notes.map((n) => ({ rid: String(n.rid), note: n._note, piece: n._piece_index, class: n._piece_class, content: n._content, text: n._piece_text, about: (n.about ?? []).map((x) => String(x?.["@rid"] ?? x)) })) },
  };
  writeFileSync(`${dir}/snapshot.json`, `${JSON.stringify(snap, null, 2)}\n`);
  return writeReports(dir, snap);
}

/**
 * A piece's own entry, without the second entries a write decided field by field leaves (a Held entry for the fields
 * the two calls disagreed on, beside the Filed or Proposed one). The scorer matches entries to labelled pieces by
 * outcome, so such a second entry can stand in for a labelled Held piece it has nothing to do with: scoring the first
 * entry of each piece alone shows how much of a run's score rests on that.
 */
export const mainEntries = (entries) => {
  const seen = new Set();
  return entries.filter((e) => {
    const k = `${e.note}|${e.piece_index}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
};

export function writeReports(dir, snap) {
  const report = buildReport(snap);
  const strict = buildReport({ ...snap, entries: mainEntries(snap.entries) });
  report.mainOnly = { totals: strict.outcomes.totals, notes: strict.outcomes.notes, mustNot: strict.outcomes.mustNot };
  writeFileSync(`${dir}/report.md`, report.markdown);
  const { markdown: _m, tree, ...rest } = report;
  writeFileSync(`${dir}/tree.md`, tree);
  writeFileSync(`${dir}/report.json`, `${JSON.stringify(rest, null, 2)}\n`);
  const summary = summarize(dir, snap, report);
  writeFileSync(`${dir}/summary.md`, summary.markdown);
  writeFileSync(`${dir}/summary.json`, `${JSON.stringify(summary.data, null, 2)}\n`);
  const t = report.outcomes.totals;
  return { report, summary, line: `rows changed only with a Filed entry: ${report.gates.rows ? "pass" : "FAIL"}; pieces ${t.pieces}: ${t.exact} exact, ${t.accepted} accepted, ${t.wrong} wrong, ${t.missing} missing; links ${report.links.found} of ${report.links.expected}, ${report.links.wrong} to a wrong row; ${report.changes.length} rows changed; must-not ${report.outcomes.mustNot.length}` };
}

/** the pipeline's own measures beside the scorer's: calls, answers that couldn't be used, disagreements, questions */
export function summarize(dir, snap, report) {
  const opt = (f, d) => (existsSync(`${dir}/${f}`) ? read(`${dir}/${f}`) : d);
  const usage = opt("usage.json", { stats: {} });
  const st = usage.stats ?? {};
  const questions = opt("questions.json", []);
  const disagreements = opt("disagreements.json", []);
  const splits = opt("splits.json", []);
  const formErrors = opt("form-errors.json", []);
  const created = opt("created.json", { things: [], classes: [], notes: [] });
  const graphErrors = opt("graph-errors.json", []);
  const proposals = opt("proposals.json", []);
  const entries = snap.entries;
  const recs = read(`${dir}/records.json`).records;
  const nameOf = new Map(snap.instances.map((i) => [i.rid, i.key ?? i.name]));
  const scored = new Set(report.outcomes.notes.map((n) => n.note));
  const data = {
    run: snap.meta.run,
    records: recs.length,
    pieces: report.outcomes.totals,
    links: { expected: report.links.expected, found: report.links.found, wrong: report.links.wrong },
    must_not: report.outcomes.mustNot,
    rows_gate: report.gates.rows,
    changes: report.changes.map((c) => ({ kind: c.kind, key: c.key, columns: c.columns, before: c.before ?? null, after: c.after ?? null })),
    entries: { total: entries.length, by_outcome: count(entries, (e) => e.outcome), by_kind: count(entries, (e) => `${e.outcome}:${e.kind}`), scored_notes: entries.filter((e) => scored.has(e.note)).length },
    model: { calls: st.calls ?? 0, questions_asked: st.questions ?? 0, per_record: recs.length ? Number(((st.calls ?? 0) / recs.length).toFixed(1)) : 0, by_step: st.by_step ?? {}, unparseable: st.unparseable ?? 0, outside_choices: st.outside_choices ?? 0, retries: st.retries ?? 0, unanswered: st.unanswered ?? 0, failed_calls: st.failed_calls ?? 0, http_retries: st.http_retries ?? 0, form_corrections: st.form_corrections ?? 0, tokens_in: st.input ?? 0, tokens_out: st.output ?? 0, providers: st.providers ?? {} },
    form_errors: { total: formErrors.length, by_kind: count(formErrors, (e) => `${e.kind}${e.attempt === 2 ? " (after the correction)" : ""}`) },
    disagreements: { total: disagreements.length, by_kind: count(disagreements, (d) => d.kind), pieces: st.pieces ?? 0, pieces_with_step3: st.pieces_with_step3_disagreement ?? 0 },
    questions: { total: questions.length, by_kind: count(questions, (q) => q.kind), to: count(questions, (q) => q.to) },
    split: { records: splits.length, pieces: splits.reduce((n, s) => n + s.pieces.length, 0), not_verbatim: splits.reduce((n, s) => n + s.pieces.filter((p) => !p.verbatim).length, 0), fallback: splits.filter((s) => s.fallback).length, uncovered_words: splits.reduce((n, s) => n + s.uncovered_words, 0) },
    created: { things: created.things, classes: created.classes, notes: created.notes.length },
    graph_errors: graphErrors.length,
    proposals: count(proposals, (p) => `${p.action}:${p.state?.status}`),
    other: { duplicates_refused: st.duplicates_refused ?? 0, source_errors: st.source_errors ?? 0, pipeline_errors: st.pipeline_errors ?? 0, record_errors: st.record_errors ?? 0, content_replaced: st.content_replaced ?? 0, graph_note_skipped: st.graph_note_skipped ?? 0 },
    wall: { filing_s: Math.round((usage.filing_ms ?? 0) / 1000), total_s: Math.round((usage.total_ms ?? 0) / 1000), model_s: Math.round((st.ms ?? 0) / 1000) },
  };
  const L = [];
  const t = data.pieces;
  L.push(`# Write pipeline, run ${data.run}`, "");
  L.push(`${t.pieces} labelled pieces: ${t.exact} exact, ${t.accepted} accepted, ${t.wrong} wrong, ${t.missing} missing. ${t.extra} extra entries, ${t.extraWrites} of them writes.`);
  const m = report.mainOnly?.totals;
  if (m) {
    L.push(`Scored on each piece's own entry alone (no second entry for held fields): ${m.exact} exact, ${m.accepted} accepted, ${m.wrong} wrong, ${m.missing} missing.`);
    data.pieces_main_only = m;
    const differs = report.mainOnly.notes.flatMap((n) => n.pieces.map((p, i) => ({ note: n.note, ...p, full: report.outcomes.notes.find((x) => x.note === n.note)?.pieces[i] }))).filter((p) => p.full && (p.full.verdict !== p.verdict || p.full.got !== p.got));
    for (const d of differs) L.push(`- ${d.note} "${d.about}": ${d.full.got ?? "nothing"} (${d.full.verdict}) with the second entries, ${d.got ?? "nothing"} (${d.verdict}) without`);
    data.main_only_differs = differs.map((d) => ({ note: d.note, about: d.about, with: [d.full.got, d.full.verdict], without: [d.got, d.verdict] }));
  }
  L.push(`Expected things linked: ${data.links.found} of ${data.links.expected}; links to a wrong row: ${data.links.wrong}. Named wrong actions: ${data.must_not.length ? data.must_not.map((m) => `${m.note} ${m.rule}`).join("; ") : "none"}.`);
  L.push(`Rows changed only with a Filed entry: ${data.rows_gate ? "pass" : "FAIL"}. Rows changed or added: ${data.changes.length}.`, "");
  L.push("## Model calls", "");
  L.push(`${data.model.calls} calls for ${data.records} records (${data.model.per_record} a record), ${data.model.tokens_in} tokens in and ${data.model.tokens_out} out. Wall time: filing ${data.wall.filing_s} s, whole run ${data.wall.total_s} s.`);
  L.push(`Answers that weren't JSON: ${data.model.unparseable}. Answers outside the choices: ${data.model.outside_choices}. Asked again: ${data.model.retries}. Never answered usably: ${data.model.unanswered}. Calls that failed outright: ${data.model.failed_calls}. Form corrections (code refused a value, one more try): ${data.model.form_corrections}.`);
  L.push(`By step: ${Object.entries(data.model.by_step).map(([k, v]) => `${k} ${v.calls} calls (${v.unparseable} not JSON, ${v.outside_choices} outside choices, ${v.unanswered} unanswered)`).join("; ")}.`);
  L.push(`Values a form refused: ${table(data.form_errors.by_kind)}.`, "");
  L.push("## Second opinion", "");
  L.push(`${data.disagreements.pieces_with_step3} of ${data.disagreements.pieces} pieces had a step 3 disagreement. All disagreements by kind: ${table(data.disagreements.by_kind)}.`);
  L.push(`Questions to writers: ${data.questions.total} (${table(data.questions.by_kind)}).`, "");
  L.push("## Entries", "", `${data.entries.total} entries: ${table(data.entries.by_outcome)}. By kind: ${table(data.entries.by_kind)}.`);
  L.push(`Proposals: ${table(data.proposals)}. New things: ${created.things.map((x) => `${x.name} (${x.class})`).join(", ") || "none"}. New classes: ${created.classes.map((x) => `${x.name} under ${x.parent}`).join(", ") || "none"}. Graph notes: ${data.created.notes}.`);
  L.push(`Split: ${data.split.pieces} pieces from ${data.split.records} records; ${data.split.not_verbatim} not the note's own words; ${data.split.uncovered_words} words of the notes in no piece; code fell back to whole sections ${data.split.fallback} times.`);
  L.push(`Other: ${table(data.other)}; graph write errors ${data.graph_errors}.`, "");
  L.push("## Source changes", "");
  if (!data.changes.length) L.push("No row changed.");
  for (const c of data.changes) L.push(`- ${c.kind} ${c.key}: ${c.columns.map((col) => `${col} ${JSON.stringify(c.before?.[col] ?? null)} -> ${JSON.stringify(c.after?.[col] ?? null)}`).join("; ")}`);
  L.push("", "## Every record", "");
  for (const r of recs) {
    const sp = splits.find((s) => s.note === r.note);
    const mine = entries.filter((e) => e.note === r.note);
    const sc = report.outcomes.notes.find((n) => n.note === r.note);
    L.push(`### ${r.note} (${r.person}): ${r.document.sections.map((s) => s.text).join(" / ")}`, "");
    for (const [i, p] of (sp?.pieces ?? []).entries()) {
      L.push(`- piece ${i}${p.verbatim ? "" : " (not the note's words)"}: "${p.text}"`);
      for (const e of mine.filter((x) => x.piece_index === i)) L.push(`  - **${e.outcome}** (${e.kind})${e.target?.key ? ` ${e.target.key}` : e.target?.table ? ` ${e.target.table}` : ""}${e.target?.fields && Object.keys(e.target.fields).length ? ` ${JSON.stringify(e.target.fields)}` : ""}${e.class ? ` class ${e.class}` : ""}${e.instances.length ? `; about ${e.instances.map((x) => nameOf.get(x) ?? x).join(", ")}` : ""}${e.reason ? `; ${e.reason}` : ""}${e.question ? `; asks: ${e.question}` : ""}`);
      for (const q of questions.filter((x) => x.note === r.note && x.piece === i && x.kind === "mention")) L.push(`  - asks (mention): ${q.question}`);
      for (const d of disagreements.filter((x) => x.note === r.note && x.piece === i)) L.push(`  - disagreed (step ${d.step}, ${d.kind}): ${d.detail}`);
    }
    if (sp?.uncovered_words) L.push(`- ${sp.uncovered_words} words of the note are in no piece`);
    if (sc) for (const p of sc.pieces) L.push(`- label: ${p.label} "${p.about}" -> ${p.got ?? "nothing"}: **${p.verdict}**${p.failure ? ` (${p.failure})` : ""}`);
    const link = report.links.notes.find((n) => n.note === r.note);
    if (link) L.push(`- links: missing ${link.missing.join(", ") || "none"}${link.wrong.length ? `; wrong ${link.wrong.join(", ")}` : ""}`);
    L.push("");
  }
  return { data, markdown: `${L.join("\n")}\n` };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop()) && process.argv[2]) {
  const dir = process.argv[2].replace(/\/$/, "");
  const snap = read(`${dir}/snapshot.json`);
  const i = process.argv.indexOf("--labels");
  if (i > 0) snap.meta.labels = process.argv[i + 1];
  console.log(writeReports(dir, snap).line);
}
