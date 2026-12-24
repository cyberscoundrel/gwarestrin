import { EventEmitter } from "node:events";
import { instanceSettings, mcpAllowed, modelRefusal } from "../instance/settings.js";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { AgentRecord, AgentRuntimeSummary, CreateAgentInput, HostedAgent, PatchAgentInput, ProfileRecord, SetThreadRecordInput, ThreadRecordState } from "@gwarestrin/shared";
import type { ServerConfig } from "../config.js";
import type { McpRegistryStore } from "../mcp/registry-store.js";
import type { ProviderRegistry } from "../providers/registry.js";
import { buildGeneratedProviders } from "../providers/generate.js";
import { scoped } from "../util/log.js";
import { RpcAgent } from "./rpc-agent.js";
import { PiProcess } from "./pi-process.js";
import { graphTokenFor } from "./graph-token.js";
import { hostedSecrets, readHostSpec, removeHostSpec, writeHostSpec, type HostSpec } from "./host-spec.js";
import { dirsFor, piEnvFor, scaffoldAgent, secretForEnv, WORKER_TOOLS } from "./scaffold.js";
import { getInstanceMetadata } from "../instance/metadata.js";
import { OpenShellAgentLauncher } from "../runtime/openshell-agent.js";
import { OpenShellProviders, OpenShellRuntime, connectOpenShell } from "../runtime/openshell.js";
import { openShellIdentity } from "../runtime/openshell-identity.js";
import { lastReply, lastTurn } from "./last-reply.js";
import { condensedFromEvent, gatePushOf, RECORD_FILE, recordContext, switchRecord, threadIdOf, writeRecordContext } from "./condenser.js";
import { pushThreadRecord } from "./record-gate.js";
import { AgentStore } from "./store.js";
import { DEFAULT_PROFILE_ID, ProfileStore } from "./profiles.js";

const log = scoped("manager");
const here = path.dirname(fileURLToPath(import.meta.url));

const MAX_RESTARTS = 3;

/**
 * Locate packages/pi-extensions from either layout:
 *   dev/tsx:     packages/server/src/agents -> ../../../pi-extensions
 *   built dist:  packages/server/dist       -> ../../pi-extensions
 */
function resolveExtensionsRoot(): string {
  const here = path.dirname(fileURLToPath(import.meta.url));
  for (const rel of ["../../pi-extensions", "../../../pi-extensions"]) {
    const candidate = path.resolve(here, rel);
    if (existsSync(candidate)) return candidate;
  }
  throw new Error("cannot locate pi-extensions directory from " + here);
}

export interface ManagerEvents {
  agentState: [state: AgentRuntimeSummary];
  agentEvent: [data: { agentId: string; event: Record<string, unknown> & { type: string } }];
  agentUiRequest: [data: { agentId: string; request: Record<string, unknown> & { type: string } }];
  /** the current conversation's on/off-record state changed (or a document was condensed from it) */
  threadRecord: [data: { agentId: string; record: ThreadRecordState }];
}

export class AgentManager extends EventEmitter<ManagerEvents> {
  readonly store: AgentStore;
  readonly profiles: ProfileStore;
  private config: ServerConfig;
  private registry: ProviderRegistry;
  private mcpRegistry: McpRegistryStore | undefined;
  private running = new Map<string, RpcAgent>();
  private restartBudget = new Map<string, number>();
  /** pending bounded auto-restart timers, cancelled by stop()/start() */
  private restartTimers = new Map<string, NodeJS.Timeout>();
  /**
   * agent instances we asked to stop. pi handles SIGTERM itself and exits
   * normally (code set, signal null), so the exit signal alone cannot tell a
   * requested stop from a crash. Tracked per instance (not per id) so the
   * late exit of an old process during restart() is attributed correctly.
   */
  private stopRequested = new WeakSet<RpcAgent>();
  /**
   * instances whose start() hasn't succeeded yet: start() owns their status,
   * so an exit (pi dying during startup, or the kill after a failed probe)
   * must not be handled as a crash and auto-restarted
   */
  private starting = new WeakSet<RpcAgent>();
  private extensionsRoot: string;
  private launcher: Promise<OpenShellAgentLauncher> | undefined;
  /** agents whose record state is waiting for a retry to reach graph-rag */
  private gateRetries = new Set<string>();
  /** per agent: the latest thread-change push, and whether it failed */
  private gatePush = new Map<string, Promise<boolean>>();

