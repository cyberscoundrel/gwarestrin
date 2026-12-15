import type { AgentRecord, AgentRuntimeSummary, ModelLabel, ModelView, ProfileRecord, ProviderView, SetThreadRecordInput, ThreadRecordState } from "@gwarestrin/shared";

async function json<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? `${res.status} ${res.statusText}`);
  }
  return (await res.json()) as T;
}

export interface AgentWithRuntime extends AgentRecord {
  runtime?: AgentRuntimeSummary | undefined;
}

export interface PositionView {
  id: string;
  name: string;
  parent: string | null;
  description?: string;
}
export interface PositionsView {
  /** false: the knowledge graph isn't divided into positions */
  scoped: boolean;
  root?: string;
  /** positions the user holds */
  held: string[];
  /** positions the user reaches (theirs and below) */
  positions: PositionView[];
  /** the home everyone in the organization sees (not a position) */
  everyone?: { id: string; name: string };
  /** the whole tree's names (grants may go anywhere in it) */
  tree?: Array<{ id: string; name: string; parent: string | null }>;
  /** everyone else a share can go to, with their positions' names */
  people?: Array<{ name: string; positions: string[] }>;
  /** the user holds the root: may grant standing access */
  canGrantStanding?: boolean;
}

/** the authority map: `classes[name].authority`, `classes[name].attributes[attr]` and `attributes[attr]` name position ids */
export interface AuthorityMap {
  classes: Record<string, { authority?: string; attributes?: Record<string, string> }>;
  attributes: Record<string, string>;
  default?: string;
}

export interface OrgPolicy {
  maxGrantDays: number;
  defaultShareDays: number;
  standingGrants: "root" | "nobody";
  peopleShareDirectly: boolean;
  gradingEnabled: boolean;
  gradingConfidence: number;
  /** what grading may hide an entry from its writer's team for; anything else stays where it's written (the residue: text that maps to no class) */
  restrictedTopics: string[];
  /** commitment classes and attributes -> the position holding authority over them (visibility, proposals and placement read it) */
  authorityMap: AuthorityMap;
  derivedWindowHours: number;
  requestDays: number;
  pruneAfterDays: number;
}

/** the graph worker: links statements to the things they're about, in the background */
export interface GraphWorkerView {
  enabled: boolean;
  model: string | null;
  instructions: string;
  profile: string | null;
  jobs: Record<string, number>;
  things: number;
  today: { calls: number; budget: number };
  pool?: PoolSettings;
  /** threads by status, and how many started today */
  threads?: Record<string, number> & { today?: number };
  open_questions?: number;
  open_proposals?: number;
  master?: MasterStatus | null;
  /** model routes and the decision API: one that's out pauses the work that needs it */
  dependencies?: Record<string, DependencyHealth>;
  /** graph-rag's background loops: one that keeps failing shows here */
  loops?: Record<string, LoopHealth>;
  /** entries written while the grader was out, held one level up until it grades them */
  awaiting_grading?: number;
}
export type DependencyHealth = { ok: true; at?: string | null } | { ok: false; since: string; reason: string; retry_at: string };
export type LoopHealth = { ok: true; at?: string | null } | { ok: false; since: string; failures: number; error: string };

