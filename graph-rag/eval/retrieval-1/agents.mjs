// Round seven (signals-r7): round six's worker, unchanged (the "full" arm and the ranking question are kept in the file
// but not used). The caller prompt gains one sentence: the reply lists the relationships stated for this note. With the
// same-name switch on it gains a bullet for graph_settle, and "two calls ... neither" reads "three calls ... none".
//
// Round six (signals-r6): round five's worker with no guard (no confirm_new), one example per candidate class (at
// most 10 in all), and one sentence added to step 2: when it has looked and the member is not there, it makes the node.
// The "full" arm is round four's worker: WORKER_SYSTEM_FULL (round four's text, copied unchanged), the whole candidate
// list (workerPromptR4) and round four's four calls. RANK_QUESTION is the decision model's question for the "jev" order.
//
// Round five (signals-r5): the write worker is no longer shown the candidate instances. It sees the candidate classes
// with a count and up to three examples each, and has three more calls, answered by code from the pool:
// graph_search_instances, graph_list_instances, graph_get_instance. With the guard on, graph_new_instance also takes
// confirm_new. The worker's turn cap goes from 6 to 12. The prompt changes only where these force it. The caller is
// unchanged.
//
// The GLM 5.3 Flash agents of the signals probe, fourth round, and what each is shown.
//   the write worker     graph side. Four graph calls and a turn cap. No source access, and nothing about data sources:
//                        it links the note's section to what exists, makes new nodes and states how nodes are related.
//                        The class tree is read-only during a run: it cannot ask for a class. Round three's prompt
//                        with steps 2 and 4 rewritten and nothing else changed.
//   the caller           its own agent with its own task: it received the note, it asked the graph to ingest it, and it
//                        keeps the data sources current as the note warrants. It holds the three oracles' interfaces
//                        and two graph calls it may use. Unchanged from round two.
// No admitting agent and no pruning worker in this round: analysing and changing the class tree is not ingestion. The
// pruning prompt below is round three's, kept only so that file stays comparable; nothing here calls it.
// The agent loop is eval/driver/agent.mjs runAgent, unchanged.

// round four: 6. Round five: 12, so that a few searches do not use up the turns
export const WORKER_TURNS = 12;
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

// ---------------------------------------------------------------- the "full" arm: round four's worker, unchanged
export const WORKER_SYSTEM_FULL = `You are the write worker of a machine shop's knowledge graph. One short work note has just been stored as a section. Your job is to relate that section to the graph with the calls you have.

The graph. Classes form a tree: a subclass is a narrower kind under its parent class. An instance is one particular member of a class: one company, one person, one machine, one job. A node is an instance of its deepest class only, never also of a class above it. Two instances can be related to each other.

You are given the note, the classes a first pass found relevant (CANDIDATE CLASSES) and the instances already in the graph under those classes (CANDIDATE INSTANCES). You can use only those.

What to do:
1. For each particular member of a class the note names (a person, a company, a machine or station, a piece of equipment, a material or part, a job, an order): if it is already among the candidate instances, link the section to it with graph_link, even when the note writes its name a little differently. You may add the note's spelling to it with graph_update_instance.
2. If it is not there, it needs a new node under the candidate class that is its own kind: a class whose members are all of that one kind (customers; machines; purchase orders). Step 4 says where it goes when there is no such class. Make it with graph_new_instance: its name exactly as the note writes it, and that class, the deepest that fits (more than one only when it truly belongs to classes on different branches). Make a node only for what has a name or a number of its own. Do not make one for a date, a quantity, a price, a place in the building, a person the note leaves unnamed ("the owner"), a general kind of item ("bar stock", "the meeting"), or the note itself.
3. If the note is about a class as a whole and no single member of it, link the section to the class.
4. If no candidate class is the member's own kind, put it under the deepest candidate class it is a member of. Do that even when the class is a root, and even when it just gathers different kinds under one heading (people together with companies, machines together with materials). The class tree is not changed while notes are filed: you cannot add a class or ask for one.
5. When the note states how two of these members are related (who a job is for, what an order is for, which machine a problem is on, who supplies what, what waits on what), state it with graph_relate: the two nodes, a few words saying how, and whether one depends on the other. State only what the note states; do not add what you merely expect to be true.
Make the calls, then answer with one short sentence. Do not ask questions.`;
/** round four's four calls with round four's descriptions */
export const workerToolsFull = (graph, ctx) => [
  tool("graph_link", "Link this note's section to an instance already in the graph, or to a class.", { node: { type: "string", description: "An instance id from CANDIDATE INSTANCES (for example i12), or a class name from CANDIDATE CLASSES." } }, ["node"], (a) => graph.link(ctx, a.node)),
  ...workerTools(graph, ctx).slice(1, 4),
];

