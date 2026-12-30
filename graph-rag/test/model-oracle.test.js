// model/oracle.js: the oracle record, the three edge normalizers, the system:collection:handle identity,
// and the receipt/failed-view payloads. Pure.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  normalizeOracle,
  normalizeSourcedFrom,
  normalizeLikelyIn,
  normalizeResolvedIn,
  normalizeFailedView,
  normalizeReceipt,
  parseOracleKey,
  oracleKeyOf,
  oracleLineOf,
} from "../src/model/oracle.js";

test("identity: production record keys parse and spell canonically", () => {
  assert.deepEqual(parseOracleKey("mssql:dbo_Job:4471"), { key: "mssql:dbo_Job:4471", system: "mssql", table: "dbo_Job", row_key: "4471" });
  assert.equal(oracleKeyOf({ system: "mssql", collection: "dbo_Job", handle: " 4471 " }), "mssql:dbo_Job:4471");
  assert.equal(parseOracleKey("mssql:dbo_Job"), null);
  assert.equal(parseOracleKey("bad name:dbo_Job:1"), null, "the system part stays name-shaped");
  assert.equal(parseOracleKey("mssql:dbo_Job:"), null);
  assert.ok(parseOracleKey("mssql:dbo_Job:a:b"), "a row may carry colons");
  assert.ok(parseOracleKey("docs:share/path:file.md"), "a handle may carry a path");
  assert.equal(parseOracleKey(`mssql:dbo_Job:${"x".repeat(162)}`), null);
  assert.ok(parseOracleKey(`mssql:dbo_Job:${"x".repeat(161)}`), "production allows 161 (first char + 160)");
});

test("normalizeOracle: name, capabilities, conventions; unknown capability refused", () => {
  const o = normalizeOracle({
    oracle: "Production",
    description: "Shop-floor ERP: jobs, machines, materials.",
    capabilities: ["enumerate", "lookup", "mutate"],
    conventions: ["Keys are whole numbers.", "", "  "],
    provenance: { declared_by: "discovery-1", declared_at: "2026-12-30T00:00:00Z", via: "dab-mcp" },
  });
  assert.equal(o.name, "production");
  assert.deepEqual(o.capabilities, ["enumerate", "lookup", "mutate"]);
  assert.deepEqual(o.conventions, ["Keys are whole numbers."]);
  assert.equal(o.provenance.declared_by, "discovery-1");
  assert.deepEqual(o.track, { hints_worked: 0, hints_missed: 0 });
  assert.throws(() => normalizeOracle({ oracle: "production", description: "x", capabilities: ["teleport"] }), /unknown capability/);
  assert.throws(() => normalizeOracle({ oracle: "production", description: "x", capabilities: [] }), /at least one/);
  assert.throws(() => normalizeOracle({ oracle: "not a name!", description: "x", capabilities: ["lookup"] }), /must match/);
  assert.throws(() => normalizeOracle({ oracle: "production" }), /description/);
});

test("normalizeSourcedFrom: enumerate view required, list_all maps to it, unknown kinds refused", () => {
  const s = normalizeSourcedFrom({
    oracle: "production",
    collection: "dbo_Job",
    views: {
      enumerate: { operation: "production_read_records", arguments: { entity: "dbo_Job" } },
      lookup: { operation: "production_read_records", arguments: { entity: "dbo_Job", filter: "Job eq 4471" } },
    },
  });
  assert.equal(s.collection, "dbo_Job");
  assert.equal(s.views.enumerate.operation, "production_read_records");
  assert.deepEqual(s.views.lookup.arguments, { entity: "dbo_Job", filter: "Job eq 4471" });
  const fromListAll = normalizeSourcedFrom({ oracle: "people", collection: "dbo_Employee", list_all: { tool: "people_read_records", arguments: { entity: "dbo_Employee" } } });
  assert.equal(fromListAll.views.enumerate.operation, "people_read_records");
  assert.throws(() => normalizeSourcedFrom({ oracle: "production", collection: "dbo_Job", views: {} }), /views\.enumerate/);
  assert.throws(() => normalizeSourcedFrom({ oracle: "production", collection: "dbo_Job", views: { join: { operation: "x" } } }), /unknown view kind/);
  assert.throws(() => normalizeSourcedFrom({ oracle: "production", collection: "dbo_Job", views: { enumerate: { operation: "x", arguments: "nope" } } }), /parses to one/);
  assert.throws(() => normalizeSourcedFrom({ oracle: "production", collection: "dbo_Job", views: { enumerate: { operation: "x", arguments: "{bad" } } }), /parses to one/);
  assert.throws(() => normalizeSourcedFrom({ oracle: "production", collection: "dbo_Job", views: { enumerate: { operation: "x", arguments: [1] } } }), /must be an object/);
});

