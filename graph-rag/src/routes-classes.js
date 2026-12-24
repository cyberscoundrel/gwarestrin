/**
 * MCP tools and HTTP routes for the class tree, instances, dependency and discovery (the classes and
 * discovery stream). The integrator wires `registerClassTools(server, ctx)` into server.js's tool table,
 * `gateDiscoveryTools` (discovery.js) around the server for discovery identities, and
 * `registerClassRoutes(app)` into routes.js.
 *
 * Who gets what (R5, R7, R11):
 *   the orchestrator (role master)   the class tree: list, create, update; instances; dependency; and in a
 *                                    discovery run, the history, new tables and workers for parts of it
 *   a worker (role worker)           list the classes its audience sees; instances; dependency. Never a
 *                                    class: it asks the orchestrator for one (the filing stream's request)
 *   a person's chat agent            nothing: "the chat agent and condenser deal in text, not class vocabulary"
 *   a person at the root (HTTP)      the tree, its report, corrections; starting a discovery run
 */
import { z } from "zod";
import { EVERYONE, homeName } from "./positions.js";
import { positionMap, resolveIdentity, scopeOf } from "./scope.js";
import { canEditPolicy } from "./org-policy.js";
import { allClasses, correctClass, createClass, createPartTask, discoveryPartOf, examinedTables, instanceCounts, partScope, recordExamined, runOf, startRun, treeIndex, updateClass, visibleClasses, visibleEvidence } from "./classes.js";
import { recordReads } from "./floor.js";
import { addDependency, readDependencies, relateInstance } from "./instances.js";
import { connectionHome, discoveryBrief, discoveryPartBrief, loadHistory, newTables, readHistory } from "./discovery.js";
import { homeChoices, treeReport } from "./model/classes.js";
import { exploreJobs, exploreNote, runState, setExploreStatus, setRunStatus, startTreeRun, treeList } from "./exploration.js";
import { liveRunner } from "./runner.js";
import { addSubclass, analysisState, mergeClasses, moveClass, moveInstance, renameClass, setAnalysisStatus, signalsText, startAnalysisRun } from "./analysis.js";

const text = (v) => ({ content: [{ type: "text", text: JSON.stringify(v) }] });

/** a class as a tool shows it: no record ids, no corrections' authors, and only the evidence the reader sees (review C-B6) */
async function show(c, scope) {
  return {
    name: c.name,
    parents: c.parent_names ?? c.parents,
    home: homeName(positionMap, c.home),
    description: c.description,
    record_table: c.record_table,
    rows_are_nodes: c.rows_are_nodes,
    stages: c.stages,
    evidence: await visibleEvidence(c.evidence, scope),
    ...(c.status === "retired" ? { retired: true } : {}),
    ...(c.mirror ? { mirrors: c.mirror.startsWith("position:") ? "a position (authentik)" : "an AI agent" } : {}),
    ...(c.corrections?.length ? { corrected_by_a_person: [...new Set(c.corrections.map((x) => x.kind))] } : {}),
  };
}
const showAll = (list, scope) => Promise.all(list.map((c) => show(c, scope)));
/** the orchestrator and an admin see every home */
const ALL = { homes: null, root: true };

const evidenceArg = z.array(z.object({ kind: z.enum(["table", "columns", "rows", "notes"]), ref: z.string().max(200).optional(), note: z.string().max(600).optional() })).max(40);
const endArg = z.union([z.string().min(1).max(200), z.object({ instance: z.string().max(40).optional(), key: z.string().max(300).optional(), name: z.string().max(200).optional() })]);

/**
 * The tools. `ctx`: { identity, scope, need, readScope } as server.js has them (readScope: a worker reads as its
 * audience). Registers nothing for a person's chat agent (R5).
 *
 *   every worker and the orchestrator   list_classes, read_dependencies: reads, scoped, counted as read (R11.13)
 *   the orchestrator                    create_class, update_class; relate_instance, add_dependency; in a run,
 *                                       read_history, new_tables, record_examined, start_discovery_worker
 *   a discovery part's worker           relate_instance, add_dependency, read_history, new_tables,
 *   (the token's discovery claim)       record_examined, all read as the part's home (R11.6)
 *
 * A filing worker gets no instance or dependency tool here: filing's create_instance and state_dependency are
 * its tools, and they call relateInstance and addDependency (instances.js), the one implementation.
 */
