/**
 * Notes: what a person asked to keep, stored whole in the document store, with an entry and one entry per section in the
 * graph; reading it back; and what came of filing it (fileNote, noteResult: note-tools.js).
 *
 * Every section starts at the writer's own position (R11.5), is held no lower than what the writing agent read, the
 * person's own notes aside (R11.13), and is checked once by the restrict-only typed check (R4; check.js through
 * floor.js placeEntities): uncertain holds one level higher, no answer is admin-only until checked (R11.11). The title
 * and description take the strictest home among its sections (R11.13; document-home.js). Once written, its sections are
 * queued for a filing worker (worker-pool.js splits them by home, R11.6).
 */
import { createHash } from "node:crypto";
import { canSee, effectiveHome, homeName } from "./positions.js";
import { liveClause, parseValidUntil } from "./extent.js";
import { createDocStore } from "./docstore.js";
import { chunk, MAX_CHARS, MAX_SECTIONS, normalizeDocument, preview, sectionChunks, sectionName, stableUuid } from "./documents.js";
import { DOC_STORE, log } from "./context.js";
import { adbCommand, adbQuery, ENTITY_LABEL, PENDING_ID_RE } from "./db.js";
import { homeFilter, personOf, positionMap, resolveWriteHome, writerOf } from "./scope.js";
import { derivedFloor, recordReads } from "./floor.js";
import { decideWrite, queueWrite, upsertEntities } from "./write.js";
import { settleDocument, untitled } from "./document-home.js";
import { resultFor } from "./job-writes.js";
import { firstJob } from "./pool.js";
import { enqueue, worker } from "./worker-pool.js";

/** ---- documents (see documents.js and docstore.js) ---- */

export const docStore = createDocStore(DOC_STORE);
let ingestQueue = Promise.resolve(); // one document at a time (the check and embedding are the cost)
const taking = new Set(); // ids of the notes this process is taking in now
const chunkCache = new Map(); // doc id -> chunks (deterministic from the stored text)

export async function ensureDocumentSchema() {
  for (const prop of ["_doc_id", "_doc_title", "_doc_status", "_doc_base", "_heading_own"]) await adbCommand(`CREATE PROPERTY ${ENTITY_LABEL}.${prop} IF NOT EXISTS STRING`).catch(() => {});
  await adbCommand(`CREATE PROPERTY ${ENTITY_LABEL}._section IF NOT EXISTS INTEGER`).catch(() => {});
  await adbCommand(`CREATE INDEX IF NOT EXISTS ON ${ENTITY_LABEL} (_doc_id) NOTUNIQUE`).catch(() => {});
  for (const t of ["PART_OF", "NEXT"]) await adbCommand(`CREATE EDGE TYPE ${t} IF NOT EXISTS`).catch(() => {});
}

export async function storedChunks(docId) {
  if (chunkCache.has(docId)) return chunkCache.get(docId);
  const { text, meta } = await docStore.get(docId);
  // a record's sections are the spans its ingest stored (older texts without spans are chunked as they read)
  const cs = Array.isArray(meta?.sections) ? sectionChunks(text, meta.sections) : chunk(text);
  if (chunkCache.size > 50) chunkCache.delete(chunkCache.keys().next().value);
  chunkCache.set(docId, cs);
  return cs;
}

async function edgeOnce(type, from, to) {
  const out = await adbQuery(`SELECT @in AS dst FROM (SELECT expand(outE('${type}')) FROM ${from})`).catch(() => []);
  if (out.some((e) => String(e.dst) === to)) return;
  await adbCommand(`CREATE EDGE ${type} FROM ${from} TO ${to}`);
}

/** a name of its own for a document whose title is taken: short enough that sectionName keeps the id, so its sections are distinct too */
const distinctTitle = (base, docId) => `${String(base).slice(0, 68)} (${docId.slice(0, 8)})`;

