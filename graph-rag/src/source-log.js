/**
 * The log of writes to the organization's systems: what a person approved, what the source answered, and undoing one.
 *
 * December: "the workers should not write to data sources" (the owner), so nothing new is proposed here. What stays is
 * for proposals already in the approval queue and rows already written: an approval commits through data-entry.js, which
 * begins and settles every write in this log (sourceJournal), and a person with authority can undo one (undoFiled).
 * The entries are append-only: a later outcome is a new entry pointing back at the old one with `refiled_from`.
 */
import { randomUUID } from "node:crypto";
import { adbCommand as realCommand, adbQuery as realQuery } from "./db.js";
import { assertApproverHolds, commitRow, removeAdded } from "./data-entry.js";
import { FILED, normalizeEntry, OUTCOMES, PROPOSED } from "./model/filing.js";

const realDb = { adbCommand: realCommand, adbQuery: realQuery };
const json = (v) => (v === null || v === undefined ? null : JSON.stringify(v));
const parse = (v) => {
  if (v === null || v === undefined || v === "") return null;
  try {
    return typeof v === "string" ? JSON.parse(v) : v;
  } catch {
    return null;
  }
};
const refuse = (msg) => Object.assign(new Error(msg), { refused: true });

const ENTRY_FIELDS = ["id", "outcome", "record", "section", "home", "piece", "class", "instances", "target", "recorder", "worker", "reason", "pending_id", "question", "request", "account", "verdict", "refiled_from", "at"];
const fromEntryRow = (r) => ({ ...Object.fromEntries(ENTRY_FIELDS.map((k) => [k, r[k] ?? null])), instances: Array.isArray(r.instances) ? r.instances : [], target: parse(r.target), account: parse(r.account), verdict: parse(r.verdict), undone: parse(r.undone) });
const ATTEMPT_FIELDS = ["id", "system", "table", "key", "action", "fields", "before", "piece", "status", "detail", "at", "settled_at"];
// stored under names that are no SQL keyword in ArcadeDB: table -> source_table, key -> row_key, before -> row_before
const ATTEMPT_COLUMN = (k) => (k === "table" ? "source_table" : k === "key" ? "row_key" : k === "before" ? "row_before" : k);

/**
 * The log in ArcadeDB (FilingEntry, model/schema.js, and FilingAttempt). Never a vertex or an edge, so no graph read returns them (R9).
 */
