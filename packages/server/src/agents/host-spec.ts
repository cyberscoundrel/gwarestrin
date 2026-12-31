import { chmodSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

/**
 * What another service asked for when it made an agent through the agent-host API (http/agent-host.ts): the whole
 * standing instructions, the MCP servers with this agent's own credentials, and what the agent may use. Kept beside
 * the agent's files (outside its workspace and home, mode 0600) and never on the agent's record, which the API that
 * people's browsers read returns whole. Deleted with the agent's directory.
 */
export interface HostSpec {
  /** the agent's standing instructions, word for word: nothing of this server's own is added */
  instructions: string;
  mcpServers: Record<string, HostMcpServer>;
  /** pi's tool allowlist; unset = pi's own */
  tools?: string[] | undefined;
  /** false = the MCP adapter's scripting tool is off */
  scripting?: boolean | undefined;
}

export interface HostMcpServer {
  url: string;
  headers?: Record<string, string> | undefined;
}

/** `root` is the agent's directory (scaffold.ts dirsFor) */
const fileOf = (root: string): string => path.join(root, "host-spec.json");

export function writeHostSpec(root: string, spec: HostSpec): void {
  const file = fileOf(root);
  mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp`;
  writeFileSync(tmp, JSON.stringify(spec), { encoding: "utf8", mode: 0o600 });
  chmodSync(tmp, 0o600);
  renameSync(tmp, file);
}

/** the credentials go with the agent, even when its conversation is kept on disk */
export const removeHostSpec = (root: string): void => rmSync(fileOf(root), { force: true });

/** throws when the file is missing or unreadable: an agent never starts without what it was made with */
export function readHostSpec(root: string): HostSpec {
  try {
    return JSON.parse(readFileSync(fileOf(root), "utf8")) as HostSpec;
  } catch {
    throw new Error("this agent's setup is missing: the service that made it has to make it again");
  }
}

const authorizationOf = (headers: Record<string, string> | undefined): string | undefined =>
  Object.entries(headers ?? {}).find(([k]) => k.toLowerCase() === "authorization")?.[1];

/** the bearer token among a server's headers, if that is how it authenticates */
export const bearerOf = (server: HostMcpServer): string | undefined => /^Bearer\s+(\S+)$/i.exec(authorizationOf(server.headers)?.trim() ?? "")?.[1];

/** an Authorization header that isn't a bearer token would have to be written into the agent's files: refused */
export const badAuthorization = (server: HostMcpServer): boolean => authorizationOf(server.headers) !== undefined && !bearerOf(server);

/** the env name a server's bearer token goes by (a reference only: the value never enters the sandbox) */
export const hostedTokenEnv = (server: string): string => `HOSTED_MCP_${server.replace(/[^a-zA-Z0-9]+/g, "_").toUpperCase()}_TOKEN`;

/** the servers as the MCP adapter's config: a bearer token by env reference, other headers as given */
export function hostedMcpConfig(spec: HostSpec, allowed: (name: string) => boolean): Record<string, { url: string; headers?: Record<string, string>; auth?: "bearer"; bearerTokenEnv?: string }> {
  const out: ReturnType<typeof hostedMcpConfig> = {};
  for (const [name, server] of Object.entries(spec.mcpServers)) {
    if (!allowed(name)) continue;
    const rest = Object.fromEntries(Object.entries(server.headers ?? {}).filter(([k]) => k.toLowerCase() !== "authorization"));
    out[name] = {
      url: server.url,
      ...(Object.keys(rest).length ? { headers: rest } : {}),
      ...(bearerOf(server) ? { auth: "bearer" as const, bearerTokenEnv: hostedTokenEnv(name) } : {}),
    };
  }
  return out;
}

/** each server's bearer token by its env name */
export function hostedSecrets(spec: HostSpec): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [name, server] of Object.entries(spec.mcpServers)) {
    const token = bearerOf(server);
    if (token) out[hostedTokenEnv(name)] = token;
  }
  return out;
}
