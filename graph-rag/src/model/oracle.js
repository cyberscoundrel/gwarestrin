// The oracle model, pure: an oracle vertex's record, the three typed edges that reference one
// (SOURCED_FROM class→oracle, LIKELY_IN / RESOLVED_IN instance→oracle), and the
// `system:collection:handle` identity a RESOLVED_IN edge carries — production's record-key spelling,
// parsed by model/schema.js parseKey (a row may carry colons; the canonical string is the key itself).
import { clip, nonEmpty, ShapeError } from "./text.js";
import { parseKey } from "./schema.js";

export const ORACLE_NAME_RE = /^[a-z0-9][a-z0-9_-]{0,39}$/;
export const CAPABILITIES = ["enumerate", "lookup", "search", "fetch", "mutate"];
export const VIEW_KINDS = ["enumerate", "lookup", "search", "reconcile"];
export const PATHWAYS = ["class-node", "class-node-score", "class-evidence", "score", "signal", "flag", "exploration", "seed", "environment"];
export const VIEW_QUALITIES = ["exact", "superset"];

/** production's record key, passed through: `mssql:dbo_Job:4471` -> { key, system, table, row_key } */
export const parseOracleKey = parseKey;

/** the canonical spelling of an identity from its parts (each trimmed) */
export const oracleKeyOf = (i) => parseKey(`${String(i.system).trim()}:${String(i.collection).trim()}:${String(i.handle).trim()}`)?.key ?? null;

function provenance(raw, field) {
  if (raw !== undefined && raw !== null && typeof raw !== "object") throw new ShapeError(field, "must be an object");
  const p = raw ?? {};
  return {
    declared_by: clip(p.declared_by ?? p.made_by, 80) || null,
    declared_at: clip(p.declared_at ?? p.made_at, 40) || null,
    via: clip(p.via, 40) || null,
  };
}

/** an oracle vertex's record: { name, description, capabilities, conventions, provenance, track } */
export function normalizeOracle(raw) {
  if (!raw || typeof raw !== "object") throw new ShapeError("oracle", "must be an object");
  const name = String(raw.oracle ?? raw.name ?? "").trim().toLowerCase();
  if (!ORACLE_NAME_RE.test(name)) throw new ShapeError("oracle.name", `must match ${ORACLE_NAME_RE}`);
  const description = clip(raw.description, 2000);
  if (!description) throw new ShapeError("oracle.description", "one line saying what the source holds");
  const caps = Array.isArray(raw.capabilities) ? raw.capabilities.map((c) => String(c ?? "").trim().toLowerCase()) : [];
  const bad = caps.filter((c) => !CAPABILITIES.includes(c));
  if (bad.length) throw new ShapeError("oracle.capabilities", `unknown capability: ${bad.join(", ")} (one of ${CAPABILITIES.join(", ")})`);
  if (!caps.length) throw new ShapeError("oracle.capabilities", `at least one of ${CAPABILITIES.join(", ")}`);
  const conv = raw.conventions;
  const conventions = Array.isArray(conv)
    ? conv.map((c) => clip(c, 400)).filter(nonEmpty)
    : nonEmpty(conv)
      ? [clip(conv, 400)]
      : [];
  return { name, description, capabilities: [...new Set(caps)], conventions, provenance: provenance(raw.provenance, "oracle.provenance"), track: { hints_worked: 0, hints_missed: 0 } };
}

/** one stored query: { operation, arguments } — the recipe for fetching, never a snapshot of data */
export function normalizeView(raw, field) {
  if (!raw || typeof raw !== "object") throw new ShapeError(field, "must be { operation, arguments }");
  const operation = clip(raw.operation ?? raw.tool, 120);
  if (!operation) throw new ShapeError(`${field}.operation`, "the operation (tool) name the adapter offers");
  let args = raw.arguments ?? raw.args ?? {};
  if (typeof args === "string") {
    try {
      args = JSON.parse(args);
    } catch {
      throw new ShapeError(`${field}.arguments`, "a JSON object, or JSON text that parses to one");
    }
  }
  if (!args || typeof args !== "object" || Array.isArray(args)) throw new ShapeError(`${field}.arguments`, "must be an object");
  return { operation, arguments: args };
}

