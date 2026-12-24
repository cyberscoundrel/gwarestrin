/**
 * The guard on what a filing worker writes. A worker reads as the top of the organization (worker-audience.js; the
 * owner: "Linking workers should run admin for full link"), but what it writes is read lower down. While a job runs,
 * this remembers what the worker was shown and where each thing is seen from. Any text the worker writes (an earlier
 * note's new text, the words of a relationship or a link, a new instance's name) and its report to the caller are
 * refused when they carry a name, a code, a number or a date that one of the people who will read that text can't see.
 *
 * Who will read it: people at the home the text lands at, whoever wrote the note (a person always reads their own), and
 * for an earlier note also its own writer and anyone it was shared with (`readers`).
 *
 * What it remembers: rows of source tables (filing.js, at each source read, with the table's home) and every instance
 * and note a tool result or the brief names (watchWorkerReads, memoryOf). A value those readers can also see elsewhere
 * is never refused; neither is anything in the note's own words. It is stored (FilingRead) before the worker sees the
 * read, because a thread can go on in another process with its old reads still in its conversation. When nothing can say
 * what was read, every name and number that is not the note's own is refused.
 *
 * Its limit: it matches values, not meaning. A paraphrase, or a date written another way, passes.
 *
 * The thresholds are the builder's choices.
 */
import { adbQuery, ENTITY_LABEL, RID_RE } from "./db.js";
import { log } from "./context.js";
import { canSee, EVERYONE } from "./positions.js";
import { parseKey } from "./model/schema.js";

/** a word shorter than this is no name to match (a two-letter surname is caught only within a full name) */
export const WORD_MIN = 3;
/** a number with fewer digits than this is too common to mean anything; a bare year never counts */
export const DIGITS_MIN = 3;
/** a text value of more words than this is prose: only the names, codes and numbers in it count */
const PHRASE_WORDS_MAX = 6;
const ITEMS_MAX = 4000;

/** ordinary words of a shop and of questions: never matched alone, unless written as a name (capitalised inside a sentence) */
const COMMON = new Set(
  `a about above account active add after all also am an and another any are area as ask at back bar bay be been before being bench below between big black blue board both box brown building business but by call can car cart center certs change check city class clean clear close closed cnc code cold company complete completed contact cook corporation could count crew current customer customers daily data date day days dead deliver delivery department description did different do dock does done down draft drill due each early east employee employees end engineer entry equipment event every field file finish finished first fixture floor for forklift former four free friday from full gate general go good gray green grind grinder group had half hall hand hardware has have he head heat held her here high hill him his hold home hot hour hourly hours house how if in inactive inc inspect inspection inspector into invoice is it item its job jobs just keep king kind large last late lathe lead left less level lift like line list little llc load location long lot low ltd machine machines machining machinist main maintenance make manager manufacturing mark material may me mean mill monday month more most move much my name need needs new next night no none normal north not note notes now number of off office old on one only open operation operations operator or order orders organization other our out over overtime own page paid paint part parts pay payment people per person phone pick piece plan plant please position post present press price process product production project purchase put quality quantity quote rate rates raw ready receive received receiving record records red regular release released repair request resource rework right role room row rows run running sales same saturday scrap second section see service set setup several shall she shift ship shipment shipping shop short should side since size small some sort source south spare special stand standard start state status steel still stock stone stop storage store street such sunday supervisor supplier supply system table tag take team technician terminated test than that the their them then there these they thing third this those three thursday time title to today tomorrow tool tooling tools top truck tuesday turn turner two type under unit unknown until up update upon us use used value vendor vendors very wait warehouse was way we wednesday week welder welding well were west what when where whether which while white who whole why will with wood work worker workers working would year yes yesterday yet you young your
  january february march april june july august september october november december`.split(/\s+/),
);
const NAME_COLUMN = /name|first|last|middle|nick|initial|contact|employee|person|user|login|email|address/i;

const words = (s) =>
  String(s ?? "")
    .toLowerCase()
    .match(/[\p{L}\p{N}]+/gu) ?? [];