/** the graph worker pool: agent threads, one per queue entry (see graph-rag/src/pool.js) */
/** December: a discovery run (one agent builds the class tree) and its exploration (one agent per class) */
export interface DiscoveryView {
  run: string | null;
  status?: "pending" | "running" | "done" | "failed" | null;
  phase?: "tree" | "explore" | null;
  started_at?: string | null;
  finished_at?: string | null;
  outline?: string;
  summary?: string | null;
  /** every class in the tree, and those this run made */
  classes?: number;
  made?: number;
  explore?: Array<{ class: string; name: string; status: "pending" | "running" | "done" | "failed"; started_at: string | null; finished_at: string | null; summary: string | null; instances: number; notes: number }>;
  /** what this workspace's pool is running now */
  here?: { discovering: string | null; exploring: string | null; analyzing?: string | null } | null;
}
/** December: a class analysis run (one agent changes the class tree from the graph's signal) and every change it made */
export interface AnalysisChange {
  seq: number;
  kind: "add_subclass" | "move_class" | "rename_class" | "merge_classes" | "move_instance";
  what: string;
  from: string | null;
  to: string | null;
  reason: string;
  detail: string | null;
  at: string;
}
export interface AnalysisView {
  run: string | null;
  status?: "pending" | "running" | "done" | "failed" | null;
  started_at?: string | null;
  finished_at?: string | null;
  filed?: number;
  summary?: string | null;
  changes?: AnalysisChange[];
  runs?: Array<{ run: string; status: string | null; started_at: string | null; finished_at: string | null; filed: number }>;
  here?: { discovering: string | null; exploring: string | null; analyzing?: string | null } | null;
  /** why Analyze classes can't start now (discovery, exploration, filing or an analysis running), or null */
  blocked?: string | null;
}
export interface ClassLine {
  depth: number;
  name: string;
  /** December: the class's key, its home's id, who set its home (a person, the outline; else evidence and parents), and whether it can be moved */
  key?: string;
  description: string | null;
  home: string | null;
  home_id?: string | null;
  home_set_by?: "person" | "outline";
  fixed?: boolean;
  record_table: string | null;
  rows_are_nodes: boolean;
  mirror: boolean;
  instances: number;
  again?: boolean;
}
/** December: a home a class may be given (a position, or Everyone) */
export interface HomeChoice {
  id: string;
  name: string;
}
/** December: one admin move of class homes and what followed it (graph-rag's re-homing loop) */
export interface ClassHomeChange {
  id: string;
  at: string;
  by: string;
  status: string;
  done_at: string | null;
  moves: Array<{ class: string; from: string; to: string }>;
  followed: { instances: number; notes: number; instances_kept: number; notes_kept: number; notes_left: number } | null;
}

export interface PoolSettings {
  poolSize: number;
  sortFirst: boolean;
  dailyThreads: number;
  threadMinutes: number;
  keepDays: number;
  /** a long-running master thread plans batches and starts the workers */
  master: boolean;
  batchSize: number;
  batchMinutes: number;
  /** stopped workers waiting on the operator, at most (past it the queue halts) */
  maxHandlers: number;
}
export interface MasterStatus {
  on: boolean;
  halted: boolean;
  handlers: number;
  maxHandlers: number;
  intake: number;
  signals: number;
}
export interface WorkerHandler {
  id: string;
  for_job: string;
  title: string;
  description: string;
  status: "pending" | "running" | "waiting" | "done";
  agent_id: string | null;
  decision: string;
  created_at: string;
  updated_at: string;
}
export interface WorkerThread {
  id: string;
  entry: string | null;
  why: string;
  status: "pending" | "running" | "waiting" | "done" | "failed" | "closed";
  agent_id: string | null;
  summary: string;
  /** what it changed without asking */
  changes: Array<{ kind: string; detail?: string; entries?: string[]; reason?: string; at: string }>;
  error: string | null;
  attempts: number;
  created_at: string;
  updated_at: string;
}
export interface WorkerQuestion {
  id: string;
  job_id: string;
  entry_name: string | null;
  question: string;
  options: string[];
  why: string;
  status: string;
  agent_id: string | null;
  created_at: string;
}
export interface WorkerProposal {
  id: string;
  kind: string;
  change: string;
  reason: string;
  proposed_by: string;
  created_at: string;
  entry: string | null;
  agent_id: string | null;
}

/** what pruning will remove, and where it goes (the root only) */
export interface PrunePreview {
  enabled: boolean;
  /** expired entries still in the graph */
  waiting: number;
  /** of those, past the window: removed at the next sweep */
  due?: number;
  days: Array<{ day: string; count: number }>;
  sink: { name: string; keeps?: boolean; unknown?: boolean };
}
export interface PrunedEntry {
  name: string;
  home: string | null;
  kind: string | null;
  valid_until: string | null;
  pruned_at: string;
  sink: string;
  kept: boolean;
}

export interface PolicyView {
  policy: OrgPolicy;
  defaults: OrgPolicy;
  updated_by: string | null;
  updated_at: string | null;
  canEdit: boolean;
  history: Array<{ changed_at: string; changed_by: string; prev_json: string; next_json: string }>;
  infra: { scoped: boolean; positions: number; graderModel: string | null; embedModel: string };
  pruning?: PrunePreview;
}

export interface WorkspaceSettings {
  maxAgents: number;
  mcp: "all" | string[];
  providers: "all" | string[];
}

export interface WorkspaceView {
  name: string;
  tier: string;
  status: string;
  runtime: string;
  container: string;
  managedBy: string;
  positions: string[];
  settings: WorkspaceSettings;
}

