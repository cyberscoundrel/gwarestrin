import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { createAgentHost, hostToken } from "../src/agent-host.js";

const TOKEN = "t".repeat(40);
async function serve(t, answer) {
  const seen = [];
  const server = createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      seen.push([req.method, req.url, req.headers.authorization, body ? JSON.parse(body) : null]);
      const [status, json] = answer(req.method, req.url, seen.length);
      res.writeHead(status, { "content-type": "application/json" }).end(json === undefined ? "" : JSON.stringify(json));
    });
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  t.after(() => server.close());
  return { seen, url: `http://127.0.0.1:${server.address().port}` };
}

test("a turn is sent once and waited for over as many polls as it takes", async (t) => {
  let polls = 0;
  const { seen, url } = await serve(t, (m, u) => {
    if (m === "POST") return [202, { turn: "t1", state: "running" }];
    if (u.includes("/turn")) return ++polls === 2 ? [502, { error: "bad gateway" }] : polls < 4 ? [200, { turn: "t1", state: "running" }] : [200, { turn: "t1", state: "ended", text: "Filed.", reason: "done", detail: null }];
  });
  const host = createAgentHost({ url, token: () => TOKEN, retryMs: 1 });
  assert.deepEqual(await host.turn("a1", "The brief", { timeoutMs: 60_000, repeatLimit: 20 }), { text: "Filed.", reason: "done", detail: null });
  assert.deepEqual(seen[0], ["POST", "/api/agent-host/agents/a1/messages", `Bearer ${TOKEN}`, { message: "The brief", timeoutMs: 60_000, repeatLimit: 20 }]);
  assert.equal(seen.filter(([m]) => m === "POST").length, 1);
});

test("a host that restarted, or stays unreachable, loses the turn; a refusal is an error with its status", async (t) => {
  const gone = await serve(t, (m) => (m === "POST" ? [202, { turn: "t1" }] : [404, { error: "no turn here" }]));
  assert.equal((await createAgentHost({ url: gone.url, token: () => TOKEN }).turn("a1", "x", { timeoutMs: 1000 })).reason, "lost");
  const down = await serve(t, (m) => (m === "POST" ? [202, { turn: "t1" }] : [503, {}]));
  assert.equal((await createAgentHost({ url: down.url, token: () => TOKEN, retryMs: 5, unreachableMs: 20 }).turn("a1", "x", { timeoutMs: 1000 })).reason, "lost");
  const no = await serve(t, () => [401, { error: "unauthenticated" }]);
  await assert.rejects(createAgentHost({ url: no.url, token: () => TOKEN }).state(), (e) => e.status === 401 && !e.message.includes(TOKEN));
  assert.equal(await createAgentHost({ url: gone.url, token: () => TOKEN }).get("a1"), null);
});

test("no address or no token: not configured, and nothing is sent", async () => {
  assert.equal(createAgentHost({ url: "", token: () => TOKEN }).configured(), false);
  const h = createAgentHost({ url: "http://127.0.0.1:1", token: () => null });
  assert.equal(h.configured(), false);
  await assert.rejects(h.state(), /no agent host is configured/);
});

test("the token: from the environment or its file, trimmed; a missing file or a short one is none", () => {
  const file = path.join(mkdtempSync(path.join(tmpdir(), "gr-host-")), "token");
  assert.equal(hostToken({ file }), null);
  writeFileSync(file, `${TOKEN}\n`);
  assert.equal(hostToken({ file }), TOKEN);
  assert.equal(hostToken({ value: "short" }), null);
});
