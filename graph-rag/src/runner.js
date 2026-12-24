/**
 * graph-rag's own agents: the filing threads of the worker pool, discovery and exploration, class analysis and the
 * connecting pass. This takes what there is room for, makes each an agent on the agent host (agent-host.js: the
 * organization's admin workspace) with its role's instructions and token (instructions.js), sends it its brief, waits
 * for its turns to end, records the result and stops it. The host knows nothing of the work; graph-rag holds the
 * queue, the briefs and the results.
 *
 * Off (no AGENT_HOST_URL or no token): nothing starts, and the queue waits.
 */
import { randomUUID } from "node:crypto";
import { log as realLog } from "./context.js";
import { buildInstructions, mintRoleToken } from "./instructions.js";

/** the name of graph-rag among its agents' MCP servers: their tools are graph-rag_<tool> */
const GRAPH_SERVER = "graph-rag";
/** marks the host's agents that are this service's (their labels) */
const SERVICE = "graph-rag";

const TICK_MS = 15_000;
const VISIT_MS = 20 * 60_000;
/** how long filing must have been quiet before a connecting pass starts */
const QUIET_MS = 5 * 60_000;
/** visits between compactions of the pass agent's conversation */
const VISITS_PER_COMPACT = 8;
/** an agent somebody opened on the host is given back after this long idle */
const IDLE_MS = 15 * 60_000;
/**
 * Discovery, exploration and analysis get no short time limit and no token cap: how long they take is not predictable
 * (the user: "why would you ever want a token limit on a process that is inherently non deterministic in time and
 * complexity"). A day is only there so a turn that never ends is noticed.
 */
const LONG_TURN_MS = 24 * 60 * 60_000;
/** a turn cut off by the model, or stopped in a loop, is told to carry on, a few times */
const NUDGES = 3;
/**
 * A model caught in a loop (the same call with the same arguments, again and again: on gwnext GLM called
 * `mcp {action:"tool"}` 445 times in one exploration turn) is not doing work: its turn is stopped and it is told to
 * carry on differently. It is not a limit on how long or how much it works.
 */
const REPEAT_LIMIT = 20;
const LOOP_CARRY_ON = (call) =>
  `You made the same call (${String(call).slice(0, 120)}) ${REPEAT_LIMIT} times in a row with the same arguments, and it changes nothing: your turn was stopped. Don't repeat it. A call through the mcp tool names the tool it calls in "tool", with its arguments in "args", for example mcp({ tool: "graph-rag_find_rows", args: { table: "mssql:dbo_Employee" } }). Carry on with your task from where you were.`;
const CUT = "Your last turn was cut off (the model failed, or the reply was too long) before you finished. Carry on from where you were: ";
const CARRY_ON = {
  discovery: `${CUT}graph-rag_list_classes shows the classes you already made.`,
  explorer: `${CUT}graph-rag_search_graph shows the instances you already made; make none twice.`,
  analyst: `${CUT}graph-rag_class_signals shows the tree as it stands now, with the changes you already made; make none twice.`,
};

/** a filing turn that ended normally with nothing written is told this once; ending so again, it is done with nothing made */
export const WROTE_NOTHING = `Your turn ended and you have written nothing to the graph: the note is linked to nothing. If you stopped partway, carry on with your task from where you were. If there is truly nothing to link, end your turn with your short report saying why.`;

/** agents' names on the host: readable in its list, unique */
const tidy = (s, n) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, n);
export const threadName = (title, job) => `graph · ${tidy(title, 48)} · ${job.slice(0, 4)}`;
export const CONNECTOR_NAME = "Graph connecting pass";
const discoveryName = (run) => `graph · discovery · ${run.slice(-4)}`;
const explorerName = (name, run) => `explore · ${tidy(name, 40)} · ${run.slice(-4)}`;
const analystName = (run) => `graph · class analysis · ${run.slice(-4)}`;

/** one visit of the connecting pass: the note and what to do with it (the wording is eval/connect-1's) */
export const visitMessage = (n) =>
  `THE NOTE ${n.note}${n.day ? ` (${n.day})` : ""}: ${JSON.stringify((n.title ? `${n.title}: ` : "") + (n.text ?? ""))}\n\nLook at what lies within two connections of it (graph-rag_open_node on the note, then on what it is connected to). Add the connections this note's part of the graph is missing, if any; then answer with one short sentence.`;