export interface WorkspacesView {
  enabled?: boolean;
  instances: WorkspaceView[];
  defaults?: WorkspaceSettings;
  choices?: { providers: string[]; mcp: string[] };
  /** what each tool connection is for (organization-wide) */
  connections?: Record<string, string>;
  history?: Array<{ at: string; by: string; name: string; prev?: WorkspaceSettings; next?: WorkspaceSettings; connections?: string[] }>;
}

/** every model the providers offer, with the organization's labels (admins) */
export interface ModelCatalog {
  /** false: this workspace's metadata carries no labels yet, so none are enforced */
  enforced: boolean;
  providers: Array<{
    id: string;
    description: string | null;
    tier: "local" | "cloud";
    degraded: boolean;
    models: Array<{ key: string; id: string; name: string; contextWindow: number; source: string; label: ModelLabel | null }>;
  }>;
  /** labeled, but no provider offers it right now */
  missing: Array<{ key: string; label: ModelLabel }>;
}
export type LabelInput = Pick<ModelLabel, "tier" | "hosting" | "notes">;

export interface GrantView {
  id: string;
  kind: "entity" | "subtree";
  /** entity name, or the position whose branch is shared */
  target: string;
  target_home: string;
  /** a position's name, or a person's */
  to: string;
  to_kind?: "position" | "person";
  reason: string;
  granted_by: string;
  expires_at: string | null;
  direction: "outgoing" | "incoming";
}

export interface NewGrant {
  entities?: Array<{ name: string; home?: string }>;
  subtree?: string;
  /** a position (id or name), or `person` for one person */
  to?: string;
  person?: string;
  reason: string;
  until?: string;
}

/** a request for access routed to this person: someone asked; these entries of theirs match */
/** a question a filing worker holds for this person about something they put on record (graph-rag filing.js) */
export interface HeldQuestion {
  id: string;
  question: string;
  /** the record's title and the piece the question is about, when known */
  record?: string;
  piece?: string;
  asked_at: string;
}

export interface IncomingRequest {
  id: string;
  question: string;
  /** how many times it was asked (repeats join the open request) */
  asked: number;
  asker: string;
  /** linked questions from several people come as one item: every asker, every question */
  askers: string[];
  questions: string[];
  ids: string[];
  status: "open" | "shared" | "dismissed" | "expired";
  /** score: how close the entry is to the question (the closest is pre-picked) */
  entries: Array<{ key: string; name: string; home: string; shared: boolean; score?: number }>;
  /** nothing of theirs matches: the question was posted for their position, to add the answer */
  posted: boolean;
  expires_at: string | null;
}

/** per target: granted at once, or proposed (queued for a person to approve) */
export interface GrantResult {
  results: Array<{ target: string; to: string; granted?: boolean; proposed?: boolean; expires_at?: string | null }>;
}

