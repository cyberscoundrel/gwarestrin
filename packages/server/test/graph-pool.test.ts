import { EventEmitter } from "node:events";
import type { AgentRecord, GraphRole } from "@gwarestrin/shared";
import { describe, expect, it } from "vitest";
import { GraphPool, isModelOutage, threadName, type GraphCall } from "../src/agents/graph-pool.js";
import type { AgentManager } from "../src/agents/manager.js";

// a manager that runs no pi: agents "settle" as soon as they're prompted
function fakeManager(opts: { settle?: "ok" | "never" | "stop" | "stall"; ended?: string; levelModels?: Record<string, { provider: string; modelId: string }>; levelLimits?: Record<string, number> } = {}) {
  const records = new Map<string, AgentRecord>();
  const running = new Map<string, EventEmitter>();
  const prompts: Array<[string, string]> = [];
  const promptWaits: number[] = [];
  let n = 0;
  const m = {
    profiles: { graphWorker: () => ({ id: "worker-profile", graphWorker: { model: "ds-flash", ...(opts.levelModels ? { levelModels: opts.levelModels } : {}), ...(opts.levelLimits ? { levelLimits: opts.levelLimits } : {}) } }) },
    store: { get: (id: string) => records.get(id), list: () => [...records.values()] },
    async createAgent(input: { name: string; profileId: string; model?: { provider: string; modelId: string } }, internal: { graphRole?: GraphRole }) {
      const r = { id: `a${++n}`, name: input.name, profileId: input.profileId, createdAt: new Date().toISOString(), status: "stopped", model: input.model ?? null, mcpServers: [], gondolin: { allowedHosts: [], secrets: {} }, graphRole: internal.graphRole } as AgentRecord;
      records.set(r.id, r);
      return r;
    },
    async start(id: string) {
      const ev = new EventEmitter() as EventEmitter & { quietMs?: () => number };
      // a stalled request: a run in progress with no events
      if (opts.settle === "stall") ev.quietMs = () => 60_000;
      running.set(id, ev);
    },
    async stop(id: string) {
      running.get(id)?.emit("closed");
      running.delete(id);
    },
    async releaseAgent(id: string) {
      running.get(id)?.emit("closed");
      running.delete(id);
    },
    async deleteAgent(id: string) {
      records.delete(id);
    },
    getRunning: (id: string) => running.get(id),
    runningCount: () => running.size,
    async promptAgent(id: string, message: string, timeoutMs?: number) {
      prompts.push([id, message]);
      promptWaits.push(timeoutMs ?? 0);
      const ev = running.get(id)!;
      if (opts.settle === "ok" || opts.settle === undefined) setTimeout(() => ev.emit("event", { type: "agent_settled" }), 5);
      if (opts.settle === "stop") setTimeout(() => ev.emit("closed"), 5);
    },
    waitSettled(id: string, ms: number) {
      const ev = running.get(id)!;
      return new Promise<void>((resolve, reject) => {
        const t = setTimeout(() => reject(new Error("timeout")), ms);
        ev.on("event", (e: { type: string }) => e.type === "agent_settled" && (clearTimeout(t), resolve()));
        ev.on("closed", () => (clearTimeout(t), reject(new Error("the agent stopped"))));
      });
    },
    async lastAssistantText() {
      return "Linked it to Toro (customer).";
    },
    async lastTurn() {
      return opts.ended ? { text: "Checking the jobs next.", ended: opts.ended } : { text: "Linked it to Toro (customer).", ended: null };
    },
    aborted: 0,
    async abortAgent(id: string) {
      (m as { aborted: number }).aborted++;
      running.get(id)?.emit("event", { type: "agent_settled" });
    },
    compacted: 0,
    async compactAgent() {
      (m as { compacted: number }).compacted++;
    },
  };
  return { manager: m as unknown as AgentManager, records, prompts, promptWaits, running, compacted: () => (m as { compacted: number }).compacted, aborted: () => (m as { aborted: number }).aborted };
}

