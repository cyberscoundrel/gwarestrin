/**
 * A worker thread's own tools: filing a record piece by piece (filing.js). Each piece ends in one outcome on record,
 * Filed, Proposed, Held or Kept (R2); which of Filed and Proposed is the code's call from the class map and the
 * recorder's standing, never the worker's (R11). The worker decides low-stakes matters itself (relating to existing
 * instances, keeping, asking the recorder) and requests the rest of the orchestrator: a class no existing one fits,
 * a conflict with a source (R10, R11). It ends with its account of what it did (R10).
 *
 * Every tool reads and writes only within the worker's audience: the home of its sections, from its job, never
 * from the model (R7, R11). No tool makes or changes a class (R5, R7).
 *
 * The filing stream owns this module.
 */
import { z } from "zod";
import { worker } from "./worker-pool.js";
import { createInstance, describeSourceFor, findText, giveAccount, holdPiece, jobContext, keepPiece, liveEnv, relateSection, requestOrchestrator, resolveName, sectionKey, stateDependency } from "./filing.js";
import { REQUEST_KINDS } from "./model/filing.js";
import { resolveEntryRef, resolveSectionRef, shortSectionId } from "./model/brief.js";
import { addClass, linkNote, linkSectionToClass, relate, replaceRelationship, updateNote, workerListNotes, workerReadNote, workerSearchNotes } from "./connections.js";

/** a worker writes no entries: the record is on record as its person put it */
export async function workerUpsert() {
  throw new Error("A worker writes no entries: the record is on record as its person put it. Hold or keep its pieces (graph-rag_hold_piece, graph-rag_keep_piece) and link them (graph-rag_relate_section, graph-rag_relate).");
}

const reply = (v) => ({ content: [{ type: "text", text: JSON.stringify(v) }] });
// a section is named by its short id from the brief (s1, s2 ...) or its record id; models also send "1", "§1",
// "Section #1:23" or the piece's text itself, so the field takes any string and is resolved before anything else
// (resolveSectionRef), and only then checked as one of the worker's own sections (filing.js ownSection)
const SECTION_HINT = "the section's id from your brief (s1, s2 …), not its text";
const sectionId = z.string().max(5000).optional().describe(SECTION_HINT);
const pieceText = z.string().min(3).max(1000);
// re-filing (I-41): offered only to a worker with something to re-file (identity.refiling, set per request from
// filing.js refileOffered); a first-time filing has no such argument, and one sent anyway is dropped by the schema
const REFILES = z.string().max(80).optional().describe("only when you re-file: the entry id your brief or the answer named");
const refileArg = (identity) => (identity?.refiling ? { refiles: REFILES } : {});

/** find_rows (I-40): the worker's and the orchestrator's search of a source table, graph-rag doing the text match */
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