/**
 * The name a record goes under at this origin: its title, unless another document or entry already holds that
 * name or one of the section names it would use. A reused title is usually a different record: it is written
 * beside the earlier one, never over it.
 */
async function recordTitle(base, docId, origin, spans) {
  const names = [base, ...spans.map((sp) => sectionName(base, sp.index, sp.heading))];
  const taken = await adbQuery(`SELECT _doc_id FROM ${ENTITY_LABEL} WHERE name IN :names AND _origin = :origin AND (_doc_id IS NULL OR _doc_id <> :doc) LIMIT 1`, { names, origin, doc: docId });
  return taken.length ? distinctTitle(base, docId) : base;
}

/**
 * Ingest a stored record: its sections (each checked once, starting at its recorder's position and no lower
 * than what its writer read), then its entry at the strictest home among them (settleDocument), and their
 * links. A record is never replaced: running one again (a retry, a failed ingest) finishes what is missing
 * and adds nothing.
 */
async function ingestDocument(p) {
  const { text, meta } = await docStore.get(p.doc_id);
  const chunks = Array.isArray(meta?.sections) ? sectionChunks(text, meta.sections) : chunk(text);
  chunkCache.set(p.doc_id, chunks);
  // December: when its sections were filed, so the connecting pass lists what is new
  const filedAt = Number.isNaN(Date.parse(p.written_at ?? "")) ? new Date().toISOString() : new Date(p.written_at).toISOString();
  const vu = p.valid_until; // ISO, "lasting", or undefined: as resolved when it was written
  const keyOf = (name, kind) => adbQuery(`SELECT @rid AS rid, _home, _doc_id, _on_record FROM ${ENTITY_LABEL} WHERE name = :name AND _origin = :origin AND _kind = :kind LIMIT 1`, { name, origin: p.home, kind });
  const title = await recordTitle(p.title, p.doc_id, p.home, chunks);
  p = { ...p, title };
  // a section keeps the name it has (a re-run); a new one has no title until settled
  const held = await adbQuery(`SELECT name, _section FROM ${ENTITY_LABEL} WHERE _kind = 'section' AND _doc_id = :d`, { d: p.doc_id });
  const nameOf = (c) => held.find((r) => Number(r._section) === c.index)?.name ?? sectionName(untitled(p.doc_id), c.index, c.heading);
  for (let i = 0; i < chunks.length; i += 32) {
    await upsertEntities({
      entities: chunks.slice(i, i + 32).map((c) => ({
        name: nameOf(c),
        facets: { identity: preview(c.text) },
        _embed: { identity: c.embedText },
        // the check reads the whole section (the facet is a preview), and so does its recheck
        _text: c.text,
        ...(c.heading ? { properties: { heading: c.heading } } : {}),
        ...(vu ? { valid_until: vu } : {}),
        _system: { _kind: "section", _doc_id: p.doc_id, _doc_title: untitled(p.doc_id), _section: c.index, _filed_at: filedAt, _text_full: c.text },
      })),
      // R11.5: a section starts at the position of the person who put it on record
      home: p.home,
      written_by: p.written_by,
      // R11.13: an agent cannot write lower than what it read (the person's own notes don't count)
      floor: p.floor ?? p.home,
      regrade_floor: p.floor,
      written_at: p.written_at,
    });
  }
  // R11.13: the title takes the strictest home among its sections; its own floor is what its writer read
  const base = p.floor ?? p.home;
  const titleHome = (await settleDocument(p.doc_id, { title: p.title, base })) ?? base;
  const description = p.description ?? `${p.title}, put on the graph by ${p.record?.recorded_by ?? "a person"}`;
  await upsertEntities({
    entities: [
      {
        name: p.title,
        facets: { identity: `${p.title}: ${description}` },
        properties: { description, sections: chunks.length, characters: text.length, on_record: true, ...(p.file ? { file: p.file } : {}) },
        ...(vu ? { valid_until: vu } : {}),
        _system: {
          _kind: "document",
          _doc_id: p.doc_id,
          _doc_status: "ingesting",
          _doc_base: base,
          // the on-record marker (model/schema.js): who put it on record, under which position, why
          ...(p.record ? { _recorded_by: p.record.recorded_by, _recorded_at: p.record.recorded_at, _record_position: p.record.position, _record_reason: p.record.reason } : {}),
        },
      },
    ],
    home: p.home,
    written_by: p.written_by,
    floor: p.floor,
    written_at: p.written_at,
    // not checked on its own: it goes where its most restricted section is (R11.13)
    decided: [{ home: titleHome, note: `with its most restricted section (${homeName(positionMap, titleHome)})`, graded: true }],
  });
  const doc = (await keyOf(p.title, "document"))[0];
  if (!doc) throw new Error("the document entry wasn't written");
  // a boolean can't ride in _system (strings and numbers only): set the marker itself here
  await adbCommand(`UPDATE ${String(doc.rid)} SET _on_record = true`);
  const sections = await adbQuery(`SELECT @rid AS rid, _home, _section FROM ${ENTITY_LABEL} WHERE _kind = 'section' AND _doc_id = :d ORDER BY _section`, { d: p.doc_id });
  for (const [i, s] of sections.entries()) {
    await edgeOnce("PART_OF", String(s.rid), String(doc.rid));
    if (sections[i + 1]) await edgeOnce("NEXT", String(s.rid), String(sections[i + 1].rid));
  }
  // a section's check can have finished after the first settling (a recheck): settle once more
  await settleDocument(p.doc_id);
  await adbCommand(`UPDATE ${String(doc.rid)} SET _doc_status = 'ready'`);
  // a worker files each section, one thread per home (worker-pool.js filingJob); queued last, when the whole note is there
  const kind = firstJob(worker.pool);
  if (kind) for (const s of sections) await enqueue(kind, { rid: String(s.rid) }, { key: `${kind}:${s.rid}` });
  log.info(`note "${p.title}" (${p.doc_id}): ${sections.length} sections, by ${p.record?.recorded_by ?? p.written_by ?? "?"}${p.file ? ` from the file ${p.file}` : ""}`);
  return { doc_id: p.doc_id, sections: sections.length, on_record: true };
}