export function arcadeStore(db = realDb) {
  return {
    async insertEntry(e) {
      await db.adbCommand(`INSERT INTO FilingEntry SET ${ENTRY_FIELDS.map((k) => `${k} = :${k}`).join(", ")}`, "sql", { ...e, target: json(e.target), account: json(e.account), verdict: json(e.verdict) });
      return e;
    },
    /** an entry gains its account or verdict, or is marked undone; nothing else about it changes */
    async annotateEntry(id, { account, verdict, undone }) {
      const sets = [];
      const params = { id };
      if (undone !== undefined) (sets.push("undone = :undone"), (params.undone = json(undone)));
      if (account !== undefined) (sets.push("account = :account"), (params.account = json(account)));
      if (verdict !== undefined) (sets.push("verdict = :verdict"), (params.verdict = json(verdict)));
      if (sets.length) await db.adbCommand(`UPDATE FilingEntry SET ${sets.join(", ")} WHERE id = :id`, "sql", params);
    },
    async entries({ id, record, section, worker, outcome, refiled_from, pending_id, limit = 500 } = {}) {
      const where = [];
      const params = {};
      for (const [k, v] of Object.entries({ id, record, section, worker, outcome, refiled_from, pending_id })) if (v !== undefined) (where.push(`${k} = :${k}`), (params[k] = v));
      const rows = await db.adbQuery(`SELECT FROM FilingEntry${where.length ? ` WHERE ${where.join(" AND ")}` : ""} ORDER BY at ASC LIMIT ${Math.max(1, Math.min(5000, Math.floor(limit)))}`, params);
      return rows.map(fromEntryRow);
    },
    /** a source write's attempt (the sources stream's journal: begun before the write, settled after) */
    async insertAttempt(a) {
      await db.adbCommand(`INSERT INTO FilingAttempt SET ${ATTEMPT_FIELDS.map((k) => `${ATTEMPT_COLUMN(k)} = :${ATTEMPT_COLUMN(k)}`).join(", ")}`, "sql", { ...Object.fromEntries(ATTEMPT_FIELDS.map((k) => [ATTEMPT_COLUMN(k), a[k] ?? null])), fields: json(a.fields), row_before: json(a.before), piece: json(a.piece), detail: json(a.detail) });
      return a;
    },
    async updateAttempt(id, { status, detail }) {
      await db.adbCommand("UPDATE FilingAttempt SET status = :status, detail = :detail, settled_at = :at WHERE id = :id", "sql", { id, status, detail: json(detail), at: new Date().toISOString() });
    },
    /** the add attempts on a table (R19: one piece adds at most one row), newest last */
    async createAttempts({ system, table }) {
      const rows = await db.adbQuery("SELECT FROM FilingAttempt WHERE action = 'create' AND system = :system AND source_table = :table ORDER BY at ASC LIMIT 2000", { system, table });
      return rows.map((r) => ({ ...Object.fromEntries(ATTEMPT_FIELDS.map((k) => [k, r[ATTEMPT_COLUMN(k)] ?? null])), fields: parse(r.fields), before: parse(r.row_before), piece: parse(r.piece), detail: parse(r.detail) }));
    },
    async attempt(id) {
      const r = (await db.adbQuery("SELECT FROM FilingAttempt WHERE id = :id LIMIT 1", { id }))[0];
      return r ? { ...Object.fromEntries(ATTEMPT_FIELDS.map((k) => [k, r[ATTEMPT_COLUMN(k)] ?? null])), fields: parse(r.fields), before: parse(r.row_before), piece: parse(r.piece), detail: parse(r.detail) } : null;
    },
  };
}

/** the environment the log works in: the live one, with anything a caller passes over it */
export async function logEnv(over = {}) {
  const scope = await import("./scope.js");
  const db = over.db ?? realDb;
  const positions = over.positions ?? scope.positionMap;
  const env = {
    db,
    store: over.store ?? arcadeStore(db),
    people: over.people ?? ((name) => scope.entriesByUser.get(name)),
    commit: over.commit ?? ((args, o = {}) => commitRow(args, { db, fetch: over.fetch, journal: makeJournal(env), ...o })),
    removeAdded: over.removeAdded ?? ((args, o = {}) => removeAdded(args, { db, fetch: over.fetch, journal: makeJournal(env), ...o })),
    approverHolds: over.approverHolds ?? ((p, person, entry) => assertApproverHolds(p, person, entry, { positions, db })),
    now: over.now ?? (() => new Date().toISOString()),
  };
  return env;
}

/** write one entry (normalized, append-only) */
async function appendEntry(env, raw) {
  const e = normalizeEntry({ id: randomUUID(), at: env.now(), ...raw });
  await env.store.insertEntry(e);
  return e;
}

/** the Filed entry an approval appends, pointing back at the Proposed one (NEEDS A RULING F6); once only */
async function fileApproved(e, approver, env, addedKey = null) {
  if ((await env.store.entries({ refiled_from: e.id })).length) return false;
  // one proposal, one Filed entry: a piece proposed again (R19's add) shares the proposal, and the first entry settles it
  if (e.pending_id) {
    const same = (await env.store.entries({ pending_id: e.pending_id })).filter((x) => x.outcome === PROPOSED).map((x) => x.id);
    for (const id of same) if ((await env.store.entries({ refiled_from: id })).length) return false;
  }
  // an approved add names the row the source made (R19); without it, it can't be Filed
  if (e.target?.added && !e.target.key && !addedKey) return false;
  // the account is the worker's for the write it proposed; the approval is the reason (the worker didn't write it)
  const account = e.account ?? { said: `proposed: ${e.piece}`, at: env.now() };
  const target = addedKey ? { ...e.target, key: addedKey } : e.target;
  const reason = addedKey ? `added: ${addedKey}, approved by ${approver ?? "a person"}` : `approved by ${approver ?? "a person"}`;
  await appendEntry(env, { outcome: FILED, record: e.record, section: e.section, home: e.home, piece: e.piece, class: e.class, instances: e.instances, target, recorder: e.recorder, worker: e.worker, reason, refiled_from: e.id, account });
  return true;
}

