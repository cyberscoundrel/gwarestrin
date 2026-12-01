#!/usr/bin/env node
// Offline self-test of the third round's own code: no model, no data source.   node selftest.mjs
import assert from "node:assert/strict";
import { TABLES } from "../../../test-sql/data.mjs";
import { ADMITTER_SYSTEM, PRUNER_SYSTEM, WORKER_SYSTEM, admitterPrompt, callerGraphTools, callerSystem, pruneRule, prunerPrompt, workerPrompt, workerTools } from "./agents.mjs";
import { byEvidence, relate } from "./d-jev.mjs";
import { Graph } from "./graph.mjs";
import { readJson } from "./lib.mjs";
import { rowId } from "./names.mjs";
import { NODE_ARGUMENT, READ_REF, oracleTools } from "./source.mjs";
import { depths, matchTree, printTree } from "./tree.mjs";

let n = 0;
const ok = async (name, f) => (await f(), n++, console.log(`ok  ${name}`));
const classes = readJson("model/classes.json").classes;
const { oracles, tables: owner } = readJson("model/oracles.json");
const ROOTS = ["agent", "commitment", "event", "resource", "decision", "action"];
const rec = (note, text) => ({ note, document: { title: "t", recorded_by: "alice", recorded_at: "2026-11-17T08:00:00.000Z", sections: [{ text }] } });
const [o1, o2, o3] = oracles;
const t1 = Object.keys(o1.conventions.read.entities)[0];
const none = { [o1.oracle]: 0, [o2.oracle]: 0, [o3.oracle]: 0 };
const view = (o, t, k) => `${o.oracle}_read_records {"entity": "${t}", "filter": "X eq '${k}'"}`;
let nr = 0;
const post = (g, o, t, k) => { const ref = `r${++nr}`; g.postRead({ ref, oracle: o.oracle, table: t, view: view(o, t, k) }); return ref; };

await ok("the model: three oracles, twelve tables; the roots arm's six classes are in the hand tree", () => {
  assert.equal(oracles.length, 3);
  assert.deepEqual(Object.keys(owner).sort(), Object.keys(TABLES).map((t) => `dbo_${t}`).sort());
  assert.equal(classes.length, 19);
  assert.deepEqual(classes.filter((c) => ROOTS.includes(c.name)).map((c) => [c.name, c.parents.join()]), [["agent", ""], ["commitment", ""], ["event", ""], ["resource", ""], ["decision", "event"], ["action", "event"]]);
});

await ok("the prompts keep to the user's words; the worker's says nothing of data sources; the caller's is round two's", () => {
  const all = WORKER_SYSTEM + ADMITTER_SYSTEM + callerSystem("2026-11-17", oracles) + PRUNER_SYSTEM + NODE_ARGUMENT.tool + NODE_ARGUMENT.argument + READ_REF;
  assert.ok(!/\bthings?\b|entity kind/i.test(all));
  assert.ok(!/data source|oracle|\btable\b/i.test(WORKER_SYSTEM + ADMITTER_SYSTEM));
  assert.ok(!/Normally do not|tree is fixed/i.test(WORKER_SYSTEM));
  assert.ok(/A part of something is not a subclass of it/.test(WORKER_SYSTEM));
  assert.ok(!/"node"|read_ref|receipt/i.test(callerSystem("2026-11-17", oracles)));
});

