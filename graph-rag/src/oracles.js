// The oracle store on ArcadeDB: oracle vertices (Entity, _kind = 'oracle'), and the three typed edges that
// reference one — SOURCED_FROM (class → oracle, the declaration + typed views), LIKELY_IN and RESOLVED_IN
// (instance → oracle, the two-state relationship). No scope policing: a hint that misses is recorded, not
// refused (recordHintMiss); identity is `system:collection:handle` (model/oracle.js), and a second node
// resolving to a held identity is pointed at the holder, the way the harness merged later-into-earlier.
// Receipts for writes whose node is not yet known park on the oracle and attach when one resolves.
import { RID_RE } from "./db.js";
import { normalizeOracle, normalizeSourcedFrom, normalizeLikelyIn, normalizeResolvedIn, normalizeFailedView, normalizeReceipt, oracleLineOf } from "./model/oracle.js";

const json = (v) => JSON.stringify(v ?? null);
const rid = (r) => {
  const s = String(r ?? "");
  if (!RID_RE.test(s)) throw new Error(`not a rid: ${s}`);
  return s;
};
const q = (db, sql, params) => db.adbQuery(sql, params);
const c = (db, sql, params) => db.adbCommand(sql, "sql", params);

export async function ensureOracleSchema(db) {
  for (const t of ["SOURCED_FROM", "LIKELY_IN", "RESOLVED_IN"]) await c(db, `CREATE EDGE TYPE ${t} IF NOT EXISTS`).catch(() => {});
}

const oracleRid = async (db, name) =>
  String((await q(db, `SELECT @rid AS rid FROM Entity WHERE _kind = 'oracle' AND _oracle_name = :name LIMIT 1`, { name: String(name ?? "").toLowerCase() }))[0]?.rid ?? "");

/** declare (or amend) an oracle: the vertex holds description, capabilities, conventions, provenance, track record */
export async function declareOracle(db, args, actor = {}) {
  const o = normalizeOracle(args);
  const by = String(actor.user ?? "system").slice(0, 80);
  const at = new Date().toISOString();
  const existing = await oracleRid(db, o.name);
  if (existing) {
    await c(db, 
      `UPDATE ${rid(existing)} SET _description = :d, _capabilities = :caps, _conventions = :conv, _declared_by = :who, _declared_at = :at, _via = :via`,
      { d: o.description, caps: o.capabilities, conv: o.conventions, by, at, via: o.provenance.declared_by ?? o.provenance.via },
    );
    return { oracle: o.name, rid: existing, amended: true };
  }
  await c(db, 
    `CREATE VERTEX Entity SET name = :name, label = :name, _kind = 'oracle', _oracle_name = :name, _description = :d, _capabilities = :caps, _conventions = :conv, _declared_by = :who, _declared_at = :at, _via = :via, _hints_worked = 0, _hints_missed = 0`,
    { name: o.name, d: o.description, caps: o.capabilities, conv: o.conventions, who: by, at, via: o.provenance.via },
  );
  return { oracle: o.name, rid: await oracleRid(db, o.name), declared: true };
}

export async function oracleNamed(db, name) {
  const r = (await q(db, `SELECT @rid AS rid, name, _description AS description, _capabilities AS capabilities, _conventions AS conventions, _declared_by AS declared_by, _declared_at AS declared_at, _via AS via, _hints_worked AS hints_worked, _hints_missed AS hints_missed FROM Entity WHERE _kind = 'oracle' AND _oracle_name = :name LIMIT 1`, { name: String(name ?? "").toLowerCase() }))[0];
  return r ? { ...r, rid: String(r.rid), capabilities: asArray(r.capabilities), conventions: asArray(r.conventions) } : null;
}

