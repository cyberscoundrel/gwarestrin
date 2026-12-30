// Discovery-4: the clue survey (the design is this agent's, not the user's or the coordinator's beyond the brief) and
// the code check of every clue against the sources. No model here.
import { keyColumn } from "../../../test-sql/data.mjs";

export const CLUE_TYPES = ["category", "referenced_by", "vocabulary", "lasting", "crosses_systems", "named_not_held"];
export const surveySystem = (outline, oracles) => `You are the survey agent of a small machine shop's knowledge graph. The graph is empty. Later, a structuring agent will decide the graph's classes from the people's outline of the shop. Before any class is decided, your task is to look in the data sources for facts that show the organization treats something as a kind of thing. A low count does not matter: two or three members can be a kind the organization treats as its own, and a kind with many rows may not matter at all.

THE OUTLINE, written by the people who run the shop:
"""
${outline}
"""

THE DATA SOURCES (the graph calls a data source an oracle)
${oracles.map((o) => `- ${o.oracle}: ${o.description}`).join("\n")}
Your read tools are named <oracle>_describe_entities (lists a source's tables and their columns) and <oracle>_read_records (reads rows).

THE CLUES TO LOOK FOR
- category: a type, status or category column with a few values that the organization uses to sort members;
- referenced_by: which other records point at this one;
- vocabulary: names or descriptions people typed that name a kind (not field names);
- lasting: whether members are still referred to long after they were made, or are gone quickly;
- crosses_systems: the same thing appearing in two sources;
- named_not_held: things the data mentions that have no record of their own.
Cite only what you have read. Propose no classes.

THE ANSWER
When you have looked enough, answer with one JSON object and nothing else:
{"clues": [
  {"id": "c1", "type": "${CLUE_TYPES.join("|")}", "about": "the candidate kind in plain words", "fact": "what the data shows",
   "where": {"oracle": "production|people|trade", "table": "the entity as the read tool names it, for example dbo_Equipment", "column": "the column, or empty",
             "values": ["values or typed texts exactly as they appear"], "keys": ["the key of each record cited"],
             "referenced_by": [{"table": "the entity whose rows point at it", "column": "the pointing column"}],
             "also": [{"oracle": "...", "table": "...", "column": "...", "values": ["..."], "keys": ["..."]}]},
   "read": {"tool": "<oracle>_read_records", "arguments": {"entity": "...", "first": 1000}}}
]}`;

const norm = (v) => String(v ?? "").trim().toLowerCase();
/**
 * Checks one place a clue cites against the rows of every table: { status, notes }. A table that is not the cited
 * oracle's, a column no row has, or cited values or keys none of which is there: contradicted. Values or keys partly
 * there, or nothing concrete cited (no values, keys or referencing column): unverifiable. Otherwise verified.
 * A value is there when a cell (the cited column's, or any cell when no column is cited) equals it, ignoring case, or
 * contains it (three characters or more). A key is there when the table's key column holds it.
 */
export function checkPlace(w, rows, owner) {
  const notes = [];
  const t = String(w?.table ?? "").trim();
  if (!owner[t]) return { status: "contradicted", notes: [`no table ${JSON.stringify(t)}`] };
  if (w.oracle && w.oracle !== owner[t]) return { status: "contradicted", notes: [`${t} is not a table of ${w.oracle}`] };
  const rs = rows[t] ?? [];
  const cols = new Set(rs.flatMap((r) => Object.keys(r)));
  const col = String(w.column ?? "").trim();
  if (col && !cols.has(col)) return { status: "contradicted", notes: [`${t} has no column ${col}`] };
  let concrete = 0;
  let partial = false;
  const values = (Array.isArray(w.values) ? w.values : []).filter((v) => v !== null && v !== undefined && String(v).trim());
  if (values.length) {
    concrete++;
    const cells = rs.flatMap((r) => (col ? [r[col]] : Object.values(r))).map(norm);
    const found = values.filter((v) => { const n = norm(v); return cells.some((c) => c === n || (n.length >= 3 && c.includes(n))); });
    notes.push(`values ${found.length} of ${values.length} found`);
    if (!found.length) return { status: "contradicted", notes };
    if (found.length < values.length) partial = true;
  }
  const keys = (Array.isArray(w.keys) ? w.keys : []).filter((v) => v !== null && v !== undefined && String(v).trim());
  if (keys.length) {
    concrete++;
    const kc = keyColumn(t.replace(/^dbo_/, ""));
    const have = new Set(rs.map((r) => norm(r[kc])));
    const found = keys.filter((k) => have.has(norm(k)));
    notes.push(`keys ${found.length} of ${keys.length} found`);
    if (!found.length) return { status: "contradicted", notes };
    if (found.length < keys.length) partial = true;
  }
  for (const ref of Array.isArray(w.referenced_by) ? w.referenced_by : []) {
    concrete++;
    const rt = String(ref?.table ?? "").trim();
    const rc = String(ref?.column ?? "").trim();
    if (!owner[rt]) return { status: "contradicted", notes: [...notes, `referencing table ${JSON.stringify(rt)} does not exist`] };
    const rcols = new Set((rows[rt] ?? []).flatMap((r) => Object.keys(r)));
    if (!rcols.has(rc)) return { status: "contradicted", notes: [...notes, `${rt} has no column ${JSON.stringify(rc)}`] };
    if (keys.length) {
      const pointed = new Set((rows[rt] ?? []).map((r) => norm(r[rc])));
      const hit = keys.filter((k) => pointed.has(norm(k)));
      notes.push(`${rt}.${rc} points at ${hit.length} of ${keys.length} cited keys`);
      if (!hit.length) partial = true;
    }
  }
  if (!concrete) return { status: "unverifiable", notes: [...notes, "nothing concrete cited"] };
  return { status: partial ? "unverifiable" : "verified", notes };
}
export function checkClue(c, rows, owner) {
  const places = [c?.where, ...(Array.isArray(c?.where?.also) ? c.where.also : [])].filter(Boolean);
  if (!places.length) return { status: "unverifiable", notes: ["no where"] };
  const res = places.map((w) => checkPlace(w, rows, owner));
  const status = res.some((r) => r.status === "contradicted") ? "contradicted" : res.every((r) => r.status === "verified") ? "verified" : "unverifiable";
  return { status, notes: res.flatMap((r) => r.notes) };
}
/** the clues as the structuring agent sees them: contradicted ones dropped, unverifiable ones marked */
export function cluesBlock(checked) {
  const kept = checked.filter((c) => c.check.status !== "contradicted");
  return `THE CLUES a survey of the data sources found before any class was decided (each checked against the sources by code; "unverified" means the code could not confirm it):\n${kept.map((c) => `- ${c.id} [${c.type}${c.check.status === "verified" ? "" : ", unverified"}] about ${JSON.stringify(c.about)}: ${c.fact} (where: ${c.where?.oracle ?? "?"} ${c.where?.table ?? "?"}${c.where?.column ? `.${c.where.column}` : ""}${(c.where?.values ?? []).length ? ` values ${JSON.stringify(c.where.values).slice(0, 200)}` : ""}${(c.where?.keys ?? []).length ? ` keys ${JSON.stringify(c.where.keys).slice(0, 200)}` : ""})`).join("\n")}`;
}
