#!/usr/bin/env node
// Offline self-test of the signals probe's own code: no model, no data source.   node selftest.mjs
import assert from "node:assert/strict";
import { TABLES } from "../../../test-sql/data.mjs";
import { PRUNER_SYSTEM, WORKER_SYSTEM, callerGraphTools, callerSystem, pruneRule, renderReply, workerTools } from "./agents.mjs";
import { Graph } from "./graph.mjs";
import { readJson } from "./lib.mjs";
import { standsFor } from "./names.mjs";
import { callText, canonical, parseCall } from "./source.mjs";

let n = 0;
const ok = (name, f) => (f(), n++, console.log(`ok  ${name}`));
const classes = readJson("model/classes.json").classes;
const { oracles, tables: owner } = readJson("model/oracles.json");
const rec = (note, text) => ({ note, document: { title: "t", recorded_by: "alice", recorded_at: "2026-11-17T08:00:00.000Z", sections: [{ text }] } });
const leaf = classes.find((c) => c.parents.length);
const parent = leaf.parents[0];
const [o1, o2, o3] = oracles;
const t1 = Object.keys(o1.conventions.read.entities)[0];
const t2 = Object.keys(o2.conventions.read.entities)[0];
const low = { [o1.oracle]: 0.01, [o2.oracle]: 0.01, [o3.oracle]: 0.01 };
const view = (o, t, k) => `${o.oracle}_read_records {"entity": "${t}", "filter": "X eq '${k}'"}`;

ok("the model: three oracles, twelve tables, each table under exactly one oracle; an oracle is not a class", () => {
  assert.equal(oracles.length, 3);
  assert.deepEqual(Object.keys(owner).sort(), Object.keys(TABLES).map((t) => `dbo_${t}`).sort());
  for (const o of oracles) {
    const mine = Object.keys(owner).filter((t) => owner[t] === o.oracle).sort();
    assert.ok(mine.length > 0);
    assert.deepEqual(Object.keys(o.conventions.read.entities).sort(), mine);
    assert.deepEqual(o.interfaces.read, [`${o.oracle}_describe_entities`, `${o.oracle}_read_records`]);
    assert.ok(o.interfaces.write.every((x) => x.startsWith(`${o.oracle}_`)));
    assert.ok(!/https?:|password|api[_-]?key|localhost|:\d{4}/i.test(JSON.stringify(o)), "an oracle node holds no address and no credentials");
    assert.ok(!classes.some((c) => c.name.toLowerCase() === o.oracle));
  }
  for (const c of classes) assert.deepEqual(Object.keys(c).sort(), ["description", "name", "parents"]);
});

ok("the prompts keep to the user's words, and the worker's says nothing of data sources", () => {
  const all = WORKER_SYSTEM + callerSystem("2026-11-17", oracles) + PRUNER_SYSTEM;
  assert.ok(!/\bthings?\b|entity kind/i.test(all));
  assert.ok(!/data source|oracle|\btable\b|\bwrite\b.*\brow\b/i.test(WORKER_SYSTEM.replace("write worker", "")));
});

const g = new Graph({ classes, oracles, threshold: 0.5, now: () => "2026-11-17T00:00:00.000Z" });
const ctx = g.beginSection(rec("n1", "x"), g.candidates([leaf.name, parent]));
let a;
ok("the deepest-class rule: a class together with its ancestor is rejected and counted", () => {
  const r = g.newInstance(ctx, [leaf.name, parent], "Acme");
  assert.equal(r.ok, false);
  assert.equal(r.rule, "deepest class");
  assert.equal(g.counts.deepest_class_rejected, 1);
  assert.equal(g.rejected[0].note, "n1");
  const made = g.newInstance(ctx, [leaf.name], "Acme");
  assert.ok(made.ok);
  a = made.instance;
  assert.equal(g.newInstance(ctx, [leaf.name], "acme").ok, false, "the same name under the same class is refused");
  const other = classes.find((c) => c.name !== leaf.name && c.name !== parent);
  assert.equal(g.newInstance(ctx, [other.name], "Zed").ok, false, "a class that is not a candidate is refused");
});

