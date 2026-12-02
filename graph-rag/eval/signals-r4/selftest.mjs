#!/usr/bin/env node
// Offline self-test of the fourth round's own code: no model, no data source.   node selftest.mjs
import assert from "node:assert/strict";
import { TABLES } from "../../../test-sql/data.mjs";
import { WORKER_SYSTEM, callerGraphTools, callerSystem, workerPrompt, workerTools } from "./agents.mjs";
import { bothSettings, needsScores, pointing } from "./flag.mjs";
import { Graph } from "./graph.mjs";
import { readJson } from "./lib.mjs";
import { NODE_ARGUMENT, READ_REF, oracleTools } from "./source.mjs";

let n = 0;
const ok = async (name, f) => (await f(), n++, console.log(`ok  ${name}`));
const classes = readJson("model/classes.json").classes;
const { oracles, tables: owner } = readJson("model/oracles.json");
const accepted = readJson("keys/accepted-classes.json");
const ROOTS = ["agent", "commitment", "event", "resource", "decision", "action"];
const rec = (note, text) => ({ note, document: { title: "t", recorded_by: "alice", recorded_at: "2026-11-17T08:00:00.000Z", sections: [{ text }] } });
const [o1, o2, o3] = oracles;
const t1 = Object.keys(o1.conventions.read.entities)[0];
const none = { [o1.oracle]: 0, [o2.oracle]: 0, [o3.oracle]: 0 };
const view = (o, t, k) => `${o.oracle}_read_records {"entity": "${t}", "filter": "X eq '${k}'"}`;
let nr = 0;
const post = (g, o, t, k) => { const ref = `r${++nr}`; g.postRead({ ref, oracle: o.oracle, table: t, view: view(o, t, k) }); return ref; };

await ok("the model and the accepted-class key: every table has accepted classes in each tree, and they are classes of that tree", () => {
  assert.equal(oracles.length, 3);
  assert.equal(classes.length, 19);
  for (const [arm, names] of [["hand", classes.map((c) => c.name)], ["roots", ROOTS]]) {
    assert.deepEqual(Object.keys(accepted[arm].tables).sort(), Object.keys(TABLES).sort());
    for (const cs of Object.values(accepted[arm].tables)) assert.ok(cs.length && cs.every((c) => names.includes(c)), `${arm}: ${cs}`);
  }
  assert.ok(!Object.values(accepted.roots.tables).flat().includes("decision"));
});

await ok("the worker's prompt: no way to ask for a class; a member with no class of its own kind goes under the deepest class it is a member of", () => {
  assert.ok(!/\bthings?\b|entity kind/i.test(WORKER_SYSTEM + callerSystem("2026-11-17", oracles) + NODE_ARGUMENT.tool + NODE_ARGUMENT.argument + READ_REF));
  assert.ok(!/data source|oracle|\btable\b/i.test(WORKER_SYSTEM));
  assert.ok(!/graph_request_subclass|subclass is the right answer/i.test(WORKER_SYSTEM));
  assert.ok(/put it under the deepest candidate class it is a member of/.test(WORKER_SYSTEM) && /even when the class is a root/.test(WORKER_SYSTEM) && /you cannot add a class or ask for one/.test(WORKER_SYSTEM));
  assert.ok(!/"node"|read_ref|receipt/i.test(callerSystem("2026-11-17", oracles)));
});

await ok("the evidence rule, both settings: they differ only when the class evidence points to more than one oracle", () => {
  const scores = { production: 0.2, people: 0.05, trade: 0.9 };
  // no evidence: both settings ask the score
  assert.equal(pointing({ production: 0, people: 0, trade: 0 }), 0);
  assert.ok(needsScores({ production: 0, people: 0, trade: 0 }));
  assert.deepEqual(bothSettings({ production: 0, people: 0, trade: 0 }, scores), { r3: { related: ["trade"], by: "score" }, one: { related: ["trade"], by: "score" } });
  // one oracle: both decide by class evidence, with no call
  assert.ok(!needsScores({ production: 3, people: 0, trade: 0 }));
  assert.deepEqual(bothSettings({ production: 3, people: 0, trade: 0 }, null), { r3: { related: ["production"], by: "class evidence" }, one: { related: ["production"], by: "class evidence" } });
  // more than one: r3 takes the majority by code; one asks the score
  assert.ok(needsScores({ production: 4, people: 0, trade: 1 }));
  assert.deepEqual(bothSettings({ production: 4, people: 0, trade: 1 }, scores), { r3: { related: ["production"], by: "class evidence" }, one: { related: ["trade"], by: "score" } });
  // a tie under r3 relates every oracle that ties
  assert.deepEqual(bothSettings({ production: 2, people: 0, trade: 2 }, scores).r3.related, ["production", "trade"]);
  // the score's own rule: 0.5 or more and a lead of 0.2 or more
  assert.deepEqual(bothSettings({ production: 1, people: 0, trade: 1 }, { production: 0.6, people: 0.1, trade: 0.5 }).one.related, []);
});

