/** The graph pages' client: graph-rag's own routes behind the sign-in proxy (graph-rag/src/pages.js). */
const BASE = "/graph/api/";

async function call<T>(method: string, path: string, body?: unknown): Promise<T> {
  const res = await fetch(BASE + path, {
    method,
    ...(method === "GET" ? {} : { headers: { "content-type": "application/json", "x-graph-page": "1" }, body: JSON.stringify(body ?? {}) }),
  });
  const out = (await res.json().catch(() => null)) as (T & { error?: string }) | null;
  if (!res.ok || out === null) throw new Error(out?.error ?? `${res.status} ${res.statusText}`.trim());
  return out;
}
const get = <T>(path: string) => call<T>("GET", path);
const post = <T>(path: string, body?: unknown) => call<T>("POST", path, body);
const put = <T>(path: string, body: unknown) => call<T>("PUT", path, body);
const seg = encodeURIComponent;

/** the explorer (graph-rag/src/explorer.js): always the signed-in person's own view */
export type Kind = "class" | "thing" | "note" | "document";
export interface Thing {
  id: string;
  kind: Kind;
  label: string;
  /** a note: the day it was filed and how it starts */
  day?: string;
  line?: string;
  /** a class: how many of its things the person sees */
  things?: number;
}
export interface ClassThing extends Thing {
  parents: string[];
  things: number;
}
export interface Link {
  id: string;
  from: string;
  to: string;
  kind: "member" | "subclass" | "part" | "about" | "relation";
  words: string;
  /** which end depends on the other */
  needs?: "from" | "to";
}
export type GroupKey = "above" | "below" | "classes" | "members" | "things" | "notes" | "document";
export interface OpenedThing extends Thing {
  title?: string;
  text?: string;
  /** a note or document: the position it sits at, and why the person sees it when that isn't theirs */
  home?: string;
  via?: "writer" | "grant";
  description?: string | null;
  also_called?: string[];
  stands_for?: string[];
}
export interface Opened {
  thing: OpenedThing;
  groups: Array<{ key: GroupKey; total: number; items: Array<{ thing: Thing; links: Link[] }> }>;
  links: Link[];
}
export interface Expanded {
  thing: Thing;
  added: Thing[];
  groups: Array<{ key: GroupKey; total: number; left: number }>;
  links: Link[];
  full?: boolean;
}
export interface Found {
  groups: Array<{ kind: Kind; total: number; items: Thing[] }>;
}

export interface Me {
  user: string;
  person: boolean;
  scoped: boolean;
  approve: boolean;
  write: boolean;
  /** holds the organization's root: policy and the graph worker */
  root: boolean;
  positions: Array<{ id: string; name: string }>;
}
/** where one agent profile's agents stand */
export interface Placement {
  profile: string;
  label: string | null;
  /** false: no choice made, so they stand where the person does */
  placed: boolean;
  positions: Array<{ id: string; name: string; reachable: boolean }>;
  seen_at: string | null;
  updated_at: string | null;
}
export type Level = "1" | "2" | "3";
export interface HostModel {
  provider: string;
  modelId: string;
  name?: string;
}
/** the agent host as it is now */
export interface HostView {
  on: boolean;
  maxAgents?: number;
  running?: number;
  profiles: Array<{ id: string; name: string }>;
  models: HostModel[];
}
export interface WorkerChanges {
  enabled?: boolean;
  model?: string;
  instructions?: string;
  profile?: string | null;
  profile_id?: string | null;
  connect_pass?: { enabled: boolean; everyMinutes?: number } | null;
  writeGuard?: boolean;
  level_models?: Partial<Record<Level, HostModel>>;
  level_limits?: Partial<Record<Level, number>>;
  pool?: Partial<PoolSettings>;
}
export interface ConnectPass {
  id: string;
  status: string;
  started_at: string | null;
  finished_at: string | null;
  added: number | null;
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
  holds: string[];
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
  /** the profile on the agent host its agents are made under */
  profile_id?: string | null;
  connect_pass?: { enabled: boolean; everyMinutes?: number } | null;
  /** the write guard's enforcement switch (worker text carrying what its readers can't see); off by default */
  writeGuard?: boolean;
  /** a model and a limit per level of work (unset: the profile's own model, no limit) */
  level_models?: Partial<Record<Level, HostModel>>;
  level_limits?: Partial<Record<Level, number>>;
  jobs: Record<string, number>;
  things: number;
  today: { calls: number; budget: number };
  pool?: PoolSettings;
  /** threads by status, and how many started today */
  threads?: Record<string, number> & { today?: number };
  open_proposals?: number;
  /** model routes and the decision API: one that's out pauses the work that needs it */
  dependencies?: Record<string, DependencyHealth>;
  /** graph-rag's background loops: one that keeps failing shows here */
  loops?: Record<string, LoopHealth>;
  /** entries written while the grader was out, kept one level up until it grades them */
  awaiting_grading?: number;
}
export type DependencyHealth = { ok: true; at?: string | null } | { ok: false; since: string; reason: string; retry_at: string };
export type LoopHealth = { ok: true; at?: string | null } | { ok: false; since: string; failures: number; error: string };