// a roots-arm graph
const g = new Graph({ classes: classes.filter((c) => ROOTS.includes(c.name)), oracles, now: (() => { let t = Date.parse("2026-11-17T00:00:00Z"); return () => new Date((t += 1000)).toISOString(); })() });
const ctx = g.beginSection(rec("n1", "Toro job 4471 runs on the Okuma lathe."), g.candidates(["agent", "commitment", "resource"]));
let toro, job, lathe;
await ok("a subclass request: code checks it, the deciding agent's answer is applied, the node goes under the new class", () => {
  assert.equal(g.checkSubclassRequest(ctx, { name: "Customer", parents: ["nothing"], description: "x", node: "Toro" }).ok, false, "a parent that is no class");
  assert.equal(g.checkSubclassRequest(ctx, { name: "agent", parents: ["agent"], description: "x", node: "Toro" }).ok, false, "a name that is already a class");
  assert.equal(g.checkSubclassRequest(ctx, { name: "Customer", parents: ["agent"], description: "", node: "Toro" }).ok, false, "no description");
  assert.equal(g.checkSubclassRequest(ctx, { name: "Doing", parents: ["event", "action"], description: "x", node: "y" }).ok, false, "a parent and its ancestor");
  assert.equal(g.counts.subclass_refused_by_code, 4);
  const c = g.checkSubclassRequest(ctx, { name: "Customer", parents: ["agent"], description: "A company that orders parts.", node: "Toro" });
  assert.ok(c.ok);
  const r = g.settleSubclassRequest(ctx, c.request, { decision: "admit", move: [], why: "a real kind" });
  assert.equal(r.decision, "admitted");
  toro = r.instance;
  assert.deepEqual(g.instance(toro).classes, ["Customer"]);
  assert.ok(g.classes.has("Customer") && ctx.classes.has("Customer"));
  assert.deepEqual(g.classes.get("Customer").parents, ["agent"]);
  // a refusal adds nothing; "use existing" places the node under the named class
  const c2 = g.checkSubclassRequest(ctx, { name: "Spindle", parents: ["resource"], description: "The spindle of a machine.", node: "the spindle" });
  assert.equal(g.settleSubclassRequest(ctx, c2.request, { decision: "refuse", why: "a part, not a kind" }).decision, "refused");
  assert.ok(!g.classes.has("Spindle") && !g.live().some((i) => i.names[0] === "the spindle"));
  const c3 = g.checkSubclassRequest(ctx, { name: "Client", parents: ["agent"], description: "A company that buys.", node: "Acme" });
  const r3 = g.settleSubclassRequest(ctx, c3.request, { decision: "use_existing", existing: "customer", why: "the same kind" });
  assert.deepEqual(g.instance(r3.instance).classes, ["Customer"]);
  assert.deepEqual([g.counts.subclass_admitted, g.counts.subclass_refused, g.counts.subclass_use_existing], [1, 1, 1]);
});

await ok("instances of the parent that the agent names are moved down; the deepest-class rule holds on a grown tree", () => {
  lathe = g.newInstance(ctx, ["resource"], "Okuma lathe").instance;
  const mill = g.newInstance(ctx, ["resource"], "Haas mill").instance;
  const bar = g.newInstance(ctx, ["resource"], "4140 bar").instance;
  const c = g.checkSubclassRequest(ctx, { name: "Machine", parents: ["resource"], description: "A machine jobs run on.", node: lathe });
  const r = g.settleSubclassRequest(ctx, c.request, { decision: "admit", move: [mill, lathe, "i999"], why: "machines" });
  assert.deepEqual(r.moved_down, [mill]);
  assert.deepEqual(g.instance(lathe).classes, ["Machine"]);
  assert.deepEqual(g.instance(mill).classes, ["Machine"]);
  assert.deepEqual(g.instance(bar).classes, ["resource"]);
  assert.equal(g.counts.instances_moved_down, 1);
  assert.equal(g.newInstance(ctx, ["Machine", "resource"], "Mazak").rule, "deepest class");
  job = g.newInstance(ctx, ["commitment"], "job 4471").instance;
  // several parents
  const c2 = g.checkSubclassRequest(ctx, { name: "Service Contract", parents: ["commitment", "event"], description: "x", node: "the compressor contract" });
  assert.equal(g.settleSubclassRequest(ctx, c2.request, { decision: "admit", why: "y" }).decision, "admitted");
  assert.deepEqual(g.classes.get("Service Contract").parents, ["commitment", "event"]);
});

await ok("relationships between instances: both ends must be nodes; a dependency has a direction", () => {
  assert.equal(g.relate(ctx, { a: job, b: "i999", how: "is for" }).ok, false);
  assert.equal(g.relate(ctx, { a: job, b: job, how: "is for" }).ok, false);
  assert.equal(g.relate(ctx, { a: job, b: toro, how: "", dependency: "none" }).ok, false);
  assert.equal(g.relate(ctx, { a: job, b: toro, how: "is a job for", dependency: "sideways" }).ok, false);
  assert.ok(g.relate(ctx, { a: job, b: toro, how: "is a job for", dependency: "none" }).ok);
  assert.equal(g.relate(ctx, { a: toro, b: job, how: "ordered" }).ok, false, "the same two in the same note");
  assert.ok(g.relate(ctx, { a: job, b: lathe, how: "runs on", dependency: "a depends on b" }).ok);
  assert.deepEqual(g.relations[1].depends, { dependent: job, on: lathe });
  assert.deepEqual([g.counts.relations_stated, g.counts.relations_refused], [2, 5]);
});

