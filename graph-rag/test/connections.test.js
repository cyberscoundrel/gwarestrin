// December connections, the parts that need no database (docs/build/december.md); the rest is
// test/connections.db.test.js, run by test/connections-db.sh against a throwaway ArcadeDB.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ancestorsOf, cleanDependency, cleanHow, connectionHome, connectionReads, cut, cutNote, edgeHomeSeen, firstLine, isCurrent, kindOf, searchTerms, termScore, walk, WALK_EDGES } from "../src/connections.js";
import { parsePositionMap } from "../src/positions.js";

const positions = parsePositionMap(JSON.parse(readFileSync(new URL("./fixtures/positions.json", import.meta.url), "utf8")));

test("how: a few words on one line; empty or long refused", () => {
  assert.equal(cleanHow("  is a  job\nfor "), "is a job for");
  assert.throws(() => cleanHow(""), /give "how"/);
  assert.throws(() => cleanHow("x".repeat(81)), /at most 80/);
});

test("dependency: none, a depends on b, b depends on a", () => {
  assert.equal(cleanDependency(undefined), "none");
  assert.equal(cleanDependency("A Depends On B"), "a depends on b");
  assert.throws(() => cleanDependency("both"), /one of/);
});

test("the walk follows no class membership or subclass edges", () => {
  assert.deepEqual(WALK_EDGES, ["ABOUT", "RELATES_TO", "DEPENDS_ON"]);
});

test("walk and cut: two connections out, nearest kept, the cut said plainly", () => {
  const adj = new Map([["a", ["b", "c"]], ["b", ["a", "d"]], ["c", ["a"]], ["d", ["b", "e"]], ["e", ["d"]]]);
  const dist = walk(adj, ["a"], 2);
  assert.deepEqual([...dist.entries()], [["a", 0], ["b", 1], ["c", 1], ["d", 2]]);
  const c = cut(dist, 2);
  assert.deepEqual(c, { kept: ["a", "b"], left: 2 });
  assert.match(cutNote(2, 2), /cut at 2 nodes: 2 more within two connections were left out/);
  assert.equal(cutNote(4, 0), null);
});

test("a replaced connection is not current", () => {
  assert.equal(isCurrent({ replaced_by: "#9:1" }), false);
  assert.equal(isCurrent({ replaced_by: null }), true);
});

test("a connection reads a how b, with its words", () => {
  const label = (r) => ({ "#1:0": "note #1:0", "#2:0": '#2:0 "CNC 2"', "#3:0": "class machines" })[r];
  assert.equal(connectionReads({ type: "RELATES_TO", out: "#2:0", in: "#3:0", how: "waits on parts for" }, label), '#2:0 "CNC 2" waits on parts for class machines');
  assert.equal(connectionReads({ type: "ABOUT", out: "#1:0", in: "#3:0", words: "the big lathes" }, label), "note #1:0 is about class machines (in its words: the big lathes)");
  assert.equal(connectionReads({ type: "DEPENDS_ON", out: "#2:0", in: "#3:0" }, label), '#2:0 "CNC 2" depends on class machines');
});

test("a new connection is homed at the strictest of its homes (higher is stricter)", () => {
  assert.equal(connectionHome(["floor", "ops"], null, positions), "ops");
  assert.equal(connectionHome(["floor"], null, positions), "floor");
  assert.equal(connectionHome(["floor", null], null, positions), "floor", "an instance end gives no home: it is checked when read");
  assert.equal(connectionHome([], null, positions), "org");
});

test("a connection's home is checked by the reader's homes; an ABOUT edge goes with its ends", () => {
  const floor = { homes: new Set(["floor"]) };
  assert.equal(edgeHomeSeen({ type: "ABOUT" }, floor), true);
  assert.equal(edgeHomeSeen({ type: "RELATES_TO", home: null }, { homes: null }), true);
});

test("note search terms and scores; first lines; kinds", () => {
  assert.deepEqual(searchTerms("CNC 2 spindle, the bearing!"), ["cnc", "spindle", "the", "bearing"]);
  assert.equal(termScore(["cnc", "bearing"], "The CNC bearing"), 2);
  assert.equal(firstLine("Shop", "CNC 2 is down. More later."), "Shop: CNC 2 is down.");
  assert.deepEqual([kindOf({ _kind: "section" }), kindOf({ _kind: "thing" }), kindOf({ _kind: "class" })], ["note", "instance", "class"]);
});

test("a class's ancestors, through several parents", () => {
  const classes = [{ key: "a", parents: [] }, { key: "b", parents: ["a"] }, { key: "c", parents: ["b", "x"] }, { key: "x", parents: [] }];
  assert.deepEqual([...ancestorsOf(classes, "c")].sort(), ["a", "b", "x"]);
});

test("the worker's tools: the December calls, and no source write", async () => {
  const { registerWorkerTools, WORKER_TOOLS, REMOVED_WORKER_TOOLS } = await import("../src/worker-tools.js");
  const tools = new Map();
  registerWorkerTools({ tool: (name, _d, schema) => tools.set(name, schema) }, { identity: { user: "w", role: { kind: "worker", job: "j" } }, need: () => {} });
  for (const t of ["relate_section", "add_class", "relate", "replace_relationship", "search_notes", "read_note", "list_notes", "link_note", "update_note"]) assert.ok(tools.has(t), t);
  assert.ok(!tools.has("file_to_source"), "the workers should not write to data sources");
  assert.ok(REMOVED_WORKER_TOOLS.includes("file_to_source") && !WORKER_TOOLS.includes("file_to_source"));
  assert.deepEqual([...tools.keys()].sort(), [...WORKER_TOOLS].sort());
  assert.ok("class" in tools.get("relate_section") && "words" in tools.get("relate_section"));
  const src = readFileSync(new URL("../src/worker-tools.js", import.meta.url), "utf8");
  assert.doesNotMatch(src, /\bfileToSource\b/, "no worker path imports the source write");
});
