/**
 * One turn of an agent another service drives (http/agent-host.ts): start the agent if it isn't running, send the
 * message, wait for the turn to end, and say what it answered and how it ended. The caller decides what to do about a
 * turn that ended badly; nothing here knows what the work is.
 */
import { randomUUID } from "node:crypto";
import { scoped } from "../util/log.js";
import { REPLY_CUT_OFF, TURN_STOPPED } from "./last-reply.js";
import type { AgentManager } from "./manager.js";

const log = scoped("turns");

export type TurnReason =
  | "done"
  /** the model's connection or availability (an outage, a rate limit, no credit), not the work */
  | "model_unavailable"
  /** any other error the model gave */
  | "model_error"
  /** the reply was cut off at the model's output limit */
  | "cut_off"
  /** somebody stopped the turn */
  | "stopped"
  /** the same call with the same arguments, again and again: stopped (repeatLimit) */
  | "repeated_call"
  /** no end within timeoutMs: stopped */
  | "timeout"
  /** the agent's process ended before the turn did */
  | "agent_stopped"
  | "start_failed"
  /** the workspace already runs as many agents as it may: nothing was sent */
  | "no_capacity"
  | "error";

export interface TurnView {
  turn: string;
  state: "running" | "ended";
  startedAt: string;
  endedAt?: string;
  /** what the agent last said in the turn */
  text?: string;
  reason?: TurnReason;
  /** how it ended, in words; null when it simply finished */
  detail?: string | null;
  /** the call it repeated (repeated_call) */
  call?: string;
}

/**
 * A turn that died on the model's connection or availability (the provider dropped, timed out, ran out of credit,
 * rate-limited, or failed), as pi reports it after its own retries: an outage, not something wrong with the work.
 */
export function isModelOutage(ended: string): boolean {
  return /connection error|terminated|timed? ?out|fetch failed|socket hang up|ECONN|ETIMEDOUT|EAI_AGAIN|ENOTFOUND|overloaded|rate.?limit|\b(402|408|429|5\d\d)\b|insufficient credits|service unavailable|bad gateway/i.test(ended);
}

/** why a turn ended, from the words last-reply.ts gives it */
export function reasonOf(ended: string | null): TurnReason {
  if (!ended) return "done";
  if (ended === TURN_STOPPED) return "stopped";
  if (ended === REPLY_CUT_OFF) return "cut_off";
  return isModelOutage(ended) ? "model_unavailable" : "model_error";
}

type Agents = Pick<AgentManager, "store" | "releaseAgent" | "getRunning" | "runningCount" | "start" | "waitSettled" | "promptAgent" | "lastTurn" | "abortAgent">;

export class AgentTurns {
  /** each agent's latest turn; forgotten when this server restarts (its agents stop then too) */
  private readonly turns = new Map<string, { view: TurnView; ended: Promise<void> }>();
  /** agents being started here, not yet counted by the manager */
  private starting = 0;

  constructor(
    private readonly manager: Agents,
    private readonly maxAgents: () => number,
  ) {}

  /** a turn waits for this: the sandboxes left from before a restart are given back first */
  private ready: Promise<void> = Promise.resolve();

  /**
   * Agents that ran before this server restarted lost their process but not their sandbox (a microVM keeps its memory
   * while it exists): give those back, keeping their conversations. Called once, when the server starts.
   */
  releaseLeft(): void {
    this.ready = (async () => {
      for (const a of this.manager.store.list()) {
        if (a.hosted && !this.manager.getRunning(a.id)) await this.manager.releaseAgent(a.id).catch((e: unknown) => log.warn(`release ${a.name}: ${e instanceof Error ? e.message : String(e)}`));
      }
    })();
  }

  running(id: string): boolean {
    return this.turns.get(id)?.view.state === "running";
  }

  get(id: string): TurnView | undefined {
    return this.turns.get(id)?.view;
  }

  forget(id: string): void {
    this.turns.delete(id);
  }

  /** the turn once it has ended, or as it is after waitMs */
  async wait(id: string, waitMs: number): Promise<TurnView | undefined> {
    const t = this.turns.get(id);
    if (!t || t.view.state === "ended" || waitMs <= 0) return t?.view;
    let timer: NodeJS.Timeout | undefined;
    await Promise.race([t.ended, new Promise<void>((r) => (timer = setTimeout(r, waitMs)))]);
    clearTimeout(timer);
    return t.view;
  }

