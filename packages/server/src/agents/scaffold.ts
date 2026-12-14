import { mkdir, rm, writeFile } from "node:fs/promises";
import { mcpAllowed } from "../instance/settings.js";
import path from "node:path";
import type { AgentRecord } from "@gwarestrin/shared";
import { mcpSubset } from "@gwarestrin/shared";
import { applyInstanceSubstitution, getInstanceMetadata } from "../instance/metadata.js";
import type { McpRegistryStore } from "../mcp/registry-store.js";
import type { ProviderRegistry } from "../providers/registry.js";
import { buildGeneratedProviders, generatedProvidersPath, writeGeneratedProviders } from "../providers/generate.js";
import { scoped } from "../util/log.js";
import { graphTokenFor } from "./graph-token.js";
import { connectionDigest, readTools } from "./connection-digest.js";
import { buildStandingInstructions } from "./standing-instructions.js";

/** read by the graph-context extension at every turn */
export const STANDING_INSTRUCTIONS_FILE = "standing-instructions.md";
import { agentDir } from "./store.js";

const log = scoped("scaffold");

/** the knowledge graph's tool connection */
export const GRAPH_MCP = "graph-rag";

/**
 * pi's tools for a graph worker agent: reading files and the MCP tools (the
 * graph in full; a liaison or handler also other connections' read tools). No
 * shell, no writing files: nothing to reach a connection around its read-only list.
 */
export const WORKER_TOOLS = ["read", "mcp"];

export interface AgentDirs {
  root: string;
  workspace: string;
  home: string;
  sessions: string;
}

export function dirsFor(stateDir: string, agent: AgentRecord): AgentDirs {
  const root = agentDir(stateDir, agent.id);
  return {
    root,
    workspace: path.join(root, "workspace"),
    home: path.join(root, "home"),
    sessions: path.join(root, "sessions"),
  };
}

/**
 * Create/refresh the per-agent on-disk layout:
 *   workspace/          <- pi cwd + VM /workspace mount + .mcp.json (M5)
 *   home/               <- $PI_CODING_AGENT_DIR (settings.json, providers.gen.json)
 *   sessions/           <- pi --session-dir
 * Plus instance-level options:
 *   shared-tools mount  <- profile-driven /tools mount (stateDir/shared-tools)
 */
