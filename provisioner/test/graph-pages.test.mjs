import assert from "node:assert/strict";
import { test } from "node:test";
import { graphCredential, graphPagesRoutes } from "../graph-pages.mjs";

const secret = "ab".repeat(32);

test("every workspace host gets /graph behind the sign-in, then the proxy's own header", () => {
  const out = graphPagesRoutes(new Set(["bob", "admin"]), { domain: "gw.home", secret });
  assert.ok(out.indexOf("gw-admin-graph") < out.indexOf("gw-bob-graph"));
  assert.ok(out.includes('rule: "Host(`bob.gw.home`) && PathPrefix(`/graph`)"'));
  // sign-in first: nothing passes to the pages without it
  assert.equal(out.split("middlewares: [gw-forward-auth, gw-graph-pages]").length - 1, 2);
  assert.ok(out.includes('url: "http://graph-rag:8001"'));
  assert.ok(out.includes(`X-Gw-Pages-Proxy: "${secret}"`));
});

test("no routes are written without a real secret", () => {
  assert.throws(() => graphPagesRoutes(["a"], { domain: "d", secret: "" }));
  assert.throws(() => graphPagesRoutes(["a"], { domain: "d", secret: 'x"\nmiddlewares: []' }));
});

test("a workspace is given a key to sign with, not the person's token", () => {
  assert.deepEqual(graphCredential("k"), { url: "http://graph-rag:8000", signingKey: "k" });
});
