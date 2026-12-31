import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveAgentToken } from "../src/delegation.js";
import { createRunner, liveRunner, passSettings, threadName, visitMessage, WROTE_NOTHING } from "../src/runner.js";

const KEY = "k".repeat(40);
const map = { root: "org", positions: { org: { parent: null } } };
const entry = { user: "admin", delegationKey: KEY, positions: ["org"], caps: { read: true, write: "direct", approve: true, raw: true } };
const roleOf = (spec) => resolveAgentToken(spec.mcpServers["graph-rag"].headers.Authorization.replace("Bearer ", ""), () => entry, map);
const quiet = { info() {}, warn() {} };
const J = (n) => `0f8fad5b-0000-0000-0000-${String(n).padStart(12, "0")}`;
const thread = (n, over = {}) => ({ job: J(n), entry: "#12:3", name: "1 section at floor", agent_id: null, minutes: 5, message: "A record to file.", ...over });
const flush = () => new Promise((r) => setTimeout(r, 30));
const until = async (cond) => {
  for (const t = Date.now(); !cond() && Date.now() - t < 3000; ) await new Promise((r) => setTimeout(r, 5));
  assert.ok(cond(), "timed out");
};

/** a host that runs no model: `end(message, n, agent)` says how a turn ends (undefined: never) */
function fakeHost({ end = () => ({ text: "Filed.", reason: "done", detail: null }), maxAgents = 8, people = 0, refuseModel = false } = {}) {
  const agents = new Map();
  const h = { agents, turns: [], stops: [], removed: [], setups: [], compacted: 0 };
  Object.assign(h, {
    configured: () => true,
    state: async () => ({ maxAgents, running: people + [...agents.values()].filter((a) => a.running).length, profiles: [{ id: "p1", name: "Graph worker", model: { provider: "litellm", modelId: "flash" } }] }),
    list: async () => [...agents.values()],
    get: async (id) => agents.get(id) ?? null,
    async create(spec) {
      if ([...agents.values()].some((a) => a.name === spec.name)) throw Object.assign(new Error("that name is taken"), { status: 409 });
      if (spec.model && refuseModel) throw Object.assign(new Error("not allowed"), { status: 400 });
      agents.set(spec.id, { id: spec.id, name: spec.name, labels: spec.labels, model: spec.model ?? { provider: "litellm", modelId: "flash" }, createdAt: new Date().toISOString(), running: false, busy: false, idleMs: null, spec });
    },
    async setup(id, spec) {
      assert.equal(agents.get(id).running, false, "set up only while stopped");
      h.setups.push(id);
      agents.get(id).spec = spec;
    },
    compact: async () => void h.compacted++,
    async stop(id) {
      h.stops.push(id);
      if (agents.has(id)) agents.get(id).running = false;
    },
    async remove(id) {
      h.removed.push(id);
      agents.delete(id);
    },
    async turn(id, message, opts) {
      const a = agents.get(id);
      a.running = true;
      h.turns.push({ id, message, opts, name: a.name });
      const r = end(message, h.turns.length, a);
      return r ?? new Promise(() => {});
    },
  });
  return h;
}

