import { Type, type Static } from "typebox";

/**
 * MCP server definition — mirrors pi-mcp-adapter's `ServerEntry` (mcpServers
 * map values in .mcp.json) plus gwarestrin metadata (`description`).
 * Exactly one transport must be set: `command` (stdio) or `url` (http).
 */
export const mcpServerDefSchema = Type.Object(
  {
    // stdio transport
    command: Type.Optional(Type.String({ minLength: 1 })),
    args: Type.Optional(Type.Array(Type.String())),
    env: Type.Optional(Type.Record(Type.String(), Type.String())),
    cwd: Type.Optional(Type.String()),
    // http transport
    url: Type.Optional(Type.String({ minLength: 1 })),
    headers: Type.Optional(Type.Record(Type.String(), Type.String())),
    auth: Type.Optional(Type.Union([Type.Literal("oauth"), Type.Literal("bearer"), Type.Literal(false)])),
    /**
     * the workspace credential this server takes (instance metadata values.credentials.<name>): the person's own
     * bearer token, or a key this workspace signs an assertion of the asking agent with (server mcp/credentials.ts)
     */
    credential: Type.Optional(Type.String({ pattern: "^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$" })),
    /** env var name holding the bearer token (resolved in the pi child env) */
    bearerTokenEnv: Type.Optional(Type.String()),
    // gwarestrin metadata (stripped when generating .mcp.json)
    description: Type.Optional(Type.String()),
    /** the server's own page for people: http(s), or a path on this host; ${instance.name} and the like are filled in */
    page: Type.Optional(Type.String({ pattern: "^(https?://|/(?!/))", maxLength: 500 })),
    /** the tools that only read, for the briefing step, which only reads; unset = the server's own read-only hints */
    readTools: Type.Optional(Type.Array(Type.String({ minLength: 1, maxLength: 120 }), { maxItems: 64 })),
    /** adapter-native per-server kill switch */
    disabled: Type.Optional(Type.Boolean()),
  },
  { additionalProperties: false },
);

export type McpServerDef = Static<typeof mcpServerDefSchema>;

export type McpRegistry = Record<string, McpServerDef>;

export function validateMcpServerDef(def: McpServerDef): string | null {
  const hasCommand = typeof def.command === "string" && def.command.length > 0;
  const hasUrl = typeof def.url === "string" && def.url.length > 0;
  if (hasCommand === hasUrl) return "exactly one of command (stdio) or url (http) is required";
  if (hasCommand && def.headers) return "headers only apply to url transport";
  if (hasCommand && def.credential) return "credential only applies to url transport";
  if (hasUrl && (def.args || def.env || def.cwd)) return "args/env/cwd only apply to command transport";
  return null;
}

/** an entry as the MCP adapter takes it */
export type McpAdapterDef = Omit<McpServerDef, "description" | "readTools" | "credential" | "page">;

/** subset of the registry for one agent, with gwarestrin-only keys stripped */
export function mcpSubset(registry: McpRegistry, names: string[]): Record<string, McpAdapterDef> {
  const out: Record<string, McpAdapterDef> = {};
  for (const name of names) {
    const def = registry[name];
    if (!def) continue; // unknown names ignored (e.g. after registry delete)
    const { description: _meta, readTools: _read, credential: _credential, page: _page, ...adapterDef } = def;
    out[name] = adapterDef;
  }
  return out;
}