/** the connecting pass's switch and interval (on unless switched off) */
export function passSettings(c) {
  const minutes = typeof c?.everyMinutes === "number" && c.everyMinutes >= 1 ? c.everyMinutes : 60;
  return { enabled: c?.enabled !== false, everyMs: minutes * 60_000 };
}

/** what a turn came to, as a job's summary: the agent's last words, and how it ended when it ended badly */
const report = (t) => (t.reason === "done" ? t.text : t.text ? `${t.text}\n\n(${t.detail ?? t.reason})` : (t.detail ?? t.reason));
const refusal = (error) => ({ status: 409, body: { error } });
const words = (e) => (e instanceof Error ? e.message : String(e));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * `host`: agent-host.js. `graph`: graph-rag's own side (graphSide below; a fake in tests). `mcpUrl`: graph-rag as the
 * agents reach it.
 */
export function createRunner({ host, graph, mcpUrl, log = realLog, outageWaitMs = 30_000, roomWaitMs = 15_000, quietMs = QUIET_MS }) {
  /** what runs now: slot -> the model it runs on. A filing thread's slot is its job; the others' hold a ":" */
  const active = new Map();
  /** the host's agents in use here, by id */
  const inUse = new Set();
  const run = { discovering: null, exploring: null, analyzing: null, passing: false };
  let recovery = null;
  let ticking = false;
  let timer = null;
  let lastPass = 0;
  let lastFilingBusy = Date.now();
  let lastCleanup = 0;
  let lastPassResult = null;
  let problem = null;

  /** the organization's root tenant, whose agents these are; throws when it can't be told */
  function tenant() {
    const t = graph.tenant();
    if (!t) throw new Error("no root tenant to run agents as (one admin with a delegation key is needed)");
    return t;
  }

  /** what an agent of this role is set up with: its instructions, graph-rag with its own token, no shell and no scripting */
  const specFor = (role, agentId) => ({
    instructions: buildInstructions(role.kind, graph.settings().instructions),
    mcpServers: { [GRAPH_SERVER]: { url: mcpUrl, headers: { Authorization: `Bearer ${mintRoleToken(tenant(), agentId, role)}` } } },
    tools: ["read", "mcp"],
    scripting: false,
  });

  /** the host's profile the graph worker's settings name: by its id, else by its name */
  function profileOf(state) {
    const s = graph.settings();
    return (s.profile_id && state.profiles.find((p) => p.id === s.profile_id)) || (s.profile && state.profiles.find((p) => p.name === s.profile)) || null;
  }

  /** the host as it is now, with the profile; { error } when no agent can start there */
  async function hostNow() {
    if (!host.configured()) return { error: "graph-rag has no agent host (AGENT_HOST_URL and its token)" };
    let state;
    try {
      state = await host.state();
    } catch (e) {
      return { error: words(e) };
    }
    const profile = profileOf(state);
    if (!profile) return { error: "no agent profile is chosen for the graph worker, or the agent host no longer has it (the graph pages, Graph worker)" };
    // before anything is started here: what a restart left running is nobody's
    recovery ??= recover().catch((e) => {
      recovery = null;
      throw e;
    });
    try {
      await recovery;
    } catch (e) {
      return { error: `what the last start left couldn't be put back: ${words(e)}` };
    }
    return { state, profile };
  }

  async function makeAgent(role, { name, profile, model, labels = {}, id = randomUUID() }) {
    const input = { id, name, profileId: profile.id, ...(model ? { model } : {}), labels: { service: SERVICE, role: role.kind, ...labels }, ...specFor(role, id) };
    for (;;) {
      try {
        await host.create(input);
        return id;
      } catch (e) {
        if (e.status === 409 && input.name === name) {
          // names are unique there: an earlier try's agent, or one from before, has this one
          input.name = `${name} · ${id.slice(0, 4)}`;
        } else if (e.status === 400 && input.model) {
          // the level's model may not run there (any more): the profile's own then
          log.warn(`${name}: ${model.provider}/${model.modelId} was refused (${words(e)}): the profile's model instead`);
          delete input.model;
        } else throw e;
      }
    }
  }

  const giveBack = async (id) => {
    if (!id) return;
    await host.stop(id).catch((e) => log.warn(`stopping agent ${id.slice(0, 8)}: ${words(e)}`));
    inUse.delete(id);
  };

  /* ---- models by level of work ---- */

  const modelKey = (m) => (m ? `${m.provider}/${m.modelId}` : "");
  const levelModel = (level) => graph.settings().level_models?.[String(level)] ?? null;
  const newThreadModel = (level, profile) => modelKey(levelModel(level) ?? profile.model);
  /** each limited model and its limit: the lowest among the levels that run on it */
  function modelCaps(profile) {
    const caps = new Map();
    for (const [level, limit] of Object.entries(graph.settings().level_limits ?? {})) {
      if (!Number.isInteger(limit) || limit < 1) continue;
      const key = newThreadModel(level, profile);
      caps.set(key, Math.min(caps.get(key) ?? Infinity, limit));
    }
    return caps;
  }
  const busyOn = (key) => [...active.values()].filter((k) => k === key).length;
  /** the levels whose model has a limit, grouped by model, with how many more threads it takes now (0 = no level) */
  function levelGroups(profile) {
    const caps = modelCaps(profile);
    const byModel = new Map();
    for (const l of [0, 1, 2, 3]) {
      const key = newThreadModel(l, profile);
      if (caps.has(key)) byModel.set(key, [...(byModel.get(key) ?? []), l]);
    }
    return [...byModel].map(([key, levels]) => ({ levels, room: Math.max(0, caps.get(key) - busyOn(key)) }));
  }

  /** how many more agents may start: the pool's size, and the host's limit beside what else runs there */
  async function roomNow(state) {
    const mine = (await host.list()).filter((a) => a.running && a.labels?.service === SERVICE).length;
    const others = Math.max(0, state.running - mine);
    return Math.min(graph.settings().pool.poolSize - active.size, state.maxAgents - others - Math.max(mine, active.size));
  }

  /* ---- turns ---- */

  /**
   * One turn that carries on when it was cut short: a loop is stopped and told how to call; with `carryOn`, a turn the
   * model cut off (or the host lost) goes on in the same conversation. At most NUDGES times. A full host is waited for.
   */
  async function workTurn(id, message, { timeoutMs, carryOn = null }) {
    let next = message;
    let n = 0;
    for (;;) {
      const t = await host.turn(id, next, { timeoutMs, repeatLimit: REPEAT_LIMIT });
      if (t.reason === "no_capacity" && carryOn) {
        await sleep(roomWaitMs);
        continue;
      }
      const looped = t.reason === "repeated_call";
      if (t.reason === "done" || n >= NUDGES || (!looped && (!carryOn || !["model_unavailable", "model_error", "cut_off", "lost"].includes(t.reason)))) return t;
      n++;
      log.warn(`agent ${id.slice(0, 8)}: ${t.detail ?? t.reason}; told to carry on`);
      if (t.reason === "model_unavailable") await sleep(outageWaitMs);
      next = looped ? LOOP_CARRY_ON(t.call) : carryOn;
    }
  }

  /** a filing thread, claimed to reported */
  async function runThread(t, profile) {
    // still running here past its lease: that run reports it
    if (active.has(t.job)) return;
    const short = t.job.slice(0, 8);
    let id = null;
    let reported = false;
    const finish = async (r) => {
      await graph.finishThread(t.job, r);
      reported = true;
    };
    const release = async (why) => {
      log.info(`thread ${short} (${t.name}) waits: ${why}`);
      await graph.releaseThread(t.job);
      reported = true;
    };
    // the slot is taken before anything is awaited, so threads started in the same tick can't pass a limit together
    active.set(t.job, newThreadModel(t.level, profile));
    try {
      const had = t.agent_id ? await host.get(t.agent_id) : null;
      // a resumed thread keeps its agent's own model, whatever its level
      const model = had?.model ? modelKey(had.model) : newThreadModel(t.level, profile);
      active.set(t.job, model);
      const cap = modelCaps(profile).get(model);
      if (cap !== undefined && busyOn(model) > cap) return await release(`${model.split("/").at(-1)} is at its limit (${cap})`);
      if (had?.busy) return await release("somebody is talking to its agent");
      const role = { kind: "worker", job: t.job, entry: t.entry };
      let message = t.message;
      if (had) {
        id = had.id;
        inUse.add(id);
        if (had.running) await host.stop(id);
        await host.setup(id, specFor(role, id));
      } else {
        // its conversation is gone: the new agent is shown the brief again, and the brief counts as its read
        const brief = t.resumed ? await graph.threadBrief(t.job) : null;
        if (brief) message = `${brief.message}\n\n----------\nYou worked on this before, in a conversation that is gone. What came since:\n${t.message}`;
        id = await makeAgent(role, { name: threadName(t.name, t.job), profile, model: levelModel(t.level), labels: { job: t.job } });
        inUse.add(id);
        await graph.threadAgent(t.job, id, brief?.homes ?? null);
      }
      log.info(`thread ${short} (${t.name}): agent ${id.slice(0, 8)}, ${t.resumed ? "resumed" : "brief"} of ${message.length} characters sent`);
      const until = Date.now() + t.minutes * 60_000;
      let turn = await workTurn(id, message, { timeoutMs: t.minutes * 60_000 });
      if (turn.reason === "done" && t.files && !(await graph.threadWrote(t.job))) {
        log.info(`thread ${short} (${t.name}) ended with nothing written: told once to carry on`);
        turn = await workTurn(id, WROTE_NOTHING, { timeoutMs: Math.max(60_000, until - Date.now()) });
      }
      if (turn.reason === "no_capacity") return await release("the agent host is full");
      if (turn.reason === "done") {
        await finish({ status: "done", summary: turn.text });
        log.info(`thread ${short} (${t.name}) finished`);
      } else {
        // it hasn't done its work: it goes back for another try, in the same conversation, except after a loop: a
        // conversation full of the same bad call brings it on again, so that try gets a new agent. The model's
        // connection, or the host's, is not the work's fault: that is waited out without spending a try
        log.warn(`thread ${short} (${t.name}): ${turn.detail ?? turn.reason}`);
        if (turn.reason === "lost") return await release(turn.detail);
        await finish({ status: "failed", summary: report(turn), ...(turn.reason === "model_unavailable" ? { outage: turn.detail } : {}), ...(turn.reason === "repeated_call" ? { fresh: true } : {}) });
      }
    } catch (e) {
      log.warn(`thread ${short} (${t.name}) failed: ${words(e)}`);
      if (!reported) await finish({ status: "failed", summary: words(e) }).catch((err) => log.warn(`thread ${short}: not recorded: ${words(err)}`));
    } finally {
      await giveBack(id);
      active.delete(t.job);
    }
  }

  /** one agent's long job (discovery, an exploration, an analysis): `status` records its progress */
  async function longJob({ slot, role, name, labels, profile, brief, status, what }) {
    active.set(slot, modelKey(profile.model));
    let id = null;
    try {
      await status({ status: "running" });
      id = await makeAgent(role, { name, profile, labels });
      inUse.add(id);
      log.info(`${what}: agent ${id.slice(0, 8)} started, brief of ${brief.length} characters sent`);
      const turn = await workTurn(id, brief, { timeoutMs: LONG_TURN_MS, carryOn: CARRY_ON[role.kind] });
      const ok = turn.reason === "done";
      await status({ status: ok ? "done" : "failed", summary: report(turn) });
      log.info(`${what}: ${ok ? "done" : `failed (${turn.detail ?? turn.reason})`}`);
      return ok;
    } catch (e) {
      log.warn(`${what} failed: ${words(e)}`);
      await status({ status: "failed", summary: words(e) }).catch(() => null);
      return false;
    } finally {
      await giveBack(id);
      active.delete(slot);
    }
  }

  /* ---- discovery, then exploration ---- */

  const busyWith = () =>
    run.discovering ? `discovery run ${run.discovering} is still running` : run.exploring ? `run ${run.exploring} is still being explored` : run.analyzing ? `class analysis ${run.analyzing} is still running` : null;

  /** discovery: one agent builds the class tree from the people's outline; exploration follows when it is done */
  async function startDiscovery(by, outline) {
    const busy = busyWith();
    if (busy) return refusal(busy);
    run.discovering = "starting";
    try {
      const h = await hostNow();
      if (h.error) return refusal(h.error);
      const { run: id, brief } = await graph.startTreeRun(by, outline);
      run.discovering = id;
      void longJob({ slot: `discovery:${id}`, role: { kind: "discovery", run: id }, name: discoveryName(id), labels: { run: id }, profile: h.profile, brief, status: (s) => graph.setRunStatus(id, s), what: `discovery ${id}` })
        .finally(() => (run.discovering = null))
        .then(async (ok) => {
          if (!ok) return;
          const r = await startExploration(id);
          if (r.status !== 200) log.warn(`exploration ${id} didn't start: ${r.body.error}`);
        })
        .catch((e) => log.warn(`exploration ${id}: ${words(e)}`));
      return { status: 200, body: { run: id } };
    } finally {
      if (run.discovering === "starting") run.discovering = null;
    }
  }

  /** explore a run's classes (none given: the latest run): an agent per class, as many at once as there is room for */
  async function startExploration(runId, classes = null) {
    const busy = busyWith();
    if (busy) return refusal(busy);
    run.exploring = "starting";
    try {
      const h = await hostNow();
      if (h.error) return refusal(h.error);
      const id = runId ?? (await graph.latestRun());
      if (!id) return refusal("no discovery run yet: start discovery first");
      const { jobs } = await graph.exploreJobs(id, { only: classes?.length ? classes : null });
      run.exploring = id;
      log.info(`exploration ${id}: ${jobs.length} class(es) to explore`);
      void explore(id, jobs)
        .catch((e) => log.warn(`exploration ${id}: ${words(e)}`))
        .finally(() => (run.exploring = null));
      return { status: 200, body: { run: id, classes: jobs.length } };
    } finally {
      if (run.exploring === "starting") run.exploring = null;
    }
  }

  async function explore(id, jobs) {
    const queue = [...jobs];
    const running = new Set();
    while (queue.length || running.size) {
      const h = queue.length ? await hostNow() : null;
      const room = h && !h.error ? await roomNow(h.state).catch(() => 0) : 0;
      if (room > 0) {
        for (const job of queue.splice(0, room)) {
          // a fresh agent each time: a conversation that went wrong is not carried into the next try
          const p = longJob({
            slot: `explore:${id}:${job.class}`,
            role: { kind: "explorer", run: id, cls: job.class },
            name: explorerName(job.name, id),
            labels: { run: id, class: job.class },
            profile: h.profile,
            brief: job.brief,
            status: (s) => graph.setExploreStatus(id, job.class, s),
            what: `exploration ${id}, ${job.name}`,
          }).finally(() => running.delete(p));
          running.add(p);
        }
        continue;
      }
      await Promise.race([sleep(roomWaitMs), ...running]);
    }
    log.info(`exploration ${id}: every class explored`);
  }

  /* ---- class analysis ---- */

  /** why class analysis can't start now, or null: it changes the class tree, so nothing else may be working on the graph */
  async function analysisBlocker() {
    const busy = busyWith();
    if (busy) return busy;
    if (run.passing) return "the connecting pass is running";
    const threads = [...active.keys()].filter((k) => !k.includes(":")).length;
    if (threads) return `${threads} filing thread(s) are running`;
    const { waiting } = await graph.filing();
    return waiting ? `filing is running (${waiting} thread(s) pending or running)` : null;
  }

  async function startAnalysis(by) {
    const blocked = await analysisBlocker();
    if (blocked) return refusal(blocked);
    // another call may have got here while the queue was read
    const busy = busyWith();
    if (busy) return refusal(busy);
    run.analyzing = "starting";
    try {
      const h = await hostNow();
      if (h.error) return refusal(h.error);
      const { run: id, brief, empty, summary, filed } = await graph.startAnalysisRun(by);
      if (empty || !brief) return { status: 200, body: { run: id, empty: true, summary: summary ?? null } };
      run.analyzing = id;
      void longJob({ slot: `analysis:${id}`, role: { kind: "analyst", run: id }, name: analystName(id), labels: { run: id }, profile: h.profile, brief, status: (s) => graph.setAnalysisStatus(id, s), what: `class analysis ${id}` }).finally(() => (run.analyzing = null));
      return { status: 200, body: { run: id, filed: filed ?? null } };
    } finally {
      if (run.analyzing === "starting") run.analyzing = null;
    }
  }

  /* ---- the connecting pass ---- */

  /** visit each note filed since the last pass with one agent, which only adds connections */
  async function connectPass(profile) {
    if (run.passing) return null;
    run.passing = true;
    lastPass = Date.now();
    const slot = "pass:connect";
    let id = null;
    let visited = 0;
    let passId = null;
    try {
      // nothing new: no pass is opened, and no agent made for one
      if (!(await graph.pendingNotes())) return { visited: 0, added: 0 };
      active.set(slot, modelKey(profile.model));
      const role = { kind: "connector" };
      const had = (await host.list()).find((a) => a.labels?.service === SERVICE && a.labels?.role === "connector");
      if (had?.busy) return { visited: 0, added: 0 };
      if (had) {
        if (had.running) await host.stop(had.id);
        await host.setup(had.id, specFor(role, had.id));
      }
      id = had?.id ?? (await makeAgent(role, { name: CONNECTOR_NAME, profile }));
      inUse.add(id);
      const me = { agent: id, user: `${tenant().user}/connector:${id.slice(0, 8)}` };
      const notes = [];
      for (let offset = 0; ; ) {
        const page = await graph.passSections({ limit: 200, offset }, me);
        passId = page.pass ?? passId;
        notes.push(...page.sections);
        if (typeof page.next_offset !== "number" || page.next_offset <= offset) break;
        offset = page.next_offset;
      }
      if (!notes.length) return { visited: 0, added: 0 };
      log.info(`connecting pass ${String(passId).slice(0, 8)}: agent ${id.slice(0, 8)}, ${notes.length} note(s) to visit`);
      for (const n of notes) {
        const turn = await workTurn(id, visitMessage(n), { timeoutMs: VISIT_MS });
        // the agent is gone, or can't run: the pass stays open and the next one takes it up from the same point
        if (["lost", "agent_stopped", "start_failed", "no_capacity", "timeout", "error"].includes(turn.reason)) throw new Error(turn.detail ?? turn.reason);
        visited++;
        if (turn.reason !== "done") log.warn(`connecting pass, note ${n.note}: ${turn.detail ?? turn.reason}`);
        if (visited % VISITS_PER_COMPACT === 0) await host.compact(id).catch(() => undefined);
      }
      const done = await graph.passFinish(me);
      const added = Number(done.added ?? 0);
      lastPassResult = { at: new Date().toISOString(), pass: done.pass ?? passId, visited, added };
      log.info(`connecting pass ${String(done.pass).slice(0, 8)} finished: ${visited} note(s) visited, ${added} connection(s) added`);
      return { visited, added };
    } catch (e) {
      lastPassResult = { at: new Date().toISOString(), pass: passId, visited, added: 0, error: words(e) };
      throw e;
    } finally {
      await giveBack(id);
      active.delete(slot);
      run.passing = false;
    }
  }

  /* ---- the loop ---- */

  /** what a restart of graph-rag left: agents still running for nobody, threads and runs marked running */
  async function recover() {
    for (const a of await host.list()) if (a.running && a.labels?.service === SERVICE && !inUse.has(a.id)) await host.stop(a.id).catch((e) => log.warn(`stopping ${a.name}: ${words(e)}`));
    const left = await graph.recover();
    if (left) log.info(`${left} thread(s) and run(s) left from before the restart were put back or closed`);
  }

  /** an agent somebody opened on the host holds a slot until given back */
  async function releaseIdle() {
    for (const a of await host.list()) if (a.running && !a.busy && a.labels?.service === SERVICE && !inUse.has(a.id) && (a.idleMs ?? 0) > IDLE_MS) await host.stop(a.id).catch(() => undefined);
  }

  /** finished threads' conversations go after keepDays (what they changed stays, with their job) */
  async function cleanup(keepDays) {
    const cutoff = Date.now() - keepDays * 86_400_000;
    let removed = 0;
    for (const a of await host.list()) {
      if (a.labels?.service !== SERVICE || a.labels.role !== "worker" || a.running || inUse.has(a.id) || active.has(a.labels.job)) continue;
      const job = await graph.threadState(a.labels.job);
      const last = Date.parse(job?.updated_at ?? a.createdAt);
      if ((job && !["done", "failed", "closed"].includes(job.status)) || !(last < cutoff)) continue;
      await host.remove(a.id).then(() => removed++, (e) => log.warn(`deleting ${a.name}: ${words(e)}`));
    }
    if (removed) log.info(`removed ${removed} finished thread(s) older than ${keepDays} days`);
    return removed;
  }

  /** one round: take what there is room for, start it, and look after what the host holds */
  async function tick() {
    if (ticking || !host.configured()) return { started: 0 };
    ticking = true;
    try {
      const h = await hostNow();
      if (h.error !== undefined) {
        if (problem !== h.error) log.warn(`no agents can run: ${h.error}`);
        problem = h.error;
        return { started: 0 };
      }
      if (problem) log.info("the agent host answers again");
      problem = null;
      const { pool } = graph.settings();
      await releaseIdle();
      if (Date.now() - lastCleanup > 3_600_000) {
        lastCleanup = Date.now();
        await cleanup(pool.keepDays).catch((e) => log.warn(`cleanup: ${words(e)}`));
      }
      // while the class analysis changes the tree, no filing thread or connecting pass starts (notes wait in the queue)
      if (run.analyzing) return { started: 0 };
      const { waiting } = await graph.filing();
      const threads = [...active.keys()].filter((k) => !k.includes(":")).length;
      if (waiting || threads) lastFilingBusy = Date.now();
      const room = await roomNow(h.state);
      // the connecting pass visits notes after they are filed: once filing has been quiet a while, once per interval
      const pass = passSettings(graph.settings().connect_pass);
      if (pass.enabled && pool.poolSize > 0 && room > 0 && Date.now() - lastFilingBusy > quietMs && !run.passing && Date.now() - lastPass > pass.everyMs) {
        void connectPass(h.profile).catch((e) => log.warn(`connecting pass: ${words(e)}`));
        return { started: 0 };
      }
      if (room <= 0) return { started: 0 };
      const groups = levelGroups(h.profile);
      const claimed = await graph.claimThreads(room, groups.length ? groups : undefined);
      for (const t of claimed.threads) void runThread(t, h.profile);
      return { started: claimed.threads.length };
    } finally {
      ticking = false;
    }
  }

  return {
    on: () => host.configured(),
    start(every = TICK_MS, loop = (f) => f()) {
      timer ??= setInterval(() => void Promise.resolve(loop(tick)).catch((e) => log.warn(`runner: ${words(e)}`)), every);
      timer.unref?.();
    },
    stop() {
      clearInterval(timer);
      timer = null;
    },
    tick,
    cleanup,
    connectPass,
    startDiscovery,
    startExploration,
    startAnalysis,
    analysisBlocker,
    /** the host's profiles and models, for the admin's choice */
    async hostState() {
      if (!host.configured()) return { on: false, profiles: [], models: [] };
      const s = await host.state();
      return { on: true, maxAgents: s.maxAgents, running: s.running, profiles: s.profiles ?? [], models: s.models ?? [] };
    },
    /** what runs now, for the admin's status */
    state: () => ({ on: host.configured(), problem, active: active.size, discovering: run.discovering, exploring: run.exploring, analyzing: run.analyzing, passing: run.passing, last_pass: lastPassResult }),
  };
}

let live = null;
/** the running service's own runner (runner-live.js sets it at boot); before that, one that is off */
export const liveRunner = () => live ?? OFF;
export const setLiveRunner = (r) => (live = r);
const OFF = createRunner({ host: { configured: () => false }, graph: {}, mcpUrl: "" });
