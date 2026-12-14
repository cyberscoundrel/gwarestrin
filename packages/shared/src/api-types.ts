export type AgentStatus = "stopped" | "starting" | "running" | "error";

export type ThinkingLevel = "off" | "minimal" | "low" | "medium" | "high" | "xhigh" | "max";

export interface GondolinConfig {
  /** false = dev mode: tools run on the host, no sandbox (default true) */
  enabled?: boolean | undefined;
  image?: string | undefined;
  cpus?: number | undefined;
  memoryMB?: number | undefined;
  allowedHosts: string[];
  allowedInternalHosts?: string[] | undefined;
  secrets: Record<string, { hosts: string[]; valueEnv: string }>;
}

export interface AgentRecord {
  id: string;
  name: string;
  createdAt: string;
  /** runtime status, recomputed on boot (not persisted as source of truth) */
  status: AgentStatus;
  /** profile this agent was created under (resolution fallback: "default") */
  profileId?: string | undefined;
  /** selected model; provider is a registry id (e.g. "zai-glm", "openai") */
  model: { provider: string; modelId: string } | null;
  /** optional allowlist of registry provider ids visible to this agent */
  providers?: string[] | undefined;
  /** optional model patterns within allowed providers */
  enabledModels?: string[] | undefined;
  thinkingLevel?: ThinkingLevel | undefined;
  mcpServers: string[];
  gondolin: GondolinConfig;
  sessionFile?: string | null | undefined;
  /**
   * each conversation (pi session) of this agent that was ever put on record,
   * by thread id (the session file's name): see ThreadRecordState
   */
  threads?: Record<string, ThreadRecordState> | undefined;
  /** outcome of the profile context engine at creation time */
  contextStatus?: "skipped" | "ok" | "failed" | undefined;
  /**
   * a graph worker agent (made by the worker pool, under the Graph worker
   * profile): one queue entry's thread, or the liaison relaying threads'
   * questions and proposals to the admin
   */
  graphRole?: GraphRole | undefined;
}

/**
 * A thread (one conversation of a person's chat agent) is on record or off,
 * chosen by the person (docs/ORGANIZATION-MODEL.md, "On record is a
 * deliberate act"). Off is the default; switching off again stops further
 * recording and unrecords nothing. While on record, the agent condenses
 * sections of the conversation into documents with claims.
 */
export interface ThreadRecordState {
  /** the conversation: its session file's name, or null before the agent has one */
  thread: string | null;
  on: boolean;
  /** when it was last switched on (ISO); null if never */
  since: string | null;
  /** when it was switched off after being on (ISO); null while on, or never on */
  until: string | null;
  /** the person who switched it on, the position the record is made under, and why */
  by: string | null;
  position: string | null;
  reason: string | null;
  /** documents condensed from this thread so far (seen from the agent's tool calls) */
  documents: number;
  /** when the last of them was recorded (ISO) */
  condensed_at: string | null;
  /** switched on at least once */
  ever: boolean;
}

export interface SetThreadRecordInput {
  on: boolean;
  /** why it goes on record, in the person's words (kept while on) */
  reason?: string | undefined;
}

export type GraphRole =
  | { kind: "worker"; job: string; entry: string; title: string }
  | { kind: "liaison" }
  /** the long-running master: plans batches, starts workers, settles or hands on their stops */
  | { kind: "master" }
  /** settles one stopped worker with the operator (job: its handler job; worker: the stopped worker's job) */
  | { kind: "handler"; job: string; worker: string; title: string }
  /** the connecting pass (December): visits each note filed since the last pass and adds connections only */
  | { kind: "connector" }
  /** December: the one discovery agent of a run, which builds the class tree from the people's outline */
  | { kind: "discovery"; run: string }
  /** December: the exploration agent of one class in a run (cls: the class's key), which populates that class */
  | { kind: "explorer"; run: string; cls: string; title: string }
  /** December: the class analysis agent of an analysis run, which changes the class tree from the graph's signal */
  | { kind: "analyst"; run: string };

export interface AgentRuntimeSummary {
  id: string;
  status: AgentStatus;
  pid?: number | undefined;
  error?: string | undefined;
  vm?: "booting" | "running" | "stopped" | "error" | undefined;
  restarts?: number | undefined;
}