/**
 * Stored texts nothing refers to any more (their entries were deleted some
 * other way): removed once a day old, so a deleted document doesn't linger.
 * A pending ingest still refers to its text.
 */
export async function sweepOrphanDocuments(minAgeMs = 86_400_000) {
  if (!docStore?.list) return 0;
  const stored = await docStore.list();
  if (stored.length === 0) return 0;
  let rows;
  try {
    rows = await adbQuery(`SELECT _doc_id FROM ${ENTITY_LABEL} WHERE _kind IN ['document', 'section'] AND _doc_id IS NOT NULL LIMIT 100000`);
  } catch {
    return 0; // can't tell what's live: remove nothing
  }
  const live = new Set(rows.map((r) => r._doc_id));
  const pending = (await adbQuery("SELECT payload FROM PendingWrite WHERE kind = 'ingest' AND status IN ['pending', 'executing'] LIMIT 1000").catch(() => [])).map((r) => {
    try {
      return JSON.parse(r.payload).doc_id;
    } catch {
      return null;
    }
  });
  let n = 0;
  for (const d of stored) {
    if (live.has(d.id) || pending.includes(d.id) || Date.now() - d.at < minAgeMs) continue;
    await docStore.remove(d.id).catch(() => {});
    chunkCache.delete(d.id);
    n++;
  }
  if (n) log.info(`removed ${n} stored document${n === 1 ? "" : "s"} nothing refers to any more`);
  return n;
}

