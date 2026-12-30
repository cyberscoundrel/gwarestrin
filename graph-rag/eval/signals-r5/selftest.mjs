#!/usr/bin/env node
// Offline self-test of round five's code (round four's checks, adjusted where round five changed the worker, and
// round five's own at the end): no model, no data source.   node selftest.mjs
import assert from "node:assert/strict";
import { TABLES } from "../../../test-sql/data.mjs";
import { WORKER_SYSTEM, WORKER_TURNS, callerGraphTools, callerSystem, workerPrompt, workerPromptR4, workerTools } from "./agents.mjs";
import { NOISE as NOISE5, closeMatch, compact as compact5, nameMatch, toks as toks5 } from "./match.mjs";
import { NOISE, compact, toks } from "./names.mjs";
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
await ok("the worker's seven calls (round four's four and round five's three); nodes go under roots; the deepest-class rule holds", async () => {
  const tools = workerTools(g, ctx);
  assert.deepEqual(tools.map((t) => t.name), ["graph_link", "graph_update_instance", "graph_new_instance", "graph_relate", "graph_search_instances", "graph_list_instances", "graph_get_instance"]);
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
  assert.ok(workerPromptR4("a note", g, c).includes("is a job for"));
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

// ---------------------------------------------------------------- round five
await ok("round five: the normalising is names.mjs's; the match tiers; the guard's rule", () => {
  for (const x of ["Hyd-Mech saw", "Toro's PO 4471", "the gauge blocks", "CNC 3", "Brightline Staffing", "O'Neil", "bosses"]) (assert.deepEqual(toks5(x), toks(x)), assert.equal(compact5(x), compact(x)));
  assert.deepEqual([...NOISE5], [...NOISE]);
  assert.equal(nameMatch("toro", "Toro").tier, 3);
  assert.equal(nameMatch("the Toro job 4471 is late", "Toro").tier, 2);
  assert.equal(nameMatch("Okuma", "Okuma lathe").tier, 2);
  assert.equal(nameMatch("job 4471", "4471 Toro").tier, 1);
  assert.equal(nameMatch("CNC 3", "CNC 5").tier, 1);
  assert.equal(nameMatch("the job", "the saw"), null);
  assert.equal(closeMatch("CNC 3", "CNC 5"), null);
  assert.ok(closeMatch("Brian", "Brian Diep"));
  assert.ok(closeMatch("job 4471", "4471"));
  assert.ok(closeMatch("the saw", "Hyd-Mech saw"));
  assert.ok(closeMatch("Toro", "toro"));
  assert.equal(closeMatch("the job", "job 55"), null);
});
await ok("round five: the worker's prompt says the instances shown are examples, to search before making a node, and keeps round four's steps; the turn cap is 12", () => {
  assert.equal(WORKER_TURNS, 12);
  assert.ok(/shown as examples/.test(WORKER_SYSTEM) && /The examples are not all of them/.test(WORKER_SYSTEM));
  assert.ok(/Before you make a new node, look for an existing one with graph_search_instances/.test(WORKER_SYSTEM));
  assert.ok(/graph_relate/.test(WORKER_SYSTEM) && /The class tree is not changed while notes are filed/.test(WORKER_SYSTEM));
  assert.ok(!/CANDIDATE INSTANCES/.test(WORKER_SYSTEM));
});
const mk = (guard) => new Graph({ classes, oracles, guard, now: (() => { let t = Date.parse("2026-11-17T00:00:00Z"); return () => new Date((t += 1000)).toISOString(); })() });
const all19 = classes.map((c) => c.name);
await ok("round five: the prompt shows each class's count and at most three examples, chosen by sections about them then the most recent; the pool is round four's", () => {
  const h = mk(false);
  const c0 = h.beginSection(rec("a", "x"), h.candidates(all19));
  const ids = ["Toro", "Cohu", "Aetrium", "BSE", "Exatron"].map((nm) => h.newInstance(c0, ["Customer"], nm).instance);
  const emp = h.newInstance(c0, ["Employee"], "Brian").instance;
  // Cohu gets two more sections, BSE one more (later)
  const c1 = h.beginSection(rec("b", "Cohu"), h.candidates(all19)); h.link(c1, ids[1]);
  const c2 = h.beginSection(rec("c", "Cohu"), h.candidates(all19)); h.link(c2, ids[1]);
  const c3 = h.beginSection(rec("d", "BSE"), h.candidates(all19)); h.link(c3, ids[3]);
  const cands = h.candidates(["agent", "Customer", "Employee"]);
  assert.equal(cands.instances.length, 6);
  const ctx = h.beginSection(rec("e", "a note"), cands);
  const p = workerPrompt("a note", h, cands, ctx);
  assert.ok(!p.includes("CANDIDATE INSTANCES"));
  assert.deepEqual(ctx.shown.examples, [ids[1], ids[3], ids[0], emp]);
  assert.ok(p.includes("instances in the graph under it: 5; for example:"), p);
  assert.ok(p.includes("instances in the graph under it: 6"), "agent counts every pool instance under it");
  assert.ok(!p.includes('"Exatron"') && !p.includes('"Aetrium"'));
  // search: pool only, best first, up to 10
  const s1 = h.searchInstances(ctx, { text: "the Cohu order" });
  assert.equal(s1.instances[0].id, ids[1]);
  assert.equal(h.searchInstances(ctx, { text: "toro" }).instances[0].id, ids[0]);
  assert.equal(h.searchInstances(ctx, { text: "Brian", class: "Customer" }).matches, 0);
  assert.equal(h.searchInstances(ctx, { text: "x", class: "Job" }).ok, false);
  // list: 20 a page
  for (let k = 0; k < 22; k++) h.newInstance(ctx, ["Customer"], `Company ${k}`);
  const l2 = h.listInstances(ctx, { class: "Customer", page: 2 });
  assert.deepEqual([l2.instances_in_all, l2.pages, l2.instances.length], [27, 2, 7]);
  assert.equal(h.listInstances(ctx, { class: "Customer", page: 3 }).ok, false);
  assert.ok(h.searchInstances(ctx, { text: "company" }).instances.length === 10 && h.searchInstances(ctx, { text: "company" }).matches === 22);
  // get: every stated relationship, with the other node's id and name
  assert.ok(h.relate(ctx, { a: ids[0], b: emp, how: "is the account of", dependency: "none" }).ok);
  const gi = h.getInstance(ctx, { id: ids[0] });
  assert.deepEqual([gi.relationships[0].other, gi.sections_about_it, gi.oracles], [{ id: emp, name: "Brian" }, 1, "none"]);
  // an instance outside the pool cannot be fetched or found; one the sideways hop brings in can (Toro, through Brian)
  const h2 = h.beginSection(rec("f", "y"), h.candidates(["Employee"]));
  assert.equal(h.getInstance(h2, { id: ids[2] }).ok, false);
  assert.equal(h.searchInstances(h2, { text: "Aetrium" }).matches, 0);
  assert.equal(h.searchInstances(h2, { text: "Toro" }).matches, 1);
  assert.ok(workerPrompt("y", h, h.candidates(["Employee"]), h2).includes("1 more instance related to those under the candidate classes"));
  assert.equal(h.guardLog.length, 28);
});
await ok("round five: the guard. Off: the node is made and the close match logged. On: held, answered with the matches (which may then be linked), made with confirm_new", () => {
  for (const guard of [false, true]) {
    const h = mk(guard);
    const c0 = h.beginSection(rec("a", "x"), h.candidates(all19));
    const brian = h.newInstance(c0, ["Employee"], "Brian Diep").instance;
    const toro = h.newInstance(c0, ["Customer"], "Toro").instance;
    // a later note whose pool holds only work centers
    const ctx = h.beginSection(rec("b", "Brian on CNC 3"), h.candidates(["Work Center", "Employee"]));
    assert.ok(!ctx.instances.has(toro));
    const r = h.newInstance(ctx, ["Employee"], "Brian");
    const ev = h.guardLog.at(-1);
    assert.deepEqual(ev.close.map((x) => x.id), [brian]);
    if (!guard) {
      assert.ok(r.ok && ev.outcome === "made" && !ev.fired);
      assert.equal(workerTools(h, ctx).find((t) => t.name === "graph_new_instance").schema.properties.confirm_new, undefined);
      continue;
    }
    assert.ok(!r.ok && r.guard && r.matches[0].id === brian && ev.fired && ev.outcome === "held by the guard");
    assert.ok(workerTools(h, ctx).find((t) => t.name === "graph_new_instance").schema.properties.confirm_new);
    // a match outside the pool may be linked once the guard has shown it
    const r2 = h.newInstance(ctx, ["Work Center"], "toro");
    assert.ok(!r2.ok && r2.matches[0].id === toro);
    assert.ok(h.link(ctx, toro).ok);
    const r3 = h.newInstance(ctx, ["Employee"], "Brian", true);
    assert.ok(r3.ok && h.guardLog.at(-1).confirm && !h.guardLog.at(-1).fired);
    assert.equal(h.newInstance(ctx, ["Work Center"], "CNC 3").ok, true);
    assert.deepEqual(h.guardLog.map((e) => e.outcome), ["made", "made", "held by the guard", "held by the guard", "made", "made"]);
    // confirm_new with no earlier hold for that name in the note is ignored: the guard still holds the node
    const c9 = h.beginSection(rec("c", "Brian again"), h.candidates(["Employee"]));
    const r9 = h.newInstance(c9, ["Employee"], "Brian D.", true);
    assert.ok(!r9.ok && r9.guard && h.guardLog.at(-1).confirm_given && !h.guardLog.at(-1).confirm);
  }
});
console.log(`${n} checks passed`);
