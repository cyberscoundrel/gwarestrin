/**
 * Filing a note into the graph: what a filing worker's tools do (worker-tools.js registers them; connections.js has the
 * ones about relationships and earlier notes). A worker links its note to instances and classes, makes the instances
 * the graph lacks, and reads the organization's systems to tell which row a note means. It writes to no data source and
 * asks nobody: what it can't tell, it says in its report.
 *
 * It reads as the top of the organization (worker-audience.js). What it writes stays at the note's home, and its words
 * go through the write guard (write-guard.js). Every write says what it made (job-writes.js), so the job's result is
 * what was written, not what the worker says it did.
 *
 * Everything a handler touches comes through `env` (the database, the source reads, the position map), so tests run it
 * over fakes that hand it facts, never answers.
 */
import { adbCommand as realCommand, adbQuery as realQuery, ENTITY_LABEL, RID_RE } from "./db.js";
import { oraclePayloadFor } from "./oracles.js";
import { canSee, EVERYONE, visibleHomes } from "./positions.js";
import { strictestHome } from "./model/classes.js";
import { parseKey } from "./model/schema.js";
import { describeSource, describeTable, findRows, getRow, searchRows } from "./data-entry.js";
import { loadSources, sourceFor } from "./sources.js";
import { relateInstance } from "./instances.js";
import { linksWiden, workerReader } from "./worker-audience.js";
import { ensureGuardSchema, guardText, rememberRows } from "./write-guard.js";
import { ensureJobWriteSchema, recordWrite } from "./job-writes.js";