export function startIngest(p) {
  taking.add(p.doc_id);
  ingestQueue = ingestQueue
    .then(() => ingestDocument(p))
    .catch(async (e) => {
      log.warn(`record "${p.title}" (${p.doc_id}) failed: ${String(e).slice(0, 600)}`);
      await adbCommand(`UPDATE ${ENTITY_LABEL} SET _doc_status = 'failed' WHERE _kind = 'document' AND _doc_id = :d`, "sql", { d: p.doc_id }).catch(() => {});
    })
    .finally(() => taking.delete(p.doc_id));
  return ingestQueue;
}

/** a note's title when none is given: its first sentence, cut at a word */
export function titleOf(note, max = 80) {
  const first = String(note).trim().split(/\n|(?<=[.!?])\s/)[0].replace(/\s+/g, " ").replace(/[.\s]+$/, "");
  if (first.length <= max) return first || "Note";
  return `${first.slice(0, max).replace(/\s+\S*$/, "")}...`;
}

/**
 * file_note: a person's note in plain words, taken in at their own position; a worker files it. An identity whose writes
 * are queued has the note approved first, like any other write (write.js decideWrite). Returns at once with a reference
 * (noteResult). The same words by the same person are the same note: a failed one is taken in again, a kept one isn't.
 */
export async function fileNote({ note, title, valid_until }, identity, scope) {
  if (!docStore) throw new Error("no document store is configured (DOC_STORE)");
  const text = String(note ?? "").replace(/\r\n?/g, "\n").trim();
  if (text.length < 3) throw new Error("note: what to keep, in plain words");
  if (text.includes("\u0000")) throw new Error("note: plain text only");
  if (text.length > MAX_CHARS) throw new Error(`a note is limited to ${MAX_CHARS} characters`);
  const chunks = chunk(text);
  if (chunks.length > MAX_SECTIONS) throw new Error(`a note is limited to ${MAX_SECTIONS} sections (this one has ${chunks.length})`);
  const home = resolveWriteHome(scope, undefined);
  const person = identity.open ? (identity.user ?? "unknown") : personOf(identity.user);
  const shown = String(title ?? "").trim() || titleOf(text);
  const doc_id = stableUuid("note", person, home ?? "", shown, createHash("sha256").update(text).digest("hex"));
  const where = home === undefined ? {} : { seen_from: homeName(positionMap, home) };
  const had = (await adbQuery(`SELECT name, _doc_status, _recorded_at FROM ${ENTITY_LABEL} WHERE _kind = 'document' AND _doc_id = :d LIMIT 1`, { d: doc_id }))[0];
  if (had?._doc_status === "ready") return { reference: doc_id, status: "already on the graph", title: had.name, note: "This note is there already; nothing was added. note_result says what came of it." };
  if (taking.has(doc_id)) return { reference: doc_id, status: "being taken in", title: shown, ...where };
  // the contract's shape for the note's marker (model/record.js): who, from which position, when; a failed one goes on from its first time
  const document = normalizeDocument(
    { title: shown, description: null, recorded_by: person, position: home ?? "unscoped", reason: `${person} asked to keep it`, recorded_at: had?._recorded_at ?? new Date().toISOString(), sections: chunks.map((c) => ({ heading: c.heading || null, text: c.text })) },
    {},
  );
  const v = parseValidUntil(valid_until, Date.parse(document.recorded_at) || Date.now());
  // the write-or-propose decision: the identity's queuing and the derived floor (write.js decideWrite)
  const decision = decideWrite(identity, { kind: "ingest" }, { origin: home });
  const spans = chunks.map((c) => ({ index: c.index, heading: c.heading ?? "", start: c.start, end: c.end }));
  const name = await recordTitle(shown, doc_id, home, spans);
  const payload = {
    doc_id,
    title: name,
    description: `${shown}, put on the graph by ${person}`.slice(0, 500),
    home,
    floor: derivedFloor(identity, home),
    written_at: document.recorded_at,
    ...(v ? { valid_until: v.valid_until ?? "lasting" } : {}),
    chars: text.length,
    sections: spans.length,
    // who, from which position, why (an approval runs this payload)
    record: { recorded_by: person, recorded_at: document.recorded_at, position: document.position, reason: document.reason },
    ...writerOf(identity),
  };
  await docStore.put(doc_id, text, { title: name, by: identity.user, at: payload.written_at, on_record: true, sections: spans });
  if (decision.action !== "direct") {
    // sent again while the first waits for approval: that same proposal
    const waiting = (await pendingNote(doc_id)).find((p) => p.status === "pending");
    if (!waiting) await queueWrite({ kind: "ingest", payload: JSON.stringify(payload), user: identity.user, home: decision.home ?? home });
    return { reference: doc_id, status: "waiting for approval", title: name, ...where, ...(decision.reason ? { reason: decision.reason } : {}), note: "Someone approves it first; then a worker files it." };
  }
  void startIngest(payload);
  return { reference: doc_id, status: "being taken in", title: name, ...where, note: "A worker files it next, usually within two to five minutes. note_result with this reference says what was created." };
}

