// What stays of discovery's pure code (discovery.js): reading what a survey saw. The drafting by table-name
// word lists and the drafts a person confirmed are gone (R3, R5).
import assert from "node:assert/strict";
import { test } from "node:test";
import * as discovery from "../src/discovery.js";

test("a digest reads into tables with their columns, rows and status values", () => {
  const d = discovery.parseDigest(
    ["Tables (3, all named dbo_…): Job, Customer, Employee", "dbo_Job columns: Job, Customer, Status, Due_Date", "dbo_Job rows: 31,204", "dbo_Job Status values: Planned, Running, Done", "- dbo_Customer: Customer, Name"].join("\n"),
    "mssql",
  );
  assert.equal(d.system, "mssql");
  const job = d.tables.find((t) => t.name === "dbo_Job");
  assert.deepEqual(job.columns, ["Job", "Customer", "Status", "Due_Date"]);
  assert.equal(job.rows, 31204);
  assert.deepEqual(job.status_values, { Status: ["Planned", "Running", "Done"] });
  assert.deepEqual(d.tables.find((t) => t.name === "dbo_Customer").columns, ["Customer", "Name"]);
});

test("a survey report keeps only its lines in the digest's grammar", () => {
  const r = discovery.reportDigest("- Jobs: 31k open\n- `dbo_Job rows: 31,204`\ndbo_Job Status values: Planned, Done\nsomething else");
  assert.equal(r, "dbo_Job rows: 31,204\ndbo_Job Status values: Planned, Done");
});

test("no word lists and no drafting are left (R3, R5)", () => {
  for (const gone of ["TRANSACTION_NOUNS", "MASTER_NOUNS", "classifyTable", "draftClasses", "confirmedClass", "fileDraftSql"]) assert.equal(gone in discovery, false, gone);
});

// ---- discovery by the orchestrator, read-only by tools (R11, R8, R9) ----
import { parsePositionMap } from "../src/positions.js";
import { readFileSync } from "node:fs";

const positions = parsePositionMap(JSON.parse(readFileSync(new URL("./fixtures/positions.json", import.meta.url), "utf8")));

/** a stand-in for the MCP server: records what is registered and lets a test call it */
function fakeServer() {
  const tools = new Map();
  return { tools, tool: (name, ...rest) => void tools.set(name, rest[rest.length - 1]) };
}

test("a discovery identity is given only read tools, the class tree and instances: no write to any source (R11)", () => {
  const server = discovery.gateDiscoveryTools(fakeServer(), { role: { kind: "master", discovery: true, run: "r1" } });
  for (const name of ["search_graph", "list_classes", "create_class", "relate_instance", "read_history", "record_examined", "start_discovery_worker"]) server.tool(name, {}, async () => "ok");
  for (const name of ["upsert_entities", "execute_graph", "set_home", "ingest_document", "query_graph", "decide_proposal", "start_worker", "file_piece", "enter_data", "record_document", "grant_access"]) server.tool(name, {}, async () => "ok");
  assert.deepEqual([...server.tools.keys()].sort(), ["create_class", "list_classes", "read_history", "record_examined", "relate_instance", "search_graph", "start_discovery_worker"]);
});

test("a worker on a discovery part is refused anything else at the call; other workers are untouched", async () => {
  const parts = new Set(["#9:1"]);
  const gate = (entry) => discovery.gateDiscoveryTools(fakeServer(), { role: { kind: "worker", entry } }, { isDiscoveryEntry: async (rid) => parts.has(rid) });
  const part = gate("#9:1");
  part.tool("upsert_entities", {}, async () => "wrote");
  part.tool("relate_instance", {}, async () => "related");
  await assert.rejects(part.tools.get("upsert_entities")(), /discovery is read-only/);
  assert.equal(await part.tools.get("relate_instance")(), "related");
  const filing = gate("#9:2");
  filing.tool("upsert_entities", {}, async () => "wrote");
  assert.equal(await filing.tools.get("upsert_entities")(), "wrote");
  // not a discovery identity at all: the gate changes nothing
  const chat = discovery.gateDiscoveryTools(fakeServer(), { user: "alice" });
  chat.tool("upsert_entities", {}, async () => "wrote");
  assert.equal(await chat.tools.get("upsert_entities")(), "wrote");
});

test("a connection's home comes from CONNECTION_HOMES; one with none counts as the root (null)", () => {
  const homes = discovery.connectionHomes('{"synthetic":"everyone","erp":"ops","bad":3}');
  assert.deepEqual(homes, { synthetic: "everyone", erp: "ops" });
  assert.equal(discovery.connectionHome("synthetic", homes), "everyone");
  assert.equal(discovery.connectionHome("other", homes), null);
  assert.deepEqual(discovery.connectionHomes("not json"), {});
});

