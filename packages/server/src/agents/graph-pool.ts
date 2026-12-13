/**
 * The graph worker pool, run by the admin's workspace: one agent thread per
 * document section (or a few sections the master grouped) with its claims.
 * graph-rag holds the queue (review jobs) and composes each thread's brief
 * as its section's people see it; this claims what the pool has room for,
 * makes each thread an agent under the Graph worker profile (or wakes the
 * one it had), sends it the brief it was given (never one written here),
 * waits for its turn to end, reports back and stops it. Threads stay in the
 * rail (an admin can open one and talk to it) until they're deleted after
 * the pool's keepDays.
 *
 * Only a workspace graph-rag accepts as the organization's root gets
 * anything from the claim endpoint, so other workspaces just idle.
 */
import type { AgentRecord, GraphRole, WorkerLevel } from "@gwarestrin/shared";
import { instanceSettings, modelRefusal } from "../instance/settings.js";
import { scoped } from "../util/log.js";
import type { AgentManager } from "./manager.js";
import { McpHttpClient } from "../analyze/mcp-client.js";
import { graphTokenFor } from "./graph-token.js";

const log = scoped("graph-pool");

/**
 * A turn that died on the model's connection or availability (the provider
 * dropped, timed out, ran out of credit, rate-limited, or failed), as pi
 * reports it after its own retries: an outage, not something wrong with the
 * work. Matches graph-rag's isOutage for its own calls (health.js).
 */
export function isModelOutage(ended: string): boolean {
  return /connection error|terminated|timed? ?out|fetch failed|socket hang up|ECONN|ETIMEDOUT|EAI_AGAIN|ENOTFOUND|overloaded|rate.?limit|\b(402|408|429|5\d\d)\b|insufficient credits|service unavailable|bad gateway/i.test(ended);
}

export type GraphCall = (path: string, init?: { method?: "GET" | "PUT" | "POST"; body?: unknown }) => Promise<{ status: number; body: unknown } | null>;

export interface ClaimedThread {
  job: string;
  /** the level of work the master gave it (1 quick check, 2 investigation, 3 broad): picks its model */
  level?: number | undefined;
  /** the section (or the first of its sections) the thread reconciles: its "entry" for what it sees */
  entry: string;
  /** a label for the rail: the claims' classes and attributes, never a title or a text */
  name: string;
  agent_id: string | null;
  minutes: number;
  /** the brief graph-rag composed (a read, recorded against the thread's floor there) or the resume message */
  message: string;
}

interface PoolStatus {
  pool?: { poolSize: number; keepDays: number };
  /** filing threads by status (pending, running, ...) */
  threads?: Record<string, number>;
  open_questions?: number;
  open_proposals?: number;
  master?: { on: boolean; halted: boolean; handlers: number; signals: number; intake?: number } | null;
}

interface ClaimedHandler {
  job: string;
  worker: string;
  title: string;
  message: string;
}

/** a thread's agent name: readable in the rail, unique */
export const threadName = (title: string, job: string): string => `graph · ${title.replace(/\s+/g, " ").trim().slice(0, 48)} · ${job.slice(0, 4)}`;
export const LIAISON_NAME = "Graph liaison";
export const CONNECTOR_NAME = "Graph connecting pass";
export const MASTER_NAME = "Graph orchestrator"; // the role kind stays `master` (NEEDS A RULING F13): only the name people see changes (R7)
/** a handler's agent name: in the rail, for the operator to open */
export const handlerName = (title: string, job: string): string => `handler · ${title.replace(/\s+/g, " ").trim().slice(0, 44)} · ${job.slice(0, 4)}`;
const MASTER_IDLE_MS = 10 * 60_000;
const MASTER_TURN_MS = 60 * 60_000;
/** a master turn with no event this long is a stalled request: aborted, and the master told to carry on */
const MASTER_STALL_MS = 5 * 60_000;
const MASTER_NUDGES = 2;
const CARRY_ON =
  "Your last request stalled and was stopped. Carry on with the signals above from where you were: check what you already started (worker_status) before starting anything again.";
const CUT_OFF =
  "Your last reply was cut off (it was too long, or the model failed) before you finished. Carry on with the signals above from where you were: check what you already started (worker_status) before starting anything again, and start workers a few at a time, keeping each call short.";