function fakeGraph({ threads = [], pool = {}, settings = {}, notes = [], jobs = [], waiting = 0, analysis } = {}) {
  const g = { calls: [], notes, waiting };
  const call = (name, r) => async (...a) => (g.calls.push([name, ...a]), typeof r === "function" ? r(...a) : r);
  const of = (name) => g.calls.filter(([n]) => n === name).map(([, ...a]) => a);
  return Object.assign(g, {
    of,
    settings: () => ({ pool: { poolSize: 2, keepDays: 14, ...pool }, profile: "Graph worker", profile_id: "p1", instructions: "", level_models: {}, level_limits: {}, connect_pass: null, ...settings }),
    tenant: () => ({ user: "admin", key: KEY }),
    claimThreads: call("claim", (limit) => ({ threads: threads.splice(0, limit) })),
    releaseThread: call("release"),
    finishThread: call("finish"),
    threadAgent: call("agent"),
    threadBrief: call("brief", { message: "THE BRIEF AGAIN", homes: ["floor"] }),
    threadState: async (job) => g.states?.[job] ?? null,
    filing: async () => ({ waiting: g.waiting }),
    startTreeRun: call("startTree", { run: "run-1-abcd", brief: "Build the tree." }),
    setRunStatus: call("runStatus"),
    latestRun: async () => "run-1-abcd",
    exploreJobs: call("exploreJobs", { jobs }),
    setExploreStatus: call("exploreStatus"),
    startAnalysisRun: call("startAnalysis", analysis ?? { run: "an-1-abcd", empty: false, filed: 21, brief: "The graph as it stands." }),
    setAnalysisStatus: call("analysisStatus"),
    pendingNotes: async () => g.notes.length,
    passSections: call("passSections", () => ({ pass: "pass-1", sections: g.notes })),
    passFinish: call("passFinish", { pass: "pass-1", added: 3 }),
    recover: call("recover", 0),
  });
}
const make = (host, graph, over = {}) => createRunner({ host, graph, mcpUrl: "http://graph-rag:8000/mcp", log: quiet, outageWaitMs: 1, roomWaitMs: 5, ...over });

test("filing: takes what there is room for, an agent per thread with its instructions and token, the brief, the result, then stopped", async () => {
  const host = fakeHost();
  const graph = fakeGraph({ threads: [thread(1), thread(2), thread(3)], settings: { instructions: "Customers go by ERP code." } });
  const r = make(host, graph);
  assert.equal((await r.tick()).started, 2);
  await until(() => graph.of("finish").length === 2);
  await flush();
  const [a] = [...host.agents.values()];
  assert.equal(a.name, threadName("1 section at floor", J(1)));
  assert.deepEqual(a.labels, { service: "graph-rag", role: "worker", job: J(1) });
  assert.deepEqual([a.spec.profileId, a.spec.tools, a.spec.scripting, a.spec.mcpServers["graph-rag"].url], ["p1", ["read", "mcp"], false, "http://graph-rag:8000/mcp"]);
  assert.match(a.spec.instructions, /You are a graph worker[\s\S]*Customers go by ERP code\.$/);
  const who = roleOf(a.spec);
  assert.deepEqual([who.role, who.agent], [{ kind: "worker", job: J(1), entry: "#12:3" }, a.id], "its token names this very agent and its job");
  assert.deepEqual(graph.of("agent")[0], [J(1), a.id, null], "the agent is recorded (its brief is its read) before it starts");
  assert.ok(graph.calls.findIndex(([n]) => n === "agent") < graph.calls.findIndex(([n]) => n === "finish"));
  assert.deepEqual(host.turns[0].message, "A record to file.");
  assert.deepEqual(host.turns[0].opts, { timeoutMs: 300_000, repeatLimit: 20 });
  assert.deepEqual(graph.of("finish")[0], [J(1), { status: "done", summary: "Filed." }]);
  assert.equal([...host.agents.values()].some((x) => x.running), false);
});

test("a resumed thread wakes its own agent with a fresh setup; one whose conversation is gone is shown its brief again", async () => {
  const host = fakeHost();
  await host.create({ id: "old", name: "x", labels: { service: "graph-rag", role: "worker", job: J(1) } });
  const graph = fakeGraph({ threads: [thread(1, { agent_id: "old", resumed: true, message: "Your question was answered." }), thread(2, { agent_id: "deleted", resumed: true, message: "Your question was answered." })] });
  await make(host, graph).tick();
  await until(() => graph.of("finish").length === 2);
  assert.equal(host.agents.size, 2);
  assert.deepEqual(host.setups, ["old"]);
  assert.equal(host.turns.find((t) => t.id === "old").message, "Your question was answered.");
  assert.match(host.turns.find((t) => t.id !== "old").message, /^THE BRIEF AGAIN[\s\S]*Your question was answered\.$/);
  assert.deepEqual(graph.of("agent").at(-1)[2], ["floor"], "the brief it is shown again counts as its read");
});