/** the class's declaration: replace any prior SOURCED_FROM to the same oracle, create the typed edge */
export async function declareSource(db, args, actor = {}) {
  const s = normalizeSourcedFrom(args);
  const o = await oracleRid(db, s.oracle);
  if (!o) throw new Error(`no oracle ${s.oracle}: declare it first`);
  const cls = (await q(db, `SELECT @rid AS rid FROM Entity WHERE _kind = 'class' AND (_class_key = :k OR _class_name = :k) LIMIT 1`, { k: String(args.classKey ?? args.class ?? "").trim() }))[0];
  if (!cls) throw new Error(`no class ${args.classKey ?? args.class}`);
  for (const x of await q(db, `SELECT @rid AS rid FROM (SELECT expand(inE('SOURCED_FROM')) FROM ${rid(o)}) WHERE @out = '${rid(cls.rid)}'`, {})) await c(db, `DELETE FROM ${rid(x.rid)}`);
  const by = String(actor.user ?? "system").slice(0, 80);
  await c(db, 
    `CREATE EDGE SOURCED_FROM FROM ${rid(cls.rid)} TO ${rid(o)} SET collection = :col, views = :views, declared_by = :who, at = :at, via = :via`,
    { col: s.collection, views: json(s.views), who: by, at: new Date().toISOString(), via: s.provenance.via },
  );
  return { class: String(args.classKey ?? args.class), oracle: s.oracle, collection: s.collection, views: Object.keys(s.views) };
}

/** the class's own SOURCED_FROM edges (the inherited walk lands with retrieval in Phase 4) */
export async function sourcesOfClass(db, classRid) {
  const rows = await q(db,
    `SELECT @rid AS rid, @in AS oracle_rid, collection, views, declared_by, at, via FROM (SELECT expand(outE('SOURCED_FROM')) FROM ${rid(classRid)})`,
    {},
  );
  const names = rows.length ? await q(db, `SELECT @rid AS rid, _oracle_name AS oracle FROM Entity WHERE @rid IN [${rows.map((r) => rid(r.oracle_rid)).join(",")}]`, {}) : [];
  const nameOf = new Map(names.map((n) => [String(n.rid), n.oracle]));
  return rows.map((r) => ({ ...r, rid: String(r.rid), oracle: nameOf.get(String(r.oracle_rid)) ?? null, inherited: false }));
}

/** a likely edge (one per oracle): records of this kind are probably kept there */
export async function likelyIn(db, args, actor = {}) {
  const l = normalizeLikelyIn(args);
  const o = await oracleRid(db, l.oracle);
  if (!o) throw new Error(`no oracle ${l.oracle}: declare it first`);
  const inst = rid(args.instance);
  const by = String(actor.user ?? "system").slice(0, 80);
  const at = new Date().toISOString();
  const had = (await q(db, `SELECT @rid AS rid FROM (SELECT expand(inE('LIKELY_IN')) FROM ${rid(o)}) WHERE @out = '${inst}' LIMIT 1`, {}))[0];
  if (had) return { likely: String(had.rid), oracle: l.oracle, existing: true };
  await c(db, 
    `CREATE EDGE LIKELY_IN FROM ${inst} TO ${rid(o)} SET score = :score, pathway = :pw, failed_views = '[]', made_by = :who, at = :at`,
    { score: l.score, pw: l.pathway, who: by, at },
  );
  return { likely: String((await q(db, `SELECT @rid AS rid FROM (SELECT expand(inE('LIKELY_IN')) FROM ${rid(o)}) WHERE @out = '${inst}' LIMIT 1`, {}))[0]?.rid ?? ""), oracle: l.oracle, existing: false };
}

/** a hint that missed: the tried-and-empty read lands on the likely edge (created if none) and dents the oracle's track */
export async function recordHintMiss(db, args, actor = {}) {
  const view = normalizeFailedView(args);
  const o = await oracleRid(db, args.oracle);
  if (!o) throw new Error(`no oracle ${args.oracle}: declare it first`);
  const inst = rid(args.instance);
  const l = await likelyIn(db, { instance: inst, oracle: args.oracle, pathway: args.pathway ?? "flag", ...(args.score !== undefined ? { score: args.score } : {}) }, actor);
  const row = (await q(db, `SELECT failed_views FROM LIKELY_IN WHERE @rid = :r LIMIT 1`, { r: rid(l.likely) }))[0];
  const failed = Array.isArray(row?.failed_views) ? row.failed_views : JSON.parse(row?.failed_views ?? "[]");
  failed.push({ ...view, tried_at: view.tried_at ?? new Date().toISOString() });
  await c(db, `UPDATE ${rid(l.likely)} SET failed_views = :fv`, { fv: json(failed.slice(-20)) });
  await bumpTrack(db, args.oracle, "hints_missed");
  return { likely: l.likely, oracle: args.oracle, misses: failed.length };
}