const HANDLER_TURN_MS = 20 * 60_000;
const VISIT_MS = 20 * 60_000;
/** how long filing must have been quiet before a connecting pass starts */
const QUIET_MS = 5 * 60_000;
/** visits between compactions of the pass agent's conversation */
const VISITS_PER_COMPACT = 8;

/** one visit of the connecting pass: the note and what to do with it (the wording is connect-1's) */
export const visitMessage = (n: { note: string; day?: string | null; title?: string | null; text?: string | null }): string =>
  `THE NOTE ${n.note}${n.day ? ` (${n.day})` : ""}: ${JSON.stringify((n.title ? `${n.title}: ` : "") + (n.text ?? ""))}\n\nLook at what lies within two connections of it (graph-rag_open_node on the note, then on what it is connected to). Add the connections this note's part of the graph is missing, if any; then answer with one short sentence.`;

/** the connecting pass's switch and interval, from the Graph worker profile (on unless switched off) */
export function passSettings(settings: { connectPass?: { enabled: boolean; everyMinutes?: number | undefined } | undefined } | undefined): { enabled: boolean; everyMs: number } {
  const c = settings?.connectPass;
  const minutes = typeof c?.everyMinutes === "number" && c.everyMinutes >= 1 ? c.everyMinutes : 60;
  return { enabled: c?.enabled !== false, everyMs: minutes * 60_000 };
}

export class GraphPool {
  /** threads running now: job -> the model it runs on ("provider/modelId", or "" for the profile's own) */
  private readonly active = new Map<string, string>();
  private masterBusy = false;
  private lastMasterTurn = 0;
  private handlersBusy = false;
  private passBusy = false;
  private lastPass = 0;
  /** the last tick at which anything was on its way to being filed (intake, the orchestrator's signals, threads) */
  private lastFilingBusy = Date.now();
  /** the last connecting pass, for the panel: when, how many notes visited, how many connections it added */
  lastPassResult: { at: string; pass: string | null; visited: number; added: number; error?: string } | null = null;
  private ticking = false;
  private lastCleanup = 0;
  private timer: NodeJS.Timeout | null = null;

  constructor(
    private readonly manager: AgentManager,
    private readonly call: GraphCall,
    private readonly maxAgents: () => number = () => instanceSettings().maxAgents ?? 2,
    private readonly stallMs: number = MASTER_STALL_MS,
  ) {}

  /**
   * Graph agents that ran before a restart lost their process but not their
   * sandbox (a microVM keeps its memory while it exists): give those back,
   * keeping their conversations.
   */
  async releaseOrphans(): Promise<number> {
    let n = 0;
    for (const a of this.manager.store.list()) {
      if (!a.graphRole || this.manager.getRunning(a.id)) continue;
      await this.manager.releaseAgent(a.id).then(() => n++, () => undefined);
    }
    if (n) log.info(`gave back ${n} graph agent sandbox(es) left from before the restart`);
    return n;
  }

  /**
   * Running handlers and workers the operator opened hold a slot until given
   * back: a handler once its decision is recorded, any of them after a
   * quarter of an hour idle. (The master gives itself back in its own turn.)
   */
  async releaseIdle(): Promise<void> {
    let decided: Set<string> | null = null;
    for (const a of this.manager.store.list()) {
      const role = a.graphRole;
      if (!role || role.kind === "master" || role.kind === "liaison" || role.kind === "connector") continue;
      if (role.kind === "worker" && this.active.has(role.job)) continue; // the pool is running it
      const agent = this.manager.getRunning(a.id);
      if (!agent || agent.busy) continue;
      let release = agent.idleMs() > 15 * 60_000;
      if (!release && role.kind === "handler") {
        if (!decided) {
          const hs = await this.call("/api/worker/handlers");
          decided = new Set(((hs?.status === 200 ? (hs.body as { handlers?: Array<{ id: string; status: string }> }).handlers : []) ?? []).filter((h) => h.status === "done").map((h) => h.id));
        }
        release = decided.has(role.job) && agent.idleMs() > 30_000;
      }
      if (release) await this.manager.releaseAgent(a.id).catch((e) => log.warn(`release ${a.name}: ${e instanceof Error ? e.message : String(e)}`));
    }
  }

