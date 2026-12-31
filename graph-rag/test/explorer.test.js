// Who the explorer's routes answer (explorer.js): a signed-in person, and only to be read. What they answer: explorer.db.test.js.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import express from "express";
import { registerExplorerRoutes } from "../src/explorer.js";
import { pageRoute } from "../src/pages.js";
import { actAs } from "../src/scope.js";

const PATHS = ["classes", "search", "open", "expand"];
const person = { user: "bob", positions: [], caps: { read: true, write: "queued" } };
let who = null;
let server;
let base;
before(async () => {
  const app = express();
  app.use((req, _res, next) => (who && actAs(req, who), next()));
  registerExplorerRoutes(app);
  await new Promise((r) => (server = app.listen(0, "127.0.0.1", r)));
  base = `http://127.0.0.1:${server.address().port}/api/explore/`;
});
after(() => server.close());
const status = async (path, identity) => ((who = identity), (await fetch(base + path)).status);

test("nobody, an agent, one of graph-rag's own agents, or a person without read: refused before anything is read", async () => {
  for (const p of PATHS) {
    assert.equal(await status(p, null), 401);
    assert.equal(await status(p, { ...person, user: "bob/agent:a1", agent: "a1" }), 403);
    assert.equal(await status(p, { ...person, role: { kind: "master" } }), 403);
    assert.equal(await status(p, { ...person, caps: { read: false } }), 403);
  }
});

test("the pages let these four be read, and nothing be sent to them", () => {
  for (const p of PATHS) {
    assert.equal(pageRoute("GET", `/api/explore/${p}`), true);
    for (const m of ["POST", "PUT", "DELETE"]) assert.equal(pageRoute(m, `/api/explore/${p}`), false);
  }
  assert.equal(pageRoute("GET", "/api/explore/raw"), false);
});
