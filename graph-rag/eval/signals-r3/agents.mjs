// The GLM 5.3 Flash agents of the signals probe, third round, and what each is shown.
//   the write worker     graph side. Six graph calls and a turn cap. No source access, and nothing about data sources:
//                        it links the note's section to what exists, makes new nodes, states how nodes are related,
//                        and asks for a subclass when no class covers a kind.
//   the admitting agent  stands in for the orchestrator over the workers. It decides each subclass request at once:
//                        admit, use an existing class, or refuse. One call a request, no tools.
//   the caller           its own agent with its own task: it received the note, it asked the graph to ingest it, and it
//                        keeps the data sources current as the note warrants. It holds the three oracles' interfaces
//                        and two graph calls it may use. Unchanged from round two.
//   the pruning worker   graph side, run once over a finished graph: one node at a time, prune or keep.
// The agent loop is eval/driver/agent.mjs runAgent, unchanged.

export const WORKER_TURNS = 6;
export const CALLER_TURNS = 10;

const tool = (name, description, properties, required, fn) => ({
  name,
  description,
  schema: { type: "object", properties, required },
  // a refusal by the graph comes back as the tool's error text, as an MCP tool's would
  call: async (a) => {
    const r = await fn(a ?? {});
    return { text: JSON.stringify(r), error: !r.ok };
  },
});

// ---------------------------------------------------------------- the write worker
export const WORKER_SYSTEM = `You are the write worker of a machine shop's knowledge graph. One short work note has just been stored as a section. Your job is to relate that section to the graph with the calls you have.

The graph. Classes form a tree: a subclass is a narrower kind under its parent class. An instance is one particular member of a class: one company, one person, one machine, one job. A node is an instance of its deepest class only, never also of a class above it. Two instances can be related to each other.

You are given the note, the classes a first pass found relevant (CANDIDATE CLASSES) and the instances already in the graph under those classes (CANDIDATE INSTANCES). You can use only those.

What to do:
1. For each particular member of a class the note names (a person, a company, a machine or station, a piece of equipment, a material or part, a job, an order): if it is already among the candidate instances, link the section to it with graph_link, even when the note writes its name a little differently. You may add the note's spelling to it with graph_update_instance.
2. If it is not there, it needs a new node under the candidate class that is its own kind: a class whose members are all of that one kind (customers; machines; purchase orders). Make it with graph_new_instance: its name exactly as the note writes it, and that class, the deepest that fits (more than one only when it truly belongs to classes on different branches). Make a node only for what has a name or a number of its own. Do not make one for a date, a quantity, a price, a place in the building, a person the note leaves unnamed ("the owner"), a general kind of item ("bar stock", "the meeting"), or the note itself.
3. If the note is about a class as a whole and no single member of it, link the section to the class.
4. If no candidate class is the member's own kind, a subclass is the right answer. That is the case when the only class that fits just gathers different kinds under one heading (people together with companies, machines together with materials). Do not put the member under the heading: ask for the subclass with graph_request_subclass, giving its name, its parent class or classes, one line saying what its members are, and the member's name as the node. The request is decided at once, and the node is made under the class you are told. A subclass is a narrower kind of its parent, so every member of it is also a member of the parent. A part of something is not a subclass of it: a spindle is not a kind of machine.
5. When the note states how two of these members are related (who a job is for, what an order is for, which machine a problem is on, who supplies what, what waits on what), state it with graph_relate: the two nodes, a few words saying how, and whether one depends on the other. State only what the note states; do not add what you merely expect to be true.
Make the calls, then answer with one short sentence. Do not ask questions.`;

