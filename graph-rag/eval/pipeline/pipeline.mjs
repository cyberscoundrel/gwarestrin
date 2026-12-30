// The write pipeline (an experiment; graph-rag/eval/pipeline/README.md): a record is filed in short fixed steps. Code
// does everything computable; the model only picks from choices it is handed.
//
//   1 intake     one model call splits the record into pieces. After that the orchestrator is this file's queue: it
//                polls nobody and judges nothing.
//   2 find       candidates.mjs: code searches the sources and the graph for every name, number and id in a piece
//   3 choose     the model picks from the shortlist (or none, or can't tell) and where the piece goes
//   4 fill       the model fills a form made from the table's shape; a graph note gets a class and its content
//   5 validate   forms.mjs: R16's conditions, by model/write-conditions.js
//   6 write      a graph write lands directly, with one fixed home; a source write is stored as a proposal and
//                executed by reference under the writer's rights (proposals.mjs)
//   7 second opinion   steps 3 and 4 are answered twice (agree.mjs); a disagreement becomes a question to the writer
//
// Outcomes, in the label vocabulary (R2): Filed (the source write landed, or the row already held it), Proposed (a
// validated write the writer's rights don't allow: it waits for someone who has them), Held (a question went back to
// the writer: the two calls disagreed, a row or a value wasn't clear, a model answer couldn't be read, or the row
// changed), Kept (no source write was due: the piece stays in the graph, as a note when both calls said so, and as
// part of its record in every case).
import { randomUUID } from "node:crypto";
import { normText, numbersIn } from "../../src/model/write-conditions.js";
import { ancestors, compareChoices, compareClasses, compareFields } from "./agree.mjs";
import { findCandidates, tokens } from "./candidates.mjs";
import { checkAnswer, shapeOf, sourceForm, referencesFor, validateAdd, validateUpdate } from "./forms.mjs";
import { ask } from "./llm.mjs";
import { execute } from "./proposals.mjs";
import { choosePrompt, fillPrompt, normalChoice, refusedMessage, seedOf, splitPrompt } from "./prompts.mjs";

export const SYSTEM = "mssql";
export const FIXED_HOME = "everyone";
const short = (t) => String(t).replace(/^dbo_/, "");

/** the source's tables, read whole through the read connection: { table: { pk, rows, shape } } */
export async function loadTables(read, shapes = {}, only = null) {
  const names = only ?? (await read.tables()).filter((t) => !/GwConnectionIdentity/i.test(t));
  const out = {};
  for (const t of names) {
    const d = await read.describe(t);
    const pk = d.pk?.length === 1 ? d.pk[0].name : null;
    if (!pk) continue; // a table whose key can't be learned can be neither named nor written
    out[t] = { pk, rows: await read.find(t, { first: 1000 }), shape: shapes[t] ?? null };
  }
  return out;
}

/** how a row's graph node is named: its name where it has one, else its table and key */
export function rowName(table, t, row) {
  const key = row[t.pk];
  if (typeof row.Name === "string" && row.Name.trim()) return row.Name.trim();
  if (typeof row.First_Name === "string") return `${row.First_Name} ${row.Last_Name ?? ""}`.trim() + ` (${key})`;
  return `${short(table).replace(/_/g, " ")} ${key}`;
}

const candidateName = (c, tables) => (c.kind === "thing" ? c.row.name : rowName(c.table, tables[c.table], c.row));

/** the split as code can judge it: is each piece the note's own words, and what of the note is in no piece */
export function checkSplit(sections, pieces) {
  const out = pieces.map((p) => {
    const text = normText(sections[p.section - 1] ?? "");
    return { ...p, verbatim: text.includes(normText(p.text)) };
  });
  const uncovered = sections.map((s, i) => {
    let rest = normText(s);
    for (const p of out.filter((x) => x.section === i + 1 && x.verbatim)) rest = rest.replace(normText(p.text), " ");
    const left = rest.replace(/[^\p{L}\p{N}]+/gu, " ").trim();
    return left.split(" ").filter(Boolean).length;
  });
  return { pieces: out, uncovered_words: uncovered.reduce((a, b) => a + b, 0) };
}

