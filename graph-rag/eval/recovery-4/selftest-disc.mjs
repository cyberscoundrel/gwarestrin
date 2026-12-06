#!/usr/bin/env node
// Offline self-test of the discovery test's own code (no model, no data source).   node selftest-disc.mjs --outline full
// Discovery test 3 adds checks of the three outlines, the stay_at_parent sentence, multi-oracle flagging's maker, the
// cohesion key, the recovery prompt and the ground rule.
import assert from "node:assert/strict";
import { Graph } from "./graph.mjs";
import { callerSystem, callerSystemNoGraph, callerGraphTools } from "./agents.mjs";
import { DISCOVERY_SYSTEM, EXPLORE_SYSTEM, RULED } from "./prompts.mjs";
import { readFileSync } from "node:fs";

const { oracles } = JSON.parse(readFileSync(new URL("model/oracles.json", import.meta.url), "utf8"));
let n = 0;
const ok = async (name, f) => (await f(), n++, console.log(`ok  ${name}`));
const classes = [...RULED.map((c) => ({ name: c.name, parents: c.parents, description: c.description })), { name: "Customer company", parents: ["agent"], description: "A company that buys parts from the shop.", oracles: ["trade"] }];
await ok("the prompts carry the outline verbatim, the user's direction, the list read and the proposal rule; no 'two tables may back one class'", () => {
  for (const x of ["This is how we think about our shop.", "coerce the graph to better generalize the organization", "abstractions that are only meaningful to the erp software", "A READ THAT LISTS EVERY MEMBER", "is NOT a class: return it as a proposal", "Do not judge this yourself"]) assert.ok(DISCOVERY_SYSTEM.includes(x), x);
  assert.ok(!/Two tables may back one class/.test(DISCOVERY_SYSTEM));
  assert.ok(DISCOVERY_SYSTEM.includes(readFileSync(new URL("outline-full.md", import.meta.url), "utf8").trim()));
  for (const x of ["Cover every member the source holds; invent none", "Say only what the row says", "You see only your own class"]) assert.ok(EXPLORE_SYSTEM.includes(x), x);
});
await ok("the tree from an answer: outline lines matched, populate taken from the outline with mismatches recorded, a given class takes its line, proposals kept", async () => {
  Object.assign(process.env, { ORACLE_MODEL: "glm-5.3-flash", ORACLE_LITELLM_URL: "http://x.invalid/v1", ORACLE_LITELLM_KEY: "test" });
  const { treeOf } = await import("./phases.mjs");
  const t = treeOf({ classes: [
    { name: "person", outline_line: "Our people", parents: ["agent"], members_are: "people", populate: true, sources: [{ oracle: "people", table: "dbo_Employee", list_all: { tool: "people_read_records", arguments: { entity: "dbo_Employee" } } }] },
    { name: "job", outline_line: "Jobs: a run of a part", parents: ["commitment"], members_are: "jobs", populate: true, sources: [{ oracle: "production", table: "dbo_Job" }] },
    { name: "decision", outline_line: "Decisions", members_are: "decisions about pricing", populate: false, sources: [] },
    { name: "rack", outline_line: "", parents: ["resource"], members_are: "racks", sources: [] },
  ], proposals: [{ name: "storage location", why: "Material has Location" }] });
  assert.deepEqual(t.classes.filter((c) => c.line).map((c) => [c.name, c.line, c.populate]), [["decision", "decisions", false], ["person", "people", true], ["job", "jobs", false]]);
  assert.equal(t.mismatches.length, 1);
  assert.ok(t.problems.some((p) => /rack: outline line/.test(p)));
  assert.equal(t.proposals.length, 1);
  assert.ok(t.lines_without_class.includes("Companies we deal with"));
});
const g = new Graph({ classes, oracles });
let a;
let b;
await ok("exploration: an instance tied to its row, a note, a relationship; no twin for one row", () => {
  a = g.exploreInstance({ cls: "Customer company", names: ["Toro", "TORO"], oracle: "trade", table: "dbo_Customer", key: "TORO" }).instance;
  b = g.exploreInstance({ cls: "Customer company", names: ["Exatron"], oracle: "trade", table: "dbo_Customer", key: "EXATRON" }).instance;
  assert.equal(g.exploreInstance({ cls: "Customer company", names: ["toro again"], oracle: "trade", table: "dbo_Customer", key: "toro" }).ok, false);
  assert.ok(g.exploreNote({ instance: a, text: "Toro is an active customer in Bloomington, MN. Terms are Net 30." }).ok);
  assert.ok(g.exploreRelate({ a, b, how: "is listed beside" }).ok);
  assert.deepEqual(g.check(), []);
});
await ok("ingestion starts from the explored graph: note sections stay apart, a note's first sentence shows in search, get shows the notes", async () => {
  const h = new Graph({ classes, oracles });
  h.loadPrebuilt({ instances: g.instances, sections: g.sections, relations: g.relations });
  const ctx = h.beginSection({ note: "n1", document: { title: "t", recorded_by: "alice", recorded_at: "2026-11-17T08:00:00Z", sections: [{ text: "Toro called" }] } }, h.candidates(["Customer company"]));
  assert.equal(ctx.section.id, "s1");
  const r = await h.searchInstances(ctx, { text: "Toro" });
  assert.equal(r.instances[0].note, "Toro is an active customer in Bloomington, MN.");
  assert.equal(h.getInstance(ctx, { id: a }).exploration_notes.length, 1);
  const c = h.newInstance(ctx, ["Customer company"], "Cohu").instance;
  assert.equal(c, "i3");
  h.applyRelationships(c, { evidence: null, related: ["trade"], by: "class node" });
  assert.deepEqual(h.instance(c).relationships.map((x) => x.made_by), ["class node"]);
  assert.deepEqual(h.check(), []);
});
await ok("the no-handback caller has no graph call in its prompt or its tools", () => {
  const t = callerSystemNoGraph("2026-11-17", oracles);
  assert.ok(!/graph_read_worked|graph_not_found|graph_settle|The graph offers/.test(t));
  assert.ok(callerSystem("2026-11-17", oracles, true).includes("graph_settle"));
  assert.deepEqual(callerGraphTools(new Graph({ classes, oracles, sameName: true })).map((x) => x.name), ["graph_read_worked", "graph_not_found", "graph_settle"]);
});
await ok("three outlines: full is discovery-2's outline unchanged, half lacks five lines, bare is four headings; lines and kinds", async () => {
  const P = await import("./prompts.mjs");
  assert.equal(P.outlineText("full"), readFileSync(new URL("../discovery-2/outline.md", import.meta.url), "utf8").trim());
  const half = P.discoverySystem(P.outlineText("half"));
  for (const x of ["- Stations:", "- Shop equipment:", "- Customer orders:", "- Maintenance work:", "- Problems:"]) assert.ok(!half.includes(x), x);
  for (const x of ["- Our people:", "- Companies we deal with:", "- Material and parts:", "- Jobs:", "- Purchases:", "- Work done:", "- Decisions:"]) assert.ok(half.includes(x), x);
  assert.equal(P.outlineText("bare").split("\n").length, 4);
  assert.ok(P.discoverySystem(P.outlineText("bare")).includes("What happened (events): work done, problems and decisions. Leave in our systems where a system holds them."));
  assert.deepEqual(P.kindsHad("half"), ["people", "companies", "material", "jobs", "purchases", "work_done", "decisions"]);
  assert.deepEqual(P.kindsHad("bare"), []);
  assert.equal(P.lineIn(P.LINES_OF.bare, "Who we deal with")?.id, "agents");
  assert.equal(P.lineIn(P.LINES_OF.bare, "What we work with (resources)")?.id, "resources");
  assert.equal(P.lineIn(P.LINES_OF.half, "Stations"), null);
  assert.equal(P.lineIn(P.LINES_OF.full, "Companies")?.id, "companies");
  // the prompt differs between outlines only in the outline
  assert.equal(P.discoverySystem("X").length, P.DISCOVERY_SYSTEM.length - P.OUTLINE.length + 1);
});
await ok("stay_at_parent: the worker prompt with the switch on is the prompt off plus one sentence in step 4", async () => {
  const A = await import("./agents.mjs");
  assert.ok(!A.WORKER_SYSTEM.includes(A.STAY_SENTENCE));
  assert.equal(A.WORKER_SYSTEM_STAY.replace(` ${A.STAY_SENTENCE}`, ""), A.WORKER_SYSTEM);
  assert.ok(/4\. If no candidate class[^\n]*even a heading or a root\./.test(A.WORKER_SYSTEM_STAY));
});
await ok("a relationship made by 'class node, score' passes the graph's check", () => {
  const h = new Graph({ classes, oracles });
  const ctx = h.beginSection({ note: "n1", document: { title: "t", recorded_by: "alice", recorded_at: "2026-11-17T08:00:00Z", sections: [{ text: "Cohu called" }] } }, h.candidates(["Customer company"]));
  const c = h.newInstance(ctx, ["Customer company"], "Cohu").instance;
  h.applyRelationships(c, { evidence: null, scores: { trade: 0.9, people: 0.1, production: 0 }, related: ["trade"], by: "class node, score" });
  assert.deepEqual(h.check(), []);
});
await ok("the cohesion key: right, ancestor, wrong branch on a bare-shaped tree and on discovery-2's tree 2", async () => {
  const K = await import("./key3.mjs");
  const tree = { classes: [...RULED.map((c) => ({ name: c.name, parents: c.parents, given: true, sources: [] })),
    { name: "Parties", parents: ["agent"], line: "agents", sources: [{ table: "dbo_Employee" }, { table: "dbo_Customer" }, { table: "dbo_Vendor" }] },
    { name: "Customers", parents: ["Parties"], line: "agents", sources: [{ table: "dbo_Customer" }] },
    { name: "Shop things", parents: ["resource"], line: "resources", sources: [{ table: "dbo_Material" }] },
    { name: "Happenings", parents: ["event"], line: "events", sources: [] }] };
  const k = K.keyTree(tree, "bare");
  assert.equal(k.position("Customers", "companies", "customer"), "right");
  assert.equal(k.position("Customers", "companies", "vendor"), "wrong");
  assert.equal(k.position("Parties", "companies", "vendor"), "ancestor");
  assert.equal(k.position("Parties", "people", "employee"), "ancestor");
  assert.equal(k.position("agent", "people", null), "ancestor");
  assert.equal(k.position("Shop things", "equipment", "equipment"), "wrong");
  assert.equal(k.position("Shop things", "material", "material"), "right");
  assert.equal(k.position("resource", "equipment", "equipment"), "ancestor");
  assert.equal(k.position("Happenings", "problems", null), "ancestor");
  assert.equal(k.position("Happenings", "decisions", null), "ancestor");
  assert.equal(k.position("decision", "problems", null), "wrong");
  assert.equal(k.hasKind("companies"), true);
  assert.equal(k.hasKind("people"), false);
  assert.ok(k.rightParent("Parties", "people") && k.rightParent("agent", "people") && !k.rightParent("Shop things", "equipment") && k.rightParent("resource", "equipment"));
  assert.equal(K.kindOf({ names: ["Tomas injury"], relationships: [] }).kind, "problems");
  assert.equal(K.kindOf({ names: ["x"], relationships: [{ state: "resolved", table: "dbo_Time_Punch", key: "1" }] }).kind, "work_done");
  const t2 = JSON.parse(readFileSync(new URL("../discovery-2/out/tree-2.json", import.meta.url), "utf8"));
  const k2 = K.keyTree(t2, "full");
  assert.equal(k2.position("Company", "companies", "vendor"), "right");
  assert.equal(k2.position("Station", "equipment", "equipment"), "wrong");
  assert.equal(k2.position("action", "work_done", "job_operation"), "ancestor");
});
await ok("recovery: the directed arm's prompt with the ground rule in every proposal; the ground rule refuses by code", async () => {
  const R = await import("./recovery.mjs");
  const sys = R.recoverySystem();
  for (const x of ["intended to coerce the graph to better generalize the organization", "split_instance", "You can research the data sources with your read tools", R.GROUND_SENTENCE]) assert.ok(sys.includes(x), x);
  assert.equal(sys.split(R.GROUNDS_JSON).length - 1, 5);
  const X = { outline: readFileSync(new URL("outline-half.md", import.meta.url), "utf8"), L: { members: { Machines: [{ id: "i1" }] }, G: { sections: [{ note: "n03", writer: "worker", about: [{ instance: "i9" }] }, { note: "e1", writer: "exploration", about: [{ instance: "i8" }] }] } } };
  assert.equal(R.groundOf({ kind: "new_subclass", instances: ["i9"], grounds: {} }, X, 3).refused, true);
  assert.deepEqual(R.groundOf({ kind: "new_subclass", instances: ["i9"], grounds: { notes: { how_many: 1 } } }, X, 0).grounds, ["notes"]);
  assert.equal(R.groundOf({ kind: "new_subclass", instances: ["i8"], grounds: { notes: { how_many: 2 } } }, X, 0).refused, true);
  assert.deepEqual(R.groundOf({ kind: "new_subclass", instances: [], grounds: { outline_line: "Material and parts: the stock we buy" } }, X, 0).grounds, ["outline line"]);
  assert.equal(R.groundOf({ kind: "new_subclass", instances: [], grounds: { outline_line: "Stations: the machines" } }, X, 0).refused, true);
  assert.equal(R.groundOf({ kind: "new_subclass", instances: [], grounds: { source_finding: "dbo_Equipment holds 6 machines" } }, X, 0).refused, true);
  assert.deepEqual(R.groundOf({ kind: "new_subclass", instances: [], grounds: { source_finding: "dbo_Equipment holds 6 machines" } }, X, 2).grounds, ["source finding"]);
});
console.log(`${n} checks passed`);