  /** start a turn; throws when one is already running. Its end is read with wait() */
  begin(id: string, message: string, opts: { timeoutMs: number; repeatLimit?: number | undefined }): TurnView {
    if (this.running(id)) throw new Error("a turn is already running");
    const view: TurnView = { turn: randomUUID(), state: "running", startedAt: new Date().toISOString() };
    const ended = this.run(id, message, opts)
      .catch((e: unknown): Partial<TurnView> => ({ text: "", reason: "error", detail: e instanceof Error ? e.message : String(e) }))
      .then((end) => {
        Object.assign(view, end, { state: "ended", endedAt: new Date().toISOString() });
        if (view.reason !== "done") log.info(`agent ${id}: turn ended: ${view.reason}${view.detail ? ` (${view.detail.slice(0, 160)})` : ""}`);
      });
    this.turns.set(id, { view, ended });
    return view;
  }

  private async run(id: string, message: string, { timeoutMs, repeatLimit }: { timeoutMs: number; repeatLimit?: number | undefined }): Promise<Partial<TurnView>> {
    await this.ready;
    const said = async () => (await this.manager.lastTurn(id).catch(() => ({ text: "" }))).text;
    if (!this.manager.getRunning(id)) {
      if (this.manager.runningCount() + this.starting >= this.maxAgents()) return { text: "", reason: "no_capacity", detail: "the workspace runs as many agents as it may" };
      this.starting++;
      try {
        await this.manager.start(id);
      } catch (e) {
        return { text: "", reason: "start_failed", detail: e instanceof Error ? e.message : String(e) };
      } finally {
        this.starting--;
      }
    }
    const watch = repeatLimit ? this.watchRepeats(id, repeatLimit) : null;
    let failed: string | null = null;
    let sent = false;
    try {
      const settled = this.manager.waitSettled(id, timeoutMs);
      settled.catch(() => undefined); // awaited below; never unhandled
      // a long conversation may compact before the message is taken: that's part of the turn
      await this.manager.promptAgent(id, message, timeoutMs);
      sent = true;
      await settled;
    } catch (e) {
      failed = e instanceof Error ? e.message : String(e);
    }
    const repeated = watch?.stop() ?? null;
    if (repeated) return { text: await said(), reason: "repeated_call", detail: `stopped in a loop: the same call ${repeatLimit} times in a row (${repeated.slice(0, 100)})`, call: repeated.slice(0, 400) };
    if (failed) {
      const gone = !this.manager.getRunning(id);
      const text = gone ? "" : await said();
      if (!gone) await this.manager.abortAgent(id);
      return { text, reason: gone ? "agent_stopped" : sent || /^no end of turn/.test(failed) ? "timeout" : "error", detail: failed };
    }
    const last = await this.manager.lastTurn(id);
    return { text: last.text, reason: reasonOf(last.ended), detail: last.ended };
  }

  /**
   * A model caught in a loop (the same call with the same arguments `limit` times in a row) is not doing work: its
   * turn is stopped. This watches what it does; it is no limit on how long or how much it works.
   */
  private watchRepeats(id: string, limit: number): { stop: () => string | null } {
    const agent = this.manager.getRunning(id);
    let last = "";
    let same = 0;
    let repeated: string | null = null;
    const onEvent = (ev: { type: string; toolName?: unknown; args?: unknown }) => {
      if (ev?.type !== "tool_execution_start" || repeated) return;
      const call = `${typeof ev.toolName === "string" ? ev.toolName : "?"} ${JSON.stringify(ev.args ?? {})}`;
      same = call === last ? same + 1 : 1;
      last = call;
      if (same < limit) return;
      repeated = call;
      log.warn(`agent ${id}: the same call ${same} times in a row (${call.slice(0, 100)}): stopped`);
      void this.manager.abortAgent(id).catch(() => undefined);
    };
    agent?.on("event", onEvent);
    return {
      stop: () => {
        agent?.off("event", onEvent);
        return repeated;
      },
    };
  }
}
