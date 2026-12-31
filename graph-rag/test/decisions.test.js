// The decision call's request: every call asks OpenRouter for zero-data-retention endpoints only.
import assert from "node:assert/strict";
import { test } from "node:test";
import { askDecisionModel, DECISION_PROVIDER } from "../src/decisions.js";

const cfg = { url: "https://decisions.example/api", key: "k", model: "m" };
const request = { state: { entry: "text" }, questions: { q: { type: "choice", instructions: "?", criteria: { a: "a", none: "none" } } } };

test("every decision call sends zdr and data_collection deny", async () => {
  const seen = [];
  const real = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    seen.push({ url, body: JSON.parse(init.body) });
    return new Response(JSON.stringify({ model: "m", answers: { q: { choice: "none" } } }), { status: 200 });
  };
  try {
    const res = await askDecisionModel(cfg, request);
    assert.equal(res.model, "m");
  } finally {
    globalThis.fetch = real;
  }
  assert.equal(seen.length, 1);
  assert.deepEqual(seen[0].body.provider, { zdr: true, data_collection: "deny" });
  assert.deepEqual(seen[0].body.state, request.state);
  assert.equal(seen[0].body.model, "m");
  assert.ok(Object.isFrozen(DECISION_PROVIDER));
});

test("a refused zero-retention call throws (no answer), it does not retry without zdr", async () => {
  let calls = 0;
  const real = globalThis.fetch;
  globalThis.fetch = async () => {
    calls++;
    return new Response(JSON.stringify({ error: { message: "No endpoints found matching your data policy (Zero data retention)" } }), { status: 404 });
  };
  try {
    await assert.rejects(askDecisionModel(cfg, request), /decision model 404/);
  } finally {
    globalThis.fetch = real;
  }
  assert.equal(calls, 1);
});

test("not configured: no call", async () => {
  assert.equal(await askDecisionModel({ ...cfg, key: "" }, request), null);
});