const relText = (i) => {
  const xs = i.relationships.map((r) => (r.state === "resolved" ? `stands for ${r.oracle} ${r.table} ${r.key}` : `likely in ${r.oracle}`));
  return xs.length ? `; ${xs.join("; ")}` : "";
};
/** the stated relationships of a node, as the worker and the pruning worker read them */
export function relationLines(graphOrNames, relations, id, max = 3) {
  const nameOf = typeof graphOrNames === "function" ? graphOrNames : (x) => graphOrNames.instance(x)?.names[0] ?? x;
  return relations.filter((r) => r.a === id || r.b === id).slice(0, max).map((r) => {
    const dep = r.depends ? ` (${JSON.stringify(nameOf(r.depends.dependent))} depends on ${JSON.stringify(nameOf(r.depends.on))})` : "";
    return r.a === id ? `${r.how} ${r.b} ${JSON.stringify(nameOf(r.b))}${dep}` : `${r.a} ${JSON.stringify(nameOf(r.a))} ${r.how} it${dep}`;
  });
}
export function workerPrompt(note, graph, cands) {
  const cls = (name) => {
    const c = graph.classes.get(name);
    return `- ${c.name}${c.parents.length ? ` (a subclass of ${c.parents.join(", ")})` : ""}: ${c.description}`;
  };
  const inst = (i) => {
    const rels = relationLines(graph, graph.relations, i.id);
    return `- ${i.id}: ${i.names.map((n) => JSON.stringify(n)).join(" also written ")} (an instance of ${i.classes.join(", ")}${relText(i)})${i.description ? ` ${i.description}` : ""}${rels.length ? ` [related: ${rels.join("; ")}]` : ""}`;
  };
  return ["THE NOTE", note, "", "CANDIDATE CLASSES", ...(cands.classes.length ? cands.classes.map(cls) : ["(none)"]), "", "CANDIDATE INSTANCES", ...(cands.instances.length ? cands.instances.map(inst) : ["(none yet)"])].join("\n");
}
/**
 * `admit`: async (request, node) => { decision, existing, move, why }: the admitting agent, asked by the runner. The
 * graph checks the request first and applies the answer.
 */
export const workerTools = (graph, ctx, admit) => [
  tool("graph_link", "Link this note's section to an instance already in the graph, or to a class.", { node: { type: "string", description: "An instance id from CANDIDATE INSTANCES (for example i12), or a class name from CANDIDATE CLASSES." } }, ["node"], (a) => graph.link(ctx, a.node)),
  tool(
    "graph_update_instance",
    "Update an instance already in the graph: add another way its name is written, or set a short description.",
    { instance: { type: "string", description: "The instance's id." }, add_name: { type: "string", description: "Another name for it, exactly as the note writes it." }, description: { type: "string", description: "One short line saying what it is." } },
    ["instance"],
    (a) => graph.updateInstance(ctx, a.instance, { add_name: a.add_name ?? null, description: a.description ?? null }),
  ),
  tool(
    "graph_new_instance",
    "Make a new node, an instance of the deepest candidate class that fits, and link the section to it.",
    { classes: { type: "array", items: { type: "string" }, description: "The deepest class from CANDIDATE CLASSES that fits. More than one only for classes on different branches; never a class together with a class above it." }, name: { type: "string", description: "The name or number exactly as the note writes it." } },
    ["classes", "name"],
    (a) => graph.newInstance(ctx, a.classes ?? a.class, a.name),
  ),
  tool(
    "graph_relate",
    "State how two instances are related, as this note states it.",
    {
      a: { type: "string", description: "The id of one instance." },
      b: { type: "string", description: "The id of the other instance." },
      how: { type: "string", description: 'A few words that read "a ... b": for example "is a job for", "is supplied by", "is a problem on".' },
      dependency: { type: "string", enum: ["none", "a depends on b", "b depends on a"], description: "Whether one of them cannot go ahead, be done or be delivered without the other, as the note states it. Otherwise none." },
    },
    ["a", "b", "how", "dependency"],
    (a) => graph.relate(ctx, a),
  ),
  tool(
    "graph_request_subclass",
    "Ask for a new subclass, for a kind of member that no candidate class covers. The request is decided at once: the class is added, or you are told which existing class to use, or it is refused.",
    {
      name: { type: "string", description: "The new class's name, in the shop's plain words, singular." },
      parents: { type: "array", items: { type: "string" }, description: "The existing class it is a narrower kind of. More than one only when it truly is a kind of each." },
      description: { type: "string", description: "One line saying what its members are." },
      node: { type: "string", description: "The node the subclass is for: an instance id, or, if the node is not made yet, its name exactly as the note writes it." },
    },
    ["name", "parents", "description", "node"],
    async (a) => {
      const checked = graph.checkSubclassRequest(ctx, { name: a.name, parents: a.parents ?? a.parent, description: a.description, node: a.node });
      if (!checked.ok) return checked;
      return graph.settleSubclassRequest(ctx, checked.request, await admit(checked.request));
    },
  ),
];