  constructor(config: ServerConfig, registry: ProviderRegistry, store: AgentStore, mcpRegistry?: McpRegistryStore, profiles?: ProfileStore) {
    super();
    this.config = config;
    this.registry = registry;
    this.store = store;
    this.mcpRegistry = mcpRegistry;
    this.profiles = profiles ?? new ProfileStore(config.stateDir);
    this.extensionsRoot = resolveExtensionsRoot();
  }

  cliPath(): string {
    // dedicated RPC entrypoint (adds --mode rpc itself; extra argv passes
    // through). The export map is import-condition-only, so locate it by
    // walking up from this module to node_modules.
    const rel = path.join("node_modules", "@earendil-works", "pi-coding-agent", "dist", "rpc-entry.js");
    let dir = path.dirname(fileURLToPath(import.meta.url));
    for (let i = 0; i < 8; i++) {
      const candidate = path.join(dir, rel);
      if (existsSync(candidate)) return candidate;
      dir = path.dirname(dir);
    }
    throw new Error("cannot locate pi-coding-agent rpc-entry (looked for " + rel + " upward)");
  }

  /** absolute path to the installed pi-mcp-adapter package dir (pi manifest) */
  mcpAdapterPath(): string {
    if (process.env.GWARESTRIN_MCP_ADAPTER_PATH) return process.env.GWARESTRIN_MCP_ADAPTER_PATH;
    const rel = path.join("node_modules", "pi-mcp-adapter");
    let dir = path.dirname(fileURLToPath(import.meta.url));
    for (let i = 0; i < 8; i++) {
      const candidate = path.join(dir, rel);
      if (existsSync(path.join(candidate, "package.json"))) return candidate;
      dir = path.dirname(dir);
    }
    throw new Error("cannot locate pi-mcp-adapter package (looked for " + rel + " upward)");
  }

  /** Lazily connected OpenShell launcher (runtime=openshell only); retried after a failed connect. */
  private openShellLauncher(): Promise<OpenShellAgentLauncher> {
    const cfg = this.config.openshell;
    if (!cfg) throw new Error("openshell runtime selected but not configured");
    this.launcher ??= (async () => {
      const identity = openShellIdentity(cfg);
      const client = await connectOpenShell({
        gateway: cfg.gateway,
        caCertPath: path.join(cfg.pkiDir, "ca.crt"),
        clientCertPath: path.join(cfg.pkiDir, "client", "tls.crt"),
        clientKeyPath: path.join(cfg.pkiDir, "client", "tls.key"),
        image: cfg.image,
        ...(identity.tokenProvider ? { tokenProvider: identity.tokenProvider } : {}),
      });
      const { workspace } = identity;
      log.info(
        `openshell runtime: gateway ${cfg.gateway}, workspace ${workspace}, image ${cfg.image}, resolve ${cfg.resolve}, auth ${cfg.oidc ? "oidc" : "mtls"}`,
      );
      return new OpenShellAgentLauncher({
        runtime: new OpenShellRuntime(client, { workspace, image: cfg.image }),
        providers: new OpenShellProviders(client.raw, workspace),
        sandbox: client,
        instance: getInstanceMetadata()?.instance.name ?? process.env.GWARESTRIN_INSTANCE ?? "default",
        workspace,
        rewriteHosts: cfg.resolve !== "names",
      });
    })().catch((err) => {
      this.launcher = undefined;
      throw err;
    });
    return this.launcher;
  }

  get onOpenShell(): boolean {
    return this.config.runtime === "openshell";
  }

  /** the agent's workspace inside its OpenShell sandbox (runtime=openshell only) */
  async workspaceFs(id: string): Promise<import("../runtime/openshell-fs.js").SandboxFs> {
    return (await this.openShellLauncher()).workspaceFs(id);
  }

  /** default provider endpoint for server-side LLM calls (analysis agent) */
  defaultLlmEndpoint(): { url: string; key: string; model: string } | null {
    const gen = buildGeneratedProviders(this.registry);
    const id = gen.defaultProvider;
    const modelId = gen.defaultModel;
    if (!id || !modelId) return null;
    const def = gen.providers[id];
    if (!def) return null;
    return { url: `${def.baseUrl}/chat/completions`, key: this.registry.resolveKey(id) ?? "", model: modelId };
  }

  /** streamable-HTTP url of a registered MCP server (e.g. "neo4j") */
  mcpServerUrl(name: string): string | undefined {
    return this.mcpRegistry?.get(name)?.url;
  }

