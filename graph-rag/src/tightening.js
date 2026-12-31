/**
 * Re-homing (R6): when a class map entry tightens, sections related to instances of that class move to the
 * stricter home (the user's words: "Re-home sections"). Loosening moves nothing.
 * NEEDS A RULING (re-homing reach): smallest choice, the class's own instances only, by its class-level
 * entry; instances of its subclasses, and per-column entries, move nothing here.
 *
 * The record stream owns this module.
 *
 * December (docs/build/december-class-homes.md; the coordinator's call, not a ruling): a second kind of change goes
 * through the same loop. When a class's own home moves (classes.js settleHomes: a person's home correction, the
 * discovery agent's home from the outline, a move under a stricter parent), a ClassHomeChange row waits pending
 * until the class's instances and its explored notes have followed: going up, each goes to the stricter of where it
 * is and the class's new home (one set higher already stays); going down (wider), an instance exactly at the class's
 * old home goes with it, and an explored note stays where it is (it was checked from where it is: builder's default).
 *
 * Each change to the map is a PolicyChange row that stays `pending` until every entry it covers is done,
 * so a restart picks it up where the graph stands. Finding what to move is a query over what the map
 * now says and each entry's commit is its own home written last, so running a change twice does nothing
 * the second time. Whatever changed the map, the settings route or a direct edit of the stored policy,
 * shows up as a difference from the last map a change recorded.
 */
import { randomUUID } from "node:crypto";
import { ancestors, commonAncestor, effectiveHome, EVERYONE, homeName } from "./positions.js";
import { tightens } from "./model/class-map.js";
import { canonical } from "./documents.js";
import { log } from "./context.js";
import { adbCommand, adbQuery, ENTITY_LABEL, RID_RE } from "./db.js";
import { instanceSeenFrom } from "./instances.js";
import { settleDocument } from "./document-home.js";
import { EMPTY_AUTHORITY_MAP } from "./policy.js";
import { loadPolicy, policy, policyMeta, serialized } from "./org-policy.js";
import { positionMap, SCOPED } from "./scope.js";

/** who a change is put down to when nobody saved it through the settings */
const OUTSIDE = "a change outside the settings (AUTHORITY_MAP or a direct edit of the stored policy)";
const NO_LIMIT = 5_000_000;

const mapIn = (json) => {
  try {
    return JSON.parse(json).authorityMap ?? EMPTY_AUTHORITY_MAP;
  } catch {
    return EMPTY_AUTHORITY_MAP;
  }
};

/** does this change of the map need going through (status for its PolicyChange row) */
export const changeStatus = (prev, next) => (SCOPED && positionMap && canonical(prev) !== canonical(next) ? "pending" : null);

/** a difference between the map in force and the last one a change recorded becomes a change of its own */
async function noteChange() {
  await loadPolicy();
  const last = (await adbQuery("SELECT changed_at, next_json FROM PolicyChange WHERE rehome_status IS NOT NULL ORDER BY changed_at DESC LIMIT 1"))[0];
  const now = new Date().toISOString();
  const row = (status, by, prev) =>
    adbCommand("INSERT INTO PolicyChange SET changed_at = :now, changed_by = :by_user, prev_json = :prev, next_json = :next, rehome_status = :status", "sql", {
      now,
      by_user: by,
      prev: JSON.stringify({ ...policy, authorityMap: prev }),
      next: JSON.stringify(policy),
      status,
    });
  // a graph from before this: what is written stays as it is, and later changes count from here
  if (!last) return row("baseline", "re-homing starts from this map", policy.authorityMap);
  const before = mapIn(last.next_json);
  if (canonical(before) === canonical(policy.authorityMap)) return;
  // the settings write the row, then the change with the same time: a row newer than any change is a crash between them, and says who
  const logged = (await adbQuery("SELECT changed_at FROM PolicyChange ORDER BY changed_at DESC LIMIT 1"))[0];
  const saved = policyMeta.updated_at && policyMeta.updated_at > logged.changed_at;
  await row("pending", saved ? (policyMeta.updated_by ?? OUTSIDE) : OUTSIDE, before);
}

/** the homes an entry leaves going up: where it was and the positions between, not where it lands */
function homesLeft(from, to) {
  if (from === to) return [];
  if (from === EVERYONE) return [EVERYONE];
  const up = [from, ...ancestors(positionMap, from)];
  const i = up.indexOf(to);
  return i < 0 ? [from] : up.slice(0, i);
}