export async function scaffoldAgent(
  stateDir: string,
  agent: AgentRecord,
  registry: ProviderRegistry,
  extensionsRoot: string,
  mcpRegistry?: McpRegistryStore,
  instanceOpts?: {
    sharedTools?: { enabled: boolean; hostDir: string };
    profileInstructions?: string | undefined;
    /** under the Graph worker profile: read-only everywhere but the graph (see WORKER_TOOLS) */
    graphWorker?: boolean | undefined;
  },
): Promise<AgentDirs> {
  const dirs = dirsFor(stateDir, agent);
  await Promise.all([
    mkdir(dirs.workspace, { recursive: true }),
    mkdir(dirs.home, { recursive: true }),
    mkdir(dirs.sessions, { recursive: true }),
    ...(instanceOpts?.sharedTools?.enabled ? [mkdir(instanceOpts.sharedTools.hostDir, { recursive: true })] : []),
  ]);

  // pi settings: no ambient discovery; defaults from agent record
  const settings: Record<string, unknown> = {
    defaultProjectTrust: "never",
    quietStartup: true,
    enableInstallTelemetry: false,
  };
  if (agent.model) {
    settings.defaultProvider = agent.model.provider;
    settings.defaultModel = agent.model.modelId;
  } else {
    const gen = buildGeneratedProviders(registry, agent.providers);
    if (gen.defaultProvider) settings.defaultProvider = gen.defaultProvider;
    if (gen.defaultModel) settings.defaultModel = gen.defaultModel;
  }
  if (agent.enabledModels?.length) settings.enabledModels = agent.enabledModels;
  await writeFile(path.join(dirs.home, "settings.json"), JSON.stringify(settings, null, 2) + "\n", "utf8");

  // keyless provider catalogue for provider-bridge
  const gen = buildGeneratedProviders(registry, agent.providers);
  await writeGeneratedProviders(generatedProvidersPath(dirs.home), gen);

  // gondolin-vm extension config (no secret values — env-resolved)
  const sharedTools = instanceOpts?.sharedTools;
  const agentConfig = {
    workspaceDir: dirs.workspace,
    ...(sharedTools?.enabled
      ? {
          sharedTools: {
            guestPath: "/tools",
            hostDir: sharedTools.hostDir,
          },
        }
      : {}),
    gondolin: {
      ...(agent.gondolin.enabled !== undefined ? { enabled: agent.gondolin.enabled } : {}),
      ...(agent.gondolin.image !== undefined ? { image: agent.gondolin.image } : {}),
      ...(agent.gondolin.cpus !== undefined ? { cpus: agent.gondolin.cpus } : {}),
      ...(agent.gondolin.memoryMB !== undefined ? { memoryMB: agent.gondolin.memoryMB } : {}),
      // a graph worker reaches nothing on the internet
      allowedHosts: instanceOpts?.graphWorker ? [] : agent.gondolin.allowedHosts,
      ...(agent.gondolin.allowedInternalHosts !== undefined ? { allowedInternalHosts: agent.gondolin.allowedInternalHosts } : {}),
      secrets: agent.gondolin.secrets,
    },
  };
  await writeFile(agentConfigPath(dirs.home), JSON.stringify(agentConfig, null, 2) + "\n", "utf8");

  // MCP subset for pi-mcp-adapter (reads .mcp.json from cwd = workspace).
  // hostConfigDiscovery defaults to "off" in the adapter — no ambient config.
  if (mcpRegistry) {
    // only the tool connections this workspace allows (instance settings)
    const subset = mcpSubset(mcpRegistry.list(), agent.mcpServers.filter((n) => mcpAllowed(n)));
    const resolved: Record<string, Omit<(typeof subset)[string], "description">> = {};
    for (const [name, def] of Object.entries(subset)) {
      // instance metadata substitutes ${values.*} credential references;
      // unresolvable defs are omitted (fail-closed)
      const applied = applyInstanceSubstitution(def, getInstanceMetadata());
      if (!applied) {
        log.warn(`mcp server ${name} omitted for ${agent.name}: unresolvable instance references`);
        continue;
      }
      // I-59 (R11.6): a filing worker and the orchestrator (discovery included) read a source only through
      // graph-rag (describe_source, find_rows, resolve_name), as their audience; they get no other connection
      const role = agent.graphRole?.kind ?? "worker";
      if (instanceOpts?.graphWorker && name !== GRAPH_MCP && (role === "worker" || role === "master" || role === "connector" || role === "discovery" || role === "explorer" || role === "analyst")) {
        log.info(`mcp server ${name} left out for graph ${role} ${agent.name}: it reads sources through graph-rag only`);
        continue;
      }
      if (instanceOpts?.graphWorker && name !== GRAPH_MCP) {
        // a graph worker only reads here: only the connection's read tools
        // (none known = left out); it has no shell to reach around them
        const tools = await readTools(name, { ...applied, readTools: mcpRegistry.list()[name]?.readTools });
        if (!tools.length) {
          log.warn(`mcp server ${name} omitted for graph worker ${agent.name}: no tool is known to only read`);
          continue;
        }
        resolved[name] = { ...applied, includeTools: tools } as typeof applied;
        continue;
      }
      resolved[name] = applied;
    }
    await writeFile(
      path.join(dirs.workspace, ".mcp.json"),
      // a graph worker gets no MCP scripting tool (scripts could call around the read-only lists)
      JSON.stringify({ mcpServers: resolved, ...(instanceOpts?.graphWorker ? { settings: { scriptMode: false } } : {}) }, null, 2) + "\n",
      "utf8",
    );
    // standing instructions on every turn: its sources (what each is for, what a database
    // holds), what its profile says it's for, and the knowledge-graph procedures
    const instructions = path.join(dirs.home, STANDING_INSTRUCTIONS_FILE);
    const notes = getInstanceMetadata()?.connections ?? {};
    const others = Object.keys(resolved).filter((n) => n !== GRAPH_MCP);
    const connections = await Promise.all(
      others.map(async (name) => ({ name, description: notes[name], digest: await connectionDigest(name, resolved[name] as { url?: string; headers?: Record<string, string> }, notes[name]) })),
    );
    const text = buildStandingInstructions({
      graph: Object.keys(resolved).includes(GRAPH_MCP),
      connections,
      profileInstructions: instanceOpts?.profileInstructions,
      ...(instanceOpts?.graphWorker ? { graphRole: agent.graphRole?.kind ?? "worker" } : {}),
    });
    if (text) await writeFile(instructions, text + "\n", "utf8");
    else await rm(instructions, { force: true });
  }

  // extensions dir marker (loaded explicitly via -e by the manager)
  const extMarker = path.join(extensionsRoot, "README");
  await mkdir(path.dirname(extMarker), { recursive: true }).catch(() => {});

  return dirs;
}

export function agentConfigPath(agentHomeDir: string): string {
  return path.join(agentHomeDir, "agent-config.json");
}

/**
 * Real value behind a secret env name an agent config references: the
 * per-instance graph token comes from instance metadata, everything else
 * from the server's own environment.
 */
export function secretForEnv(envName: string): string | undefined {
  if (envName === "GWARESTRIN_GRAPH_TOKEN") {
    const values = getInstanceMetadata()?.values as Record<string, { token?: string }> | undefined;
    if (values?.graph?.token) return values.graph.token;
  }
  return process.env[envName];
}

/** Build the env for the pi child process. Secrets only via env vars. */
export function piEnvFor(
  dirs: AgentDirs,
  registry: ProviderRegistry,
  agent: AgentRecord,
  profile: { positions?: string[] | undefined } = {},
): Record<string, string> {
  const env: Record<string, string> = {
    PI_CODING_AGENT_DIR: dirs.home,
    PI_SKIP_VERSION_CHECK: "1",
    PI_OFFLINE: "1",
    GWARESTRIN_PROVIDERS_GEN: generatedProvidersPath(dirs.home),
    GWARESTRIN_AGENT_CONFIG: agentConfigPath(dirs.home),
  };
  const gen = buildGeneratedProviders(registry);
  for (const id of Object.keys(gen.providers)) {
    // gen is already limited to allowed providers: no key for the others
    const key = registry.resolveKey(id);
    if (key) env[`GWARESTRIN_KEY_${id.replace(/[^a-zA-Z0-9]+/g, "_").toUpperCase()}`] = key;
  }
  // this agent's graph token for MCP bearer auth (agent defs reference it
  // via bearerTokenEnv: GWARESTRIN_GRAPH_TOKEN); carries the profile's positions
  const graphToken = graphTokenFor(agent, profile);
  if (graphToken) env.GWARESTRIN_GRAPH_TOKEN = graphToken;
  // gondolin secret values: extension resolves valueEnv from here
  for (const [name, def] of Object.entries(agent.gondolin.secrets)) {
    const value = process.env[def.valueEnv];
    if (value) env[def.valueEnv] = value;
    else log.warn(`secret ${name}: env ${def.valueEnv} not set; placeholder will fail at egress`);
  }
  return env;
}
