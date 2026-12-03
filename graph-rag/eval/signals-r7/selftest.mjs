#!/usr/bin/env node
// Offline self-test of round six's code (round four's and round five's checks, adjusted where round six changed them,
// and round six's own at the end): no model, no data source.   node selftest.mjs
import assert from "node:assert/strict";
import { TABLES } from "../../../test-sql/data.mjs";
import { RANK_QUESTION, WORKER_SYSTEM, WORKER_SYSTEM_FULL, WORKER_TURNS, callerGraphTools, callerSystem, workerPrompt, workerPromptR4, workerTools, workerToolsFull } from "./agents.mjs";
import { WORKER_SYSTEM as WORKER_SYSTEM_R4 } from "../signals-r4/agents.mjs";
import { execFileSync, spawnSync } from "node:child_process";
import { LEAF, seedList } from "./seed.mjs";
import { TABLES as ALL, EXTRA } from "./rows.mjs";
import { duplicates, seedLinks } from "./seedscore.mjs";
import { standsFor } from "./names.mjs";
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
  // round seven: the key check now refuses this hand-back (the class's one tied instance is in another table) ...
  const refusedNow = g.readWorked({ node: so, read: post(g, o3, "dbo_Sales_Order", "77"), key: "77" });
  assert.ok(!refusedNow.ok && /not tied/.test(refusedNow.error));
  g.keyRefusals.length = 0;
  // ... so the tie this round-four check needs is made as a hand-back would have made it before round seven
  Object.assign(g.instance(so).relationships[0], { state: "resolved", table: "dbo_Sales_Order", key: "77", resolved_by: "read signal" });
  g.instance(so).signals.reads.push({ oracle: o3.oracle, table: "dbo_Sales_Order", key: "77", view: "v", times: 1 });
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
  assert.ok(/shown as an example/.test(WORKER_SYSTEM) && /The examples are not all of them/.test(WORKER_SYSTEM));
  assert.ok(/Before you make a new node, look for an existing one with graph_search_instances/.test(WORKER_SYSTEM));
  assert.ok(/graph_relate/.test(WORKER_SYSTEM) && /The class tree is not changed while notes are filed/.test(WORKER_SYSTEM));
  assert.ok(!/CANDIDATE INSTANCES/.test(WORKER_SYSTEM));
});
const mk = (guard) => new Graph({ classes, oracles, guard, now: (() => { let t = Date.parse("2026-11-17T00:00:00Z"); return () => new Date((t += 1000)).toISOString(); })() });
const all19 = classes.map((c) => c.name);
// ---------------------------------------------------------------- round six
await ok("round six: the prompt keeps round five's steps, says one example per class and ten at most, and has the one added sentence; no confirm_new; the full arm is round four's worker", () => {
  assert.ok(/for some classes one of them is shown as an example \(ten at most in all\)/.test(WORKER_SYSTEM));
  assert.ok(WORKER_SYSTEM.includes("When you have looked and the member is not there, make the node with graph_new_instance; do not link the section to a class instead."));
  const g = new Graph({ classes, oracles });
  const c = g.beginSection(rec("x", "x"), g.candidates(classes.map((k) => k.name)));
  assert.equal(workerTools(g, c).find((t) => t.name === "graph_new_instance").schema.properties.confirm_new, undefined);
  assert.equal(WORKER_SYSTEM_FULL, WORKER_SYSTEM_R4);
  assert.deepEqual(workerToolsFull(g, c).map((t) => t.name), ["graph_link", "graph_update_instance", "graph_new_instance", "graph_relate"]);
  assert.ok(/CANDIDATE INSTANCES/.test(workerToolsFull(g, c)[0].schema.properties.node.description));
  assert.ok(/Is the note about this one instance/.test(RANK_QUESTION));
});
await ok("round six: the extra rows. The 85 standard rows are unchanged and first; the check against the notes and the key passes; the SQL loads round six's own copies only", () => {
  for (const [t, v] of Object.entries(TABLES)) assert.deepEqual(ALL[t].rows.slice(0, v.rows.length), v.rows);
  assert.equal(Object.values(ALL).reduce((a, v) => a + v.rows.length, 0), 410);
  assert.equal(spawnSync("node", ["extra/check-rows.mjs"]).status, 0);
  const sql = execFileSync("node", ["extra/load-sql.mjs", "GwSynthB"]).toString();
  assert.equal((sql.match(/^INSERT INTO/gm) ?? []).length, Object.values(EXTRA).reduce((a, v) => a + v.length, 0));
  assert.ok(sql.includes("USE [GwSynthB]") && !/GwSynthMfg/.test(sql));
  assert.notEqual(spawnSync("node", ["extra/load-sql.mjs", "GwSynthMfg"]).status, 0);
});
const seeded = () => { const h = new Graph({ classes, oracles }); h.seedRows(seedList(owner)); return h; };
await ok("round six: seeding. One node per row, of its table's class, resolved to its row, made_by seed; the graph's rules hold", () => {
  const h = seeded();
  assert.equal(h.live().length, 410);
  const toro = h.live().find((i) => i.names.includes("TORO"));
  assert.deepEqual([toro.classes, toro.names, toro.relationships[0].state, toro.relationships[0].table, toro.relationships[0].key, toro.made_by], [["Customer"], ["TORO", "Toro"], "resolved", "dbo_Customer", "TORO", "seed"]);
  for (const [t, cls] of Object.entries(LEAF)) assert.equal(h.live().filter((i) => i.classes[0] === cls).length, ALL[t].rows.length);
  assert.deepEqual(h.check(), []);
  // a worker's node handed the key of a seeded row is merged into the seeded node
  const ctx = h.beginSection(rec("n", "Toro called"), h.candidates(["Customer"]));
  const mine = h.newInstance(ctx, ["Customer"], "the Toro guy").instance;
  h.applyRelationships(mine, { evidence: h.classEvidence(mine), related: ["trade"], by: "class evidence" });
  h.postRead({ ref: "r1", oracle: "trade", table: "dbo_Customer", view: "x" });
  assert.equal(h.readWorked({ node: mine, read: "r1", key: "TORO" }).node, toro.id);
  assert.deepEqual(h.check(), []);
});
await ok("round six: examples. One per candidate class, ten at most, the classes in descent-score order; the counts stay", () => {
  const h = seeded();
  const cands = h.candidates(classes.map((k) => k.name));
  const ctx = h.beginSection(rec("e", "x"), cands);
  ctx.classOrder = ["Vendor", "Employee", "Job", "Material", "Customer", "Work Center", "Sales Order", "Purchase Order", "Equipment", "Job Operation", "Time Punch", "Maintenance Issue", ...cands.classes.filter((c) => !LEAF[c.replace(/ /g, "_")])];
  const p = workerPrompt("x", h, cands, ctx);
  assert.equal(ctx.shown.examples.length, 10);
  assert.deepEqual(ctx.shown.examples.map((id) => h.instance(id).classes[0]), ctx.classOrder.slice(0, 10));
  assert.ok(p.includes(`instances in the graph under it: ${ALL.Vendor.rows.length}; for example:`));
  assert.ok(p.includes(`instances in the graph under it: ${ALL.Maintenance.rows.length}`) && !/Maintenance Issue[^\n]*\n[^\n]*for example/.test(p));
});
await ok("round six: search. Both orders logged, the configured one returned; a failed ranking falls back to the code order", async () => {
  const fake = async (ctx, text, entries) => entries.map((e) => ({ p: e.names.includes("Toro") ? 0.9 : 0.1, calls: 1, cost: 0.001 }));
  for (const rank of ["plain", "jev"]) {
    const h = new Graph({ classes, oracles, rank, ranker: fake });
    h.seedRows(seedList(owner));
    const ctx = h.beginSection(rec("s", "x"), h.candidates(["Customer"]));
    const r = await h.searchInstances(ctx, { text: "Toro Instruments" });
    const log = ctx.searches[0];
    assert.ok(log.plain.length >= 2 && log.jev.length === log.plain.length && log.jev_calls === log.plain.length);
    const toro = h.live().find((i) => i.names.includes("TORO")).id;
    assert.equal(log.jev[0].id, toro);
    if (rank === "jev") assert.equal(r.instances[0].id, toro);
    else assert.deepEqual(r.instances.map((x) => x.id), log.plain.slice(0, 10));
    assert.ok(r.instances.length <= 10);
  }
  const h = new Graph({ classes, oracles, rank: "jev", ranker: async () => { throw new Error("no answer"); } });
  h.seedRows(seedList(owner));
  const ctx = h.beginSection(rec("s", "x"), h.candidates(["Customer"]));
  const r = await h.searchInstances(ctx, { text: "Instruments" });
  assert.ok(ctx.searches[0].jev_failed && r.instances[0].id === ctx.searches[0].plain[0]);
});
await ok("round six: the scorer's two seed rules on a made-up graph (duplicates; links to seeded nodes the key does not expect)", () => {
  const inst = [
    { id: "i1", names: ["TORO"], made_by: "seed" }, { id: "i2", names: ["BSE"], made_by: "seed" },
    { id: "i3", names: ["the Toro guy"], made_by: "worker", merged_into: "i1" },
    { id: "i4", names: ["Toro"], made_by: "worker" }, { id: "i5", names: ["Kayla"], made_by: "worker" }, { id: "i6", names: ["Kayla"], made_by: "worker" },
  ];
  const row = { i1: "customer:toro", i2: "customer:bse", i4: "customer:toro", i5: null, i6: null };
  const finalOf = (id) => { let x = inst.find((i) => i.id === id); while (x?.merged_into) x = inst.find((i) => i.id === x.merged_into); return x; };
  const d = duplicates({ instances: inst, rowOf: (id) => row[id] ?? null, finalOf });
  assert.deepEqual(d.map((x) => [x.id, x.older, x.older_seeded, x.merged]), [["i3", "i1", true, true], ["i4", "i1", true, false]]);
  const sl = seedLinks({ sections: [{ note: "n", nodes: [inst[0], inst[1]] }], expected: () => ["customer:toro"], rowsOfNode: (n) => [row[n.id]], tableOf: (r) => r.split(":")[0] });
  assert.deepEqual([sl.all.length, sl.in_an_expected_table.length], [1, 1]);
  // names.mjs now reads the enlarged source: a standard name still names its one row
  assert.deepEqual(standsFor("Exatron", ["Customer"]), { kind: "row", row: "customer:exatron", by: "code" });
});
// ---------------------------------------------------------------- round seven
import { renderReply } from "./agents.mjs";
await ok("round seven: the caller prompt says the reply lists the relationships; graph_settle and its sentence only with the same-name switch on", () => {
  assert.ok(callerSystem("2026-11-17", oracles).includes("Under each node it also lists the relationships to other nodes that were stated for this note."));
  assert.ok(!/graph_settle/.test(callerSystem("2026-11-17", oracles)) && /two calls. You may use them; neither/.test(callerSystem("2026-11-17", oracles)));
  assert.ok(/graph_settle/.test(callerSystem("2026-11-17", oracles, true)) && /three calls. You may use them; none/.test(callerSystem("2026-11-17", oracles, true)));
  assert.deepEqual(callerGraphTools(new Graph({ classes, oracles })).map((t) => t.name), ["graph_read_worked", "graph_not_found"]);
  assert.deepEqual(callerGraphTools(new Graph({ classes, oracles, sameName: true })).map((t) => t.name), ["graph_read_worked", "graph_not_found", "graph_settle"]);
});
await ok("round seven: re-flagging takes the matched nodes with no oracle relationship only; the reply lists the relationships stated in the note", () => {
  const h = new Graph({ classes, oracles });
  const c0 = h.beginSection(rec("a", "x"), h.candidates(classes.map((k) => k.name)));
  const toro = h.newInstance(c0, ["Customer"], "Toro").instance;
  const job = h.newInstance(c0, ["Job"], "job 4471").instance;
  h.applyRelationships(job, { evidence: h.classEvidence(job), related: ["production"], by: "score", scores: { production: 0.9, people: 0, trade: 0 } });
  const c1 = h.beginSection(rec("b", "Toro job 4471"), h.candidates(classes.map((k) => k.name)));
  h.link(c1, toro); h.link(c1, job);
  assert.deepEqual(h.toReflag(c1).map((i) => i.id), [toro]);
  h.relate(c1, { a: job, b: toro, how: "is a job for", dependency: "none" });
  const rp = h.reply(c1);
  assert.deepEqual(rp.nodes.find((x) => x.id === toro).stated, [{ reads: "job 4471 is a job for Toro", other: { id: job, name: "job 4471" }, dependency: null }]);
  assert.ok(renderReply(rp).includes("stated in this note: job 4471 is a job for Toro (the other node: " + job + ")"));
});
await ok("round seven: the key check. Refused when the class's tied instances are all in other tables; accepted when the class has none tied, or one is in that table", () => {
  const h = new Graph({ classes, oracles });
  const c0 = h.beginSection(rec("a", "x"), h.candidates(classes.map((k) => k.name)));
  const e1 = h.newInstance(c0, ["Employee"], "Lucas").instance;
  const e2 = h.newInstance(c0, ["Employee"], "Exatron").instance;
  for (const id of [e1, e2]) h.applyRelationships(id, { evidence: h.classEvidence(id), related: ["people"], by: "class evidence" });
  h.postRead({ ref: "p1", oracle: "people", table: "dbo_Employee", view: "x" });
  assert.ok(h.readWorked({ node: e1, read: "p1", key: "LUCASP" }).ok, "no instance of the class tied yet: accepted");
  h.postRead({ ref: "t1", oracle: "trade", table: "dbo_Customer", view: "y" });
  const r = h.readWorked({ node: e2, read: "t1", key: "EXATRON" });
  assert.ok(!r.ok && /all in dbo_Employee, not in dbo_Customer/.test(r.error) && h.keyRefusals.length === 1);
  h.postRead({ ref: "p2", oracle: "people", table: "dbo_Employee", view: "z" });
  assert.ok(h.readWorked({ node: e2, read: "p2", key: "ALEXR" }).ok);
  // seeded: every class is tied, so a read in another table is refused
  const g2 = seeded();
  const cx = g2.beginSection(rec("c", "x"), g2.candidates(["Employee"]));
  const d = g2.newInstance(cx, ["Employee"], "Diep");
  g2.applyRelationships(d.instance, { evidence: g2.classEvidence(d.instance), related: ["people"], by: "class evidence" });
  g2.postRead({ ref: "w1", oracle: "production", table: "dbo_Work_Center", view: "q" });
  assert.equal(g2.readWorked({ node: d.instance, read: "w1", key: "CNC 3" }).ok, false);
});
await ok("round seven: same name. On: a link to one of two same-named nodes of a class is marked, the reply says so, graph_settle moves the link and records a signal. Off: nothing", () => {
  for (const on of [false, true]) {
    const h = new Graph({ classes, oracles, sameName: on });
    h.seedRows(seedList(owner));
    const ngdt = h.live().find((i) => i.names.includes("NGDT")).id;
    const ngud = h.live().find((i) => i.names.includes("NGUD")).id;
    const ctx = h.beginSection(rec("d", "Diep runs CNC 5"), h.candidates(["Employee"]));
    const r = h.link(ctx, ngdt);
    const rp = h.reply(ctx);
    if (!on) { assert.ok(r.ok && !r.note && !h.ambiguities.length && !rp.nodes[0].same_name.length); continue; }
    assert.ok(r.ok && /same name/.test(r.note));
    assert.deepEqual(rp.nodes[0].same_name.map((m) => m.id), [ngud]);
    assert.ok(renderReply(rp).includes("the graph cannot tell this node from " + ngud));
    assert.equal(h.settle({ section: ctx.section.id, node: "i1" }).ok, false);
    const st = h.settle({ section: ctx.section.id, node: ngud });
    assert.deepEqual([st.ok, st.moved], [true, true]);
    assert.deepEqual(ctx.section.about, [{ instance: ngud }]);
    assert.equal(h.instance(ngud).signals.settled[0].from, ngdt);
    assert.equal(h.settle({ section: ctx.section.id, node: ngud }).ok, false, "settled once");
    assert.deepEqual(h.check(), []);
  }
});
console.log(`${n} checks passed`);