const thingsOf = async (rid) => {
  const out = await adbQuery(`SELECT @in AS dst FROM (SELECT expand(outE('ABOUT')) FROM ${rid})`);
  return [...new Set(out.map((e) => String(e.dst)).filter((d) => RID_RE.test(d) && d !== rid))];
};

/** an instance stops being seen from a home once no section there is about it (R11: visible wherever a section about it is) */
async function thingLeaves(thing, left, except) {
  if (!left.length) return;
  const row = (await adbQuery(`SELECT _homes FROM ${thing}`))[0];
  const homes = Array.isArray(row?._homes) ? row._homes : [];
  if (!left.some((h) => homes.includes(h))) return;
  const entries = await adbQuery(`SELECT @rid AS rid, _home FROM (SELECT expand(in('ABOUT')) FROM ${thing})`);
  const held = new Set(entries.filter((e) => String(e.rid) !== except).map((e) => effectiveHome(positionMap, e._home)));
  const keep = homes.filter((h) => !left.includes(h) || held.has(h));
  if (keep.length !== homes.length) await adbCommand(`UPDATE ${thing} SET _homes = :homes`, "sql", { homes: keep });
}

/**
 * One entry up: the instances it is about first, its own home last. Until that last
 * write it still counts as not moved, so a restart does the whole of it again. What waits for its
 * check goes on waiting from its new home (regradeTick compares with `held`), and its recheck keeps it no
 * lower than `rule`, the home the class map now requires.
 */
async function raise(row, to, note, rule = to) {
  const rid = String(row.rid);
  const from = effectiveHome(positionMap, row._home);
  for (const thing of await thingsOf(rid)) {
    await instanceSeenFrom(thing, to);
    await thingLeaves(thing, homesLeft(from, to), rid);
  }
  let waiting = null;
  try {
    waiting = row._ungraded ? waitingWith(row._ungraded, { held: to, rule, raised: note }) : null;
  } catch {
    /* unreadable: regradeTick clears it */
  }
  await adbCommand(`UPDATE ${rid} SET _home = :to, _grade = :note${waiting ? ", _ungraded = :waiting" : ""}`, "sql", { to, note, waiting });
  log.info(`${row.name ?? rid}: ${homeName(positionMap, from)} -> ${homeName(positionMap, to)} (${note})`);
}

/** what a waiting entry carries for its recheck (floor.js regradeTick), with these fields set; the stricter rule wins */
function waitingWith(json, { held, rule, raised }) {
  const w = JSON.parse(json);
  const strictest = w.rule && positionMap.positions[w.rule] ? commonAncestor(positionMap, [w.rule, rule]) : rule;
  return JSON.stringify({ ...w, ...(held ? { held } : {}), rule: strictest, raised });
}

/**
 * R11.13: a document's title takes the strictest home among its sections. Settled after every raise, and again
 * for a section already where the rule puts it, so a restart between the raise and the settling still settles it.
 */
async function titleFollows(section) {
  if (!section._doc_id) return;
  await settleDocument(section._doc_id);
}

/** a map with only its class-level entries: what re-homing reads (R6: a map from classes to positions) */
const classLevel = (m) => ({ classes: Object.fromEntries(Object.entries(m?.classes ?? {}).filter(([, r]) => r?.authority).map(([k, r]) => [k, { authority: r.authority }])) });

/** every section related to an instance of a class whose entry this change tightened: rid -> [{ class, authority }] */
async function sectionsTightened(prev, next) {
  const [before, after] = [classLevel(prev), classLevel(next)];
  const found = new Map();
  for (const key of Object.keys(after.classes)) {
    if (!tightens(before, after, key, null, positionMap)) continue;
    const named = after.classes[key].authority;
    const authority = positionMap.positions[named] ? named : positionMap.root;
    const cls = (await adbQuery(`SELECT @rid AS rid FROM ${ENTITY_LABEL} WHERE _kind = 'class' AND _class_key = :k LIMIT 1`, { k: key }))[0];
    if (!cls) continue;
    const instances = await adbQuery(`SELECT @rid AS rid FROM (SELECT expand(in('INSTANCE_OF')) FROM ${cls.rid}) LIMIT ${NO_LIMIT}`);
    for (const i of instances) {
      const sections = await adbQuery(`SELECT @rid AS rid FROM (SELECT expand(in('ABOUT')) FROM ${i.rid}) WHERE _kind = 'section' LIMIT ${NO_LIMIT}`);
      for (const s of sections) found.set(String(s.rid), [...(found.get(String(s.rid)) ?? []), { class: key, authority }]);
    }
  }
  return found;
}