export function registerClassTools(server, { identity, scope, need, readScope = async () => scope }) {
  const role = identity.role?.kind;
  if (role !== "master" && role !== "worker") return;
  const orchestrator = role === "master";
  const part = role === "worker" && identity.role.discovery === true;
  // December: the exploration agent of one class (exploration.js); it populates only its own class, at the class's home
  const explorer = orchestrator && identity.role.phase === "explore" ? String(identity.role.class) : null;
  const ownClass = async (name) => {
    const all = await allClasses();
    const want = String(name ?? "").trim().toLowerCase();
    const c = all.find((x) => x.key === explorer || x.name === explorer);
    if (!c || (c.key.toLowerCase() !== want && c.name.toLowerCase() !== want)) throw new Error(`you explore ${c?.name ?? explorer} only: relate its members to it`);
    return c;
  };
  // a discovery part reads as its home; anyone else as the server says (a worker: its record's audience)
  const readAs = async (args) => {
    if (role === "worker") {
      const p = await discoveryPartOf(identity.role.entry);
      if (p) return partScope(p.home);
    }
    return readScope(args);
  };
  // the orchestrator writes the tree by role (its token has no write capability: it never writes to a source);
  // a worker writes instances as any graph write, with its capability
  const writer = async () => {
    if (!orchestrator) need("write");
    return { user: identity.user, agent: identity.agent ?? null, run: await runOf(identity), identity };
  };
  const inRun = async () => {
    const run = await runOf(identity);
    if (!run) throw new Error("only in a discovery run");
    return run;
  };

  server.tool(
    "list_classes",
    `The class tree as ${orchestrator ? "it stands" : "your record's people see it"}: each class with its parents, home, description, record table,
whether its rows become instance nodes, stages and evidence. Four roots: agent, commitment, event, resource; decision and action
sit under event.`,
    {},
    async (args) => {
      need("read");
      const s = await readAs(args);
      const classes = await visibleClasses(s);
      recordReads(identity, classes.map((c) => c.home));
      return text({ classes: await showAll(classes, s) });
    },
  );
  server.tool(
    "read_dependencies",
    "What an instance depends on and what depends on it, both ends ones you can see.",
    { instance: z.string().min(1).max(40) },
    async (args) => {
      need("read");
      return text(await readDependencies(args, await readAs(args), identity));
    },
  );

  // December (coordinator's call, not a ruling): only the discovery agent (phase "tree") may give a class a home, and
  // only where the people's outline says who sees that branch; every other caller's home is worked out as before
  const homeWords = orchestrator && identity.role.phase === "tree" && positionMap ? homeChoices(positionMap) : null;
  const homeArg = z.string().min(1).max(120).optional();
  if (orchestrator) {
    server.tool(
      "create_class",
      homeWords
        ? `Create a class: under one or more parents (class names), with the evidence it rests on (tables as system:table, row keys as
system:table:row, note ids, or a note). Its home says who sees the class, its subclasses and its members. Give home only where the
people's outline says who may see this kind of thing (for example "supervisors and above", "management only"): name the position
it says, one of: ${homeWords}. A class is never seen by more people than its parent. Where the outline says nothing, leave home out:
the class is then seen where its parents and its evidence are. For a class with a table, say whether its rows become instance nodes
(lasting individuals do; transactional rows stay in the source). Only a class under commitment has stages. A name is taken once in
the organization; a class a person retired or renamed can't be made again.`
        : `Create a class: under one or more parents (class names), with the evidence it rests on (tables as system:table, row keys as
system:table:row, note ids, or a note). You don't choose its home: it is worked out from the evidence and its parents. For a class
with a table, say whether its rows become instance nodes (lasting individuals do; transactional rows stay in the source). Only a
class under commitment has stages. A name is taken once in the organization; a class a person retired or renamed can't be made again.`,
      {
        name: z.string().min(1).max(80),
        parents: z.array(z.string().min(1).max(80)).min(1).max(8),
        description: z.string().max(1000).optional(),
        evidence: evidenceArg.min(1),
        record_table: z.string().max(200).optional(),
        rows_are_nodes: z.boolean().optional(),
        stages: z.array(z.string().min(1).max(60)).max(30).optional(),
        ...(homeWords ? { home: homeArg } : {}),
      },
      async ({ home, ...args }) => text({ class: await show(await createClass(homeWords ? { ...args, home } : args, await writer()), ALL) }),
    );
    server.tool(
      "update_class",
      `Change a class you made: add parents or evidence, or set its description, record table, stages or whether its rows become nodes${homeWords ? ", or its home where the people's outline says who may see it (as create_class)" : ""}.
What a person corrected stays as they set it, and a retired class can't be changed.`,
      {
        name: z.string().min(1).max(80),
        add_parents: z.array(z.string().min(1).max(80)).max(8).optional(),
        add_evidence: evidenceArg.optional(),
        description: z.string().max(1000).optional(),
        record_table: z.string().max(200).nullable().optional(),
        rows_are_nodes: z.boolean().optional(),
        stages: z.array(z.string().min(1).max(60)).max(30).optional(),
        ...(homeWords ? { home: homeArg } : {}),
      },
      async ({ name, home, ...patch }) => {
        const r = await updateClass(name, homeWords ? { ...patch, home } : patch, await writer());
        return text({ class: await show(r.class, ALL), homes_moved: r.moved.length });
      },
    );
  }

  if (orchestrator || part) {
    server.tool(
      "relate_instance",
      `Relate an instance to a class that exists, making the instance when it doesn't: by its record key (system:table:row), its record
id, or its name. A row of a class whose rows stay in the source gets a node only when the graph must say something the source can't:
give that reason. An instance a person took out of a class isn't put back. A new instance never lands lower than what you have read;
the relation is seen where the record that states it is (source: its id), else where you write from.`,
      {
        class: z.string().min(1).max(80),
        key: z.string().max(300).optional(),
        instance: z.string().max(40).optional(),
        name: z.string().max(200).optional(),
        reason: z.string().max(600).optional(),
        notes: z.array(z.string().max(120)).max(20).optional(),
        source: z.string().max(40).optional(),
      },
      async (args) => {
        if (explorer) {
          const c = await ownClass(args.class);
          // December (coordinator's call): explored instances sit at their class's home, unchecked and not floored by
          // what the explorer read (its list of the tree names every class's home)
          return text(await relateInstance({ ...args, class: c.key }, await readAs(args), await writer(), { home: c.home, exact: true }));
        }
        return text(await relateInstance(args, await readAs(args), await writer()));
      },
    );
    server.tool(
      "add_dependency",
      `State that one instance depends on another (from depends on to): each by record id, record key or name, both ones you can see. A
row of a source table gets its node for this. Say where it was stated (source: a record or section id) and, when known, from and until
when it holds. Refused when you have read what someone who sees both ends can't.`,
      {
        from: endArg,
        to: endArg,
        stated_as: z.enum(["person", "record", "agent"]).optional(),
        source: z.string().max(200).optional(),
        note: z.string().max(600).optional(),
        valid_from: z.string().max(40).optional(),
        valid_until: z.string().max(40).optional(),
      },
      async (args) => text(await addDependency(args, await readAs(args), await writer())),
    );
    server.tool(
      "read_history",
      "In a discovery run: the old development notes, read-only, those your part's home may see, matching every word of query.",
      { query: z.string().max(200).optional(), offset: z.number().int().min(0).optional(), limit: z.number().int().min(1).max(50).optional() },
      async (args) => {
        await inRun();
        const s = await readAs(args);
        const r = readHistory(args, { positions: positionMap, homes: s.homes });
        recordReads(identity, r.notes.map((n) => n.home));
        return text(r);
      },
    );
    server.tool(
      "new_tables",
      "In a discovery run: which of these tables of a connection no run has examined yet.",
      { system: z.string().min(1).max(40), tables: z.array(z.string().min(1).max(120)).min(1).max(500) },
      async (args) => {
        await inRun();
        const fresh = newTables({ system: args.system, tables: args.tables.map((name) => ({ name })) }, await examinedTables());
        return text({ new: fresh.map((t) => t.name), examined_before: args.tables.length - fresh.length });
      },
    );
    server.tool(
      "record_examined",
      "In a discovery run: record the tables of a connection you examined, whether or not they became classes, so a later run looks only at new ones.",
      { system: z.string().min(1).max(40), tables: z.array(z.string().min(1).max(120)).min(1).max(500) },
      async (args) => text(await recordExamined(await inRun(), args.system, args.tables)),
    );
  }

  if (explorer) {
    server.tool(
      "explore_note",
      `Write one short note on an instance of your class (by its record id, record key or name): a few plain sentences of what its
row says that would help someone recognise it or tell it from another. Say only what the row says; never personal details.`,
      { instance: z.string().min(1).max(300), text: z.string().min(3).max(2000) },
      async (args) => text(await exploreNote(args, identity)),
    );
  }

  // December: the class analysis agent (analysis.js): reads the tree and its signal, changes the class tree only,
  // every change with its reason; it makes no instance or note and removes no note
  const analyst = orchestrator && identity.role.phase === "analysis";
  if (analyst) {
    const actor = async () => ({ user: identity.user, agent: identity.agent ?? null, run: await runOf(identity), identity });
    const reason = z.string().min(10).max(4000);
    server.tool(
      "class_signals",
      "The class tree as it stands now, with its signal: each class's instances (their keys, the notes about them, the relationships they take part in) and the notes linked to the class itself.",
      {},
      async () => ({ content: [{ type: "text", text: await signalsText() }] }),
    );
    server.tool(
      "add_subclass",
      `Add a class under one or more existing classes, with one line saying what its members are, and move the instances named (ids
like #12:3, record keys or names) into it from the class above it they sit on. It is seen where its parents are. Evidence is optional
(tables as system:table, row keys, note ids); your reason is recorded with it.`,
      { name: z.string().min(1).max(80), parents: z.array(z.string().min(1).max(80)).min(1).max(8), members_are: z.string().min(3).max(1000), instances: z.array(z.string().min(1).max(300)).max(100).optional(), evidence: evidenceArg.optional(), reason },
      async (args) => text(await addSubclass(args, await actor())),
    );
    server.tool(
      "move_class",
      "Give a class other parents (the list replaces its parents); its subclasses and instances go with it, and it is seen where its new parents are.",
      { class: z.string().min(1).max(80), parents: z.array(z.string().min(1).max(80)).min(1).max(8), reason },
      async (args) => text(await moveClass(args, await actor())),
    );
    server.tool(
      "rename_class",
      "Give a class a new name: the name of the kind of thing its members are.",
      { class: z.string().min(1).max(80), to: z.string().min(1).max(80), reason },
      async (args) => text(await renameClass(args, await actor())),
    );
    server.tool(
      "merge_classes",
      "Fold one class into another existing class: its instances, the links notes have to it and its subclasses go to the other, and it is retired. Needs the most evidence of all.",
      { class: z.string().min(1).max(80), into: z.string().min(1).max(80), reason },
      async (args) => text(await mergeClasses(args, await actor())),
    );
    server.tool(
      "move_instance",
      "Move one instance (id like #12:3, record key or name) from one class to another existing class. Leave out from when it is in one class only.",
      { instance: z.string().min(1).max(300), from: z.string().min(1).max(80).optional(), to: z.string().min(1).max(80), reason },
      async (args) => text(await moveInstance(args, await actor())),
    );
  }

  if (orchestrator) {
    server.tool(
      "start_discovery_worker",
      `In a discovery run: give a part of it to a worker (some tables of one connection, or a stretch of the history seen from one
home). It reads as the people of that home see (the connection's home, or the home you give for notes), relates instances to classes
that exist, and asks you for any class it needs.`,
      { part: z.string().min(10).max(3000), connection: z.string().max(40).optional(), notes: z.string().max(300).optional(), home: z.string().max(80).optional(), minutes: z.number().int().min(5).max(180).optional() },
      async (args) => {
        const run = await inRun();
        if (!args.connection === !args.home) throw new Error("a part is one connection, or notes read as one home: give connection or home");
        if (args.home && args.home !== EVERYONE && !positionMap.positions[args.home]) throw new Error(`unknown home: ${args.home}`);
        // one worker per evidence home (R11.6): a connection's part reads as the connection's home (none: the root's)
        const home = args.connection ? connectionHome(args.connection) ?? positionMap.root : args.home;
        const title = `Discovery ${run}: ${args.connection ? `${args.connection}, ` : `notes at ${home}, `}${args.part.slice(0, 60)}`;
        const r = await createPartTask({ title, brief: discoveryPartBrief({ run, ...args }), minutes: args.minutes ?? 60, by: identity.user, run, home });
        return text({ task: r.task, job: r.job, run, reads_as: homeName(positionMap, home) });
      },
    );
  }
}

