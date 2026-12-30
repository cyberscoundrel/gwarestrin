/**
 * graph-rag MCP sidecar — facet-indexed vector retrieval over ArcadeDB.
 *
 * Each node facet (identity, location, state, temporal, relations, + any
 * custom name) gets an LSM_VECTOR index over `n.embed_<facet>`; facet texts
 * are written with the entry. search_graph embeds
 * the query and fans out over facet indexes, merging nearest-per-node.
 * A periodic sweep backfills the deterministic identity facet for nodes that
 * were written via raw queries (model-authored facets are never synthesized).
 *
 * Storage: ArcadeDB (HTTP JSON API, basic auth). Also exposes query_graph /
 * execute_graph / schema_graph pass-throughs so agents keep raw read/write
 * access without needing credentials (ArcadeDB's own MCP requires auth,
 * which pi-mcp-adapter cannot send).
 */
import { watchFile } from "node:fs";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { DOC_STORE, GRADER_MODEL, log, loops, PAGES_DIR, PAGES_PORT, PAGES_PROXY_SECRET, PAGES_PROXY_SECRET_FILE, PLACEMENTS_IMPORT, PORT, POSITION_MAP_PATH, PRUNE_SINK, SWEEP_INTERVAL_MS, TOKEN_MAP_PATH } from "./context.js";
import { adbCommand, ensureIndex, ENTITY_LABEL, FACETS, knownIndexes } from "./db.js";
import { actAs, loadPositionMap, loadTokenMap, personNamed, positionMap, requireCap, SCOPED, scopeOf } from "./scope.js";
import { aboutThing, queryGraph, schemaGraph, searchGraph } from "./search.js";
import { ensureReadMarkSchema, entryAudience, recordReads, regradeTick } from "./floor.js";
import { approvePending, backfillIdentity, decideWrite, ensurePendingSchema, executeGraph, listPending, queueWrite, rejectPending, setHome } from "./write.js";
import { ensureGrantSchema, findShareable, grantAccess, listGrants, refreshGrants, revokeGrant } from "./sharing.js";
import { docStore, ensureDocumentSchema, readDocument, sweepOrphanDocuments } from "./ingest.js";
import { ensureWorkerSchema, expireLeases, wakeIdleWaiting, worker, workerModel, workerTick } from "./worker-pool.js";
import { registerSourceTools, registerWorkerTools } from "./worker-tools.js";
import { registerNoteTools } from "./note-tools.js";
import { guidanceFor } from "./chat-guidance.js";
import { createPages, proxySecret } from "./pages.js";
import { ensurePlacementSchema, importPlacements, loadPlacements } from "./placements.js";
import { jobContext, liveEnv } from "./filing.js";
import { watchWorkerReads } from "./write-guard.js";
import { statements as modelStatements } from "./model/schema.js";
import { ensurePruneSchema, pruneExpired, pruneSink } from "./pruning.js";
import { ensurePolicySchema, loadPolicy, policy } from "./org-policy.js";
import { settleTightening } from "./tightening.js";
import { app } from "./routes.js";
import { registerClassTools } from "./routes-classes.js";
import { registerOracleTools, seedOraclesFromSources } from "./oracle-tools.js";
import { gateDiscoveryTools } from "./discovery.js";
import { discoveryRunOf } from "./classes.js";
import { startRunner } from "./runner-live.js";
import { openNode, passConnect, passFinish, passSections, readNote, searchNotes } from "./connections.js";

/** the connecting pass's calls: it sees as the root (the orchestrator's sight) and writes only its own connections */
function registerPassTools(server, { identity, need }) {
  const ROOT = { homes: null, root: true };
  const out = (v) => ({ content: [{ type: "text", text: JSON.stringify(v) }] });
  server.tool(
    "pass_sections",
    "The notes filed or changed since the last finished pass started, with their current text. Opens your pass if none is open. Page with offset.",
    { limit: z.number().int().min(1).max(200).optional(), offset: z.number().int().min(0).optional() },
    async (args) => (need("read"), out(await passSections(args, identity))),
  );
  server.tool(
    "pass_connect",
    "Add one connection that is missing: between two notes, a note and an instance, a note and a class, two instances, or an instance and a class. how reads \"a ... b\"; notes are the ids of the notes it rests on.",
    { a: z.string().min(1).max(200), b: z.string().min(1).max(200), how: z.string().min(1).max(80), notes: z.array(z.string().min(2).max(40)).min(1).max(20) },
    async (args) => (need("read"), out(await passConnect(args, identity))),
  );
  server.tool("pass_finish", "Finish your pass: the next pass lists the notes filed after this one started.", {}, async () => (need("read"), out(await passFinish(identity))));
  server.tool("search_notes", "Notes whose title or text holds the words. Up to 10, best first, with id and first line.", { text: z.string().min(1).max(300) }, async (args) => (need("read"), out(await searchNotes({ text: args.text }, ROOT))));
  server.tool("read_note", "One note's current text, with its connections.", { note: z.string().min(2).max(40) }, async (args) => (need("read"), out(await readNote(args, ROOT))));
}

