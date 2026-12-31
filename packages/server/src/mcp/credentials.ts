/**
 * What an MCP server takes from this workspace. A server entry names a credential; the instance metadata holds it
 * (values.credentials.<name>, written by the infrastructure, never by an agent or in this app):
 *
 *   { url, token }        the person's own bearer token for that server
 *   { url, signingKey }   a key this workspace signs with, saying which of its agents is asking:
 *                         gwas1.<base64url({sub, agent, profile, iat})>.<base64url(HMAC-SHA256(key, "gwas1." + body))>
 *
 * An assertion names the person (this instance), the agent and its profile, and nothing else: what that agent may do
 * or see is the server's own to decide. A credential goes only to the origin it was issued for, so an entry edited to
 * point elsewhere gets none.
 */
import { createHash, createHmac } from "node:crypto";
import type { AgentRecord, InstanceMetadata, McpRegistry, McpServerDef } from "@gwarestrin/shared";
import { getInstanceMetadata } from "../instance/metadata.js";

interface ServerCredential {
  url?: unknown;
  token?: unknown;
  signingKey?: unknown;
}

const originOf = (url: unknown): string | null => {
  try {
    return new URL(String(url)).origin;
  } catch {
    return null;
  }
};

/** the env name a server's bearer goes by: a reference only, and no two servers share one */
export function credentialEnv(server: string): string {
  const id = createHash("sha256").update(server).digest("hex").slice(0, 6).toUpperCase();
  return `MCP_${server.replace(/[^a-zA-Z0-9]+/g, "_").toUpperCase()}_${id}_TOKEN`;
}

export function signAssertion(key: string, claims: { sub: string; agent: string; profile: string }, now = Date.now()): string {
  const body = Buffer.from(JSON.stringify({ ...claims, iat: Math.floor(now / 1000) })).toString("base64url");
  return `gwas1.${body}.${createHmac("sha256", key).update(`gwas1.${body}`).digest("base64url")}`;
}

/** the bearer this agent uses at this server: null = the entry names a credential this workspace doesn't have for it */
export function bearerFor(
  def: Pick<McpServerDef, "credential" | "url">,
  agent: Pick<AgentRecord, "id" | "profileId">,
  metadata: InstanceMetadata | undefined = getInstanceMetadata(),
  now = Date.now(),
): string | null {
  const all = (metadata?.values as { credentials?: Record<string, ServerCredential> } | undefined)?.credentials ?? {};
  const own = def.credential && Object.hasOwn(all, def.credential) ? all[def.credential] : undefined;
  const origin = originOf(def.url);
  if (!metadata || !own || !origin || origin !== originOf(own.url)) return null;
  if (typeof own.signingKey === "string" && own.signingKey) return signAssertion(own.signingKey, { sub: metadata.instance.name, agent: agent.id, profile: agent.profileId ?? "default" }, now);
  return typeof own.token === "string" && own.token ? own.token : null;
}

/** each attached server's bearer by its env name, for the agent's process or sandbox */
export function bearersOf(servers: McpRegistry, agent: Pick<AgentRecord, "id" | "profileId" | "mcpServers">): Record<string, string> {
  const out: Record<string, string> = {};
  for (const name of agent.mcpServers) {
    const def = servers[name];
    const bearer = def?.credential ? bearerFor(def, agent) : null;
    if (bearer) out[credentialEnv(name)] = bearer;
  }
  return out;
}