export interface ClassLine {
  depth: number;
  name: string;
  /** the class's key, its home's id, who set its home (a person, the outline; else evidence and parents), and whether it can be moved */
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
/** a home a class may be given (a position, or Everyone) */
export interface HomeChoice {
  id: string;
  name: string;
}
/** one admin move of class homes and what followed it (graph-rag's re-homing loop) */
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
  dailyThreads: number;
  threadMinutes: number;
  keepDays: number;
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

/** a share one of this person's agents proposed; it takes effect only on the person's yes */
export interface ShareProposal {
  id: string;
  /** waiting / confirmed: the note's own write isn't approved yet */
  status: "waiting" | "confirmed" | "pending" | "executing" | "approved" | "rejected" | "failed";
  note?: string;
  /** the organization's longest share */
  max_days?: number;
  target: string;
  to: string;
  reason: string;
  expires_at: string | null;
}

/** per target: granted at once, or proposed (queued for a person to approve) */
export interface GrantResult {
  results: Array<{ target: string; to: string; granted?: boolean; proposed?: boolean; expires_at?: string | null }>;
}

/** a discovery run (one agent builds the class tree) and its exploration (one agent per class) */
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
/** a class analysis run (one agent changes the class tree from the graph's signal) and every change it made */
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

export const api = {
  me: () => get<Me>("me"),
  // the explorer; `on`: what is in the picture
  exploreClasses: () => get<{ classes: ClassThing[]; links: Link[] }>("explore/classes"),
  exploreSearch: async (q: string) => (await get<Found>(`explore/search?q=${seg(q)}`)).groups,
  exploreOpen: (id: string, on: string[]) => get<Opened>(`explore/open?id=${seg(id)}&on=${on.join(",")}`),
  exploreExpand: (id: string, on: string[], group?: GroupKey) => get<Expanded>(`explore/expand?id=${seg(id)}&on=${on.join(",")}${group ? `&group=${group}` : ""}`),
  // approvals
  queue: () => get<{ pending: Array<Record<string, unknown>> }>("queue"),
  decideQueued: (id: string, yes: boolean) => post<unknown>(`queue/${seg(id)}/${yes ? "approve" : "reject"}`),
  // positions, and where the person's agents stand
  positions: () => get<PositionsView>("positions"),
  placements: async () => (await get<{ profiles: Placement[] }>("placements")).profiles,
  place: (profile: string, positions: string[], label: string) => put<Placement>(`placements/${seg(profile)}`, { positions, label }),
  // policy and pruning
  policy: () => get<PolicyView>("policy"),
  savePolicy: (changes: Partial<OrgPolicy>) => put<{ policy: OrgPolicy }>("policy", changes),
  pruned: () => get<{ pruned: PrunedEntry[] }>("pruned"),
  pruneNow: () => post<{ pruned: number; preview: PrunePreview }>("pruned/run"),
  // sharing
  grants: () => get<{ grants: GrantView[]; canGrantStanding: boolean }>("grants"),
  shareProposals: () => get<{ proposals: ShareProposal[] }>("grants/proposals"),
  decideShareProposal: (id: string, yes: boolean, until?: string) => post<ShareProposal>(`grants/proposals/${seg(id)}/${yes ? "confirm" : "decline"}`, yes && until ? { until } : {}),
  createGrant: (input: NewGrant) => post<GrantResult>("grants", input),
  revokeGrant: (id: string) => post<unknown>(`grants/${seg(id)}/revoke`),
  /** entries the person owns (by home), for picking what to share */
  ownedEntities: async (q: string) => (await get<{ entities: Array<{ name: string; home?: { id: string; name: string } }> }>(`entities?q=${seg(q)}`)).entities,
  // the graph worker (the organization's root)
  graphWorker: () => get<GraphWorkerView>("worker"),
  saveWorker: (changes: WorkerChanges) => put<GraphWorkerView>("worker", changes),
  host: () => get<HostView>("worker/host"),
  graphWorkerModels: async () => (await get<{ models: string[] }>("worker/models")).models,
  startSurvey: (connection: string, focus: string, audience: "everyone" | "admin" = "everyone") => post<{ task: string; job: string }>("worker/survey", { connection, focus, audience }),
  workerThreads: async () => (await get<{ threads: WorkerThread[] }>("worker/threads")).threads,
  workerProposals: async () => (await get<{ proposals: WorkerProposal[] }>("worker/proposals")).proposals,
  decideWorkerProposal: (id: string, approve: boolean, reason = "") => post<unknown>(`worker/proposals/${seg(id)}`, { approve, reason }),
  connectPasses: async () => (await get<{ passes: ConnectPass[] }>("connect-passes")).passes ?? [],
  undoPass: (id: string) => post<unknown>(`connect-passes/${seg(id)}/undo`),
  // the class tree, discovery, exploration, class analysis
  classTreeView: async () => {
    const b = await get<{ classes?: ClassLine[]; homes?: HomeChoice[]; home_changes?: ClassHomeChange[] }>("classes/tree");
    return { classes: b.classes ?? [], homes: b.homes ?? [], home_changes: b.home_changes ?? [] };
  },
  /** a person moves one class's home; its subclasses, instances and explored notes follow, except those set higher */
  setClassHome: (cls: string, home: string) => post<{ homes_moved: Array<{ class: string; from: string; to: string }> }>(`classes/${seg(cls)}/corrections`, { kind: "home", value: home }),
  discovery: () => get<DiscoveryView>("classes/discovery"),
  startDiscovery: (outline: string) => post<{ run: string }>("classes/discovery", { outline }),
  startExploration: (run: string, classes?: string[]) => post<{ run: string; classes: number }>(`classes/discovery/${seg(run)}/explore`, classes?.length ? { classes } : {}),
  analysis: (run?: string) => get<AnalysisView>(`classes/analysis${run ? `?run=${seg(run)}` : ""}`),
  startAnalysis: () => post<{ run: string; empty?: boolean; summary?: string | null; filed?: number | null }>("classes/analysis"),
};