/** the queued writes that hold this note, newest first */
async function pendingNote(docId) {
  const rows = await adbQuery("SELECT status, payload FROM PendingWrite WHERE kind = 'ingest' AND payload LIKE :p ORDER BY created_at DESC LIMIT 5", { p: `%"doc_id":"${docId}"%` }).catch(() => []);
  return rows.map((r) => ({ status: r.status, payload: JSON.parse(r.payload) }));
}

/**
 * note_result: what became of a note, for the person who put it on the graph and the agents acting for them. What was
 * created comes from the writes themselves (job-writes.js) and is shown as this reader sees the graph now.
 */
export async function noteResult({ reference }, identity, scope) {
  const id = String(reference ?? "").trim();
  const person = identity.open ? (identity.user ?? "unknown") : personOf(identity.user);
  const none = new Error(`no note of this person's has the reference ${id.slice(0, 60)}: give the one file_note returned`);
  if (!PENDING_ID_RE.test(id)) throw none;
  const doc = (await adbQuery(`SELECT @rid AS rid, name, _home, _doc_status, _recorded_by, _record_position FROM ${ENTITY_LABEL} WHERE _kind = 'document' AND _doc_id = :d LIMIT 1`, { d: id }))[0];
  if (doc && doc._recorded_by !== person) throw none;
  if (!doc || doc._doc_status !== "ready") {
    const pending = (await pendingNote(id)).find((p) => p.payload.record?.recorded_by === person);
    if (!doc && !pending && personOf(String((await docStore.get(id).catch(() => null))?.meta?.by ?? "")) !== person) throw none;
    const title = doc?.name ?? pending?.payload.title;
    const as = (status, note) => ({ reference: id, ...(title ? { title } : {}), status, ...(note ? { note } : {}) });
    if (taking.has(id)) return as("being taken in");
    if (pending?.status === "pending") return as("waiting for approval", "Someone approves it first; then a worker files it.");
    if (pending?.status === "rejected") return as("not approved", "It was turned down, and nothing was added.");
    return as("failed", "It couldn't be taken in. Call file_note again with the same words.");
  }
  const said = { reference: id, title: doc.name, ...(positionMap ? { seen_from: homeName(positionMap, effectiveHome(positionMap, doc._home)) } : {}) };
  const sections = await adbQuery(`SELECT @rid AS rid, _ungraded FROM ${ENTITY_LABEL} WHERE _kind = 'section' AND _doc_id = :d`, { d: id });
  const jobs = await adbQuery("SELECT status, result FROM Job WHERE kind = 'review' AND (job_key IN :keys OR job_key LIKE :file) LIMIT 500", { keys: sections.map((s) => `review:${String(s.rid)}`), file: `file:${id}:%` });
  const results = jobs.map((j) => (j.result ? JSON.parse(j.result) : null)).filter(Boolean);
  const created = await resultFor(results.flatMap((r) => r.writes ?? []), scope, undefined, sections.map((s) => String(s.rid)));
  // the worker's own words were checked for people at the note's position and for whoever wrote it, not for a lower agent
  const reads = !positionMap || scope.homes === null || canSee(positionMap, scope.held ?? [], doc._record_position);
  const report = reads ? results.map((r) => r.report).filter(Boolean).join("\n") : "";
  const out = (status, note) => ({ ...said, status, ...created, ...(report ? { worker_said: report } : {}), ...(note ? { note } : {}) });
  if (jobs.some((j) => ["pending", "running", "waiting"].includes(j.status))) {
    return sections.some((s) => s._ungraded) ? out("waiting for the check on who may see it") : out("being filed", "Not finished: look again in a minute or two.");
  }
  if (jobs.some((j) => j.status === "failed")) return out("kept, but filing failed", "The note is on the graph and can be found; not everything it is about is linked.");
  if (!jobs.length) return out("kept, not filed", "The note is on the graph and can be found; no worker files notes at the moment.");
  return out("filed", Object.keys(created).length ? undefined : "Nothing you can see was created or linked for it.");
}