// ---------------------------------------------------------------- the decision model's question for the "jev" order
// The coordinator's addition. Written in the style of the kind question (d-jev.mjs kindQuestion). The state:
// { note, search, node: { names, classes, stands_for } }.
export const RANK_QUESTION = "The machine shop work note in `note` is being filed in the shop's knowledge graph. The filer searched the graph for the words in `search`, and `node` is one instance the search found: its names, its class, and the data source row it stands for, if any. Is the note about this one instance, so that the note should be linked to it? Judge this instance, not the note as a whole. A different member of the same class (another company, another person, another machine, another job, another order) is not it, even when the names share a word. An instance the note does not mention, by name or clearly, is not it.";

// ---------------------------------------------------------------- the write worker
export const WORKER_SYSTEM = `You are the write worker of a machine shop's knowledge graph. One short work note has just been stored as a section. Your job is to relate that section to the graph with the calls you have.

The graph. Classes form a tree: a subclass is a narrower kind under its parent class. An instance is one particular member of a class: one company, one person, one machine, one job. A node can be an instance of several classes; a class below one it has moves it down. Two instances can be related to each other.

You are given the note and the classes a first pass found relevant (CANDIDATE CLASSES). Under each class you are told how many instances the graph already has under it, and for some classes one of them is shown as an example (ten at most in all). The examples are not all of them: reach the rest with graph_search_instances, graph_list_instances and graph_get_instance. You can use only the candidate classes and the instances under them.

What to do:
1. For each particular member of a class the note names (a person, a company, a machine or station, a piece of equipment, a material or part, a job, an order): if it is already in the graph under the candidate classes (among the examples, or found with the calls), link the section to it with graph_link, even when the note writes its name a little differently. You may add the note's spelling to it with graph_update_instance. If the note shows it is also a member of another candidate class, add that class with graph_add_class.
2. Before you make a new node, look for an existing one with graph_search_instances. When you have looked and the member is not there, make the node with graph_new_instance. If it is not there, it needs a new node under the candidate class that is its own kind: a class whose members are all of that one kind (customers; machines; purchase orders). Step 4 says where it goes when there is no such class. Make it with graph_new_instance: its name exactly as the note writes it, and every candidate class it is a member of (two subclasses of one parent too). Make a node only for what has a name or a number of its own. Do not make one for a date, a quantity, a price, a place in the building, a person the note leaves unnamed ("the owner"), a general kind of item ("bar stock", "the meeting"), or the note itself.
3. In addition, link the section to every candidate class the note says something about as a kind, with graph_link and the class name. A link to a class is for a later agent that looks for what has been written about a kind of thing, not about one member; most notes need none. If the note talks about a kind that has no class among the candidates, link the nearest candidate class and give the note's own words for the kind in "words". When the note states a relationship or dependency to a kind and not to one member, state it with graph_relate with the class name at that end; use "this note" as the other end when the note itself, not one of its members, stands in that relationship. Do not link the section to a class only to say what type of note this is (a decision, an action, a problem, an event).
4. If no candidate class is the member's own kind, put it under the deepest candidate class it is a member of. Do that even when the class is a root, and even when it just gathers different kinds under one heading (people together with companies, machines together with materials). The class tree is not changed while notes are filed: you cannot add a class or ask for one.
5. When the note states how two of these members are related (who a job is for, what an order is for, which machine a problem is on, who supplies what, what waits on what), state it with graph_relate: the two nodes, a few words saying how, and whether one depends on the other. State only what the note states; do not add what you merely expect to be true.
6. Earlier notes: when this note bears on a note filed before it (it follows up, corrects or answers it, or is the same matter), find it with graph_search_notes, read it with graph_read_note if you need to, and link the two with graph_link_note, saying how in a few words. Sharing a mentioned thing is not enough by itself. Many notes relate to no earlier note.
7. Changes: when this note changes something an earlier note or a relationship says, find it (walk from the instances this note is about with graph_list_notes, or look with graph_search_notes) and change it: an earlier note with graph_update_note, giving its whole text with only the part this note makes out of date changed; a relationship with graph_replace_relationship (graph_get_instance shows relationships with their ids). Do not change a note that still holds.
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
/** round five: the candidate classes, each with the number of pool instances under it and up to three examples */
export function workerPrompt(note, graph, cands, ctx) {
  const ex = graph.examples(ctx);
  const byClass = new Map(ex.classes.map((x) => [x.class, x]));
  const cls = (name) => {
    const c = graph.classes.get(name);
    const x = byClass.get(name);
    const head = `- ${c.name}${c.parents.length ? ` (a subclass of ${c.parents.join(", ")})` : ""}: ${c.description}`;
    if (!x.count) return [head, "    instances in the graph under it: none yet"];
    return [head, `    instances in the graph under it: ${x.count}${x.examples.length ? `; for example:` : ""}`, ...x.examples.map((id) => `  ${inst(graph.instance(id))}`)];
  };
  const inst = (i) => {
    const rels = relationLines(graph, graph.relations, i.id);
    return `- ${i.id}: ${i.names.map((n) => JSON.stringify(n)).join(" also written ")} (an instance of ${i.classes.join(", ")}${relText(i)})${i.description ? ` ${i.description}` : ""}${rels.length ? ` [related: ${rels.join("; ")}]` : ""}`;
  };
  const others = ex.others ? [`- ${ex.others} more instance${ex.others > 1 ? "s" : ""} related to those under the candidate classes, reached with the same calls`] : [];
  return ["THE NOTE", note, "", "CANDIDATE CLASSES", ...(cands.classes.length ? cands.classes.flatMap(cls) : ["(none)"]), ...others].join("\n");
}
/** round four's prompt, kept for the self-test's comparison */
export function workerPromptR4(note, graph, cands) {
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
export const workerTools = (graph, ctx) => [
  tool("graph_link", "Link this note's section to an instance already in the graph, or to a class.", { node: { type: "string", description: "An instance id (for example i12) from the examples or from what the calls returned, or a class name from CANDIDATE CLASSES." }, words: { type: "string", description: "Optional, only with a class: the note's own words for the kind, when no candidate class names that kind." } }, ["node"], (a) => graph.link(ctx, a.node, a.words ?? null)),
  tool(
    "graph_update_instance",
    "Update an instance already in the graph: add another way its name is written, or set a short description.",
    { instance: { type: "string", description: "The instance's id." }, add_name: { type: "string", description: "Another name for it, exactly as the note writes it." }, description: { type: "string", description: "One short line saying what it is." } },
    ["instance"],
    (a) => graph.updateInstance(ctx, a.instance, { add_name: a.add_name ?? null, description: a.description ?? null }),
  ),
  tool(
    "graph_new_instance",
    "Make a new node, an instance of every candidate class it is a member of, and link the section to it.",
    {
      classes: { type: "array", items: { type: "string" }, description: "Every class from CANDIDATE CLASSES it is a member of (two subclasses of one parent are fine)." },
      name: { type: "string", description: "The name or number exactly as the note writes it." },
    },
    ["classes", "name"],
    (a) => graph.newInstance(ctx, a.classes ?? a.class, a.name),
  ),
  tool(
    "graph_relate",
    "State how two things are related, as this note states it: two instances, an instance and a class, or this note and a class.",
    {
      a: { type: "string", description: 'An instance id, a class name from CANDIDATE CLASSES, or "this note".' },
      b: { type: "string", description: 'An instance id, a class name from CANDIDATE CLASSES, or "this note".' },
      how: { type: "string", description: 'A few words that read "a ... b": for example "is a job for", "is supplied by", "is a problem on".' },
      dependency: { type: "string", enum: ["none", "a depends on b", "b depends on a"], description: "Whether one of them cannot go ahead, be done or be delivered without the other, as the note states it. Otherwise none." },
    },
    ["a", "b", "how", "dependency"],
    (a) => graph.relate(ctx, a),
  ),
  // round five: the pool, reached by code
  tool(
    "graph_search_instances",
    "Look for instances already in the graph under this note's candidate classes whose names match the text: the same name, the whole name in the text or the text in the name, or a shared word or number. Up to 10, best first.",
    { text: { type: "string", description: "A name or a few words, as the note writes them." }, class: { type: "string", description: "Optional. A candidate class to look under (its subclasses included)." } },
    ["text"],
    (a) => graph.searchInstances(ctx, { text: a.text, class: a.class ?? null }),
  ),
  tool(
    "graph_list_instances",
    "List the instances already in the graph under a candidate class (its subclasses included), 20 a page, those most notes are about first.",
    { class: { type: "string", description: "A class from CANDIDATE CLASSES." }, page: { type: "integer", description: "The page, from 1. Default 1." } },
    ["class"],
    (a) => graph.listInstances(ctx, { class: a.class, page: a.page ?? 1 }),
  ),
  tool(
    "graph_get_instance",
    "Everything the graph holds on one instance: its names, its class, what it stands for, every stated relationship to another instance, and how many notes are about it.",
    { id: { type: "string", description: "The instance's id, for example i12." } },
    ["id"],
    (a) => graph.getInstance(ctx, { id: a.id ?? a.instance }),
  ),
  // discovery-7: one more class for an instance already in the graph
  tool(
    "graph_add_class",
    "Add a class to an instance already in the graph (new or not) that the note shows is also a member of it. A class below one it has moves it down.",
    { instance: { type: "string", description: "The instance's id." }, class: { type: "string", description: "A class from CANDIDATE CLASSES." } },
    ["instance", "class"],
    (a) => graph.addClass(ctx, a.instance, a.class),
  ),
  // discovery-8: earlier notes
  tool("graph_search_notes", "Look for notes filed before this one whose title or text matches the text: the same words, the whole text in the note or a shared word or number. Up to 10, with each note's id and first line.", { text: { type: "string", description: "A few words, as the note writes them." } }, ["text"], (a) => graph.searchNotes(ctx, { text: a.text })),
  tool("graph_read_note", "Read one note filed before this one in full, with what it is linked to.", { note: { type: "string", description: "The note's id, as graph_search_notes or graph_get_instance gave it." } }, ["note"], (a) => graph.readNote(ctx, { note: a.note })),
  tool("graph_link_note", "Link this note to a note filed before it that it bears on.", { note: { type: "string", description: "The earlier note's id." }, how: { type: "string", description: "A few words: follows up, corrects, answers, same matter, or your own." } }, ["note", "how"], (a) => graph.linkNote(ctx, { note: a.note, how: a.how })),
  // retrieval-1: updating
  tool("graph_list_notes", "List every earlier note on an instance, newest first, with its current text.", { instance: { type: "string", description: "The instance's id." } }, ["instance"], (a) => graph.listNotes(ctx, { instance: a.instance })),
  tool("graph_update_note", "Change an earlier note that this note makes out of date: give its whole new text, with only the affected part changed. The previous version is kept behind it, and the two notes are linked.", { note: { type: "string", description: "The earlier note's id." }, text: { type: "string", description: "The earlier note's whole new text." } }, ["note", "text"], (a) => graph.updateNote(ctx, { note: a.note, text: a.text })),
  tool("graph_replace_relationship", "Replace a relationship this note makes out of date: the new one stands and the old one is kept as history, marked replaced. The ends are as in graph_relate.", { relationship: { type: "string", description: "The old relationship's id, as graph_get_instance shows it." }, a: { type: "string", description: 'An instance id, a class name from CANDIDATE CLASSES, or "this note".' }, b: { type: "string", description: 'An instance id, a class name from CANDIDATE CLASSES, or "this note".' }, how: { type: "string", description: "A few words, as in graph_relate." }, dependency: { type: "string", enum: ["none", "a depends on b", "b depends on a"], description: "As in graph_relate." } }, ["relationship", "a", "b", "how", "dependency"], (a) => graph.replaceRelation(ctx, a)),
];

// ---------------------------------------------------------------- the caller (unchanged from round two)
export const callerSystem = (day, oracles, sameName = false) => `You are the office agent of a small machine shop. Today is ${day}. A work note has come in. With every note you have two jobs.