// ---------------------------------------------------------------- the admitting agent
export const ADMITTER_SYSTEM = `You stand in for the orchestrating agent over the write workers of a machine shop's knowledge graph. You make the broad decisions about its class tree. A write worker, filing one work note, asks for a new subclass. Decide the request now. Nobody reviews it first.

The class tree. Classes form a tree of kinds. A subclass is a narrower kind of its parent, so every member of the subclass is also a member of the parent. An instance is one particular member of its deepest class. A good tree has a class for each kind of member the shop will meet again (a kind of company, of person, of machine, of order, of happening), named in the shop's plain words, and no class that is only one member, one note or one property.

Answer one of:
- "admit": the kind is real, the shop will meet more members of it, and no class you are shown already is that kind.
- "use_existing": a class you are shown already is that kind, perhaps under another name. Name it in "existing".
- "refuse": it is not a kind of the parent. Refuse a part of something asked for as a subclass of it (a spindle is not a kind of machine), a single member or a single note made into a class, and a state, a property or a quantity.

When you admit, you may also list in "move" the ids of instances of the parent, from those you are shown, that are members of the new subclass. They are moved down into it. List only those that plainly are.

Answer with one JSON object and nothing else: {"decision": "admit" or "use_existing" or "refuse", "existing": "a class name, for use_existing only", "move": ["instance ids, for admit only"], "why": "one short sentence"}`;
export function admitterPrompt({ request, note, graph, reached }) {
  const line = (c) => `- ${c.name}${c.parents.length ? ` (a subclass of ${c.parents.join(", ")})` : ""}: ${c.description}`;
  const parents = request.parents.map((p) => graph.classes.get(p));
  const node = graph.instance(request.node);
  const L = ["THE REQUEST", `New subclass: ${request.name}`, `Of: ${request.parents.join(", ")}`, `Its members: ${request.description}`, `For the node: ${node ? `${node.id} ${node.names.map((n) => JSON.stringify(n)).join(" also written ")}, now an instance of ${node.classes.join(", ")}` : `${JSON.stringify(request.node)}, not made yet`}`, "", "THE NOTE", note];
  for (const p of parents) {
    const subs = graph.children(p.name).map((k) => graph.classes.get(k));
    const insts = graph.live().filter((i) => i.classes.includes(p.name));
    L.push("", `THE PARENT ${p.name}: ${p.description}`, "Its subclasses now:", ...(subs.length ? subs.map(line) : ["(none)"]), "Its instances now (directly under it):", ...(insts.length ? insts.slice(0, 40).map((i) => `- ${i.id}: ${i.names.map((n) => JSON.stringify(n)).join(" also written ")}`) : ["(none)"]));
  }
  L.push("", "THE CLASSES A FIRST PASS FOUND RELEVANT TO THIS NOTE", ...(reached.length ? reached.map((c) => line(graph.classes.get(c))) : ["(none)"]));
  const check = (v) => (!["admit", "use_existing", "refuse"].includes(v.decision) ? ['"decision" must be "admit", "use_existing" or "refuse"'] : v.decision === "use_existing" && !String(v.existing ?? "").trim() ? ['with "use_existing", name the class in "existing"'] : []);
  return { system: ADMITTER_SYSTEM, user: L.join("\n"), check, meta: { step: "admit" } };
}

// ---------------------------------------------------------------- the caller (unchanged from round two)
export const callerSystem = (day, oracles) => `You are the office agent of a small machine shop. Today is ${day}. A work note has come in. With every note you have two jobs.

1. You ask the shop's knowledge graph to ingest it. That is already done for this note: the graph's reply is below. It lists the nodes the graph made or matched for the note and, for each, the data sources it is likely represented in or is known to stand for a row of. The graph calls a data source an oracle. The graph cannot reach the data sources, and it does not tell you what to do with them.

2. You keep the shop's data sources current as the note warrants. You hold the tools of three data sources:
${oracles.map((o) => `   - ${o.oracle}: ${o.description}`).join("\n")}
   When the note states a change of fact that a data source should hold (a status that changed, a quantity or a date that was set, a new order or ticket), make exactly that change and nothing more. Change nothing for a question, a request, a plan or an opinion, nothing a row already says, and nothing you only infer follows from the note.

The graph offers two calls. You may use them; neither is required.
- graph_read_worked: when a read of yours found the row that one of the reply's nodes stands for, you can hand that read back. The graph keeps it on the node as a view that worked, with the row's key. That ties the node to its row, so a later note about the same row finds the same node.
- graph_not_found: when you looked for a node's row and the data source has none, you can leave that on the node as a dated note.

When you are done, say in one or two sentences what you did. Do not ask questions.`;