/**
 * File one record. `ctx`: {
 *   clients: { split, A, B },  stats, log(event), seed,
 *   tables, shapes, reload(table),          the source as read (loadTables), and a way to read a table again
 *   write,                                  the source's write connection (used only by the executor)
 *   store, rights(proposal),                proposals.mjs
 *   graph: { record(rec), things(), thingForRow(table, row), newThing(name, classKey), link(section, rid),
 *            pieceNode({...}), createClass({ name, parent, note }) }, classes(): [{ key, name, parents, ... }],
 *   entries: [], questions: [], splits: []  what the run records
 * }
 */
export async function fileRecord(ctx, rec) {
  const doc = await ctx.graph.record(rec);
  const sections = rec.document.sections.map((s) => s.text);
  const r = await ask({ client: ctx.clients.split, prompt: splitPrompt(rec, { fenced: Boolean(ctx.splitGuard) }), stats: ctx.stats, log: ctx.log, where: { note: rec.note } });
  let pieces;
  let fallback = false;
  // a piece cut at a clause keeps no trailing comma or semicolon
  if (r.ok) pieces = r.value.pieces.map((p) => ({ section: Number(p.section ?? 1), text: String(p.text).trim().replace(/[;,]+$/, "").trim() }));
  else {
    // no usable split: code files each section whole
    fallback = true;
    pieces = sections.map((text, i) => ({ section: i + 1, text }));
  }
  const split = checkSplit(sections, pieces);
  // the split guard (ctx.splitGuard; added after runs P-1 and P-2, where one split copied the prompt's own header
  // lines as pieces and another returned one sentence of four). Both faults are computable, so code mends them:
  //   - a piece that isn't the note's words and shares under 60% of its words with its section is not from the
  //     note, and is dropped;
  //   - a sentence of the note with under 60% of its words in any piece was left out, and becomes a piece.
  const share = (words, have) => (words.length ? words.filter((w) => have.has(w)).length / words.length : 0);
  let dropped = [];
  const recovered = [];
  if (ctx.splitGuard) {
    dropped = split.pieces.filter((p) => !p.verbatim && share(tokens(p.text), new Set(tokens(sections[p.section - 1] ?? ""))) < 0.6);
    if (dropped.length) split.pieces = split.pieces.filter((p) => !dropped.includes(p));
    sections.forEach((s, i) => {
      const have = new Set(split.pieces.filter((p) => p.section === i + 1).flatMap((p) => tokens(p.text)));
      for (const sentence of String(s).split(/(?<=[.?!;])\s+/).map((x) => x.trim().replace(/[;,]+$/, "").trim())) {
        const ws = tokens(sentence);
        if (ws.length >= 3 && share(ws, have) < 0.6) recovered.push({ section: i + 1, text: sentence, verbatim: true, recovered: true });
      }
    });
    if (recovered.length) split.pieces = [...split.pieces, ...recovered].sort((a, b) => a.section - b.section);
    ctx.stats.split_pieces_dropped = (ctx.stats.split_pieces_dropped ?? 0) + dropped.length;
    ctx.stats.split_pieces_recovered = (ctx.stats.split_pieces_recovered ?? 0) + recovered.length;
  }
  ctx.splits.push({ note: rec.note, record: doc.docId, fallback, sections, ...split, dropped, recovered: recovered.length });
  ctx.log({ note: rec.note, step: "split-check", fallback, pieces: split.pieces, dropped, recovered, uncovered_words: split.uncovered_words });
  for (const [i, piece] of split.pieces.entries()) {
    try {
      await filePiece(ctx, rec, doc, piece, i);
    } catch (e) {
      // a piece the code failed on is never dropped: it is Held with what went wrong
      ctx.stats.pipeline_errors = (ctx.stats.pipeline_errors ?? 0) + 1;
      ctx.log({ note: rec.note, piece: i, step: "error", error: String(e?.stack ?? e).slice(0, 1500) });
      addEntry(ctx, rec, doc, piece, i, { outcome: "held", reason: `the pipeline failed on this piece: ${String(e?.message ?? e).slice(0, 200)}`, question: null, kind: "pipeline-error" });
    }
  }
  return doc;
}

