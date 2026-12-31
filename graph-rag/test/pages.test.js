// The graph pages' door (pages.js): only the sign-in proxy says who a person is, only listed routes are behind it, and an
// agent's credential opens nothing. Over real HTTP, with the real identity code (scope.js) and a small API behind it.
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import http from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import express from "express";
import { signAssertion } from "../src/assertion.js";
import { createPages, pageRoute, proxySecret } from "../src/pages.js";

const SECRET = "p".repeat(48);
const KEY = "s".repeat(64);
const dir = mkdtempSync(path.join(tmpdir(), "pages-"));
writeFileSync(path.join(dir, "index.html"), "<title>graph</title>");
const tokens = path.join(dir, "token-map.json");
writeFileSync(tokens, JSON.stringify({ tokens: [
  { token: "alice-token", user: "alice", signingKey: KEY, caps: { read: true, write: "queued" }, positions: [] },
  { token: "admin-token", user: "admin", signingKey: "t".repeat(64), caps: { read: true, write: "direct", approve: true, raw: true }, positions: [] },
  { token: "gone-token", user: "gone", caps: { read: false, write: "deny" }, positions: [] },
] }));
process.env.TOKEN_MAP_PATH = tokens;
const scope = await import("../src/scope.js");
scope.loadTokenMap();

const api = express();
api.use(express.json());
const answer = (req, res) => res.json({ user: scope.identityOf(req)?.user ?? null, approve: scope.identityOf(req)?.caps.approve ?? null, body: req.body ?? null });
api.use("/api", answer);
api.use("/mcp", answer);

let secret = SECRET;
const servers = [];
let pages;
let direct;
const listen = (app) => new Promise((r) => { const s = app.listen(0, "127.0.0.1", () => (servers.push(s), r(s.address().port))); });
before(async () => {
  pages = await listen(createPages({ api, actAs: scope.actAs, personNamed: scope.personNamed, secret: () => secret, dir }));
  direct = await listen(api);
});
after(() => servers.forEach((s) => s.close()));

/** raw, so a header can be sent twice */
const call = (port, p, { method = "GET", headers = {}, body } = {}) =>
  new Promise((resolve, reject) => {
    const req = http.request({ host: "127.0.0.1", port, path: p, method, headers }, (res) => {
      let t = "";
      res.on("data", (c) => (t += c)).on("end", () => resolve({ status: res.statusCode, headers: res.headers, text: t, json: (() => { try { return JSON.parse(t); } catch { return null; } })() }));
    });
    req.on("error", reject);
    req.end(body === undefined ? undefined : JSON.stringify(body));
  });
const as = (name, more = {}) => ({ "x-gw-pages-proxy": SECRET, "x-authentik-username": name, ...more });
const change = { "x-graph-page": "1", "content-type": "application/json" };

test("the signed-in person, as the proxy names them, has their own identity", async () => {
  assert.equal((await call(pages, "/graph/api/me", { headers: as("alice") })).json.user, "alice");
  assert.deepEqual((await call(pages, "/graph/api/queue/x/approve", { method: "POST", headers: as("admin", change), body: { a: 1 } })).json, { user: "admin", approve: true, body: { a: 1 } });
  assert.match((await call(pages, "/graph/", { headers: as("alice") })).text, /<title>graph/);
  assert.equal((await call(pages, "/graph", { headers: as("alice") })).headers.location, "/graph/");
});

test("the name without the proxy's secret, with a wrong one, twice, or unknown is refused, the page itself included", async () => {
  const refused = [
    [401, { "x-authentik-username": "admin" }],
    [401, { "x-gw-pages-proxy": "wrong", "x-authentik-username": "admin" }],
    [401, { "x-gw-pages-proxy": [SECRET, SECRET], "x-authentik-username": "admin" }],
    [401, { "x-gw-pages-proxy": SECRET }],
    [401, { "x-gw-pages-proxy": SECRET, "x-authentik-username": ["alice", "admin"] }],
    [403, as("nobody")],
    [403, as("Admin")],
    [403, as("gone")],
  ];
  for (const [status, headers] of refused) for (const p of ["/graph/api/me", "/graph/"]) assert.equal((await call(pages, p, { headers })).status, status, JSON.stringify(headers).slice(0, 80));
});

test("no secret configured: closed for everyone", async () => {
  secret = null;
  assert.equal((await call(pages, "/graph/api/me", { headers: as("admin") })).status, 503);
  secret = SECRET;
  assert.equal(proxySecret("/nowhere"), null);
  assert.equal(proxySecret("", "short"), null);
  assert.equal(proxySecret("", ` ${SECRET}\n`), SECRET);
});

test("an agent's credential opens nothing here, and beside a signed-in person it changes nothing", async () => {
  const agent = `Bearer ${signAssertion(KEY, { sub: "alice", agent: "a1", profile: "default", iat: 1 })}`;
  assert.equal((await call(pages, "/graph/api/queue", { headers: { authorization: agent } })).status, 401);
  assert.equal((await call(pages, "/graph/api/queue", { headers: { authorization: "Bearer admin-token" } })).status, 401);
  assert.equal((await call(pages, "/graph/api/me", { headers: as("alice", { authorization: "Bearer admin-token" }) })).json.user, "alice");
});

test("on the port agents use, the proxy's headers mean nothing", async () => {
  assert.equal((await call(direct, "/api/me", { headers: as("admin") })).json.user, null);
  const agent = `Bearer ${signAssertion(KEY, { sub: "alice", agent: "a1", profile: "default", iat: 1 })}`;
  const r = await call(direct, "/api/me", { headers: as("admin", { authorization: agent }) });
  assert.deepEqual([r.json.user, r.json.approve], ["alice/agent:a1", false]);
});

test("only the pages' own routes are there: never the agents' endpoint, the pool's drive or a path that climbs", async () => {
  for (const [m, p] of [["POST", "/mcp"], ["POST", "/graph/mcp"], ["POST", "/graph/api/worker/threads/claim"], ["GET", "/graph/api/sources/guard"], ["GET", "/graph/api/classes/../sources/guard"], ["GET", "/graph/api/grants/proposals%2Fx"], ["DELETE", "/graph/api/policy"], ["GET", "/api/me"]])
    assert.equal((await call(pages, p, { method: m, headers: as("admin", change), ...(m === "POST" ? { body: {} } : {}) })).status, 404, `${m} ${p}`);
  assert.equal(pageRoute("POST", "/api/classes/Customer%20Part/corrections"), true);
  assert.equal(pageRoute("HEAD", "/api/me"), false);
});

test("a change comes from the pages themselves, not from a form on another site", async () => {
  const post = (headers) => call(pages, "/graph/api/grants", { method: "POST", headers: as("admin", headers), body: {} });
  assert.equal((await post(change)).status, 200);
  assert.equal((await post({ "content-type": "application/json" })).status, 403);
  assert.equal((await post({ "x-graph-page": "1", "content-type": "text/plain" })).status, 403);
  assert.equal((await post({ ...change, "sec-fetch-site": "same-site" })).status, 403);
  assert.equal((await post({ ...change, "sec-fetch-site": "same-origin" })).status, 200);
});
