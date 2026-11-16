// Stand-ins for the write pipeline's dry run and unit tests: a model policy with fixed answers, a source held in
// memory, and a graph held in memory. None of them reads the labels or anything a report scores: the model policy
// sees only the choices a prompt carries (its `meta`), so a dry run proves the wiring and says nothing about models.
import { STUB_TREE, ROOT_DESCRIPTIONS } from "./graph.mjs";

const has = (text, re) => re.test(String(text ?? ""));

/**
 * The fake model. One piece per sentence; a mention found by key or name is its first row, a word-level one is none;
 * "shipped", "is down" and "needs certs" beside a row found by key are a change to that row, "topped up" is a new
 * maintenance row, anything else a graph note under event. `variant` "B-disagrees" answers "graph" where the plain
 * policy answers "source" for a piece that says "is down", so a run has a disagreement to turn into a question.
 */
export function fakePolicy(variant = "plain") {
  return (meta) => {
    if (meta.step === "split") {
      const pieces = [];
      meta.sections.forEach((s, i) => {
        for (const part of String(s).split(/(?<=[.?!])\s+/).map((x) => x.trim()).filter((x) => x.length >= 3)) pieces.push({ section: i + 1, text: part });
      });
      return { pieces };
    }
    if (meta.step === "choose") {
      const mentions = Object.fromEntries(meta.groups.map((g) => [g.id, g.strength === "token" ? "none" : g.candidates[0]]));
      const unmatched = Object.fromEntries(meta.unmatched.map((u) => [u.id, "not_a_thing"]));
      // the row a change would go to: a job or a work center found by its key (the fake knows no more than that)
      const keyed = Object.values(meta.candidates).find((c) => c.kind === "row" && c.how === "key" && /dbo_(Job|Work_Center)$/.test(c.table));
      let destination = "graph";
      let target = "none";
      if (keyed && has(meta.piece, /\bshipped\b|\bis down\b|needs certs/i)) (destination = "source"), (target = keyed.id);
      else if (has(meta.piece, /topped up/i)) (destination = "source"), (target = "new_row:Maintenance");
      if (variant === "B-disagrees" && meta.reader === "B" && has(meta.piece, /\bis down\b/i)) (destination = "graph"), (target = "none");
      return { mentions, unmatched, destination, target };
    }
    if (meta.step === "fill") {
      const out = {};
      if (meta.form) {
        const fields = {};
        for (const c of meta.form.columns) {
          if (meta.refused?.some((e) => e.column === c.name)) continue; // a refused value is given up
          if (c.kind === "choice" && c.name === "Status") {
            const want = has(meta.piece, /shipped/i) ? "Complete" : has(meta.piece, /\bis down\b/i) ? "Down" : has(meta.piece, /topped up/i) ? "Closed" : null;
            if (want && c.values.includes(want)) fields[c.name] = want;
          } else if (c.kind === "yesno" && has(meta.piece, /needs certs/i)) fields[c.name] = true;
          else if (c.kind === "text" && c.name === "Description" && meta.form.action === "add") fields[c.name] = meta.piece.replace(/[.?!]+$/, "");
          else if (c.kind === "reference" && meta.form.action === "add" && c.options.length === 1) fields[c.name] = c.options[0];
        }
        out.fields = fields;
      }
      if (meta.classes) {
        out.class = meta.classes.some((k) => k.key === "event") ? "event" : meta.classes[0].key;
        out.new_class = null;
        out.content = meta.piece;
      }
      return out;
    }
    return {};
  };
}