/** read a document's sections the caller can see (text from the document store) */
export async function readDocument({ document, section, count = 3 }, identity, scope) {
  if (!docStore) throw new Error("no document store is configured");
  const ref = String(document ?? "").trim();
  const visible = homeFilter(scope) + liveClause();
  let docId = PENDING_ID_RE.test(ref) ? ref : null;
  let title = null;
  let status = null;
  if (!docId) {
    const d = (await adbQuery(`SELECT _doc_id, _doc_status FROM ${ENTITY_LABEL} WHERE _kind = 'document' AND name = :name${visible} LIMIT 1`, { name: ref }))[0];
    const s = d ? null : (await adbQuery(`SELECT _doc_id FROM ${ENTITY_LABEL} WHERE _kind = 'section' AND _doc_title = :name${visible} LIMIT 1`, { name: ref }))[0];
    docId = d?._doc_id ?? s?._doc_id ?? null;
    status = d?._doc_status ?? null;
  }
  if (!docId) throw new Error(`no document "${ref}" you can see`);
  const rows = await adbQuery(`SELECT _home, _section, _doc_title, heading, _written_by FROM ${ENTITY_LABEL} WHERE _kind = 'section' AND _doc_id = :d${visible} ORDER BY _section`, { d: docId });
  if (rows.length === 0) throw new Error(status === "ingesting" ? "this document is still being ingested" : `no document "${ref}" you can see`);
  // the document's title when its entry is visible to the reader, else what the section shows
  const entry = (await adbQuery(`SELECT name FROM ${ENTITY_LABEL} WHERE _kind = 'document' AND _doc_id = :d${visible} LIMIT 1`, { d: docId }))[0];
  title = entry?.name ?? rows[0]._doc_title;
  const chunks = await storedChunks(docId);
  const seen = new Set(rows.map((r) => Number(r._section)));
  // the heading as the section shows it (document-home.js): the stored text's may repeat a title this reader can't see
  const shownHeading = new Map(rows.map((r) => [Number(r._section), r.heading]));
  const n = Math.max(1, Math.min(6, Number(count) || 3));
  const from = section ? Math.max(0, Number(section) - 1) : 0;
  const picked = chunks.filter((c) => c.index >= from && seen.has(c.index)).slice(0, n);
  recordReads(identity, rows.filter((r) => r._written_by !== scope.person && picked.some((c) => c.index === Number(r._section))).map((r) => effectiveHome(positionMap, r._home)));
  return {
    document: title,
    document_id: docId,
    // only the sections you can see are listed and returned
    contents: chunks.filter((c) => seen.has(c.index)).map((c) => ({ section: c.index + 1, heading: shownHeading.get(c.index) || undefined })),
    sections: picked.map((c) => ({ section: c.index + 1, heading: shownHeading.get(c.index) || undefined, text: c.text })),
  };
}