  /** default model for new agents (server default provider/model) */
  defaultModel(): { provider: string; modelId: string } | null {
    const gen = buildGeneratedProviders(this.registry);
    if (!gen.defaultProvider || !gen.defaultModel) return null;
    return { provider: gen.defaultProvider, modelId: gen.defaultModel };
  }

  /** registry server names this workspace allows — default MCP enablement for new agents */
  defaultMcpServers(): string[] {
    return this.mcpRegistry ? Object.keys(this.mcpRegistry.list()).filter((n) => mcpAllowed(n)) : [];
  }

  /**
   * Instance settings changed (metadata hot reload): restrictions apply to
   * running agents too. An agent on a provider no longer allowed is stopped;
   * one with a tool connection no longer allowed is restarted without it.
   * A lower agent limit stops nothing; it only blocks new starts.
   */
  applyInstanceSettings(): void {
    for (const [id, agent] of this.running) {
      const record = this.store.get(id);
      if (!record) continue;
      // a model that lost its label (or its provider) stops: only labeled models run agents
      const refused = record.model ? modelRefusal(record.model.provider, record.model.modelId) : null;
      if (refused) {
        log.warn(`agent ${record.name}: ${refused}; stopping it`);
        void this.stop(id).catch((err) => log.error(`stop ${id} failed`, err));
        agent.noteError(`stopped: ${refused}`);
        continue;
      }
      if (record.mcpServers.some((n) => !mcpAllowed(n))) {
        log.info(`agent ${record.name}: a tool connection is no longer allowed here; restarting it without it`);
        void this.restart(id).catch((err) => log.error(`restart ${id} failed`, err));
      }
    }
  }

  listSummaries(): AgentRuntimeSummary[] {
    return this.store.list().map((r) => this.running.get(r.id)?.summary() ?? { id: r.id, status: r.status });
  }

  // ---- on record (docs/ORGANIZATION-MODEL.md; agents/condenser.ts) ----

  /** the agent's current conversation's record state (off by default) */
  threadRecord(id: string): ThreadRecordState {
    return this.store.threadRecord(id, threadIdOf(this.store.get(id)?.sessionFile));
  }

  /**
   * The person switches the current conversation on or off record. On
   * record: from now, under their position, for their reason; the agent sees
   * it in its context from its next turn (on-record.md, read by graph-context
   * every turn) with the confirmed classes in front of it. Off again: stops
   * further recording, and graph-rag refuses the agent's writes from then
   * on; what was recorded stays. graph-rag is told first (record-gate.ts): a
   * switch it didn't hear of fails, so the person isn't told it happened.
   */
  async setOnRecord(id: string, input: SetThreadRecordInput & { by: string; position?: string | null }): Promise<ThreadRecordState> {
    const record = this.store.get(id);
    if (!record) throw new Error(`no such agent: ${id}`);
    if (record.hosted) throw new Error("this conversation is not a person's: it has no record");
    if (!this.running.has(id)) throw new Error("start the agent first: a conversation is on record while it runs");
    const thread = threadIdOf(record.sessionFile);
    if (!thread) throw new Error("this agent has no conversation yet");
    const next = switchRecord(this.store.threadRecord(id, thread), input);
    await this.pushRecordGate(id, next);
    this.store.setThreadRecord(id, next);
    await this.syncRecordContext(id, next);
    this.emit("threadRecord", { agentId: id, record: next });
    return next;
  }

  /** the record state the agent reads at every turn, on the host and (on OpenShell) in its sandbox */
  private async syncRecordContext(id: string, state: ThreadRecordState): Promise<void> {
    const record = this.store.get(id);
    if (!record) return;
    const text = recordContext(state);
    await writeRecordContext(dirsFor(this.config.stateDir, record).home, text);
    if (this.onOpenShell && this.running.has(id)) {
      await (await this.openShellLauncher()).writeHomeFile(id, RECORD_FILE, text).catch((err) => log.warn(`agent ${record.name}: record state not written into its sandbox: ${err instanceof Error ? err.message : String(err)}`));
    }
  }

  /** the conversation changed (a new session, a fork, a start): its own record state applies */
  private async threadChanged(id: string): Promise<void> {
    if (this.store.get(id)?.hosted) return; // not a person's conversation: it has no record
    const state = this.threadRecord(id);
    this.syncRecordGate(id);
    await this.syncRecordContext(id, state).catch((err) => log.warn(`record state for ${id} not written: ${err instanceof Error ? err.message : String(err)}`));
    this.emit("threadRecord", { agentId: id, record: state });
  }