function fakeGraph(threads: Array<Record<string, unknown>>, status: Record<string, unknown> = { pool: { poolSize: 2, keepDays: 14 } }) {
  const calls: Array<[string, unknown]> = [];
  const call: GraphCall = async (path, init) => {
    calls.push([path, init?.body]);
    if (path === "/api/worker") return { status: 200, body: status };
    if (path === "/api/worker/threads/claim") return { status: 200, body: { threads: threads.splice(0, (init?.body as { limit: number }).limit) } };
    if (path === "/api/worker/threads") return { status: 200, body: { threads: [] } };
    return { status: 200, body: {} };
  };
  return { call, calls };
}

const thread = (job: string, over: Record<string, unknown> = {}) => ({ job, entry: "#12:3", name: "Toro PO 4471 plating", agent_id: null, minutes: 1, message: "A new queue entry for you.", ...over });
const flush = () => new Promise((r) => setTimeout(r, 40));

describe("graph worker pool", () => {
  it("claims within the pool and the agent limit, makes a worker per entry, prompts it, reports, stops it", async () => {
    const { manager, records, prompts, promptWaits, running } = fakeManager();
    const { call, calls } = fakeGraph([thread("0f8fad5b-0000-0000-0000-000000000001"), thread("0f8fad5b-0000-0000-0000-000000000002"), thread("0f8fad5b-0000-0000-0000-000000000003")]);
    const pool = new GraphPool(manager, call, () => 8);
    expect((await pool.tick()).started).toBe(2);
    await flush();
    const agents = [...records.values()];
    expect(agents).toHaveLength(2);
    expect(agents[0]!.graphRole).toEqual({ kind: "worker", job: "0f8fad5b-0000-0000-0000-000000000001", entry: "#12:3", title: "Toro PO 4471 plating" });
    expect(agents[0]!.name).toBe(threadName("Toro PO 4471 plating", "0f8fad5b-0000-0000-0000-000000000001"));
    expect(prompts.map(([, m]) => m)).toEqual(["A new queue entry for you.", "A new queue entry for you."]);
    // the prompt may wait out a compaction: it gets the turn's whole time, not the default two minutes
    expect(promptWaits).toEqual([60_000, 60_000]);
    const finishes = calls.filter(([p]) => p.endsWith("/finish"));
    expect(finishes.map(([, b]) => b)).toEqual([
      { status: "done", summary: "Linked it to Toro (customer)." },
      { status: "done", summary: "Linked it to Toro (customer)." },
    ]);
    expect(calls.filter(([p]) => p.endsWith("/agent"))).toHaveLength(2);
    expect(running.size).toBe(0);
  });

  it("a resumed thread wakes its own agent", async () => {
    const { manager, records } = fakeManager();
    const first = fakeGraph([thread("0f8fad5b-0000-0000-0000-00000000000a")]);
    await new GraphPool(manager, first.call, () => 8).tick();
    await flush();
    const id = [...records.keys()][0]!;
    const again = fakeGraph([thread("0f8fad5b-0000-0000-0000-00000000000a", { agent_id: id, message: "Your question was answered." })]);
    await new GraphPool(manager, again.call, () => 8).tick();
    await flush();
    expect(records.size).toBe(1);
  });

  it("a thread that stops or never ends its turn is reported failed", async () => {
    const { manager } = fakeManager({ settle: "stop" });
    const { call, calls } = fakeGraph([thread("0f8fad5b-0000-0000-0000-00000000000b")]);
    await new GraphPool(manager, call, () => 8).tick();
    await flush();
    expect(calls.find(([p]) => p.endsWith("/finish"))?.[1]).toEqual({ status: "failed", summary: "the agent stopped" });
  });

  it("a turn that ended on a model error is reported failed (to be tried again), not done", async () => {
    const { manager } = fakeManager({ ended: "the turn ended with an error: Request timed out." });
    const { call, calls } = fakeGraph([thread("0f8fad5b-0000-0000-0000-00000000000d")]);
    await new GraphPool(manager, call, () => 8).tick();
    await flush();
    expect(calls.find(([p]) => p.endsWith("/finish"))?.[1]).toEqual({ status: "failed", summary: "Checking the jobs next.\n\n(the turn ended with an error: Request timed out.)", outage: "the turn ended with an error: Request timed out." });
  });

  it("a turn that died on the model connection is reported as an outage (graph-rag keeps its tries)", async () => {
    const { manager } = fakeManager({ ended: "the turn ended with an error: Connection error." });
    const { call, calls } = fakeGraph([thread("0f8fad5b-0000-0000-0000-00000000000e")]);
    await new GraphPool(manager, call, () => 8).tick();
    await flush();
    expect(calls.find(([p]) => p.endsWith("/finish"))?.[1]).toMatchObject({ status: "failed", outage: "the turn ended with an error: Connection error." });
  });

  it("tells a model outage from the work's own failure", () => {
    for (const e of ["the turn ended with an error: Connection error.", "the turn ended with an error: terminated", "the turn ended with an error: Request timed out.", "the turn ended with an error: 429 Too Many Requests", "the turn ended with an error: 402 insufficient credits", "the turn ended with an error: 503 Service Unavailable"])
      expect(isModelOutage(e), e).toBe(true);
    for (const e of ["the turn was stopped", "the turn ended with an error: 400 context length exceeded", "the turn ended with an error: invalid tool arguments"]) expect(isModelOutage(e), e).toBe(false);
  });

  it("a level on a model with a limit gets no more threads than the limit (levels on one model share it)", async () => {
    const local = { provider: "local-inference", modelId: "qwen" };
    const { manager } = fakeManager({ settle: "never", levelModels: { "1": local, "2": local }, levelLimits: { "1": 2, "2": 3 } });
    const { call, calls } = fakeGraph([1, 2, 3].map((i) => thread(`0f8fad5b-0000-0000-0000-00000000010${i}`, { level: 1 })), { pool: { poolSize: 5, keepDays: 14 } });
    const pool = new GraphPool(manager, call, () => 10);
    await pool.tick();
    // nothing running yet: the local model takes 2 (the lower of its levels' limits); level 3 and unlevelled threads have none
    expect(calls.find(([p]) => p.endsWith("/claim"))?.[1]).toEqual({ limit: 5, groups: [{ levels: [1, 2], room: 2 }] });
    await flush();
    // the fake graph handed out all three (it ignores the groups): two start, the third goes back keeping its tries
    expect(calls.filter(([p]) => p.endsWith("/release")).map(([p]) => p)).toEqual(["/api/worker/threads/0f8fad5b-0000-0000-0000-000000000103/release"]);
    expect(calls.filter(([p]) => p.endsWith("/agent"))).toHaveLength(2);
    calls.length = 0;
    await pool.tick();
    expect(calls.find(([p]) => p.endsWith("/claim"))?.[1]).toMatchObject({ groups: [{ levels: [1, 2], room: 0 }] });
  });

  it("a resumed thread keeps its agent's model: it waits when that model is full, whatever its level", async () => {
    const local = { provider: "local-inference", modelId: "qwen" };
    const { manager, records } = fakeManager({ settle: "never", levelModels: { "1": local }, levelLimits: { "1": 1 } });
    const { call, calls } = fakeGraph([thread("0f8fad5b-0000-0000-0000-000000000201", { level: 1 })], { pool: { poolSize: 5, keepDays: 14 } });
    const pool = new GraphPool(manager, call, () => 10);
    await pool.tick();
    await flush();
    // an older agent made on the local model, its thread now at level 2 (no level model: the profile's own)
    records.set("old", { id: "old", name: "old", profileId: "worker-profile", createdAt: "", status: "stopped", model: local, mcpServers: [], gondolin: { allowedHosts: [], secrets: {} } } as never);
    const again = fakeGraph([thread("0f8fad5b-0000-0000-0000-000000000202", { level: 2, agent_id: "old" })], { pool: { poolSize: 5, keepDays: 14 } });
    const pool2 = pool as unknown as { call: GraphCall };
    pool2.call = again.call;
    await pool.tick();
    await flush();
    expect(again.calls.filter(([p]) => p.endsWith("/release"))).toHaveLength(1);
    expect(calls.filter(([p]) => p.endsWith("/release"))).toHaveLength(0);
  });

  it("without limits a claim carries none", async () => {
    const { manager } = fakeManager();
    const { call, calls } = fakeGraph([]);
    await new GraphPool(manager, call, () => 8).tick();
    expect(calls.find(([p]) => p.endsWith("/claim"))?.[1]).toEqual({ limit: 2 });
  });

  it("no room, no profile, or not the root: nothing is claimed", async () => {
    const { manager } = fakeManager();
    const busy = fakeGraph([thread("0f8fad5b-0000-0000-0000-00000000000c")]);
    expect((await new GraphPool(manager, busy.call, () => 0).tick()).started).toBe(0);
    expect(busy.calls.some(([p]) => p.endsWith("/claim"))).toBe(false);
    const notRoot: GraphCall = async () => ({ status: 403, body: {} });
    expect((await new GraphPool(manager, notRoot, () => 8).tick()).started).toBe(0);
  });

  it("the liaison appears when questions wait, once", async () => {
    const { manager, records } = fakeManager();
    const { call } = fakeGraph([], { pool: { poolSize: 0, keepDays: 14 }, open_questions: 2 });
    const pool = new GraphPool(manager, call, () => 8);
    await pool.tick();
    await pool.tick();
    const liaisons = [...records.values()].filter((a) => a.graphRole?.kind === "liaison");
    expect(liaisons).toHaveLength(1);
  });
});