  start(intervalMs = 15_000): void {
    void this.releaseOrphans().catch(() => undefined);
    this.timer = setInterval(() => void this.tick().catch((e) => log.warn(`tick: ${e instanceof Error ? e.message : String(e)}`)), intervalMs);
    this.timer.unref?.();
  }

  stop(): void {
    if (this.timer) clearInterval(this.timer);
  }

  /** one round: claim what there's room for, start those threads, keep the liaison, clean up */
  async tick(): Promise<{ started: number }> {
    if (this.ticking) return { started: 0 };
    this.ticking = true;
    try {
      const profile = this.manager.profiles.graphWorker();
      if (!profile) return { started: 0 };
      const st = await this.call("/api/worker");
      if (st?.status !== 200) return { started: 0 }; // not the organization's root, or no graph
      const status = st.body as PoolStatus;
      const size = status.pool?.poolSize ?? 0;
      await this.releaseIdle().catch((e) => log.warn(`release idle: ${e instanceof Error ? e.message : String(e)}`));
      if (status.master?.on) {
        // the master's inbox and the handlers run alongside the pool (they don't take worker slots)
        void this.masterTurn(profile.id).catch((e) => log.warn(`master: ${e instanceof Error ? e.message : String(e)}`));
        void this.startHandlers(profile.id).catch((e) => log.warn(`handlers: ${e instanceof Error ? e.message : String(e)}`));
      } else if ((status.open_questions ?? 0) + (status.open_proposals ?? 0) > 0) await this.ensureLiaison(profile.id);
      if (Date.now() - this.lastCleanup > 3_600_000) {
        this.lastCleanup = Date.now();
        await this.cleanup(status.pool?.keepDays ?? 14).catch((e) => log.warn(`cleanup: ${e instanceof Error ? e.message : String(e)}`));
      }
      // the connecting pass: while the pool runs at all (size above 0), once filing has gone quiet (nothing pending or
      // running), at most once per interval
      // a note put on record waits in the intake, then in a batch for the orchestrator, before its thread exists:
      // the pass waits until nothing has been on its way for QUIET_MS, so it visits notes after they are filed
      const filing = (status.threads?.pending ?? 0) + (status.threads?.running ?? 0) + this.active.size + (status.master?.intake ?? 0) + (status.master?.signals ?? 0);
      if (filing) this.lastFilingBusy = Date.now();
      const pass = passSettings(profile.graphWorker);
      if (pass.enabled && size > 0 && !filing && Date.now() - this.lastFilingBusy > QUIET_MS && !this.passBusy && Date.now() - this.lastPass > pass.everyMs && this.manager.runningCount() < this.maxAgents()) {
        void this.connectPass(profile.id).catch((e) => log.warn(`connecting pass: ${e instanceof Error ? e.message : String(e)}`));
      }
      // with a master, workers leave one agent slot free: the master's turns and handlers never starve
      const reserve = status.master?.on ? 1 : 0;
      const room = Math.min(size - this.active.size, this.maxAgents() - this.manager.runningCount() - reserve);
      if (room <= 0) return { started: 0 };
      // a model with a limit (one on the organization's own hardware) gets no more threads than it can serve at once
      const groups = this.levelGroups();
      const claimed = await this.call("/api/worker/threads/claim", { method: "POST", body: { limit: room, ...(groups.length ? { groups } : {}) } });
      const threads = claimed?.status === 200 ? ((claimed.body as { threads?: ClaimedThread[] }).threads ?? []) : [];
      for (const t of threads) void this.run(t, profile.id);
      return { started: threads.length };
    } finally {
      this.ticking = false;
    }
  }

  /** the model a new thread of this level runs on: its level's model, else the profile's own, else the workspace's default */
  private newThreadModelKey(level: number | undefined): string {
    const profile = this.manager.profiles.graphWorker();
    const ok = (m: { provider: string; modelId: string } | null | undefined) => (m && !modelRefusal(m.provider, m.modelId) ? `${m.provider}/${m.modelId}` : null);
    return ok(profile?.graphWorker?.levelModels?.[String(level) as WorkerLevel]) ?? ok(profile?.defaults?.model) ?? ok(this.manager.defaultModel?.()) ?? "";
  }

