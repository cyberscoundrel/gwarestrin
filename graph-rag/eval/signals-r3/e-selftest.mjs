#!/usr/bin/env node
// Offline self-test of part E's own code: no model, no data source.   node e-selftest.mjs
import assert from "node:assert/strict";
import { REVIEW_SYSTEM, applyAll, applyOperation, half, renderTree, reviewPrompt, ruleOperations, stateOf, violations } from "./e-review.mjs";

let n = 0;
const ok = (name, f) => (f(), n++, console.log(`ok  ${name}`));
const cls = (name, parents, description = `${name}.`) => ({ name, parents, description });
const inst = (id, c, found = [], extra = {}) => ({ id, names: [id.toUpperCase()], cls: c, notes: 1, found: found.map((t) => ({ oracle: "x", table: t, key: id })), not_found: [], ...extra });
const base = () => ({
  classes: [cls("agent", []), cls("commitment", []), cls("event", []), cls("resource", []), cls("decision", ["event"]), cls("action", ["event"]), cls("Machine", ["resource"]), cls("Vehicle", ["resource"]), cls("Gage", ["resource"]), cls("Clock", ["resource"])],
  instances: [inst("i1", "commitment", ["dbo_Job"]), inst("i2", "commitment", ["dbo_Job"]), inst("i3", "commitment", ["dbo_Sales_Order"]), inst("i4", "commitment", ["dbo_Sales_Order"]), inst("i5", "commitment"), inst("i6", "Machine", ["dbo_Work_Center"]), inst("i7", "Machine", ["dbo_Work_Center"]), inst("i8", "Vehicle", ["dbo_Equipment"]), inst("i9", "Gage", ["dbo_Equipment"]), inst("i10", "Gage", ["dbo_Equipment"]), inst("i11", "Clock")],
});

ok("the prompts keep to the user's words; only the signals arm speaks of data sources", () => {
  assert.ok(!/\bthings?\b|entity kind/i.test(REVIEW_SYSTEM.signals));
  assert.ok(/table/.test(REVIEW_SYSTEM.signals) && !/table|data source/.test(REVIEW_SYSTEM.plain));
  assert.equal(REVIEW_SYSTEM.signals.replace(/\n\nBeside each instance[\s\S]*?real member of a kind\./, ""), REVIEW_SYSTEM.plain, "the two prompts differ by the one paragraph on signals");
});

ok("the tree as shown: with signals, and the same without", () => {
  const s = base();
  s.instances[4].not_found = ["production"];
  const a = renderTree(s, true);
  const b = renderTree(s, false);
  assert.ok(a.includes('- i1 "I1": 1 note; found in x, table dbo_Job') && a.includes("looked for in production and not found") && a.includes('- i11 "I11": 1 note; nothing read or found'));
  assert.ok(b.includes('- i1 "I1": 1 note') && !/found|table/.test(b));
  assert.ok(a.includes("CLASS commitment (a root) [fixed]") && a.includes("  CLASS Machine (under resource): Machine."));
  assert.equal(reviewPrompt(s, "plain").check({ operations: [] }).length, 0);
  assert.equal(reviewPrompt(s, "plain").check({ operations: [{ op: "rename" }] }).length, 1);
});

ok("split: new subclasses with descriptions take the listed instances; the rest stay", () => {
  const r = applyOperation(base(), { op: "split", class: "commitment", into: [{ name: "Job", description: "A job.", instances: ["i1", "i2"] }, { name: "Sales Order", description: "An order.", instances: ["i3", "i4"] }] });
  assert.ok(r.ok);
  assert.deepEqual(r.state.instances.slice(0, 5).map((i) => i.cls), ["Job", "Job", "Sales Order", "Sales Order", "commitment"]);
  assert.deepEqual(r.state.classes.find((c) => c.name === "Job").parents, ["commitment"]);
  assert.equal(r.moved, 4);
  assert.equal(applyOperation(base(), { op: "split", class: "commitment", into: [{ name: "Job", instances: ["i1"] }] }).ok, false, "no description");
  assert.equal(applyOperation(base(), { op: "split", class: "commitment", into: [{ name: "Machine", description: "x", instances: [] }] }).ok, false, "the name is taken");
  assert.equal(applyOperation(base(), { op: "split", class: "commitment", into: [{ name: "A", description: "x", instances: ["i6"] }] }).ok, false, "not an instance of the class");
  assert.equal(applyOperation(base(), { op: "split", class: "commitment", into: [{ name: "A", description: "x", instances: ["i1"] }, { name: "B", description: "y", instances: ["i1"] }] }).ok, false, "one instance in two subclasses");
});