/** go through one change: returns how many sections it raised */
async function applyChange(change) {
  const [prev, next] = [mapIn(change.prev_json), mapIn(change.next_json)];
  const stamp = `tightened by ${change.changed_by} on ${String(change.changed_at).slice(0, 10)}`;
  let moved = 0;
  for (const [rid, keys] of await sectionsTightened(prev, next)) {
    if (!RID_RE.test(rid)) continue;
    const row = (await adbQuery(`SELECT @rid AS rid, name, _home, _doc_id, _ungraded, _placed_at FROM ${rid} WHERE name IS NOT NULL`))[0];
    // a person placed it after this rule changed: their call stands
    if (!row || (row._placed_at && row._placed_at > change.changed_at)) continue;
    const from = effectiveHome(positionMap, row._home);
    // the home the map now requires, and the stricter home: the lowest position at or above both where it is and that
    const rule = commonAncestor(positionMap, keys.map((k) => k.authority));
    const to = commonAncestor(positionMap, [from, rule]);
    const by = keys.find((k) => commonAncestor(positionMap, [from, k.authority]) === to) ?? keys[0];
    const note = `raised to ${homeName(positionMap, to)}: the map now puts ${by.class} at ${homeName(positionMap, by.authority)}, ${stamp}`;
    if (to === from) {
      // already there: one waiting for its check (held admin-only) keeps the rule for when it is checked
      if (row._ungraded) {
        try {
          await adbCommand(`UPDATE ${rid} SET _ungraded = :w`, "sql", { w: waitingWith(row._ungraded, { rule, raised: note }) });
        } catch {
          /* unreadable: regradeTick clears it */
        }
      }
      await titleFollows(row);
      continue;
    }
    await raise(row, to, note, rule);
    await titleFollows(row);
    moved++;
  }
  return moved;
}

/* ---- December: a class's home moved; its instances and explored notes follow ---- */

/**
 * Record that these classes' homes moved (settleHomes' list: { class, from, to }) and start the loop. Returns the
 * change's id, or null when nothing moved or the graph isn't scoped.
 */
export async function queueClassHomeMoves(moved, by = "a change to the class tree") {
  if (!SCOPED || !positionMap || !moved?.length) return null;
  const id = randomUUID();
  await adbCommand("INSERT INTO ClassHomeChange SET id = :id, changed_at = :at, changed_by = :who, moves = :moves, rehome_status = 'pending'", "sql", {
    id,
    at: new Date().toISOString(),
    who: String(by).slice(0, 200),
    moves: JSON.stringify(moved.map(({ class: c, from, to }) => ({ class: c, from, to }))),
  });
  void settleTightening().catch((e) => log.warn(`re-homing after a class moved (it is tried again): ${String(e).slice(0, 160)}`));
  return id;
}

/** is `to` at or above `from` (fewer or the same people see it) */
const atOrAboveHome = (from, to) => commonAncestor(positionMap, [from, to]) === to;

/** an instance moves its home; the homes it leaves stay only where a section there is about it (R11: thingLeaves) */
async function moveInstance(rid, from, to) {
  const row = (await adbQuery(`SELECT _homes FROM ${rid}`))[0];
  const homes = Array.isArray(row?._homes) ? row._homes : [];
  const entries = await adbQuery(`SELECT _home FROM (SELECT expand(in('ABOUT')) FROM ${rid})`).catch(() => []);
  const held = new Set(entries.map((e) => effectiveHome(positionMap, e._home)));
  const left = new Set(atOrAboveHome(from, to) ? homesLeft(from, to) : [from]);
  const keep = homes.filter((h) => !left.has(h) || held.has(h));
  await adbCommand(`UPDATE ${rid} SET _home = :to, _homes = :homes`, "sql", { to, homes: [...new Set([...keep, to])] });
}

