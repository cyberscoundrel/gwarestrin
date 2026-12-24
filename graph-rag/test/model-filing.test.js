import assert from "node:assert/strict";
import { test } from "node:test";
import { normalizeEntry, OUTCOMES } from "../src/model/filing.js";

const base = { id: "f1", record: "#20:1", section: "#20:2", home: "floor", recorder: "bob", worker: "admin/agent:w1", piece: "Job 4471 moved to CNC 5" };

test("four outcomes (R2)", () => {
  assert.deepEqual(OUTCOMES, ["filed", "proposed", "held", "kept"]);
  assert.throws(() => normalizeEntry({ ...base, outcome: "linked" }), /must be one of/);
});

test("a Filed piece names the row it wrote", () => {
  assert.throws(() => normalizeEntry({ ...base, outcome: "filed", class: "jobs", account: "wrote it", target: { table: "mssql:dbo_Job" } }), /names the row it wrote/);
  const e = normalizeEntry({ ...base, outcome: "filed", class: "jobs", account: "moved it to CNC5", target: { table: "mssql:dbo_Job", key: "mssql:dbo_Job:4471", fields: { Work_Center: "CNC5" } } });
  assert.equal(e.target.key, "mssql:dbo_Job:4471");
});

test("a Proposed piece says why, a Held piece asks the recorder, a Kept piece has no target", () => {
  assert.throws(() => normalizeEntry({ ...base, outcome: "proposed", target: { table: "mssql:dbo_Job" } }), /says why/);
  assert.throws(() => normalizeEntry({ ...base, outcome: "held", target: { table: "mssql:dbo_Job" } }), /asks whoever put it on record/);
  const kept = normalizeEntry({ ...base, outcome: "kept", target: { table: "mssql:dbo_Job" }, instances: ["#12:1"] });
  assert.equal(kept.target, null, "no system holds it: the document is the source");
  assert.deepEqual(kept.instances, ["#12:1"]);
});

test("one entry is one piece; the entry carries its section's home", () => {
  for (const k of ["record", "section", "home", "recorder", "worker", "piece"]) {
    const { [k]: _gone, ...rest } = base;
    assert.throws(() => normalizeEntry({ ...rest, outcome: "kept" }), new RegExp(k));
  }
});

test("a Kept piece re-filed later points back to the first entry (R11)", () => {
  const again = normalizeEntry({ ...base, id: "f2", outcome: "filed", class: "jobs", account: "re-filed it", target: { table: "mssql:dbo_Job", key: "mssql:dbo_Job:4471" }, refiled_from: "f1" });
  assert.equal(again.refiled_from, "f1");
});

test("R16 replaced R12's state-versus-change rule: the model no longer has a disagreement rule for a worker's reading to drive", async () => {
  const m = await import("../src/model/filing.js");
  assert.equal(m.onDisagreement, undefined);
  assert.equal(m.DISAGREEMENT_RULE, undefined);
});

// the reviewer's probe3 on ba583bc (non-blocking 4): shapes the rulings rule out
test("a Filed piece names its class and carries its account; a Kept piece is linked to instances (R2, R10, R11)", () => {
  const filed = { ...base, outcome: "filed", class: "jobs", account: { said: "wrote Status complete" }, target: { table: "mssql:dbo_Job", key: "mssql:dbo_Job:4471", fields: { Status: "complete" } } };
  assert.equal(normalizeEntry(filed).class, "jobs");
  assert.throws(() => normalizeEntry({ ...filed, class: null }), /class: a Filed piece names the class/);
  assert.throws(() => normalizeEntry({ ...filed, account: null }), /account: a Filed piece carries the account/);
  assert.throws(() => normalizeEntry({ ...base, outcome: "kept" }), /instances: a Kept piece is linked to the instances/);
  assert.deepEqual(normalizeEntry({ ...base, outcome: "kept", instances: ["#80:1"] }).instances, ["#80:1"]);
});

test("R15: a Kept piece needs instances, except the floor's for a worker that ended without filing", () => {
  const kept = { id: "k1", outcome: "kept", record: "doc-1", section: "#71:3", home: "floor", piece: "the whole section", recorder: "bob", worker: "j1", at: "2026-11-10T00:00:00.000Z" };
  assert.throws(() => normalizeEntry(kept), /linked to the instances/);
  assert.deepEqual(normalizeEntry({ ...kept, reason: "worker ended without filing" }).instances, []);
  assert.throws(() => normalizeEntry({ ...kept, reason: "no system holds it" }), /linked to the instances/);
});