describe("graph orchestrator (role kind master)", () => {
  it("wakes the master with its signals as one message, acks them, compacts after a batch", async () => {
    const { manager, records, prompts, compacted } = fakeManager();
    const calls: Array<[string, unknown]> = [];
    const call: GraphCall = async (path, init) => {
      calls.push([path, init?.body]);
      if (path === "/api/worker/signals") return { status: 200, body: { signals: [{ id: "s1", kind: "batch" }, { id: "s2", kind: "done" }], message: "Signals for you (2)." } };
      return { status: 200, body: {} };
    };
    const pool = new GraphPool(manager, call, () => 8);
    await pool.masterTurn("worker-profile");
    const master = [...records.values()].find((a) => a.graphRole?.kind === "master");
    expect(master?.name).toBe("Graph orchestrator");
    expect(prompts).toEqual([[master!.id, "Signals for you (2)."]]);
    expect(calls.find(([p]) => p === "/api/worker/signals/ack")?.[1]).toEqual({ ids: ["s1", "s2"] });
    expect(compacted()).toBe(1);
    await pool.masterTurn("worker-profile");
    expect([...records.values()].filter((a) => a.graphRole?.kind === "master")).toHaveLength(1);
  });

  it("a master request that goes quiet is stopped and told to carry on; after a couple it's given back to start afresh", async () => {
    const { manager, records, prompts, running, aborted } = fakeManager({ settle: "stall" });
    const calls: Array<[string, unknown]> = [];
    const call: GraphCall = async (path, init) => {
      calls.push([path, init?.body]);
      if (path === "/api/worker/signals") return { status: 200, body: { signals: [{ id: "s1", kind: "batch" }], message: "A batch for you." } };
      return { status: 200, body: {} };
    };
    await new GraphPool(manager, call, () => 8, 20).masterTurn("worker-profile");
    const master = [...records.values()].find((a) => a.graphRole?.kind === "master")!;
    expect(prompts.map(([, p]) => p)).toEqual(["A batch for you.", expect.stringMatching(/stalled/), expect.stringMatching(/stalled/)]);
    expect(calls.filter(([p]) => p === "/api/worker/signals/ack")).toHaveLength(1);
    expect(aborted()).toBe(3);
    expect(running.has(master.id)).toBe(false);
  });

  it("a master turn cut off at the output limit is told to carry on, not counted as handled", async () => {
    const { manager, prompts, compacted } = fakeManager();
    const ends = ["the reply was cut off at the model's output limit", null];
    (manager as unknown as { lastTurn: () => Promise<{ text: string; ended: string | null }> }).lastTurn = async () => ({ text: "", ended: ends.shift() ?? null });
    const call: GraphCall = async (path) =>
      path === "/api/worker/signals" ? { status: 200, body: { signals: [{ id: "s1", kind: "batch" }], message: "A batch for you." } } : { status: 200, body: {} };
    await new GraphPool(manager, call, () => 8).masterTurn("worker-profile");
    expect(prompts.map(([, p]) => p)).toEqual(["A batch for you.", expect.stringMatching(/cut off/)]);
    expect(compacted()).toBe(1);
  });

  it("starts each handler, gives it its brief, then leaves it waiting in the rail with its sandbox given back", async () => {
    const { manager, records, prompts, running } = fakeManager();
    const calls: Array<[string, unknown]> = [];
    const call: GraphCall = async (path, init) => {
      calls.push([path, init?.body]);
      if (path === "/api/worker/handlers/claim") return { status: 200, body: { handlers: [{ job: "0f8fad5b-0000-0000-0000-0000000000a1", worker: "w1", title: "Which Toro", message: "A stopped worker needs a decision." }] } };
      return { status: 200, body: {} };
    };
    await new GraphPool(manager, call, () => 8).startHandlers("worker-profile");
    const h = [...records.values()].find((a) => a.graphRole?.kind === "handler");
    expect(h?.name).toMatch(/^handler · Which Toro · 0f8f$/);
    expect(prompts.map(([, m]) => m)).toEqual(["A stopped worker needs a decision."]);
    expect(calls.find(([p]) => p.endsWith("/waiting"))?.[1]).toEqual({ agent_id: h!.id });
    expect(running.size).toBe(0);
  });
});