/** resolve: the identity is held by at most one node — a twin is returned as a pointer, never a second node */
export async function resolveIn(db, args, actor = {}) {
  const r = normalizeResolvedIn(args);
  const o = await oracleRid(db, r.oracle);
  if (!o) throw new Error(`no oracle ${r.oracle}: declare it first`);
  const inst = rid(args.instance);
  const by = String(actor.user ?? "system").slice(0, 80);
  const at = new Date().toISOString();
  const twins = await q(db, `SELECT @rid AS erid, @out AS holder FROM RESOLVED_IN WHERE identity = :id`, { id: r.identity });
  const twin = twins.find((x) => String(x.holder) !== inst);
  if (twin) return { twin: String(twin.holder), identity: r.identity, oracle: r.oracle };
  for (const x of await q(db, `SELECT @rid AS rid FROM (SELECT expand(inE('LIKELY_IN')) FROM ${rid(o)}) WHERE @out = '${inst}'`, {})) await c(db, `DELETE FROM ${rid(x.rid)}`);
  await c(db, 
    `CREATE EDGE RESOLVED_IN FROM ${inst} TO ${rid(o)} SET identity = :id, collection = :col, handle = :h, quality = :q, view = :view, receipts = '[]', resolved_by = :who, pathway = :pw, resolved_at = :at`,
    { id: r.identity, col: r.collection, h: r.handle, q: r.quality, view: json(r.view), who: by, pw: r.provenance.declared_by ?? "signal", at },
  );
  const erid = String((await q(db, `SELECT @rid AS rid, @out AS holder FROM RESOLVED_IN WHERE identity = :id`, { id: r.identity })).find((x) => String(x.holder) === inst)?.rid ?? "");
  const parked = await attachParkedReceipts(db, erid, r.identity, o);
  await bumpTrack(db, r.oracle, "hints_worked");
  return { resolved: erid, identity: r.identity, oracle: r.oracle, receipts_attached: parked };
}

/** a write that succeeded files its receipt by identity; an unknown node parks it on the oracle until one resolves */
export async function attachReceipt(db, args, actor = {}) {
  const rc = normalizeReceipt(args);
  const [system, collection] = rc.identity.split(":");
  const o = await oracleRid(db, system);
  if (!o) throw new Error(`no oracle ${system}: declare it first`);
  const held = (await q(db, `SELECT @rid AS rid FROM RESOLVED_IN WHERE identity = :id LIMIT 1`, { id: rc.identity }))[0];
  if (held) return attachTo(db, held.rid, rc);
  const row = (await q(db, `SELECT _unattached_receipts FROM Entity WHERE @rid = :o LIMIT 1`, { o: rid(o) }))[0];
  const parked = Array.isArray(row?._unattached_receipts) ? row._unattached_receipts : JSON.parse(row?._unattached_receipts ?? "[]");
  parked.push(rc);
  await c(db, `UPDATE ${rid(o)} SET _unattached_receipts = :u`, { u: json(parked.slice(-50)) });
  return { parked: true, oracle: system, pending: parked.length };
}

async function attachTo(db, edgeRid, rc) {
  const row = (await q(db, `SELECT receipts FROM RESOLVED_IN WHERE @rid = :r LIMIT 1`, { r: rid(edgeRid) }))[0];
  const receipts = Array.isArray(row?.receipts) ? row.receipts : JSON.parse(row?.receipts ?? "[]");
  receipts.push(rc);
  await c(db, `UPDATE ${rid(edgeRid)} SET receipts = :r`, { r: json(receipts.slice(-50)) });
  return { attached: true, receipts: receipts.length };
}

/** #resolve's second half: receipts parked on the oracle for this identity move onto the fresh resolved edge */
async function attachParkedReceipts(db, edgeRid, identity, oracleR) {
  const row = (await q(db, `SELECT _unattached_receipts FROM Entity WHERE @rid = :o LIMIT 1`, { o: rid(oracleR) }))[0];
  const parked = Array.isArray(row?._unattached_receipts) ? row._unattached_receipts : JSON.parse(row?._unattached_receipts ?? "[]");
  const mine = parked.filter((p) => p.identity === identity);
  if (!mine.length) return 0;
  const rest = parked.filter((p) => p.identity !== identity);
  await c(db, `UPDATE ${rid(oracleR)} SET _unattached_receipts = :u`, { u: json(rest) });
  for (const rc of mine) await attachTo(db, edgeRid, rc);
  return mine.length;
}