/**
 * The journal the sources stream's write adapter writes through (data-entry.js loads `sourceJournal`): every source
 * write is begun here before it happens and settled after, so no row changes without the filing log knowing (R9).
 * `attempt`: { system, table, key, action, fields, before, piece }; settle's status: written, refused, unreachable,
 * unknown. A write an approval made (piece.pending_id) that settles written appends the Filed entry superseding the
 * Proposed one: the seam the review named (BUILD.md: filing writes the Filed entry on approval).
 */
export function makeJournal(envOrPromise) {
  const envOf = async () => (typeof envOrPromise === "function" ? envOrPromise() : envOrPromise);
  return {
    async begin(attempt) {
      const env = await envOf();
      const a = { id: randomUUID(), system: attempt?.system ?? null, table: attempt?.table ?? null, key: attempt?.key ?? null, action: attempt?.action ?? null, fields: attempt?.fields ?? null, before: attempt?.before ?? null, piece: attempt?.piece ?? null, status: "begun", detail: null, at: env.now(), settled_at: null };
      if (!a.system || !a.table || !["update", "create", "delete"].includes(a.action)) throw new Error("a write's attempt names its system, table and action");
      await env.store.insertAttempt(a);
      return a.id;
    },
    async settle(id, status, detail = null) {
      const env = await envOf();
      if (!["written", "refused", "unreachable", "unknown"].includes(status)) throw new Error(`not a write's status: ${status}`);
      await env.store.updateAttempt(String(id), { status, detail });
      const a = await env.store.attempt(String(id));
      const pending = a?.piece?.pending_id;
      if (status !== "written" || !pending) return;
      const proposed = (await env.store.entries({ pending_id: String(pending) })).find((e) => e.outcome === PROPOSED);
      if (proposed) await fileApproved(proposed, a.piece.approved_by, env, a.action === "create" ? (a.detail?.key ?? null) : null);
    },
  };
}

/** the live journal (data-entry.js reads this export) */
export const sourceJournal = makeJournal(() => logEnv());

/**
 * A Proposed piece a person approved becomes Filed: a new entry pointing back at it (NEEDS A RULING F6). Rejected
 * ones stay Proposed. Idempotent: runs on the worker loop, for an approval that wrote without the journal.
 */
export async function settleProposals(env) {
  const proposed = await env.store.entries({ outcome: PROPOSED });
  let filed = 0;
  for (const e of proposed) {
    if (!e.pending_id) continue;
    const pw = (await env.db.adbQuery("SELECT status, approved_by FROM PendingWrite WHERE id = :id", { id: e.pending_id }).catch(() => []))[0];
    if (pw?.status !== "approved") continue;
    if (await fileApproved(e, pw.approved_by, env)) filed++;
  }
  return { filed };
}

/**
 * Undo a Filed write (R16: "when all four hold the write lands, is logged with the value it replaced, and can be
 * undone"). A person, never an agent, who holds the authority for the entry's class (as an approver must, R11.7)
 * writes back the value the entry logged it replaced. The row must still hold what was written: a row that changed
 * since is never written over (commitRow's `before`), and is refused. The entry stays, marked undone (I-48).
 */