describe("giving back idle graph agents", () => {
  it("a decided handler is given back; one still waiting on the operator stays", async () => {
    const { manager, records, running } = fakeManager();
    const decided = await manager.createAgent({ name: "h1", profileId: "worker-profile" } as never, { graphRole: { kind: "handler", job: "0f8fad5b-0000-0000-0000-0000000000d1", worker: "w", title: "t" } });
    const open = await manager.createAgent({ name: "h2", profileId: "worker-profile" } as never, { graphRole: { kind: "handler", job: "0f8fad5b-0000-0000-0000-0000000000d2", worker: "w", title: "t" } });
    for (const a of [decided, open]) {
      await manager.start(a.id);
      Object.assign(running.get(a.id)!, { busy: false, idleMs: () => 60_000 });
    }
    const call: GraphCall = async (path) =>
      path === "/api/worker/handlers"
        ? { status: 200, body: { handlers: [{ id: "0f8fad5b-0000-0000-0000-0000000000d1", status: "done" }, { id: "0f8fad5b-0000-0000-0000-0000000000d2", status: "waiting" }] } }
        : { status: 200, body: {} };
    await new GraphPool(manager, call, () => 8).releaseIdle();
    expect(running.has(decided.id)).toBe(false);
    expect(running.has(open.id)).toBe(true);
    expect(records.size).toBe(2);
  });
});