/** ---- MCP server (fresh instance per request: stateless) ---- */
const facetDoc = Object.entries(FACETS)
  .map(([f, d]) => `- ${f}: ${d}`)
  .join("\n");

/** a reader that sees nothing: a worker whose audience can't be resolved (homeFilter reads an empty set as no rows) */
const NOTHING = Object.freeze({ homes: new Set(), root: false });

/** tools that change nothing, marked so (readOnlyHint): whoever runs an agent can hold it to those */
const READ_ONLY = new Set(["query_graph", "search_graph", "schema_graph", "about_thing", "open_node", "read_document", "find_shareable", "list_grants", "note_result", "list_classes", "read_dependencies", "read_history", "read_note", "list_notes", "search_notes", "resolve_name", "find_rows", "describe_source"]);
function markReads(server) {
  const register = server.tool.bind(server);
  server.tool = (name, ...rest) => {
    const tool = register(name, ...rest);
    if (READ_ONLY.has(name)) tool.annotations = { ...tool.annotations, readOnlyHint: true };
    return tool;
  };
  return server;
}

export function createServer(identity) {
  const caps = identity.caps;
  const scope = scopeOf(identity);
  // the graph worker's agents (see delegation.js): their own tools, not the sharing and review ones
  const role = identity.role?.kind;
  // a worker reads only what its entry's people see (R11: one worker per home, "each seeing only its
  // audience"), resolved once per request. There is no way past it: only the class tree's agents
  // (master) see everything. An audience that can't be resolved reads nothing, never the delegator's whole view.
  let audience;
  const readScope = async () => {
    if (role !== "worker") return scope;
    audience ??= entryAudience(identity.role);
    return (await audience) ?? (SCOPED ? NOTHING : scope);
  };
  const writable = caps.write !== "deny";
  const need = (cap) => {
    requireCap(caps, cap);
    // raw queries bypass the home filter: only for the root of the tree
    if (cap === "raw" && !scope.root) throw new Error("raw graph queries require the root position");
  };
  const homeNote = SCOPED
    ? `\nEach entity has a home position; you only see entities homed at your positions or below them.`
    : "";
  // a discovery run is held to read tools, the class tree and instances (discovery.js, R11)
  const guidance = guidanceFor(identity, { scoped: SCOPED });
  const server = gateDiscoveryTools(markReads(new McpServer({ name: "graph-rag", version: "0.3.0" }, guidance ? { instructions: guidance } : {})), identity, { isDiscoveryEntry: async (rid) => Boolean(await discoveryRunOf(rid)) });
  // what a filing worker is shown, remembered for the guard on what it writes (write-guard.js)
  if (SCOPED && role === "worker") watchWorkerReads(server, identity, async (id) => ({ env: await liveEnv(), ctx: await jobContext(id) }));
  // each identity is only shown the tools its capabilities allow (the
  // handlers check again: listing is not the boundary)

  // raw Cypher/SQL bypasses every read filter: only listed for raw identities, and never for a worker,
  // which sees only its audience (R11).
  if (caps.raw === true && scope.root && role !== "worker") server.tool(
    "query_graph",
    `Run a READ-ONLY query against the knowledge graph (openCypher or SQL). Use for exact identifiers, structure, and schema exploration. Returns JSON rows.`,
    {
      query: z.string().min(1),
      language: z.enum(["cypher", "sql"]).optional(),
    },
    async (args) => {
      need("read");
      need("raw");
      if (role === "worker") throw new Error("a worker reads only its audience: no raw queries");
      return { content: [{ type: "text", text: JSON.stringify(await queryGraph(args)) }] };
    },
  );

  server.tool(
    "search_graph",
    `Semantic (embedding) search over per-facet vector indexes of the knowledge graph. Facets:
${facetDoc}
With the results comes their
neighbourhood: everything within two connections of the first five, each connection with its words and each note
with its current text; it says plainly when it was cut at max_nodes. Use for conceptual or
paraphrased questions; temporal_filter (property + after/before ISO datetimes) narrows by
a datetime property. Entries past their end date (valid_until) are left out; include_expired
shows them too, marked expired (for history: "who was on shift last Friday?"). Falls back to
lexical matching if embeddings are unavailable.${homeNote}${
      role === "worker"
        ? `
It searches what the people who see your entry see, and nothing more.`
        : ""
    }`,
    {
      query: z.string().min(1),
      include_expired: z.boolean().optional(),
      facets: z.array(z.string()).optional(),
      k: z.number().int().min(1).max(32).optional(),
      neighbourhood: z.boolean().optional().describe("default true: everything within two connections of the first five results"),
      max_nodes: z.number().int().min(1).max(300).optional().describe("the neighbourhood's bound, default 80"),
      temporal_filter: z
        .object({
          property: z.string(),
          after: z.string().optional(),
          before: z.string().optional(),
        })
        .optional(),
    },
    async (args) => {
      need("read");
      const read = [];
      const result = await searchGraph({ ...args, neighbourhood: args.neighbourhood !== false }, await readScope(), read, { ownEntry: identity.role?.entry ?? null });
      recordReads(identity, read);
      return { content: [{ type: "text", text: JSON.stringify(result) }] };
    },
  );

  server.tool(
    "schema_graph",
    "List the knowledge-graph types and indexes.",
    {},
    async () => {
      need("read");
      return { content: [{ type: "text", text: JSON.stringify(await schemaGraph()) }] };
    },
  );

  if (caps.raw === true && scope.root && role !== "worker") server.tool(
    "execute_graph",
    "Execute a WRITE command against the knowledge graph (openCypher or SQL): ONE statement per call (no ';'-separated statements). Depending on your identity capabilities this executes immediately or is queued for review.",
    {
      command: z.string().min(1),
      language: z.enum(["cypher", "sql"]).optional(),
    },
    async (args) => {
      need("write");
      need("raw");
      return { content: [{ type: "text", text: JSON.stringify(await executeGraph(args, identity)) }] };
    },
  );

  if (writable && !role) server.tool(
    "embed_backfill",
    "Embed the identity facet for graph nodes written without embeddings. Requires write capability; queued-mode identities store it for approval.",
    { limit: z.number().int().min(1).max(256).optional() },
    async (args) => {
      need("write");
      if (decideWrite(identity, { kind: "backfill" }).action !== "direct") {
        const pending = await queueWrite({ kind: "backfill", payload: JSON.stringify({ limit: args?.limit ?? 64 }), user: identity.user });
        return { content: [{ type: "text", text: JSON.stringify(pending) }] };
      }
      return { content: [{ type: "text", text: JSON.stringify(await backfillIdentity(args?.limit ?? 64)) }] };
    },
  );

  if (SCOPED && writable && role !== "worker") server.tool(
    "set_home",
    `Move entities to another home position. Moving one up (to a position above its home) restricts
who sees it and applies directly; moving it anywhere else widens who sees it and is queued for a
person to approve. Identify each entity by name (and its current home if the name exists at several
homes you can see).`,
    {
      entities: z.array(z.object({ name: z.string().min(1), home: z.string().optional() })).min(1).max(32),
      to: z.string().min(1),
    },
    async (args) => {
      need("write");
      const r = await setHome(args, identity, await readScope());
      return { content: [{ type: "text", text: JSON.stringify(r) }] };
    },
  );

  if (SCOPED) server.tool(
    "about_thing",
    `Everything you can see about one instance (a person, a customer, a machine, a building), by name
(aliases work: "Toro Co." finds Toro): the sections about it. Use it for "what do we know about X"
questions, and to find related entries after a search.${role === "worker" ? " Like search_graph, it shows what your entry's people see, and nothing more." : ""}`,
    { name: z.string().min(2) },
    async (args) => {
      need("read");
      return { content: [{ type: "text", text: JSON.stringify(await aboutThing(args, identity, await readScope())) }] };
    },
  );


  // ---- December: open one node with its connections (everyone who reads; connections.js) ----
  if (SCOPED) server.tool(
    "open_node",
    `Open one node: an instance or note id (#12:3) or a class name. Returns it with all its current connections, each
with its id and words; a note with its current text, an instance with its classes and the source rows it stands for,
a class with its parents and description.${role === "worker" ? " It shows what your entry's people see, and nothing more." : ""}`,
    { node: z.string().min(1).max(200) },
    async (args) => {
      need("read");
      const read = [];
      const r = await openNode(args, await readScope(), { readHomes: read });
      recordReads(identity, read);
      return { content: [{ type: "text", text: JSON.stringify(r) }] };
    },
  );

  // ---- December: the connecting pass (role connector; the app runs the agent, graph-rag only answers) ----
  if (SCOPED && role === "connector") registerPassTools(server, { identity, need });

  // ---- a graph worker thread's own tools (one queue entry: its entry) ----
  if (SCOPED && role === "worker") registerWorkerTools(server, { identity, scope, need });

  // ---- a person's chat agent puts a note on the graph, and hears what came of it (note-tools.js) ----
  if (SCOPED && writable && !role) registerNoteTools(server, { identity, scope, need });

  // ---- the class tree, instances and dependency, by role (routes-classes.js) ----
  if (SCOPED) registerClassTools(server, { identity, scope, need, readScope });

  // ---- the source tables, for the agents that build and fill the class tree ----
  if (SCOPED && role === "master") registerSourceTools(server, { identity });

  // ---- the oracle tools: declare, flag, resolve, miss (oracle-tools.js) ----
  if (SCOPED) registerOracleTools(server, { identity, scope, need });

  // ---- the master's tools: start workers, settle stops, hand the rest to the operator ----
  if (SCOPED && role === "master") registerMasterTools(server, { identity });

  // ---- a handler's tools: one stopped worker, settled with the operator ----
  if (SCOPED && role === "handler") registerHandlerTools(server, { identity });

  // ---- the liaison's tools: workers' questions and proposals, for the admin ----
  if (SCOPED && role === "liaison") registerLiaisonTools(server, { identity });

  if (SCOPED) server.tool(
    "read_document",
    `Read a document from the knowledge graph. Search results with kind "section" are parts of a
document (document, document_id, section): pass document_id (or the document's title) and the
section to read it in full, with up to count sections from there (default 3, at most 6). Without
a section you get its contents (the sections you can see) and the first sections.${role === "worker" ? " Like search_graph, it shows what your entry's people see, and nothing more." : ""}`,
    {
      document: z.string().min(1),
      section: z.number().int().min(1).optional(),
      count: z.number().int().min(1).max(6).optional(),
    },
    async (args) => {
      need("read");
      return { content: [{ type: "text", text: JSON.stringify(await readDocument(args, identity, await readScope())) }] };
    },
  );

  if (SCOPED && !role) server.tool(
    "find_shareable",
    `Find knowledge-graph entries you own (and so may share) by describing them; also lists the
positions and the people things can be shared with.

When the person asks you to let a position or a person know about something ("let Sales know what
this email said", "share the line 2 plan with the floor", "show bob the Toro schedule"):
1. Work out what "this" is from the conversation. If it isn't in the knowledge graph yet (e.g. text
   pasted into the chat), offer to keep it as a note first (file_note), and share that note.
2. Otherwise call find_shareable with a short description and pick the matching entries; mention
   related entries only if the person seems to want them too.
3. Match who they named: a team or role to one of the returned positions ("to"), one named person
   to one of the returned people ("person"). Only that person (and their agents) will see it.
4. Propose with grant_access: the entries, that position or person and a one-sentence reason in
   the person's words; leave "until" out unless they said how long (the organization's default
   applies).
5. Tell them the share is waiting for their confirmation under Shared access. Nothing is shared until
   they confirm.`,
    { query: z.string().min(1), k: z.number().int().min(1).max(32).optional() },
    async (args) => {
      need("read");
      return { content: [{ type: "text", text: JSON.stringify(await findShareable(args, identity, scope)) }] };
    },
  );

  if (SCOPED && writable && !role) server.tool(
    "grant_access",
    `Show data you own to another position, or to one person, for a while: either named entities or
a whole subtree (a position and everything below it). Name the recipient with "to" (a position:
its holders and those above it see the data) or "person" (one person and their agents only). Give a
reason; "until" ("14d" or an ISO date) is optional,
the organization's default length applies without it, and its maximum always does. People share what they own at once; agents propose and
the person confirms (under Shared access). Data you only see through a grant can't be granted
onward. To find what to share, use find_shareable.`,
    {
      entities: z.array(z.object({ name: z.string().min(1), home: z.string().optional() })).min(1).max(32).optional(),
      subtree: z.string().min(1).optional(),
      to: z.string().min(1).optional(),
      person: z.string().min(1).optional(),
      reason: z.string().min(3).max(500),
      until: z.string().optional(),
    },
    async (args) => {
      need("write");
      return { content: [{ type: "text", text: JSON.stringify(await grantAccess(args, identity, scope)) }] };
    },
  );

  if (SCOPED && !role) server.tool(
    "list_grants",
    "List active grants on data you own (outgoing) and grants that show you data (incoming).",
    {},
    async () => {
      need("read");
      return { content: [{ type: "text", text: JSON.stringify(listGrants(scope)) }] };
    },
  );

  if (SCOPED && writable && !role) server.tool(
    "revoke_grant",
    "Revoke a grant (takes effect at once). The person who granted it or any owner of the data may revoke.",
    { id: z.string().min(1) },
    async (args) => {
      need("write");
      return { content: [{ type: "text", text: JSON.stringify(await revokeGrant(args, identity, scope)) }] };
    },
  );

  if (caps.approve === true && !role) server.tool(
    "list_pending_writes",
    "List queued graph writes awaiting approval (requires approve capability).",
    {},
    async () => {
      need("approve");
      return { content: [{ type: "text", text: JSON.stringify({ pending: await listPending(identity) }) }] };
    },
  );

  if (caps.approve === true && !role) server.tool(
    "approve_write",
    "Approve and execute a queued graph write.",
    { id: z.string().min(1) },
    async (args) => {
      need("approve");
      return { content: [{ type: "text", text: JSON.stringify(await approvePending(args.id, identity)) }] };
    },
  );

  if (caps.approve === true && !role) server.tool(
    "reject_write",
    "Reject a queued graph write without executing it.",
    { id: z.string().min(1) },
    async (args) => {
      need("approve");
      return { content: [{ type: "text", text: JSON.stringify(await rejectPending(args.id, identity)) }] };
    },
  );

  return server;
}

