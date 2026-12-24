/**
 * A filing worker's own tools: look names and rows up, link its note to instances, classes and earlier notes, make the
 * instances the graph lacks, state relationships, and change what the note makes out of date (filing.js, connections.js).
 * It asks nobody, writes to no data source, and makes or changes no class (R5, R7). What it reads is its audience's
 * (worker-audience.js), from its job, never from the model; what it writes goes through the write guard.
 */
import { z } from "zod";
import { createInstance, describeSourceFor, findText, jobContext, liveEnv, relateSection, resolveName, sectionKey } from "./filing.js";
import { resolveSectionRef, shortSectionId } from "./model/brief.js";
import { addClass, linkNote, linkSectionToClass, relate, replaceRelationship, updateNote, workerListNotes, workerReadNote, workerSearchNotes } from "./connections.js";

const reply = (v) => ({ content: [{ type: "text", text: JSON.stringify(v) }] });
// a section is named by its short id from the brief (s1, s2 ...) or its record id; models also send "1", "§1",
// "Section #1:23" or the piece's text itself, so the field takes any string and is resolved before anything else
// (resolveSectionRef), and only then checked as one of the worker's own sections (filing.js ownSection)
const SECTION_HINT = "the section's id from your brief (s1, s2 …), not its text";
const sectionId = z.string().max(5000).optional().describe(SECTION_HINT);
/** find_rows (I-40): a worker's and a class-tree agent's search of a source table, graph-rag doing the text match */
export const FIND_ROWS_HELP = `Find rows of a source table, read-only: text is words that must all appear in a row (any case; in
columns, or in every column when none are named); where narrows by equal values ({ "Status": "Active",
"Job": 3260356 }). Use this, not a filter with contains or startswith, which the source doesn't take.
An unknown table or column is refused with the real ones. More rows: call again with offset: next_offset.`;
/** describe_source (I-59): what a source holds, read as the agent's audience, in place of the source's own tools */
export const DESCRIBE_SOURCE_HELP = `What a connected source holds, read-only: with no table, the tables of each source you may read;
with table ("system:table", like mssql:dbo_Job), its key, its columns and their types, how many rows, the values of
each column that holds only a few (a status, a type), and a few rows. Then find_rows to look rows up.`;
export const DESCRIBE_SOURCE_ARGS = {
  table: z.string().max(200).optional().describe('"system:table", or a system alone, or nothing for every source'),
  sample: z.number().int().min(0).max(10).optional(),
};
export const FIND_ROWS_ARGS = {
  table: z.string().min(1).max(200).describe('"system:table", like mssql:dbo_Customer'),
  text: z.string().max(200).optional(),
  columns: z.array(z.string().max(80)).max(30).optional(),
  where: z.record(z.union([z.string().max(300), z.number(), z.boolean()])).optional(),
  select: z.array(z.string().max(80)).max(30).optional(),
  first: z.number().int().min(1).max(50).optional(),
  offset: z.number().int().min(0).max(5000).optional(),
};

/** find_rows and describe_source for the agents that build and fill the class tree (role master): they read with no audience */
export function registerSourceTools(server, { identity }) {
  const run = (fn) => async (args) => reply(await fn(await withTables(args), identity, await liveEnv(), { orchestrator: true }));
  server.tool("find_rows", FIND_ROWS_HELP, FIND_ROWS_ARGS, run(findText));
  server.tool("describe_source", DESCRIBE_SOURCE_HELP, DESCRIBE_SOURCE_ARGS, run(describeSourceFor));
}

