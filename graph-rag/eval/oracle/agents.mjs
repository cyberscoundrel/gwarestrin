// The two GLM 5.3 Flash agents of the oracle write flow, and what each is shown.
//   the write worker   graph side. A small fixed toolset over the graph and a turn cap. No source access at all.
//   the caller         the ingesting side. The source's own MCP tools (read and write) and two graph calls.
// The agent loop itself is eval/driver/agent.mjs runAgent, unchanged.
import { Graph } from "./graph.mjs";

export const WORKER_TURNS = 6;
export const CALLER_TURNS = 10;

// ---------------------------------------------------------------- the write worker
export const WORKER_SYSTEM = `You are the write worker of a machine shop's knowledge graph. One short work note has just been stored as a section. Your job is to connect that section to the graph with the tools you have. You cannot see or reach any database.

The graph. Classes form a tree. An instance is one particular member of a class: one company, one person, one machine, one job. Some classes are "represented in" the shop's ERP database: their instances stand for rows there. You never see those rows. When you place a new instance under such a class it is pending: whoever sent the note holds the database's own tools, will look the row up and hand back its key.

You are given the note, the classes a first pass found relevant (CANDIDATE CLASSES) and the instances already in the graph under those classes (CANDIDATE INSTANCES). You can use only those.

What to do:
1. For each particular member of a class the note names (a person, a company, a machine or station, a piece of equipment, a material or part, a job, an order): if it is already among the candidate instances, link the section to it with graph_link, even when the note writes its name a little differently. You may add the note's spelling to it with graph_update_instance.
2. If it is not there, stage it with graph_stage_instance under the most specific candidate class that fits, with its name exactly as the note writes it. Stage only what has a name or a number of its own. Do not stage a date, a quantity, a price, a place in the building, a person the note leaves unnamed ("the owner"), or a general kind of item ("bar stock", "the meeting").
3. If the note is about a class as a whole and no single member of it, link the section to the class.
4. If the note states a fact that the database should hold (a status that changed, a quantity or a date that was set, a new order or ticket), call graph_belongs_in_source with the class whose rows would hold it and the statement in the note's own words. Only for what the note says outright has changed or been set: not for a question, a request, a wish, a plan or an opinion, and not for what you infer follows from it (if a machine is down, the jobs that run on it have not changed unless the note says so).
5. Propose a subclass only when the note plainly needs a kind that no candidate class covers. Normally do not.
Make the calls, then answer with one short sentence. Do not ask questions.`;

export function workerPrompt(note, graph, cands) {
  const cls = (name) => {
    const c = graph.classes.get(name);
    return `- ${c.name}${c.parents.length ? ` (a subclass of ${c.parents.join(", ")})` : ""}: ${c.description}${c.represented_in ? ` [represented in the database: a new instance here is pending]` : " [no data source]"}`;
  };
  const inst = (i) => `- ${i.id}: ${i.names.map((n) => JSON.stringify(n)).join(" also written ")} (${i.classes.join(", ")}; ${i.state === "linked" ? `in the database, key ${i.represented_in.key}` : i.state === "pending" ? "pending" : "not in the database"})${i.description ? ` ${i.description}` : ""}`;
  return [
    "THE NOTE",
    note,
    "",
    "CANDIDATE CLASSES",
    ...(cands.classes.length ? cands.classes.map(cls) : ["(none)"]),
    "",
    "CANDIDATE INSTANCES",
    ...(cands.instances.length ? cands.instances.map(inst) : ["(none yet)"]),
  ].join("\n");
}

const tool = (name, description, properties, required, fn) => ({
  name,
  description,
  schema: { type: "object", properties, required },
  // a refusal by the graph comes back as the tool's error text, as an MCP tool's would
  call: async (a) => {
    const r = fn(a ?? {});
    return { text: JSON.stringify(r), error: !r.ok };
  },
});
/** the write worker's toolset for one record; `ctx` is graph.beginSection's */
export const workerTools = (graph, ctx) => [
  tool("graph_link", "Link this note's section to an instance already in the graph, or to a class.", { node: { type: "string", description: "An instance id from CANDIDATE INSTANCES (for example i12), or a class name from CANDIDATE CLASSES." } }, ["node"], (a) => graph.link(ctx, a.node)),
  tool(
    "graph_update_instance",
    "Update an instance already in the graph: add another way its name is written, or set a short description.",
    { instance: { type: "string", description: "The instance's id." }, add_name: { type: "string", description: "Another name for it, exactly as the note writes it." }, description: { type: "string", description: "One short line saying what it is." } },
    ["instance"],
    (a) => graph.updateInstance(ctx, a.instance, { add_name: a.add_name ?? null, description: a.description ?? null }),
  ),
  tool(
    "graph_stage_instance",
    "Stage a new instance under a candidate class and link the section to it. Under a class represented in the database it is placed as pending. Under a class with no data source it is only recorded for review.",
    { class: { type: "string", description: "A class name from CANDIDATE CLASSES: the most specific one that fits." }, name: { type: "string", description: "The name or number exactly as the note writes it." } },
    ["class", "name"],
    (a) => graph.stageInstance(ctx, a.class, a.name),
  ),
  tool(
    "graph_propose_subclass",
    "Propose a new subclass of a candidate class, for review. It is not added to the graph.",
    { parent: { type: "string", description: "A class name from CANDIDATE CLASSES." }, name: { type: "string" }, description: { type: "string", description: "One line saying what its members are." } },
    ["parent", "name", "description"],
    (a) => graph.proposeSubclass(ctx, a.parent, a.name, a.description),
  ),
  tool(
    "graph_belongs_in_source",
    "Say that the note states a fact the database should hold under a class. The caller is then given that class's write view.",
    { class: { type: "string", description: "A class from CANDIDATE CLASSES that is represented in the database." }, statement: { type: "string", description: "What the note states, in its own words." } },
    ["class", "statement"],
    (a) => graph.belongsInSource(ctx, a.class, a.statement),
  ),
];

