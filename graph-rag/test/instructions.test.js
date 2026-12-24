import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveAgentToken } from "../src/delegation.js";
import { buildInstructions, CONNECTOR_INSTRUCTIONS, mintRoleToken, WORKER_INSTRUCTIONS } from "../src/instructions.js";

const KEY = "k".repeat(40);
const map = { root: "org", positions: { org: { parent: null }, floor: { parent: "org" } } };
const entry = { user: "admin", delegationKey: KEY, positions: ["org"], caps: { read: true, write: "direct", approve: true, raw: true } };
const as = (role, e = entry) => resolveAgentToken(mintRoleToken({ user: "admin", key: KEY }, "a1", role), () => e, map);

test("each role's token resolves to that role and nothing wider", () => {
  const job = "0f8fad5b-d9cb-469f-a165-70867728950e";
  const w = as({ kind: "worker", job, entry: "#12:3" });
  assert.deepEqual([w.role, w.key, w.caps.approve], [{ kind: "worker", job, entry: "#12:3" }, "admin/agent:a1", false]);
  assert.deepEqual(as({ kind: "discovery", run: "run-1" }).role, { kind: "master", discovery: true, run: "run-1", phase: "tree" });
  assert.deepEqual(as({ kind: "explorer", run: "run-1", cls: "machine" }).role, { kind: "master", discovery: true, run: "run-1", phase: "explore", class: "machine" });
  assert.deepEqual(as({ kind: "analyst", run: "an-1" }).role, { kind: "master", discovery: true, run: "an-1", phase: "analysis" });
  const c = as({ kind: "connector" });
  assert.deepEqual([c.role, c.caps.write], [{ kind: "connector" }, "deny"]);
  assert.throws(() => mintRoleToken({ user: "admin", key: KEY }, "a1", { kind: "master" }), /no such role/);
});

test("a tenant that isn't the root gets no role from the same token", () => {
  assert.equal(as({ kind: "connector" }, { ...entry, positions: ["floor"] }).role, undefined);
});

test("standing instructions: the source, the role, then the organization's guidance", () => {
  const w = buildInstructions("worker", " Customers go by ERP code. ");
  assert.match(w, /^Your sources\n\n- The knowledge graph \(graph-rag\): as your brief says you read it/);
  assert.match(w, /You are a graph worker/);
  assert.match(w, /The organization's guidance for graph work[^\n]*\n\nCustomers go by ERP code\.$/);
  assert.match(buildInstructions("explorer"), /the whole organization's, in full[\s\S]*You are an exploration agent/);
  assert.doesNotMatch(buildInstructions("analyst"), /guidance/);
  assert.throws(() => buildInstructions("master"), /no such role/);
});

test("the filing worker's text defers to its brief for what it reads as, keeps what it found above the note out of its words, and asks nobody", () => {
  assert.match(WORKER_INSTRUCTIONS, /Your brief says what you read as/);
  assert.match(WORKER_INSTRUCTIONS, /Never put a figure, a name or a row you found only above them into/);
  assert.match(WORKER_INSTRUCTIONS, /link what you are sure of, leave the rest, and carry on\. You ask nobody/);
  assert.match(WORKER_INSTRUCTIONS, /End your turn with a short report in plain words/);
  assert.match(CONNECTOR_INSTRUCTIONS, /You cannot change, file or remove anything/);
});