export interface CreateAgentInput {
  name: string;
  /** profile to create under (default: "default"); profile fills unset fields */
  profileId?: string | undefined;
  model?: { provider: string; modelId: string } | null;
  providers?: string[] | undefined;
  enabledModels?: string[] | undefined;
  thinkingLevel?: ThinkingLevel | undefined;
  mcpServers?: string[];
  gondolin?: Partial<GondolinConfig>;
  /**
   * chat-first creation: run pre-session graph analysis on this prompt,
   * inject the result as standing context, start the agent, and let the UI
   * send it as the agent's first message
   */
  firstPrompt?: string | undefined;
}

export interface PatchAgentInput extends Partial<Omit<CreateAgentInput, "name">> {
  name?: string;
}

// ---------- agent profiles ----------

export type ProfileTier = "local" | "cloud";

export interface ProfileDefaults {
  /** model tier preference (used by the UI to preselect provider/model) */
  tier?: ProfileTier | undefined;
  /** concrete model; null means "server default at create time" */
  model?: { provider: string; modelId: string } | null | undefined;
  thinkingLevel?: ThinkingLevel | undefined;
  /** prefix for agent names created under this profile (user still completes) */
  namePrefix?: string | undefined;
}

export interface ProfileContextEngine {
  /** "graph-rag": LLM tool-loop over the knowledge-graph MCP; "lexical": deterministic graph summary */
  type: "graph-rag" | "lexical";
  /** profile-authored analysis prompt; runs even without a user firstPrompt */
  prompt?: string | undefined;
  /** fold the user's firstPrompt into the analysis input (default: true when present) */
  includeFirstPrompt?: boolean | undefined;
  maxRounds?: number | undefined;
  timeoutMs?: number | undefined;
  /** context block character budget written to context-injection.md */
  maxChars?: number | undefined;
}

export interface ProfileRecord {
  id: string;
  name: string;
  description?: string | undefined;
  defaults: ProfileDefaults;
  /** per-agent MCP allowlist for agents created under this profile */
  mcpServers: string[] | "all";
  /** omitted = no context generation step at agent creation */
  contextEngine?: ProfileContextEngine | undefined;
  /** mount the instance-shared /tools directory into agent VMs (default true) */
  sharedTools?: boolean | undefined;
  /**
   * knowledge-graph positions agents under this profile work at (position
   * ids). Empty/omitted = where the instance's user stands. Positions outside
   * the user's reach are ignored by the graph (see docs/DATA-SCOPING.md).
   */
  positions?: string[] | undefined;
  /** what agents under this profile are for and how to work: added to their standing instructions */
  instructions?: string | undefined;
  /**
   * this profile configures the graph worker (the background job that links
   * statements to the things they're about): its model (a model name graph-rag
   * reaches through litellm) and, from `instructions`, its guidance. One
   * profile at most, on the organization's admin instance.
   */
  graphWorker?: GraphWorkerSettings | undefined;
}

export interface UpsertProfileInput {
  name: string;
  description?: string | undefined;
  defaults?: ProfileDefaults | undefined;
  mcpServers: string[] | "all";
  contextEngine?: ProfileContextEngine | undefined;
  sharedTools?: boolean | undefined;
  positions?: string[] | undefined;
  instructions?: string | undefined;
  /** null clears it */
  graphWorker?: GraphWorkerSettings | null | undefined;
}

export type WorkerLevel = "1" | "2" | "3";

/**
 * The Graph worker profile's graph-work settings: the one-call linking model
 * (a model graph-rag reaches through litellm), and a labeled model per level
 * of work (1 a quick check, 2 an investigation, 3 a broad or structural
 * matter). A level without one uses the profile's own model.
 */
export interface GraphWorkerSettings {
  model: string;
  levelModels?: Partial<Record<WorkerLevel, { provider: string; modelId: string }>> | undefined;
  /**
   * At most this many threads of a level at once. Levels on the same model
   * share the lowest of their limits: a model on the organization's own
   * hardware serves a few requests at a time, and more queue until they time
   * out. No limit = only the pool's size.
   */
  levelLimits?: Partial<Record<WorkerLevel, number>> | undefined;
  /**
   * The connecting pass (December): after filing has gone quiet, one agent visit per note filed since the last
   * pass, adding connections only. On unless switched off; at most once per everyMinutes (default 60).
   */
  connectPass?: { enabled: boolean; everyMinutes?: number | undefined } | undefined;
}
