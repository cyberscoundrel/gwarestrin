// Discovery test 3: the prompts of discovery and exploration, unchanged from discovery test 2 except that the outline is
// one of three (--outline full|half|bare on the command line, or DISC_OUTLINE): outline-full.md is discovery-2's
// outline.md unchanged; outline-half.md is it with the lines Stations, Shop equipment, Customer orders, Maintenance work
// and Problems removed; outline-bare.md is the four headings, one sentence each, as the coordinator gave them.
// Frozen before any measured run.
// Discovery test 2: the prompts of phase 1 (discovery from the outline) and phase 2 (exploration). Frozen before any
// measured run. The outline (outline.md) is the coordinator's draft, saved verbatim.
import { readFileSync } from "node:fs";

const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const argOutline = (() => { const i = process.argv.indexOf("--outline"); return i > 0 ? process.argv[i + 1] : process.env.DISC_OUTLINE ?? null; })();
export const OUTLINES = ["full", "half", "bare"];
export const outlineText = (name) => readFileSync(new URL(`./outline-${name}.md`, import.meta.url), "utf8").trim();
export const RULED = read("model/classes.json").classes.filter((c) => ["agent", "commitment", "event", "resource", "decision", "action"].includes(c.name));
const { oracles } = read("model/oracles.json");
const compact = (s) => String(s ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "");
/** the full outline's twelve lines: the label as written, whether it is in the graph from the start, the source key, and
 * the kinds (the full outline's lines) it covers. The kinds are the cohesion key's. */
export const FULL_LINES = [
  { id: "people", label: "Our people", populate: true, key: ["dbo_Employee"] },
  { id: "companies", label: "Companies we deal with", populate: true, key: ["dbo_Customer", "dbo_Vendor"] },
  { id: "stations", label: "Stations", populate: true, key: ["dbo_Work_Center"] },
  { id: "equipment", label: "Shop equipment", populate: true, key: ["dbo_Equipment"] },
  { id: "material", label: "Material and parts", populate: true, key: ["dbo_Material"] },
  { id: "jobs", label: "Jobs", populate: false, key: ["dbo_Job"] },
  { id: "customer_orders", label: "Customer orders", populate: false, key: ["dbo_Sales_Order"] },
  { id: "purchases", label: "Purchases", populate: false, key: ["dbo_Purchase_Order"] },
  { id: "maintenance", label: "Maintenance work", populate: false, key: ["dbo_Maintenance"] },
  { id: "work_done", label: "Work done", populate: false, key: ["dbo_Job_Operation", "dbo_Time_Punch"] },
  { id: "problems", label: "Problems", populate: false, key: [] },
  { id: "decisions", label: "Decisions", populate: false, key: [] },
].map((l) => ({ ...l, covers: [l.id], heading: false }));
export const KINDS = FULL_LINES.map((l) => l.id);
const HALF_CUT = ["stations", "equipment", "customer_orders", "maintenance", "problems"];
const BARE_LINES = [
  { id: "agents", label: "Who we deal with (agents)", populate: true, key: ["dbo_Employee", "dbo_Customer", "dbo_Vendor"], covers: ["people", "companies"] },
  { id: "resources", label: "What we work with (resources)", populate: true, key: ["dbo_Work_Center", "dbo_Equipment", "dbo_Material"], covers: ["stations", "equipment", "material"] },
  { id: "commitments", label: "What has been promised (commitments)", populate: false, key: ["dbo_Job", "dbo_Sales_Order", "dbo_Purchase_Order", "dbo_Maintenance"], covers: ["jobs", "customer_orders", "purchases", "maintenance"] },
  { id: "events", label: "What happened (events)", populate: false, key: ["dbo_Job_Operation", "dbo_Time_Punch"], covers: ["work_done", "problems", "decisions"] },
].map((l) => ({ ...l, heading: true }));
export const LINES_OF = { full: FULL_LINES, half: FULL_LINES.filter((l) => !HALF_CUT.includes(l.id)), bare: BARE_LINES };
/** the kinds (full-outline lines) an outline has a line of its own for; bare has none */
export const kindsHad = (name) => LINES_OF[name].filter((l) => !l.heading).map((l) => l.id);
/** an answer's outline_line, matched to a line of the outline: the same label (compact, with or without its bracket), a
 * label the answer's text starts with, or (eight characters or more) the start of a label */
export const lineIn = (lines, text) => {
  const c = compact(text);
  if (!c) return null;
  // departure after the freeze: a heading line is also named by the word in its bracket ("agents"); bare pass 1 did so
  const forms = (l) => [compact(l.label), compact(l.label.replace(/\(.*?\)/g, "")), ...(l.heading ? [compact((/\((.*?)\)/.exec(l.label) ?? [])[1])].filter(Boolean) : [])];
  return lines.find((l) => forms(l).includes(c)) ?? lines.find((l) => forms(l).some((f) => c.startsWith(f))) ?? (c.length >= 8 ? lines.find((l) => forms(l).some((f) => f.startsWith(c))) : null) ?? null;
};
export const OUTLINE_NAME = argOutline;
if (OUTLINE_NAME !== null && !OUTLINES.includes(OUTLINE_NAME)) throw new Error("--outline full|half|bare");
export const OUTLINE = OUTLINE_NAME ? outlineText(OUTLINE_NAME) : null;
export const LINES = OUTLINE_NAME ? LINES_OF[OUTLINE_NAME] : null;
export const lineOf = (text) => lineIn(LINES, text);

