#!/usr/bin/env node
// Offline self-test of the discovery test's own code (no model, no data source).   node selftest-disc.mjs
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
  assert.ok(DISCOVERY_SYSTEM.includes(readFileSync(new URL("outline.md", import.meta.url), "utf8").trim()));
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
console.log(`${n} checks passed`);
