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

/**
 * December: discovery and exploration get no short time limit and no token cap: how long they take is not
 * predictable (the user: "why would you ever want a token limit on a process that is inherently non deterministic in
 * time and complexity"). A day is only there so a turn that never ends is noticed.
 */
const DISCOVERY_TURN_MS = 24 * 60 * 60_000;
/** a turn cut off by the model (an outage, a cut reply) is told to carry on, a few times */
const DISCOVERY_NUDGES = 3;
const TREE_CARRY_ON =
  "Your last turn was cut off (the model failed, or the reply was too long) before you finished. Carry on from where you were: graph-rag_list_classes shows the classes you already made.";
const EXPLORE_CARRY_ON =
  "Your last turn was cut off (the model failed, or the reply was too long) before you finished. Carry on from where you were: graph-rag_search_graph shows the instances you already made; make none twice.";
/**
 * A model caught in a loop (the same call with the same arguments, again and again: on gwnext GLM called
 * `mcp {action:"tool"}` 445 times in one exploration turn) is not doing work: its turn is stopped and it is told to
 * carry on differently. This watches what it does; it is not a limit on how long or how much it works.
 */
const REPEAT_LIMIT = 20;
const LOOP_CARRY_ON = (call: string) =>
  `You made the same call (${call.slice(0, 120)}) ${REPEAT_LIMIT} times in a row with the same arguments, and it changes nothing: your turn was stopped. Don't repeat it. A call through the mcp tool names the tool it calls in "tool", with its arguments in "args", for example mcp({ tool: "graph-rag_find_rows", args: { table: "mssql:dbo_Employee" } }). Carry on with your task from where you were.`;
const ANALYSIS_CARRY_ON =
  "Your last turn was cut off (the model failed, or the reply was too long) before you finished. Carry on from where you were: graph-rag_class_signals shows the tree as it stands now, with the changes you already made; make none twice.";
/** the class analysis agent's name in the rail */
export const analystName = (run: string): string => `graph · class analysis · ${run.slice(-4)}`;
/** the discovery agent's and an exploration agent's names in the rail */
export const discoveryName = (run: string): string => `graph · discovery · ${run.slice(-4)}`;
export const explorerName = (name: string, run: string): string => `explore · ${name.replace(/\s+/g, " ").trim().slice(0, 40)} · ${run.slice(-4)}`;