const realDb = { adbCommand: realCommand, adbQuery: realQuery };
const parse = (v) => {
  if (v === null || v === undefined || v === "") return null;
  try {
    return typeof v === "string" ? JSON.parse(v) : v;
  } catch {
    return null;
  }
};
const normName = (s) =>
  String(s ?? "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

/** ---- the live environment (tests pass their own) ---- */

const liveScope = async () => import("./scope.js");

/**
 * A row by its key, as a fact, read through the sources stream's read adapter (data-entry.js getRow):
 * { status: ok, row } | { status: not_found } | { status: unreachable, error } | { status: refused, error }.
 * `audience` (a worker's home) makes the adapter refuse a connection whose home the audience can't see (R11.6,
 * R11.9); the orchestrator reads with none.
 */
export async function readSourceRow(key, { db = realDb, fetch, audience, positions } = {}) {
  if (!parseKey(key)) return { status: "not_found", error: `not a record key: ${key}` };
  const r = await getRow(key, { db, fetch, ...(audience !== undefined ? { audience, positions } : {}) });
  if (r.status === "found") return { status: "ok", row: r.row };
  if (r.status === "none") return { status: "not_found" };
  if (r.status === "refused") return { status: "refused", error: r.why ?? "the source refused the read" };
  return { status: "unreachable", error: r.why ?? r.status };
}

/** rows whose column equals a name (at most five), through the read adapter's findRows, as the audience may see them */
export async function findSourceRows(system, table, column, value, { db = realDb, fetch, audience, positions } = {}) {
  const r = await findRows({ system, table, column, value, mode: "eq", first: 5 }, { db, fetch, ...(audience !== undefined ? { audience, positions } : {}) });
  if (["found", "ambiguous", "none"].includes(r.status)) return { status: "ok", rows: (r.rows ?? []).map((x) => x.row), more: Boolean(r.more) };
  if (r.status === "refused") return { status: "refused", error: r.why ?? "the source refused the read" };
  return { status: "unreachable", error: r.why ?? r.status };
}

/** the environment a handler runs in: the live one, with anything a caller passes over it */
export async function liveEnv(over = {}) {
  const scope = await liveScope();
  const db = over.db ?? realDb;
  const positions = over.positions ?? scope.positionMap;
  return {
    db,
    positions,
    readRow: over.readRow ?? ((key, o = {}) => readSourceRow(key, { db, fetch: over.fetch, positions, ...o })),
    findRows: over.findRows ?? ((system, table, column, value, o = {}) => findSourceRows(system, table, column, value, { db, fetch: over.fetch, positions, ...o })),
    // rows by text and column values (data-entry.js searchRows, I-40), and the declared systems' names
    searchRows: over.searchRows ?? ((args, o = {}) => searchRows(args, { db, fetch: over.fetch, positions, ...o })),
    systems: over.systems ?? (async () => Object.keys(await loadSources(db).catch(() => ({})))),
    // I-59: what an agent may learn of a source's tables, as its audience
    describeSource: over.describeSource ?? ((system, o = {}) => describeSource(system, { db, fetch: over.fetch, positions, ...o })),
    describeTable: over.describeTable ?? ((args, o = {}) => describeTable(args, { db, fetch: over.fetch, positions, ...o })),
    discoveryPart: over.discoveryPart ?? (async (rid) => (await import("./classes.js")).discoveryPartOf(rid)),
    classesForTable: over.classesForTable ?? (async (table) => (await db.adbQuery(`SELECT _class_key AS key, _home AS home FROM ${ENTITY_LABEL} WHERE _kind = 'class' AND _record_table = :t AND (_status IS NULL OR _status <> 'retired')`, { t: table }).catch(() => [])).map((r) => ({ key: r.key, home: r.home ?? null }))),
    // the home of the connection that reads a system (its declaration's read.home; none, or no such system: the root)
    connectionHome: over.connectionHome ?? (async (system) => {
      const d = await sourceFor(system, db).catch(() => null);
      return d?.read?.home ?? positions?.root ?? null;
    }),
    // instances: the classes stream's one implementation (instances.js)
    instances: over.instances ?? { relate: relateInstance },
    // what a write made, and what the guard refused, kept for the job's result (job-writes.js)
    wrote: over.wrote ?? ((ctx, w) => recordWrite(db, ctx, w)),
    refusedWrite: over.refusedWrite ?? ((ctx, w) => recordWrite(db, ctx, { kind: "refused", ...w })),
    now: over.now ?? (() => new Date().toISOString()),
  };
}

/** ---- a worker's job, as its tools see it ---- */

/**
 * What a filing worker works on, from its job (worker-pool.js claimThreads sets it up): the record, its sections at
 * one home, that home (where what it writes is seen), and whoever put it on the graph. Null when the job isn't a filing job.
 */
export async function jobContext(identity, db = realDb) {
  const job = identity?.role?.job;
  if (!job) return null;
  const row = (await db.adbQuery("SELECT payload FROM Job WHERE id = :id AND kind = 'review'", { id: job }).catch(() => []))[0];
  const p = parse(row?.payload) ?? {};
  if (!p.record || !Array.isArray(p.sections) || !p.home) return null;
  const doc = (await db.adbQuery(`SELECT @rid AS rid, _recorded_by, _record_position FROM ${ENTITY_LABEL} WHERE _kind = 'document' AND _doc_id = :d LIMIT 1`, { d: p.record }).catch(() => []))[0];
  return { job, record: p.record, document: doc ? String(doc.rid) : null, sections: p.sections.map(String), home: p.home, recorder: doc?._recorded_by ? { person: doc._recorded_by, position: doc._record_position ?? null } : null };
}


const refuse = (msg) => Object.assign(new Error(msg), { refused: true });

/** a section of this worker's own record and home, or a refusal (which section is the model's word) */
function ownSection(ctx, section) {
  const s = String(section ?? "").trim();
  if (!ctx.sections.includes(s)) throw refuse(`no section ${s || "(none given)"} in your brief: give a section id from your brief`);
  return s;
}

/**
 * The home this worker reads as (worker-audience.js): December, the user's ruling "Linking workers should run admin for
 * full link": the top of the organization, whatever the writer's position; WORKER_AUDIENCE=writer gives the November rule
 * (R7, R11: the note's own home, ctx.home). The note's home (ctx.home) is still where everything the worker files lands.
 */
const audienceOf = (env, ctx) => workerReader(ctx.home, env.positions);

/** can this worker's audience see something homed at `home` (as audienceOf reads; `as` another home to ask for it) */
const audienceSees = (env, ctx, home, as = audienceOf(env, ctx)) => !env.positions || canSee(env.positions, [as], home ?? env.positions.root);

/**
 * May this worker read a table of a source (R7, R11.6, R11.9)? Its audience must see the home of the connection
 * that reads it, and the home of every class whose table it is (a class from a table gets the connection's home,
 * so a class above the audience marks the table as above it). The connection's home is its declaration's read.home
 * (none, or no such system: the root); the read adapter checks it again on every read (data-entry.js getRow and
 * findRows, given the audience). Refused before anything is read, so no row and no value reaches the worker.
 * NEEDS A RULING (F22): a class above the audience pointing at a table refuses it, even when the connection's own
 * home is visible: the strictest wins.
 */
async function assertTableReadable(env, ctx, table, as = audienceOf(env, ctx)) {
  const t = String(table ?? "").trim();
  const [system] = t.split(":");
  const conn = await env.connectionHome(system);
  if (conn !== undefined && !audienceSees(env, ctx, conn, as)) throw refuse(`${t} is read through a connection above what you read`);
  const classes = await env.classesForTable(t);
  if (!classes.length && conn === undefined) throw refuse(`no class you can see records ${t}`);
  if (classes.some((c) => !audienceSees(env, ctx, c.home, as))) throw refuse(`${t} is above what you read`);
}

/** could the note's writer (its home, not the worker's audience) read this table: the same rule as assertTableReadable */
const writerMayRead = (env, ctx, table) => assertTableReadable(env, ctx, table, ctx.home).then(() => true, () => false);

/** where a table is read from: the strictest of its connection's home and the homes of the classes whose table it is */
async function tableHome(env, table) {
  if (!env.positions) return EVERYONE;
  const conn = await env.connectionHome(String(table).split(":")[0]);
  return strictestHome(env.positions, [conn ?? env.positions.root, ...(await env.classesForTable(table)).map((c) => c.home ?? env.positions.root)]);
}

/** rows the worker was shown, remembered for the guard on what it writes (write-guard.js) */
const remember = async (env, ctx, table, rows) => rememberRows(env, ctx, rows, await tableHome(env, table));

const tableOf = (key) => {
  const k = parseKey(key);
  return k ? `${k.system}:${k.table}` : null;
};

/** a worker's read of a row: only from a table its audience may read */
async function workerRead(env, ctx, key) {
  await assertTableReadable(env, ctx, tableOf(key));
  const read = await env.readRow(key, { audience: audienceOf(env, ctx) });
  if (read.status === "refused") throw refuse(`${key}: ${read.error}`);
  return read;
}

/** ---- instances and sections (R1, R3, R7) ---- */

/**
 * The instance a worker means by a name where an id is wanted (I-42): the one instance its audience sees by that name
 * or alias, as resolve_name finds it; null when there is none or several. The one-candidate rule handles already use.
 */
async function instanceByName(env, ctx, name) {
  const n = normName(name);
  if (!n) return null;
  const rows = await env.db.adbQuery(`SELECT @rid AS rid, _homes FROM ${ENTITY_LABEL} WHERE _kind = 'thing' AND (_norm = :n OR _alias_norms CONTAINS :n) LIMIT 10`, { n }).catch(() => []);
  const seen = rows.filter((r) => (r._homes ?? []).some((h) => h === EVERYONE || audienceSees(env, ctx, h)));
  return seen.length === 1 ? String(seen[0].rid) : null;
}

async function visibleInstance(env, ctx, rid) {
  let r = String(rid ?? "").trim();
  if (/^\d+:\d+$/.test(r)) r = `#${r}`; // an id without its #
  if (!RID_RE.test(r)) {
    const one = await instanceByName(env, ctx, r);
    if (!one) throw refuse(`"${r.slice(0, 60)}" isn't an instance id, and no one instance you can see is called that: give the id (like #12:3) that graph-rag_resolve_name or graph-rag_create_instance gave you`);
    r = one;
  }
  const row = (await env.db.adbQuery(`SELECT @rid AS rid, label, _homes, _keys FROM ${r} WHERE _kind = 'thing'`).catch(() => []))[0];
  const homes = Array.isArray(row?._homes) ? row._homes : [];
  // an instance is visible wherever a section about it is (R11): one of its homes the audience sees will do
  if (!row || !(homes.includes(EVERYONE) || homes.some((h) => audienceSees(env, ctx, h)))) throw refuse(`no instance ${r} you can see: take its id from graph-rag_resolve_name, or make it with graph-rag_create_instance`);
  return { rid: String(row.rid), label: row.label, keys: Array.isArray(row._keys) ? row._keys : [] };
}

/**
 * A section relates to an instance (ABOUT). Before December the instance was then seen from the section's home too
 * (R2, R11: "visible wherever a section about it is"). The coordinator's default (worker-audience.js linksWiden): a link
 * does not widen who sees the linked thing. The note's home is added only when the instance is already seen from there
 * (nothing changes), or `widen` says the worker made it from the note's own words or a row the writer may read.
 * LINKS_WIDEN=on: always added, as before.
 */
async function relate(env, ctx, section, rid, role = "about", { widen = false } = {}) {
  const out = await env.db.adbQuery(`SELECT @in AS dst FROM (SELECT expand(outE('ABOUT')) FROM ${section})`).catch(() => []);
  if (!out.some((e) => String(e.dst) === rid)) {
    await env.db.adbCommand(`CREATE EDGE ABOUT FROM ${section} TO ${rid} SET role = :role`, "sql", { role });
    await env.wrote?.(ctx, { kind: "link", a: section, b: rid });
  }
  const row = (await env.db.adbQuery(`SELECT _home, _homes FROM ${rid}`))[0];
  const homes = Array.isArray(row?._homes) ? row._homes : [];
  if (homes.includes(ctx.home)) return;
  const seenFromNote = [row?._home, ...homes].filter(Boolean).some((h) => h === EVERYONE || audienceSees(env, ctx, h, ctx.home));
  if (!(widen || seenFromNote || linksWiden())) return;
  await env.db.adbCommand(`UPDATE ${rid} SET _homes = :homes`, "sql", { homes: [...homes, ctx.home] });
}

/** the worker's audience as a reader scope (classes.js seesHome): the homes visible from what it reads as (audienceOf) */
const workerScope = (env, ctx) => ({ homes: env.positions ? visibleHomes(env.positions, [audienceOf(env, ctx)]) : null, granted: null });

/** the actor the classes stream's instance functions write as: the worker, with its identity for the write floor (R11.13) */
const workerActor = (identity) => ({ user: identity.user, agent: true, run: null, identity });

/** a key's row is read before a node is made for it (R3), through the audience gate (F-B1) */
async function rowExists(env, ctx, key) {
  const read = await workerRead(env, ctx, key);
  if (read.status !== "ok") throw refuse(read.status === "unreachable" ? `${key}: the source can't be reached to check the row: leave the key out, and say so in your report` : `${key}: the source has no such row`);
}

/**
 * A lasting individual under an existing class (R3, R7), made or related by the classes stream's `relateInstance`
 * (instances.js: the one implementation). It keeps one node per key, dedupes names under the class, and refuses a
 * transactional row's node (R3). A new one is seen from the note's home. When the note's writer can't read the table its
 * key is from, the key is kept for the readers of that table only (`_held_keys`), and the write guard keeps what the
 * row says out of the name. An instance that was there already is not seen by more people for the link.
 */
export async function createInstance(args, identity, env) {
  const ctx = await jobContext(identity, env.db);
  if (!ctx) throw refuse("this thread has no record to file");
  const section = ownSection(ctx, args.section);
  const label = String(args.name ?? "").trim();
  if (!label) throw refuse("name: the individual's name");
  const key = args.key ? parseKey(args.key)?.key : null;
  if (args.key && !key) throw refuse(`key: not system:table:row: ${args.key}`);
  if (key) await rowExists(env, ctx, key);
  await guardText(env, ctx, label, "the name");
  const keyHome = key && !(await writerMayRead(env, ctx, tableOf(key))) ? await tableHome(env, tableOf(key)) : null;
  const r = await env.instances.relate({ class: args.class, ...(key ? { key } : {}), name: label }, workerScope(env, ctx), workerActor(identity), { home: ctx.home, exact: true, keyHome });
  if (r.created) await env.wrote?.(ctx, { kind: "instance", a: r.instance, words: r.class });
  else if (r.related) await env.wrote?.(ctx, { kind: "class", a: r.instance, words: r.class });
  await relate(env, ctx, section, r.instance, "about", { widen: r.created });
  const oracles = (await oraclePayloadFor(env.db, [r.instance])).get(String(r.instance)) ?? [];
  return { instance: r.instance, created: r.created, class: r.class, oracles, note: r.created ? "Made, and the section relates to it." : "An instance already held this; the section now relates to it." };
}

/** relate a section to an instance (low stakes: R11) */
export async function relateSection(args, identity, env) {
  const ctx = await jobContext(identity, env.db);
  if (!ctx) throw refuse("this thread has no record to file");
  const section = ownSection(ctx, args.section);
  if (args.role) await guardText(env, ctx, args.role, "the role");
  const inst = await visibleInstance(env, ctx, args.instance);
  await relate(env, ctx, section, inst.rid, args.role ? String(args.role).slice(0, 40) : "about");
  return { section, instance: inst.rid, related: true };
}

/** a transactional row's key stays on the section, with no node (R3: "a section stores the key") */
export async function sectionKey(args, identity, env) {
  const ctx = await jobContext(identity, env.db);
  if (!ctx) throw refuse("this thread has no record to file");
  const section = ownSection(ctx, args.section);
  const key = parseKey(args.key)?.key;
  if (!key) throw refuse(`key: not system:table:row: ${args.key ?? "(none)"}`);
  const read = await workerRead(env, ctx, key);
  if (read.status !== "ok") throw refuse(read.status === "unreachable" ? `${key}: the source can't be reached to check the row` : `${key}: the source has no such row`);
  const row = (await env.db.adbQuery(`SELECT _keys FROM ${section}`))[0];
  const keys = Array.isArray(row?._keys) ? row._keys : [];
  if (!keys.includes(key)) await env.db.adbCommand(`UPDATE ${section} SET _keys = :keys`, "sql", { keys: [...keys, key] });
  return { section, key, stored: true };
}

/** look a name up: instances this audience sees, and rows of a table whose column holds it (read-only; R3) */
export async function resolveName(args, identity, env) {
  const ctx = await jobContext(identity, env.db);
  if (!ctx) throw refuse("this thread has no record to file");
  const n = normName(args.name);
  if (!n) throw refuse("name: what to look up");
  const rows = await env.db.adbQuery(`SELECT @rid AS rid, label, _keys, _homes FROM ${ENTITY_LABEL} WHERE _kind = 'thing' AND (_norm = :n OR _alias_norms CONTAINS :n) LIMIT 10`, { n }).catch(() => []);
  const instances = rows.filter((r) => (r._homes ?? []).some((h) => h === EVERYONE || audienceSees(env, ctx, h))).map((r) => ({ instance: String(r.rid), label: r.label, keys: r._keys ?? [] }));
  let source = null;
  if (args.table && args.column) {
    const t = String(args.table).split(":");
    if (t.length !== 2) throw refuse("table: system:table");
    await assertTableReadable(env, ctx, String(args.table).trim());
    source = await env.findRows(t[0], t[1], String(args.column), String(args.name), { audience: audienceOf(env, ctx) });
    if (source.status === "refused") throw refuse(`${args.table}: ${source.error}`);
    await remember(env, ctx, String(args.table).trim(), source.rows);
  }
  return { instances, ...(source ? { source } : {}), note: source?.status === "unreachable" ? "The source can't be reached: go by the graph alone, and say so in your report." : undefined };
}

/**
 * Rows of a source table found by text and column values, read-only (I-40): the read adapter does the text match
 * (data-entry.js searchRows), so an agent never needs a filter function the source doesn't take. A worker reads as
 * its audience: the table must be one it may read (assertTableReadable), and the connection's home is checked again
 * on the read. The agents that build the class tree read with none. A system or table that isn't there is refused
 * with the real ones.
 */
/**
 * Whom a source read is made for (I-59, R11.6): a filing worker reads as its record's audience, a discovery part's
 * worker as its part's home, the agents that build the class tree with none. Agents read a source only through graph-rag, so every read
 * an agent makes is one of these.
 */
async function readerOf(identity, env, orchestrator) {
  if (orchestrator) return { ctx: null, opts: {} };
  const ctx = await jobContext(identity, env.db);
  if (ctx) return { ctx, opts: { audience: audienceOf(env, ctx) } };
  const part = identity?.role?.discovery && env.discoveryPart ? await env.discoveryPart(identity.role.entry) : null;
  if (part) return { ctx: null, opts: { audience: part.home ?? env.positions?.root ?? null } };
  throw refuse("this thread has no record to file");
}

export async function findText(args, identity, env, { orchestrator = false } = {}) {
  const { ctx, opts } = await readerOf(identity, env, orchestrator);
  const table = String(args.table ?? "").trim();
  const [system, name, ...rest] = table.split(":");
  const systems = await env.systems();
  if (!name || rest.length) throw refuse(`table: system:table, like ${systems[0] ?? "mssql"}:dbo_Job`);
  if (!systems.includes(system)) throw refuse(`no connected source called ${system}: the sources are ${systems.join(", ") || "none"}`);
  if (ctx) await assertTableReadable(env, ctx, table);
  const r = await env.searchRows(
    { system, table: name, text: args.text ?? null, columns: args.columns ?? null, where: args.where ?? null, select: args.select ?? null, first: args.first ?? 10, offset: args.offset ?? 0 },
    opts,
  );
  if (r.status === "refused") throw refuse(`${table}: ${r.why}`);
  if (!["found", "ambiguous", "none"].includes(r.status)) return { status: "unreachable", note: `The source can't be reached: ${String(r.why ?? "").slice(0, 200)}. Go by the graph alone, and say so in your report.` };
  const { filing: _f, ...out } = r;
  if (ctx) await remember(env, ctx, table, (out.rows ?? []).map((x) => x.row));
  return out;
}

/**
 * describe_source (I-59): a source's tables, or one table's key, columns, row count, few-valued columns and a few rows,
 * read as the agent's audience (readerOf). In place of the source's own describe and read tools, which agents no
 * longer get: discovery maps a source with this and find_rows.
 */
export async function describeSourceFor(args, identity, env, { orchestrator = false } = {}) {
  const { ctx, opts } = await readerOf(identity, env, orchestrator);
  const systems = await env.systems();
  const want = String(args.table ?? args.system ?? "").trim();
  const [system, name, ...rest] = want.split(":");
  if (!want) {
    const out = [];
    for (const sys of systems) {
      const r = await env.describeSource(sys, opts);
      out.push(r.status === "found" ? { system: sys, tables: r.tables } : { system: sys, unreadable: r.why ?? r.status });
    }
    return { sources: out, note: "Name a table (system:table) to see its key, columns, rows and values." };
  }
  if (!systems.includes(system)) throw refuse(`no connected source called ${system}: the sources are ${systems.join(", ") || "none"}`);
  if (rest.length) throw refuse(`table: system:table, like ${system}:dbo_Job`);
  if (!name) {
    const r = await env.describeSource(system, opts);
    if (r.status === "refused") throw refuse(`${system}: ${r.why}`);
    if (r.status !== "found") return { status: "unreachable", note: `The source can't be reached: ${String(r.why ?? "").slice(0, 200)}` };
    return { system, tables: r.tables };
  }
  if (ctx) await assertTableReadable(env, ctx, `${system}:${name}`);
  const r = await env.describeTable({ system, table: name, sample: args.sample ?? 3 }, opts);
  if (r.status === "refused") throw refuse(`${system}:${name}: ${r.why}`);
  if (r.status !== "found") return { status: "unreachable", note: `The source can't be reached: ${String(r.why ?? "").slice(0, 200)}` };
  const { filing: _f, status: _s, ...out } = r;
  // the few values of a column are shown apart from their rows: each is remembered as one
  if (ctx) await remember(env, ctx, `${system}:${name}`, [...(out.sample ?? []), ...Object.entries(out.values ?? {}).flatMap(([col, vs]) => vs.map((v) => ({ [col]: v })))]);
  return out;
}

/** what filing keeps beside the graph: what each job's worker read (write-guard.js) and wrote (job-writes.js) */
export async function ensureFilingSchema(db = realDb) {
  await ensureGuardSchema(db);
  await ensureJobWriteSchema(db);
  for (const prop of ["_keys", "_held_keys"]) await db.adbCommand(`CREATE PROPERTY ${ENTITY_LABEL}.${prop} IF NOT EXISTS LIST`).catch(() => {});
}