await ok("candidates: the sideways hop follows relationships between instances, not shared sections", () => {
  // only "agent" reached: Toro and Acme are under it; job 4471 comes in sideways through its relationship to Toro;
  // the lathe shares a section with Toro and is related only to the job, so it does not come in
  const c = g.candidates(["agent"]);
  assert.ok(c.direct.includes(toro));
  assert.deepEqual(c.sideways, [job]);
  assert.ok(!c.instances.some((i) => i.id === lathe));
  const p = workerPrompt("a note", g, c);
  assert.ok(p.includes("related:") && p.includes("is a job for"));
});

await ok("a receipt is a signal on the node and gives no key, no identity and no relationship", () => {
  g.applyRelationships(job, { evidence: none, scores: { [o1.oracle]: 0.9, [o2.oracle]: 0.1, [o3.oracle]: 0.1 }, related: [o1.oracle], by: "score" });
  const r = g.postReceipt({ oracle: o1.oracle, table: t1, key: 4471, kind: "updated", data: { x: 1 }, by: "caller", interface: "x", node: job });
  assert.deepEqual(r, { attached: job, filed_by: "node", its_row: false });
  assert.deepEqual(g.instance(job).relationships.map((x) => x.state), ["likely"]);
  const r2 = g.postReceipt({ oracle: o3.oracle, table: "dbo_Sales_Order", key: 9, kind: "created", data: {}, by: "caller", interface: "x", node: job });
  assert.equal(r2.filed_by, "node");
  assert.equal(g.instance(job).relationships.length, 1, "no relationship to the oracle of the row written");
  assert.equal(g.postReceipt({ oracle: o1.oracle, table: t1, key: "55", kind: "updated", data: {}, by: "caller", interface: "x" }).attached, null);
  // a key comes only from a read handed back; the held receipt for that key is then filed
  assert.ok(g.readWorked({ node: job, read: post(g, o1, t1, "4471"), key: "4471" }).ok);
  assert.equal(g.instance(job).relationships[0].resolved_by, "read signal");
  const other = g.newInstance(ctx, ["commitment"], "job 55").instance;
  g.applyRelationships(other, { evidence: g.classEvidence(other), related: byEvidence(g.classEvidence(other)), by: "class evidence" });
  assert.ok(g.readWorked({ node: other, read: post(g, o1, t1, "55"), key: "55" }).ok);
  assert.equal(g.instance(other).signals.writes[0].filed_by, "key, later");
  assert.deepEqual(relate({ production: 0.9, people: 0.1, trade: 0.8 }, "top", { min: 0.5, margin: 0.2 }), []);
});

await ok("a merge carries the merged node's relationships to other instances with it", () => {
  const ctx2 = g.beginSection(rec("n2", "The Toro shaft job is late."), g.candidates(["commitment", "agent"]));
  const dup = g.newInstance(ctx2, ["commitment"], "the Toro shaft job").instance;
  g.applyRelationships(dup, { evidence: g.classEvidence(dup), related: [o1.oracle], by: "class evidence" });
  const acme = g.live().find((i) => i.names[0] === "Acme").id;
  assert.ok(g.relate(ctx2, { a: dup, b: acme, how: "waits on", dependency: "a depends on b" }).ok);
  assert.equal(g.readWorked({ node: dup, read: post(g, o1, t1, "4471"), key: "4471" }).node, job);
  const moved = g.relations.find((r) => r.how === "waits on");
  assert.deepEqual([moved.a, moved.depends.dependent], [job, job]);
  assert.deepEqual(g.check(), []);
});