  /** the model a claimed thread runs on: a resumed one keeps its agent's own */
  private threadModelKey(t: ClaimedThread): string {
    const own = t.agent_id ? this.manager.store.get(t.agent_id)?.model : null;
    return own ? `${own.provider}/${own.modelId}` : this.newThreadModelKey(t.level);
  }

  /** each limited model and its limit: the lowest limit among the levels that run on it */
  private modelCaps(): Map<string, number> {
    const limits = this.manager.profiles.graphWorker()?.graphWorker?.levelLimits ?? {};
    const caps = new Map<string, number>();
    for (const l of ["1", "2", "3"] as WorkerLevel[]) {
      const lim = limits[l];
      if (typeof lim !== "number" || lim < 1) continue;
      const key = this.newThreadModelKey(Number(l));
      caps.set(key, Math.min(caps.get(key) ?? Infinity, lim));
    }
    return caps;
  }

  private busyOn(key: string): number {
    return [...this.active.values()].filter((k) => k === key).length;
  }

  /**
   * The levels whose model has a limit, grouped by model, with how many more
   * threads that model takes now (0 = a thread with no level). A hint for
   * graph-rag's claim; run() checks each thread's real model again.
   */
  levelGroups(): Array<{ levels: number[]; room: number }> {
    const caps = this.modelCaps();
    const byModel = new Map<string, number[]>();
    for (const l of [0, 1, 2, 3]) {
      const key = this.newThreadModelKey(l || undefined);
      if (caps.has(key)) byModel.set(key, [...(byModel.get(key) ?? []), l]);
    }
    return [...byModel].map(([key, levels]) => ({ levels, room: Math.max(0, caps.get(key)! - this.busyOn(key)) }));
  }