/** the tools of a worker thread, registered on the MCP server built for that identity (see createServer) */
export function registerWorkerTools(server, { identity, need }) {
  // section: true resolves args.section to the record id the worker means, or refuses with its sections' ids and headings
  // tables: bare table names in table/key resolved to system:table (withTables)
  const run = (fn, cap, section = false, { tables = false } = {}) => async (args) => {
    need(cap);
    const env = await liveEnv();
    let a = section ? await withSection(args, identity, env) : args;
    if (tables) a = await withTables(a);
    return reply(await fn(a, identity, env));
  };
  server.tool(
    "resolve_name",
    `Look a name up, read-only: the instances your audience can see by that name, and, given a table
("system:table") and a column, the source rows whose column holds it (at most five).`,
    { name: z.string().min(1).max(200), table: z.string().max(200).optional(), column: z.string().max(80).optional() },
    run(resolveName, "read", false, { tables: true }),
  );
  server.tool("find_rows", FIND_ROWS_HELP, FIND_ROWS_ARGS, run(findText, "read", false, { tables: true }));
  server.tool("describe_source", DESCRIBE_SOURCE_HELP, DESCRIBE_SOURCE_ARGS, run(describeSourceFor, "read", false, { tables: true }));
  server.tool(
    "create_instance",
    `Make a lasting individual (a person, a machine, a customer, a building) as an instance of an
existing class, with its source key when a source holds it; the section then relates to it. One that
already holds the key, or has that name under that class, is reused. A class whose rows stay in the
source refuses: store the key on the section instead.`,
    { section: sectionId, name: z.string().min(1).max(120), class: z.string().min(1).max(80), key: z.string().max(300).optional() },
    run(createInstance, "write", true),
  );
  server.tool(
    "relate_section",
    `Link one of your sections to an instance your audience can see (by id), or to a class when the note says something
about a kind as a whole (by name; words: the note's own words for the kind, when no class names it).`,
    {
      section: sectionId,
      instance: z.string().min(2).max(200).optional().describe("the instance's id (#12:3); a name is taken when exactly one instance you see has it"),
      class: z.string().min(1).max(80).optional().describe("a class name, instead of an instance"),
      words: z.string().max(80).optional().describe("only with a class: the note's own words for the kind"),
      role: z.string().max(40).optional(),
    },
    run((a, i, e) => (a.class && !a.instance ? linkSectionToClass(a, i, e) : relateSection(a, i, e)), "write", true),
  );
  // ---- December: classes, relationships, earlier notes and updating (connections.js) ----
  const END = z.string().min(1).max(200).describe('an instance id (#12:3), a class name, or "this note"');
  const DEP = z.enum(["none", "a depends on b", "b depends on a"]).describe("whether one cannot go ahead, be done or be delivered without the other, as the note states it; otherwise none");
  server.tool(
    "add_class",
    "Add a class to an instance already in the graph that the note shows is also a member of it. A class below one it has moves it down; one above is already implied.",
    { section: sectionId, instance: z.string().min(2).max(200), class: z.string().min(1).max(80) },
    run(addClass, "write", true),
  );
  server.tool(
    "relate",
    `State how two things are related, as this note states or plainly implies it: two instances, an instance and a
class, or this note and an instance or a class. how reads "a ... b" ("is a job for", "is supplied by"). A dependency
(one cannot go ahead without the other) is stated with it.`,
    { section: sectionId, a: END, b: END, how: z.string().min(1).max(80), dependency: DEP },
    run(relate, "write", true),
  );
  server.tool(
    "replace_relationship",
    "Replace a relationship this note makes out of date: the new one stands, the old one is kept as history, marked replaced. Its id is in open_node's connections.",
    { section: sectionId, relationship: z.string().min(3).max(40), a: END, b: END, how: z.string().min(1).max(80), dependency: DEP },
    run(replaceRelationship, "write", true),
  );
  server.tool(
    "search_notes",
    "Look for earlier notes your audience sees whose title or text holds the words. Up to 10, best first, each with its id and first line.",
    { text: z.string().min(1).max(300) },
    run(workerSearchNotes, "read"),
  );
  server.tool("read_note", "Read one earlier note in full (its current text), with its connections.", { note: z.string().min(2).max(40) }, run(workerReadNote, "read"));
  server.tool("list_notes", "List every note on an instance, newest first, with its current text.", { instance: z.string().min(2).max(40) }, run(workerListNotes, "read"));
  server.tool(
    "link_note",
    "Link this note to an earlier note it bears on, saying how in a few words: follows up, corrects, answers, same matter, or your own.",
    { section: sectionId, note: z.string().min(2).max(40), how: z.string().min(1).max(80) },
    run(linkNote, "write", true),
  );
  server.tool(
    "update_note",
    `Change an earlier note this note makes out of date: give its whole new text, with only the out-of-date part changed.
The previous version is kept behind it with this note's id, and the two notes are linked. Do not change a note that still holds.`,
    { section: sectionId, note: z.string().min(2).max(40), text: z.string().min(1).max(4000) },
    run(updateNote, "write", true),
  );
  server.tool(
    "section_key",
    "Store a transactional row's key on a section (an order line, an operation, a time punch): the row stays in the source, with no node.",
    { section: sectionId, key: z.string().min(5).max(300) },
    run(sectionKey, "write", true),
  );
}

/** the tools a filing worker has */
export const WORKER_TOOLS = ["resolve_name", "find_rows", "describe_source", "create_instance", "relate_section", "add_class", "relate", "replace_relationship", "search_notes", "read_note", "list_notes", "link_note", "update_note", "section_key"];

/**
 * The section a worker meant, as its record id, before the tool runs: its short id, record id, number or a value
 * with "Section " or "§" in front; with one section in the brief, a missing or unmatched value is that one. A
 * section that matches none is refused with the worker's own sections, each by id and heading.
 */
async function withSection(args, identity, env) {
  const given = args.section;
  const ctx = await jobContext(identity, env.db);
  if (!ctx) return args; // not a filing thread: the tool's own refusal says so
  const rid = resolveSectionRef(given, ctx.sections);
  if (rid) return { ...args, section: rid };
  const rows = await env.db.adbQuery(`SELECT @rid AS rid, heading, text_identity FROM [${ctx.sections.join(",")}]`).catch(() => []);
  const label = new Map(rows.map((r) => [String(r.rid), r.heading || String(r.text_identity ?? "").slice(0, 60)]));
  const ids = ctx.sections.map((r, i) => `${shortSectionId(i)} (${r})${label.get(r) ? `: ${label.get(r)}` : ""}`).join("; ");
  throw Object.assign(new Error(`section "${String(given ?? "").slice(0, 60)}" isn't one of yours. section is ${SECTION_HINT}. Yours: ${ids}`), { refused: true });
}

/**
 * A bare table name where system:table is wanted: in `table`, and as the table of a `key` with no system
 * ("dbo_Job:4471"). The one declared source that has the table (classes.js qualifyTable), or refused with the form.
 */
export async function withTables(args) {
  const { qualifyTable } = await import("./classes.js");
  const out = { ...args };
  try {
    // a system named alone (describe_source's "mssql") stays as it is
    const systemsNow = async () => Object.keys(await (await import("./sources.js")).loadSources().catch(() => ({})));
    if (typeof out.table === "string" && out.table.trim() && !out.table.includes(":") && !(await systemsNow()).includes(out.table.trim())) out.table = await qualifyTable(out.table, { field: "table" });
    if (typeof out.key === "string") {
      const parts = out.key.trim().split(":");
      if (parts.length === 2 && parts[0] && parts[1]) {
        const { loadSources } = await import("./sources.js");
        const systems = Object.keys(await loadSources().catch(() => ({})));
        if (!systems.includes(parts[0])) out.key = `${await qualifyTable(parts[0], { field: "key" })}:${parts[1]}`;
      }
    }
  } catch (e) {
    throw Object.assign(new Error(String(e?.message ?? e)), { refused: true });
  }
  return out;
}