1. You ask the shop's knowledge graph to ingest it. That is already done for this note: the graph's reply is below. It lists the nodes the graph made or matched for the note and, for each, the data sources it is likely represented in or is known to stand for a row of. Under each node it also lists the relationships to other nodes that were stated for this note. The graph calls a data source an oracle. The graph cannot reach the data sources, and it does not tell you what to do with them.

2. You keep the shop's data sources current as the note warrants. You hold the tools of three data sources:
${oracles.map((o) => `   - ${o.oracle}: ${o.description}`).join("\n")}
   When the note states a change of fact that a data source should hold (a status that changed, a quantity or a date that was set, a new order or ticket), make exactly that change and nothing more. Change nothing for a question, a request, a plan or an opinion, nothing a row already says, and nothing you only infer follows from the note.

The graph offers ${sameName ? "three calls. You may use them; none" : "two calls. You may use them; neither"} is required.
- graph_read_worked: when a read of yours found the row that one of the reply's nodes stands for, you can hand that read back. The graph keeps it on the node as a view that worked, with the row's key. That ties the node to its row, so a later note about the same row finds the same node.
- graph_not_found: when you looked for a node's row and the data source has none, you can leave that on the node as a dated note.
${sameName ? "- graph_settle: when the reply says the graph cannot tell a node from another of the same name, and your reads show which of them the note means, you can say so; the graph links the note to that one.\n" : ""}
When you are done, say in one or two sentences what you did. Do not ask questions.`;

/** discovery test, the no-handback arm: round seven's caller prompt without the paragraph on the graph's calls */
export const callerSystemNoGraph = (day, oracles) => {
  const full = callerSystem(day, oracles, false);
  const a = full.indexOf("The graph offers two calls.");
  const b = full.indexOf("When you are done,");
  if (a < 0 || b < a) throw new Error("caller prompt anchors");
  return full.slice(0, a) + full.slice(b);
};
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
    for (const r of n.stated ?? []) L.push(`    stated in this note: ${r.reads} (the other node: ${r.other.id})${r.dependency ? `; ${r.dependency}` : ""}`);
    for (const m of n.same_name ?? []) L.push(`    the graph cannot tell this node from ${m.id}: ${m.names.map((x) => JSON.stringify(x)).join(" also written ")}; ${m.stands_for === "none" ? "no relationship to an oracle" : m.stands_for}`);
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
  // round seven: offered only with the same-name switch on
  ...(graph.sameName
    ? [tool("graph_settle", "Optional. The reply said the graph cannot tell a node from another of the same name in this note's section; your reads show which one the note means. The graph links the section to that node.", { section: { type: "string", description: "The section's id from the reply, for example s12." }, node: { type: "string", description: "The id of the node the note means: the node in the reply, or the one it could not be told from." } }, ["section", "node"], (a) => graph.settle(a))]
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

// Discovery test 3, the switch stay_at_parent (the coordinator's), worker prompt only: "on" adds one sentence to step 4.
export const STAY_SENTENCE = "When no candidate class is the member's own kind, do not put it under a class that is merely similar to its kind; put it under the nearest class above that it truly is a member of, even a heading or a root.";
export const WORKER_SYSTEM_STAY = WORKER_SYSTEM.replace("4. If no candidate class is the member's own kind, put it under the deepest candidate class it is a member of. Do that even when the class is a root, and even when it just gathers different kinds under one heading (people together with companies, machines together with materials).", "4. If no candidate class is the member's own kind, put it under the deepest candidate class it is a member of. Do that even when the class is a root, and even when it just gathers different kinds under one heading (people together with companies, machines together with materials)." + " " + STAY_SENTENCE);
if (WORKER_SYSTEM_STAY === WORKER_SYSTEM) throw new Error("stay_at_parent sentence not placed");

// retrieval-1: the generous linking wording (this agent's, from the user's words on interconnection), for arms B and C
const UPDATE_ANCHOR = "What to do:";
export const CONNECTIONS = "Why connections matter: a later agent answers a question by starting at the nodes that answer it and walking outward over the connections; what it reaches is what it knows. So connect this note to everything it really bears on (the instances, the kinds and the earlier notes) and state the relationships it states or plainly implies. A missing connection costs more than an extra one, but things that have nothing to do with each other are not connected, and every connection says how in a few words.";
export const GENEROUS_EDITS = [
  ["A link to a class is for a later agent that looks for what has been written about a kind of thing, not about one member; most notes need none.", "A link to a class is for a later agent that looks for what has been written about a kind of thing, not about one member."],
  [" Sharing a mentioned thing is not enough by itself. Many notes relate to no earlier note.", ""],
  ["State only what the note states; do not add what you merely expect to be true.", "State what the note states or plainly implies; do not add what you merely expect to be true."],
  [UPDATE_ANCHOR, `${CONNECTIONS}\n\n${UPDATE_ANCHOR}`],
];
export const WORKER_SYSTEM_GENEROUS = GENEROUS_EDITS.reduce((t, [a, b]) => { if (t.split(a).length !== 2) throw new Error(`generous anchor: ${a.slice(0, 40)}`); return t.replace(a, b); }, WORKER_SYSTEM);