ok("merge: into one of them, into the parent, under a new parent; the fixed classes stay", () => {
  const a = applyOperation(base(), { op: "merge", classes: ["Vehicle", "Gage"], into: "Gage" });
  assert.ok(a.ok && !a.state.classes.some((c) => c.name === "Vehicle"));
  assert.deepEqual(a.state.instances.filter((i) => i.cls === "Gage").map((i) => i.id), ["i8", "i9", "i10"]);
  const b = applyOperation(base(), { op: "merge", classes: ["Clock", "Vehicle"], into: "resource" });
  assert.ok(b.ok && b.state.classes.length === 8);
  assert.equal(b.state.instances.find((i) => i.id === "i11").cls, "resource");
  const c = applyOperation(base(), { op: "merge", classes: ["Vehicle", "Gage"], under_new: { name: "Equipment", description: "Equipment." } });
  assert.ok(c.ok);
  assert.deepEqual(c.state.classes.find((k) => k.name === "Gage").parents, ["Equipment"]);
  assert.deepEqual(c.state.classes.find((k) => k.name === "Equipment").parents, ["resource"]);
  assert.equal(c.moved, 0);
  assert.equal(applyOperation(base(), { op: "merge", classes: ["decision", "action"], into: "action" }).ok, false, "a fixed class cannot be merged away");
  assert.equal(applyOperation(base(), { op: "merge", classes: ["Vehicle", "decision"], under_new: { name: "X", description: "x" } }).ok, false, "no shared parent");
  assert.equal(applyOperation(base(), { op: "merge", classes: ["Vehicle", "Gage"], into: "Machine" }).ok, false, "neither one of them nor their parent");
  assert.equal(applyOperation(base(), { op: "merge", classes: ["Vehicle"], into: "Vehicle" }).ok, false);
  // a class merged into its own subclass: the subclass takes its place
  const d = applyAll(base(), [{ op: "split", class: "Machine", into: [{ name: "Lathe", description: "A lathe.", instances: ["i6"] }] }, { op: "merge", classes: ["Machine", "Lathe"], into: "Lathe" }]);
  assert.deepEqual(d.log.map((x) => x.applied), [true, true]);
  assert.deepEqual(d.state.classes.find((k) => k.name === "Lathe").parents, ["resource"]);
  assert.deepEqual(violations(d.state, base()), []);
});

ok("move, and what code refuses: a lost instance, a new root, a missing class", () => {
  const r = applyOperation(base(), { op: "move", instances: ["i11", "i5"], to: "Machine" });
  assert.ok(r.ok && r.moved === 2);
  assert.equal(applyOperation(base(), { op: "move", instances: ["i99"], to: "Machine" }).ok, false);
  assert.equal(applyOperation(base(), { op: "move", instances: ["i1"], to: "Nowhere" }).ok, false);
  assert.equal(applyOperation(base(), { op: "rename", class: "Machine" }).ok, false);
  const s = base();
  s.classes.push(cls("Orphan", []));
  assert.ok(violations(s, base()).some((v) => /new root/.test(v)));
  s.instances.pop();
  assert.ok(violations(s, base()).some((v) => /lost/.test(v)));
  const all = applyAll(base(), [{ op: "move", instances: ["i99"], to: "Machine" }, { op: "merge", classes: ["Clock"], into: "resource" }]);
  assert.deepEqual(all.log.map((x) => [x.kind, x.applied]), [["move", false], ["merge into the parent", true]]);
  assert.equal(all.state.instances.length, 11);
});

ok("the no-model rule: siblings sharing a table merge, a class of one folds into its parent, a class found in two tables splits", () => {
  const ops = ruleOperations(base());
  const { state, log } = applyAll(base(), ops);
  assert.ok(log.every((x) => x.applied), JSON.stringify(log.filter((x) => !x.applied)));
  // Vehicle and Gage share dbo_Equipment: merged into Gage, the larger. Clock has one instance: into resource.
  assert.ok(!state.classes.some((c) => c.name === "Vehicle") && !state.classes.some((c) => c.name === "Clock"));
  assert.equal(state.instances.find((i) => i.id === "i8").cls, "Gage");
  assert.equal(state.instances.find((i) => i.id === "i11").cls, "resource");
  // commitment: two tables with two instances each
  assert.deepEqual(state.instances.slice(0, 5).map((i) => i.cls), ["Job", "Job", "Sales Order", "Sales Order", "commitment"]);
  assert.equal(state.classes.find((c) => c.name === "Sales Order").description, "Rows of the table dbo_Sales_Order.");
  assert.deepEqual(violations(state, base()), []);
});

ok("the state of a run's graph, whole and as it stood after n notes", () => {
  const t = (s) => `2026-12-01T00:00:${String(s).padStart(2, "0")}.000Z`;
  const G = {
    sections: [{ id: "s1", about: [{ instance: "i1" }] }, { id: "s2", about: [{ instance: "i1" }, { instance: "i2" }] }, { id: "s3", about: [{ instance: "i3" }, { instance: "i1" }] }],
    classes: [{ name: "agent", parents: [], description: "a" }, { name: "Person", parents: ["agent"], description: "p", admitted_in: "s2" }, { name: "Temp", parents: ["Person"], description: "t", admitted_in: "s3" }],
    instances: [
      { id: "i1", names: ["Karl"], classes: ["Temp"], class_history: [{ from: ["agent"], to: ["Person"], section: "s2" }, { from: ["Person"], to: ["Temp"], section: "s3" }], relationships: [{ oracle: "people", state: "resolved", table: "dbo_Employee", key: "KARLM", resolved_at: t(25) }], signals: { not_found: [{ oracle: "trade", at: t(12) }] }, made_in: "s1", made_at: t(10) },
      { id: "i2", names: ["Ann"], classes: ["Person"], class_history: [], relationships: [], signals: { not_found: [] }, made_in: "s2", made_at: t(20) },
      { id: "i3", names: ["Bo"], classes: ["Temp"], class_history: [], relationships: [], signals: { not_found: [] }, made_in: "s3", made_at: t(30), merged_into: null },
    ],
  };
  const whole = stateOf(G);
  assert.deepEqual(whole.instances.map((i) => [i.id, i.cls, i.notes, i.found.length]), [["i1", "Temp", 3, 1], ["i2", "Person", 1, 0], ["i3", "Temp", 1, 0]]);
  const cut = half(G, 2);
  assert.equal(cut.time, Date.parse(t(30)));
  const then = stateOf(G, cut);
  assert.deepEqual(then.classes.map((c) => c.name), ["agent", "Person"]);
  assert.deepEqual(then.instances.map((i) => [i.id, i.cls, i.notes, i.found.length, i.not_found.length]), [["i1", "Person", 2, 1, 1], ["i2", "Person", 1, 0, 0]]);
});
console.log(`${n} checks passed`);
