// The log of source writes: one entry per piece an earlier version's workers filed, proposed, held or kept. Filing workers
// write no source and no entry now (December); a pending source write a person still approves settles its entry here
// (source-log.js), and the entries stay readable. Pure shapes.
//
// One filing log outside the knowledge graph holds every outcome, including source writes; there are no
// audit nodes (R9). NEEDS A RULING (where the log lives): smallest choice, a FilingEntry document type in
// the same ArcadeDB database (schema.js): no vertex, no edge, and no graph read returns it.
import { clip, isoDate, nonEmpty, ShapeError } from "./text.js";
import { parseKey, parseTable } from "./schema.js";
import { classKey } from "./classes.js";

export const FILED = "filed";
export const PROPOSED = "proposed";
export const HELD = "held";
export const KEPT = "kept";
/** R2: Filed, Proposed, Held, Kept */
export const OUTCOMES = [FILED, PROPOSED, HELD, KEPT];

/** the reason on a piece an earlier version kept for a worker that ended without filing (it names no instances) */
export const FLOOR_REASON = "worker ended without filing";

const date = (v, field, fallback = null) => {
  if (v === undefined || v === null || v === "") {
    if (fallback !== null) return fallback;
    throw new ShapeError(field, "needs a date");
  }
  const d = isoDate(v);
  if (!d) throw new ShapeError(field, `not a date: ${v}`);
  return d;
};
const str = (v, max) => (nonEmpty(v) ? clip(v, max) : null);

/** a worker's account of what it did: { said, at } (R10) */
export function normalizeAccount(raw, field = "account") {
  if (typeof raw === "string") raw = { said: raw };
  if (!raw || typeof raw !== "object") throw new ShapeError(field, "must be what the worker says it did");
  if (!nonEmpty(raw.said)) throw new ShapeError(`${field}.said`, "needs what the worker says it did");
  return { said: clip(raw.said, 2000), at: date(raw.at, `${field}.at`, new Date().toISOString()) };
}

/**
 * Where a piece went: a row in a source ({ source, table, key }) for Filed, Proposed and Held, or the
 * record itself for Kept (no system holds it: the document is the source, linked to instances).
 */
function normalizeTarget(raw, outcome) {
  if (outcome === KEPT) return null;
  if (!raw || typeof raw !== "object") throw new ShapeError("target", "needs the source and table the piece goes to");
  const table = nonEmpty(raw.table) ? String(raw.table).trim() : null;
  if (!table || !parseTable(table)) throw new ShapeError("target.table", "needs system:table");
  const key = nonEmpty(raw.key) ? String(raw.key).trim() : null;
  if (key && !parseKey(key)) throw new ShapeError("target.key", `not system:table:row: ${key}`);
  if (outcome === FILED && !key) throw new ShapeError("target.key", "a Filed piece names the row it wrote");
  const fields = raw.fields === undefined || raw.fields === null ? null : raw.fields;
  if (fields !== null && (typeof fields !== "object" || Array.isArray(fields))) throw new ShapeError("target.fields", "must map columns to values");
  // R19: a piece that adds a row says so (its key, when Filed, is the one the source made)
  return { table, key, fields, ...(raw.added === true ? { added: true } : {}) };
}

/**
 * One filing-log entry, normalized; throws ShapeError naming the field.
 *   { id, outcome, record, section, home, piece, class, instances, target, recorder, worker,
 *     pending_id, question, request, account, verdict, refiled_from, at }
 * `home` is the section's home: the entry carries the piece's words, so it is seen no wider than its section.
 */
export function normalizeEntry(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new ShapeError("entry", "must be an object");
  if (!nonEmpty(raw.id)) throw new ShapeError("id", "needs an id");
  if (!OUTCOMES.includes(raw.outcome)) throw new ShapeError("outcome", `must be one of ${OUTCOMES.join(", ")}`);
  for (const k of ["record", "section", "home", "recorder", "worker"]) if (!nonEmpty(raw[k])) throw new ShapeError(k, "is needed");
  if (!nonEmpty(raw.piece)) throw new ShapeError("piece", "needs what the piece says");
  const instances = raw.instances === undefined || raw.instances === null ? [] : raw.instances;
  if (!Array.isArray(instances) || instances.some((r) => !nonEmpty(r))) throw new ShapeError("instances", "must be a list of record ids");
  if (raw.outcome === HELD && !nonEmpty(raw.question)) throw new ShapeError("question", "a Held piece asks whoever put it on record");
  if (raw.outcome === PROPOSED && !nonEmpty(raw.reason)) throw new ShapeError("reason", "a Proposed piece says why it isn't Filed");
  // R11: a class missing from the map means Proposed, so a Filed piece passed the map under a class
  if (raw.outcome === FILED && !nonEmpty(raw.class)) throw new ShapeError("class", "a Filed piece names the class the map passed it under");
  // R10: a worker that resolves a piece to storage reports what it did
  if (raw.outcome === FILED && (raw.account === undefined || raw.account === null)) throw new ShapeError("account", "a Filed piece carries the account of what was written");
  // R2: Kept is "linked to instances"
  // R15: the floor's Kept piece carries whatever instances the worker related, which may be none
  if (raw.outcome === KEPT && !instances.length && !String(raw.reason ?? "").startsWith(FLOOR_REASON)) throw new ShapeError("instances", "a Kept piece is linked to the instances it is about");
  return {
    id: String(raw.id).trim(),
    outcome: raw.outcome,
    record: String(raw.record).trim(),
    section: String(raw.section).trim(),
    home: String(raw.home).trim(),
    piece: clip(raw.piece, 1000),
    class: nonEmpty(raw.class) ? classKey(raw.class) : null,
    instances: instances.map((r) => String(r).trim()),
    target: normalizeTarget(raw.target, raw.outcome),
    recorder: String(raw.recorder).trim(),
    worker: String(raw.worker).trim(),
    reason: str(raw.reason, 600),
    pending_id: str(raw.pending_id, 80),
    question: str(raw.question, 1000),
    request: str(raw.request, 80),
    account: raw.account === undefined || raw.account === null ? null : normalizeAccount(raw.account),
    verdict: raw.verdict ?? null, // an earlier version's check, as stored
    // R11: when a fitting class or source appears, the orchestrator re-files matching Kept pieces in a later batch
    refiled_from: str(raw.refiled_from, 80),
    at: date(raw.at, "at", new Date().toISOString()),
  };
}