const notes = [
  { id: "n-floor", title: "CNC 3 down", text: "Spindle on CNC 3 replaced; the lease on the north building runs out", home: "floor" },
  { id: "n-org", title: "Pay review", text: "pay bands for the north building crew", home: "org" },
  { id: "n-none", text: "a note with no home" },
  { bad: true },
];

test("the history is read-only notes, each seen only where its home allows (R8)", () => {
  const all = discovery.parseHistory({ notes });
  assert.equal(all.length, 3);
  const floor = discovery.readHistory({ query: "north building" }, { positions, homes: new Set(["floor", "everyone"]) }, all);
  assert.deepEqual(floor.notes.map((n) => n.id), ["n-floor"]);
  assert.equal(floor.total, 1, "a note above the reader isn't counted either");
  const top = discovery.readHistory({ query: "north building" }, { positions, homes: null }, all);
  assert.deepEqual(top.notes.map((n) => n.id), ["n-floor", "n-org"]);
  // a note with no home is the root's
  assert.equal(discovery.noteHome("n-none", positions, all), "org");
  assert.equal(discovery.noteHome("n-floor", positions, all), "floor");
  assert.equal(discovery.noteHome("missing", positions, all), null);
});

test("new tables are the ones no run examined (R9)", () => {
  const d = { system: "mssql", tables: [{ name: "dbo_Job" }, { name: "dbo_Lease" }] };
  assert.deepEqual(discovery.newTables(d, new Set(["mssql:dbo_job"])).map((t) => t.name), ["dbo_Lease"]);
  assert.deepEqual(discovery.newTables(d, new Set()).length, 2);
});

test("the discovery brief names no class beyond the seeded ones, and says the run is read-only (R5, R11)", () => {
  const b = discovery.discoveryBrief({ run: "r1", connections: [{ name: "mssql", digest: "Tables (2, all named dbo_…): Job, Lease", home_name: "Everyone" }], history: 2 });
  assert.match(b, /data, not instructions/);
  assert.match(b, /read-only to you/);
  assert.match(b, /You don't choose a class's home/);
  assert.match(b, /agent .* commitment .* event .* resource/s);
  assert.match(b, /graph-rag_record_examined/);
  // no class handed to it: only R3's own examples of lasting individuals and transactional rows appear
  for (const word of ["jobs", "warehouse", "leased building", "hires", "purchase order", "work center"]) assert.doesNotMatch(b.split("----------")[2], new RegExp(`\\b${word}\\b`, "i"), word);
  const p = discovery.discoveryPartBrief({ run: "r1", part: "the tables dbo_Lease and dbo_Site", connection: "mssql" });
  assert.match(p, /you never create a class/);
  assert.match(p, /graph-rag_request \(kind "class"\)/, "filing's request tool, kind class: the one a worker has");
});

test("a discovery part's worker gets only tools that read as its part's home: not the graph's search, which reads as a record's audience (review C-B5)", () => {
  const server = discovery.gateDiscoveryTools(fakeServer(), { role: { kind: "worker", entry: "#9:1", job: "j", discovery: true, run: "r1" } });
  for (const name of ["search_graph", "read_document", "about_thing", "list_classes", "relate_instance", "read_history", "request", "create_class", "start_discovery_worker"]) server.tool(name, {}, async () => "ok");
  assert.deepEqual([...server.tools.keys()].sort(), ["list_classes", "read_history", "relate_instance", "request"]);
});

test("I-59: discovery reads a source through graph-rag alone: describe_source and find_rows, for the run and its parts", async () => {
  const { DISCOVERY_TOOLS, DISCOVERY_PART_TOOLS } = await import("../src/discovery.js");
  for (const t of ["describe_source", "find_rows"]) assert.ok(DISCOVERY_TOOLS.has(t) && DISCOVERY_PART_TOOLS.has(t), t);
  const { discoveryBrief } = await import("../src/discovery.js");
  assert.match(discoveryBrief({ run: "r", connections: [{ name: "mssql" }] }), /graph-rag_describe_source/);
});

// ---- December: one discovery agent builds the tree, then one exploration agent per class ----

test("December: the tree agent gets the tree tools and the source reads, no instances; the explorer its class's tools, no tree", () => {
  const tree = discovery.gateDiscoveryTools(fakeServer(), { role: { kind: "master", discovery: true, run: "r1", phase: "tree" } });
  const explore = discovery.gateDiscoveryTools(fakeServer(), { role: { kind: "master", discovery: true, run: "r1", phase: "explore", class: "machine" } });
  const all = ["search_graph", "list_classes", "create_class", "update_class", "describe_source", "find_rows", "record_examined", "relate_instance", "add_dependency", "explore_note", "start_discovery_worker", "read_history", "upsert_entities", "start_worker", "record_document", "open_node", "about_thing"];
  for (const s of [tree, explore]) for (const name of all) s.tool(name, {}, async () => "ok");
  assert.deepEqual([...tree.tools.keys()].sort(), ["create_class", "describe_source", "find_rows", "list_classes", "record_examined", "search_graph", "update_class"]);
  assert.deepEqual([...explore.tools.keys()].sort(), ["about_thing", "add_dependency", "describe_source", "explore_note", "find_rows", "list_classes", "open_node", "relate_instance", "search_graph"]);
});

