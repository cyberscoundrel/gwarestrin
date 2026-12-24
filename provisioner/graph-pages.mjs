// How a signed-in person reaches the graph service's own pages: /graph on their workspace's host, through the
// same sign-in as the workspace, to the pages port (never the port agents and workspaces use). The proxy proves
// itself with a secret header; without it graph-rag believes no name (graph-rag/src/pages.js).

export const PAGES_HEADER = "X-Gw-Pages-Proxy";

const router = (name, domain) => [
  `    gw-${name}-graph:`,
  `      rule: "Host(\`${name}.${domain}\`) && PathPrefix(\`/graph\`)"`,
  // above the workspace's own router, below the sign-in outpost's (100)
  "      priority: 90",
  "      service: gw-graph-pages",
  "      middlewares: [gw-forward-auth, gw-graph-pages]",
];

/** traefik's dynamic file for the pages, one router per workspace host */
export function graphPagesRoutes(names, { domain, secret, backend = "http://graph-rag:8001" }) {
  if (!/^[a-f0-9]{64,}$/.test(secret ?? "")) throw new Error("the pages secret is missing or malformed");
  return [
    "# The graph service's pages: MANAGED by the provisioner, holds a secret. Edits are overwritten.",
    "http:",
    "  routers:",
    ...[...names].sort().flatMap((name) => router(name, domain)),
    "  services:",
    "    gw-graph-pages:",
    "      loadBalancer:",
    `        servers: [{url: "${backend}"}]`,
    "  middlewares:",
    "    gw-graph-pages:",
    "      headers:",
    "        customRequestHeaders:",
    `          ${PAGES_HEADER}: "${secret}"`,
    "",
  ].join("\n");
}

/** what a workspace gets for the graph service: where it is and the key it signs its agents' assertions with */
export const graphCredential = (signingKey, url = "http://graph-rag:8000") => ({ url, signingKey });