/** one class-home change: its instances and explored notes follow each class that moved; returns the counts */
async function applyClassHomeChange(change) {
  let moves = [];
  try {
    moves = JSON.parse(change.moves ?? "[]");
  } catch {
    /* unreadable: nothing to follow */
  }
  const out = { instances: 0, notes: 0, instances_kept: 0, notes_kept: 0, notes_left: 0 };
  const stamp = `by ${change.changed_by} on ${String(change.changed_at).slice(0, 10)}`;
  for (const m of moves) {
    const cls = (await adbQuery(`SELECT @rid AS rid, _class_name FROM ${ENTITY_LABEL} WHERE _kind = 'class' AND _class_key = :k LIMIT 1`, { k: m.class }))[0];
    if (!cls) continue;
    const from = effectiveHome(positionMap, m.from);
    const to = effectiveHome(positionMap, m.to);
    if (from === to) continue;
    const up = atOrAboveHome(from, to);
    // its instances (every instance of the class, explored or made by a worker)
    for (const i of await adbQuery(`SELECT @rid AS rid, _home FROM (SELECT expand(in('INSTANCE_OF')) FROM ${cls.rid}) WHERE _kind = 'thing' LIMIT ${NO_LIMIT}`)) {
      const at = effectiveHome(positionMap, i._home);
      const next = up ? commonAncestor(positionMap, [at, to]) : at === from ? to : at;
      if (next === at) {
        out.instances_kept++;
        continue;
      }
      await moveInstance(String(i.rid), at, next);
      out.instances++;
    }
    // its explored notes (exploration.js), a document's title following its sections
    for (const s of await adbQuery(`SELECT @rid AS rid, name, _home, _doc_id, _ungraded, _placed_at FROM ${ENTITY_LABEL} WHERE _kind = 'section' AND _explore_class = :k LIMIT ${NO_LIMIT}`, { k: m.class })) {
      if (s._placed_at && s._placed_at > change.changed_at) continue; // a person placed it since: their call stands
      const at = effectiveHome(positionMap, s._home);
      if (!up) {
        out.notes_left++;
        continue;
      }
      const next = commonAncestor(positionMap, [at, to]);
      if (next === at) {
        out.notes_kept++;
        await titleFollows(s);
        continue;
      }
      await raise(s, next, `raised to ${homeName(positionMap, next)}: its class ${cls._class_name} moved there, ${stamp}`);
      await titleFollows(s);
      out.notes++;
    }
  }
  return out;
}

/** the latest class-home changes, newest first (for the admin's tree view) */
export async function classHomeChanges(limit = 5) {
  const rows = await adbQuery(`SELECT id, changed_at, changed_by, moves, rehome_status, rehome_moved, rehome_done_at FROM ClassHomeChange ORDER BY changed_at DESC LIMIT ${Math.max(1, Math.min(50, Number(limit) || 5))}`).catch(() => []);
  const parse = (s, d) => {
    try {
      return JSON.parse(s);
    } catch {
      return d;
    }
  };
  return rows.map((r) => ({ id: r.id, at: r.changed_at, by: r.changed_by, status: r.rehome_status, done_at: r.rehome_done_at ?? null, moves: parse(r.moves, []).map((m) => ({ class: m.class, from: homeName(positionMap, m.from), to: homeName(positionMap, m.to) })), followed: parse(r.rehome_moved, null) }));
}

async function workThrough() {
  if (!SCOPED || !positionMap) return;
  await serialized(noteChange);
  for (;;) {
    const change = (await adbQuery("SELECT @rid AS rid, changed_at, changed_by, prev_json, next_json FROM PolicyChange WHERE rehome_status = 'pending' ORDER BY changed_at ASC LIMIT 1"))[0];
    if (!change) break;
    const moved = await applyChange(change);
    await adbCommand(`UPDATE ${change.rid} SET rehome_status = 'done', rehome_moved = :moved, rehome_done_at = :at`, "sql", { moved: String(moved), at: new Date().toISOString() });
    if (moved) log.info(`class map tightened by ${change.changed_by}: ${moved} sections re-homed`);
  }
  for (;;) {
    const change = (await adbQuery("SELECT @rid AS rid, changed_at, changed_by, moves FROM ClassHomeChange WHERE rehome_status = 'pending' ORDER BY changed_at ASC LIMIT 1").catch(() => []))[0];
    if (!change) return;
    const counts = await applyClassHomeChange(change);
    await adbCommand(`UPDATE ${change.rid} SET rehome_status = 'done', rehome_moved = :moved, rehome_done_at = :at`, "sql", { moved: JSON.stringify(counts), at: new Date().toISOString() });
    log.info(`class homes moved by ${change.changed_by}: ${counts.instances} instances and ${counts.notes} explored notes followed (${counts.instances_kept + counts.notes_kept} already higher, ${counts.notes_left} notes left where they are)`);
  }
}

let running = null;
let again = false;

/** finish whatever changes wait: at boot, on a timer, and on every save. One at a time. */
export function settleTightening() {
  if (running) {
    again = true;
    return running;
  }
  running = (async () => {
    do {
      again = false;
      await workThrough();
    } while (again);
  })().finally(() => {
    running = null;
  });
  return running;
}

/** is re-homing still going (a large graph outlasts the save that started it) */
export const tighteningRunning = () => running !== null;