const norm = (s) => words(s).join(" ");
const DATE = /\d{4}-\d{2}-\d{2}/g;
const NUMBER = /(?<![\p{L}\p{N}.])\d[\d,]*(?:\.\d+)?(?![\p{L}\p{N}])/gu;
const YEAR = /^(19|20)\d\d$/;
/** an amount of money may be shorter: two digits count when they are written as money ($24, 24 an hour) */
const MONEY = /\$\s?(\d[\d,]*(?:\.\d+)?)|\b(\d[\d,]*(?:\.\d+)?)\s?(?:dollars|(?:\/|an|per)\s?h(?:ou)?r?\b)/gi;
const MONEY_COLUMN = /pay|wage|salary|rate|cost|price|amount|limit/i;
const moneyIn = (s) => [...String(s ?? "").matchAll(MONEY)].map((m) => (m[1] ?? m[2]).replace(/,/g, "")).filter((n) => n.replace(/\D/g, "").length >= 2).map((n) => `$${Number(n)}`);
/** the numbers in a text that can tell something, each in one spelling ($21.50 and 21.5 are one) */
const numbersIn = (s) =>
  [...String(s ?? "").replace(DATE, " ").matchAll(NUMBER)]
    .map((m) => m[0].replace(/,/g, ""))
    .filter((n) => n.replace(/\D/g, "").length >= DIGITS_MIN && !YEAR.test(n))
    .map((n) => (n.length > 15 ? n : String(Number(n))));
const datesIn = (s) => String(s ?? "").match(DATE) ?? [];
const isCode = (w) => (/\d/.test(w) && /\p{L}/u.test(w) && w.length >= WORD_MIN) || (/^\p{Lu}{4,}$/u.test(w) && !COMMON.has(w.toLowerCase()));