async function bumpTrack(db, name, key) {
  const r = (await q(db, `SELECT _hints_worked AS w, _hints_missed AS m FROM Entity WHERE _kind = 'oracle' AND _oracle_name = :n LIMIT 1`, { n: String(name).toLowerCase() }))[0];
  if (!r) return;
  const w = Number(r.w ?? 0) + (key === "hints_worked" ? 1 : 0);
  const m = Number(r.m ?? 0) + (key === "hints_missed" ? 1 : 0);
  await c(db, `UPDATE (SELECT FROM Entity WHERE _kind = 'oracle' AND _oracle_name = :n LIMIT 1) SET _hints_worked = :w, _hints_missed = :m`, { n: String(name).toLowerCase(), w, m });
}

/** an instance's oracle edges, worker-facing: the line, the view, its track, the hint-misses, the receipts */
export async function oracleEdgesOf(db, instanceRid) {
  const inst = rid(instanceRid);
  const likely = await q(db, `SELECT @rid AS rid, @in AS oracle_rid, score, pathway, failed_views, made_by, at FROM (SELECT expand(outE('LIKELY_IN')) FROM ${inst})`, {});
  const resolved = await q(db, `SELECT @rid AS rid, @in AS oracle_rid, identity, collection, handle, quality, view, receipts, resolved_by, resolved_at FROM (SELECT expand(outE('RESOLVED_IN')) FROM ${inst})`, {});
  const orids = [...likely, ...resolved].map((r) => rid(r.oracle_rid));
  const names = orids.length ? await q(db, `SELECT @rid AS rid, _oracle_name AS name FROM Entity WHERE @rid IN [${[...new Set(orids)].join(",")}]`, {}) : [];
  const nameOf = new Map(names.map((n) => [String(n.rid), n.name]));
  return [
    ...likely.map((r) => ({ ...r, rid: String(r.rid), oracle: nameOf.get(String(r.oracle_rid)) ?? null, state: "likely", failed_views: asArray(r.failed_views) })),
    ...resolved.map((r) => ({ ...r, rid: String(r.rid), oracle: nameOf.get(String(r.oracle_rid)) ?? null, state: "resolved", receipts: asArray(r.receipts) })),
  ];
}

const asArray = (v) => (Array.isArray(v) ? v : typeof v === "string" ? JSON.parse(v || "[]") : []);

/** every oracle, the describe tool's no-names case */
export async function allOracles(db) {
  const rows = await q(db, `SELECT @rid AS rid, name, _oracle_name AS oracle, _description AS description, _capabilities AS capabilities, _conventions AS conventions, _declared_by AS declared_by, _declared_at AS declared_at, _via AS via, _hints_worked AS hints_worked, _hints_missed AS hints_missed FROM Entity WHERE _kind = 'oracle' ORDER BY _oracle_name`);
  return rows.map((r) => ({ ...r, rid: String(r.rid), capabilities: asArray(r.capabilities), conventions: asArray(r.conventions) }));
}

