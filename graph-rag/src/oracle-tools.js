// The oracle tools: agents declare oracles and their class views, flag instances as likely in one,
// resolve them by a read that worked, and record hint-misses — the feedback economy in tool form
// (no scope policing anywhere: a miss is recorded and returned, never refused). Any worker or the
// master declares directly (the owner's ruling); a person's chat agent only reads the descriptions.
// The oracle stream owns this module.
import { z } from "zod";
import { adbCommand, adbQuery } from "./db.js";
import * as oracles from "./oracles.js";
import { loadSources } from "./sources.js";

const db = { adbQuery, adbCommand };
const reply = (v) => ({ content: [{ type: "text", text: JSON.stringify(v) }] });
const actorOf = (identity) => ({ user: identity.user });

const viewArg = z.object({ operation: z.string().min(1).max(120).describe("the operation (tool) name the source's adapter offers"), arguments: z.record(z.string(), z.any()).describe("its arguments as an object") });
const DECIDER = "a worker, the master, or a person at the console declares; a chat agent reads";

/** the config-declared sources become oracles at boot, provenance "environment" (R2's declarations, agent-readable) */
export async function seedOraclesFromSources(odb = db, load = loadSources) {
  await oracles.ensureOracleSchema(odb);
  const decls = await load(odb, {});
  let n = 0;
  for (const [system, d] of Object.entries(decls ?? {})) {
    const caps = ["enumerate", "lookup", "fetch"];
    if (d?.commit?.via !== "none") caps.push("mutate");
    try {
      const r = await oracles.declareOracle(odb, { oracle: system, description: d?.description || `Data source "${system}", declared by the environment (${d?.read?.via ?? "unknown adapter"}).`, capabilities: caps, conventions: [], provenance: { declared_by: "environment", via: d?.read?.via ?? null } }, { user: "environment" });
      if (r.declared) n++;
    } catch (e) {
      console.warn(`[graph-rag] oracle seed skipped for ${system}: ${String(e?.message ?? e).slice(0, 200)}`);
    }
  }
  return n;
}

/** register the oracle tools by role. ctx as server.js has it: { identity, scope, need }. A person at the
// console (no role, no agent) declares too; a person's chat agent (agent set) reads only — R5's shape. */
export function registerOracleTools(server, { identity, need }) {
  const role = identity.role?.kind;
  const worker = role === "worker";
  const decider = worker || role === "master" || (!role && !identity.agent);

  server.tool(
    "describe_oracles",
    `The data sources the graph knows (oracles): what each holds, its capabilities and conventions
(the prose about keys, names and quirks an agent needs to read it well), and its track record
(hints worked against hints missed). Name none for every one.`,
    { names: z.array(z.string().max(40)).max(20).optional() },
    async (args) => {
      need("read");
      const list = args.names?.length ? await oracles.describeOracles(db, args.names) : await oracles.allOracles(db);
      return reply({ oracles: list.map((o1) => ({ name: o1.name, description: o1.description, capabilities: o1.capabilities, conventions: o1.conventions, track: { hints_worked: o1.hints_worked ?? 0, hints_missed: o1.hints_missed ?? 0 } })) });
    },
  );

  if (!decider) return;
  server.tool(
    "declare_oracle",
    `Declare a data source the graph doesn't know yet, from what your environment offers you: its name
(lowercase, like mssql or files), what it holds, the capabilities it showed (enumerate, lookup,
search, fetch, mutate), and conventions — the prose about how it is read well (key discipline,
name forms, quirks you found by probing). Agents' declarations are direct; a later reader who is
misled by one amends it or records the miss, and its track record tells the next agent.`,
    { oracle: z.string().min(2).max(40).describe("lowercase name, its identity"), description: z.string().min(8).max(2000), capabilities: z.array(z.enum(["enumerate", "lookup", "search", "fetch", "mutate"])).min(1).max(5), conventions: z.array(z.string().min(3).max(400)).max(20).optional() },
    async (args) => {
      need("write");
      return reply(await oracles.declareOracle(db, args, actorOf(identity)));
    },
  );
  server.tool(
    "declare_source",
    `Declare where a class's members live: the class, the oracle, the collection (table, endpoint,
index) and the views over it — at least enumerate, the read that lists every member. A class's
prior declaration for the same oracle is replaced. ${DECIDER}.`,
    { class: z.string().min(1).max(120), oracle: z.string().min(2).max(40), collection: z.string().min(1).max(120), views: z.object({ enumerate: viewArg, lookup: viewArg.optional(), search: viewArg.optional(), reconcile: viewArg.optional() }) },
    async (args) => {
      need("write");
      return reply(await oracles.declareSource(db, args, actorOf(identity)));
    },
  );

  if (!worker) return;
  server.tool(
    "flag_oracle",
    `Say an instance is probably held in an oracle (records of its kind are kept there; no row known).
One flag per oracle; a resolve replaces it.`,
    { instance: z.string().min(3).max(40).describe("the instance's id (#12:3)"), oracle: z.string().min(2).max(40), score: z.number().min(0).max(1).optional(), pathway: z.enum(["class-node", "class-node-score", "class-evidence", "score", "signal", "flag", "exploration"]).optional() },
    async (args) => {
      need("write");
      return reply(await oracles.likelyIn(db, args, actorOf(identity)));
    },
  );
  server.tool(
    "read_worked",
    `A read found the instance's row: resolve it. The view is the call as it ran (operation and
arguments), the handle the row's key as the source writes it. An identity another instance
already holds is refused with that instance: link it, never a second node.`,
    { instance: z.string().min(3).max(40).describe("the instance's id"), oracle: z.string().min(2).max(40), collection: z.string().min(1).max(120), handle: z.string().min(1).max(160), view: viewArg.describe("the read as it ran"), quality: z.enum(["exact", "superset"]).optional() },
    async (args) => {
      need("write");
      const r = await oracles.resolveIn(db, args, actorOf(identity));
      return reply(r.twin ? { refused: `${r.identity} is held by ${r.twin}: link that one` } : r);
    },
  );
  server.tool(
    "source_miss",
    `A read came back empty where the oracle's hint said it would be: record the miss. The tried read
lands on the instance's likely edge (the next agent reads it and looks elsewhere) and dents the
oracle's track. This is the correction, not a failure — record it and look in another oracle.`,
    { instance: z.string().min(3).max(40).describe("the instance's id"), oracle: z.string().min(2).max(40), operation: z.string().min(1).max(120), arguments: z.record(z.string(), z.any()), why: z.string().max(200).optional() },
    async (args) => {
      need("write");
      return reply(await oracles.recordHintMiss(db, args, actorOf(identity)));
    },
  );
}