  /** one thread's turn, start to report */
  async run(t: ClaimedThread, profileId: string): Promise<void> {
    // its model is full (a resumed thread keeps its agent's model, whatever its level): back to the queue, keeping its tries.
    // Checked before anything is awaited, so threads started in the same tick can't pass the limit together.
    const model = this.threadModelKey(t);
    const cap = this.modelCaps().get(model);
    if (cap !== undefined && this.busyOn(model) >= cap) {
      log.info(`thread ${t.job.slice(0, 8)} (${t.name}) waits: ${model.split("/").at(-1)} is at its limit (${cap})`);
      await this.call(`/api/worker/threads/${t.job}/release`, { method: "POST", body: {} }).catch(() => null);
      return;
    }
    this.active.set(t.job, model);
    let agentId: string | null = t.agent_id && this.manager.store.get(t.agent_id) ? t.agent_id : null;
    try {
      if (!agentId) {
        const role: GraphRole = { kind: "worker", job: t.job, entry: t.entry, title: t.name };
        // the model for its level of work, when the profile names one (else the profile's own)
        const levelModel = this.manager.profiles.graphWorker()?.graphWorker?.levelModels?.[String(t.level) as "1" | "2" | "3"];
        const record = await this.manager.createAgent({ name: threadName(t.name, t.job), profileId, ...(levelModel && !modelRefusal(levelModel.provider, levelModel.modelId) ? { model: levelModel } : {}) }, { graphRole: role });
        agentId = record.id;
        await this.call(`/api/worker/threads/${t.job}/agent`, { method: "POST", body: { agent_id: agentId } });
      }
      if (!this.manager.getRunning(agentId)) await this.manager.start(agentId);
      const settled = this.manager.waitSettled(agentId, t.minutes * 60_000);
      settled.catch(() => undefined); // awaited below; never unhandled
      // a resumed conversation may compact before the prompt is taken: that's part of the turn
      await this.manager.promptAgent(agentId, t.message, t.minutes * 60_000);
      await settled;
      // a turn that ended on a model error (after pi's own retries) or a stop hasn't done its work:
      // it goes back for another try, in the same conversation, instead of counting as done
      const turn = await this.manager.lastTurn(agentId);
      if (turn.ended) {
        log.warn(`thread ${t.job.slice(0, 8)} (${t.name}): ${turn.ended}`);
        const summary = turn.text ? `${turn.text}\n\n(${turn.ended})` : turn.ended;
        // the model's connection, not the work: graph-rag waits it out without spending a try
        const outage = isModelOutage(turn.ended) ? turn.ended : undefined;
        await this.call(`/api/worker/threads/${t.job}/finish`, { method: "POST", body: { status: "failed", summary, ...(outage ? { outage } : {}) } });
      } else {
        await this.call(`/api/worker/threads/${t.job}/finish`, { method: "POST", body: { status: "done", summary: turn.text } });
        log.info(`thread ${t.job.slice(0, 8)} (${t.name}) finished`);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      log.warn(`thread ${t.job.slice(0, 8)} (${t.name}) failed: ${message}`);
      if (agentId) await this.manager.abortAgent(agentId);
      await this.call(`/api/worker/threads/${t.job}/finish`, { method: "POST", body: { status: "failed", summary: message } }).catch(() => null);
    } finally {
      // a finished turn gives back its sandbox (a microVM holds memory while it exists); the conversation is kept
      const done = agentId;
      if (done) await this.manager.releaseAgent(done).catch((e) => log.warn(`release ${done.slice(0, 8)}: ${e instanceof Error ? e.message : String(e)}`));
      this.active.delete(t.job);
    }
  }

  /**
   * The master's turn: when signals wait, wake it (one at a time), give it
   * them as one message, and wait for its turn to end; compact its context
   * after a batch; give back its sandbox when it's been idle a while (its
   * conversation is kept: it runs for a long time, not continuously).
   */
  async masterTurn(profileId: string): Promise<void> {
    if (this.masterBusy) return;
    this.masterBusy = true;
    try {
      const master = await this.ensureMaster(profileId);
      const res = await this.call("/api/worker/signals");
      const body = (res?.status === 200 ? res.body : null) as { signals?: Array<{ id: string; kind: string }>; message?: string } | null;
      const signals = body?.signals ?? [];
      if (!signals.length) {
        if (this.manager.getRunning(master.id) && Date.now() - this.lastMasterTurn > MASTER_IDLE_MS) {
          await this.manager.releaseAgent(master.id).catch((e) => log.warn(`release master: ${e instanceof Error ? e.message : String(e)}`));
        }
        return;
      }
      if (!this.manager.getRunning(master.id)) {
        if (this.manager.runningCount() >= this.maxAgents()) return; // no room right now: next tick
        await this.manager.start(master.id);
      }
      let next = body?.message ?? "";
      for (let nudge = 0; ; nudge++) {
        const settled = this.manager.waitSettled(master.id, MASTER_TURN_MS);
        settled.catch(() => undefined);
        await this.manager.promptAgent(master.id, next, MASTER_STALL_MS);
        if (nudge === 0) await this.call("/api/worker/signals/ack", { method: "POST", body: { ids: signals.map((x) => x.id) } });
        if ((await this.settleOrStall(master.id, settled)) === "settled") {
          // a turn cut off at the output limit or ended by a model error hasn't handled its signals: carry on
          const turn = await this.manager.lastTurn(master.id);
          if (!turn.ended || turn.ended === "the turn was stopped") break;
          if (nudge >= MASTER_NUDGES) {
            log.warn(`the master's turn ended badly again (${turn.ended}): given back, it starts afresh with its conversation next tick`);
            await this.manager.releaseAgent(master.id).catch(() => undefined);
            return;
          }
          log.warn(`the master's turn ended badly (${turn.ended}): told to carry on`);
          next = CUT_OFF;
          continue;
        }
        next = CARRY_ON;
        // a stalled request: stop it (that ends the turn) and carry on, a couple of times; then start it afresh next tick
        await this.manager.abortAgent(master.id);
        await settled.catch(() => undefined);
        if (nudge >= MASTER_NUDGES) {
          log.warn("the master stalled again: given back, it starts afresh with its conversation next tick");
          await this.manager.releaseAgent(master.id).catch(() => undefined);
          return;
        }
        log.warn(`the master's request stalled (${Math.round(this.stallMs / 60_000)} min without an event): stopped, told to carry on`);
      }
      this.lastMasterTurn = Date.now();
      // a batch is a lot to keep: compact between batches
      if (signals.some((x) => x.kind === "batch")) await this.manager.compactAgent(master.id).catch((e) => log.warn(`compact master: ${e instanceof Error ? e.message : String(e)}`));
      log.info(`master handled ${signals.length} signal(s)`);
    } finally {
      this.masterBusy = false;
    }
  }

  /** the turn ends, or goes quiet past the stall limit */
  private settleOrStall(id: string, settled: Promise<void>): Promise<"settled" | "stalled"> {
    return new Promise((resolve, reject) => {
      const timer = setInterval(() => {
        const agent = this.manager.getRunning(id) as { quietMs?: () => number } | undefined;
        if ((agent?.quietMs?.() ?? 0) > this.stallMs) {
          clearInterval(timer);
          resolve("stalled");
        }
      }, Math.max(10, Math.min(30_000, this.stallMs / 4)));
      settled.then(
        () => (clearInterval(timer), resolve("settled")),
        (e) => (clearInterval(timer), reject(e)),
      );
    });
  }

  /**
   * The connecting pass, one more kind of job for the pool's agents: an agent under the Graph worker profile with the
   * connector role (graph-rag sees it as the root, with only the pass calls and reads). The pool lists the notes filed
   * since the last pass with that agent's own token (pass_sections opens the pass for it), sends the agent one note
   * per prompt, and finishes the pass (pass_finish). It only adds connections; graph-rag counts them on the pass.
   */
  async connectPass(profileId: string): Promise<{ visited: number; added: number } | null> {
    if (this.passBusy) return null;
    this.passBusy = true;
    this.lastPass = Date.now();
    let agentId: string | null = null;
    let visited = 0;
    let passId: string | null = null;
    try {
      // no graph connection here (yet): no pass, and no agent made for one
      const url = this.manager.mcpServerUrl?.("graph-rag") ?? process.env.GWARESTRIN_GRAPH_MCP_URL;
      if (!url) return null;
      const agent = this.manager.store.list().find((a) => a.graphRole?.kind === "connector") ?? (await this.manager.createAgent({ name: CONNECTOR_NAME, profileId }, { graphRole: { kind: "connector" } }));
      agentId = agent.id;
      const token = graphTokenFor(agent, this.manager.profiles.resolve(agent.profileId));
      if (!token) throw new Error("no graph-rag token for the pass");
      const mcp = new McpHttpClient(url, token);
      const notes: Array<{ note: string; day?: string | null; title?: string | null; text?: string | null }> = [];
      for (let offset = 0; ; ) {
        const page = JSON.parse(await mcp.callTool("pass_sections", { limit: 200, offset })) as { pass?: string; sections?: typeof notes; next_offset?: number; error?: string };
        if (page.error) throw new Error(page.error);
        passId = page.pass ?? passId;
        notes.push(...(page.sections ?? []));
        if (typeof page.next_offset !== "number" || page.next_offset <= offset) break;
        offset = page.next_offset;
      }
      // nothing new: the pass stays open (the next one lists from the same point), nothing to finish
      if (!notes.length) return { visited: 0, added: 0 };
      log.info(`connecting pass ${(passId ?? "").slice(0, 8)}: ${notes.length} note(s) to visit`);
      for (const n of notes) {
        if (!this.manager.getRunning(agentId)) await this.manager.start(agentId);
        const settled = this.manager.waitSettled(agentId, VISIT_MS);
        settled.catch(() => undefined);
        await this.manager.promptAgent(agentId, visitMessage(n), VISIT_MS);
        await settled;
        visited++;
        const turn = await this.manager.lastTurn(agentId);
        if (turn.ended) log.warn(`connecting pass, note ${n.note}: ${turn.ended}`);
        if (visited % VISITS_PER_COMPACT === 0) await this.manager.compactAgent(agentId).catch(() => undefined);
      }
      const done = JSON.parse(await mcp.callTool("pass_finish", {})) as { pass?: string; added?: number; error?: string };
      if (done.error) throw new Error(done.error);
      const added = Number(done.added ?? 0);
      this.lastPassResult = { at: new Date().toISOString(), pass: done.pass ?? passId, visited, added };
      if (visited) log.info(`connecting pass ${(done.pass ?? "").slice(0, 8)} finished: ${visited} note(s) visited, ${added} connection(s) added`);
      return { visited, added };
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      this.lastPassResult = { at: new Date().toISOString(), pass: passId, visited, added: 0, error: message };
      throw e;
    } finally {
      const id = agentId;
      if (id && this.manager.getRunning(id)) await this.manager.releaseAgent(id).catch(() => undefined);
      this.passBusy = false;
    }
  }

  async ensureMaster(profileId: string): Promise<AgentRecord> {
    const existing = this.manager.store.list().find((a) => a.graphRole?.kind === "master");
    if (existing) return existing;
    log.info("making the graph orchestrator");
    return this.manager.createAgent({ name: MASTER_NAME, profileId }, { graphRole: { kind: "master" } });
  }

  /**
   * Start handlers the master asked for, one at a time: each explains its
   * stopped worker to the operator in its first turn, then waits in the rail
   * (its sandbox given back) until the operator opens it and decides.
   */
  async startHandlers(profileId: string): Promise<void> {
    if (this.handlersBusy || this.manager.runningCount() >= this.maxAgents()) return;
    this.handlersBusy = true;
    try {
      const res = await this.call("/api/worker/handlers/claim", { method: "POST", body: {} });
      const handlers = res?.status === 200 ? ((res.body as { handlers?: ClaimedHandler[] }).handlers ?? []) : [];
      for (const h of handlers) {
        let id: string | null = null;
        try {
          const record = await this.manager.createAgent({ name: handlerName(h.title, h.job), profileId }, { graphRole: { kind: "handler", job: h.job, worker: h.worker, title: h.title } });
          id = record.id;
          await this.manager.start(id);
          const settled = this.manager.waitSettled(id, HANDLER_TURN_MS);
          settled.catch(() => undefined);
          await this.manager.promptAgent(id, h.message, HANDLER_TURN_MS);
          await settled;
        } catch (e) {
          log.warn(`handler ${h.job.slice(0, 8)}: ${e instanceof Error ? e.message : String(e)}`);
        } finally {
          await this.call(`/api/worker/handlers/${h.job}/waiting`, { method: "POST", body: { agent_id: id } }).catch(() => null);
          if (id) await this.manager.releaseAgent(id).catch(() => undefined);
        }
      }
    } finally {
      this.handlersBusy = false;
    }
  }

  /** the liaison exists (stopped until an admin opens it) whenever something waits on the admin */
  async ensureLiaison(profileId: string): Promise<AgentRecord> {
    const existing = this.manager.store.list().find((a) => a.graphRole?.kind === "liaison");
    if (existing) return existing;
    log.info("questions or proposals are waiting: making the liaison");
    return this.manager.createAgent({ name: LIAISON_NAME, profileId }, { graphRole: { kind: "liaison" } });
  }

  /** finished threads go after keepDays (their entry's record stays in graph-rag) */
  async cleanup(keepDays: number): Promise<number> {
    const res = await this.call("/api/worker/threads");
    if (res?.status !== 200) return 0;
    const jobs = new Map(((res.body as { threads?: Array<{ id: string; status: string; updated_at?: string }> }).threads ?? []).map((t) => [t.id, t]));
    const cutoff = Date.now() - keepDays * 86_400_000;
    let removed = 0;
    for (const a of this.manager.store.list()) {
      if (a.graphRole?.kind !== "worker" || this.manager.getRunning(a.id) || this.active.has(a.graphRole.job)) continue;
      const job = jobs.get(a.graphRole.job);
      const finished = !job || job.status === "done" || job.status === "failed";
      const last = Date.parse(job?.updated_at ?? a.createdAt);
      if (finished && Number.isFinite(last) && last < cutoff) {
        await this.manager.deleteAgent(a.id, true).catch((e) => log.warn(`delete ${a.name}: ${e instanceof Error ? e.message : String(e)}`));
        removed++;
      }
    }
    // handlers whose stop was settled a day ago leave the rail
    const hs = await this.call("/api/worker/handlers");
    const handlerJobs = new Map(((hs?.status === 200 ? (hs.body as { handlers?: Array<{ id: string; status: string; updated_at?: string }> }).handlers : []) ?? []).map((h) => [h.id, h]));
    for (const a of this.manager.store.list()) {
      if (a.graphRole?.kind !== "handler" || this.manager.getRunning(a.id)) continue;
      const h = handlerJobs.get(a.graphRole.job);
      if (h?.status === "done" && Date.parse(h.updated_at ?? "") < Date.now() - 86_400_000) {
        await this.manager.deleteAgent(a.id, true).catch(() => undefined);
        removed++;
      }
    }
    if (removed) log.info(`removed ${removed} finished thread(s) older than ${keepDays} days`);
    return removed;
  }
}