/** the tools of a worker thread, registered on the MCP server built for that identity (see createServer) */
export function registerWorkerTools(server, { identity, need }) {
  const refiles = refileArg(identity);
  // section: "required" or "optional" resolves args.section to the record id the worker means, or refuses with
  // its sections' ids and headings
  // tables: bare table names in table/key resolved to system:table (withTables); every result naming an entry carries
  // its handle (e1, e2 ...) beside the id, which give_account takes back
  const run = (fn, cap, section = null, { tables = false } = {}) => async (args) => {
    need(cap);
    const env = await liveEnv();
    let a = section ? await withSection(args, identity, env, section === "optional") : args;
    if (tables) a = await withTables(a);
    return reply(await withEntryHandle(await fn(a, identity, env), identity, env));
  };
  server.tool(
    "resolve_name",
    `Look a name up, read-only: the instances your audience can see by that name, and, given a table
("system:table") and a column, the source rows whose column holds it (at most five).`,
    { name: z.string().min(1).max(200), table: z.string().max(200).optional(), column: z.string().max(80).optional() },
    run(resolveName, "read", null, { tables: true }),
  );
  server.tool("find_rows", FIND_ROWS_HELP, FIND_ROWS_ARGS, run(findText, "read", null, { tables: true }));
  server.tool("describe_source", DESCRIBE_SOURCE_HELP, DESCRIBE_SOURCE_ARGS, run(describeSourceFor, "read", null, { tables: true }));
  // December: no file_to_source. "the workers should not write to data sources": a worker never reaches a source
  // write (filing.js keeps the source write for nothing; no worker tool imports it). A piece a source should hold is Held or Kept.
  server.tool(
    "hold_piece",
    `Hold a piece a source should hold when it's unclear which record it means: nothing is written, and
your question goes to whoever put the record on record. Name the row's key, or its table, or a class
with a table.`,
    { section: sectionId, piece: pieceText, question: z.string().min(8).max(1000), class: z.string().max(80).optional(), key: z.string().max(300).optional(), table: z.string().max(200).optional(), ...refiles },
    run(holdPiece, "write", "required", { tables: true }),
  );
  server.tool(
    "keep_piece",
    `Keep a piece no system holds: the document is its source, linked to the instances it is about (by
id, at least one). Nothing Kept is deleted; it is re-filed when a fitting class or source appears.`,
    { section: sectionId, piece: pieceText, instances: z.array(z.string().max(200)).min(1).max(20), ...refiles },
    run(keepPiece, "write", "required"),
  );
  server.tool(
    "create_instance",
    `Make a lasting individual (a person, a machine, a customer, a building) as an instance of an
existing class, with its source key when a source holds it; the section then relates to it. One that
already holds the key, or has that name under that class, is reused. A class whose rows stay in the
source refuses: store the key on the section instead.`,
    { section: sectionId, name: z.string().min(1).max(120), class: z.string().min(1).max(80), key: z.string().max(300).optional() },
    run(createInstance, "write", "required"),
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
    run((a, i, e) => (a.class && !a.instance ? linkSectionToClass(a, i, e) : relateSection(a, i, e)), "write", "required"),
  );
  // ---- December: classes, relationships, earlier notes and updating (connections.js) ----
  const END = z.string().min(1).max(200).describe('an instance id (#12:3), a class name, or "this note"');
  const DEP = z.enum(["none", "a depends on b", "b depends on a"]).describe("whether one cannot go ahead, be done or be delivered without the other, as the note states it; otherwise none");
  server.tool(
    "add_class",
    "Add a class to an instance already in the graph that the note shows is also a member of it. A class below one it has moves it down; one above is already implied.",
    { section: sectionId, instance: z.string().min(2).max(200), class: z.string().min(1).max(80) },
    run(addClass, "write", "required"),
  );
  server.tool(
    "relate",
    `State how two things are related, as this note states or plainly implies it: two instances, an instance and a
class, or this note and an instance or a class. how reads "a ... b" ("is a job for", "is supplied by"). A dependency
(one cannot go ahead without the other) is stated with it.`,
    { section: sectionId, a: END, b: END, how: z.string().min(1).max(80), dependency: DEP },
    run(relate, "write", "required"),
  );
  server.tool(
    "replace_relationship",
    "Replace a relationship this note makes out of date: the new one stands, the old one is kept as history, marked replaced. Its id is in open_node's connections.",
    { section: sectionId, relationship: z.string().min(3).max(40), a: END, b: END, how: z.string().min(1).max(80), dependency: DEP },
    run(replaceRelationship, "write", "required"),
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
    run(linkNote, "write", "required"),
  );
  server.tool(
    "update_note",
    `Change an earlier note this note makes out of date: give its whole new text, with only the out-of-date part changed.
The previous version is kept behind it with this note's id, and the two notes are linked. Do not change a note that still holds.`,
    { section: sectionId, note: z.string().min(2).max(40), text: z.string().min(1).max(4000) },
    run(updateNote, "write", "required"),
  );
  server.tool(
    "section_key",
    "Store a transactional row's key on a section (an order line, an operation, a time punch): the row stays in the source, with no node.",
    { section: sectionId, key: z.string().min(5).max(300) },
    run(sectionKey, "write", "required"),
  );
  server.tool(
    "state_dependency",
    `State that one instance depends on another (from depends on to): each end an instance id or a row's
key (a row earns its node this way). stated_as "record" when the record says so, "agent" when it's
your reading.`,
    { section: sectionId, from: z.string().min(3).max(300), to: z.string().min(3).max(300), stated_as: z.enum(["record", "agent"]), note: z.string().max(600).optional(), valid_from: z.string().max(40).optional(), valid_until: z.string().max(40).optional() },
    run(stateDependency, "write", "required"),
  );
  // only with an orchestrator to answer it: December runs none (worker-pool.js withoutMaster)
  if (worker.pool.master) server.tool(
    "request",
    `Ask the orchestrator instead of resolving something that isn't low stakes: kind "class" when no
existing class fits a piece (say what the piece is and which parents you'd suggest), "conflict" for a
conflict with a source, "other" for anything else you won't settle alone. Keep requests few. Don't file
that piece yourself: carry on with the others; you're resumed with the answer.`,
    { kind: z.enum(REQUEST_KINDS), question: z.string().min(8).max(1000), section: sectionId, suggestion: z.string().max(600).optional() },
    run(requestOrchestrator, "write", "optional"),
  );
  server.tool(
    "give_account",
    `Your account of what you did: for each filing-log entry you wrote (by its handle, e1, e2 …, or its id), what you did in a
sentence. Every entry needs one before you're done (a filed piece has the one you gave with it; give it
again to correct it).`,
    { pieces: z.array(z.object({ entry: z.string().max(2000).describe("the entry's handle (e1, e2 …) or id, as your filing tools gave it"), said: z.string().min(3).max(2000) })).max(100), summary: z.string().max(2000).optional() },
    async (args) => {
      need("write");
      const env = await liveEnv();
      return reply(await giveAccount(await withEntries(args, identity, env), identity, env));
    },
  );
}