ok("a score at or over the threshold makes a likely relationship; a score under it makes none", () => {
  g.applyScores(a, { [o1.oracle]: 0.9, [o2.oracle]: 0.1, [o3.oracle]: 0.49 });
  assert.deepEqual(g.instance(a).relationships.map((r) => [r.oracle, r.state, r.made_by]), [[o1.oracle, "likely", "score"]]);
  const reply = g.reply(ctx);
  assert.equal(reply.nodes[0].how, "new");
  assert.deepEqual(reply.oracles.map((o) => o.oracle), [o1.oracle]);
  assert.ok(renderReply(reply).includes(`likely represented in oracle ${o1.oracle}`));
});

let b;
ok("a receipt with no node for its key is held; a likely relationship never merges", () => {
  assert.equal(g.postReceipt({ oracle: o1.oracle, table: t1, key: "K1", kind: "updated", data: { x: 1 }, by: "caller", interface: `${o1.oracle}_update_record` }).attached, null);
  assert.equal(g.unattached.length, 1);
  const ctx2 = g.beginSection(rec("n2", "y"), g.candidates([leaf.name]));
  b = g.newInstance(ctx2, [leaf.name], "Acme Corp").instance;
  g.applyScores(b, { ...low, [o1.oracle]: 0.9 });
  assert.equal(g.live().length, 2);
  assert.equal(g.merges.length, 0);
});

ok("a read signal with a key resolves the relationship and files the held receipt", () => {
  assert.equal(g.readWorked({ node: a, oracle: o1.oracle, table: t2, key: "K1", view: view(o1, t2, "K1") }).ok, false, "another oracle's table is refused");
  const r = g.readWorked({ node: a, oracle: o1.oracle, table: t1.replace(/^dbo_/, ""), key: "K1", view: view(o1, t1, "K1") });
  assert.ok(r.ok);
  const rel = g.instance(a).relationships[0];
  assert.deepEqual([rel.state, rel.table, rel.key], ["resolved", t1, "K1"]);
  assert.equal(g.unattached.length, 0);
  assert.equal(g.instance(a).signals.writes.length, 1);
  assert.equal(g.counts.receipts_attached_later, 1);
  const v = g.instance(a).signals.reads[0];
  assert.deepEqual(Object.keys(v).sort(), ["first_worked", "key", "last_worked", "oracle", "table", "times", "view"], "a read signal has no owner");
  assert.equal(g.readWorked({ node: a, oracle: o1.oracle, table: t1, key: "K2", view: view(o1, t1, "K2") }).ok, false, "a second key is refused");
  assert.equal(g.counts.second_key_refused, 1);
  g.readWorked({ node: a, oracle: o1.oracle, table: t1, key: "K1", view: view(o1, t1, "K1") });
  assert.equal(g.instance(a).signals.reads[0].times, 2);
});

ok("two nodes with one resolved key are merged, the later into the earlier; a receipt then attaches at once", () => {
  const r = g.readWorked({ node: b, oracle: o1.oracle, table: t1, key: "k1", view: view(o1, t1, "k1") });
  assert.equal(r.node, a);
  assert.equal(g.instance(b).merged_into, a);
  assert.equal(g.live().length, 1);
  assert.deepEqual(g.sections[1].about, [{ instance: a }]);
  assert.ok(g.instance(a).names.includes("Acme Corp"));
  assert.equal(g.postReceipt({ oracle: o1.oracle, table: t1, key: "K1", kind: "updated", data: { x: 2 }, by: "caller", interface: `${o1.oracle}_update_record` }).attached, a);
});