test("a name somebody's agent already has gets the new agent's id after it (names are unique on the host)", async () => {
  const host = fakeHost();
  await host.create({ id: "before", name: "Graph connecting pass", labels: {} });
  const graph = fakeGraph({ notes: [{ note: "#71:1", text: "n" }] });
  await make(host, graph, { quietMs: -1 }).tick();
  await until(() => graph.of("passFinish").length === 1);
  const made = [...host.agents.values()][1];
  assert.equal(made.name, `Graph connecting pass · ${made.id.slice(0, 4)}`);
});

test("how a turn ended decides the job: an outage and a failure go back differently; a lost host or a full one spends no try", async () => {
  const ended = async (turn) => {
    const graph = fakeGraph({ threads: [thread(1)] });
    await make(fakeHost({ end: () => turn }), graph).tick();
    await until(() => graph.of("finish").length + graph.of("release").length === 1);
    return graph.of("finish")[0]?.[1] ?? "released";
  };
  assert.deepEqual(await ended({ text: "Checking.", reason: "model_unavailable", detail: "Connection error." }), { status: "failed", summary: "Checking.\n\n(Connection error.)", outage: "Connection error." });
  assert.deepEqual(await ended({ text: "", reason: "agent_stopped", detail: "the agent stopped" }), { status: "failed", summary: "the agent stopped" });
  assert.equal(await ended({ text: "", reason: "lost", detail: "restarted" }), "released");
  assert.equal(await ended({ text: "", reason: "no_capacity", detail: "full" }), "released");
});

test("a worker in a loop is told how to call and carries on, three times at most", async () => {
  const host = fakeHost({ end: () => ({ text: "", reason: "repeated_call", detail: "stopped in a loop", call: 'mcp {"action":"keep_piece"}' }) });
  const graph = fakeGraph({ threads: [thread(1)] });
  await make(host, graph).tick();
  await until(() => graph.of("finish").length === 1);
  assert.equal(host.turns.length, 4);
  assert.match(host.turns[1].message, /same call .*keep_piece.*20 times in a row[\s\S]*names the tool it calls in "tool"/);
  assert.equal(graph.of("finish")[0][1].status, "failed");
  assert.equal(graph.of("finish")[0][1].fresh, true, "the next try starts a new conversation");
});

test("room: the pool's size and the host's agents, people's included; nothing is claimed without room, profile or host", async () => {
  const none = fakeGraph({ threads: [thread(1)] });
  await make(fakeHost({ maxAgents: 4, people: 4 }), none).tick();
  assert.equal(none.of("claim").length, 0);
  const one = fakeGraph({ threads: [thread(1)], pool: { poolSize: 5 } });
  await make(fakeHost({ maxAgents: 4, people: 3 }), one).tick();
  assert.equal(one.of("claim")[0][0], 1);
  const noProfile = fakeGraph({ settings: { profile: "Gone", profile_id: "gone" } });
  const r = make(fakeHost(), noProfile);
  await r.tick();
  assert.equal(noProfile.of("claim").length, 0);
  assert.match(r.state().problem, /no agent profile is chosen/);
  assert.equal(liveRunner().on(), false, "without a host configured the service's own runner is off");
  assert.deepEqual(await liveRunner().tick(), { started: 0 });
});

