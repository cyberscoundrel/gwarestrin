// What graph-rag tells the agents that use it (chat-guidance.js), and that its MCP server serves it.
import assert from "node:assert/strict";
import { test } from "node:test";
import { guidanceFor, NOTES } from "../src/chat-guidance.js";

const agent = (write = "direct", more = {}) => ({ user: "alice/agent:a1", agent: "a1", caps: { read: true, write, approve: false, raw: false }, positions: [], ...more });
const text = guidanceFor(agent());

test("reading comes first; one way to put a note on the graph and to see what came of it; the person decides", () => {
  assert.match(text, /^The knowledge graph:/);
  assert.match(text, /search_graph[\s\S]*file_note[\s\S]*note_result/);
  assert.match(NOTES, /only what the person asks you to keep[\s\S]*or agrees to when you ask/);
  assert.match(text, /ask the person whether you should ask others/);
  assert.match(text, /Only if they say yes, file the question with file_note as an ordinary note/);
  assert.match(text, /Never say that something has been shared/);
});
test("nothing that was removed, and no name a workspace gives the server", () => {
  for (const gone of ["request_access", "record_document", "record_file", "upsert_entities", "ingest_document", "off record", "On record", "switch it on", "card", "graph-rag_"]) assert.ok(!text.includes(gone), gone);
});
test("fitted to the caller: a queued writer hears of the approval, one who can't write nothing about writing, a role nothing", () => {
  assert.match(guidanceFor(agent("queued")), /approved by a person first/);
  assert.doesNotMatch(text, /approved by a person first/);
  const reader = guidanceFor(agent("deny"));
  assert.doesNotMatch(reader, /file_note|grant_access/);
  assert.match(reader, /search_graph[\s\S]*never answer from it/);
  assert.equal(guidanceFor(agent("direct", { role: { kind: "worker" } })), undefined);
  assert.equal(guidanceFor({ ...agent(), caps: { read: false, write: "deny" } }), undefined);
  assert.equal(guidanceFor(agent(), { scoped: false }), undefined);
});
