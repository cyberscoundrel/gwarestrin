#!/usr/bin/env node
// Offline self-test of the second round's own code: no model, no data source.   node selftest.mjs
import assert from "node:assert/strict";
import { TABLES } from "../../../test-sql/data.mjs";
import { PRUNER_SYSTEM, WORKER_SYSTEM, callerGraphTools, callerSystem, pruneRule, prunerPrompt, renderReply, workerTools } from "./agents.mjs";
import { byEvidence, question, relate } from "./d-jev.mjs";
import { Graph } from "./graph.mjs";
import { readJson } from "./lib.mjs";
import { standsFor } from "./names.mjs";
import { NODE_ARGUMENT, READ_REF, callText, canonical, oracleTools, parseCall } from "./source.mjs";

let n = 0;
const ok = async (name, f) => (await f(), n++, console.log(`ok  ${name}`));
const classes = readJson("model/classes.json").classes;
const { oracles, tables: owner } = readJson("model/oracles.json");
const rec = (note, text) => ({ note, document: { title: "t", recorded_by: "alice", recorded_at: "2026-11-17T08:00:00.000Z", sections: [{ text }] } });
const leaf = classes.find((c) => c.parents.length);
const parent = leaf.parents[0];
const [o1, o2, o3] = oracles;
const t1 = Object.keys(o1.conventions.read.entities)[0];
const t2 = Object.keys(o2.conventions.read.entities)[0];
const none = { [o1.oracle]: 0, [o2.oracle]: 0, [o3.oracle]: 0 };
const view = (o, t, k) => `${o.oracle}_read_records {"entity": "${t}", "filter": "X eq '${k}'"}`;
let nr = 0;
const post = (g, o, t, k) => { const ref = `r${++nr}`; g.postRead({ ref, oracle: o.oracle, table: t, view: view(o, t, k) }); return ref; };

await ok("the model: three oracles, twelve tables, each table under exactly one oracle; an oracle is not a class", () => {
  assert.equal(oracles.length, 3);
  assert.deepEqual(Object.keys(owner).sort(), Object.keys(TABLES).map((t) => `dbo_${t}`).sort());
  for (const o of oracles) {
    assert.deepEqual(Object.keys(o.conventions.read.entities).sort(), Object.keys(owner).filter((t) => owner[t] === o.oracle).sort());
    assert.ok(!/https?:|password|api[_-]?key|localhost|:\d{4}/i.test(JSON.stringify(o)), "an oracle node holds no address and no credentials");
    assert.ok(!classes.some((c) => c.name.toLowerCase() === o.oracle));
  }
  for (const c of classes) assert.deepEqual(Object.keys(c).sort(), ["description", "name", "parents"]);
});

await ok("the prompts keep to the user's words; the worker's says nothing of data sources; the caller's does not name the node argument", () => {
  const all = WORKER_SYSTEM + callerSystem("2026-11-17", oracles) + PRUNER_SYSTEM + NODE_ARGUMENT.tool + NODE_ARGUMENT.argument + READ_REF;
  assert.ok(!/\bthings?\b|entity kind/i.test(all));
  assert.ok(!/data source|oracle|\btable\b|\bwrite\b.*\brow\b/i.test(WORKER_SYSTEM.replace("write worker", "")));
  assert.ok(!/"node"|read_ref|receipt/i.test(callerSystem("2026-11-17", oracles)));
});

await ok("the scoring rule part D chose: class evidence first, else the top score at 0.5 with a lead of 0.2", () => {
  assert.deepEqual(byEvidence({ ...none, [o2.oracle]: 2, [o3.oracle]: 1 }), [o2.oracle]);
  assert.equal(byEvidence(none), null);
  const p = { min: 0.5, margin: 0.2 };
  assert.deepEqual(relate({ production: 0.9, people: 0.1, trade: 0.6 }, "top", p), ["production"]);
  assert.deepEqual(relate({ production: 0.9, people: 0.1, trade: 0.8 }, "top", p), []);
  assert.deepEqual(relate({ production: 0.49, people: 0.1, trade: 0.1 }, "top", p), []);
  const q = question({ oracle: o1, text: "kind-ev", classes: [leaf.name], evidence: none });
  assert.ok(q.includes(`class in the shop's knowledge graph: ${leaf.name}`) && q.includes("no earlier instance of the class") && q.includes("what one row of each is"));
});