export const api = {
  async me(): Promise<{ username: string; authed: boolean }> {
    return json(await fetch("/api/me"));
  },
  async listAgents(): Promise<AgentWithRuntime[]> {
    const r = await json<{ agents: AgentWithRuntime[] }>(await fetch("/api/agents"));
    return r.agents;
  },
  async createAgent(input: {
    name: string;
    profileId?: string;
    model?: { provider: string; modelId: string } | null;
    mcpServers?: string[];
    firstPrompt?: string;
  }): Promise<{ agent: AgentWithRuntime; runtime?: AgentRuntimeSummary; analysis?: string }> {
    return json(
      await fetch("/api/agents", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(input),
      }),
    );
  },
  exportUrl(id: string): string {
    return `/api/agents/${id}/export`;
  },
  async patchAgent(
    id: string,
    patch: Partial<{
      name: string;
      model: { provider: string; modelId: string } | null;
      providers: string[];
      enabledModels: string[];
      thinkingLevel: string;
      mcpServers: string[];
    }>,
  ): Promise<AgentWithRuntime> {
    const r = await json<{ agent: AgentWithRuntime }>(
      await fetch(`/api/agents/${id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(patch),
      }),
    );
    return r.agent;
  },
  async deleteAgent(id: string, purge: boolean): Promise<void> {
    const res = await fetch(`/api/agents/${id}?purge=${purge}`, { method: "DELETE" });
    if (!res.ok && res.status !== 204) {
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(body.error ?? `delete failed: ${res.status}`);
    }
  },
  /** the current conversation's on/off-record state */
  async threadRecord(id: string): Promise<ThreadRecordState> {
    const r = await json<{ record: ThreadRecordState }>(await fetch(`/api/agents/${id}/record`));
    return r.record;
  },
  /** the person switches the current conversation on or off record */
  async setThreadRecord(id: string, input: SetThreadRecordInput): Promise<ThreadRecordState> {
    const r = await json<{ record: ThreadRecordState }>(
      await fetch(`/api/agents/${id}/record`, { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(input) }),
    );
    return r.record;
  },
  async startAgent(id: string): Promise<AgentRuntimeSummary> {
    const r = await json<{ runtime: AgentRuntimeSummary }>(await fetch(`/api/agents/${id}/start`, { method: "POST" }));
    return r.runtime;
  },
  async stopAgent(id: string): Promise<void> {
    await fetch(`/api/agents/${id}/stop`, { method: "POST" });
  },
  async providers(): Promise<{ providers: ProviderView[]; defaultProvider: string | null; defaultModel: string | null }> {
    return json(await fetch("/api/providers"));
  },
  async modelsFor(provider: ProviderView): Promise<ModelView[]> {
    return provider.models;
  },
  // ---------- knowledge-graph positions ----------
  /** positions this workspace's user reaches (theirs and below) */
  async positions(): Promise<PositionsView> {
    return json(await fetch("/api/positions"));
  },
  async policy(): Promise<PolicyView> {
    return json(await fetch("/api/policy"));
  },
  async pruned(): Promise<{ pruned: PrunedEntry[] }> {
    return json(await fetch("/api/pruned"));
  },
  async pruneNow(): Promise<{ pruned: number; preview: PrunePreview }> {
    return json(await fetch("/api/pruned/run", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" }));
  },
  async savePolicy(changes: Partial<OrgPolicy>): Promise<{ policy: OrgPolicy }> {
    return json(await fetch("/api/policy", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(changes) }));
  },
  async saveConnections(notes: Record<string, string>): Promise<{ connections: Record<string, string> }> {
    return json(await fetch("/api/instances/connections", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(notes) }));
  },
  /** every model the providers offer, with labels (admins only: 404 elsewhere) */
  async modelCatalog(): Promise<ModelCatalog> {
    return json(await fetch("/api/models/catalog"));
  },
  /** label models ({key: label}) or remove labels ({key: null}) */
  async saveModelLabels(changes: Record<string, LabelInput | null>): Promise<{ models: Record<string, ModelLabel> }> {
    return json(await fetch("/api/models/labels", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(changes) }));
  },
  /** the organization's workspaces (admins only; enabled: false elsewhere) */
  async workspaces(): Promise<WorkspacesView> {
    return json(await fetch("/api/instances"));
  },
  async saveWorkspace(name: string, changes: Partial<WorkspaceSettings>): Promise<{ name: string; settings: WorkspaceSettings }> {
    return json(
      await fetch(`/api/instances/${encodeURIComponent(name)}/settings`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(changes),
      }),
    );
  },
  async grants(): Promise<{ grants: GrantView[]; canGrantStanding: boolean }> {
    return json(await fetch("/api/grants"));
  },
  async incomingRequests(): Promise<{ requests: IncomingRequest[] }> {
    return json(await fetch("/api/requests"));
  },
  async answerRequest(id: string, entries: string[], until?: string): Promise<{ request: IncomingRequest; results: Array<{ name: string; granted?: boolean; proposed?: boolean; error?: string }> }> {
    return json(
      await fetch(`/api/requests/${encodeURIComponent(id)}/answer`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ entries, ...(until ? { until } : {}) }),
      }),
    );
  },
  async heldQuestions(): Promise<{ questions: HeldQuestion[] }> {
    return json(await fetch("/api/filing/held"));
  },
  async answerHeld(id: string, answer: string): Promise<{ answered: string; worker?: string }> {
    return json(
      await fetch(`/api/filing/held/${encodeURIComponent(id)}/answer`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ answer }),
      }),
    );
  },
  async dismissRequest(id: string): Promise<void> {
    await json(await fetch(`/api/requests/${encodeURIComponent(id)}/dismiss`, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" }));
  },
  async createGrant(input: NewGrant): Promise<GrantResult> {
    return json(
      await fetch("/api/grants", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(input) }),
    );
  },
  async revokeGrant(id: string): Promise<void> {
    await json(await fetch(`/api/grants/${encodeURIComponent(id)}/revoke`, { method: "POST" }));
  },
  /** entities the user owns (by home), for picking what to share */
  async ownedEntities(q: string): Promise<Array<{ name: string; home?: { id: string; name: string } }>> {
    const r = await json<{ entities: Array<{ name: string; home?: { id: string; name: string } }> }>(
      await fetch(`/api/knowledge/entities?q=${encodeURIComponent(q)}`),
    );
    return r.entities;
  },
  // ---------- agent profiles ----------
  async listProfiles(): Promise<ProfileRecord[]> {
    const r = await json<{ profiles: ProfileRecord[] }>(await fetch("/api/profiles"));
    return r.profiles;
  },
  /** the graph worker's settings and backlog (the organization's root only; null elsewhere) */
  async graphWorker(): Promise<GraphWorkerView | null> {
    const r = await fetch("/api/graph-worker");
    return r.ok ? json(r) : null;
  },
  async savePool(changes: Partial<PoolSettings>): Promise<GraphWorkerView> {
    return json(await fetch("/api/graph-worker/pool", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(changes) }));
  },
  /** start a survey of a tool connection: a task thread maps it, seeds its records and relates them */
  async startSurvey(connection: string, focus: string, audience: "everyone" | "admin" = "everyone"): Promise<{ task: string; job: string }> {
    return json(await fetch("/api/graph-worker/survey", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ connection, focus, audience }) }));
  },
  /** December: the latest discovery run and its exploration (the organization's root only; null elsewhere) */
  async discovery(): Promise<DiscoveryView | null> {
    const r = await fetch("/api/graph-worker/discovery");
    return r.ok ? json(r) : null;
  },
  async startDiscovery(outline: string): Promise<{ run: string }> {
    return json(await fetch("/api/graph-worker/discovery", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ outline }) }));
  },
  async startExploration(run?: string, classes?: string[]): Promise<{ run: string; classes: number }> {
    return json(await fetch("/api/graph-worker/exploration", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...(run ? { run } : {}), ...(classes?.length ? { classes } : {}) }) }));
  },
  /** December: the latest class analysis run (or a named one) and its changes (the organization's root only; null elsewhere) */
  async analysis(run?: string): Promise<AnalysisView | null> {
    const r = await fetch(`/api/graph-worker/analysis${run ? `?run=${encodeURIComponent(run)}` : ""}`);
    return r.ok ? json(r) : null;
  },
  async startAnalysis(): Promise<{ run: string; empty?: boolean; summary?: string | null; filed?: number | null }> {
    return json(await fetch("/api/graph-worker/analysis", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" }));
  },
  /** the class tree as an indented list, with instance counts */
  async classTree(): Promise<ClassLine[]> {
    return (await api.classTreeView()).classes;
  },
  /** December: the class tree with the homes a class may take and the latest home moves (empty when not the root) */
  async classTreeView(): Promise<{ classes: ClassLine[]; homes: HomeChoice[]; home_changes: ClassHomeChange[] }> {
    const r = await fetch("/api/graph-worker/classes");
    if (!r.ok) return { classes: [], homes: [], home_changes: [] };
    const b = (await r.json()) as { classes?: ClassLine[]; homes?: HomeChoice[]; home_changes?: ClassHomeChange[] };
    return { classes: b.classes ?? [], homes: b.homes ?? [], home_changes: b.home_changes ?? [] };
  },
  /** December: an admin moves one class's home; its subclasses, instances and explored notes follow, except those set higher */
  async setClassHome(cls: string, home: string, reason?: string): Promise<{ homes_moved: Array<{ class: string; from: string; to: string }>; following?: string }> {
    return json(await fetch(`/api/graph-worker/classes/${encodeURIComponent(cls)}/home`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ home, ...(reason ? { reason } : {}) }) }));
  },
  async workerHandlers(): Promise<WorkerHandler[]> {
    return (await json<{ handlers: WorkerHandler[] }>(await fetch("/api/graph-worker/handlers"))).handlers;
  },
  /** the connecting pass's passes, newest first, with how many connections each added (empty when none or not the root) */
  async connectPasses(): Promise<Array<{ id: string; status: string; started_at: string | null; finished_at: string | null; added: number | null }>> {
    const r = await fetch("/api/graph-worker/connect-passes");
    if (!r.ok) return [];
    const b = (await r.json()) as { passes?: Array<{ id: string; status: string; started_at: string | null; finished_at: string | null; added: number | null }> } | Array<never>;
    return Array.isArray(b) ? b : (b.passes ?? []);
  },
  async workerThreads(): Promise<WorkerThread[]> {
    return (await json<{ threads: WorkerThread[] }>(await fetch("/api/graph-worker/threads"))).threads;
  },
  async workerQuestions(): Promise<WorkerQuestion[]> {
    return (await json<{ questions: WorkerQuestion[] }>(await fetch("/api/graph-worker/questions"))).questions;
  },
  async answerWorkerQuestions(ids: string[], answer: string, dismiss = false): Promise<{ answered: number }> {
    return json(await fetch("/api/graph-worker/questions/answer", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ids, answer, dismiss }) }));
  },
  async workerProposals(): Promise<WorkerProposal[]> {
    return (await json<{ proposals: WorkerProposal[] }>(await fetch("/api/graph-worker/proposals"))).proposals;
  },
  async decideWorkerProposal(id: string, approve: boolean, reason = ""): Promise<unknown> {
    return json(await fetch(`/api/graph-worker/proposals/${encodeURIComponent(id)}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ approve, reason }) }));
  },
  async graphWorkerModels(): Promise<string[]> {
    return (await json<{ models: string[] }>(await fetch("/api/graph-worker/models"))).models;
  },
  async saveProfile(id: string, input: Partial<Omit<ProfileRecord, "graphWorker">> & { name: string; mcpServers: string[] | "all"; graphWorker?: import("@gwarestrin/shared").GraphWorkerSettings | null }): Promise<ProfileRecord> {
    const r = await json<{ profile: ProfileRecord }>(
      await fetch(`/api/profiles/${encodeURIComponent(id)}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(input),
      }),
    );
    return r.profile;
  },
  async deleteProfile(id: string): Promise<void> {
    const res = await fetch(`/api/profiles/${encodeURIComponent(id)}`, { method: "DELETE" });
    if (!res.ok && res.status !== 204) await json(res);
  },
};

export interface FileEntry {
  name: string;
  type: "file" | "dir" | "symlink" | "other";
  size: number;
  mtime: string;
  mode: number;
}

export const filesApi = {
  async list(agentId: string, path = ""): Promise<FileEntry[]> {
    const r = await json<{ entries: FileEntry[] }>(
      await fetch(`/api/agents/${agentId}/files?path=${encodeURIComponent(path)}`),
    );
    return r.entries;
  },
  downloadUrl(agentId: string, path: string): string {
    return `/api/agents/${agentId}/files/download?path=${encodeURIComponent(path)}`;
  },
  async upload(agentId: string, dir: string, files: FileList | File[]): Promise<void> {
    const fd = new FormData();
    for (const f of files) fd.append("file", f, f.name);
    const res = await fetch(`/api/agents/${agentId}/files/upload?path=${encodeURIComponent(dir)}`, {
      method: "POST",
      body: fd,
    });
    await json(res);
  },
  async remove(agentId: string, path: string): Promise<void> {
    const res = await fetch(`/api/agents/${agentId}/files?path=${encodeURIComponent(path)}`, { method: "DELETE" });
    if (res.status !== 204) await json(res);
  },
  async mkdir(agentId: string, path: string): Promise<void> {
    const res = await fetch(`/api/agents/${agentId}/files/mkdir`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ path }),
    });
    await json(res);
  },
};

export interface McpServerDef {
  command?: string;
  args?: string[];
  env?: Record<string, string>;
  cwd?: string;
  url?: string;
  headers?: Record<string, string>;
  auth?: "oauth" | "bearer" | false;
  bearerTokenEnv?: string;
  description?: string;
  disabled?: boolean;
}

export const mcpApi = {
  async list(): Promise<Record<string, McpServerDef>> {
    const r = await json<{ servers: Record<string, McpServerDef> }>(await fetch("/api/mcp"));
    return r.servers;
  },
  /** liveness probe per registry server (server-side, so container-network urls work) */
  async status(): Promise<Record<string, { reachable: boolean | null; httpStatus?: number; ms?: number }>> {
    const r = await json<{ servers: Array<{ name: string; reachable: boolean | null; httpStatus?: number; ms?: number }> }>(
      await fetch("/api/mcp/status"),
    );
    return Object.fromEntries(r.servers.map((s) => [s.name, s]));
  },
  async put(name: string, def: McpServerDef): Promise<Record<string, McpServerDef>> {
    const r = await json<{ servers: Record<string, McpServerDef> }>(
      await fetch(`/api/mcp/${encodeURIComponent(name)}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(def),
      }),
    );
    return r.servers;
  },
  async remove(name: string): Promise<Record<string, McpServerDef>> {
    const r = await json<{ servers: Record<string, McpServerDef> }>(
      await fetch(`/api/mcp/${encodeURIComponent(name)}`, { method: "DELETE" }),
    );
    return r.servers;
  },
};