/** a source in memory, with the calls of data-entry.js sourceConnection: tables, describe, find, read, update, add */
export function fakeSource(data) {
  const tables = Object.fromEntries(Object.entries(data).map(([t, v]) => [t, { pk: v.primaryKey[0], identity: Boolean(v.identity), rows: v.rows.map((r) => ({ ...r })) }]));
  const writes = [];
  const conn = {
    tables: async () => Object.keys(tables),
    describe: async (t) => ({ pk: [{ name: tables[t].pk, type: typeof tables[t].rows[0]?.[tables[t].pk] === "number" ? "number" : "string" }], columns: Object.fromEntries(Object.entries(tables[t].rows[0] ?? {}).map(([c, v]) => [c, typeof v === "number" ? "number" : v === null ? "unknown" : "string"])) }),
    find: async (t) => tables[t].rows.map((r) => ({ ...r })),
    read: async (t, key) => {
      const row = tables[t]?.rows.find((r) => String(r[tables[t].pk]) === String(key));
      return row ? { row: { ...row }, key_column: tables[t].pk, key_value: row[tables[t].pk] } : null;
    },
    update: async (t, hit, fields) => {
      const row = tables[t].rows.find((r) => String(r[tables[t].pk]) === String(hit.key_value));
      if (!row) throw new Error("no such row");
      Object.assign(row, fields);
      writes.push({ action: "update", table: t, key: hit.key_value, fields: { ...fields } });
      return { ok: true };
    },
    add: async (t, d) => {
      const pk = tables[t].pk;
      const key = Math.max(0, ...tables[t].rows.map((r) => Number(r[pk]) || 0)) + 1;
      const blank = Object.fromEntries(Object.keys(tables[t].rows[0] ?? {}).map((c) => [c, null]));
      const row = { ...blank, ...d, [pk]: key };
      tables[t].rows.push(row);
      writes.push({ action: "add", table: t, key, fields: { ...d } });
      return { ...row };
    },
  };
  return { read: conn, write: conn, writes, tables };
}

const snake = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

/** a graph in memory, with the calls graph.mjs realGraph gives the pipeline */
export function fakeGraph() {
  const classes = [
    ...Object.keys(ROOT_DESCRIPTIONS).map((k) => ({ key: k, name: k, parents: k === "decision" || k === "action" ? ["event"] : [], description: ROOT_DESCRIPTIONS[k], rows_are_nodes: false, record_table: null })),
    ...STUB_TREE.map((c) => ({ key: snake(c.name), name: c.name, parents: c.parents.map(snake), description: c.description, rows_are_nodes: Boolean(c.nodes), record_table: c.table ? `mssql:${c.table}` : null })),
  ];
  const things = [];
  const links = [];
  const notes = [];
  const records = [];
  let n = 0;
  return {
    state: { classes, things, links, notes, records },
    classes: async () => classes,
    things: async () => things.map((t) => ({ ...t })),
    async record(rec) {
      const doc = { docId: `doc:${rec.note}`, docRid: `#d:${records.length}`, sections: rec.document.sections.map((_, i) => `#s:${records.length}.${i}`), note: rec.note };
      records.push(doc);
      return doc;
    },
    async thingForRow(table, keyValue, name) {
      const key = `mssql:${table}:${keyValue}`;
      let t = things.find((x) => x.keys.includes(key));
      if (!t) things.push((t = { rid: `#t:${++n}`, name, keys: [key], classes: [classes.find((c) => c.record_table === `mssql:${table}`)?.key].filter(Boolean) }));
      return t.rid;
    },
    async newThing(name, classKey) {
      let t = things.find((x) => !x.keys.length && x.name.toLowerCase() === name.toLowerCase() && x.classes.includes(classKey));
      if (!t) things.push((t = { rid: `#t:${++n}`, name, keys: [], classes: [classKey] }));
      return t.rid;
    },
    async link(section, rid) {
      if (links.some((l) => l.section === section && l.rid === rid)) return false;
      links.push({ section, rid });
      return true;
    },
    async pieceNode(x) {
      const rid = `#p:${++n}`;
      notes.push({ rid, ...x });
      return rid;
    },
    async createClass({ name, parent }) {
      const key = snake(name);
      if (classes.some((c) => c.key === key)) return { key, created: false };
      classes.push({ key, name, parents: [parent], description: null, rows_are_nodes: false, record_table: null });
      return { key, created: true };
    },
  };
}