  /** the instance's graph URL and token (its own: the agents only hold delegated ones) */
  private instanceGraph(): { url: string | undefined; token: string | undefined } {
    const values = getInstanceMetadata()?.values as Record<string, { token?: unknown }> | undefined;
    return { url: this.mcpServerUrl("graph-rag") ?? process.env.GWARESTRIN_GRAPH_MCP_URL, token: typeof values?.graph?.token === "string" ? values.graph.token : undefined };
  }

  /** tell graph-rag this agent's current thread and whether it is on record; throws when it can't be told */
  private async pushRecordGate(id: string, state: ThreadRecordState): Promise<void> {
    const { url, token } = this.instanceGraph();
    if (url) await pushThreadRecord(url, token, gatePushOf(id, state)); // with the position it is on record under (R11.5)
  }

  /**
   * The same for a thread change, which nothing waits on: a failed push is
   * retried until it lands, always with the state as it then is, so a thread
   * that went off record doesn't stay open behind a hiccup.
   */
  private syncRecordGate(id: string): void {
    if (this.gateRetries.has(id)) return;
    const push = this.pushRecordGate(id, this.threadRecord(id)).then(
      () => true,
      (err) => {
        log.warn(`record gate for ${id} not updated, retrying: ${err instanceof Error ? err.message : String(err)}`);
        this.gateRetries.add(id);
        setTimeout(() => {
          this.gateRetries.delete(id);
          if (this.store.get(id)) this.syncRecordGate(id);
        }, 15_000).unref();
        return false;
      },
    );
    this.gatePush.set(id, push);
  }

  /**
   * Why a turn can't start yet, or null. A new thread starts off record while graph-rag may still hold the last
   * thread's "on": a turn waits for the push, and is refused when graph-rag couldn't be told, since until it is the
   * off-record thread's writes would be let through. An on-record thread is not held up (its failure only refuses).
   */
  async recordGateRefusal(id: string): Promise<string | null> {
    const pushed = await this.gatePush.get(id);
    if (pushed === false && !this.threadRecord(id).on) return "the knowledge graph couldn't be told this conversation is off record yet, so nothing can be sent for now; try again in a moment";
    return null;
  }

  /**
   * Send a running agent a message as its user (turns.ts).
   * pi answers only once the prompt's preflight is through, and that includes
   * compacting a long conversation first: on a slow model that takes minutes,
   * so the caller passes its turn's own time limit.
   */
  async promptAgent(id: string, message: string, timeoutMs = 120_000): Promise<void> {
    const agent = this.running.get(id);
    if (!agent) throw new Error("agent not running");
    const res = await agent.send("prompt", { message }, timeoutMs);
    if (!res.success) throw new Error(res.error ?? "prompt failed");
  }

  /** resolves once the agent's run has fully settled; rejects if it stops first or takes too long */
  waitSettled(id: string, timeoutMs: number): Promise<void> {
    const agent = this.running.get(id);
    if (!agent) return Promise.reject(new Error("agent not running"));
    return new Promise((resolve, reject) => {
      const done = (err?: Error) => {
        clearTimeout(timer);
        agent.off("event", onEvent);
        agent.off("closed", onClosed);
        if (err) reject(err);
        else resolve();
      };
      const onEvent = (ev: { type?: string }) => {
        if (ev?.type === "agent_settled") done();
      };
      const onClosed = () => done(new Error("the agent stopped"));
      const timer = setTimeout(() => done(new Error(`no end of turn within ${Math.round(timeoutMs / 60_000)} minutes`)), timeoutMs);
      agent.on("event", onEvent);
      agent.on("closed", onClosed);
    });
  }

  /** the last thing a running agent said in its latest turn (see last-reply.ts: never blank for a turn that ended on a tool call or an error) */
  async lastAssistantText(id: string): Promise<string> {
    const messages = await this.messagesOf(id);
    if (messages) return lastReply(messages);
    // older pi without get_messages
    const old = await this.running.get(id)?.send("get_last_assistant_text", {}, 10_000).catch(() => null);
    return String((old?.data as { text?: unknown } | undefined)?.text ?? "");
  }

  /** its latest turn: what it said, and how it ended if badly (an error or a stop); null ended when unknown */
  async lastTurn(id: string): Promise<{ text: string; ended: string | null }> {
    const messages = await this.messagesOf(id);
    if (messages) return lastTurn(messages);
    return { text: await this.lastAssistantText(id), ended: null };
  }

