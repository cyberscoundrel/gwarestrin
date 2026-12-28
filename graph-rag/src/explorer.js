/**
 * The explorer's reads (the "Explore" page): search, the classes, one thing opened, and its connections a few at a time.
 * Everything is the signed-in person's own view and nothing is written.
 *
 * Who sees what: the same rules as open_node and the neighbourhood (connections.js). A thing, note, class or document
 * passes scope.js homeFilter and its end date; a class also has to be in the reader's tree (visibleClasses); a
 * relationship passes seenEdges; a class membership is seen where its own home is. Counts are counts of what is left
 * after that, never of what was found. Two things are stricter than in the agents' tools: a note's document title is shown only to
 * who sees the document, and memberships are counted by their own home too.
 *
 * "on" is what the person has in the picture already: ids the page sends back, so checked again like any other.
 */
import { adbQuery, ENTITY_LABEL, likeTerm, RID_RE } from "./db.js";
import { homeFilter, homeLabel, identityOf, isPerson, viaOf, scopeOf } from "./scope.js";
import { liveClause } from "./extent.js";
import { edgeHomeSeen, firstLine, nodeRows, searchNotes, searchTerms, sectionText, seenEdges, termScore } from "./connections.js";
import { visibleClasses } from "./classes.js";
import { heldSeenBy } from "./search.js";

/** how many of each kind one expand adds, how many of each the side panel lists, and how much one picture holds */
export const PER_EXPAND = 6;
export const PER_LIST = 60;
export const MAX_ON = 300;
const SEARCH_EACH = 8;
const CHUNK = 400;
const KINDS = { section: "note", thing: "thing", class: "class", document: "document" };
const FIELDS = "@rid AS rid, _kind, _home, label, name, heading, _text_now.left(300) AS now, _text_full.left(300) AS full, text_identity.left(300) AS preview, _doc_id, _doc_title, _filed_at, _written_by, _explored";