test("normalizeLikelyIn: score optional, pathway checked, provenance kept", () => {
  const l = normalizeLikelyIn({ oracle: "production", score: 0.72, pathway: "score", provenance: { made_by: "jev", made_at: "2026-12-30T00:00:00Z" } });
  assert.equal(l.score, 0.72);
  assert.equal(l.pathway, "score");
  assert.equal(l.provenance.declared_by, "jev");
  assert.equal(normalizeLikelyIn({ oracle: "production", pathway: "class-node" }).score, null);
  assert.equal(normalizeLikelyIn({ oracle: "production" }).pathway, "flag");
  assert.throws(() => normalizeLikelyIn({ oracle: "production", score: 1.5 }), /probability/);
  assert.throws(() => normalizeLikelyIn({ oracle: "production", pathway: "guessing" }), /one of/);
});

test("normalizeResolvedIn: identity built and checked, quality graded, view optional but validated", () => {
  const r = normalizeResolvedIn({
    oracle: "production",
    collection: "dbo_Job",
    handle: "4471",
    view: { operation: "production_read_records", arguments: { entity: "dbo_Job", filter: "Job eq 4471" } },
    quality: "exact",
  });
  assert.equal(r.identity, "production:dbo_Job:4471");
  assert.equal(r.quality, "exact");
  assert.equal(r.view.arguments.filter, "Job eq 4471");
  assert.equal(normalizeResolvedIn({ oracle: "production", collection: "dbo_Job", handle: "4471" }).quality, "superset");
  assert.throws(() => normalizeResolvedIn({ oracle: "production", collection: "dbo_Job", handle: "" }), /identity/);
  assert.throws(() => normalizeResolvedIn({ oracle: "production", collection: "dbo_Job", handle: "x", quality: "perfect" }), /quality/);
  assert.throws(() => normalizeResolvedIn({ oracle: "production", collection: "dbo_Job", handle: "x", view: { arguments: {} } }), /operation/);
});

test("normalizeFailedView + normalizeReceipt: the durable hint-miss and the write receipt", () => {
  const f = normalizeFailedView({ operation: "production_read_records", arguments: { entity: "dbo_Job", filter: "Customer eq 'ACME'" }, tried_at: "2026-12-30T01:00:00Z" });
  assert.equal(f.why, "not found");
  const r = normalizeReceipt({ identity: "mssql:dbo_Job:4471", kind: "updated", data: { Status: "Hold" }, by: "worker-3", at: "2026-12-30T01:00:00Z", interface: "production_update_record" });
  assert.equal(r.identity, "mssql:dbo_Job:4471");
  assert.deepEqual(r.data, { Status: "Hold" });
  assert.throws(() => normalizeFailedView({ arguments: {} }), /operation/);
  assert.throws(() => normalizeReceipt({ identity: "mssql:dbo_Job", kind: "updated" }), /identity/);
  assert.throws(() => normalizeReceipt({ identity: "mssql:dbo_Job:1", kind: " vaporized" }), /one of created/);
});

test("oracleLineOf: the worker-facing line for resolved, likely and none", () => {
  assert.equal(oracleLineOf({ state: "resolved", oracle: "production", collection: "dbo_Job", handle: "4471" }), "stands for production dbo_Job 4471");
  assert.equal(oracleLineOf({ state: "likely", oracle: "people" }), "likely in people");
  assert.equal(oracleLineOf(null), "none");
});