test("levels: a level's model, its limit as a claim hint, a thread over the limit goes back; a refused model falls back to the profile's", async () => {
  const local = { provider: "local", modelId: "qwen" };
  const graph = fakeGraph({ threads: [1, 2, 3].map((i) => thread(i, { level: 1 })), pool: { poolSize: 5 }, settings: { level_models: { 1: local, 2: local }, level_limits: { 1: 2, 2: 3 } } });
  const host = fakeHost({ end: () => undefined });
  await make(host, graph).tick();
  assert.deepEqual(graph.of("claim")[0], [5, [{ levels: [1, 2], room: 2 }]]);
  await until(() => graph.of("release").length === 1);
  await until(() => host.turns.length === 2);
  assert.ok([...host.agents.values()].every((a) => a.spec.model === local));
  const refused = fakeHost({ refuseModel: true });
  const g2 = fakeGraph({ threads: [thread(1, { level: 1 })], settings: { level_models: { 1: local } } });
  await make(refused, g2).tick();
  await until(() => g2.of("finish").length === 1);
  assert.equal([...refused.agents.values()][0].spec.model, undefined);
});

test("discovery: one agent on the outline's brief, then an agent per class, no more at once than there is room for", async () => {
  let most = 0;
  const host = fakeHost({ end: () => new Promise((r) => setTimeout(() => ((most = Math.max(most, [...host.agents.values()].filter((a) => a.running).length)), r({ text: "ok", reason: "done", detail: null })), 5)) });
  const graph = fakeGraph({ jobs: [0, 1, 2].map((i) => ({ class: `class-${i}`, name: `Class ${i}`, brief: `Explore ${i}.` })) });
  const r = make(host, graph);
  assert.deepEqual(await r.startDiscovery("admin", "Who we deal with"), { status: 200, body: { run: "run-1-abcd" } });
  assert.deepEqual(graph.of("startTree")[0], ["admin", "Who we deal with"]);
  assert.equal((await r.startDiscovery("admin", "again")).status, 409);
  await until(() => graph.of("exploreStatus").filter(([, , s]) => s.status === "done").length === 3 && !r.state().exploring);
  assert.deepEqual(graph.of("runStatus").map(([, s]) => s.status), ["running", "done"]);
  assert.deepEqual([...host.agents.values()].map((a) => roleOf(a.spec).role.phase), ["tree", "explore", "explore", "explore"]);
  assert.equal(roleOf([...host.agents.values()][1].spec).role.class, "class-0");
  assert.ok(host.turns.every((t) => t.opts.timeoutMs === 24 * 60 * 60_000), "no short limit");
  assert.ok(most <= 2);
});

test("a long turn the model cut off is told to carry on, then reported failed, and exploration doesn't start", async () => {
  const host = fakeHost({ end: () => ({ text: "Halfway.", reason: "model_unavailable", detail: "Connection error." }) });
  const graph = fakeGraph();
  await make(host, graph).startDiscovery("admin", "");
  await until(() => graph.of("runStatus").some(([, s]) => s.status === "failed"));
  assert.equal(host.turns.length, 4);
  assert.match(host.turns[1].message, /Carry on from where you were: graph-rag_list_classes/);
  assert.equal(graph.of("runStatus").at(-1)[1].summary, "Halfway.\n\n(Connection error.)");
  assert.equal(graph.of("exploreJobs").length, 0);
});

test("class analysis: one agent; filing and discovery wait for it; refused while they run; nothing to do on an empty graph", async () => {
  const graph = fakeGraph({ threads: [thread(1)] });
  const r = make(fakeHost({ end: () => undefined }), graph);
  assert.deepEqual(await r.startAnalysis("admin"), { status: 200, body: { run: "an-1-abcd", filed: 21 } });
  assert.equal((await r.startDiscovery("admin", "")).status, 409);
  assert.match((await r.startAnalysis("admin")).body.error, /still running/);
  assert.equal((await r.tick()).started, 0);
  assert.equal(graph.of("claim").length, 0);
  const busy = fakeGraph({ waiting: 2 });
  assert.match((await make(fakeHost(), busy).startAnalysis("admin")).body.error, /filing is running/);
  assert.equal(busy.of("startAnalysis").length, 0);
  const host = fakeHost();
  const empty = make(host, fakeGraph({ analysis: { run: "an-2", empty: true, filed: 0, summary: "nothing filed" } }));
  assert.deepEqual((await empty.startAnalysis("admin")).body, { run: "an-2", empty: true, summary: "nothing filed" });
  assert.equal(host.agents.size, 0);
});