/** the capitalised names in prose: runs of two or more, and a lone one that doesn't start its sentence */
function namesIn(text) {
  const out = { p: [], n: [] };
  for (const m of String(text ?? "").matchAll(/\p{Lu}[\p{L}\p{N}'’]*(?:[ \t-]+\p{Lu}[\p{L}\p{N}'’]*)*/gu)) {
    let run = words(m[0].replace(/['’]s\b/g, ""));
    const starts = m.index === 0 || /[.!?:\n"“(]\s*$/.test(String(text).slice(0, m.index));
    while (run.length && COMMON.has(run[0])) run = run.slice(1);
    while (run.length && COMMON.has(run.at(-1))) run = run.slice(0, -1);
    if (!run.length || (run.length === 1 && starts && words(m[0]).length === 1)) continue;
    if (run.length > 1) out.p.push(run.join(" "));
    out.n.push(...run.filter((w) => w.length >= WORD_MIN && !/^\d+$/.test(w) && !COMMON.has(w)));
  }
  return out;
}

/** an item: { p: phrases, n: words of names, c: codes, d: numbers and dates } */
const newItem = () => ({ p: new Set(), n: new Set(), c: new Set(), d: new Set() });
const packed = (it) => Object.fromEntries(Object.entries(it).map(([k, v]) => [k, [...v]]).filter(([, v]) => v.length));
function addProse(it, s) {
  const names = namesIn(s);
  for (const p of names.p) it.p.add(p);
  for (const n of names.n) it.n.add(n);
  for (const w of String(s).match(/[\p{L}\p{N}]+/gu) ?? []) if (isCode(w)) it.c.add(w.toLowerCase());
  for (const d of [...numbersIn(s), ...moneyIn(s), ...datesIn(s)]) it.d.add(d);
}
function addValue(it, v, { name = false, money = false } = {}) {
  if (v === null || v === undefined || typeof v === "boolean") return;
  if (typeof v === "object") return void Object.entries(v).forEach(([k, x]) => addValue(it, x, { name: name || NAME_COLUMN.test(k) }));
  const s = String(v).trim();
  if (money && /^\d{2,}(\.\d+)?$/.test(s)) it.d.add(`$${Number(s)}`);
  for (const d of [...numbersIn(s), ...moneyIn(s), ...datesIn(s)]) it.d.add(d);
  const w = words(s);
  if (!w.length || typeof v === "number" || /^[\d\s.,:TZ+-]+$/.test(s)) return;
  if (w.length > PHRASE_WORDS_MAX) return addProse(it, s);
  for (const x of s.match(/[\p{L}\p{N}]+/gu) ?? []) if (isCode(x)) it.c.add(x.toLowerCase());
  const telling = w.filter((x) => x.length >= WORD_MIN && !/^\d+$/.test(x) && (name || !COMMON.has(x)));
  if (w.length > 1 && telling.length) it.p.add(w.join(" "));
  // a value of one word, or a name's words; the other words of a phrase count only as the phrase
  if (w.length === 1 || name || (w.length <= 3 && /^(\p{Lu}[\p{L}'’.-]*[\s,]*)+$/u.test(s))) for (const x of telling) it.n.add(x);
}

/** ---- who reads what ---- */

/** can this reader ({ positions, person? }) see a thing seen from any of `h`, or written by `by` */
export const readerSees = (positions, reader, { h = [], by = null }) =>
  h.some((x) => x === EVERYONE || canSee(positions, reader.positions, x)) || Boolean(reader.person && by && by === reader.person);

/** who reads what a job writes at its note's home: people there, and whoever put the note on the graph */
export const readersOf = (ctx) => [{ positions: [ctx.home] }, ...(ctx.recorder?.person ? [{ positions: [ctx.recorder.position ?? ctx.home], person: ctx.recorder.person }] : [])];

/** can any of these readers miss something the worker reads (people at the top see everything) */
export const guarded = (env, ctx, readers = readersOf(ctx)) => Boolean(env.positions && ctx?.job) && readers.some((r) => !canSee(env.positions, r.positions, env.positions.root));

/** ---- the memory of one job ---- */

const MEMORY = new Map(); // job -> memory; this process's copy of FilingRead
/** one memory per process on the live database; an env over another database (the tests) keeps its own */
const jobsOf = (env) => (env.guardMemory ??= env.db?.adbQuery === adbQuery ? MEMORY : new Map());
const stored = (m) => JSON.stringify({ items: [...m.items.values()], lost: m.lost });

/**
 * A thread's memory is opened before its first brief goes out. A job without one was read to by a process that kept
 * none, so nothing can say what its worker saw (`lost`). Throws when it can't be stored: the brief isn't sent then.
 */
export async function openMemory(db, job) {
  const had = await db.adbQuery("SELECT job FROM FilingRead WHERE job = :job LIMIT 1", { job });
  if (!had.length) await db.adbCommand("INSERT INTO FilingRead SET job = :job, reads = :reads, at = :at", "sql", { job, reads: JSON.stringify({ items: [], lost: false }), at: new Date().toISOString() });
}

/** the job's memory: this process's, else as stored; `lost` when there is none or it can't be read */
async function memoryOf(env, ctx) {
  const jobs = jobsOf(env);
  if (jobs.has(ctx.job)) return jobs.get(ctx.job);
  const loading = (async () => {
    const m = { items: new Map(), nodes: new Set(), lost: false, dirty: false };
    try {
      const row = (await env.db.adbQuery("SELECT reads FROM FilingRead WHERE job = :job LIMIT 1", { job: ctx.job }))[0];
      const had = typeof row?.reads === "string" ? JSON.parse(row.reads) : null;
      for (const it of had?.items ?? []) m.items.set(JSON.stringify(it), it);
      m.lost = !Array.isArray(had?.items) || had.lost === true;
      // the brief is a read too: the instances it named
      const briefs = await env.db.adbQuery("SELECT brief FROM BriefLog WHERE worker = :job LIMIT 5", { job: ctx.job });
      await addNodes(env, ctx, m, briefs.map((b) => String(b.brief ?? "")).join("\n"));
    } catch (e) {
      m.lost = true;
      log.warn(`write guard: job ${ctx.job.slice(0, 8)}: its reads couldn't be loaded, so it writes only the note's own names and numbers: ${String(e?.message ?? e).slice(0, 120)}`);
    }
    return m;
  })();
  jobs.set(ctx.job, loading);
  if (jobs.size > 500) jobs.delete(jobs.keys().next().value);
  return loading;
}

/** remember one item, with the homes it is seen from and the person who wrote it */
function put(m, item, homes, by = null) {
  const values = packed(item);
  if (!Object.keys(values).length) return;
  const it = { ...values, h: [...new Set(homes.filter(Boolean))], ...(by ? { by } : {}) };
  const key = JSON.stringify(it);
  if (m.items.has(key)) return;
  if (m.items.size >= ITEMS_MAX) m.lost = true; // past the bound nothing can say what was seen
  else m.items.set(key, it);
  m.dirty = true;
}

/** store it; saves run one after another for a job. Throws when it can't: the worker is then not shown what it read */
async function save(env, ctx, m) {
  if (m.dirty) {
    m.dirty = false;
    const reads = stored(m);
    m.saving = (m.saving ?? Promise.resolve())
      .catch(() => {})
      .then(() => env.db.adbCommand("UPDATE FilingRead SET job = :job, reads = :reads, at = :at UPSERT WHERE job = :job", "sql", { job: ctx.job, reads, at: new Date().toISOString() }));
  }
  try {
    await m.saving;
  } catch (e) {
    m.dirty = true;
    log.warn(`write guard: job ${ctx.job.slice(0, 8)}: its reads weren't stored: ${String(e?.message ?? e).slice(0, 120)}`);
    throw Object.assign(new Error("the knowledge graph couldn't store its record of this read, so it isn't shown: call the tool again"), { refused: true });
  }
}

/** rows of a source table the worker was shown; `home`: where that table is read from */
export async function rememberRows(env, ctx, rows, home) {
  if (!guarded(env, ctx) || !rows?.length) return;
  const m = await memoryOf(env, ctx);
  for (const row of rows) {
    const it = newItem();
    for (const [col, v] of Object.entries(row ?? {})) addValue(it, v, { name: NAME_COLUMN.test(col), money: MONEY_COLUMN.test(col) });
    // a full name kept in two columns is a name too, either way round
    const part = (re) => Object.entries(row ?? {}).find(([c, v]) => re.test(c) && typeof v === "string" && v.trim())?.[1];
    const [first, last] = [part(/^(first|given).*name|^f_?name/i), part(/^(last|sur|family).*name|^l_?name/i)];
    if (first && last) for (const p of [`${first} ${last}`, `${last} ${first}`]) it.p.add(norm(p));
    put(m, it, [home]);
  }
  await save(env, ctx, m);
}

const NODE_COLUMNS = "@rid AS rid, _kind, _home, _homes, _doc_id, _written_by, label, name, heading, _doc_title, _alias_norms, _keys, _held_keys, text_identity, _text_full, _text_now";
async function addNodes(env, ctx, m, text, names = []) {
  const rids = [...new Set(String(text).match(/#\d+:\d+/g) ?? [])].filter((r) => RID_RE.test(r) && !m.nodes.has(r));
  const rows = [];
  for (let i = 0; i < rids.length; i += 100) rows.push(...(await env.db.adbQuery(`SELECT ${NODE_COLUMNS} FROM [${rids.slice(i, i + 100).join(",")}] WHERE _kind IN ['thing', 'section', 'document']`)));
  if (names.length) rows.push(...(await env.db.adbQuery(`SELECT ${NODE_COLUMNS} FROM ${ENTITY_LABEL} WHERE name IN :names AND _kind IN ['thing', 'section', 'document'] LIMIT 500`, { names })));
  for (const r of rows) {
    if (ctx.sections.includes(String(r.rid))) continue; // the note itself
    const it = newItem();
    for (const v of [r.label, r._kind === "thing" ? r.name : null, ...(r._alias_norms ?? [])]) addValue(it, v, { name: true });
    for (const k of r._keys ?? []) addValue(it, parseKey(k)?.row_key ?? null);
    for (const v of [r.heading, r._doc_title, r._kind === "thing" ? null : r.name, r.text_identity, r._text_full, r._text_now]) if (v) addProse(it, v);
    put(m, it, r._kind === "thing" ? [r._home, ...(r._homes ?? [])] : [r._home], r._written_by ?? null);
    // a key held for the readers of its table only
    for (const k of r._held_keys ?? []) {
      const [home, key] = String(k).split("\t");
      const own = newItem();
      addValue(own, parseKey(key)?.row_key ?? null);
      put(m, own, [home]);
    }
  }
  for (const r of rids) m.nodes.add(r);
}

/** every node a worker's tool result names: by its record id, or by name where a search gives only that */
export async function rememberResult(env, ctx, text) {
  if (!guarded(env, ctx)) return;
  const m = await memoryOf(env, ctx);
  const names = new Set();
  const walk = (v, k) => {
    if (typeof v === "string") return void (["name", "names", "document", "title"].includes(k) && v.length <= 300 && names.add(v));
    if (v && typeof v === "object") for (const [key, x] of Object.entries(v)) walk(x, Array.isArray(v) ? k : key);
  };
  try {
    walk(JSON.parse(text));
  } catch {
    /* not JSON: its record ids are enough */
  }
  await addNodes(env, ctx, m, text, [...names].slice(0, 300));
  await save(env, ctx, m);
}

/** wrap a worker's MCP server: what each tool answers is remembered before the worker sees it */
export function watchWorkerReads(server, identity, contextOf) {
  const register = server.tool.bind(server);
  server.tool = (name, ...rest) => {
    const handler = rest.pop();
    return register(name, ...rest, async (...args) => {
      const out = await handler(...args);
      const { env, ctx } = await contextOf(identity);
      if (ctx) await rememberResult(env, ctx, (out?.content ?? []).map((c) => c.text ?? "").join("\n"));
      return out;
    });
  };
  return server;
}

/** ---- the check ---- */

/** words that count candidates, tell them apart, or say what a system holds (or doesn't) of them; "the record" alone is the note */
const HINTS = [
  /\b(two|three|four|five|several|multiple|both|more than one|another|duplicates?|\d+) (?:\p{L}+ ){0,2}(records?|entries|rows|people|persons?|employees?|ones|of them|with|named|called|by that name)\b/iu,
  /\b(there (are|is)|we have|i (see|find|found)) (two|three|four|five|several|multiple|more than one|another)\b/i,
  /\bwhich (one )?of (the|these|those|them)\b/i,
  /\bthe (active|inactive|former|terminated|retired|other|older|newer|one (who|that|with|currently))\b/i,
  /\b(inactive|terminated|no longer (active|employed|with))\b/i,
  /\bour (?:\p{L}+ ){0,2}(records?|systems?|books|database|tables?|files?|roster|payroll|directory)\b/iu,
  /\bthe (?:\p{L}+ ){0,2}(records|systems?|books|database|tables?|roster|payroll|directory)\b/iu,
];

const ownWords = (own) => ({ text: ` ${norm(own)} `, words: new Set(words(own)), d: new Set([...numbersIn(own), ...moneyIn(own), ...datesIn(own)]), raw: String(own).toLowerCase() });

/** what of `text` matches the hidden items and is in neither the note's own words nor what the writer sees: [{ kind, value }] */
export function matches(text, own, hidden, seen, seenAlone = () => false) {
  const o = ownWords(own);
  const t = ` ${norm(text)} `;
  const tw = new Set(words(text));
  const td = new Set([...numbersIn(text), ...moneyIn(text), ...datesIn(text)]);
  // words written as names inside a sentence: an ordinary word that is also a surname counts only so
  const asName = new Set([...String(text).matchAll(/(?<=[\p{L}\p{N},;'’)] )\p{Lu}\p{Ll}[\p{L}]*/gu)].map((m) => m[0].toLowerCase()));
  const vis = { p: new Set(), n: new Set(), c: new Set(), d: new Set() };
  for (const it of seen) {
    for (const k of Object.keys(vis)) for (const v of it[k] ?? []) vis[k].add(v);
    for (const p of it.p ?? []) for (const w of p.split(" ")) vis.n.add(w);
  }
  const out = new Map();
  const hit = (kind, value) => out.set(`${kind}|${value}`, { kind, value });
  for (const it of hidden) {
    for (const p of it.p ?? []) if (t.includes(` ${p} `) && !o.text.includes(` ${p} `) && !vis.p.has(p) && !seenAlone(p)) hit("name", p);
    for (const [kind, k] of [["name", "n"], ["code", "c"]])
      for (const w of it[k] ?? []) if (tw.has(w) && !o.words.has(w) && !vis.n.has(w) && !vis.c.has(w) && !seenAlone(w) && (kind === "code" || !COMMON.has(w) || asName.has(w))) hit(kind, w);
    for (const d of it.d ?? []) if (td.has(d) && !o.d.has(d) && !vis.d.has(d) && !seenAlone(d)) hit(/-/.test(d) ? "date" : "number", d);
  }
  return [...out.values()];
}

/**
 * The hint a value can't show: the question counts or tells apart candidates for a name of the note, or says what a system
 * holds of it ("not yet set in the employee system"), the worker saw a hidden record by that name, and the writer sees
 * fewer than two. A hint in the note's own words is the writer's.
 */
export function hintIn(text, own, hidden, seen) {
  const said = HINTS.map((re) => re.exec(text)?.[0]).filter((h) => h && !String(own).toLowerCase().includes(h.toLowerCase()));
  if (!said.length) return null;
  const o = ownWords(own).words;
  const about = words(text).map((w) => (o.has(w) ? w : w.replace(/s$/, ""))).filter((w) => o.has(w) && w.length >= WORD_MIN && !COMMON.has(w));
  for (const w of new Set(about)) {
    const by = (items) => items.filter((it) => (it.n ?? []).includes(w)).length;
    if (by(hidden) && by(seen) < 2) return { kind: "hint", value: w };
  }
  return null;
}

/** the note's own words: its sections, and its title when those who read the text see it too */
async function ownText(env, ctx, readers) {
  const secs = await Promise.all(ctx.sections.map(async (s) => (env.sectionText ? { text_identity: await env.sectionText(s) } : (await env.db.adbQuery(`SELECT heading, text_identity, _text_full FROM ${s} WHERE _kind = 'section'`))[0])));
  const doc = (await env.db.adbQuery(`SELECT name, _home, _written_by FROM ${ENTITY_LABEL} WHERE _kind = 'document' AND _doc_id = :d LIMIT 1`, { d: ctx.record }))[0];
  const title = doc && readers.every((r) => readerSees(env.positions, r, { h: [doc._home], by: doc._written_by })) ? doc.name : null;
  return [...secs.flatMap((s) => [s?.heading, s?.text_identity, s?._text_full]), title].filter(Boolean).join("\n");
}

/** of these values, the ones an instance this reader sees carries in its name (read or not, the reader could know them) */
async function readerKnows(env, reader, values) {
  const known = new Set();
  for (const v of values) {
    const rows = await env.db.adbQuery(`SELECT label, _home, _homes, _alias_norms FROM ${ENTITY_LABEL} WHERE _kind = 'thing' AND _norm LIKE :v LIMIT 200`, { v: `%${v.replace(/[%_]/g, "")}%` }).catch(() => []);
    if (rows.some((r) => [r.label, ...(r._alias_norms ?? [])].some((l) => ` ${norm(l)} `.includes(` ${v} `)) && readerSees(env.positions, reader, { h: [r._home, ...(r._homes ?? [])].filter(Boolean) }))) known.add(v);
  }
  return known;
}

/** the classes, by name: every brief lists them all; one ordinary word (employee, pay) tells nothing */
async function classItems(env) {
  const rows = await env.db.adbQuery(`SELECT _class_name, _class_key, _home FROM ${ENTITY_LABEL} WHERE _kind = 'class' LIMIT 1000`);
  return rows
    .filter((c) => c._class_name)
    .map((c) => {
      const w = words(String(c._class_name).replace(/(\p{Ll})(\p{Lu})/gu, "$1 $2"));
      return { ...(w.length > 1 ? { p: [w.join(" ")] } : { n: w.filter((x) => x.length >= WORD_MIN && !COMMON.has(x) && !COMMON.has(x.replace(/s$/, ""))) }), h: [c._home].filter(Boolean) };
    });
}

/** with no memory to go by: every name and number of the text that is not the note's own */
function notOwn(text, own) {
  const o = ownWords(own);
  const w = (String(text).match(/[\p{L}\p{N}]+/gu) ?? []).filter((x) => /\p{Lu}|\d/u.test(x) && !COMMON.has(x.toLowerCase()) && !o.words.has(x.toLowerCase()));
  return [...new Set(w.map((x) => x.toLowerCase()))].map((value) => ({ kind: /^\d+$/.test(value) ? "number" : "name", value }));
}

/**
 * What of a worker's text one of its readers can't see: [{ kind, value }], empty when it may be written. `own`: more
 * words those readers have already (an earlier note's text as it was). `hints`: also what tells hidden records apart.
 * Throws when the check can't run: nothing is written unchecked.
 */
export async function hiddenIn(env, ctx, text, { readers = readersOf(ctx), own = "", hints = false } = {}) {
  if (!guarded(env, ctx, readers) || !String(text ?? "").trim()) return [];
  const mine = `${await ownText(env, ctx, readers)}\n${own}`;
  const m = await memoryOf(env, ctx);
  if (m.lost) return notOwn(text, mine);
  const items = [...m.items.values(), ...(await classItems(env))];
  const found = new Map();
  for (const reader of readers) {
    const seen = [];
    const hidden = [];
    for (const it of items) (readerSees(env.positions, reader, it) ? seen : hidden).push(it);
    const hits = matches(text, mine, hidden, seen);
    const known = hits.length ? await readerKnows(env, reader, hits.filter((f) => /^[\p{L}\p{N} ]+$/u.test(f.value)).map((f) => f.value)) : new Set();
    const hint = hints ? hintIn(text, mine, hidden, seen) : null;
    for (const f of [...hits.filter((x) => !known.has(x.value)), ...(hint ? [hint] : [])]) found.set(`${f.kind}|${f.value}`, f);
  }
  return [...found.values()];
}

const counted = (found) => Object.entries(found.reduce((n, f) => ({ ...n, [f.kind]: (n[f.kind] ?? 0) + 1 }), {})).map(([k, n]) => `${n} ${k}${n > 1 ? "s" : ""}`).join(", ");

/** refuse a worker's text its readers may not see (`what` it is, in plain words); what is logged is a count, never a value */
export async function guardText(env, ctx, text, what, opts = {}) {
  const found = await hiddenIn(env, ctx, text, opts);
  if (!found.length) return;
  log.info(`write guard: job ${ctx.job.slice(0, 8)}: refused ${what}: ${counted(found)}`);
  await env.refusedWrite?.(ctx, { what, found: counted(found) });
  throw Object.assign(new Error(`Not written: ${what} carries what people who will read it can't see (${found.map((f) => `"${f.value}"`).join(", ")}), which you found above them. Say it again without that, in the note's own words, or leave it out.`), { refused: true });
}

/** FilingRead: what a job's worker was shown, for this guard only; a document, never a vertex or an edge (R9) */
export async function ensureGuardSchema(db) {
  await db.adbCommand("CREATE DOCUMENT TYPE FilingRead IF NOT EXISTS").catch(() => {});
  for (const prop of ["job", "reads", "at"]) await db.adbCommand(`CREATE PROPERTY FilingRead.${prop} IF NOT EXISTS STRING`).catch(() => {});
  await db.adbCommand("CREATE INDEX IF NOT EXISTS ON FilingRead (job) UNIQUE").catch(() => {});
}