export const discoverySystem = (OUTLINE) => `You are the discovery agent of a small machine shop's knowledge graph. The graph is empty. Your task is to turn the people's outline of the shop into the graph's classes, and to map each class to the data sources that hold its members. You may explore the data sources with your read tools.

THE FRAMEWORK
- A class is a kind of thing in the organisation. A subclass is a narrower kind under a parent class. A class may have several parents. An instance is one particular member of a class. A node is an instance of its deepest class only.
- Six classes are given and stay as the roots and their two subclasses:
${RULED.map((c) => `  - ${c.name}${c.parents.length ? ` (a subclass of ${c.parents.join(", ")})` : ""}: ${c.description}`).join("\n")}

THE OUTLINE, written by the people who run the shop:
"""
${OUTLINE}
"""

THE DATA SOURCES (the graph calls a data source an oracle)
${oracles.map((o) => `- ${o.oracle}: ${o.description}`).join("\n")}
Your read tools are named <oracle>_describe_entities (lists a source's tables and their columns) and <oracle>_read_records (reads rows).

THE DIRECTION (the user's)
This process is "intended to coerce the graph to better generalize the organization". A class is a kind of thing in the organisation; a table is evidence for a class, not its definition. Tables copied into the tree are "abstractions that are only meaningful to the erp software it comes from": never name or shape a class after a table, a column or a record type.

WHAT TO DO
1. Make one class for each kind the outline lists, under the framework class its heading names (agents under agent, resources under resource, commitments under commitment, events under event; a kind may sit under a framework subclass such as decision or action where that is the kind). Make a subclass under an outline kind only where the outline itself names the narrower kinds (for example customers and vendors under companies).
2. For each class, say which outline line it comes from, and map it to the data sources: which oracle and table hold its members, and A READ THAT LISTS EVERY MEMBER of the class (a read_records call with its arguments; filter it if the table also holds rows that are not members). A kind the outline says no system holds gets no source.
3. Give each class the populate mark its outline line states: "In the graph from the start" is true; "Leave in our systems" and "No system holds these" are false. Do not judge this yourself.
4. Anything you find in the data sources that the outline lacks is NOT a class: return it as a proposal, with its reason and what you found.

THE ANSWER
When you have looked enough, answer with one JSON object and nothing else:
{"classes": [
  {"name": "...", "outline_line": "the outline line's label as written, for example Our people", "parents": ["..."], "members_are": "one line saying what its members are",
   "populate": true,
   "sources": [{"oracle": "production|people|trade", "table": "the entity as the read tool names it, for example dbo_Customer", "list_all": {"tool": "<oracle>_read_records", "arguments": {"entity": "...", "first": 1000}}}]}
],
 "proposals": [{"name": "...", "why": "...", "found": "what in the data sources suggests it"}]}`;
export const DISCOVERY_SYSTEM = OUTLINE ? discoverySystem(OUTLINE) : null;

export const EXPLORE_SYSTEM = `You are an exploration subagent of a small machine shop's knowledge graph. You populate ONE class with instances from the data sources indicated for it, using your read tools.

What to do:
1. Run the class's list read (given below) to see every member the source holds for your class. Make one instance for each with explore_new_instance: its name as the source has it (give the row's key as a second name when people may name the member by it), the table and the row's key. Cover every member the source holds; invent none; do not make two instances for one row.
2. For each instance, write one note with explore_note: a few plain sentences of what the row says that would help someone recognise the member or tell it from another (who or what it is, its status, what it belongs to), no more. Say only what the row says.
3. When a row says how two of your instances are related, you may state it with explore_relate.
You see only your own class. When you are done, answer with one short sentence.`;

export const COMPLETENESS = (rows) => `The class's list read returns ${rows.length} row${rows.length === 1 ? "" : "s"} that have no instance yet: ${rows.map((r) => `${r.table} ${r.key}`).join("; ")}. Make an instance and a note for each that is a member of your class; if one is not a member, say why. Then answer with one short sentence.`;

/** the exploration subagent's first message: its class node */
export const exploreUser = (c) => [`YOUR CLASS: ${c.name}${c.parents.length ? ` (a subclass of ${c.parents.join(", ")})` : ""}`, `Its members are: ${c.description}`, "Indicated data sources and the read that lists every member:", ...(c.sources ?? []).map((s) => `- oracle ${s.oracle}, ${s.table}: ${s.list_all ? `${s.list_all.tool} ${JSON.stringify(s.list_all.arguments ?? {})}` : "(no list read given)"}`)].join("\n");