test("the connecting pass: once filing is quiet, one agent visits each new note and the pass is finished; none made when nothing is new", async () => {
  const notes = Array.from({ length: 9 }, (_, i) => ({ note: `#71:${i}`, day: "2026-12-01", title: "n", text: `note ${i}` }));
  const host = fakeHost();
  const graph = fakeGraph({ notes });
  const r = make(host, graph, { quietMs: -1 });
  await r.tick();
  await until(() => graph.of("passFinish").length === 1);
  await flush();
  const [a] = [...host.agents.values()];
  assert.deepEqual(roleOf(a.spec).role, { kind: "connector" });
  assert.equal(graph.of("passFinish")[0][0].agent, a.id);
  assert.deepEqual(host.turns.map((t) => t.message), notes.map(visitMessage));
  assert.equal(host.compacted, 1);
  assert.deepEqual([r.state().last_pass.visited, r.state().last_pass.added, a.running], [9, 3, false]);
  const idle = fakeHost();
  await make(idle, fakeGraph(), { quietMs: -1 }).tick();
  await flush();
  assert.equal(idle.agents.size, 0);
  const off = fakeGraph({ notes, settings: { connect_pass: { enabled: false } } });
  await make(fakeHost(), off, { quietMs: -1 }).tick();
  assert.equal(off.of("passSections").length, 0);
  assert.deepEqual([passSettings(null), passSettings({ enabled: true, everyMinutes: 5 })], [{ enabled: true, everyMs: 3_600_000 }, { enabled: true, everyMs: 300_000 }]);
});

test("after a restart its own agents still running are stopped once, and nobody else's; old threads go after keepDays", async () => {
  const host = fakeHost();
  const old = "2020-01-01T00:00:00.000Z";
  const add = (id, labels, over = {}) => host.agents.set(id, { id, name: id, labels, createdAt: old, running: false, ...over });
  add("mine", { service: "graph-rag", role: "discovery" }, { running: true });
  add("other", { service: "reports" }, { running: true });
  add("done", { service: "graph-rag", role: "worker", job: J(1) });
  add("waits", { service: "graph-rag", role: "worker", job: J(2) });
  add("elsewhere", { service: "reports", role: "worker", job: J(1) });
  const graph = fakeGraph();
  graph.states = { [J(1)]: { status: "done", updated_at: old }, [J(2)]: { status: "waiting", updated_at: old } };
  const r = make(host, graph);
  await r.tick();
  await r.tick();
  assert.deepEqual(host.stops, ["mine"]);
  assert.equal(graph.of("recover").length, 1);
  assert.deepEqual(host.removed, ["done"]);
});

test("a filing turn that ends normally with nothing written is told once to carry on; writing nothing again, it is done", async () => {
  const run = async (wrote, threads) => {
    const host = fakeHost();
    const graph = Object.assign(fakeGraph({ threads }), { asked: 0, threadWrote: async () => (graph.asked++, wrote(host.turns.length)) });
    await make(host, graph).tick();
    await until(() => graph.of("finish").length === 1);
    return { host, graph };
  };
  const twice = await run(() => false, [thread(1, { files: true })]);
  assert.deepEqual(twice.host.turns.map((t) => t.message), ["A record to file.", WROTE_NOTHING]);
  assert.equal(twice.host.turns[0].id, twice.host.turns[1].id, "in the same conversation");
  assert.deepEqual(twice.graph.of("finish")[0], [J(1), { status: "done", summary: "Filed." }]);
  assert.equal((await run(() => true, [thread(1, { files: true })])).host.turns.length, 1, "it wrote: its turn stands");
  const task = await run(() => false, [thread(1)]);
  assert.deepEqual([task.host.turns.length, task.graph.asked], [1, 0], "a survey isn't a record to file");
});