/** ---- HTTP ---- */
const httpError = (res, e) => res.status(Number(e?.status) || 500).json({ error: String(e?.message ?? e).slice(0, 300), ...(e?.field ? { field: e.field } : {}) });
const reader = (req, res) => {
  const identity = resolveIdentity(req.headers.authorization);
  if (!identity) return void res.status(401).json({ error: "unauthenticated" });
  return identity;
};
/** a person at the organization's root: the gate policy edits use (canEditPolicy: never an agent) */
const admin = (req, res) => {
  const identity = reader(req, res);
  if (!identity) return null;
  if (!canEditPolicy(identity, scopeOf(identity))) return void res.status(403).json({ error: "only a person at the organization's root corrects classes or starts discovery" });
  return identity;
};

export function registerClassRoutes(app) {
  /** what the runner is at now */
  const hereNow = () => {
    const { discovering, exploring, analyzing } = liveRunner().state();
    return { discovering, exploring, analyzing };
  };
  /** the tree a caller sees */
  app.get("/api/classes", (req, res) => {
    const identity = reader(req, res);
    if (!identity) return;
    const retired = req.query.retired === "1";
    const scope = scopeOf(identity);
    void visibleClasses(scope, { retired })
      .then((classes) => showAll(classes, scope))
      .then((classes) => res.json({ classes, canCorrect: canEditPolicy(identity, scope) }), (e) => httpError(res, e));
  });
  /** one page for a person to judge the tree by (R5) */
  app.get("/api/classes/report", (req, res) => {
    if (!admin(req, res)) return;
    void (async () => {
      const all = await allClasses();
      return treeReport(treeIndex(all), { counts: await instanceCounts(), homeName: (h) => homeName(positionMap, h) });
    })().then((report) => res.type("text/plain").send(report), (e) => httpError(res, e));
  });
  /** a person's correction (R11): { kind, value?, instance?, reason? } */
  app.post("/api/classes/:name/corrections", (req, res) => {
    const identity = admin(req, res);
    if (!identity) return;
    void correctClass(String(req.params.name ?? ""), req.body ?? {}, identity.user)
      .then(async (r) => ({ class: await show(r.class, ALL), correction: r.correction, homes_moved: r.moved, ...(r.moved.change ? { following: r.moved.change } : {}) }))
      .then((r) => res.json(r), (e) => httpError(res, e));
  });
  /**
   * Start a discovery run: its id, and the brief the orchestrator starts from. `connections`: [{ name, digest }]
   * (the server's connection digests). Running the orchestrator on it is the orchestrator's (filing stream).
   */
  app.post("/api/classes/discovery", (req, res) => {
    const identity = admin(req, res);
    if (!identity) return;
    const b = req.body ?? {};
    // December: the people's outline (may be empty); one discovery agent builds the tree (runner.js), then exploration.
    // With no agent host the run is only recorded, and its brief answered for the caller to run (the evals)
    if (typeof b.outline === "string") {
      if (liveRunner().on()) return void liveRunner().startDiscovery(identity.user, b.outline).then((r) => res.status(r.status).json(r.body), (e) => httpError(res, e));
      void startTreeRun(identity.user, b.outline).then((r) => res.json(r), (e) => httpError(res, e));
      return;
    }
    const connections = (Array.isArray(b.connections) ? b.connections : []).slice(0, 20).filter((c) => typeof c?.name === "string").map((c) => {
      const home = connectionHome(c.name);
      return { name: c.name, digest: typeof c.digest === "string" ? c.digest : null, home_name: home ? homeName(positionMap, home) : null };
    });
    void (async () => {
      const run = await startRun(identity.user, b.focus ?? "");
      const examined = (await examinedTables()).size;
      return { run, brief: discoveryBrief({ run, connections, history: loadHistory().length, examined, focus: b.focus ?? "" }) };
    })().then((r) => res.json(r), (e) => httpError(res, e));
  });
  /** December: the latest run (or ?run=) with its status, class count and each class's exploration */
  app.get("/api/classes/discovery", (req, res) => {
    if (!admin(req, res)) return;
    const run = typeof req.query.run === "string" && req.query.run ? req.query.run : null;
    void runState(run).then((r) => res.json({ ...r, here: hereNow() }), (e) => httpError(res, e));
  });
  /** December: who runs a run itself (an eval) reports the discovery agent's status { status: running | done | failed, summary? } */
  app.post("/api/classes/discovery/:run/status", (req, res) => {
    if (!admin(req, res)) return;
    void setRunStatus(String(req.params.run), req.body ?? {}).then((r) => res.json(r), (e) => httpError(res, e));
  });
  /** December: explore a run's classes, those not done or the ones named. With no agent host: the jobs with their briefs */
  app.post("/api/classes/discovery/:run/explore", (req, res) => {
    if (!admin(req, res)) return;
    const only = Array.isArray(req.body?.classes) ? req.body.classes.filter((x) => typeof x === "string").slice(0, 200) : null;
    if (liveRunner().on()) return void liveRunner().startExploration(String(req.params.run), only).then((r) => res.status(r.status).json(r.body), (e) => httpError(res, e));
    void exploreJobs(String(req.params.run), { only }).then((r) => res.json(r), (e) => httpError(res, e));
  });
  /** December: who runs a run itself reports one class's exploration { status, summary? } */
  app.post("/api/classes/discovery/:run/explore/:cls", (req, res) => {
    if (!admin(req, res)) return;
    void setExploreStatus(String(req.params.run), String(req.params.cls), req.body ?? {}).then((r) => res.json(r), (e) => httpError(res, e));
  });
  /**
   * December: start a class analysis run { run, empty, filed, brief? }. With no filed note the run is done at once and
   * says why (empty: true, no brief); otherwise one analysis agent runs on the brief (runner.js; no agent host: the
   * brief is answered for the caller to run).
   */
  app.post("/api/classes/analysis", (req, res) => {
    const identity = admin(req, res);
    if (!identity) return;
    if (liveRunner().on()) return void liveRunner().startAnalysis(identity.user).then((r) => res.status(r.status).json(r.body), (e) => httpError(res, e));
    void startAnalysisRun(identity.user).then((r) => res.json(r), (e) => httpError(res, e));
  });
  /** December: the latest analysis run (or ?run=), its changes (what, from, to, why) and the earlier runs */
  app.get("/api/classes/analysis", (req, res) => {
    if (!admin(req, res)) return;
    const run = typeof req.query.run === "string" && req.query.run ? req.query.run : null;
    void (async () => ({ ...(await analysisState(run)), here: hereNow(), ...(liveRunner().on() ? { blocked: await liveRunner().analysisBlocker() } : {}) }))().then((r) => res.json(r), (e) => httpError(res, e));
  });
  /** December: who runs a run itself reports the analysis agent's status { status, summary? } */
  app.post("/api/classes/analysis/:run/status", (req, res) => {
    if (!admin(req, res)) return;
    void setAnalysisStatus(String(req.params.run), req.body ?? {}).then((r) => res.json(r), (e) => httpError(res, e));
  });
  /** December: the class tree as an indented list, with instance counts (for the admin's panel) */
  app.get("/api/classes/tree", (req, res) => {
    if (!admin(req, res)) return;
    // December: the homes a class may be given (for the admin's control) and the latest home moves with what followed
    void (async () => {
      const { classHomeChanges } = await import("./tightening.js");
      const ids = positionMap ? [EVERYONE, ...Object.keys(positionMap.positions)] : [];
      return { classes: await treeList(), homes: ids.map((id) => ({ id, name: homeName(positionMap, id) })), home_changes: await classHomeChanges(5) };
    })().then((r) => res.json(r), (e) => httpError(res, e));
  });
}
