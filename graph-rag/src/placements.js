/**
 * Where a person's agents stand: per person and agent profile, the positions that profile's agents are placed at. The
 * person sets them on graph-rag's own page; a workspace only says which profile an agent has (assertion.js).
 *
 *   no placement          the agents stand where the person stands
 *   placed                at those positions, as far as the person reaches them (assertion.js withinReach)
 *   not loaded yet        the agents see nothing (placementOf answers undefined)
 *
 * Every profile id an assertion named is remembered, so the page can list it.
 */
import { readFileSync } from "node:fs";
import { log } from "./context.js";
import { adbCommand, adbQuery } from "./db.js";

const realDb = { adbCommand, adbQuery };
/** profiles remembered per person: an id nobody placed is only a line on their page */
const MAX_SEEN = 200;
const SEEN_EVERY_MS = 3_600_000;

let rows = null; // `person\0profile` -> { person, profile, label, positions: [] | null, seen_at, updated_at }
const keyOf = (person, profile) => `${person}\u0000${profile}`;
const fromRow = (r) => {
  let positions = null;
  if (r.positions) {
    // a stored placement that can't be read places the agents nowhere, never where the person stands
    try {
      const p = JSON.parse(r.positions);
      positions = Array.isArray(p) ? p.filter((x) => typeof x === "string") : [];
    } catch {
      positions = [];
    }
  }
  return { person: r.person, profile: r.profile_id, label: r.label ?? null, positions, placed: Boolean(r.positions), seen_at: r.seen_at ?? null, updated_at: r.updated_at ?? null };
};

export async function ensurePlacementSchema(db = realDb) {
  await db.adbCommand("CREATE DOCUMENT TYPE ProfilePlacement IF NOT EXISTS").catch(() => {});
  for (const prop of ["person", "profile_id", "label", "positions", "seen_at", "updated_at"]) await db.adbCommand(`CREATE PROPERTY ProfilePlacement.${prop} IF NOT EXISTS STRING`).catch(() => {});
  await db.adbCommand("CREATE INDEX IF NOT EXISTS ON ProfilePlacement (person, profile_id) UNIQUE").catch(() => {});
}

/** read them all; a failed read keeps what was loaded */
export async function loadPlacements(db = realDb) {
  try {
    const all = await db.adbQuery("SELECT FROM ProfilePlacement LIMIT 100000");
    rows = new Map(all.map((r) => [keyOf(r.person, r.profile_id), fromRow(r)]));
  } catch (e) {
    log.warn(`profile placements not loaded (${rows ? "keeping the last ones" : "agents see nothing until they are"}): ${String(e?.message ?? e).slice(0, 120)}`);
  }
}

/** the positions a person's profile is placed at; null = none set; undefined = not known */
export function placementOf(person, profile) {
  if (!rows) return undefined;
  const r = rows.get(keyOf(person, profile));
  return r?.placed ? r.positions : null;
}

async function save(row, db) {
  const values = { person: row.person, profile: row.profile, label: row.label, positions: row.placed ? JSON.stringify(row.positions) : null, seen: row.seen_at, now: row.updated_at };
  const done = await db.adbCommand("UPDATE ProfilePlacement SET label = :label, positions = :positions, seen_at = :seen, updated_at = :now WHERE person = :person AND profile_id = :profile", "sql", values);
  if (Number(done?.[0]?.count ?? 0) === 0) await db.adbCommand("INSERT INTO ProfilePlacement SET person = :person, profile_id = :profile, label = :label, positions = :positions, seen_at = :seen, updated_at = :now", "sql", values);
}

/** an agent of this profile called: remembered (at most hourly), so its person can place it */
export async function profileSeen(person, profile, db = realDb, now = Date.now()) {
  if (!rows) return;
  const k = keyOf(person, profile);
  const had = rows.get(k);
  if (had && now - Date.parse(had.seen_at ?? 0) < SEEN_EVERY_MS) return;
  if (!had && [...rows.values()].filter((r) => r.person === person).length >= MAX_SEEN) return;
  const row = { ...(had ?? { person, profile, label: null, positions: null, placed: false, updated_at: null }), seen_at: new Date(now).toISOString() };
  rows.set(k, row);
  // only when it was seen: a placement saved at the same moment is never written over
  const done = await db.adbCommand("UPDATE ProfilePlacement SET seen_at = :seen WHERE person = :person AND profile_id = :profile", "sql", { person, profile, seen: row.seen_at });
  if (Number(done?.[0]?.count ?? 0) === 0) await db.adbCommand("INSERT INTO ProfilePlacement SET person = :person, profile_id = :profile, seen_at = :seen", "sql", { person, profile, seen: row.seen_at });
}

export const placementsOf = (person) => [...(rows?.values() ?? [])].filter((r) => r.person === person).sort((a, b) => String(a.label ?? a.profile).localeCompare(String(b.label ?? b.profile)));

/** a person places one of their profiles; `positions` empty = where they stand. The caller has checked their reach */
export async function setPlacement(person, profile, { positions, label }, db = realDb) {
  if (!rows) throw new Error("placements aren't loaded yet: try again in a minute");
  if (typeof profile !== "string" || !/^[\w.:-]{1,128}$/.test(profile)) throw new Error("which profile (its id)");
  const had = rows.get(keyOf(person, profile));
  const next = [...new Set(positions ?? had?.positions ?? [])];
  const row = {
    person,
    profile,
    label: typeof label === "string" ? label.trim().slice(0, 120) || null : (had?.label ?? null),
    positions: next.length ? next : null,
    placed: next.length > 0,
    seen_at: had?.seen_at ?? null,
    updated_at: new Date().toISOString(),
  };
  await save(row, db);
  rows.set(keyOf(person, profile), row);
  return row;
}

/**
 * Placements that were kept elsewhere (a workspace's own profiles, before graph-rag held them), from a file of
 * [{ person, profile, label?, positions }]: added where the person has none for that profile, never over one.
 */
export async function importPlacements(path, db = realDb) {
  let list;
  try {
    list = JSON.parse(readFileSync(path, "utf8"));
  } catch (e) {
    if (e?.code !== "ENOENT") log.warn(`placements to import can't be read (${path}): ${String(e?.message ?? e).slice(0, 120)}`);
    return 0;
  }
  let n = 0;
  for (const p of Array.isArray(list) ? list : []) {
    if (typeof p?.person !== "string" || typeof p?.profile !== "string" || !Array.isArray(p.positions) || !p.positions.length || !rows) continue;
    // set before, also back to none: the person's own word stands
    if (rows.get(keyOf(p.person, p.profile))?.updated_at) continue;
    await setPlacement(p.person, p.profile, { positions: p.positions.filter((x) => typeof x === "string"), label: p.label }, db).then(() => n++, (e) => log.warn(`placement of ${p.person}'s ${p.profile} not imported: ${e.message}`));
  }
  if (n) log.info(`${n} profile placement(s) imported`);
  return n;
}