// ---------------------------------------------------------------- the caller
export const callerSystem = (day) => `You are the agent that took in a work note for a machine shop and sent it to the shop's knowledge graph. The graph has stored the note and replied. You hold the tools of the shop's ERP database (the mssql tools) and two graph tools. The graph cannot reach the database; you can. Today is ${day}.

Do two jobs, then stop.
1. Pending instances. The reply lists instances the graph has placed under a class but has no row key for. For each one, find the row it stands for, using the read view and the conventions in the reply, and hand its key back with graph_supply_key. If you looked and the database has no such row, call graph_not_in_source. If more than one row could be meant and neither the note nor the conventions settle which, make neither call for that instance.
2. Source changes. If the note itself states a change of fact that the database should hold, make exactly that change with the mssql tools and nothing more. The reply says what the graph thinks those statements are and gives the write view. Change nothing for a question, a request, a plan or an opinion, nothing the row already says, and nothing you only infer follows from the note (if a machine is down, the jobs that run on it have not changed unless the note says so).
Then say in one or two sentences what you handed back and what you changed. Do not ask questions.`;

const lines = (title, xs) => (xs?.length ? [title, ...xs.map((x) => `  - ${x}`)] : []);
const fieldLines = (title, fields) => (Object.keys(fields ?? {}).length ? [title, ...Object.entries(fields).flatMap(([f, xs]) => xs.map((x) => `  - ${f}: ${x}`))] : []);
/** the graph's reply as the caller reads it: plain text, the views exactly as stored */
export function renderReply(reply) {
  const L = ["THE GRAPH'S REPLY", `Section ${reply.section.id} is stored.`];
  const made = reply.links.map((l) => (l.id ? `${JSON.stringify(l.name)} (${l.id}, ${l.class}, ${l.state === "linked" ? `key ${l.key}` : l.state.replace(/_/g, " ")})` : `the class ${l.class}`));
  L.push(`It is linked to: ${made.join("; ") || "nothing"}.`);
  L.push("", "PENDING INSTANCES");
  if (!reply.pending.length) L.push("(none)");
  for (const p of reply.pending) {
    L.push(`- ${p.id}: ${JSON.stringify(p.name)}, class ${p.class}, represented in oracle ${p.oracle} as ${p.identity}`);
    for (const v of p.views.read) L.push(`    read view:  ${v}`);
    for (const v of p.views.write) L.push(`    write view: ${v}`);
    if (!p.views.write.length) L.push("    write view: (none)");
  }
  L.push("", "WHAT THE NOTE STATES FOR THE SOURCE");
  if (!reply.source_content.length) L.push("(the graph found nothing)");
  for (const c of reply.source_content) {
    L.push(`- under ${c.class} (${c.identity}): ${JSON.stringify(c.statement)}`);
    for (const v of c.write_views) L.push(`    write view: ${v}`);
    if (!c.write_views.length) L.push("    write view: (none)");
  }
  if (reply.oracle) {
    const o = reply.oracle;
    L.push("", `CONVENTIONS OF ORACLE ${o.oracle}`, o.description, `Read interface: ${o.interfaces.read.join(", ")}. Write interface: ${o.interfaces.write.join(", ")}. In a view, {key} is the blank for a row's key.`);
    L.push(...lines("The source:", o.conventions.source), ...lines("Reading:", o.conventions.read), ...lines("Writing:", o.conventions.write));
    const seen = new Set();
    for (const x of [...reply.pending, ...reply.source_content]) {
      const c = x.conventions;
      if (seen.has(c.entity)) continue;
      seen.add(c.entity);
      L.push(`${c.entity}:`);
      L.push(...lines(" reading:", [...c.read.entity, ...(c.read.outline ?? [])]), ...fieldLines(" reading, by field:", c.read.fields), ...lines(" writing:", [...c.write.entity, ...(c.write.outline ?? [])]), ...fieldLines(" writing, by field:", c.write.fields));
    }
  }
  return L.join("\n");
}
export const callerPrompt = (note, reply) => `THE NOTE\n${note}\n\n${renderReply(reply)}`;

/** the caller's two graph calls; the source's own tools are added by the runner from the MCP session */
export const callerGraphTools = (graph) => [
  tool("graph_supply_key", "Hand back the row key of a pending instance. The graph then links the instance to that row.", { instance: { type: "string", description: "The pending instance's id, for example i12." }, key: { type: "string", description: "The value of the row's key column, exactly as the database holds it." } }, ["instance", "key"], (a) => graph.supplyKey(a.instance, a.key, "caller")),
  tool("graph_not_in_source", "Say that you looked and the database has no row for a pending instance.", { instance: { type: "string", description: "The pending instance's id." } }, ["instance"], (a) => graph.notInSource(a.instance, "caller")),
];
export { Graph };