function addEntry(ctx, rec, doc, piece, index, { outcome, target = null, cls = null, instances = [], reason = null, question = null, kind = null, detail = null }) {
  const entry = {
    id: randomUUID(),
    outcome,
    record: doc.docId,
    section: doc.sections[piece.section - 1] ?? null,
    home: FIXED_HOME,
    piece: piece.text,
    piece_index: index,
    class: cls,
    instances: [...new Set(instances)],
    target,
    recorder: rec.person,
    worker: "pipeline",
    reason,
    question,
    at: new Date().toISOString(),
    note: rec.note,
    kind,
    detail,
  };
  ctx.entries.push(entry);
  if (outcome === "held") ctx.questions.push({ note: rec.note, piece: index, to: rec.person, kind: kind ?? "held", question: question ?? reason, entry: entry.id });
  ctx.log({ note: rec.note, piece: index, step: "entry", outcome, kind, target, reason, question });
  return entry;
}

const targetOf = (table, keyValue, fields) => ({ key: `${SYSTEM}:${table}:${keyValue}`, table: `${SYSTEM}:${table}`, fields });

export async function filePiece(ctx, rec, doc, piece, index) {
  const where = { note: rec.note, piece: index };
  const d = rec.document;
  const text = d.sections[piece.section - 1].text; // what R16's conditions are tested against: the note's own section
  const section = doc.sections[piece.section - 1];
  const classes = await ctx.classes();
  const things = (await ctx.graph.things()).filter((t) => !t.keys?.length);
  const shortlist = findCandidates({ piece: piece.text, note: text, tables: ctx.tables, things });
  ctx.log({ ...where, step: "candidates", groups: shortlist.groups.map((g) => ({ ...g, keys: g.candidates.map((id) => shortlist.candidates[id].key) })), related: shortlist.related.map((id) => shortlist.candidates[id].key), context: shortlist.context.map((id) => shortlist.candidates[id].key), unmatched: shortlist.unmatched });
  const seed = seedOf(ctx.seed ?? 0, rec.note, index);
  const thingClasses = classes.filter((k) => k.rows_are_nodes || ["agent", "resource", "organization"].includes(k.key));
  const readers = ["A", "B"];

  // ---- step 3, twice ----
  const chosen = await Promise.all(readers.map((reader) => ask({ client: ctx.clients[reader], prompt: choosePrompt({ rec, piece, shortlist, thingClasses, reader, seed }), stats: ctx.stats, log: ctx.log, where: { ...where, reader } })));
  if (chosen.some((c) => !c.ok)) return addEntry(ctx, rec, doc, piece, index, { outcome: "held", kind: "unreadable", reason: "a model answer could not be read after one retry (step 3)", question: `We couldn't file this part of your note: "${piece.text}". Could you say what it should change, or that it is only a note?` });
  const [a, b] = chosen.map((c) => normalChoice(c.value, shortlist));
  const cmp = compareChoices(a, b, shortlist);
  ctx.log({ ...where, step: "compare-choices", a, b, result: cmp });
  for (const x of cmp.disagreements) ctx.disagreements.push({ ...where, step: 3, ...x });
  ctx.stats.pieces = (ctx.stats.pieces ?? 0) + 1;
  if (cmp.disagreements.length) ctx.stats.pieces_with_step3_disagreement = (ctx.stats.pieces_with_step3_disagreement ?? 0) + 1;

  // ---- links: what steps 2 and 3 resolved ----
  const linked = new Map(); // rid -> name
  const linkCandidate = async (id) => {
    const c = shortlist.candidates[id];
    if (!c) return null;
    const rid = c.kind === "thing" ? c.rid : await ctx.graph.thingForRow(c.table, c.row[ctx.tables[c.table].pk], rowName(c.table, ctx.tables[c.table], c.row));
    if (!rid) return null;
    await ctx.graph.link(section, rid);
    linked.set(rid, candidateName(c, ctx.tables));
    return rid;
  };
  for (const id of cmp.links) await linkCandidate(id);
  for (const uid of cmp.newThings) {
    const u = shortlist.unmatched.find((x) => x.id === uid);
    const k = compareClasses({ class: a.unmatched[uid].slice(4) }, { class: b.unmatched[uid].slice(4) }, classes);
    if (!k.ok) {
      ctx.disagreements.push({ ...where, step: 3, kind: "new-thing-class", detail: `${u.term}: ${k.a} / ${k.b}` });
      continue;
    }
    const rid = await ctx.graph.newThing(u.term, k.class);
    if (rid) {
      await ctx.graph.link(section, rid);
      linked.set(rid, u.term);
      ctx.created.things.push({ ...where, name: u.term, class: k.class, rid });
    }
  }
  for (const q of cmp.linkQuestions) {
    const g = shortlist.groups.find((x) => x.id === q.group);
    const names = g.candidates.map((id) => candidateName(shortlist.candidates[id], ctx.tables));
    ctx.questions.push({ ...where, to: rec.person, kind: "mention", question: `In "${piece.text}", which ${g.table === "graph" ? "one" : short(g.table).replace(/_/g, " ").toLowerCase()} do you mean by "${g.term}": ${names.join(", or ")}${names.length === 1 ? ", or someone or something else" : ""}?`, a: q.a, b: q.b, agreed: q.a === q.b });
  }

  // ---- the piece as a whole ----
  let main = null;
  const instances = () => [...linked.keys()];
  if (cmp.question) {
    const q = cmp.question;
    const name = (t) => (typeof t === "string" && t.startsWith("new_row:") ? `a new ${short(t.slice(8))} row` : shortlist.candidates[t] ? candidateName(shortlist.candidates[t], ctx.tables) : null);
    const question =
      q.kind === "destination"
        ? `"${piece.text}": should this change a record in the system${name(q.targetA) || name(q.targetB) ? ` (${[name(q.targetA), name(q.targetB)].filter(Boolean).join(" or ")})` : ""}, or is it only a note?`
        : q.kind === "target"
          ? `"${piece.text}": which record should this change: ${[name(q.a), name(q.b)].filter(Boolean).join(", or ") || "which one"}?`
          : `"${piece.text}": this should change a record, but the note doesn't say which one. Which do you mean?`;
    // the entry names a row only when the question is about one row and no other
    const rowsAsked = [...new Set([q.a, q.b, q.targetA, q.targetB].filter((x) => shortlist.candidates[x]))];
    const t = rowsAsked[0];
    const tbl = t ? shortlist.candidates[t].table : [q.a, q.b, q.targetA, q.targetB].find((x) => typeof x === "string" && x.startsWith("new_row:"))?.slice(8);
    const oneRow = rowsAsked.length === 1 ? `${SYSTEM}:${shortlist.candidates[t].key}` : null;
    main = addEntry(ctx, rec, doc, piece, index, { outcome: "held", kind: q.kind, question, reason: `the two calls ${q.kind === "target-unclear" ? "both couldn't tell which row" : `disagreed (${q.kind}: ${q.a} / ${q.b})`}`, instances: instances(), target: tbl ? { table: `${SYSTEM}:${tbl}`, key: oneRow, fields: {} } : null, detail: q });
    return main;
  }

  // ---- step 4, twice ----
  const wantsSource = cmp.source.wants;
  const wantsGraph = cmp.graph.wants;
  let form = null;
  let table = null;
  let row = null;
  let shape = null;
  if (wantsSource) {
    const t = cmp.source.target;
    const isAdd = t.startsWith("new_row:");
    table = isAdd ? t.slice(8) : shortlist.candidates[t].table;
    const tb = ctx.tables[table];
    if (!isAdd) {
      row = tb.rows.find((r) => String(r[tb.pk]) === String(shortlist.candidates[t].row[tb.pk])) ?? shortlist.candidates[t].row;
      await linkCandidate(t);
    }
    const info = shortlist.tables[table];
    shape = shapeOf(info, ctx.shapes[table] ?? null);
    const offered = {};
    for (const c of Object.values(shortlist.candidates)) if (c.kind === "row") (offered[c.table] ??= []).push(c.row[ctx.tables[c.table].pk]);
    form = sourceForm({ info, row, offered, recordedAt: d.recorded_at });
  }
  if (!wantsSource && !wantsGraph) {
    // no source write is due and the two calls didn't both ask for a graph note: the record itself keeps it
    return addEntry(ctx, rec, doc, piece, index, { outcome: "kept", kind: a.destination === b.destination ? "neither" : "graph-part-disagreed", instances: instances(), reason: `no source write due (${a.destination} / ${b.destination}); the record keeps it, no graph note` });
  }
  // a note's class says what kind of statement it is. Classes that hold things (those with a source table, and
  // everything under agent and resource) are not offered: the things a piece mentions are linked, not classed here
  const noteClasses = classes.filter((k) => !k.record_table && !ancestors(k.key, classes).some((x) => x === "agent" || x === "resource"));
  const graphPart = wantsGraph ? { classes: noteClasses } : null;
  const references = form ? referencesFor(shape, ctx.tables) : {};
  const fill = async (reader) => {
    const prompt = fillPrompt({ rec, piece, form, graph: graphPart, reader, seed, links: [...linked.values()] });
    let r = await ask({ client: ctx.clients[reader], prompt, stats: ctx.stats, log: ctx.log, where: { ...where, reader } });
    if (!r.ok) return null;
    let checked = form ? checkAnswer(r.value, form, { text, recordedAt: d.recorded_at, shape, references, row }) : { fields: {}, errors: [], defaulted: [], dropped: [] };
    if (checked.errors.length) {
      // step 4's one correction: the form refuses values, the same call answers once more
      ctx.stats.form_corrections = (ctx.stats.form_corrections ?? 0) + 1;
      for (const e of checked.errors) ctx.formErrors.push({ ...where, reader, attempt: 1, table, ...e });
      const again = await ask({ client: ctx.clients[reader], prompt: { ...prompt, meta: { ...prompt.meta, refused: checked.errors } }, stats: ctx.stats, log: ctx.log, where: { ...where, reader, correction: true }, history: [...r.messages, { role: "user", content: refusedMessage(checked.errors) }] });
      if (again.ok) {
        r = again;
        checked = checkAnswer(r.value, form, { text, recordedAt: d.recorded_at, shape, references, row });
        for (const e of checked.errors) ctx.formErrors.push({ ...where, reader, attempt: 2, table, ...e });
      }
    }
    return { value: r.value, ...checked };
  };
  const fills = await Promise.all(readers.map(fill));
  if (fills.some((f) => !f)) return addEntry(ctx, rec, doc, piece, index, { outcome: "held", kind: "unreadable", reason: "a model answer could not be read after one retry (step 4)", question: `We couldn't file this part of your note: "${piece.text}". Could you say it again with the values you mean?`, instances: instances(), target: table ? { table: `${SYSTEM}:${table}`, key: row ? `${SYSTEM}:${table}:${row[ctx.tables[table].pk]}` : null, fields: {} } : null });
  const [fa, fb] = fills;

  // ---- steps 5 and 6: the source write ----
  const extraHeld = [];
  if (wantsSource) {
    const tb = ctx.tables[table];
    const cf = compareFields(fa.fields, fb.fields, form);
    for (const x of cf.disagreed) ctx.disagreements.push({ ...where, step: 4, kind: "field", detail: `${short(table)}.${x.column}: ${JSON.stringify(x.a)} / ${JSON.stringify(x.b)}` });
    const refused = [...new Set([...fa.errors, ...fb.errors].filter((e) => e.kind !== "required" && !(e.column in cf.agreed) && !cf.disagreed.some((x) => x.column === e.column)).map((e) => e.column))];
    const heldFields = [...cf.disagreed.map((x) => ({ column: x.column, why: `two readings: ${x.a === null ? "nothing" : JSON.stringify(x.a)} and ${x.b === null ? "nothing" : JSON.stringify(x.b)}`, kind: "disagreed", values: [x.a, x.b] })), ...refused.map((c) => ({ column: c, why: [...fa.errors, ...fb.errors].find((e) => e.column === c).why, kind: "refused", values: [fa.value?.fields?.[c] ?? null, fb.value?.fields?.[c] ?? null] }))];
    const already = fa.dropped.filter((c) => fb.dropped.includes(c) && c !== tb.pk);
    ctx.log({ ...where, step: "compare-fields", table, key: row ? row[tb.pk] : null, a: fa.fields, b: fb.fields, agreed: cf.agreed, held: heldFields, already });
    const keyValue = row ? row[tb.pk] : null;
    const fieldQuestion = (hs) => `"${piece.text}": for ${row ? `${short(table)} ${keyValue}` : `a new ${short(table)} entry`}, ${hs.map((h) => `${h.column} isn't settled (${h.why})`).join("; ")}. What should ${hs.length > 1 ? "they" : "it"} be?`;
    const holdFields = (hs) => extraHeld.push({ outcome: "held", kind: hs.every((h) => h.kind === "disagreed") ? "fields-disagreed" : hs.every((h) => h.kind !== "disagreed") ? "fields-refused" : "fields-mixed", question: fieldQuestion(hs), reason: hs.map((h) => `${h.column}: ${h.why}`).join("; "), target: targetOf(table, keyValue ?? "new", Object.fromEntries(hs.map((h) => [h.column, h.values[0] ?? h.values[1]]))), instances: instances(), detail: hs });
    const settle = async (action, fields, validated, expected) => {
      const p = ctx.store.put({ record: doc.docId, piece: index, action, table, key: keyValue, fields, expected, writer: { person: rec.person, position: d.position }, text: piece.text, validated });
      if (p.duplicate) {
        ctx.stats.duplicates_refused = (ctx.stats.duplicates_refused ?? 0) + 1;
        return addEntry(ctx, rec, doc, piece, index, { outcome: "held", kind: "duplicate", reason: `a write for this piece and target is already stored (${p.id}): refused`, target: targetOf(table, keyValue ?? "new", fields), instances: instances() });
      }
      const res = await execute(p.id, { store: ctx.store, write: ctx.write, rights: ctx.rights });
      ctx.log({ ...where, step: "execute", proposal: p.id, result: res });
      if (res.status === "written") {
        await ctx.reload(table);
        const key = action === "add" ? res.row?.[tb.pk] : keyValue;
        return addEntry(ctx, rec, doc, piece, index, { outcome: "filed", kind: action, target: targetOf(table, key, fields), instances: instances(), reason: action === "add" ? `added: ${SYSTEM}:${table}:${key}` : null, detail: { proposal: p.id } });
      }
      if (res.status === "needs_rights") return addEntry(ctx, rec, doc, piece, index, { outcome: "proposed", kind: "needs-rights", target: targetOf(table, keyValue ?? "new", fields), instances: instances(), reason: `needs someone who has the rights: ${res.why}`, detail: { proposal: p.id } });
      if (res.status === "stale") return addEntry(ctx, rec, doc, piece, index, { outcome: "held", kind: "stale", target: targetOf(table, keyValue, fields), instances: instances(), reason: res.why, question: `"${piece.text}": ${short(table)} ${keyValue} changed while this was being filed (${res.changed.join(", ")}). Is your note still right?` });
      ctx.stats.source_errors = (ctx.stats.source_errors ?? 0) + 1;
      return addEntry(ctx, rec, doc, piece, index, { outcome: "held", kind: "source-error", target: targetOf(table, keyValue ?? "new", fields), instances: instances(), reason: `the source refused or failed: ${res.error ?? res.why}`, question: null });
    };
    if (row) {
      if (!Object.keys(cf.agreed).length) {
        if (heldFields.length) main = addEntry(ctx, rec, doc, piece, index, { outcome: "held", kind: heldFields.every((h) => h.kind === "disagreed") ? "fields-disagreed" : "fields-refused", question: fieldQuestion(heldFields), reason: heldFields.map((h) => `${h.column}: ${h.why}`).join("; "), target: targetOf(table, keyValue, Object.fromEntries(heldFields.map((h) => [h.column, h.values[0] ?? h.values[1]]))), instances: instances(), detail: heldFields });
        else if (already.length) main = addEntry(ctx, rec, doc, piece, index, { outcome: "filed", kind: "already", reason: "the row already held it: nothing written", target: targetOf(table, keyValue, Object.fromEntries(already.map((c) => [c, row[c]]))), instances: instances() });
        else main = addEntry(ctx, rec, doc, piece, index, { outcome: "held", kind: "nothing-to-write", question: `"${piece.text}": this looks like a change to ${short(table)} ${keyValue}, but the note gives no value to write. What should change?`, reason: "both calls named the row and neither gave a value", target: targetOf(table, keyValue, {}), instances: instances() });
      } else {
        const v = validateUpdate({ text, table, row, fields: cf.agreed, tables: ctx.tables, shape, recordedAt: d.recorded_at });
        ctx.log({ ...where, step: "validate", action: "update", table, key: keyValue, ok: v.ok, failed: v.failed, row: v.row, why: v.why, passing: v.passing, failing: v.failing });
        if (v.unchanged) main = addEntry(ctx, rec, doc, piece, index, { outcome: "filed", kind: "already", reason: "the row already held it: nothing written", target: targetOf(table, keyValue, cf.agreed), instances: instances() });
        else if (v.failed === 2) main = addEntry(ctx, rec, doc, piece, index, { outcome: "held", kind: "row-not-named", question: `"${piece.text}": ${v.why} Which record do you mean?`, reason: v.why, target: targetOf(table, keyValue, cf.agreed), instances: instances() });
        else {
          for (const [c, val] of Object.entries(v.failing)) heldFields.push({ column: c, why: v.values.find((x) => x.column === c)?.why ?? "not in the note", kind: "refused", values: [val, val] });
          if (Object.keys(v.passing).length) {
            main = await settle("update", v.passing, { row: v.row.how }, { ...row });
            if (heldFields.length) holdFields(heldFields);
          } else main = addEntry(ctx, rec, doc, piece, index, { outcome: "held", kind: "fields-refused", question: fieldQuestion(heldFields), reason: v.why, target: targetOf(table, keyValue, v.failing), instances: instances(), detail: heldFields });
        }
      }
    } else {
      const required = form.columns.filter((c) => c.required).map((c) => c.name);
      const missing = required.filter((c) => !(c in cf.agreed));
      if (missing.length || !Object.keys(cf.agreed).length) {
        const why = missing.length ? `a new ${short(table)} row needs ${missing.join(", ")}, and ${missing.map((c) => heldFields.find((h) => h.column === c)?.why ?? "the note doesn't give it").join("; ")}` : "neither call gave a value";
        main = addEntry(ctx, rec, doc, piece, index, { outcome: "held", kind: missing.some((c) => cf.disagreed.some((x) => x.column === c)) ? "fields-disagreed" : "add-incomplete", question: `"${piece.text}": to record this as a new ${short(table)} entry, ${why}. What should it say?`, reason: why, target: targetOf(table, "new", cf.agreed), instances: instances(), detail: heldFields });
      } else {
        const v = validateAdd({ text, table, data: cf.agreed, tables: ctx.tables, shape, recordedAt: d.recorded_at });
        ctx.log({ ...where, step: "validate", action: "add", table, ok: v.ok, failed: v.failed, why: v.why, passing: v.passing, failing: v.failing, existing: v.existing?.key ?? null });
        const passing = v.passing;
        for (const [c, val] of Object.entries(v.failing)) heldFields.push({ column: c, why: v.values.find((x) => x.column === c)?.why ?? "not in the note", kind: "refused", values: [val, val] });
        if (v.existing?.key !== undefined && v.existing?.key !== null && v.ok) main = addEntry(ctx, rec, doc, piece, index, { outcome: "filed", kind: "already", reason: "the row already held it: nothing written", target: targetOf(table, v.existing.key, cf.agreed), instances: instances() });
        else if (required.some((c) => !(c in passing)) || !Object.keys(passing).length) main = addEntry(ctx, rec, doc, piece, index, { outcome: "held", kind: "add-incomplete", question: `"${piece.text}": to record this as a new ${short(table)} entry: ${v.why}`, reason: v.why, target: targetOf(table, "new", cf.agreed), instances: instances(), detail: heldFields });
        else {
          main = await settle("add", passing, { add: true }, null);
          if (heldFields.length) holdFields(heldFields);
        }
      }
    }
  }

  // ---- step 6: the graph note ----
  if (wantsGraph) {
    const pick = (f) => (f.value.class === "new" ? { class: "new", name: String(f.value.new_class?.name ?? "").trim(), parent: f.value.new_class?.parent } : { class: f.value.class });
    const k = compareClasses(pick(fa), pick(fb), classes);
    ctx.log({ ...where, step: "compare-class", a: pick(fa), b: pick(fb), result: k });
    if (pick(fa).class !== pick(fb).class || (pick(fa).class === "new" && pick(fa).parent !== pick(fb).parent)) ctx.disagreements.push({ ...where, step: 4, kind: k.ok ? "class-settled-by-ancestor" : "class", detail: `${pick(fa).class === "new" ? `new under ${pick(fa).parent}` : pick(fa).class} / ${pick(fb).class === "new" ? `new under ${pick(fb).parent}` : pick(fb).class}` });
    if (k.ok) {
      let classKey = k.class;
      if (k.class === "new") {
        const made = await ctx.graph.createClass({ name: k.new.name, parent: k.new.parent, note: piece.text, record: doc.docId });
        classKey = made?.key ?? k.new.parent;
        if (made?.created) ctx.created.classes.push({ ...where, name: k.new.name, parent: k.new.parent, key: made.key });
      }
      // the note's content is the first call's; a number the note doesn't give sends it back to the note's own words
      let content = String(fa.value.content ?? "").trim();
      const given = new Set(numbersIn(text));
      if (numbersIn(content).some((n) => !given.has(n))) {
        ctx.stats.content_replaced = (ctx.stats.content_replaced ?? 0) + 1;
        content = piece.text;
      }
      const node = await ctx.graph.pieceNode({ record: doc.docId, section, text: piece.text, content, classKey, things: instances(), note: rec.note, index });
      ctx.created.notes.push({ ...where, class: classKey, content, rid: node });
      if (!main) main = addEntry(ctx, rec, doc, piece, index, { outcome: "kept", kind: "graph-note", cls: classKey, instances: instances(), detail: { node, content } });
    } else if (!main) {
      main = addEntry(ctx, rec, doc, piece, index, { outcome: "held", kind: "class", question: `"${piece.text}": what kind of thing is this: ${k.a} or ${k.b}?`, reason: `the two calls put it under classes with nothing in common (${k.a} / ${k.b})`, instances: instances() });
    } else ctx.stats.graph_note_skipped = (ctx.stats.graph_note_skipped ?? 0) + 1;
  }
  for (const h of extraHeld) addEntry(ctx, rec, doc, piece, index, h);
  return main;
}

/** file the records, a few at a time, in order of arrival */
export async function runQueue(ctx, records, { concurrency = 4 } = {}) {
  let next = 0;
  const worker = async () => {
    while (next < records.length) {
      const rec = records[next++];
      const t0 = Date.now();
      try {
        await fileRecord(ctx, rec);
      } catch (e) {
        ctx.stats.record_errors = (ctx.stats.record_errors ?? 0) + 1;
        ctx.log({ note: rec.note, step: "record-error", error: String(e?.stack ?? e).slice(0, 1500) });
      }
      ctx.log({ note: rec.note, step: "record-done", ms: Date.now() - t0 });
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, concurrency) }, worker));
}

export const newContext = (over = {}) => ({ stats: null, entries: [], questions: [], splits: [], disagreements: [], formErrors: [], created: { things: [], classes: [], notes: [] }, log: () => {}, ...over });