  private async messagesOf(id: string): Promise<unknown[] | null> {
    const agent = this.running.get(id);
    if (!agent) return null;
    const res = await agent.send("get_messages", {}, 15_000).catch(() => null);
    const messages = (res?.data as { messages?: unknown } | undefined)?.messages;
    return Array.isArray(messages) ? messages : null;
  }

  /**
   * Stop an agent and give back what it holds while idle: on OpenShell its
   * sandbox (a microVM keeps its memory until deleted), keeping its
   * conversations on the host for the next start. Elsewhere: a stop.
   */
  async releaseAgent(id: string): Promise<void> {
    await this.stop(id);
    const record = this.store.get(id);
    if (!record || !this.onOpenShell) return;
    await (await this.openShellLauncher()).releaseSandbox(id, dirsFor(this.config.stateDir, record).sessions);
  }

  /** compact a running agent's conversation (pi summarizes the older part) */
  async compactAgent(id: string): Promise<void> {
    const agent = this.running.get(id);
    if (!agent) return;
    const res = await agent.send("compact", {}, 300_000);
    if (!res.success) throw new Error(res.error ?? "compact failed");
  }

  async abortAgent(id: string): Promise<void> {
    await this.running.get(id)?.send("abort", {}, 10_000).catch(() => undefined);
  }

  getRunning(agentId: string): RpcAgent | undefined {
    return this.running.get(agentId);
  }

  runningCount(): number {
    return this.running.size;
  }

  async stopAll(): Promise<void> {
    await Promise.all([...this.running.keys()].map((id) => this.stop(id)));
  }

  async createAgent(input: CreateAgentInput & { profileId?: string | undefined }, internal: { id?: string | undefined; hosted?: HostedAgent; spec?: HostSpec } = {}): Promise<AgentRecord> {
    // resolution order: explicit create input > selected profile > default
    // profile > server defaults. The profile also fixes the MCP allowlist
    // unless the request overrides it explicitly.
    const profile = this.profiles.resolve(input.profileId);
    const defaults: CreateAgentInput = { ...input, profileId: profile.id };

    const refused = input.model ? modelRefusal(input.model.provider, input.model.modelId) : null;
    if (refused) throw new Error(refused);
    if (!defaults.model) {
      const m = this.modelFor(profile);
      if (m) defaults.model = m;
    }
    if (defaults.thinkingLevel === undefined && profile.defaults.thinkingLevel !== undefined) {
      defaults.thinkingLevel = profile.defaults.thinkingLevel;
    }
    if (defaults.providers === undefined && profile.defaults.tier) {
      // tier is a UI preselection hint; server-side it constrains nothing
    }
    if (internal.spec) defaults.mcpServers = Object.keys(internal.spec.mcpServers);
    else if (!defaults.mcpServers?.length) {
      defaults.mcpServers = profile.mcpServers === "all" ? this.defaultMcpServers() : profile.mcpServers;
    }
    if (!defaults.mcpServers?.length && !internal.spec) defaults.mcpServers = this.defaultMcpServers();

    // a graph worker reaches nothing on the internet (its profile fixes it)
    if (profile.graphWorker) defaults.gondolin = { ...defaults.gondolin, allowedHosts: [], allowedInternalHosts: [] };
    const record = this.store.create(defaults, { id: internal.id, ...(internal.hosted ? { hosted: internal.hosted } : {}) });
    if (internal.spec) writeHostSpec(dirsFor(this.config.stateDir, record).root, internal.spec);
    await scaffoldAgent(this.config.stateDir, record, this.registry, this.extensionsRoot, this.mcpRegistry, {
      sharedTools: profile.sharedTools === false ? { enabled: false, hostDir: "" } : { enabled: true, hostDir: this.sharedToolsDir() },
      profileInstructions: profile.instructions,
      graphWorker: !!profile.graphWorker,
    });
    return record;
  }

  /**
   * An agent another service makes and drives (http/agent-host.ts): its instructions, servers and credentials are
   * that service's (host-spec.ts); the model, sandbox and limits are its profile's and this workspace's as usual.
   */
  async createHostedAgent(input: { id?: string; name: string; profileId: string; model?: { provider: string; modelId: string }; allowedHosts: string[]; labels: Record<string, string>; spec: HostSpec }): Promise<AgentRecord> {
    return this.createAgent(
      { name: input.name, profileId: input.profileId, ...(input.model ? { model: input.model } : {}), gondolin: { allowedHosts: input.allowedHosts } },
      { id: input.id, hosted: { labels: input.labels }, spec: input.spec },
    );
  }