await ok("the pruning rule: with and without the not-found exemption; a related node is not alone", () => {
  const node = (made_by, reads = 0, writes = 0, nf = 0) => ({ id: "i1", names: ["x"], classes: ["Job"], evidence: null, scores: null, relationships: made_by ? [{ oracle: "production", state: "likely", made_by }] : [], signals: { reads: Array(reads).fill({ view: "v", last_worked: "2026-11-17", times: 1 }), writes: Array(writes).fill({ kind: "created", table: "t", key: "1", data: {} }), not_found: Array(nf).fill({ oracle: "production" }) } });
  assert.deepEqual(pruneRule(node("score"), [1], []), { with_exemption: "prune", without_exemption: "prune", as_round_two: "prune" });
  assert.deepEqual(pruneRule(node("score"), [1], [{ a: "i1", b: "i2" }]), { with_exemption: "keep", without_exemption: "keep", as_round_two: "prune" });
  assert.deepEqual(pruneRule(node("score", 0, 0, 1), [1], []), { with_exemption: "set aside", without_exemption: "prune", as_round_two: "set aside" });
  assert.equal(pruneRule(node("score", 0, 1), [1], []).without_exemption, "keep");
  assert.equal(pruneRule(node("signal"), [1], []).without_exemption, "keep");
  assert.equal(pruneRule(node("score"), [1, 2], []).without_exemption, "keep");
  const rel = { a: "i1", b: "i2", how: "runs on", depends: { dependent: "i1", on: "i2" } };
  assert.ok(prunerPrompt(node("score"), [], [rel], (id) => ({ i1: "x", i2: "the lathe" })[id]).user.includes('Relationships to other nodes: runs on i2 "the lathe" ("x" depends on "the lathe")'));
});

await ok("the admitting agent is shown the request, the note, the parent, its subclasses and instances, and the classes reached", () => {
  const c = g.checkSubclassRequest(ctx, { name: "Lathe", parents: ["Machine"], description: "A turning machine.", node: lathe });
  const p = admitterPrompt({ request: c.request, note: "THE NOTE TEXT", graph: g, reached: ["resource", "agent"] });
  for (const s of ["New subclass: Lathe", "THE NOTE TEXT", "THE PARENT Machine", '"Haas mill"', "THE CLASSES A FIRST PASS FOUND RELEVANT", "- agent:"]) assert.ok(p.user.includes(s), s);
  assert.equal(p.check({ decision: "admit" }).length, 0);
  assert.equal(p.check({ decision: "use_existing" }).length, 1);
  assert.equal(p.check({ decision: "maybe" }).length, 1);
  g.settleSubclassRequest(ctx, c.request, { decision: "refuse", why: "one member" });
});

await ok("the worker's tools; a subclass request reaches the deciding agent only when code lets it through", async () => {
  const asked = [];
  const tools = workerTools(g, ctx, async (request) => (asked.push(request.name), { decision: "refuse", why: "no" }));
  assert.deepEqual(tools.map((t) => t.name), ["graph_link", "graph_update_instance", "graph_new_instance", "graph_relate", "graph_request_subclass"]);
  const req = tools.at(-1);
  assert.equal((await req.call({ name: "Machine", parents: ["resource"], description: "x", node: "y" })).error, true);
  assert.equal((await req.call({ name: "Gage", parents: ["resource"], description: "A gage.", node: "the pin gage" })).error, false);
  assert.deepEqual(asked, ["Gage"]);
  assert.deepEqual(callerGraphTools(g).map((t) => t.name), ["graph_read_worked", "graph_not_found"]);
});

await ok("the tree scorer: a grown class is matched by name, else by the rows its instances stand for", () => {
  const rowKeys = new Set([rowId(t1, "4471"), rowId(t1, "55")]);
  const m = matchTree({ classes: [...g.classes.values()], instances: g.instances, rowKeys });
  assert.deepEqual(m.get("agent"), { hand: "agent", by: "the same class" });
  assert.deepEqual(m.get("Customer"), { hand: "Customer", by: "the same class" });
  assert.equal(m.get("Machine").hand, "Work Center");
  assert.equal(m.get("Machine").by, "name");
  assert.equal(m.get("Service Contract"), null);
  assert.equal(depths([...g.classes.values()]).get("Machine"), 2);
  const lines = printTree({ classes: [...g.classes.values()], start: g.startClasses, instances: g.instances, match: m });
  assert.ok(lines.some((l) => /^ {4}- Machine: 2 \(admitted at n1; counterpart of Work Center, by name\)/.test(l)), lines.join("\n"));
  assert.ok(lines.some((l) => l.includes("Service Contract") && l.includes("also under")));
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