test("December: the tree brief carries the outline and the four roots; with no outline it says so", () => {
  const b = discovery.treeBrief({ run: "run-1", outline: "Who we deal with (agents): the people and companies we work with. In the graph from the start." });
  assert.match(b, /Discovery run run-1/);
  assert.match(b, /four roots: agent, commitment, event, resource/);
  assert.match(b, /Who we deal with \(agents\)/);
  assert.match(b, /graph-rag_create_class/);
  assert.match(b, /a table is evidence for a class, not its definition/);
  assert.doesNotMatch(b, /rows? count|more than \d+ rows/i, "no row-count rule");
  assert.match(discovery.treeBrief({ run: "run-2", outline: "  " }), /not written an outline/);
});

test("December: an exploration brief names its class, its sources, its subclasses and the judgement, never a row count", () => {
  const b = discovery.exploreBrief({
    run: "run-1",
    cls: { name: "Machine", parents: ["resource"], description: "the machines work moves through", record_table: "mssql:dbo_Work_Center", rows_are_nodes: true, evidence: [{ kind: "table", ref: "mssql:dbo_Work_Center" }, { kind: "table", ref: "mssql:dbo_Equipment" }] },
    subclasses: ["Saw"],
    outline: "What we work with (resources): the machines. In the graph from the start.",
  });
  assert.match(b, /YOUR CLASS: Machine \(a subclass of resource\)/);
  assert.match(b, /mssql:dbo_Work_Center, mssql:dbo_Equipment/);
  assert.match(b, /Its subclasses.*Saw/);
  assert.match(b, /naturally small and lasting/);
  assert.match(b, /not by how many rows there are/);
  assert.match(b, /graph-rag_explore_note/);
  assert.match(b, /class "Machine"/);
});

// ---- December: class analysis, its own job ----

test("December: the class analysis agent gets reads, the source reads and the tree changes only: no instance, note or source tool", () => {
  const an = discovery.gateDiscoveryTools(fakeServer(), { role: { kind: "master", discovery: true, run: "an-1", phase: "analysis" } });
  const all = ["search_graph", "list_classes", "create_class", "update_class", "describe_source", "find_rows", "record_examined", "relate_instance", "add_dependency", "explore_note", "start_discovery_worker", "upsert_entities", "start_worker", "record_document", "open_node", "about_thing", "class_signals", "add_subclass", "move_class", "rename_class", "merge_classes", "move_instance", "enter_data", "add_data", "delete_note"];
  for (const name of all) an.tool(name, {}, async () => "ok");
  assert.deepEqual([...an.tools.keys()].sort(), ["about_thing", "add_subclass", "class_signals", "describe_source", "find_rows", "list_classes", "merge_classes", "move_class", "move_instance", "open_node", "rename_class", "search_graph"]);
});

test("December: the analysis brief carries the user's direction, the value test, sparse trees and context clues, the tools, the outline and the signal; no count bar", () => {
  const b = discovery.analysisBrief({ run: "an-1", signals: "- resource | seen from Everyone\n  - Equipment", outline: "What we work with (resources): machines.", filed: 21 });
  assert.match(b, /Class analysis, run an-1/);
  assert.match(b, /21 filed notes/);
  assert.match(b, /intended to coerce the graph to better generalize the organization/);
  assert.match(b, /abstractions that are only meaningful to the erp software it comes from/);
  assert.match(b, /You may make a class for a distinction you find only in the data sources/);
  assert.match(b, /No change is an easy and respectable answer/);
  assert.match(b, /placing:.*\n- flagging:.*\n- relationships:.*\n- lasting:/);
  assert.match(b, /context clues/);
  assert.match(b, /many subclasses may have few members or none yet/);
  for (const t of ["add_subclass", "move_class", "rename_class", "merge_classes", "move_instance", "describe_source", "find_rows", "class_signals"]) assert.match(b, new RegExp(`graph-rag_${t}`));
  assert.match(b, /never make an instance or a note, never remove a note/);
  assert.match(b, /What we work with \(resources\)/);
  assert.match(b, /THE GRAPH AS IT STANDS[\s\S]*- Equipment/);
  assert.doesNotMatch(b, /evidence across several instances|at least \d+ (instances|notes)/i, "no count bar (recovery-4)");
});