describe("models by level", () => {
  it("a worker runs on its level's model; a level without one uses the profile's", async () => {
    const quick = { provider: "openrouter", modelId: "cheap" };
    const { manager, records } = fakeManager({ levelModels: { "1": quick } });
    const { call } = fakeGraph([thread("0f8fad5b-0000-0000-0000-0000000000e1", { level: 1 }), thread("0f8fad5b-0000-0000-0000-0000000000e2", { level: 2 })]);
    await new GraphPool(manager, call, () => 8).tick();
    await flush();
    const byJob = Object.fromEntries([...records.values()].map((a) => [(a.graphRole as { job: string }).job, a.model]));
    expect(byJob["0f8fad5b-0000-0000-0000-0000000000e1"]).toEqual(quick);
    expect(byJob["0f8fad5b-0000-0000-0000-0000000000e2"]).toBeNull();
  });
});

// ---- December: discovery (one agent builds the tree), then exploration (one agent per class) ----

function fakeDiscoveryGraph(opts: { poolSize?: number; jobs?: number } = {}) {
  const calls: Array<[string, unknown]> = [];
  const jobs = Array.from({ length: opts.jobs ?? 3 }, (_, i) => ({ class: `class-${i}`, name: `Class ${i}`, status: "pending", brief: `Explore class ${i}.` }));
  const call: GraphCall = async (path, init) => {
    calls.push([path, init?.body]);
    if (path === "/api/worker") return { status: 200, body: { pool: { poolSize: opts.poolSize ?? 2, keepDays: 14 } } };
    if (path === "/api/classes/discovery" && init?.method === "POST") return { status: 200, body: { run: "run-20261214-abcd", brief: "Discovery run run-20261214-abcd. Build the tree." } };
    if (path === "/api/classes/discovery") return { status: 200, body: { run: "run-20261214-abcd" } };
    if (path.endsWith("/explore")) return { status: 200, body: { run: "run-20261214-abcd", jobs } };
    return { status: 200, body: {} };
  };
  return { call, calls };
}
const until = async (cond: () => boolean, ms = 3000) => {
  for (const t = Date.now(); !cond() && Date.now() - t < ms; ) await new Promise((r) => setTimeout(r, 10));
};