ok("the two additions: a signal makes a missing relationship; a not-found note is kept and makes none", () => {
  const ctx3 = g.beginSection(rec("n3", "z"), g.candidates([leaf.name]));
  const c = g.newInstance(ctx3, [leaf.name], "Borealis").instance;
  g.applyScores(c, low);
  assert.equal(g.instance(c).relationships.length, 0);
  assert.equal(pruneRule(g.instance(c), [g.sections[2]], g.threshold), "keep", "no score met the threshold: the rule keeps it");
  assert.ok(g.notFound({ node: c, oracle: o2.oracle }).ok);
  assert.equal(g.instance(c).relationships.length, 0);
  assert.equal(pruneRule(g.instance(c), [g.sections[2]], g.threshold), "set aside");
  assert.ok(g.readWorked({ node: c, oracle: o2.oracle, table: t2, key: "7", view: view(o2, t2, "7") }).ok);
  assert.equal(g.counts.relationships_by_signal, 1);
  assert.equal(g.instance(c).relationships[0].made_by, "signal");
  assert.equal(g.notFound({ node: c, oracle: o2.oracle }).ok, false, "found: no not-found note");
  const off = new Graph({ classes, oracles, threshold: 0.5, addOns: { signalCreatesRelationship: false, notFoundNotes: false } });
  const cx = off.beginSection(rec("m1", "x"), off.candidates([leaf.name]));
  const d = off.newInstance(cx, [leaf.name], "Delta").instance;
  off.applyScores(d, low);
  assert.equal(off.readWorked({ node: d, oracle: o2.oracle, table: t2, key: "7", view: view(o2, t2, "7") }).ok, false);
  assert.equal(off.notFound({ node: d, oracle: o2.oracle }).ok, false);
  assert.deepEqual(callerGraphTools(off).map((t) => t.name), ["graph_read_worked"]);
  assert.deepEqual(callerGraphTools(g).map((t) => t.name), ["graph_read_worked", "graph_not_found"]);
});

ok("the pruning rule", () => {
  const node = (scores, reads = 0, writes = 0, nf = 0) => ({ scores, signals: { reads: Array(reads).fill({}), writes: Array(writes).fill({}), not_found: Array(nf).fill({}) } });
  assert.equal(pruneRule(node({ x: 0.9 }), [1], 0.5), "prune");
  assert.equal(pruneRule(node({ x: 0.9 }), [1, 2], 0.5), "keep");
  assert.equal(pruneRule(node({ x: 0.9 }, 1), [1], 0.5), "keep");
  assert.equal(pruneRule(node({ x: 0.9 }, 0, 1), [1], 0.5), "keep");
  assert.equal(pruneRule(node({ x: 0.1 }), [1], 0.5), "keep");
  assert.equal(pruneRule(node({ x: 0.9 }, 0, 0, 1), [1], 0.5), "set aside");
});

ok("the graph's own check finds nothing broken; the worker's and the caller's calls answer as a tool does", async () => {
  assert.deepEqual(g.check(), []);
  assert.deepEqual(workerTools(g, ctx).map((t) => t.name), ["graph_link", "graph_update_instance", "graph_new_instance", "graph_propose_subclass"]);
  const snap = g.snapshot();
  assert.deepEqual(Object.keys(snap).sort(), ["add_ons", "counts", "deepest_class_rejected", "instances", "merges", "oracles", "proposed_subclasses", "receipts_unattached", "sections", "threshold"]);
});

ok("a call text goes out and comes back the same", () => {
  const t = callText("production_read_records", { entity: "dbo_Job", filter: "Job eq 1" });
  assert.equal(t, 'production_read_records {"entity": "dbo_Job", "filter": "Job eq 1"}');
  assert.deepEqual(parseCall(t), { tool: "production_read_records", args: { entity: "dbo_Job", filter: "Job eq 1" } });
  assert.equal(canonical('production_read_records {"filter":"Job eq 1","entity":"dbo_Job"}'), canonical(t));
  assert.equal(parseCall("not a call"), null);
});

ok("the scorer's names: the hand rulings are found", () => {
  assert.equal(standsFor("new HILL set", ["Equipment"]).kind, "valid without a row");
  assert.equal(standsFor("saw blade swap", []).kind, "unwanted");
  assert.equal(standsFor("zzqq nothing of the sort", []).kind, "unlabelled");
});

const refused = await workerTools(g, ctx)[0].call({ node: "nope" });
assert.equal(refused.error, true);
assert.ok(JSON.parse(refused.text).error);
console.log(`${n} checks passed`);