  /** replace what a hosted agent was set up with; it takes it at its next start */
  setHostSpec(id: string, spec: HostSpec): void {
    const record = this.store.get(id);
    if (!record?.hosted) throw new Error("no such agent");
    writeHostSpec(dirsFor(this.config.stateDir, record).root, spec);
    this.store.patch(id, { mcpServers: Object.keys(spec.mcpServers) });
  }

  /** the model a new agent under this profile starts on: the profile's when it may run here, else the default */
  modelFor(profile: ProfileRecord): { provider: string; modelId: string } | null {
    const own = profile.defaults.model;
    return own && !modelRefusal(own.provider, own.modelId) ? own : this.defaultModel();
  }

  /** pi's tool allowlist for this agent, or undefined for pi's own */
  private toolsFor(record: AgentRecord, profile: ProfileRecord): string[] | undefined {
    const own = record.hosted ? readHostSpec(dirsFor(this.config.stateDir, record).root).tools : undefined;
    if (!profile.graphWorker) return own;
    const both = own?.filter((t) => WORKER_TOOLS.includes(t));
    return both?.length ? both : WORKER_TOOLS;
  }

  /** instance-wide directory shared by every agent VM at /tools */
  sharedToolsDir(): string {
    return path.join(this.config.stateDir, "shared-tools");
  }

  /** the profile an agent was created under (fallback: default) */
  profileFor(record: { profileId?: string | undefined }): ProfileRecord {
    return this.profiles.resolve(record.profileId);
  }

  async patchAgent(id: string, patch: PatchAgentInput): Promise<AgentRecord> {
    const refused = patch.model ? modelRefusal(patch.model.provider, patch.model.modelId) : null;
    if (refused) throw new Error(refused);
    const current = this.store.get(id);
    // a graph worker's reach is fixed by its profile: read-only connections, no internet
    if (current && this.profiles.resolve(current.profileId).graphWorker && (patch.mcpServers !== undefined || patch.gondolin !== undefined || patch.providers !== undefined)) {
      throw new Error("a graph worker's connections and network are set by its profile");
    }
    if (current?.hosted && (patch.mcpServers !== undefined || patch.gondolin !== undefined || patch.providers !== undefined)) {
      throw new Error("this agent's connections and network are set by the service that made it");
    }
    const record = this.store.patch(id, patch);
    const profile = this.profiles.resolve(record.profileId);
    await scaffoldAgent(this.config.stateDir, record, this.registry, this.extensionsRoot, this.mcpRegistry, {
      profileInstructions: profile.instructions,
      graphWorker: !!profile.graphWorker,
    });
    // restart only when spawn-affecting config changes; model/thinkingLevel are
    // applied live via RPC and picked up from settings on the next start
    const needsRestart =
      patch.mcpServers !== undefined ||
      patch.gondolin !== undefined ||
      patch.providers !== undefined ||
      patch.enabledModels !== undefined;
    if (needsRestart && this.running.has(id)) {
      log.info(`agent ${id} running during config patch; scheduling restart`);
      await this.restart(id);
    }
    return record;
  }

  async deleteAgent(id: string, purge: boolean): Promise<void> {
    await this.stop(id);
    const record = this.store.delete(id);
    if (!record) throw new Error(`no such agent: ${id}`);
    if (record.hosted) removeHostSpec(dirsFor(this.config.stateDir, record).root);
    if (purge) {
      if (this.onOpenShell) {
        // the sandbox holds the agent's workspace and sessions on this runtime
        await (await this.openShellLauncher()).deleteSandbox(id).catch((err) => log.error(`sandbox delete for ${id} failed`, err));
      }
      const { rm } = await import("node:fs/promises");
      await rm(dirsFor(this.config.stateDir, record).root, { recursive: true, force: true });
    }
  }

