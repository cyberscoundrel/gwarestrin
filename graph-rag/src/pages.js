/**
 * graph-rag's own pages: approvals, shared access, where a person's agents stand, the graph worker and the organization's
 * settings, for a signed-in person. They are served on a port of their own, under /graph, and only to the sign-in proxy.
 *
 * Who the person is: the proxy (traefik with authentik's forward auth) sets x-authentik-username, as it does for the
 * workspaces, after dropping whatever a client sent. On this port that header counts only beside the proxy's own secret
 * (x-gw-pages-proxy), which the proxy adds and nobody else holds: another container on the network can reach the port and
 * send any name. No secret configured = the pages are closed. A credential in Authorization is ignored here, so an
 * agent's never opens them; and on the port agents and workspaces use (/mcp, /api) both headers mean nothing.
 *
 * The person then has exactly the identity their token-map entry gives them, for the API routes listed below and no
 * others: never /mcp.
 */
import { createHash, timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";
import express from "express";

export const PROXY_HEADER = "x-gw-pages-proxy";
export const USER_HEADER = "x-authentik-username";
/** what the pages send with every change: a form or image on another site can't */
export const PAGE_HEADER = "x-graph-page";

const ONE = "[^/]+";
/** what a page may ask for, by method (paths under /graph) */
const ROUTES = {
  GET: ["me", "queue", "positions", "placements", "policy", "pruned", "grants", "grants/proposals", "entities", "worker", "worker/host", "worker/models", "worker/threads", "worker/proposals", "connect-passes", "classes/tree", "classes/discovery", "classes/analysis", "explore/classes", "explore/search", "explore/open", "explore/expand"],
  POST: [`queue/${ONE}/approve`, `queue/${ONE}/reject`, "grants", `grants/${ONE}/revoke`, `grants/proposals/${ONE}/confirm`, `grants/proposals/${ONE}/decline`, "pruned/run", "worker/survey", `worker/proposals/${ONE}`, `connect-passes/${ONE}/undo`, "classes/discovery", `classes/discovery/${ONE}/explore`, "classes/analysis", `classes/${ONE}/corrections`],
  PUT: [`placements/${ONE}`, "policy", "worker"],
};
const PATTERNS = Object.fromEntries(Object.entries(ROUTES).map(([m, list]) => [m, new RegExp(`^/api/(?:${list.join("|")})$`)]));
export const pageRoute = (method, path) => PATTERNS[method]?.test(path) ?? false;

const digest = (s) => createHash("sha256").update(String(s)).digest();

/** the pages' proxy secret, read at each request (a rotated file needs no restart); null = none */
export function proxySecret(file, value = "") {
  let s = value;
  if (!s && file) {
    try {
      s = readFileSync(file, "utf8");
    } catch {
      return null;
    }
  }
  s = s.trim();
  return s.length >= 32 ? s : null;
}

/** every value a request carried for a header (Node joins repeated ones with a comma, which could read as one name) */
const valuesOf = (req, name) => {
  const out = [];
  for (let i = 0; i < req.rawHeaders.length; i += 2) if (req.rawHeaders[i].toLowerCase() === name) out.push(req.rawHeaders[i + 1]);
  return out;
};

/** the signed-in person's name as the proxy gave it: { name }, or { refused: status, error } */
export function signedIn(req, secret) {
  if (!secret) return { refused: 503, error: "the graph pages aren't set up: no proxy secret" };
  const given = valuesOf(req, PROXY_HEADER);
  if (given.length !== 1 || !timingSafeEqual(digest(given[0]), digest(secret))) return { refused: 401, error: "sign in first: the graph pages are reached through the organization's sign-in" };
  const names = valuesOf(req, USER_HEADER);
  if (names.length !== 1 || !names[0].trim()) return { refused: 401, error: "sign in first" };
  return { name: names[0].trim() };
}

/**
 * `api`: graph-rag's express app; `actAs(req, identity)`: makes the api take this request as that person's (scope.js);
 * `personNamed(name)`: their identity, or null; `secret()`; `dir`: the built pages.
 */
export function createPages({ api, actAs, personNamed, secret, dir }) {
  const app = express();
  app.disable("x-powered-by");
  app.get("/health", (_req, res) => res.json({ ok: true, open: Boolean(secret()) }));
  app.use((req, res, next) => {
    res.set({ "x-frame-options": "DENY", "x-content-type-options": "nosniff", "referrer-policy": "same-origin", "content-security-policy": "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'" });
    const who = signedIn(req, secret());
    if (who.refused) return res.status(who.refused).json({ error: who.error });
    const person = personNamed(who.name);
    if (!person || person.caps.read !== true) return res.status(403).json({ error: `${who.name} has no access to the knowledge graph` });
    delete req.headers.authorization;
    actAs(req, person);
    next();
  });
  app.get("/graph", (req, res, next) => (req.path === "/graph" ? res.redirect(308, "/graph/") : next()));
  app.use("/graph", (req, res, next) => {
    if (!req.path.startsWith("/api/")) return next();
    if (!pageRoute(req.method, req.path)) return res.status(404).json({ error: "no such page route" });
    if (req.method !== "GET") {
      const site = req.headers["sec-fetch-site"];
      if (req.headers[PAGE_HEADER] !== "1" || (site && site !== "same-origin") || !/^application\/json\b/i.test(req.headers["content-type"] ?? "")) return res.status(403).json({ error: "changes are made from the graph pages themselves" });
    }
    res.set("cache-control", "no-store");
    api(req, res, next);
  });
  app.use("/graph", express.static(dir, { index: "index.html", redirect: false, setHeaders: (res, file) => res.set("cache-control", file.includes("/assets/") ? "public, max-age=31536000, immutable" : "no-store") }));
  app.use((_req, res) => res.status(404).json({ error: "not found" }));
  return app;
}