/** for tests and the integrator: the tools a worker has now, and the ones earlier designs had */
export const WORKER_TOOLS = ["resolve_name", "find_rows", "describe_source", "hold_piece", "keep_piece", "create_instance", "relate_section", "section_key", "state_dependency", "give_account", "add_class", "relate", "replace_relationship", "search_notes", "read_note", "list_notes", "link_note", "update_note"];
export const REMOVED_WORKER_TOOLS = [
  // December: "the workers should not write to data sources"
  "file_to_source",
  // asking the admin: Held pieces ask the recorder, and requests go to the orchestrator (R2, R10)
  "raise_question",
  // the claim-shaped reconciliation (R2: atomic claims go)
  "confirm_claim",
  "record_conflict",
  "resolve_subject",
  "mark_need_met",
  "enter_data",
  // the note-reading job before it
  "link_things",
  "relate_things",
  "queue_followup",
  "unlink_things",
  "delete_thing",
  "merge_things",
  "merge_entries",
  "unrelate_things",
  "delete_entry",
  "rename_thing",
  "update_entry",
];

/**
 * The section a worker meant, as its record id, before the tool runs: its short id, record id, number or a value
 * with "Section " or "§" in front; with one section in the brief, a missing or unmatched value is that one. A
 * section that matches none is refused with the worker's own sections, each by id and heading.
 */
async function withSection(args, identity, env, optional) {
  const given = args.section;
  if (optional && (given === undefined || given === null || String(given).trim() === "")) {
    const { section: _, ...rest } = args;
    return rest;
  }
  const ctx = await jobContext(identity, env.db);
  if (!ctx) return args; // not a filing thread: the tool's own refusal says so
  const rid = resolveSectionRef(given, ctx.sections);
  if (rid) return { ...args, section: rid };
  const rows = await env.db.adbQuery(`SELECT @rid AS rid, heading, text_identity FROM [${ctx.sections.join(",")}]`).catch(() => []);
  const label = new Map(rows.map((r) => [String(r.rid), r.heading || String(r.text_identity ?? "").slice(0, 60)]));
  const ids = ctx.sections.map((r, i) => `${shortSectionId(i)} (${r})${label.get(r) ? `: ${label.get(r)}` : ""}`).join("; ");
  throw Object.assign(new Error(`section "${String(given ?? "").slice(0, 60)}" isn't one of yours. section is ${SECTION_HINT}. Yours: ${ids}`), { refused: true });
}

/** a worker's own entries in the order it wrote them: its handles e1, e2 ... */
async function ownEntries(identity, env) {
  const ctx = await jobContext(identity, env.db);
  if (!ctx) return [];
  return (await env.store.entries({ worker: ctx.job })).sort((a, b) => String(a.at).localeCompare(String(b.at)) || String(a.id).localeCompare(String(b.id)));
}
const entryHandle = (i) => `e${i + 1}`;

/** a filing tool's answer naming an entry, with that entry's handle beside its id */
async function withEntryHandle(result, identity, env) {
  if (!result || typeof result.entry !== "string") return result;
  const i = (await ownEntries(identity, env)).findIndex((e) => e.id === result.entry);
  return i >= 0 ? { ...result, handle: entryHandle(i) } : result;
}

/**
 * give_account's entries as ids: each by its handle (e3, 3) or id; with one entry, any value means it. Anything
 * else (a key, a section, another worker's entry) is refused with the worker's own entries, each with a line.
 */
async function withEntries(args, identity, env) {
  const list = await ownEntries(identity, env);
  const ids = list.map((e) => e.id);
  const resolve = (v) => resolveEntryRef(v, ids);
  const pieces = [];
  for (const p of args.pieces ?? []) {
    const id = resolve(p.entry);
    if (!id) {
      const yours = list.length ? list.map((e, i) => `${entryHandle(i)} (${e.outcome}, ${String(e.piece ?? "").slice(0, 60)})`).join("; ") : "none yet";
      throw Object.assign(new Error(`entry "${String(p.entry ?? "").slice(0, 60)}" isn't one of yours: give each entry's handle (e1, e2 …) or id, as your filing tools gave it. Yours: ${yours}`), { refused: true });
    }
    pieces.push({ ...p, entry: id });
  }
  return { ...args, pieces };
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
