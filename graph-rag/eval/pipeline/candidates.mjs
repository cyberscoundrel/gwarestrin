// Step 2 of the write pipeline: find candidates, in code only. For one piece of a note, search the source tables and
// the graph for every name, number and id in it, and return a shortlist: the rows and existing graph nodes the piece
// may mean, grouped by the words that found them, with the shapes of the tables involved. No model is called here.
//
// How the search works (all of it the builder's choice, none of it ruled):
//   key    a row whose key is in the piece (a number as a number, text as a run of words, any case)
//   cell   a row with a whole cell of its own in the piece (a name: "John Henry Foster"); never a cell of a column
//          that holds another table's keys, a yes/no, a fixed choice or a date
//   token  a row sharing a word with the piece ("floaters" and COPPERHEAD SOCKET FLOATER): words of four letters or
//          more, or with a digit; a word that finds more than `maxRowsPerToken` rows finds nothing
//   related  rows of other tables that point at a found row through a column holding its key (the jobs of a named
//          customer): never a mention of their own, only places a write might go
// A group is one searched word in one table. A group is `auto` (resolved by code, no model asked) when it has one
// row, found by its key exactly as written (same letter case, or a number of four digits or more), and the same
// word finds nothing by key or cell in another table.
//
// The tables are scanned whole through the read connection (pipeline.mjs loadTables), which works because the test
// tables are small; a production source needs a search of its own (model/README.md, the read side).
import { hasRun, normText, numbersIn } from "../../src/model/write-conditions.js";

export const LIMITS = { maxRowsPerToken: 6, maxPerGroup: 5, maxGroups: 12, maxRelated: 6, minToken: 4, minCell: 3, lowCardinality: 3, category: 3 };

// Words that carry no name: only to keep the search quiet (they never decide what becomes a node).
export const FUNCTION_WORDS = new Set(
  "the and for with from that this these those have has had will would been were was are not but into onto over under about after before again their there they them then than when what which while where who whom whose your yours ours our his her hers its it's can could should shall may might must also just only very some any each every both more most less least much many such same other another next last first new old per via until till since still yet ago out off now today tomorrow yesterday week month year says said say wants want needs need came come goes sent took take takes moved move".split(" "),
);
const MONTHS_DAYS = new Set("january february march april may june july august september october november december monday tuesday wednesday thursday friday saturday sunday jan feb mar apr jun jul aug sep sept oct nov dec".split(" "));