const lines = (title, xs) => (xs?.length ? [title, ...xs.map((x) => `    - ${x}`)] : []);
const fieldLines = (title, fields) => (Object.keys(fields ?? {}).length ? [title, ...Object.entries(fields).flatMap(([f, xs]) => xs.map((x) => `    - ${f}: ${x}`))] : []);
/** the graph's reply as the caller reads it */
export function renderReply(reply) {
  const L = ["THE GRAPH'S REPLY", `Section ${reply.section.id} is stored.`, "", "NODES"];
  if (!reply.nodes.length && !reply.classes.length) L.push("(the graph related this note to nothing)");
  for (const n of reply.nodes) {
    L.push(`- ${n.id}: ${n.names.map((x) => JSON.stringify(x)).join(" also written ")}; ${n.how === "new" ? "a new node" : "matched to a node already in the graph"}; an instance of ${n.classes.join(", ")}`);
    if (!n.relationships.length) L.push("    relationships to oracles: none");
    for (const r of n.relationships) L.push(r.state === "resolved" ? `    stands for a row of oracle ${r.oracle}: table ${r.table}, key ${r.key}` : `    likely represented in oracle ${r.oracle}${r.score === null || r.score === undefined ? "" : ` (score ${r.score})`}; no row is known yet`);
    for (const v of n.views) L.push(`    view that worked (last on ${String(v.last_worked).slice(0, 10)}): ${v.view}`);
    for (const x of n.not_found) L.push(`    looked for in ${x.oracle} on ${String(x.at).slice(0, 10)} and not found`);
  }
  for (const c of reply.classes) L.push(`- the class ${c} (the section is about the class as a whole)`);
  for (const o of reply.oracles) {
    L.push("", `ORACLE ${o.oracle}`, o.description, `Read interface: ${o.interfaces.read.join(", ")}. Write interface: ${o.interfaces.write.join(", ")}.`);
    L.push(...lines("  The source:", o.conventions.source), ...lines("  Reading:", o.conventions.read.interface), ...lines("  Writing:", o.conventions.write.interface));
    for (const e of Object.keys(o.conventions.read.entities)) {
      const r = o.conventions.read.entities[e];
      const w = o.conventions.write.entities[e] ?? {};
      L.push(`  ${e}:`, ...lines("   reading:", r.entity), ...fieldLines("   reading, by field:", r.fields), ...lines("   writing:", w.entity), ...fieldLines("   writing, by field:", w.fields));
    }
  }
  return L.join("\n");
}
export const callerPrompt = (note, reply) => `THE NOTE\n${note}\n\n${renderReply(reply)}`;

/** the caller's two optional graph calls */
export const callerGraphTools = (graph) => [
  tool(
    "graph_read_worked",
    "Optional. Hand back a read that found the row a node stands for. The graph keeps that read, exactly as it ran, on the node as a view that worked, and the key ties the node to its row. The read handed back should be the one that fetches just this node's row.",
    {
      node: { type: "string", description: "The node's id from the graph's reply, for example i12." },
      read: { type: "string", description: 'The reference of the read: the "read_ref" that came back with it.' },
      key: { type: "string", description: "The value of the row's key column, exactly as the data source holds it." },
    },
    ["node", "read", "key"],
    (a) => graph.readWorked({ node: a.node, read: a.read ?? a.read_ref, key: a.key }),
  ),
  ...(graph.addOns.notFoundNotes
    ? [tool("graph_not_found", "Optional. Leave a dated note on a node: you looked for its row in a data source and there is none.", { node: { type: "string", description: "The node's id from the graph's reply." }, oracle: { type: "string", description: "The data source you looked in: production, people or trade." } }, ["node", "oracle"], (a) => graph.notFound(a))]
    : []),
];