const g = new Graph({ classes, oracles, now: () => "2026-11-17T00:00:00.000Z" });
const ctx = g.beginSection(rec("n1", "x"), g.candidates([leaf.name, parent]));
let a;
await ok("the deepest-class rule: a class together with its ancestor is rejected and counted", () => {
  const r = g.newInstance(ctx, [leaf.name, parent], "Acme");
  assert.equal(r.ok, false);
  assert.equal(r.rule, "deepest class");
  assert.equal(g.counts.deepest_class_rejected, 1);
  a = g.newInstance(ctx, [leaf.name], "Acme").instance;
  assert.equal(g.newInstance(ctx, [leaf.name], "acme").ok, false, "the same name under the same class is refused");
});

await ok("a relationship says what made it: the decision model's score here, with no evidence yet", () => {
  assert.deepEqual(g.classEvidence(a), none);
  g.applyRelationships(a, { evidence: none, scores: { [o1.oracle]: 0.9, [o2.oracle]: 0.1, [o3.oracle]: 0.2 }, related: [o1.oracle], by: "score" });
  assert.deepEqual(g.instance(a).relationships.map((r) => [r.oracle, r.state, r.made_by]), [[o1.oracle, "likely", "score"]]);
  assert.ok(renderReply(g.reply(ctx)).includes(`likely represented in oracle ${o1.oracle}`));
});

let b;
await ok("a read signal is the call that ran: the caller hands back a reference and a key", () => {
  assert.equal(g.readWorked({ node: a, read: "r999", key: "K1" }).ok, false, "an unknown reference is refused");
  const ref = post(g, o1, t1, "K1");
  const r = g.readWorked({ node: a, read: ref, key: "K1" });
  assert.ok(r.ok);
  const rel = g.instance(a).relationships[0];
  assert.deepEqual([rel.state, rel.table, rel.key, rel.resolved_by], ["resolved", t1, "K1", "read signal"]);
  const v = g.instance(a).signals.reads[0];
  assert.equal(v.view, view(o1, t1, "K1"), "the view is the call text behind the reference");
  assert.deepEqual(Object.keys(v).sort(), ["first_worked", "key", "last_worked", "oracle", "ref", "table", "times", "view"], "a read signal has no owner");
  assert.equal(g.readWorked({ node: a, read: post(g, o1, t1, "K2"), key: "K2" }).ok, false, "a second key is refused");
  assert.equal(g.counts.second_key_refused, 1);
  g.readWorked({ node: a, read: ref, key: "K1" });
  assert.equal(g.instance(a).signals.reads[0].times, 2);
});

await ok("class evidence: a later node of the same class is related by code; two nodes with one key are merged", () => {
  const ctx2 = g.beginSection(rec("n2", "y"), g.candidates([leaf.name]));
  b = g.newInstance(ctx2, [leaf.name], "Acme Corp").instance;
  const ev = g.classEvidence(b);
  assert.deepEqual(ev, { ...none, [o1.oracle]: 1 });
  g.applyRelationships(b, { evidence: ev, related: byEvidence(ev), by: "class evidence" });
  assert.deepEqual(g.instance(b).relationships.map((r) => [r.oracle, r.made_by, r.score]), [[o1.oracle, "class evidence", null]]);
  assert.equal(g.counts.relationships_by_class_evidence, 1);
  assert.equal(g.live().length, 2, "a likely relationship never merges");
  const r = g.readWorked({ node: b, read: post(g, o1, t1, "k1"), key: "k1" });
  assert.equal(r.node, a);
  assert.equal(g.instance(b).merged_into, a);
  assert.deepEqual(g.sections[1].about, [{ instance: a }]);
});