  async start(id: string): Promise<AgentRuntimeSummary> {
    const record = this.store.get(id);
    if (!record) throw new Error(`no such agent: ${id}`);
    if (this.running.has(id)) return this.running.get(id)!.summary();
    this.cancelPendingRestart(id);

    const refused = record.model ? modelRefusal(record.model.provider, record.model.modelId) : null;
    if (refused) throw new Error(`${refused}; pick another model`);
    if (!record.model && !this.defaultModel()) throw new Error("no model is available: an admin labels models in Models before agents can use them");
    const runningCount = this.running.size;
    const cap = instanceSettings().maxAgents ?? this.config.maxAgents;
    if (runningCount >= cap) {
      throw new Error(`concurrency cap reached (${cap}); stop an agent first`);
    }

    this.store.setStatus(id, "starting");
    const profile = this.profiles.resolve(record.profileId);
    const dirs = await scaffoldAgent(this.config.stateDir, record, this.registry, this.extensionsRoot, this.mcpRegistry, {
      sharedTools: profile.sharedTools === false ? { enabled: false, hostDir: "" } : { enabled: true, hostDir: this.sharedToolsDir() },
      profileInstructions: profile.instructions,
      graphWorker: !!profile.graphWorker,
    });

    let proc: PiProcess;
    if (this.onOpenShell) {
      try {
        const launch = await (await this.openShellLauncher()).prepare({
          record,
          dirs,
          resolveKey: (providerId) => this.registry.resolveKey(providerId),
          // the graph token is the agent's own (its profile's positions); a hosted agent has only its service's
          resolveSecret: (env) => (record.hosted ? hostedSecrets(readHostSpec(dirs.root))[env] : env === "GWARESTRIN_GRAPH_TOKEN" ? graphTokenFor(record, profile) : secretForEnv(env)),
          tools: this.toolsFor(record, profile),
        });
        proc = new PiProcess({ transport: launch.transport });
      } catch (err) {
        this.store.setStatus(id, "error");
        throw err;
      }
    } else {
      proc = this.localProcess(record, dirs);
    }
    const agent = new RpcAgent(id, proc);
    this.running.set(id, agent);

    if (this.onOpenShell) agent.noteVm("running");
    agent.on("event", (event) => {
      this.emit("agentEvent", { agentId: id, event });
      // a document condensed from the conversation (the agent's ingest call): counted on its thread
      const condensed = condensedFromEvent(event);
      if (condensed) {
        const thread = threadIdOf(this.store.get(id)?.sessionFile);
        const state = this.store.threadRecord(id, thread);
        if (thread && state.ever) {
          const next = { ...state, documents: state.documents + 1, condensed_at: new Date().toISOString() };
          this.store.setThreadRecord(id, next);
          void this.syncRecordContext(id, next).catch(() => {});
          this.emit("threadRecord", { agentId: id, record: next });
        }
      }
    });
    agent.on("sessionFile", (file) => {
      const changed = threadIdOf(file) !== threadIdOf(this.store.get(id)?.sessionFile);
      this.store.setSessionFile(id, file);
      log.info(`agent ${record.name} session file -> ${path.basename(file)}`);
      if (changed) void this.threadChanged(id);
    });
    agent.on("uiRequest", (request) => {
      // gondolin-vm reports lifecycle via setStatus("gondolin", ...)
      if (request.method === "setStatus" && request.statusKey === "gondolin") {
        const text = String(request.statusText ?? "");
        const vmState = text === "running" ? "running" : text === "booting" ? "booting" : text === "error" ? "error" : "stopped";
        agent.noteVm(vmState);
      }
      this.emit("agentUiRequest", { agentId: id, request });
    });
    agent.on("state", (state) => this.emit("agentState", state));

    this.starting.add(agent);
    proc.on("exit", (info) => this.onExit(id, agent, info));

    try {
      // readiness probe: first successful response means RPC is up and
      // extensions (incl. provider-bridge) finished loading
      const state = await proc.send("get_state", {}, 30_000);
      if (!state.success) throw new Error(`rpc not ready: ${state.error ?? "get_state failed"}`);
      const data = state.data as { sessionFile?: string } | undefined;
      if (data?.sessionFile) this.store.setSessionFile(id, data.sessionFile);
      this.starting.delete(agent);
      this.store.setStatus(id, "running");
      // the conversation's record state, for this thread (a stale file from another thread never lingers)
      void this.threadChanged(id);
      log.info(`agent ${record.name} (${id}) running pid=${proc.pid}`);
      return agent.summary();
    } catch (err) {
      if (this.running.get(id) === agent) this.running.delete(id);
      this.store.setStatus(id, "error");
      const message = err instanceof Error ? err.message : String(err);
      const stderr = agent.lastStderr().trim();
      agent.noteError(`${message}\n${stderr}`.trim());
      proc.kill("SIGKILL");
      log.warn(`agent ${record.name} (${id}) failed to start: ${message}${stderr ? `\n${stderr}` : ""}`);
      // the last stderr line is usually the reason (e.g. an extension that failed to load)
      const reason = stderr.split("\n").filter(Boolean).pop();
      throw reason ? new Error(`${message}: ${reason.slice(0, 300)}`) : err;
    }
  }


