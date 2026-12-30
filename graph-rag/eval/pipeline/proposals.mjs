// Step 6 of the write pipeline, the source side: a validated source write is stored as a proposal, then executed by
// reference under the writer's own rights. The executor takes a proposal's id and nothing else: it looks the stored
// proposal up, checks it is the one that was stored (its id is a hash of its content), checks the writer's rights,
// reads the row again and compares it with the row as it was read (condition 4), and applies exactly the stored
// fields. Nothing can change between validation and the write, because the write has no input of its own.
//
// The writer's rights are a stand-in. The test has no database login per person: one write login serves everyone.
// So the authority map of graph-rag/eval/s0.mjs (which position may write which table), together with what the
// write login may do (s0.mjs COMMIT) and which tables take new rows (the source declaration's shapes), stands in for
// the database's own permissions. A write the writer's rights don't allow is not written: the proposal stays stored,
// marked as needing someone who has the rights.
//
// Code refuses a duplicate: a second proposal for the same piece and target is not stored (the first is returned).
import { createHash } from "node:crypto";
import { appendFileSync } from "node:fs";
import { sameCell } from "../../src/model/write-conditions.js";
import { atOrAbove } from "../positions.mjs";

const canonical = (v) => (Array.isArray(v) ? `[${v.map(canonical).join(",")}]` : v && typeof v === "object" ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${canonical(v[k])}`).join(",")}}` : JSON.stringify(v ?? null));
/** what a proposal's id is made from: everything the executor applies or checks */
const contentOf = (p) => ({ record: p.record, piece: p.piece, action: p.action, table: p.table, key: p.key ?? null, fields: p.fields, expected: p.expected ?? null, writer: p.writer });
export const proposalId = (p) => createHash("sha256").update(canonical(contentOf(p))).digest("hex").slice(0, 20);
/** the same piece and target: one record's piece writing one row, or adding to one table */
export const duplicateKey = (p) => `${p.record}|${p.piece}|${p.action}|${p.table}|${p.action === "add" ? "new" : p.key}`;

/**
 * The proposal store: in memory, and appended to `file` when given (one JSON line per event, for the run's record).
 *   put(p)            { id, proposal, duplicate }: stores a validated proposal; a duplicate is refused
 *   get(id)           the stored proposal, or null
 *   mark(id, status, detail)   its state: stored -> written | needs_rights | stale | failed
 * A proposal: { record, piece, action: "update" | "add", table, key, fields, expected, writer: { person, position },
 *               text, validated }.
 */
export function proposalStore({ file = null, now = () => new Date().toISOString() } = {}) {
  const byId = new Map();
  const byDup = new Map();
  const state = new Map();
  const emit = (e) => file && appendFileSync(file, `${JSON.stringify({ at: now(), ...e })}\n`);
  return {
    put(p) {
      const dup = duplicateKey(p);
      if (byDup.has(dup)) {
        const first = byDup.get(dup);
        emit({ event: "duplicate_refused", id: first, duplicate_of: first, piece: p.piece, table: p.table, key: p.key ?? null });
        return { id: first, proposal: byId.get(first), duplicate: true };
      }
      const frozen = JSON.parse(JSON.stringify({ ...contentOf(p), text: p.text ?? null, validated: p.validated ?? null }));
      const id = proposalId(frozen);
      byId.set(id, Object.freeze(frozen));
      byDup.set(dup, id);
      state.set(id, { status: "stored", at: now() });
      emit({ event: "stored", id, proposal: frozen });
      return { id, proposal: frozen, duplicate: false };
    },
    get: (id) => byId.get(id) ?? null,
    state: (id) => state.get(id) ?? null,
    mark(id, status, detail = null) {
      state.set(id, { status, detail, at: now() });
      emit({ event: status, id, detail });
    },
    list: () => [...byId.entries()].map(([id, p]) => ({ id, ...p, state: state.get(id) })),
  };
}

/**
 * The writer's rights over one write (the stand-in described above). `env`: { map, positions, commit, shapes } from
 * s0.mjs and the source declaration. Returns { allowed, why }.
 */
export function rightsOf({ position, table, action, columns = [] }, { map, positions, commit, shapes = {}, system = "mssql" }) {
  const name = table.replace(/^dbo_/, "");
  const actions = commit.tables[table] ?? [];
  if (!actions.length) return { allowed: false, why: `the ${name} table takes no writes through this connection` };
  if (action === "add" && !(actions.includes("create") && shapes[table]?.adds)) return { allowed: false, why: `the ${name} table takes no new rows through this connection` };
  if (action === "update" && !actions.includes("update")) return { allowed: false, why: `the ${name} table takes no changes through this connection` };
  const cols = commit.columns[table] ?? [];
  const bad = columns.filter((c) => !cols.includes(c));
  if (bad.length) return { allowed: false, why: `${name} doesn't take writes to ${bad.join(", ")}` };
  const need = map[`${system}:${table}`];
  if (!need) return { allowed: false, why: `nobody is named as holding ${name}` };
  if (!atOrAbove(positions, position, need)) return { allowed: false, why: `${name} is written by ${positions.positions[need]?.name ?? need} and above, and the writer is at ${positions.positions[position]?.name ?? position}` };
  return { allowed: true, why: null };
}

/**
 * Execute a stored proposal by its id. `write`: the source's write connection (data-entry.js sourceConnection(decl,
 * "write")); `rights`: (proposal) -> { allowed, why }. Returns { status, ... }:
 *   written       the row was changed or added ({ key, row })
 *   needs_rights  the writer's rights don't allow it; nothing written
 *   stale         the row is not as it was read; nothing written ({ changed: [column] })
 *   refused       no such proposal, already executed, or not the proposal that was stored; nothing written
 *   failed        the source refused or could not be reached ({ error })
 */
export async function execute(id, { store, write, rights }) {
  const p = store.get(id);
  if (!p) return { status: "refused", why: `no stored proposal ${id}` };
  if (proposalId(p) !== id) return { status: "refused", why: `proposal ${id} is not as it was stored` };
  const st = store.state(id);
  if (st?.status !== "stored") return { status: "refused", why: `proposal ${id} was already settled (${st?.status})` };
  const r = rights(p);
  if (!r.allowed) {
    store.mark(id, "needs_rights", r.why);
    return { status: "needs_rights", why: r.why };
  }
  try {
    if (p.action === "add") {
      const row = await write.add(p.table, p.fields);
      if (!row) throw new Error("the source answered with no row");
      store.mark(id, "written", { row });
      return { status: "written", row };
    }
    const hit = await write.read(p.table, p.key);
    if (!hit) {
      store.mark(id, "stale", "the row is gone");
      return { status: "stale", why: "the row is gone", changed: [] };
    }
    const changed = Object.keys(p.expected ?? {}).filter((c) => !sameCell(hit.row[c], p.expected[c]));
    if (changed.length) {
      store.mark(id, "stale", { changed });
      return { status: "stale", why: `the row changed since it was read (${changed.join(", ")})`, changed };
    }
    await write.update(p.table, hit, p.fields);
    store.mark(id, "written", { key: p.key });
    return { status: "written", key: p.key };
  } catch (e) {
    const error = String(e?.message ?? e).slice(0, 400);
    store.mark(id, "failed", error);
    return { status: "failed", error };
  }
}