const DATE_RE = /^\d{4}-\d{2}-\d{2}(?:[T ][\d:.]+Z?)?$/;
const isNum = (v) => typeof v === "number" || (typeof v === "string" && /^-?\d[\d,]*(\.\d+)?$/.test(v.trim()));
export const stem = (w) => (w.length > 4 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);
/** the words of a text as searched: lower case, letters and digits, possessives dropped, plurals folded */
export const tokens = (s) =>
  normText(s)
    .replace(/'s\b/g, "")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .map(stem);
const searchable = (w) => (w.length >= LIMITS.minToken || /\d/.test(w)) && !FUNCTION_WORDS.has(w) && !MONTHS_DAYS.has(w) && !/^\d{1,2}$/.test(w);

/** what each column of a table holds, from its declared shape first and its rows second */
export function columnKinds(table, t, tables) {
  const declared = t.shape?.columns ?? {};
  const pkOf = Object.fromEntries(Object.entries(tables).map(([name, x]) => [x.pk, name]));
  const out = {};
  const names = [...new Set(t.rows.flatMap((r) => Object.keys(r)))];
  for (const c of names) {
    const vals = t.rows.map((r) => r[c]).filter((v) => v !== null && v !== undefined);
    const d = declared[c];
    if (c === t.pk) out[c] = { kind: "key" };
    else if (d?.references) out[c] = { kind: "reference", references: d.references };
    else if (d === "boolean" || d?.type === "boolean") out[c] = { kind: "yesno" };
    else if (Array.isArray(d?.values)) out[c] = { kind: "choice", values: d.values };
    else if (pkOf[c] && pkOf[c] !== table) out[c] = { kind: "reference", references: pkOf[c], inferred: true };
    else if (vals.length && vals.every((v) => typeof v === "boolean")) out[c] = { kind: "yesno" };
    else if (vals.length && vals.every((v) => typeof v === "number")) out[c] = { kind: "number" };
    else if (vals.length && vals.every((v) => typeof v === "string" && DATE_RE.test(v.trim()))) out[c] = { kind: "date" };
    else out[c] = { kind: "text", ...(vals.length >= 4 && new Set(vals.map((v) => normText(v))).size <= LIMITS.lowCardinality ? { few: true } : {}) };
  }
  return out;
}

/** a table as a prompt and a form see it: its columns and what each takes, which are needed for a new row */
export function tableInfo(table, t, tables) {
  const kinds = columnKinds(table, t, tables);
  const required = new Set(t.shape?.required ?? []);
  return {
    table,
    pk: t.pk,
    adds: Boolean(t.shape?.adds),
    columns: Object.entries(kinds).map(([name, k]) => ({ name, ...k, ...(required.has(name) ? { required: true } : {}) })),
  };
}

const keyOfRow = (table, t, row) => `${table}:${row[t.pk]}`;

/**
 * The shortlist for one piece.
 *   piece   the piece's text; tables: { table: { pk, rows, shape } }; things: graph nodes with no source row
 *           ([{ rid, name, classes }]); note: the whole note (rows it names beyond the piece are listed as context)
 * Returns {
 *   candidates: { id: { id, kind: "row" | "thing", table, key, row, how, terms } },     how: key | cell | token | related | note
 *   groups: [{ id, term, table, strength: key | cell | token, auto, candidates: [id] }],
 *   related: [id], context: [id], unmatched: [{ id, term }], tables: { table: tableInfo }
 * }
 */
export function findCandidates({ piece, note = "", tables, things = [], limits = LIMITS }) {
  const kinds = Object.fromEntries(Object.entries(tables).map(([name, t]) => [name, columnKinds(name, t, tables)]));
  const sharedCount = new Map();
  /** how many rows of a table hold this value in this column */
  const shared = (table, column, value) => {
    const k = `${table}|${column}|${value}`;
    if (!sharedCount.has(k)) sharedCount.set(k, tables[table].rows.filter((r) => typeof r[column] === "string" && normText(r[column]) === value).length);
    return sharedCount.get(k);
  };
  const direct = (text) => {
    const t = normText(text);
    const nums = numbersIn(text);
    const words = [...new Set(tokens(text).filter(searchable))];
    const hits = new Map(); // rowId -> { table, row, matches: [{ how, term, column }] }
    const add = (table, row, m) => {
      const id = keyOfRow(table, tables[table], row);
      if (!hits.has(id)) hits.set(id, { table, row, matches: [] });
      hits.get(id).matches.push(m);
    };
    const tokenHits = new Map(); // word -> [{ table, row, column }]
    for (const [table, tb] of Object.entries(tables)) {
      for (const row of tb.rows) {
        const kv = row[tb.pk];
        // a numeric key counts from three digits (a "4" in "4 percent" names no row)
        const keyNamed = isNum(kv) ? String(Math.abs(Number(kv))).length >= 3 && nums.includes(Number(String(kv).replace(/,/g, ""))) : hasRun(t, normText(kv));
        if (keyNamed) {
          const exact = isNum(kv) ? String(Math.abs(Number(kv))).length >= 4 : String(text).includes(String(kv));
          add(table, row, { how: "key", term: String(kv), column: tb.pk, exact });
        }
        for (const [c, v] of Object.entries(row)) {
          const k = kinds[table][c];
          if (c === tb.pk || !k || typeof v !== "string") continue;
          if (k.kind !== "text" || k.few) continue;
          const s = normText(v);
          // a value three or more rows share is a category (a department), not a name: it is left to the word search
          if (s.length >= limits.minCell && !DATE_RE.test(v.trim()) && hasRun(t, s) && shared(table, c, s) < limits.category) add(table, row, { how: "cell", term: v, column: c, exact: String(text).includes(v), order: Object.keys(row).indexOf(c) });
        }
        const rowWords = new Map(); // word -> column
        for (const [c, v] of Object.entries(row)) {
          const k = kinds[table][c];
          if (!k || !(c === tb.pk || (k.kind === "text" && !k.few))) continue;
          for (const w of tokens(v)) if (!rowWords.has(w)) rowWords.set(w, c);
        }
        for (const w of words) if (rowWords.has(w)) (tokenHits.get(w) ?? tokenHits.set(w, []).get(w)).push({ table, row, column: rowWords.get(w) });
      }
    }
    for (const [w, list] of tokenHits) {
      if (list.length > limits.maxRowsPerToken) continue;
      for (const h of list) add(h.table, h.row, { how: "token", term: w, column: h.column, value: h.row[h.column] });
    }
    // a shorter find that only ever occurs inside a longer one is the longer one's ("John" in "John Henry Foster",
    // the word "inspect" in INSPECT-2): the text with the longer names taken out no longer holds it
    const strong = [...new Set([...hits.values()].flatMap((h) => h.matches.filter((m) => m.how !== "token").map((m) => normText(m.term))))].sort((a, b) => b.length - a.length);
    const keyTerms = new Set([...hits.values()].flatMap((h) => h.matches.filter((m) => m.how === "key").map((m) => normText(m.term))));
    const inside = (m) => {
      const s = m.how === "token" ? m.term : normText(m.term);
      // a word is taken as part of a longer key, or of any longer name when the word is the whole of its own cell;
      // a word of a longer description stays a find ("Hyd-Mech band saw" beside the vendor Hyd-Mech)
      const wholeCell = m.how === "token" && tokens(m.value ?? "").length === 1;
      const longer = strong.filter((L) => L.length > s.length && (m.how === "token" ? (keyTerms.has(L) || wholeCell) && tokens(L).includes(s) : hasRun(L, s)));
      if (!longer.length) return false;
      let rest = t;
      for (const L of longer) rest = rest.split(L).join(" \u0000 ");
      return m.how === "token" ? !tokens(rest).includes(s) : !hasRun(rest, s);
    };
    for (const [id, h] of hits) {
      h.matches = h.matches.filter((m) => !inside(m));
      if (!h.matches.length) hits.delete(id);
    }
    return hits;
  };
  const rank = { key: 3, cell: 2, token: 1 };
  // a row's strongest find; among whole cells, the one in the earlier column (a name comes before a description)
  const best = (h) => [...h.matches].sort((a, b) => rank[b.how] - rank[a.how] || (a.order ?? 0) - (b.order ?? 0) || String(b.term).length - String(a.term).length)[0];

  const hits = direct(piece);
  const candidates = {};
  let n = 0;
  const idOf = new Map();
  const cand = (rowId, table, row, how, terms) => {
    if (idOf.has(rowId)) return idOf.get(rowId);
    const id = `c${++n}`;
    idOf.set(rowId, id);
    candidates[id] = { id, kind: "row", table, key: `${table}:${row[tables[table].pk]}`, row, how, terms };
    return id;
  };
  // groups: one searched word in one table, each row in the group of its strongest match
  const groupMap = new Map();
  for (const [rowId, h] of hits) {
    const m = best(h);
    const gk = `${normText(m.term)}|${h.table}`;
    if (!groupMap.has(gk)) groupMap.set(gk, { term: m.term, table: h.table, strength: m.how, rows: [] });
    const g = groupMap.get(gk);
    if (rank[m.how] > rank[g.strength]) g.strength = m.how;
    g.rows.push({ rowId, h, m });
  }
  let groups = [...groupMap.values()].sort((a, b) => rank[b.strength] - rank[a.strength] || a.rows.length - b.rows.length);
  groups = groups.slice(0, limits.maxGroups);
  // the same word found by key or cell in more than one table is never resolved by code
  const strongTables = new Map();
  for (const g of groups) if (g.strength !== "token") strongTables.set(normText(g.term), (strongTables.get(normText(g.term)) ?? 0) + 1);
  const outGroups = [];
  for (const g of groups) {
    const rows = g.rows.slice(0, limits.maxPerGroup);
    const ids = rows.map(({ rowId, h, m }) => cand(rowId, h.table, h.row, m.how, [...new Set(h.matches.map((x) => x.term))]));
    // settled by code: one row, found by its key exactly as written, or by its key in any letter case together with
    // a whole cell of its own exactly as written (EXATRON, named "Exatron"); and the word finds nothing else
    const one = rows.length === 1 && g.rows.length === 1 ? rows[0] : null;
    const asWritten = one && one.m.how === "key" && (one.m.exact === true || one.h.matches.some((x) => x.how === "cell" && x.exact));
    const auto = Boolean(asWritten) && strongTables.get(normText(g.term)) === 1;
    outGroups.push({ id: `m${outGroups.length + 1}`, term: g.term, table: g.table, strength: g.strength, auto, candidates: ids });
  }
  // graph nodes with no source row, by name
  const t = normText(piece);
  const thingIds = [];
  for (const th of things) {
    const name = normText(th.name);
    if (name.length < limits.minCell || !hasRun(t, name)) continue;
    const id = `c${++n}`;
    candidates[id] = { id, kind: "thing", table: "graph", key: th.rid, row: { name: th.name, classes: (th.classes ?? []).join(", ") }, how: "cell", terms: [th.name], rid: th.rid };
    thingIds.push(id);
    outGroups.push({ id: `m${outGroups.length + 1}`, term: th.name, table: "graph", strength: "cell", auto: false, candidates: [id] });
  }
  // related rows: other tables' rows pointing at a found row
  const score = new Map();
  for (const [rowId, h] of hits) {
    if (!idOf.has(rowId)) continue;
    const w = rank[best(h).how] >= 2 ? 2 : 1;
    const keyValue = h.row[tables[h.table].pk];
    for (const [table, tb] of Object.entries(tables)) {
      if (table === h.table) continue;
      const cols = Object.entries(kinds[table]).filter(([, k]) => k.kind === "reference" && k.references === h.table).map(([c]) => c);
      if (!cols.length) continue;
      for (const row of tb.rows) {
        if (!cols.some((c) => row[c] !== null && row[c] !== undefined && String(row[c]).toLowerCase() === String(keyValue).toLowerCase())) continue;
        const rid = keyOfRow(table, tb, row);
        if (idOf.has(rid)) continue;
        const s = score.get(rid) ?? { table, row, score: 0, via: [] };
        s.score += w;
        s.via.push(`${h.table.replace(/^dbo_/, "")} ${keyValue}`);
        score.set(rid, s);
      }
    }
  }
  const related = [...score.entries()]
    .sort((a, b) => b[1].score - a[1].score || a[0].localeCompare(b[0]))
    .slice(0, limits.maxRelated)
    .map(([rowId, s]) => cand(rowId, s.table, s.row, "related", [...new Set(s.via)]));
  // rows the rest of the note names by key or cell: context for "it" and "then", and possible places to write
  const context = [];
  if (note && normText(note) !== normText(piece)) {
    for (const [rowId, h] of direct(note)) {
      if (idOf.has(rowId) || rank[best(h).how] < 2) continue;
      if (context.length >= limits.maxRelated) break;
      context.push(cand(rowId, h.table, h.row, "note", [best(h).term]));
    }
  }
  // names and ids the search found nowhere
  const covered = new Set(Object.values(candidates).flatMap((c) => (c.how === "related" || c.how === "note" ? [] : c.terms.flatMap((x) => tokens(x)))));
  for (const [, h] of hits) for (const m of h.matches) for (const w of [...tokens(m.term), ...tokens(m.value ?? "")]) covered.add(w);
  const unmatched = [];
  const seen = new Set();
  const offer = (term) => {
    // leading words that carry no name are dropped ("The Toro guy" is Toro)
    let clean = term.replace(/['’]s$/i, "").replace(/[,;:!?]+$/, "").trim();
    while (/\s/.test(clean) && FUNCTION_WORDS.has(tokens(clean.split(/\s+/)[0])[0] ?? "")) clean = clean.split(/\s+/).slice(1).join(" ");
    const ws = tokens(clean);
    // offered only for a word of its own that could be a name: four letters or more, or with a digit
    const own = ws.filter((w) => !(covered.has(w) || FUNCTION_WORDS.has(w) || MONTHS_DAYS.has(w)));
    if (!own.some((w) => w.length >= 4 || /\d/.test(w))) return;
    if (ws.length === 1 && (clean.length < 4 || /^\d+$/.test(clean))) return;
    const k = normText(clean);
    if (seen.has(k)) return;
    seen.add(k);
    unmatched.push({ id: `u${unmatched.length + 1}`, term: clean });
  };
  // runs of capitalised words (a single initial may follow: "Darrin S."), and ids that mix letters and digits
  for (const m of String(piece).matchAll(/\p{Lu}[\p{L}\p{N}'’-]*(?:\s+(?:\p{Lu}[\p{L}\p{N}'’-]*|\p{Lu}\.))*/gu)) offer(m[0]);
  for (const m of String(piece).matchAll(/(?<![\p{L}\p{N}])(?=[\p{L}\p{N}-]*\p{L})(?=[\p{L}\p{N}-]*\d)[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+(?![\p{L}\p{N}])/gu)) offer(m[0]);
  const used = new Set(Object.values(candidates).map((c) => c.table).filter((x) => x !== "graph"));
  return {
    candidates,
    groups: outGroups,
    related,
    context,
    unmatched: unmatched.slice(0, 6),
    tables: Object.fromEntries(Object.entries(tables).map(([name, tb]) => [name, { ...tableInfo(name, tb, tables), mentioned: used.has(name) }])),
  };
}

/** a row in one line, for a prompt: its key and its cells, empty ones left out */
export function rowLine(c) {
  if (c.kind === "thing") return `graph node "${c.row.name}"${c.row.classes ? ` (${c.row.classes})` : ""}`;
  const cells = Object.entries(c.row)
    .filter(([, v]) => v !== null && v !== undefined && v !== "")
    .map(([k, v]) => `${k}=${typeof v === "string" && v.length > 90 ? `${v.slice(0, 90)}…` : v}`)
    .join(", ");
  return `${c.table.replace(/^dbo_/, "")} row: ${cells}`;
}
