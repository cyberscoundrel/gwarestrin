// A check of the graph's rules and of the descent variants with no model and no source: made-up scores and records.
//   node graph-rag/eval/oracle/selftest.mjs
import assert from "node:assert/strict";
import { Graph } from "./graph.mjs";
import { descend, treeOf, classText } from "./descent.mjs";
import { renderReply } from "./agents.mjs";
import { readJson } from "./lib.mjs";

const classes = readJson("model/classes.json").classes;
const g = new Graph({ classes, oracle: readJson("model/oracle.json"), outline: readJson("model/outline.json"), context: "conventions" });
const rec = (note, text) => ({ note, document: { title: note, recorded_by: "alice", recorded_at: "2026-11-03T08:00:00.000Z", sections: [{ text }] } });

// record 1: two pending instances, one staged under a class with no oracle, one refused
let c = g.beginSection(rec("n1", "Acme wants job 1234567 early."), g.candidates(["agent", "Organization", "Customer", "commitment", "Job"]));
assert.equal(g.stageInstance(c, "Customer", "Acme").state, "pending");
assert.equal(g.stageInstance(c, "Job", "1234567").state, "pending");
assert.equal(g.stageInstance(c, "Organization", "Acme Holdings").admitted, false);
assert.equal(g.stageInstance(c, "Vendor", "Acme").ok, false, "a class that descent did not reach is refused");
assert.equal(g.stageInstance(c, "Customer", "acme").ok, false, "the same name under the same class is refused");
assert.equal(g.belongsInSource(c, "Job", "wants it early").ok, true);
assert.equal(g.belongsInSource(c, "Organization", "x").ok, false);
assert.equal(g.proposeSubclass(c, "Customer", "Prospect", "A company that has not ordered yet").admitted, false);
let reply = g.reply(c);
assert.equal(reply.pending.length, 2);
assert.match(reply.pending[1].views.read[0], /Job eq \{key\}/);
assert.match(renderReply(reply), /write view: mssql_update_record \{"entity": "dbo_Job", "keys": \{"Job": \{key\}\}, "fields": \{\}\}/);
assert.equal(g.supplyKey("i1", " ACME ").state, "linked");
assert.equal(g.instance("i1").represented_in.views.read[0], 'mssql_read_records {"entity": "dbo_Customer", "filter": "Customer eq \'ACME\'"}');
assert.equal(g.supplyKey("i1", "ACME").ok, false, "a linked instance takes no second key");
assert.equal(g.notInSource("i2").state, "not in the source");
g.check();

// record 2: the same customer under another spelling is merged on identity; candidates come one hop sideways
const cands = g.candidates(["agent", "Organization", "Customer"]);
assert.deepEqual(cands.direct, ["i1"]);
assert.deepEqual(cands.sideways, ["i2"], "the job shares a section with the customer");
c = g.beginSection(rec("n2", "Acme Tool called."), cands);
assert.equal(g.link(c, "i1").ok, true);
assert.equal(g.stageInstance(c, "Customer", "Acme Tool").instance, "i3");
const merged = g.supplyKey("i3", "acme");
assert.equal(merged.instance, "i1");
assert.deepEqual(g.sections[1].about, [{ instance: "i1" }]);
assert.deepEqual(g.instance("i1").names, ["Acme", "Acme Tool"]);
assert.equal(g.link(c, "i99").ok, false);
assert.equal(g.link(c, "Customer").linked, "class Customer");
g.check();
assert.equal(g.live().length, 2);
assert.equal(g.staged.instances.length, 1);

// descent: the four variants over made-up scores
const tree = treeOf(classes);
const scores = { agent: 0.9, Organization: 0.1, Customer: 0.8, Vendor: 0.0, Employee: 0.0, commitment: 0.1, Job: 0.9, "Job Operation": 0.0, "Sales Order": 0, "Purchase Order": 0, event: 0, decision: 0, action: 0, "Maintenance Issue": 0, "Time Punch": 0, resource: 0, Equipment: 0, Material: 0, "Work Center": 0 };
const run = (variant) => descend({ tree, variant, threshold: 0.5, score: (n) => scores[n] });
assert.deepEqual((await run("prune")).reached, ["agent"], "prune stops at Organization and never scores Job");
assert.equal((await run("prune")).calls, 6);
assert.deepEqual((await run("lookahead-child")).reached, ["agent", "commitment", "Organization", "Customer", "Job"]);
assert.deepEqual((await run("all")).reached, ["agent", "Customer", "Job"]);
assert.equal((await run("all")).calls, 19);
assert.match(classText(tree, "agent", "subs"), /Its subclasses: Organization \(/);
console.log("selftest: ok");