// a roots-arm graph; the tree does not change
const g = new Graph({ classes: classes.filter((c) => ROOTS.includes(c.name)), oracles, now: (() => { let t = Date.parse("2026-11-17T00:00:00Z"); return () => new Date((t += 1000)).toISOString(); })() });
const ctx = g.beginSection(rec("n1", "Toro job 4471 runs on the Okuma lathe."), g.candidates(ROOTS));
let toro, job, lathe;
await ok("the worker's four calls; nodes go under roots; the deepest-class rule holds", async () => {
  const tools = workerTools(g, ctx);
  assert.deepEqual(tools.map((t) => t.name), ["graph_link", "graph_update_instance", "graph_new_instance", "graph_relate"]);
  toro = g.newInstance(ctx, ["agent"], "Toro").instance;
  job = g.newInstance(ctx, ["commitment"], "job 4471").instance;
  lathe = g.newInstance(ctx, ["resource"], "Okuma lathe").instance;
  assert.equal(g.newInstance(ctx, ["action", "event"], "the meeting").rule, "deepest class");
  assert.equal((await tools[0].call({ node: "nope" })).error, true);
  assert.equal(g.classes.size, 6);
});

await ok("relationships between instances, and the sideways hop along them", () => {
  assert.ok(g.relate(ctx, { a: job, b: toro, how: "is a job for", dependency: "none" }).ok);
  assert.ok(g.relate(ctx, { a: job, b: lathe, how: "runs on", dependency: "a depends on b" }).ok);
  assert.equal(g.relate(ctx, { a: job, b: "i999", how: "is for" }).ok, false);
  const c = g.candidates(["agent"]);
  assert.deepEqual(c.sideways, [job]);
  assert.ok(workerPrompt("a note", g, c).includes("is a job for"));
});

await ok("class evidence as the graph stands; a receipt is a signal only and sets no key", () => {
  g.applyRelationships(job, { evidence: none, scores: { [o1.oracle]: 0.9, [o2.oracle]: 0.1, [o3.oracle]: 0.1 }, related: [o1.oracle], by: "score" });
  const r = g.postReceipt({ oracle: o1.oracle, table: t1, key: 4471, kind: "updated", data: { x: 1 }, by: "caller", interface: "x", node: job });
  assert.deepEqual(r, { attached: job, filed_by: "node", its_row: false });
  assert.deepEqual(g.instance(job).relationships.map((x) => x.state), ["likely"]);
  assert.ok(g.readWorked({ node: job, read: post(g, o1, t1, "4471"), key: "4471" }).ok);
  // a second commitment, with a sales order resolved in another oracle: the class evidence now points to two
  const so = g.newInstance(ctx, ["commitment"], "PO 77").instance;
  assert.deepEqual(g.classEvidence(so), { ...none, [o1.oracle]: 1 });
  g.applyRelationships(so, { evidence: g.classEvidence(so), related: [o3.oracle], by: "score", scores: { [o1.oracle]: 0.1, [o2.oracle]: 0.1, [o3.oracle]: 0.9 } });
  assert.ok(g.readWorked({ node: so, read: post(g, o3, "dbo_Sales_Order", "77"), key: "77" }).ok);
  const next = g.newInstance(ctx, ["commitment"], "job 55").instance;
  assert.deepEqual(g.classEvidence(next), { ...none, [o1.oracle]: 1, [o3.oracle]: 1 });
  assert.equal(pointing(g.classEvidence(next)), 2);
  assert.deepEqual(g.check().filter((v) => !/no section/.test(v)), []);
  assert.deepEqual(callerGraphTools(g).map((t) => t.name), ["graph_read_worked", "graph_not_found"]);
});

await ok("the source wrapper: a read returns a reference first, the node argument goes with the receipt and not to the source", async () => {
  const sent = [];
  const session = {
    list: async () => ["describe_entities", "read_records", "create_record", "update_record"].map((name) => ({ name, description: `${name}.`, inputSchema: { type: "object", properties: { entity: { type: "string" } } } })),
    call: async (name, args) => (sent.push({ name, args }), { error: false, text: JSON.stringify(name === "read_records" ? { result: { value: [{ Job: 5 }] } } : { result: { value: [{ Job: 6 }] } }) }),
  };
  const got = [];
  const tools = await oracleTools({ session, oracles, owner, onRead: () => "r1", onReceipt: (r) => got.push(r) });
  const tool = (name) => tools.find((t) => t.name === name);
  assert.equal(Object.keys(JSON.parse((await tool("production_read_records").call({ entity: "dbo_Job", filter: "Job eq 5" })).text))[0], "read_ref");
  await tool("production_create_record").call({ entity: "dbo_Job", data: { a: 1 }, node: "i7" });
  assert.deepEqual(sent.at(-1), { name: "create_record", args: { entity: "dbo_Job", data: { a: 1 } } });
  assert.deepEqual([got[0].node, got[0].kind, got[0].key], ["i7", "created", 6]);
});
console.log(`${n} checks passed`);