let c;
await ok("a receipt is filed on the node the write named, gives it its key and resolves the relationship", () => {
  const ctx3 = g.beginSection(rec("n3", "z"), g.candidates([leaf.name]));
  c = g.newInstance(ctx3, [leaf.name], "Borealis").instance;
  g.applyRelationships(c, { evidence: none, scores: { [o1.oracle]: 0.8, [o2.oracle]: 0.1, [o3.oracle]: 0.1 }, related: [o1.oracle], by: "score" });
  const r = g.postReceipt({ oracle: o1.oracle, table: t1, key: 77, kind: "created", data: { x: 1 }, by: "caller", interface: `${o1.oracle}_create_record`, node: c });
  assert.deepEqual(r, { attached: c, filed_by: "node", gave_key: true, its_row: true });
  const rel = g.instance(c).relationships[0];
  assert.deepEqual([rel.state, rel.table, rel.key, rel.resolved_by], ["resolved", t1, "77", "receipt"]);
  assert.equal(g.counts.keys_from_receipts, 1);
  // a second write for the same node, on another row of the same oracle: kept on the node, the key stays
  const r2 = g.postReceipt({ oracle: o1.oracle, table: t1, key: 78, kind: "created", data: {}, by: "caller", interface: "x", node: c });
  assert.deepEqual([r2.filed_by, r2.gave_key, r2.its_row], ["node", false, false]);
  assert.equal(g.instance(c).relationships[0].key, "77");
  assert.equal(g.counts.receipts_on_a_node_for_another_row, 1);
  // a write on its own row, named: filed, no new key
  assert.deepEqual(g.postReceipt({ oracle: o1.oracle, table: t1, key: "77", kind: "updated", data: {}, by: "caller", interface: "x", node: c }), { attached: c, filed_by: "node", gave_key: false, its_row: true });
});

await ok("with no node named a receipt is filed by key; with no node for its key it is held, then filed when a node gets the key", () => {
  assert.deepEqual(g.postReceipt({ oracle: o1.oracle, table: t1, key: "K1", kind: "updated", data: { x: 2 }, by: "caller", interface: "x" }), { attached: a, filed_by: "key", gave_key: false, its_row: true });
  assert.equal(g.postReceipt({ oracle: o2.oracle, table: t2, key: "9", kind: "created", data: {}, by: "caller", interface: "x" }).attached, null);
  assert.equal(g.postReceipt({ oracle: o2.oracle, table: t2, key: "10", kind: "created", data: {}, by: "caller", interface: "x", node: "i999" }).attached, null, "an unknown node falls back to the key");
  assert.equal(g.counts.receipt_node_unknown, 1);
  assert.equal(g.unattached.length, 2);
  // the addition: a signal for an oracle the node has no relationship to creates it
  assert.ok(g.readWorked({ node: c, read: post(g, o2, t2, "9"), key: "9" }).ok);
  assert.equal(g.counts.relationships_by_signal, 1);
  assert.equal(g.unattached.length, 1);
  assert.equal(g.counts.receipts_attached_later, 1);
  assert.equal(g.instance(c).signals.writes.at(-1).filed_by, "key, later");
});

await ok("the two additions can be switched off", () => {
  const off = new Graph({ classes, oracles, addOns: { signalCreatesRelationship: false, notFoundNotes: false } });
  const cx = off.beginSection(rec("m1", "x"), off.candidates([leaf.name]));
  const d = off.newInstance(cx, [leaf.name], "Delta").instance;
  off.applyRelationships(d, { evidence: none, scores: none, related: [], by: "score" });
  off.postRead({ ref: "r1", oracle: o2.oracle, table: t2, view: view(o2, t2, "7") });
  assert.equal(off.readWorked({ node: d, read: "r1", key: "7" }).ok, false);
  assert.equal(off.notFound({ node: d, oracle: o2.oracle }).ok, false);
  const r = off.postReceipt({ oracle: o2.oracle, table: t2, key: "7", kind: "created", data: {}, by: "caller", interface: "x", node: d });
  assert.deepEqual([r.filed_by, r.gave_key], ["node", false], "the receipt is still kept on the node");
  assert.deepEqual(callerGraphTools(off).map((t) => t.name), ["graph_read_worked"]);
  assert.deepEqual(callerGraphTools(g).map((t) => t.name), ["graph_read_worked", "graph_not_found"]);
  assert.deepEqual(Object.keys(callerGraphTools(g)[0].schema.properties), ["node", "read", "key"]);
});