/** boot: ensure advertised indexes + periodic identity sweep */
async function boot() {
  loadTokenMap();
  loadPositionMap();
  if (SCOPED) {
    watchFile(POSITION_MAP_PATH, { interval: 5000 }, () => {
      console.log("[graph-rag] position map changed; reloading");
      loadPositionMap();
    });
  }
  if (TOKEN_MAP_PATH) {
    watchFile(TOKEN_MAP_PATH, { interval: 5000 }, () => {
      console.log("[graph-rag] token map changed; reloading");
      loadTokenMap();
    });
  }
  for (const facet of Object.keys(FACETS)) await ensureIndex(facet);
  // declared, or SQL WHERE can't see it (see upsertEntities)
  await adbCommand(`CREATE PROPERTY ${ENTITY_LABEL}._home IF NOT EXISTS STRING`).catch(() => {});
  await adbCommand(`CREATE INDEX IF NOT EXISTS ON ${ENTITY_LABEL} (_home) NOTUNIQUE`).catch(() => {});
  for (const prop of ["_origin", "_grade", "_valid_until", "_valid_by", "_ungraded", "_placed_by", "_placed_at", "_written_by", "_kind"]) await adbCommand(`CREATE PROPERTY ${ENTITY_LABEL}.${prop} IF NOT EXISTS STRING`).catch(() => {});
  await adbCommand(`CREATE INDEX IF NOT EXISTS ON ${ENTITY_LABEL} (name, _origin) NOTUNIQUE`).catch(() => {});
  // the organization model's types (model/schema.js): classes on Entity, SUBCLASS_OF, INSTANCE_OF, DEPENDS_ON,
  // ABOUT, the filing log and workers' requests, and the on-record marker; idempotent DDL, run at every start
  for (const sql of modelStatements()) await adbCommand(sql).catch((e) => log.warn(`model schema: ${sql}: ${String(e).slice(0, 120)}`));
  if (SCOPED && positionMap) {
    // entities from before origins: their origin is where they are (legacy, unhomed ones: the root)
    await adbCommand(`UPDATE ${ENTITY_LABEL} SET _origin = _home WHERE _origin IS NULL AND _home IS NOT NULL`).catch((e) => log.warn(`origin migration: ${e}`));
    await adbCommand(`UPDATE ${ENTITY_LABEL} SET _origin = :root WHERE _origin IS NULL`, "sql", { root: positionMap.root }).catch((e) => log.warn(`origin migration: ${e}`));
  }
  await ensurePolicySchema();
  await loadPolicy();
  setInterval(() => void loadPolicy(), 60_000);
  await ensurePruneSchema();
  if (!pruneSink) log.warn(`PRUNE_SINK=${PRUNE_SINK} isn't a known sink: pruning is off (nothing is deleted)`);
  // every 10 minutes, a batch at a time; the first a minute after boot
  const prune = () => void loops.run("pruning", () => pruneExpired().then(() => sweepOrphanDocuments()));
  setTimeout(prune, 60_000);
  setInterval(prune, 600_000);
  if (SCOPED) log.info(`semantic grading: ${GRADER_MODEL && policy.gradingEnabled ? `on (${GRADER_MODEL}, confidence ${policy.gradingConfidence})` : "off"}`);
  if (SCOPED) await ensureReadMarkSchema();
  if (SCOPED) {
    await ensurePlacementSchema();
    await loadPlacements();
    if (PLACEMENTS_IMPORT) await importPlacements(PLACEMENTS_IMPORT);
    setInterval(() => void loadPlacements(), 60_000);
    await ensureGrantSchema();
    await refreshGrants();
    await ensureDocumentSchema();
    await ensureWorkerSchema();
    setInterval(() => void loops.run("worker jobs", workerTick), 5_000);
    setInterval(() => void loops.run("worker leases", () => expireLeases().then(wakeIdleWaiting)), 60_000);
    // entries written while the grader was out: graded once it's back
    setInterval(() => void loops.run("regrading", regradeTick), 60_000);
    // a rule change still being worked through: at boot it is what a restart left
    void loops.run("re-homing", settleTightening);
    setInterval(() => void loops.run("re-homing", settleTightening), 10_000);
    await ensureMasterSchema();
    const seeded = await seedOraclesFromSources();
    if (seeded) log.info(`oracles: ${seeded} data source${seeded === 1 ? "" : "s"} declared by the environment`);
    setInterval(() => void loops.run("batches", batchTick), 30_000);
    const { url } = startRunner(loops);
    log.info(url ? `agents run on ${url}` : "AGENT_HOST_URL is not set: graph-rag starts no agents, its queue waits");
    log.info(`graph worker: ${worker.enabled && workerModel() ? `on (${workerModel()}${worker.profile ? `, from profile ${worker.profile}` : ""})` : "off"}`);
    if (!docStore) log.warn(`DOC_STORE=${DOC_STORE} isn't a known store: documents can't be ingested`);
    setInterval(() => void refreshGrants(), 60_000);
  }
  await ensurePendingSchema();
  console.log(`[graph-rag] indexes ready: ${[...knownIndexes].join(", ")}`);
  const sweep = () =>
    loops.run("sweep", async () => {
      const r = await backfillIdentity(64);
      if (r.backfilled > 0) console.log(`[graph-rag] sweep backfilled ${r.backfilled} identity embeddings`);
    });
  setInterval(sweep, Number(SWEEP_INTERVAL_MS));
  app.listen(Number(PORT), () => console.log(`[graph-rag] listening on :${PORT}`));
  if (PAGES_PORT) {
    const secret = () => proxySecret(PAGES_PROXY_SECRET_FILE, PAGES_PROXY_SECRET);
    createPages({ api: app, actAs, personNamed, secret, dir: PAGES_DIR }).listen(Number(PAGES_PORT), () => log.info(`the graph pages are on :${PAGES_PORT}/graph/${secret() ? "" : ", closed: no proxy secret"}`));
  }
}

boot().catch((e) => {
  console.error("[graph-rag] boot failed:", e);
  process.exit(1);
});