const bad = (msg, status = 400) => Object.assign(new Error(msg), { status });
const NOTHING_HERE = "There is nothing here that you can see.";
/** ids travel without their "#": 12:3 */
const out = (rid) => String(rid).replace(/^#/, "");
const ridOf = (id) => {
  const rid = `#${String(id ?? "").trim().replace(/^#/, "")}`;
  return RID_RE.test(rid) ? rid : null;
};
const byLabel = (a, b) => a.thing.label.localeCompare(b.thing.label, undefined, { numeric: true });

async function chunked(rids, read) {
  const ids = [...new Set(rids.map(String).filter((r) => RID_RE.test(r)))];
  const rows = [];
  for (let i = 0; i < ids.length; i += CHUNK) rows.push(...(await read(ids.slice(i, i + CHUNK).join(","))));
  return rows;
}

/** what one request reads with: the reader's scope and the classes they see */
async function readerOf(scope) {
  const classes = await visibleClasses(scope);
  return { scope, classes, byRid: new Map(classes.map((c) => [String(c.rid), c])), byKey: new Map(classes.map((c) => [c.key, c])), filter: `${homeFilter(scope)}${liveClause()}` };
}

/** of these records, the ones the reader sees, by record id */
async function seenRows(rids, r) {
  const rows = await chunked(rids, (list) => adbQuery(`SELECT ${FIELDS} FROM [${list}] WHERE _kind IN ['section', 'thing', 'class', 'document']${r.filter}`));
  return new Map(rows.map((x) => ({ ...x, rid: String(x.rid) })).filter((x) => x._kind !== "class" || r.byRid.has(x.rid)).map((x) => [x.rid, x]));
}

/** the documents of these notes the reader sees, by document id, each with how many of its notes they see */
async function documentsOf(docIds, r) {
  const ids = [...new Set(docIds.filter(Boolean).map(String))];
  if (!ids.length) return new Map();
  const [docs, parts] = await Promise.all([
    adbQuery(`SELECT ${FIELDS} FROM ${ENTITY_LABEL} WHERE _kind = 'document' AND _doc_id IN :ids${r.filter}`, { ids }),
    adbQuery(`SELECT _doc_id AS doc, count(*) AS n FROM ${ENTITY_LABEL} WHERE _kind = 'section' AND _doc_id IN :ids${r.filter} GROUP BY _doc_id`, { ids }),
  ]);
  const n = new Map(parts.map((p) => [p.doc, Number(p.n)]));
  return new Map(docs.map((d) => [d._doc_id, { ...d, rid: String(d.rid), notes: n.get(d._doc_id) ?? 0 }]));
}
const docsOfRows = (rows, r) => documentsOf([...rows.values()].filter((x) => x._kind === "section").map((x) => x._doc_id), r);

const dayOf = (row) => (row._filed_at ? String(row._filed_at).slice(0, 10) : null);

/** how a note starts. The sweep that embeds what has no embedding writes a record's own fields as its preview: not a note's words */
const startOf = (row) => firstLine(null, row.now ?? row.full ?? (/@rid: #/.test(row.preview ?? "") ? "" : row.preview), 160);

/** a record as the picture and the lists show it */
function shown(row, r, docs) {
  const base = { id: out(row.rid), kind: KINDS[row._kind] };
  if (row._kind === "class") return { ...base, label: r.byRid.get(row.rid).name };
  if (row._kind === "section") {
    const day = dayOf(row);
    const title = docs.get(row._doc_id)?.name;
    return { ...base, label: row.heading ? `Note: ${row.heading}` : title ?? (day ? `Note of ${day}` : "Note"), ...(day ? { day } : {}), line: startOf(row) };
  }
  return { ...base, label: String(row.label ?? row.name ?? "Unnamed") };
}

/** the current relationships from these records (both ways when `both`), before any check of who sees them */
async function relationships(rids, both) {
  const rows = await chunked(rids, (list) =>
    adbQuery(`SELECT @rid AS rid, @type AS type, @out AS o, @in AS i, how, words, dependency, home, seen_with, relation, replaced_by FROM (SELECT expand(${both ? "bothE" : "outE"}('ABOUT', 'RELATES_TO', 'DEPENDS_ON')) FROM [${list}])`),
  );
  const edges = rows.filter((e) => !e.replaced_by).map((e) => ({ ...e, id: String(e.rid), out: String(e.o), in: String(e.i) }));
  return [...new Map(edges.map((e) => [e.id, e])).values()];
}
async function memberships(rids, dir) {
  const rows = await chunked(rids, (list) => adbQuery(`SELECT @rid AS rid, @out AS o, @in AS i, home FROM (SELECT expand(${dir}('INSTANCE_OF')) FROM [${list}])`));
  return rows.map((e) => ({ id: String(e.rid), type: "INSTANCE_OF", home: e.home, out: String(e.o), in: String(e.i) }));
}
const subclassLink = (child, parent) => ({ id: `s${out(child)}-${out(parent)}`, type: "SUBCLASS_OF", out: String(child), in: String(parent) });
const partLink = (note, doc) => ({ id: `p${out(note)}`, type: "PART_OF", out: String(note), in: String(doc) });

/** a connection as the picture shows it: from, to and its words; `needs`: which end depends on the other */
function link(e) {
  const base = { id: out(e.id), from: out(e.out), to: out(e.in) };
  if (e.type === "INSTANCE_OF") return { ...base, kind: "member", words: "is one of" };
  if (e.type === "SUBCLASS_OF") return { ...base, kind: "subclass", words: "is a kind of" };
  if (e.type === "PART_OF") return { ...base, kind: "part", words: "is part of" };
  if (e.type === "ABOUT") return { ...base, kind: "about", words: e.words ? `is about, in its words: ${e.words}` : "is about" };
  if (e.type === "DEPENDS_ON") return { ...base, kind: "relation", words: "depends on", needs: "from" };
  const needs = e.dependency === "a depends on b" ? "from" : e.dependency === "b depends on a" ? "to" : null;
  return { ...base, kind: "relation", words: e.how ?? "is connected to", ...(needs ? { needs } : {}) };
}
/** a dependency stated with a relationship is that relationship's: shown once, when the relationship is seen */
function once(edges) {
  const ids = new Set(edges.filter((e) => e.type === "RELATES_TO").map((e) => e.id));
  return edges.filter((e) => !(e.type === "DEPENDS_ON" && ids.has(String(e.relation))));
}

/** the group a connection of `row` is listed under */
function groupOf(row, e, other) {
  if (e.type === "SUBCLASS_OF") return e.out === row.rid ? "above" : "below";
  if (e.type === "INSTANCE_OF") return row._kind === "class" ? "members" : "classes";
  if (e.type === "PART_OF") return row._kind === "document" ? "notes" : "document";
  return { class: "classes", thing: "things", section: "notes" }[other._kind] ?? "things";
}
const ORDER = ["above", "below", "classes", "members", "things", "notes", "document"];

/** every connection of one record the reader sees, grouped by what is at the other end, each other end once */
async function groupsOf(row, r) {
  const edges = [];
  if (row._kind === "document") {
    for (const s of await adbQuery(`SELECT @rid AS rid FROM ${ENTITY_LABEL} WHERE _kind = 'section' AND _doc_id = :d${r.filter}`, { d: row._doc_id })) edges.push(partLink(String(s.rid), row.rid));
  } else {
    edges.push(...once(await seenEdges(await relationships([row.rid], true), r.scope)));
    if (row._kind !== "section") edges.push(...(await memberships([row.rid], row._kind === "class" ? "inE" : "outE")).filter((e) => edgeHomeSeen(e, r.scope)));
    if (row._kind === "class") {
      const c = r.byRid.get(row.rid);
      for (const k of c.parents) edges.push(subclassLink(row.rid, r.byKey.get(k).rid));
      for (const x of r.classes) if (x.parents.includes(c.key)) edges.push(subclassLink(x.rid, row.rid));
    }
    if (row._kind === "section") {
      const doc = (await documentsOf([row._doc_id], r)).get(row._doc_id);
      if (doc?.notes > 1) edges.push(partLink(row.rid, doc.rid)); // a note that is its whole document has nothing to add
    }
  }
  const rows = await seenRows(edges.map((e) => (e.out === row.rid ? e.in : e.out)), r);
  const docs = await docsOfRows(rows, r);
  const groups = new Map();
  for (const e of edges) {
    const other = rows.get(e.out === row.rid ? e.in : e.out);
    if (!other || other.rid === row.rid) continue;
    const key = groupOf(row, e, other);
    if (!groups.has(key)) groups.set(key, new Map());
    const items = groups.get(key);
    if (!items.has(other.rid)) items.set(other.rid, { thing: shown(other, r, docs), links: [] });
    items.get(other.rid).links.push(link(e));
  }
  return ORDER.filter((k) => groups.has(k)).map((key) => {
    const items = [...groups.get(key).values()];
    items.sort(key === "notes" ? (a, b) => String(b.thing.day ?? "").localeCompare(String(a.thing.day ?? "")) || byLabel(a, b) : byLabel);
    return { key, total: items.length, items };
  });
}

/** the connections among these records, each end one the reader sees */
async function linksAmong(rids, r) {
  const rows = await seenRows(rids, r);
  const both = (e) => rows.has(e.out) && rows.has(e.in) && e.out !== e.in;
  const of = (...kinds) => [...rows.values()].filter((x) => kinds.includes(x._kind)).map((x) => x.rid);
  const edges = once(await seenEdges((await relationships(of("section", "thing", "class"), false)).filter(both), r.scope));
  edges.push(...(await memberships(of("thing"), "outE")).filter((e) => both(e) && edgeHomeSeen(e, r.scope)));
  for (const rid of of("class")) for (const k of r.byRid.get(rid).parents) if (rows.has(String(r.byKey.get(k).rid))) edges.push(subclassLink(rid, r.byKey.get(k).rid));
  const docs = new Map([...rows.values()].filter((x) => x._kind === "document").map((x) => [x._doc_id, x.rid]));
  for (const x of rows.values()) if (x._kind === "section" && docs.has(x._doc_id)) edges.push(partLink(x.rid, docs.get(x._doc_id)));
  return edges.map(link);
}

const onList = (on) => [...new Set((Array.isArray(on) ? on : String(on ?? "").split(",")).map(ridOf).filter(Boolean))].slice(0, MAX_ON);
async function one(id, r) {
  const rid = ridOf(id);
  const row = rid ? (await seenRows([rid], r)).get(rid) : null;
  if (!row) throw bad(NOTHING_HERE, 404); // the same answer for what isn't there and what the reader may not see
  return row;
}

/** what the side panel says about one record, beyond its connections */
async function about(row, r) {
  const docs = await docsOfRows(new Map([[row.rid, row]]), r);
  const base = shown(row, r, docs);
  if (row._kind === "class") {
    const c = r.byRid.get(row.rid);
    return { ...base, description: c.description };
  }
  const where = homeLabel(row._home)?.name;
  const place = where ? { home: where, ...viaOf(r.scope, row) } : {};
  if (row._kind === "document") return { ...base, ...place };
  const full = (await nodeRows([row.rid]))[0] ?? row;
  if (row._kind === "section") {
    const { line: _line, ...rest } = base;
    const title = docs.get(row._doc_id)?.name;
    return { ...rest, title: [title, row.heading].filter(Boolean).join(": ") || base.label, ...place, text: await sectionText(full) };
  }
  const more = (await adbQuery(`SELECT _alias_norms, _held_aliases, _held_keys FROM ${row.rid}`))[0] ?? {};
  const same = String(base.label).toLowerCase();
  return {
    ...base,
    also_called: [...new Set([...(more._alias_norms ?? []), ...heldSeenBy(more._held_aliases, r.scope)])].filter((x) => String(x).toLowerCase() !== same),
    // the rows it stands for in the data sources; a person's sign-in and the graph's own agents aren't rows
    stands_for: [...new Set([...(full._keys ?? []), ...heldSeenBy(more._held_keys, r.scope)])].filter((k) => !/^(authentik|agent|graph-rag|gwarestrin):/i.test(k)),
  };
}

/** one record opened: what it says, its connections (listed up to PER_LIST a group), and how it joins what is in the picture */
export async function openThing({ id, on }, scope) {
  const r = await readerOf(scope);
  const row = await one(id, r);
  const [thing, groups, links] = await Promise.all([about(row, r), groupsOf(row, r), linksAmong([row.rid, ...onList(on)], r)]);
  if (row._kind === "thing") {
    // what the data sources say about it, from the note its exploration wrote, when the reader sees that note
    const notes = groups.find((g) => g.key === "notes")?.items.map((x) => ridOf(x.thing.id)) ?? [];
    const src = [...(await seenRows(notes, r)).values()].find((n) => n._explored);
    if (src) thing.description = await sectionText((await nodeRows([src.rid]))[0]);
  }
  return { thing, groups: groups.map((g) => ({ ...g, items: g.items.slice(0, PER_LIST) })), links };
}

/** the next few of its connections that aren't in the picture: up to PER_EXPAND a group (or of one group), with what is left */
export async function expandThing({ id, on, group = null }, scope) {
  const r = await readerOf(scope);
  const row = await one(id, r);
  const have = onList(on);
  const inPicture = new Set(have.map(out));
  const room = Math.max(0, MAX_ON - new Set([...have, row.rid]).size);
  const added = [];
  const groups = (await groupsOf(row, r)).map((g) => {
    const rest = g.items.filter((x) => !inPicture.has(x.thing.id));
    const take = group && g.key !== group ? [] : rest.slice(0, Math.min(PER_EXPAND, room - added.length));
    added.push(...take.map((x) => x.thing));
    return { key: g.key, total: g.total, left: rest.length - take.length };
  });
  const docs = await docsOfRows(new Map([[row.rid, row]]), r);
  const links = await linksAmong([row.rid, ...have, ...added.map((x) => ridOf(x.id))], r);
  return { thing: shown(row, r, docs), added, groups, links, ...(room <= added.length ? { full: true } : {}) };
}

/** the classes the reader sees, with their parents and how many of their members the reader sees */
export async function exploreClasses(scope) {
  const r = await readerOf(scope);
  const [edges, things] = await Promise.all([
    adbQuery("SELECT @out AS o, @in AS i, home FROM INSTANCE_OF"),
    adbQuery(`SELECT @rid AS rid FROM ${ENTITY_LABEL} WHERE _kind = 'thing'${r.filter}`),
  ]);
  const seen = new Set(things.map((t) => String(t.rid)));
  const members = new Map();
  for (const e of edges) {
    if (!seen.has(String(e.o)) || !r.byRid.has(String(e.i)) || !edgeHomeSeen({ type: "INSTANCE_OF", home: e.home }, scope)) continue;
    members.set(String(e.i), (members.get(String(e.i)) ?? new Set()).add(String(e.o)));
  }
  const classes = r.classes.map((c) => ({ id: out(c.rid), kind: "class", label: c.name, parents: c.parents.map((k) => out(r.byKey.get(k).rid)), things: members.get(String(c.rid))?.size ?? 0 }));
  return { classes: classes.sort((a, b) => a.label.localeCompare(b.label)), links: r.classes.flatMap((c) => c.parents.map((k) => link(subclassLink(c.rid, r.byKey.get(k).rid)))) };
}

/** what the reader sees whose name, title or text holds the words, by kind */
export async function exploreSearch({ q }, scope) {
  const text = String(q ?? "").trim().slice(0, 200);
  if (text.length < 2) return { groups: [] };
  const r = await readerOf(scope);
  const words = searchTerms(text);
  const terms = words.length ? words : [text.toLowerCase()];
  const named = async (kind) => {
    const like = terms.map((t) => `(name ILIKE '%${likeTerm(t)}%' OR label ILIKE '%${likeTerm(t)}%')`).join(" OR ");
    const rows = (await adbQuery(`SELECT ${FIELDS} FROM ${ENTITY_LABEL} WHERE _kind = '${kind}' AND (${like})${r.filter} LIMIT 300`)).map((x) => ({ ...x, rid: String(x.rid) }));
    return best(rows, (x) => String(x.label ?? x.name ?? ""));
  };
  // the whole words asked for first, then how many of them it holds
  const best = (rows, name) => rows.map((x) => ({ x, s: termScore(terms, name(x)) + (name(x).toLowerCase().includes(text.toLowerCase()) ? 10 : 0) })).filter((h) => h.s > 0).sort((a, b) => b.s - a.s || name(a.x).localeCompare(name(b.x), undefined, { numeric: true })).map((h) => h.x);
  const [things, titled, notes] = await Promise.all([named("thing"), named("document"), words.length ? searchNotes({ text, limit: SEARCH_EACH }, scope) : { matches: 0, notes: [] }]);
  const docs = await documentsOf(titled.map((d) => d._doc_id), r);
  const documents = titled.filter((d) => docs.get(d._doc_id)?.notes > 1);
  const noteRows = await seenRows(notes.notes.map((n) => n.note), r);
  const noteDocs = await docsOfRows(noteRows, r);
  const classes = best(r.classes, (c) => c.name);
  const group = (kind, total, list) => ({ kind, total, items: list.slice(0, SEARCH_EACH) });
  return {
    groups: [
      group("class", classes.length, classes.map((c) => ({ id: out(c.rid), kind: "class", label: c.name }))),
      group("thing", things.length, things.map((t) => shown(t, r, noteDocs))),
      group("note", notes.matches, notes.notes.filter((n) => noteRows.has(n.note)).map((n) => shown(noteRows.get(n.note), r, noteDocs))),
      group("document", documents.length, documents.map((d) => shown(d, r, noteDocs))),
    ].filter((g) => g.items.length),
  };
}

/** GET only, for a signed-in person and nobody else: an agent has its own tools, held to where it was placed */
export function registerExplorerRoutes(app) {
  const route = (path, read) =>
    app.get(`/api/explore/${path}`, (req, res) => {
      const identity = identityOf(req);
      if (!identity) return res.status(401).json({ error: "unauthenticated" });
      if (!isPerson(identity) || identity.caps.read !== true) return res.status(403).json({ error: "the explorer is for a person who reads the graph" });
      const q = Object.fromEntries(Object.entries(req.query).filter(([, v]) => typeof v === "string"));
      void read(q, scopeOf(identity)).then((r) => res.json(r), (e) => {
        if (!e?.status) console.warn(`[graph-rag] explorer: ${String(e).slice(0, 200)}`);
        res.status(e?.status ?? 500).json({ error: e?.status ? e.message : "The graph could not be read just now." });
      });
    });
  route("classes", (_q, scope) => exploreClasses(scope));
  route("search", exploreSearch);
  route("open", openThing);
  route("expand", expandThing);
}