/** the per-node oracle payload for a reply: edges rendered worker-facing, with the oracle's track record
// joined in. Map(rid -> [ { line, state, oracle, ... } ]) — search.js and filing.js read it per node. */
export async function oraclePayloadFor(db, rids) {
  const want = [...new Set((rids ?? []).map((r) => String(r ?? "")))].filter((r) => RID_RE.test(r));
  const out = new Map(want.map((r) => [r, []]));
  if (!want.length) return out;
  const likely = [], resolved = [];
  for (const r of want) {
    likely.push(...(await q(db, `SELECT @out AS holder, @in AS oracle_rid, score, pathway, failed_views FROM (SELECT expand(outE('LIKELY_IN')) FROM ${r})`, {})));
    resolved.push(...(await q(db, `SELECT @out AS holder, @in AS oracle_rid, identity, collection, handle, quality, view, receipts, resolved_by, resolved_at FROM (SELECT expand(outE('RESOLVED_IN')) FROM ${r})`, {})));
  }
  const orids = [...likely, ...resolved].map((r) => rid(r.oracle_rid));
  const names = orids.length ? await q(db, `SELECT @rid AS rid, _oracle_name AS name, _hints_worked AS worked, _hints_missed AS missed FROM Entity WHERE @rid IN [${[...new Set(orids)].join(",")}]`, {}) : [];
  const oracleOf = new Map(names.map((n) => [String(n.rid), n]));
  for (const r of likely) {
    const misses = asArray(r.failed_views);
    const orc = oracleOf.get(String(r.oracle_rid));
    out.get(String(r.holder))?.push({
      line: oracleLineOf({ state: "likely", oracle: orc?.name }),
      state: "likely", oracle: orc?.name ?? null, ...(r.score ?? null) !== null ? { score: r.score } : {}, pathway: r.pathway ?? null,
      misses,
      track: { worked: Number(orc?.worked ?? 0), missed: Number(orc?.missed ?? 0) },
    });
  }
  for (const r of resolved) {
    const view = typeof r.view === "string" ? JSON.parse(r.view || "null") : r.view ?? null;
    const receipts = asArray(r.receipts);
    const orc = oracleOf.get(String(r.oracle_rid));
    out.get(String(r.holder))?.push({
      line: oracleLineOf({ state: "resolved", oracle: orc?.name, collection: r.collection, handle: r.handle }),
      state: "resolved", oracle: orc?.name ?? null, identity: r.identity, collection: r.collection, handle: r.handle, quality: r.quality ?? null,
      view, receipts: receipts.length, last_receipt: receipts.at(-1) ?? null,
      track: { worked: Number(orc?.worked ?? 0), missed: Number(orc?.missed ?? 0) },
    });
  }
  return out;
}

/** the reply payload's oracle header: description, interface and conventions of every oracle named */
export async function describeOracles(db, names) {
  const out = [];
  for (const n of [...new Set((names ?? []).map((x) => String(x ?? "").toLowerCase()))]) {
    const o = await oracleNamed(db, n);
    if (o) out.push(o);
  }
  return out;
}

/** reconcile: re-run a resolved edge's stored view and say whether it still presents exactly the keyed row */
export async function rerunView(db, edgeRid, runRead, keyCol = null) {
  const e0 = (await q(db, `SELECT identity, @in AS oracle_rid, collection, handle, view, quality FROM RESOLVED_IN WHERE @rid = :r LIMIT 1`, { r: rid(edgeRid) }))[0];
  const e = e0 ? { ...e0, oracle: (await q(db, `SELECT _oracle_name AS name FROM ${rid(e0.oracle_rid)}`, {}))[0]?.name ?? null } : null;
  if (!e) throw new Error(`no resolved edge ${edgeRid}`);
  const view = typeof e.view === "string" ? JSON.parse(e.view || "null") : e.view;
  if (!view) return { ok: false, why: "the edge holds no view" };
  const res = await runRead(view);
  const rows = Array.isArray(res?.rows) ? res.rows : null;
  if (!rows) return { ok: false, why: res?.why ?? "the read failed" };
  const col = keyCol ?? Object.keys(rows[0] ?? {})[0];
  const named = rows.filter((row) => String(row?.[col] ?? "").trim().toLowerCase() === String(e.handle).trim().toLowerCase());
  const exact = rows.length === 1 && named.length === 1;
  await c(db, `UPDATE ${rid(edgeRid)} SET quality = :q, last_worked = :at, fail_count = :fc`, {
    q: exact ? "exact" : named.length ? "superset" : e.quality,
    at: new Date().toISOString(),
    fc: named.length ? 0 : Number(e.fail_count ?? 0) + 1,
  });
  if (!named.length) {
    const inst = (await q(db, `SELECT @out AS o FROM RESOLVED_IN WHERE @rid = :r LIMIT 1`, { r: rid(edgeRid) }))[0];
    await recordHintMiss(db, { instance: String(inst.o), oracle: String(e.oracle ?? ""), operation: view.operation, arguments: view.arguments, why: "reconcile: the keyed row is gone" });
    return { ok: false, rows: rows.length, why: "returns rows, none with the key" };
  }
  return { ok: true, rows: rows.length, exact };
}