describe("graph worker pool: December discovery and exploration", () => {
  it("discovery: graph-rag's brief to one discovery agent, its status reported, then one exploration agent per class", async () => {
    const { manager, records, prompts, promptWaits, running } = fakeManager();
    const { call, calls } = fakeDiscoveryGraph({ jobs: 3 });
    const pool = new GraphPool(manager, call, () => 8);
    const r = await pool.startDiscovery("Who we deal with (agents): the people and companies we work with.");
    expect(r).toEqual({ status: 200, body: { run: "run-20261214-abcd" } });
    expect(calls[0]).toEqual(["/api/classes/discovery", { outline: "Who we deal with (agents): the people and companies we work with." }]);
    expect((await pool.startDiscovery("again")).status).toBe(409);
    await until(() => calls.filter(([p, b]) => p.includes("/explore/") && (b as { status?: string }).status === "done").length === 3);
    const agents = [...records.values()];
    expect(agents[0]!.graphRole).toEqual({ kind: "discovery", run: "run-20261214-abcd" });
    expect(agents.slice(1).map((a) => a.graphRole)).toEqual([0, 1, 2].map((i) => ({ kind: "explorer", run: "run-20261214-abcd", cls: `class-${i}`, title: `Class ${i}` })));
    expect(prompts.map(([, m]) => m)).toEqual(["Discovery run run-20261214-abcd. Build the tree.", "Explore class 0.", "Explore class 1.", "Explore class 2."]);
    // no short limit: a day, not minutes
    expect(Math.min(...promptWaits)).toBeGreaterThanOrEqual(24 * 60 * 60_000);
    const status = calls.filter(([p]) => p.endsWith("/status")).map(([, b]) => (b as { status: string }).status);
    expect(status).toEqual(["running", "done"]);
    expect(running.size).toBe(0);
    await until(() => pool.discoveryState().exploring === null);
    expect(pool.discoveryState()).toEqual({ discovering: null, exploring: null, analyzing: null });
  });

  it("an agent caught in a loop (the same call again and again) is stopped and told to carry on differently", async () => {
    const { manager, prompts, running, aborted } = fakeManager({ settle: "never" });
    const { call, calls } = fakeDiscoveryGraph({ jobs: 1 });
    const pool = new GraphPool(manager, call, () => 8);
    await pool.startExploration();
    await until(() => running.size === 1 && prompts.length === 1);
    const ev = [...running.values()][0]!;
    for (let i = 0; i < 20; i++) ev.emit("event", { type: "tool_execution_start", toolName: "mcp", args: { action: "tool" } });
    await until(() => prompts.length === 2);
    expect(aborted()).toBe(1);
    expect(prompts[1]![1]).toMatch(/same call .*20 times in a row/);
    // different calls are work, not a loop
    const ev2 = [...running.values()][0]!;
    for (let i = 0; i < 30; i++) ev2.emit("event", { type: "tool_execution_start", toolName: "graph-rag_find_rows", args: { offset: i } });
    await flush();
    expect(aborted()).toBe(1);
    expect(calls.some(([p, b]) => p.includes("/explore/") && (b as { status?: string }).status === "failed")).toBe(false);
  });

  it("exploration runs no more agents at once than the pool's size", async () => {
    const { manager, running } = fakeManager({ settle: "never" });
    const { call } = fakeDiscoveryGraph({ poolSize: 2, jobs: 5 });
    const pool = new GraphPool(manager, call, () => 8);
    expect(await pool.startExploration()).toEqual({ status: 200, body: { run: "run-20261214-abcd", classes: 5 } });
    await flush();
    expect(running.size).toBe(2);
    expect((await pool.startExploration()).status).toBe(409);
  });

  it("a discovery turn cut off by the model is told to carry on, then reported failed, and exploration doesn't start", async () => {
    const { manager, prompts } = fakeManager({ ended: "the turn ended with an error: Connection error." });
    const { call, calls } = fakeDiscoveryGraph();
    const pool = new GraphPool(manager, call, () => 8);
    pool.outageWaitMs = 5;
    await pool.startDiscovery("");
    await until(() => calls.some(([p, b]) => p.endsWith("/status") && (b as { status?: string }).status === "failed"));
    expect(prompts).toHaveLength(4);
    expect(prompts[1]![1]).toMatch(/Carry on from where you were/);
    expect(calls.some(([p]) => p.endsWith("/explore"))).toBe(false);
  });
});