  /** pi as a host child process (local runtime; tools optionally in gondolin) */
  private localProcess(record: AgentRecord, dirs: ReturnType<typeof dirsFor>): PiProcess {
    const args: string[] = [
      // rpc-entry implies --mode rpc
      "--no-extensions",
      "--no-context-files",
      "--session-dir", dirs.sessions,
      "-e", path.join(this.extensionsRoot, "provider-bridge", "index.js"),
      // injects <home>/context-injection.md when present (no-op otherwise)
      "-e", path.join(this.extensionsRoot, "graph-context", "index.ts"),
    ];
    if (record.gondolin.enabled !== false) {
      args.push("-e", path.join(this.extensionsRoot, "gondolin-vm", "index.ts"));
    }
    if (record.mcpServers.length > 0) {
      args.push("-e", this.mcpAdapterPath());
    }
    if (record.sessionFile) {
      args.push("--session", record.sessionFile);
    }
    if (record.enabledModels?.length) {
      args.push("--models", record.enabledModels.join(","));
    }
    // an allowlist (see WORKER_TOOLS, host-spec.ts); without the sandbox,
    // reading files would read the host's: MCP only then
    const tools = this.toolsFor(record, this.profiles.resolve(record.profileId));
    if (tools) args.push("--tools", (record.gondolin.enabled === false ? ["mcp"] : tools).join(","));

    return new PiProcess({
      cliPath: this.cliPath(),
      args,
      cwd: dirs.workspace,
      env: piEnvFor(dirs, this.registry, record, this.profiles.resolve(record.profileId)),
    });
  }

  async stop(id: string): Promise<void> {
    // a requested stop also cancels a pending crash auto-restart
    this.cancelPendingRestart(id);
    this.restartBudget.delete(id);
    const agent = this.running.get(id);
    if (!agent) {
      this.store.setStatus(id, "stopped");
      return;
    }
    // mark before anything can make the process exit
    this.stopRequested.add(agent);
    try {
      await agent.waitIdle().catch(() => {});
    } finally {
      if (this.running.get(id) === agent) this.running.delete(id);
      agent.kill("SIGTERM");
      this.store.setStatus(id, "stopped");
      log.info(`agent ${id} stopped`);
    }
  }

  async restart(id: string): Promise<AgentRuntimeSummary> {
    await this.stop(id);
    return this.start(id);
  }

  private cancelPendingRestart(id: string): void {
    const timer = this.restartTimers.get(id);
    if (timer) {
      clearTimeout(timer);
      this.restartTimers.delete(id);
    }
  }

  private onExit(
    id: string,
    agent: RpcAgent,
    info: { code: number | null; signal: NodeJS.Signals | null; crashed: boolean },
  ): void {
    const current = this.running.get(id);
    if (current === agent) this.running.delete(id);

    if (this.starting.has(agent)) {
      // start() records status "error" and the reason; keep it
      this.starting.delete(agent);
      return;
    }
    if (current && current !== agent) {
      // stale exit of a replaced instance (e.g. old process exiting after
      // restart() already spawned a new one): don't touch the new one's state
      this.stopRequested.delete(agent);
      log.info(`agent ${id}: previous process exited (code=${info.code} signal=${info.signal})`);
      return;
    }
    if (this.stopRequested.has(agent) || info.signal === "SIGTERM" || info.signal === "SIGKILL") {
      // deliberate stop (signal check is a fallback for kills from outside stop())
      this.stopRequested.delete(agent);
      this.restartBudget.delete(id);
      this.store.setStatus(id, "stopped");
      return;
    }
    log.warn(`agent ${id} crashed (code=${info.code} signal=${info.signal})`);
    this.store.setStatus(id, "error");
    agent.noteError(`exit code=${info.code} signal=${info.signal}\n${agent.lastStderr()}`.trim());
    // bounded auto-restart (budget tracked per agent id in the manager)
    const attempt = (this.restartBudget.get(id) ?? 0) + 1;
    this.restartBudget.set(id, attempt);
    if (attempt <= MAX_RESTARTS) {
      const delay = 2_000 * 2 ** (attempt - 1);
      log.info(`restarting agent ${id} in ${delay}ms (attempt ${attempt}/${MAX_RESTARTS})`);
      this.cancelPendingRestart(id);
      const timer = setTimeout(() => {
        this.restartTimers.delete(id);
        this.start(id)
          .then(() => this.restartBudget.set(id, 0))
          .catch((err) => log.error(`restart failed for ${id}`, err));
      }, delay);
      this.restartTimers.set(id, timer);
    } else {
      log.error(`agent ${id} exceeded restart budget; leaving stopped`);
    }
  }
}