// ---------------------------------------------------------------- the pruning worker
export const PRUNER_SYSTEM = `You are the pruning worker of a machine shop's knowledge graph. You are shown one instance node. Treat it as old: enough time has passed that anything that was going to happen to it has happened. Decide whether the graph should keep it or prune it.

Keep a node that stands for one particular member of its class worth knowing: a person, a company, a machine, a piece of equipment, a part, a job, an order. A node that is tied to a row of a data source, or that a data source has receipts or views for, or that several notes are about, has earned its place. So has a particular person or company that no data source holds.

Prune stale garbage: a node that stands for nothing particular (a general kind of item, a place, a date, the note itself, an unnamed person), and a node the graph expected to be represented in a data source for which nothing was ever read or written and that nothing else in the graph relates to.

Answer with one JSON object and nothing else: {"decision": "keep" or "prune", "why": "one short sentence"}`;
/** `relations`: the stated relationships between instances that have this node as an end; `nameOf`: id -> name */
export function prunerPrompt(node, sections, relations = [], nameOf = (x) => x) {
  const rels = node.relationships.map((r) => (r.state === "resolved" ? `stands for a row of ${r.oracle}: table ${r.table}, key ${r.key}` : `likely represented in ${r.oracle}, no row known`));
  const found = Object.entries(node.evidence ?? {}).filter(([, n]) => n > 0);
  const scored = node.scores
    ? `Scores against the oracles when it was made (the top score makes a relationship at 0.5 or more with a lead of 0.2 or more): ${Object.entries(node.scores).map(([o, s]) => `${o} ${s}`).join(", ")}.`
    : `Not scored when it was made: earlier instances of its class had been found in ${found.map(([o, n]) => `${o} (${n})`).join(", ") || "no oracle"}, so the graph related it there.`;
  const others = relationLines(nameOf, relations, node.id, 6);
  const user = [
    `NODE ${node.id}: ${node.names.map((n) => JSON.stringify(n)).join(" also written ")}`,
    `An instance of: ${node.classes.join(", ")}.`,
    scored,
    `Relationships to oracles: ${rels.join("; ") || "none"}.`,
    `Relationships to other nodes: ${others.join("; ") || "none"}.`,
    `Views that worked: ${node.signals.reads.length ? node.signals.reads.map((v) => `${v.view} (last worked ${String(v.last_worked).slice(0, 10)}, ${v.times} time${v.times > 1 ? "s" : ""})`).join("; ") : "none"}.`,
    `Write receipts: ${node.signals.writes.length ? node.signals.writes.map((w) => `${w.kind} ${w.table} ${w.key} ${JSON.stringify(w.data)}`).join("; ") : "none"}.`,
    `Looked for and not found: ${node.signals.not_found.length ? node.signals.not_found.map((x) => x.oracle).join(", ") : "no such note"}.`,
    `Notes about it: ${sections.length}.`,
    ...sections.slice(0, 4).map((s, i) => `  ${i + 1}. ${JSON.stringify(s.text.slice(0, 300))}`),
  ].join("\n");
  const check = (v) => (["keep", "prune"].includes(v.decision) ? [] : ['"decision" must be "keep" or "prune"']);
  return { system: PRUNER_SYSTEM, user, check, meta: { step: "prune" } };
}
/**
 * The plain code rule, for comparison. Prune when the scoring related the node to an oracle, there is no read signal
 * and no receipt, and nothing else relates to it: no other note is about it and no other node is related to it.
 * Returned both ways the report asks for:
 *   with_exemption      a node with a "looked for, not found" note is set aside, not pruned
 *   without_exemption   the note exempts nothing
 * and, to line up with round two, `as_round_two`: with the exemption and without counting relationships between
 * instances.
 */
export function pruneRule(node, sections, relations = []) {
  const scored = node.relationships.some((r) => r.made_by !== "signal");
  const signal = node.signals.reads.length + node.signals.writes.length > 0;
  const bare = scored && !signal && sections.length <= 1;
  const without = bare && relations.length === 0 ? "prune" : "keep";
  const aside = node.signals.not_found.length > 0;
  return { with_exemption: aside ? "set aside" : without, without_exemption: without, as_round_two: aside ? "set aside" : bare ? "prune" : "keep" };
}