// ---- December: class analysis, its own job ----

function fakeAnalysisGraph(opts: { empty?: boolean; threads?: { pending?: number; running?: number }; intake?: number } = {}) {
  const calls: Array<[string, unknown]> = [];
  const call: GraphCall = async (path, init) => {
    calls.push([path, init?.body]);
    if (path === "/api/worker") return { status: 200, body: { pool: { poolSize: 2, keepDays: 14 }, threads: opts.threads ?? {}, master: { on: false, intake: opts.intake ?? 0, signals: 0 } } };
    if (path === "/api/classes/analysis" && init?.method === "POST")
      return opts.empty
        ? { status: 200, body: { run: "an-20261214-ab12", empty: true, filed: 0, summary: "The graph has no filed notes yet. Class analysis is only meaningful in an existing environment." } }
        : { status: 200, body: { run: "an-20261214-ab12", empty: false, filed: 21, brief: "Class analysis, run an-20261214-ab12. The graph as it stands." } };
    if (path === "/api/classes/discovery" && init?.method === "POST") return { status: 200, body: { run: "run-20261214-abcd", brief: "Discovery run." } };
    return { status: 200, body: {} };
  };
  return { call, calls };
}

describe("graph worker pool: December class analysis", () => {
  it("one analysis agent on graph-rag's brief, no short limit, its status reported; filing and discovery wait meanwhile", async () => {
    const { manager, records, prompts, promptWaits, running } = fakeManager({ settle: "never" });
    const { call, calls } = fakeAnalysisGraph();
    const pool = new GraphPool(manager, call, () => 8);
    expect(await pool.startAnalysis()).toEqual({ status: 200, body: { run: "an-20261214-ab12", filed: 21 } });
    await until(() => prompts.length === 1);
    expect([...records.values()][0]!.graphRole).toEqual({ kind: "analyst", run: "an-20261214-ab12" });
    expect(prompts[0]![1]).toBe("Class analysis, run an-20261214-ab12. The graph as it stands.");
    expect(Math.min(...promptWaits)).toBeGreaterThanOrEqual(24 * 60 * 60_000);
    expect(pool.discoveryState().analyzing).toBe("an-20261214-ab12");
    expect(await pool.analysisBlocker()).toMatch(/class analysis an-20261214-ab12 is still running/);
    expect((await pool.startAnalysis()).status).toBe(409);
    expect((await pool.startDiscovery("")).status).toBe(409);
    // no filing thread is claimed while the tree changes
    calls.length = 0;
    await pool.tick();
    expect(calls.some(([p]) => p === "/api/worker/threads/claim")).toBe(false);
    expect(running.size).toBe(1);
  });

  it("the agent's turn done: reported done with its answer, its sandbox given back", async () => {
    const { manager, running } = fakeManager();
    const { call, calls } = fakeAnalysisGraph();
    const pool = new GraphPool(manager, call, () => 8);
    await pool.startAnalysis();
    await until(() => calls.some(([p, b]) => p.endsWith("/status") && (b as { status?: string }).status === "done"));
    expect(calls.filter(([p]) => p === "/api/classes/analysis/an-20261214-ab12/status").map(([, b]) => (b as { status: string }).status)).toEqual(["running", "done"]);
    await until(() => pool.discoveryState().analyzing === null);
    expect(running.size).toBe(0);
  });

  it("on a graph with no filed notes graph-rag says so and no agent starts", async () => {
    const { manager, records } = fakeManager();
    const { call } = fakeAnalysisGraph({ empty: true });
    const pool = new GraphPool(manager, call, () => 8);
    const r = await pool.startAnalysis();
    expect(r.status).toBe(200);
    expect(r.body).toMatchObject({ run: "an-20261214-ab12", empty: true });
    expect((r.body as { summary: string }).summary).toMatch(/only meaningful in an existing environment/);
    expect(records.size).toBe(0);
    expect(pool.discoveryState().analyzing).toBeNull();
  });

  it("refused while filing runs (threads, or notes waiting for the orchestrator) and while exploration runs", async () => {
    for (const opts of [{ threads: { running: 1 } }, { threads: { pending: 2 } }, { intake: 3 }]) {
      const { manager, records } = fakeManager();
      const pool = new GraphPool(manager, fakeAnalysisGraph(opts).call, () => 8);
      const r = await pool.startAnalysis();
      expect(r.status).toBe(409);
      expect((r.body as { error: string }).error).toMatch(/filing is running/);
      expect(records.size).toBe(0);
    }
    const { manager } = fakeManager({ settle: "never" });
    const { call } = fakeDiscoveryGraph({ jobs: 1 });
    const pool = new GraphPool(manager, call, () => 8);
    await pool.startExploration();
    expect(await pool.analysisBlocker()).toMatch(/being explored/);
  });
});

describe("graph worker pool: the loop guard on filing threads", () => {
  it("a filing worker calling the same thing again and again is stopped and told how to call, then carries on", async () => {
    const { manager, prompts, running, aborted } = fakeManager({ settle: "never" });
    const { call } = fakeGraph([thread("0f8fad5b-0000-0000-0000-0000000000f1")]);
    const pool = new GraphPool(manager, call, () => 8);
    await pool.tick();
    await until(() => running.size === 1 && prompts.length === 1);
    const ev = [...running.values()][0]!;
    for (let i = 0; i < 20; i++) ev.emit("event", { type: "tool_execution_start", toolName: "mcp", args: { action: "keep_piece", args: { section: "s1" } } });
    await until(() => prompts.length === 2);
    expect(aborted()).toBe(1);
    expect(prompts[1]![1]).toMatch(/same call .*20 times in a row/);
    expect(prompts[1]![1]).toMatch(/names the tool it calls in "tool"/);
  });
});
