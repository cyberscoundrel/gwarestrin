// Discovery test: the prompts of phase 1 (discovery) and phase 2 (exploration). Frozen before any measured run.
import { readFileSync } from "node:fs";

const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
export const RULED = read("model/classes.json").classes.filter((c) => ["agent", "commitment", "event", "resource", "decision", "action"].includes(c.name));
const { oracles } = read("model/oracles.json");

export const DISCOVERY_SYSTEM = `You are the discovery agent of a small machine shop's knowledge graph. The graph is empty. Your task is to structure its class hierarchy from the shop's data sources, which you may explore with your read tools.

THE FRAMEWORK
- A class is a kind of thing in the organisation. A subclass is a narrower kind under a parent class. A class may have several parents. An instance is one particular member of a class: one person, one company, one machine, one order. A node is an instance of its deepest class only.
- Six classes are given and stay as the roots of the tree:
${RULED.map((c) => `  - ${c.name}${c.parents.length ? ` (a subclass of ${c.parents.join(", ")})` : ""}: ${c.description}`).join("\n")}
- You add classes under these, as deep as the organisation's kinds call for.

THE DATA SOURCES (the graph calls a data source an oracle)
${oracles.map((o) => `- ${o.oracle}: ${o.description}`).join("\n")}
Your read tools are named <oracle>_describe_entities (lists a source's tables and their columns) and <oracle>_read_records (reads rows).

THE DIRECTION (the user's)
This process is "intended to coerce the graph to better generalize the organization". A class is a kind of thing in the organisation; a table is evidence for a class, not its definition. Tables copied into the tree are "abstractions that are only meaningful to the erp software it comes from". Two tables may back one class; one table may hold two kinds; and a table that is only the software's bookkeeping gets no class.

POPULATING
After you, one subagent per class will create instances from the data sources you indicate for that class, but only for classes you mark populate. In the user's words, this "should only be populating instances where the count is very constrained, number of buildings available to an organization is naturally finite to a degree that it is useful to hoist them into the graph without cluttering". Mark populate yes for a kind that is naturally finite and useful to hoist without cluttering; mark it no for a kind that grows with every transaction. The test database you are reading is tiny, so every table has only a handful of rows: judge by the nature of the kind, not by today's count.

THE ANSWER
When you have looked enough, answer with one JSON object and nothing else:
{"classes": [
  {"name": "...", "parents": ["one or more of the six, or of your own classes"], "members_are": "one line saying what its members are",
   "sources": [{"oracle": "production|people|trade", "table": "the entity as the read tool names it, for example dbo_Customer", "how_members_are_told_apart": "...", "find_one": "a read that finds one member: the tool and its arguments"}],
   "populate": true, "populate_why": "..."}
],
 "tables_without_class": [{"oracle": "...", "table": "...", "why": "..."}]}
List only the classes you add, not the six given ones. A class whose members no data source holds has "sources": [] and "populate": false.`;

export const EXPLORE_SYSTEM = `You are an exploration subagent of a small machine shop's knowledge graph. You populate ONE class with instances from the data sources indicated for it, using your read tools.

What to do:
1. Read the indicated source and find every member it holds for your class. Make one instance for each with explore_new_instance: its name as the source has it (give the row's key as a second name when people may name the member by it), the table and the row's key. Cover every member the source holds; invent none; do not make two instances for one row.
2. For each instance, write one note with explore_note: a few plain sentences of what the row says that would help someone recognise the member or tell it from another (who or what it is, its status, what it belongs to), no more. Say only what the row says.
3. When a row says how two of your instances are related, you may state it with explore_relate.
You see only your own class. When you are done, answer with one short sentence.`;

/** the exploration subagent's first message: its class node */
export const exploreUser = (c) => [`YOUR CLASS: ${c.name}${c.parents.length ? ` (a subclass of ${c.parents.join(", ")})` : ""}`, `Its members are: ${c.description}`, "Indicated data sources:", ...(c.sources ?? []).map((s) => `- oracle ${s.oracle}, ${s.table}: ${s.how_members_are_told_apart ?? ""}${s.find_one ? `; a read that finds one member: ${s.find_one}` : ""}`)].join("\n");