await ok("the pruning rule and what the pruning worker is shown", () => {
  const node = (made_by, reads = 0, writes = 0, nf = 0) => ({ id: "i1", names: ["x"], classes: ["Job"], evidence: made_by === "class evidence" ? { production: 3 } : null, scores: made_by === "score" ? { production: 0.9 } : null, relationships: made_by ? [{ oracle: "production", state: "likely", made_by }] : [], signals: { reads: Array(reads).fill({ view: "v", last_worked: "2026-11-17", times: 1 }), writes: Array(writes).fill({ kind: "created", table: "t", key: "1", data: {} }), not_found: Array(nf).fill({ oracle: "production" }) } });
  assert.equal(pruneRule(node("score"), [1]), "prune");
  assert.equal(pruneRule(node("class evidence"), [1]), "prune");
  assert.equal(pruneRule(node("signal"), [1]), "keep", "a relationship only a signal made does not count as scored");
  assert.equal(pruneRule(node(null), [1]), "keep");
  assert.equal(pruneRule(node("score"), [1, 2]), "keep");
  assert.equal(pruneRule(node("score", 1), [1]), "keep");
  assert.equal(pruneRule(node("score", 0, 1), [1]), "keep");
  assert.equal(pruneRule(node("score", 0, 0, 1), [1]), "set aside");
  assert.ok(prunerPrompt(node("class evidence"), []).user.includes("Not scored when it was made: earlier instances of its class had been found in production (3)"));
  assert.ok(prunerPrompt(node("score"), []).user.includes("Scores against the oracles when it was made"));
});

await ok("the graph's own check finds nothing broken", () => {
  assert.deepEqual(g.check(), []);
  assert.deepEqual(workerTools(g, ctx).map((t) => t.name), ["graph_link", "graph_update_instance", "graph_new_instance", "graph_propose_subclass"]);
});

await ok("the source wrapper: a read returns a reference first, the node argument is taken off a write and goes with the receipt", async () => {
  const sent = [];
  const session = {
    list: async () => ["describe_entities", "read_records", "create_record", "update_record"].map((name) => ({ name, description: `${name}.`, inputSchema: { type: "object", properties: { entity: { type: "string" } } } })),
    call: async (name, args) => (sent.push({ name, args }), { error: false, text: JSON.stringify(name === "read_records" ? { result: { value: args.filter === "none" ? [] : [{ Job: 5 }] } } : { result: { value: [{ Job: 6 }] } }) }),
  };
  const got = { reads: [], receipts: [] };
  const tools = await oracleTools({ session, oracles, owner, onRead: (r) => (got.reads.push(r), "r1"), onReceipt: (r) => got.receipts.push(r) });
  const tool = (name) => tools.find((t) => t.name === name);
  assert.ok(tool("production_create_record").schema.properties.node && tool("production_update_record").schema.properties.node && !tool("production_read_records").schema.properties.node);
  assert.ok(tool("production_create_record").description.includes('"node"') && tool("production_read_records").description.includes("read_ref"));
  const r = await tool("production_read_records").call({ entity: "dbo_Job", filter: "Job eq 5" });
  assert.equal(Object.keys(JSON.parse(r.text))[0], "read_ref");
  assert.equal(JSON.parse(r.text).read_ref, "r1");
  assert.ok(!("read_ref" in JSON.parse((await tool("production_read_records").call({ entity: "dbo_Job", filter: "none" })).text)), "a read with no row has no reference");
  await tool("production_create_record").call({ entity: "dbo_Job", data: { a: 1 }, node: "i7" });
  assert.deepEqual(sent.at(-1), { name: "create_record", args: { entity: "dbo_Job", data: { a: 1 } } }, "the data source never sees the node argument");
  assert.deepEqual([got.receipts[0].node, got.receipts[0].kind, got.receipts[0].key], ["i7", "created", 6]);
  await tool("production_update_record").call({ entity: "dbo_Job", keys: { Job: 6 }, fields: { a: 2 } });
  assert.equal(got.receipts[1].node, null);
  assert.equal((await tool("people_read_records").call({ entity: "dbo_Job" })).error, true, "another oracle's table is refused");
});

await ok("a call text goes out and comes back the same; the scorer's names", () => {
  const t = callText("production_read_records", { entity: "dbo_Job", filter: "Job eq 1" });
  assert.equal(t, 'production_read_records {"entity": "dbo_Job", "filter": "Job eq 1"}');
  assert.deepEqual(parseCall(t), { tool: "production_read_records", args: { entity: "dbo_Job", filter: "Job eq 1" } });
  assert.equal(canonical('production_read_records {"filter":"Job eq 1","entity":"dbo_Job"}'), canonical(t));
  assert.equal(standsFor("new HILL set", ["Equipment"]).kind, "valid without a row");
  assert.equal(standsFor("saw blade swap", []).kind, "unwanted");
});
console.log(`${n} checks passed`);