export interface ExploreJob {
  class: string;
  name: string;
  status: string;
  brief: string;
}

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
  /** December: the discovery run whose agent is running here, and the run being explored */
  private discovering: string | null = null;
  private exploring: string | null = null;
  /** December: the class analysis run whose agent is running here */
  private analyzing: string | null = null;
  /** exploration agents made but not yet running (they count against the workspace's agents already) */
  private starting = 0;
  /** how long a discovery or exploration agent waits after a model outage before carrying on */
  outageWaitMs = 30_000;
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
      if (role.kind === "discovery" || role.kind === "explorer" || role.kind === "analyst") continue; // their runner gives them back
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
      // while the class analysis changes the tree, no filing thread or connecting pass starts (notes wait in the intake)
      if (this.analyzing) return { started: 0 };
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
      // December: the loop guard of discovery and exploration watches a filing thread too (on gwnext a worker called
      // mcp {action:"keep_piece"} 700 times in one turn): stopped and told how to call, up to DISCOVERY_NUDGES times
      let next = t.message;
      let looped: string | null = null;
      for (let n = 0; ; n++) {
        const watch = this.watchLoop(agentId);
        try {
          const settled = this.manager.waitSettled(agentId, t.minutes * 60_000);
          settled.catch(() => undefined); // awaited below; never unhandled
          // a resumed conversation may compact before the prompt is taken: that's part of the turn
          await this.manager.promptAgent(agentId, next, t.minutes * 60_000);
          await settled;
        } finally {
          looped = watch.stop();
        }
        if (!looped || n >= DISCOVERY_NUDGES) break;
        if (!this.manager.getRunning(agentId)) await this.manager.start(agentId);
        next = LOOP_CARRY_ON(looped);
      }
      // a turn that ended on a model error (after pi's own retries) or a stop hasn't done its work:
      // it goes back for another try, in the same conversation, instead of counting as done
      const last = await this.manager.lastTurn(agentId);
      const turn = looped ? { ...last, ended: `stopped in a loop: the same call ${REPEAT_LIMIT} times in a row (${looped.slice(0, 100)})` } : last;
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

  /* ---- December: discovery, then exploration (graph-rag holds the runs, composes the briefs and answers the tools) ---- */

  /** what runs here now, for the panel */
  discoveryState(): { discovering: string | null; exploring: string | null; analyzing: string | null } {
    return { discovering: this.discovering, exploring: this.exploring, analyzing: this.analyzing };
  }

  /**
   * One agent turn that carries on when the model cut it off: the brief first, then "carry on" up to
   * DISCOVERY_NUDGES times, in the same conversation. No short limit (DISCOVERY_TURN_MS).
   */
  /**
   * Watch a running agent for a loop: the same call with the same arguments REPEAT_LIMIT times in a row aborts its
   * turn. `stop()` ends the watch and returns the call it looped on, or null.
   */
  private watchLoop(agentId: string): { stop: () => string | null } {
    const agent = this.manager.getRunning(agentId) as { on?: (e: string, f: (ev: unknown) => void) => void; off?: (e: string, f: (ev: unknown) => void) => void } | undefined;
    let last = "";
    let same = 0;
    let looped: string | null = null;
    const onEvent = (raw: unknown) => {
      const ev = raw as { type?: string; toolName?: string; args?: unknown };
      if (ev?.type !== "tool_execution_start" || looped) return;
      const call = `${ev.toolName ?? "?"} ${JSON.stringify(ev.args ?? {})}`;
      same = call === last ? same + 1 : 1;
      last = call;
      if (same >= REPEAT_LIMIT) {
        looped = call;
        log.warn(`${this.manager.store.get(agentId)?.name ?? agentId}: the same call ${same} times in a row (${call.slice(0, 100)}): stopped`);
        void this.manager.abortAgent(agentId).catch(() => undefined);
      }
    };
    agent?.on?.("event", onEvent);
    return {
      stop: () => {
        agent?.off?.("event", onEvent);
        return looped;
      },
    };
  }

  private async longTurn(agentId: string, message: string, carryOn: string): Promise<{ text: string; ended: string | null }> {
    let next = message;
    for (let n = 0; ; n++) {
      if (!this.manager.getRunning(agentId)) await this.manager.start(agentId);
      // a loop: the same call with the same arguments REPEAT_LIMIT times in a row stops the turn
      const watch = this.watchLoop(agentId);
      let looped: string | null = null;
      let turn: { text: string; ended: string | null };
      try {
        const settled = this.manager.waitSettled(agentId, DISCOVERY_TURN_MS);
        settled.catch(() => undefined);
        await this.manager.promptAgent(agentId, next, DISCOVERY_TURN_MS);
        await settled;
        turn = await this.manager.lastTurn(agentId);
      } finally {
        looped = watch.stop();
      }
      if (looped) {
        if (n >= DISCOVERY_NUDGES) return { text: turn.text, ended: `stopped in a loop: the same call ${REPEAT_LIMIT} times in a row (${String(looped).slice(0, 100)})` };
        next = LOOP_CARRY_ON(looped);
        continue;
      }
      next = carryOn;
      if (!turn.ended || turn.ended === "the turn was stopped" || n >= DISCOVERY_NUDGES) return turn;
      log.warn(`${this.manager.store.get(agentId)?.name ?? agentId}: ${turn.ended}; told to carry on`);
      // the model's connection: give it a moment before carrying on
      if (isModelOutage(turn.ended)) await new Promise((r) => setTimeout(r, this.outageWaitMs));
    }
  }

  /**
   * Start discovery (the admin, from the Graph worker panel): graph-rag records the run with the people's outline and
   * composes the brief; one agent under the Graph worker profile (role discovery: the discovery claim, the class tools,
   * the sources through graph-rag) builds the class tree. Exploration follows when it is done.
   */
  async startDiscovery(outline: string): Promise<{ status: number; body: unknown }> {
    if (this.discovering) return { status: 409, body: { error: `discovery run ${this.discovering} is still running` } };
    if (this.analyzing) return { status: 409, body: { error: `class analysis ${this.analyzing} is still running` } };
    if (this.exploring) return { status: 409, body: { error: `run ${this.exploring} is still being explored` } };
    const profile = this.manager.profiles.graphWorker();
    if (!profile) return { status: 409, body: { error: "no profile holds the Graph worker role" } };
    const r = await this.call("/api/classes/discovery", { method: "POST", body: { outline: String(outline ?? "") } });
    if (!r) return { status: 409, body: { error: "this workspace has no knowledge graph" } };
    if (r.status !== 200) return r;
    const { run, brief } = r.body as { run: string; brief: string };
    this.discovering = run;
    void this.runDiscovery(run, brief, profile.id).catch((e) => log.warn(`discovery ${run}: ${e instanceof Error ? e.message : String(e)}`));
    return { status: 200, body: { run } };
  }

  private async runDiscovery(run: string, brief: string, profileId: string): Promise<void> {
    const slot = `discovery:${run}`;
    this.active.set(slot, "");
    let agentId: string | null = null;
    let ok = false;
    try {
      await this.call(`/api/classes/discovery/${encodeURIComponent(run)}/status`, { method: "POST", body: { status: "running" } });
      log.info(`discovery ${run}: starting the discovery agent`);
      agentId = (await this.manager.createAgent({ name: discoveryName(run), profileId }, { graphRole: { kind: "discovery", run } })).id;
      const turn = await this.longTurn(agentId, brief, TREE_CARRY_ON);
      ok = !turn.ended;
      await this.call(`/api/classes/discovery/${encodeURIComponent(run)}/status`, { method: "POST", body: { status: ok ? "done" : "failed", summary: turn.ended ? `${turn.text}\n\n(${turn.ended})` : turn.text } });
      log.info(`discovery ${run}: ${ok ? "done" : `failed (${turn.ended})`}`);
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      log.warn(`discovery ${run} failed: ${message}`);
      await this.call(`/api/classes/discovery/${encodeURIComponent(run)}/status`, { method: "POST", body: { status: "failed", summary: message } }).catch(() => null);
    } finally {
      const id = agentId;
      if (id) await this.manager.releaseAgent(id).catch(() => undefined);
      this.active.delete(slot);
      this.discovering = null;
    }
    // exploration starts when discovery finishes
    if (ok) await this.startExploration(run).catch((e) => log.warn(`exploration ${run}: ${e instanceof Error ? e.message : String(e)}`));
  }

  /**
   * Explore a run's classes (after discovery, or the admin alone; no run: the latest): one agent per class (role
   * explorer), as many at once as the pool's size and the workspace's agents allow, each given its class's brief.
   */
  async startExploration(run?: string, classes?: string[]): Promise<{ status: number; body: unknown }> {
    if (this.exploring) return { status: 409, body: { error: `run ${this.exploring} is still being explored` } };
    if (this.discovering) return { status: 409, body: { error: `discovery run ${this.discovering} is still running` } };
    if (this.analyzing) return { status: 409, body: { error: `class analysis ${this.analyzing} is still running` } };
    const profile = this.manager.profiles.graphWorker();
    if (!profile) return { status: 409, body: { error: "no profile holds the Graph worker role" } };
    let id = run;
    if (!id) {
      const s = await this.call("/api/classes/discovery");
      if (s?.status !== 200) return s ?? { status: 409, body: { error: "this workspace has no knowledge graph" } };
      id = (s.body as { run?: string | null }).run ?? undefined;
      if (!id) return { status: 409, body: { error: "no discovery run yet: start discovery first" } };
    }
    const r = await this.call(`/api/classes/discovery/${encodeURIComponent(id)}/explore`, { method: "POST", body: classes?.length ? { classes } : {} });
    if (!r || r.status !== 200) return r ?? { status: 409, body: { error: "this workspace has no knowledge graph" } };
    const jobs = (r.body as { jobs?: ExploreJob[] }).jobs ?? [];
    this.exploring = id;
    log.info(`exploration ${id}: ${jobs.length} class(es) to explore`);
    void this.runExploration(id, jobs, profile.id).catch((e) => log.warn(`exploration ${id}: ${e instanceof Error ? e.message : String(e)}`));
    return { status: 200, body: { run: id, classes: jobs.length } };
  }

  /** how many more exploration agents may start now: the pool's size, and the workspace's agents (one kept free with a master) */
  private async exploreRoom(): Promise<number> {
    const st = await this.call("/api/worker").catch(() => null);
    if (st?.status !== 200) return 0;
    const status = st.body as PoolStatus;
    const reserve = status.master?.on ? 1 : 0;
    return Math.min((status.pool?.poolSize ?? 0) - this.active.size, this.maxAgents() - this.manager.runningCount() - this.starting - reserve);
  }

  private async runExploration(run: string, jobs: ExploreJob[], profileId: string, waitMs = 15_000): Promise<void> {
    const queue = [...jobs];
    const running = new Set<Promise<void>>();
    try {
      while (queue.length || running.size) {
        const room = queue.length ? await this.exploreRoom() : 0;
        if (room > 0) {
          for (const job of queue.splice(0, room)) {
            const p: Promise<void> = this.explore(run, job, profileId).finally(() => running.delete(p));
            running.add(p);
          }
          continue;
        }
        await Promise.race([new Promise((r) => setTimeout(r, waitMs)), ...running]);
      }
      log.info(`exploration ${run}: every class explored`);
    } finally {
      this.exploring = null;
    }
  }

  private async explore(run: string, job: ExploreJob, profileId: string): Promise<void> {
    const slot = `explore:${run}:${job.class}`;
    const path = `/api/classes/discovery/${encodeURIComponent(run)}/explore/${encodeURIComponent(job.class)}`;
    this.active.set(slot, "");
    this.starting++;
    let started = false;
    let agentId: string | null = null;
    try {
      await this.call(path, { method: "POST", body: { status: "running" } });
      // a fresh conversation each time: one that went wrong (a loop) is not carried into the next try
      const tries = this.manager.store.list().filter((a) => a.graphRole?.kind === "explorer" && a.graphRole.run === run && a.graphRole.cls === job.class).length;
      agentId = (await this.manager.createAgent({ name: `${explorerName(job.name, run)}${tries ? ` · ${tries + 1}` : ""}`, profileId }, { graphRole: { kind: "explorer", run, cls: job.class, title: job.name } })).id;
      await this.manager.start(agentId);
      this.starting--;
      started = true;
      const turn = await this.longTurn(agentId, job.brief, EXPLORE_CARRY_ON);
      await this.call(path, { method: "POST", body: { status: turn.ended ? "failed" : "done", summary: turn.ended ? `${turn.text}\n\n(${turn.ended})` : turn.text } });
      log.info(`exploration ${run}, ${job.name}: ${turn.ended ? `failed (${turn.ended})` : "done"}`);
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      log.warn(`exploration ${run}, ${job.name} failed: ${message}`);
      await this.call(path, { method: "POST", body: { status: "failed", summary: message } }).catch(() => null);
    } finally {
      if (!started) this.starting--;
      const id = agentId;
      if (id) await this.manager.releaseAgent(id).catch(() => undefined);
      this.active.delete(slot);
    }
  }

  /* ---- December: class analysis, its own job (graph-rag holds the run and its changes, composes the brief, answers the tools) ---- */

  /**
   * Why class analysis can't start now, or null: discovery, exploration, another analysis, filing (threads pending or
   * running, notes in the intake or the orchestrator's signals) or the connecting pass is running.
   */
  async analysisBlocker(): Promise<string | null> {
    if (this.analyzing) return `class analysis ${this.analyzing} is still running`;
    if (this.discovering) return `discovery run ${this.discovering} is still running`;
    if (this.exploring) return `run ${this.exploring} is still being explored`;
    if (this.passBusy) return "the connecting pass is running";
    const threads = [...this.active.keys()].filter((k) => !k.includes(":")).length;
    if (threads) return `${threads} filing thread(s) are running`;
    const st = await this.call("/api/worker").catch(() => null);
    if (st?.status !== 200) return null;
    const s = st.body as PoolStatus;
    const filing = (s.threads?.pending ?? 0) + (s.threads?.running ?? 0);
    if (filing) return `filing is running (${filing} thread(s) pending or running)`;
    const waiting = (s.master?.intake ?? 0) + (s.master?.signals ?? 0);
    if (waiting) return `filing is running (${waiting} note(s) waiting for the orchestrator)`;
    return null;
  }

  /**
   * Analyze classes (the admin, from the Graph worker panel): graph-rag records the run and composes the brief from the
   * graph as it stands; one agent under the Graph worker profile (role analyst: the analysis claim, the tree tools, the
   * sources through graph-rag) changes the class tree, each change recorded with its reason. On a graph with no filed
   * note graph-rag finishes the run at once and says why: no agent starts. Refused while discovery, exploration or
   * filing runs.
   */
  async startAnalysis(): Promise<{ status: number; body: unknown }> {
    const blocked = await this.analysisBlocker();
    if (blocked) return { status: 409, body: { error: blocked } };
    const profile = this.manager.profiles.graphWorker();
    if (!profile) return { status: 409, body: { error: "no profile holds the Graph worker role" } };
    this.analyzing = "starting";
    try {
      const r = await this.call("/api/classes/analysis", { method: "POST", body: {} });
      if (!r) return { status: 409, body: { error: "this workspace has no knowledge graph" } };
      if (r.status !== 200) return r;
      const { run, brief, empty, summary, filed } = r.body as { run: string; brief?: string; empty?: boolean; summary?: string; filed?: number };
      if (empty || !brief) {
        log.info(`class analysis ${run}: no filed notes, nothing to analyze`);
        return { status: 200, body: { run, empty: true, summary: summary ?? null } };
      }
      this.analyzing = run;
      void this.runAnalysis(run, brief, profile.id).catch((e) => log.warn(`class analysis ${run}: ${e instanceof Error ? e.message : String(e)}`));
      return { status: 200, body: { run, filed: filed ?? null } };
    } finally {
      if (this.analyzing === "starting") this.analyzing = null;
    }
  }

  private async runAnalysis(run: string, brief: string, profileId: string): Promise<void> {
    const slot = `analysis:${run}`;
    const path = `/api/classes/analysis/${encodeURIComponent(run)}/status`;
    this.active.set(slot, "");
    let agentId: string | null = null;
    try {
      await this.call(path, { method: "POST", body: { status: "running" } });
      log.info(`class analysis ${run}: starting the analysis agent`);
      agentId = (await this.manager.createAgent({ name: analystName(run), profileId }, { graphRole: { kind: "analyst", run } })).id;
      const turn = await this.longTurn(agentId, brief, ANALYSIS_CARRY_ON);
      await this.call(path, { method: "POST", body: { status: turn.ended ? "failed" : "done", summary: turn.ended ? `${turn.text}\n\n(${turn.ended})` : turn.text } });
      log.info(`class analysis ${run}: ${turn.ended ? `failed (${turn.ended})` : "done"}`);
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      log.warn(`class analysis ${run} failed: ${message}`);
      await this.call(path, { method: "POST", body: { status: "failed", summary: message } }).catch(() => null);
    } finally {
      const id = agentId;
      if (id) await this.manager.releaseAgent(id).catch(() => undefined);
      this.active.delete(slot);
      this.analyzing = null;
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
