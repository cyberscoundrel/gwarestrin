/**
 * The MCP servers an agent has, as this workspace gives them to it: only allowed ones, credentials filled in from the
 * instance metadata, and an entry whose credentials can't be filled in left out (fail closed). The agent's own config,
 * its standing instructions and its briefing all start from this.
 */
import type { AgentRecord, McpAdapterDef, McpRegistry } from "@gwarestrin/shared";
import { mcpSubset } from "@gwarestrin/shared";
import { applyInstanceSubstitution, getInstanceMetadata } from "../instance/metadata.js";
import { mcpAllowed } from "../instance/settings.js";
import { scoped } from "../util/log.js";
import { McpHttpClient } from "./client.js";
import { bearerFor, credentialEnv } from "./credentials.js";

const log = scoped("mcp-attached");

export interface AttachedServer {
  name: string;
  /** the adapter's entry: credentials by env name only */
  def: McpAdapterDef;
  /** the bearer behind that env name, for calls this server makes for the agent */
  bearer?: string | undefined;
  /** tools the entry says only read */
  readTools?: string[] | undefined;
}

export function attachedServers(registry: McpRegistry, agent: Pick<AgentRecord, "id" | "name" | "profileId" | "mcpServers">): AttachedServer[] {
  const out: AttachedServer[] = [];
  const metadata = getInstanceMetadata();
  for (const [name, entry] of Object.entries(mcpSubset(registry, agent.mcpServers.filter((n) => mcpAllowed(n))))) {
    const def = applyInstanceSubstitution(entry, metadata);
    if (!def) {
      log.warn(`mcp server ${name} omitted for ${agent.name}: unresolvable instance references`);
      continue;
    }
    const full = registry[name]!;
    const readTools = full.readTools ? { readTools: full.readTools } : {};
    if (!full.credential || !metadata) {
      const bearer = def.auth === "bearer" && def.bearerTokenEnv ? process.env[def.bearerTokenEnv] : undefined;
      out.push({ name, def, ...(bearer ? { bearer } : {}), ...readTools });
      continue;
    }
    const bearer = bearerFor(full, agent, metadata);
    if (!bearer) {
      log.warn(`mcp server ${name} omitted for ${agent.name}: this workspace has no credential "${full.credential}" for ${def.url}`);
      continue;
    }
    out.push({ name, def: { ...def, auth: "bearer", bearerTokenEnv: credentialEnv(name) }, bearer, ...readTools });
  }
  return out;
}

export const clientFor = (server: AttachedServer, timeoutMs?: number): McpHttpClient =>
  new McpHttpClient(server.def.url!, { bearer: server.bearer, headers: server.def.headers, timeoutMs });

const MAX_INSTRUCTIONS = 12_000;

/** what a server says about using it (its MCP initialize answer); null when it says nothing or can't be asked */
export async function serverInstructions(server: AttachedServer): Promise<string | null> {
  if (!server.def.url || server.def.disabled) return null;
  try {
    const text = (await clientFor(server, 8_000).instructions())?.trim();
    if (!text) return null;
    if (text.length <= MAX_INSTRUCTIONS) return text;
    log.warn(`${server.name}: its instructions are ${text.length} characters; only the first ${MAX_INSTRUCTIONS} are used`);
    return text.slice(0, MAX_INSTRUCTIONS);
  } catch (err) {
    log.warn(`${server.name}: no instructions, it can't be asked (${err instanceof Error ? err.message : String(err)})`);
    return null;
  }
}