export async function undoFiled(entryId, person, env) {
  if (!person || /\/agent:/.test(String(person))) throw refuse("a person with authority for the class undoes a write, never an agent");
  const e = (await env.store.entries({ id: String(entryId) }))[0];
  if (!e) throw refuse(`no filing-log entry ${entryId}`);
  if (e.outcome !== FILED || !e.target?.key || !e.target.fields) throw refuse(`entry ${e.id} is ${e.outcome}, not a Filed write: nothing to undo`);
  if (e.undone) throw refuse(`entry ${e.id} was undone already, by ${e.undone.by}`);
  if (e.target.added) {
    // R19: undoing an added row removes it, while it still holds what was added (never a row changed since)
    if (!/^added: /.test(String(e.reason ?? ""))) throw refuse(`entry ${e.id} added no row (${e.reason ?? "none"}): nothing is undone`);
    await env.approverHolds({ class: e.class, fields: e.target.fields }, person, env.people ? await env.people(person) : null);
    const r = await env.removeAdded({ key: e.target.key, expect: e.target.fields, piece: { undo_of: e.id, by: person, record: e.record, section: e.section } });
    if (r.status === "moved") throw refuse(`${e.target.key} changed since entry ${e.id} added it: it isn't removed`);
    if (r.filing !== "filed") throw refuse(`the undo didn't land (${r.status}): ${r.why ?? "the source refused it"}`);
    const undone = { by: person, at: env.now(), log_id: r.log_id ?? null, removed: true };
    await env.store.annotateEntry(e.id, { undone });
    return { entry: e.id, key: e.target.key, removed: true, undone };
  }
  const m = /^before: (\{.*\})$/s.exec(String(e.reason ?? ""));
  if (!m) throw refuse(`entry ${e.id} logged no value it replaced (${e.reason ?? "none"}): nothing was written, so nothing is undone`);
  const before = JSON.parse(m[1]);
  const fields = Object.fromEntries(Object.keys(e.target.fields).map((c) => [c, before[c] ?? null]));
  await env.approverHolds({ class: e.class, fields }, person, env.people ? await env.people(person) : null);
  const r = await env.commit({ key: e.target.key, fields, before: e.target.fields, piece: { undo_of: e.id, by: person, record: e.record, section: e.section } });
  if (r.status === "moved") throw refuse(`${e.target.key} changed since entry ${e.id} wrote it: nothing is undone, and nothing written over`);
  if (r.filing !== "filed") throw refuse(`the undo didn't land (${r.status}): ${r.why ?? "the source refused it"}`);
  const undone = { by: person, at: env.now(), log_id: r.log_id ?? null };
  await env.store.annotateEntry(e.id, { undone });
  return { entry: e.id, key: e.target.key, restored: fields, undone };
}

/** the log, for the admin */
export async function filingLog({ record, outcome, worker, limit = 200 } = {}, env) {
  if (outcome && !OUTCOMES.includes(outcome)) throw refuse(`outcome: one of ${OUTCOMES.join(", ")}`);
  return { entries: await env.store.entries({ record, outcome, worker, limit }) };
}

/** FilingAttempt: a source write's attempt (makeJournal); a document, never a vertex or an edge (R9) */
export async function ensureSourceLogSchema(db = realDb) {
  await db.adbCommand("CREATE DOCUMENT TYPE FilingAttempt IF NOT EXISTS").catch(() => {});
  for (const prop of ATTEMPT_FIELDS.map(ATTEMPT_COLUMN)) await db.adbCommand(`CREATE PROPERTY FilingAttempt.${prop} IF NOT EXISTS STRING`).catch(() => {});
  await db.adbCommand("CREATE INDEX IF NOT EXISTS ON FilingAttempt (id) UNIQUE").catch(() => {});
}

/** the log over HTTP, for the root (routes.js) */
export function registerLogRoutes(app, { resolveIdentity, isRoot }) {
  app.get("/api/filing/log", async (req, res) => {
    const identity = resolveIdentity(req.headers.authorization);
    if (!identity || !isRoot(identity)) return res.status(403).json({ error: "the filing log is the admin's" });
    try {
      res.json(await filingLog({ record: req.query.record || undefined, outcome: req.query.outcome || undefined, worker: req.query.worker || undefined }, await logEnv()));
    } catch (e) {
      res.status(e.refused ? 400 : 500).json({ error: String(e.message ?? e) });
    }
  });
}
