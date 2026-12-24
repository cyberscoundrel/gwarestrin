/**
 * What a filing job wrote: each write function says what it made as it makes it (recordWrite), so a job's result is
 * collected from the writes themselves, not from what the worker says. When the thread is done its writes are kept on
 * the job (collectWrites; worker-pool.js finishThread), and whoever put the note on the graph gets them back
 * (resultFor, ingest.js noteResult), always as that reader sees the graph now: an end, a name or a relationship they
 * can't see is left out, and nothing says that something was.
 */
import { adbCommand, adbQuery, RID_RE } from "./db.js";
import { log } from "./context.js";
import { nodeRows, seenEdges, visibleRids } from "./connections.js";

const realDb = { adbCommand, adbQuery };

/**
 * One write of a job. `kind`:
 *   link          the note (a) is about an instance or a class (b)
 *   instance      an instance (a) was made, under the class named in `words`
 *   class         an instance (a) got a further class, named in `words`
 *   relationship  `edge`: a "how" b, with its dependency
 *   replaced      `edge` stands instead of the relationship `b`
 *   note_link     `edge`: the note (a) bears on an earlier note (b)
 *   note_changed  an earlier note (b) got a new text
 *   refused       the write guard refused a text: what it was and what kinds of value it carried, never the value
 */
const COLUMNS = { kind: "kind", a: "from_id", b: "to_id", edge: "edge", words: "words", dependency: "dependency", what: "refused_what", found: "refused_found" };

export async function recordWrite(db, ctx, w) {
  const row = { job: ctx.job, at: new Date().toISOString(), ...Object.fromEntries(Object.entries(COLUMNS).map(([k, c]) => [c, w[k] === undefined || w[k] === null ? null : String(w[k])])) };
  // the graph write stands whether or not this is kept: a result that misses it is better than a note filed twice
  await db.adbCommand(`INSERT INTO JobWrite SET ${Object.keys(row).map((c) => `${c} = :${c}`).join(", ")}`, "sql", row).catch((e) => log.warn(`job ${ctx.job.slice(0, 8)}: a ${w.kind} it wrote isn't in its result: ${String(e?.message ?? e).slice(0, 120)}`));
}

/** everything a job wrote, over all its tries, in order */
export async function collectWrites(job, db = realDb) {
  const rows = await db.adbQuery("SELECT FROM JobWrite WHERE job = :job ORDER BY at ASC LIMIT 5000", { job });
  return rows.map((r) => Object.fromEntries(Object.entries(COLUMNS).map(([k, c]) => [k, r[c] ?? null]).filter(([, v]) => v !== null)));
}

/** the class names of the tree this reader sees */
async function classNames(scope) {
  const { allClasses, seesHome } = await import("./classes.js");
  return new Map((await allClasses()).filter((c) => seesHome(scope, c.home)).flatMap((c) => [[c.key, c.name], [c.name, c.name]]));
}

/**
 * Jobs' writes as one reader sees them: { instances_created, linked_to, relationships, earlier_notes_linked,
 * earlier_notes_changed }, each only where the reader sees both ends (and the relationship itself), in names as they
 * are now; `own`: the filed note's sections ("this note"). The guard's refusals are internal and never part of it.
 */
export async function resultFor(writes, scope, db = realDb, own = []) {
  const rid = (x) => (RID_RE.test(String(x ?? "")) ? String(x) : null);
  const ids = [...new Set(writes.flatMap((w) => [rid(w.a), rid(w.b)]).filter(Boolean))];
  const seen = await visibleRids(ids, scope, db);
  const rows = new Map((await nodeRows([...seen], db)).map((r) => [r.rid, r]));
  const edgeIds = [...new Set(writes.map((w) => rid(w.edge)).filter(Boolean))];
  const edges = edgeIds.length ? await db.adbQuery(`SELECT @rid AS rid, home, seen_with, replaced_by FROM [${edgeIds.join(",")}]`).catch(() => []) : [];
  const shownEdges = new Set((await seenEdges(edges.filter((e) => !e.replaced_by).map((e) => ({ ...e, type: "RELATES_TO" })), scope, db)).map((e) => String(e.rid)));
  const classes = await classNames(scope);
  const label = (id) => {
    const r = rows.get(id);
    if (!r) return null;
    if (r._kind === "section") return r._doc_title ?? r.heading ?? r.name;
    return r._kind === "class" ? r._class_name : r.label ?? r.name;
  };
  const kind = (id) => ({ section: "note", thing: "instance", class: "class" })[rows.get(id)?._kind] ?? "entry";
  const mine = new Set(own.map(String));
  const end = (id) => (kind(id) !== "note" ? label(id) : mine.has(id) ? "this note" : `the note "${label(id)}"`);
  const out = { instances_created: [], classes_added: [], linked_to: [], relationships: [], earlier_notes_linked: [], earlier_notes_changed: [] };
  const had = new Set();
  const add = (list, item) => {
    const k = `${list}|${JSON.stringify(item)}`;
    if (!had.has(k)) (had.add(k), out[list].push(item));
  };
  for (const w of writes) {
    const [a, b] = [rid(w.a), rid(w.b)];
    if ((a && !seen.has(a)) || (b && !seen.has(b))) continue;
    if (w.edge && !shownEdges.has(String(w.edge))) continue;
    const cls = w.words ? classes.get(w.words) : null;
    if (w.kind === "instance") add("instances_created", { id: a, name: label(a), ...(cls ? { class: cls } : {}) });
    else if (w.kind === "class" && cls) add("classes_added", { id: a, name: label(a), class: cls });
    else if (w.kind === "link") add("linked_to", { ...(kind(b) === "class" ? {} : { id: b }), name: label(b), kind: kind(b) });
    else if (w.kind === "relationship") add("relationships", { a: end(a), how: w.words, b: end(b), ...(w.dependency && w.dependency !== "none" ? { dependency: w.dependency } : {}) });
    else if (w.kind === "note_link") add("earlier_notes_linked", { id: b, title: label(b), how: w.words });
    else if (w.kind === "note_changed") add("earlier_notes_changed", { id: b, title: label(b) });
  }
  return Object.fromEntries(Object.entries(out).filter(([, v]) => v.length));
}

/** JobWrite: what a job wrote; a document, never a vertex or an edge (R9) */
export async function ensureJobWriteSchema(db = realDb) {
  await db.adbCommand("CREATE DOCUMENT TYPE JobWrite IF NOT EXISTS").catch(() => {});
  for (const prop of ["job", "at", ...Object.values(COLUMNS)]) await db.adbCommand(`CREATE PROPERTY JobWrite.${prop} IF NOT EXISTS STRING`).catch(() => {});
  await db.adbCommand("CREATE INDEX IF NOT EXISTS ON JobWrite (job) NOTUNIQUE").catch(() => {});
}