/** the class→oracle declaration: which collection holds the members, and the typed views over it */
export function normalizeSourcedFrom(raw) {
  if (!raw || typeof raw !== "object") throw new ShapeError("source", "must be an object");
  const oracle = String(raw.oracle ?? "").trim().toLowerCase();
  if (!ORACLE_NAME_RE.test(oracle)) throw new ShapeError("source.oracle", `must match ${ORACLE_NAME_RE}`);
  const collection = clip(raw.collection ?? raw.table, 120);
  if (!collection) throw new ShapeError("source.collection", "the collection (table, endpoint, index) that holds the members");
  const inViews = raw.views ?? (raw.list_all ? { enumerate: raw.list_all } : {});
  if (!inViews || typeof inViews !== "object" || Array.isArray(inViews)) throw new ShapeError("source.views", "an object keyed by view kind");
  const unknown = Object.keys(inViews).filter((k) => !VIEW_KINDS.includes(k));
  if (unknown.length) throw new ShapeError("source.views", `unknown view kind: ${unknown.join(", ")} (one of ${VIEW_KINDS.join(", ")})`);
  const views = {};
  for (const k of Object.keys(inViews)) views[k] = normalizeView(inViews[k], `source.views.${k}`);
  if (!views.enumerate) throw new ShapeError("source.views.enumerate", "required: the read that lists every member");
  return { oracle, collection, views, provenance: provenance(raw.provenance, "source.provenance") };
}

/** an instance's likely edge: records of this kind are probably kept there (no row known) */
export function normalizeLikelyIn(raw) {
  if (!raw || typeof raw !== "object") throw new ShapeError("likely", "must be an object");
  const oracle = String(raw.oracle ?? "").trim().toLowerCase();
  if (!ORACLE_NAME_RE.test(oracle)) throw new ShapeError("likely.oracle", `must match ${ORACLE_NAME_RE}`);
  const score = raw.score === null || raw.score === undefined ? null : Number(raw.score);
  if (score !== null && (!Number.isFinite(score) || score < 0 || score > 1)) throw new ShapeError("likely.score", "a probability in [0,1], or left out");
  const pathway = clip(raw.pathway ?? raw.made_by ?? "flag", 40);
  if (!PATHWAYS.includes(pathway)) throw new ShapeError("likely.pathway", `one of ${PATHWAYS.join(", ")}`);
  return { oracle, score, pathway, provenance: provenance(raw.provenance, "likely.provenance") };
}

/** an instance's resolved edge: this node IS that row; the view is the call as it ran that presented the object */
export function normalizeResolvedIn(raw) {
  if (!raw || typeof raw !== "object") throw new ShapeError("resolved", "must be an object");
  const oracle = String(raw.oracle ?? "").trim().toLowerCase();
  if (!ORACLE_NAME_RE.test(oracle)) throw new ShapeError("resolved.oracle", `must match ${ORACLE_NAME_RE}`);
  const collection = clip(raw.collection ?? raw.table, 120);
  const handle = clip(raw.handle ?? raw.key, 80);
  const identity = parseKey(`${oracle}:${collection}:${handle}`);
  if (!identity) throw new ShapeError("resolved.identity", "needs a system-shaped oracle, a collection, and a handle with no spaces");
  const quality = raw.quality === undefined || raw.quality === null ? "superset" : String(raw.quality);
  if (!VIEW_QUALITIES.includes(quality)) throw new ShapeError("resolved.quality", `one of ${VIEW_QUALITIES.join(", ")}`);
  const view = raw.view ? normalizeView(raw.view, "resolved.view") : null;
  return { oracle, collection, handle, identity: identity.key, quality, view, provenance: provenance(raw.provenance, "resolved.provenance") };
}

/** a tried-and-empty read on a LIKELY_IN edge: the durable hint-miss record a re-evaluating worker reads */
export function normalizeFailedView(raw) {
  if (!raw || typeof raw !== "object") throw new ShapeError("failed_view", "must be an object");
  const view = normalizeView(raw, "failed_view");
  return { ...view, tried_at: clip(raw.tried_at, 40) || null, why: clip(raw.why, 200) || "not found" };
}

/** the write receipt a successful commit files by identity: { identity, kind, data, by, at, interface } */
export function normalizeReceipt(raw) {
  if (!raw || typeof raw !== "object") throw new ShapeError("receipt", "must be an object");
  const kind = String(raw.kind ?? "");
  if (!["created", "updated", "deleted"].includes(kind)) throw new ShapeError("receipt.kind", "one of created, updated, deleted");
  const identity = parseKey(raw.identity ?? raw.key);
  if (!identity) throw new ShapeError("receipt.identity", "a system:collection:handle key");
  return {
    identity: identity.key,
    kind,
    data: raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : {},
    by: clip(raw.by, 80) || null,
    at: clip(raw.at, 40) || null,
    interface: clip(raw.interface, 120) || null,
  };
}

/** the per-node oracle payload a reply carries: line, views, hint-misses, receipts (graph.mjs oracleLine's descendant) */
export function oracleLineOf(edge) {
  if (!edge) return "none";
  if (edge.state === "resolved") return `stands for ${edge.oracle} ${edge.collection} ${edge.handle}`;
  return `likely in ${edge.oracle}`;
}
