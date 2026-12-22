/**
 * The guard on workers' questions. A filing worker reads as the top of the organization (worker-audience.js, the user's
 * ruling), but its Held questions go to whoever put the note on record, who may stand lower. While a job runs, this
 * remembers what the worker was shown that the writer could not have read, and hold_piece (filing.js) is refused when its
 * words carry any of it; after REFUSALS_MAX refusals of a piece the question is built here from the note's own words.
 *
 * What it remembers: names, codes, numbers and dates from rows of tables the writer may not read (filing.js, at each
 * source read) and from instances and notes the writer does not see (every node a worker's tool result or brief names:
 * watchWorkerReads, loadMemory). What the writer can see is remembered too, and never refused; neither is anything in
 * the note's own words or the writer's own answers. It is stored (FilingRead), because an answered question resumes a
 * worker days later that still has its old reads in its conversation.
 *
 * Its limit: it matches values, not meaning. A paraphrase, a date written another way, or a plain "which Diep?" that
 * tells the writer there is more than one, passes. One kind of hint is caught (hintIn): words that count or tell apart
 * candidates ("the active one or the inactive one"), or say what a system holds of them, about a name of the note for
 * which the worker saw a hidden record.
 *
 * The thresholds are the builder's choices.
 */
import { adbQuery, ENTITY_LABEL, RID_RE } from "./db.js";
import { log } from "./context.js";
import { canSee, EVERYONE } from "./positions.js";
import { parseKey } from "./model/schema.js";
import { workerReader } from "./worker-audience.js";

/** a word shorter than this is no name to match (a two-letter surname is caught only within a full name) */
export const WORD_MIN = 3;
/** a number with fewer digits than this is too common to mean anything; a bare year never counts */
export const DIGITS_MIN = 3;
/** refusals of one piece before the question is built by code, and of one section whatever the pieces */
export const REFUSALS_MAX = 2;
export const SECTION_REFUSALS_MAX = 6;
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

/** ---- the memory of one job ---- */

const MEMORY = new Map(); // job -> memory; this process's copy of FilingRead
const fresh = () => ({ hidden: new Map(), seen: new Map(), refused: [], nodes: new Set(), lost: false, dirty: false });
/** one memory per process on the live database; an env over another database (the tests) keeps its own */
const jobsOf = (env) => (env.guardMemory ??= env.db?.adbQuery === adbQuery ? MEMORY : new Map());

/** the position whoever put the note on record reads from: the recorder's own (a check may have raised the note above them) */
const writerOf = (ctx) => ctx.recorder?.position ?? ctx.home;
/** does this job's worker read anything its note's writer could not */
export function guarded(env, ctx) {
  if (!env.positions || !ctx?.job) return false;
  const reader = workerReader(ctx.home, env.positions);
  const writer = writerOf(ctx);
  return reader !== writer && !canSee(env.positions, [writer], reader);
}

/**
 * The job's memory: this process's, else as stored. A job with entries on the log and nothing stored was read to by a
 * process that kept no memory (from before this guard): `lost`, and so is one that can't be loaded; its questions are
 * then built by code, since nothing can say what its worker saw.
 */
async function memoryOf(env, ctx) {
  const jobs = jobsOf(env);
  if (jobs.has(ctx.job)) return jobs.get(ctx.job);
  const loading = (async () => {
    const m = fresh();
    try {
      const row = (await env.db.adbQuery("SELECT reads FROM FilingRead WHERE job = :job LIMIT 1", { job: ctx.job }))[0];
      const stored = typeof row?.reads === "string" ? JSON.parse(row.reads) : null;
      if (stored) {
        for (const k of ["hidden", "seen"]) for (const it of stored[k] ?? []) m[k].set(JSON.stringify(it), it);
        m.refused = stored.refused ?? [];
        m.lost = stored.lost === true;
      } else if ((await env.store.entries({ worker: ctx.job })).length) m.lost = true;
      // the brief is a read too: the instances it named
      const briefs = await env.db.adbQuery("SELECT brief FROM BriefLog WHERE worker = :job LIMIT 5", { job: ctx.job });
      await addNodes(env, ctx, m, briefs.map((b) => String(b.brief ?? "")).join("\n"));
    } catch (e) {
      m.lost = true;
      log.warn(`question guard: job ${ctx.job.slice(0, 8)}: its reads couldn't be loaded, so its questions are built by code: ${String(e?.message ?? e).slice(0, 120)}`);
    }
    m.dirty = true;
    return m;
  })();
  jobs.set(ctx.job, loading);
  if (jobs.size > 500) jobs.delete(jobs.keys().next().value);
  return loading;
}

function put(m, side, item) {
  const it = packed(item);
  const key = JSON.stringify(it);
  if (key === "{}" || m[side].has(key)) return;
  if (m[side].size >= ITEMS_MAX) {
    // past the bound nothing can say what was seen: hidden reads make the memory lost, visible ones are just not kept
    if (side === "hidden") m.lost = true;
    return;
  }
  m[side].set(key, it);
  m.dirty = true;
}

/** saves run one after another for a job, so an older state never lands over a newer one */
async function save(env, ctx, m) {
  if (!m.dirty) return m.saving;
  m.dirty = false;
  const reads = JSON.stringify({ hidden: [...m.hidden.values()], seen: [...m.seen.values()], refused: m.refused, lost: m.lost });
  m.saving = (m.saving ?? Promise.resolve())
    .then(() => env.db.adbCommand("UPDATE FilingRead SET job = :job, reads = :reads, at = :at UPSERT WHERE job = :job", "sql", { job: ctx.job, reads, at: new Date().toISOString() }))
    .catch((e) => {
      m.dirty = true;
      log.warn(`question guard: job ${ctx.job.slice(0, 8)}: its reads weren't stored: ${String(e?.message ?? e).slice(0, 120)}`);
    });
  return m.saving;
}

/** rows of a source table the worker was shown; `writerMayRead`: whether the note's writer may read that table */
export async function rememberRows(env, ctx, rows, writerMayRead) {
  if (!guarded(env, ctx) || !rows?.length) return;
  const m = await memoryOf(env, ctx);
  for (const row of rows) {
    const it = newItem();
    for (const [col, v] of Object.entries(row ?? {})) addValue(it, v, { name: NAME_COLUMN.test(col), money: MONEY_COLUMN.test(col) });
    // a full name kept in two columns is a name too, either way round
    const part = (re) => Object.entries(row ?? {}).find(([c, v]) => re.test(c) && typeof v === "string" && v.trim())?.[1];
    const [first, last] = [part(/^(first|given).*name|^f_?name/i), part(/^(last|sur|family).*name|^l_?name/i)];
    if (first && last) for (const p of [`${first} ${last}`, `${last} ${first}`]) it.p.add(norm(p));
    put(m, writerMayRead ? "seen" : "hidden", it);
  }
  await save(env, ctx, m);
}

const NODE_COLUMNS = "@rid AS rid, _kind, _home, _homes, _doc_id, _written_by, label, name, heading, _doc_title, _alias_norms, _keys, text_identity, _text_full, _text_now";
async function addNodes(env, ctx, m, text, names = []) {
  const rids = [...new Set(String(text).match(/#\d+:\d+/g) ?? [])].filter((r) => RID_RE.test(r) && !m.nodes.has(r));
  const rows = [];
  for (let i = 0; i < rids.length; i += 100) rows.push(...(await env.db.adbQuery(`SELECT ${NODE_COLUMNS} FROM [${rids.slice(i, i + 100).join(",")}] WHERE _kind IN ['thing', 'section', 'document']`)));
  if (names.length) rows.push(...(await env.db.adbQuery(`SELECT ${NODE_COLUMNS} FROM ${ENTITY_LABEL} WHERE name IN :names AND _kind IN ['thing', 'section', 'document'] LIMIT 500`, { names })));
  for (const r of rows) {
    if (ctx.sections.includes(String(r.rid)) || r._doc_id === ctx.record) continue; // the note itself
    const homes = r._kind === "thing" && Array.isArray(r._homes) && r._homes.length ? r._homes : [r._home];
    const mine = Boolean(ctx.recorder?.person) && r._written_by === ctx.recorder.person;
    const it = newItem();
    for (const v of [r.label, r._kind === "thing" ? r.name : null, ...(r._alias_norms ?? [])]) addValue(it, v, { name: true });
    for (const k of r._keys ?? []) addValue(it, parseKey(k)?.row_key ?? null);
    for (const v of [r.heading, r._doc_title, r._kind === "thing" ? null : r.name, r.text_identity, r._text_full, r._text_now]) if (v) addProse(it, v);
    put(m, mine || homes.some((h) => h === EVERYONE || canSee(env.positions, [writerOf(ctx)], h)) ? "seen" : "hidden", it);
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
      // loaded before the call: at a new job's first call its log is still empty (memoryOf tells an old one by its entries)
      const { env, ctx } = await contextOf(identity);
      const on = ctx && guarded(env, ctx);
      if (on) await memoryOf(env, ctx);
      const out = await handler(...args);
      if (on) {
        try {
          await rememberResult(env, ctx, (out?.content ?? []).map((c) => c.text ?? "").join("\n"));
        } catch (e) {
          // what can't be remembered can't be guarded: this job's questions are built by code from here on
          const m = await memoryOf(env, ctx);
          Object.assign(m, { lost: true, dirty: true });
          await save(env, ctx, m);
          log.warn(`question guard: job ${ctx.job.slice(0, 8)}: a read couldn't be remembered (${name}): ${String(e?.message ?? e).slice(0, 120)}`);
        }
      }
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

/** the note's own words: its sections and title, and what the writer answered to this job's earlier questions */
async function ownText(env, ctx) {
  const secs = await Promise.all(ctx.sections.map(async (s) => (env.sectionText ? { text_identity: await env.sectionText(s) } : (await env.db.adbQuery(`SELECT heading, text_identity, _text_full FROM ${s} WHERE _kind = 'section'`))[0])));
  const doc = (await env.db.adbQuery(`SELECT name FROM ${ENTITY_LABEL} WHERE _kind = 'document' AND _doc_id = :d LIMIT 1`, { d: ctx.record }))[0];
  const answers = await env.db.adbQuery("SELECT answer FROM WorkerQuestion WHERE job_id = :job AND status = 'answered' AND asked_of = :p", { job: ctx.job, p: ctx.recorder?.person ?? "" });
  return { sections: new Map(ctx.sections.map((s, i) => [s, String(secs[i]?._text_full ?? secs[i]?.text_identity ?? "")])), all: [...secs.flatMap((s) => [s?.heading, s?.text_identity, s?._text_full]), doc?.name, ...answers.map((a) => a.answer)].filter(Boolean).join("\n") };
}

/** of these values, the ones an instance the writer sees carries in its name (read or not, the writer could know them) */
async function writerKnows(env, ctx, values) {
  const known = new Set();
  for (const v of values) {
    const rows = await env.db.adbQuery(`SELECT label, _home, _homes, _alias_norms FROM ${ENTITY_LABEL} WHERE _kind = 'thing' AND _norm LIKE :v LIMIT 200`, { v: `%${v.replace(/[%_]/g, "")}%` }).catch(() => []);
    if (rows.some((r) => [r.label, ...(r._alias_norms ?? [])].some((l) => ` ${norm(l)} `.includes(` ${v} `)) && (r._homes?.length ? r._homes : [r._home]).some((h) => h === EVERYONE || canSee(env.positions, [writerOf(ctx)], h)))) known.add(v);
  }
  return known;
}

/** the classes above the writer, by name: every brief lists them; one ordinary word (employee, pay) tells nothing */
async function hiddenClasses(env, ctx) {
  const rows = await env.db.adbQuery(`SELECT _class_name, _class_key, _home FROM ${ENTITY_LABEL} WHERE _kind = 'class' LIMIT 1000`).catch(() => []);
  return rows
    .filter((c) => c._class_name && !canSee(env.positions, [writerOf(ctx)], c._home))
    .map((c) => {
      const w = words(String(c._class_name).replace(/(\p{Ll})(\p{Lu})/gu, "$1 $2"));
      return w.length > 1 ? { p: [w.join(" ")] } : { n: w.filter((x) => x.length >= WORD_MIN && !COMMON.has(x) && !COMMON.has(x.replace(/s$/, ""))) };
    });
}

const samePiece = (a, b) => {
  const [x, y] = [new Set(words(a)), new Set(words(b))];
  return [...x].filter((w) => y.has(w)).length * 2 >= Math.min(x.size, y.size);
};
const clip = (s, n) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

/** a question no model worded: the piece's own words when they are clean, else the note's */
export const plainQuestion = (piece) => `A worker filing your note couldn't tell which record in the shop's systems this part is about: "${clip(piece, 400)}" Can you say it more exactly?`;

/**
 * hold_piece's question before it is asked: { ok, piece, question, built } to hold with, or { refuse } to send the
 * worker back. The piece is checked with the question: the writer is shown both. Never throws: a check that can't run
 * holds the piece with the plain question.
 */
export async function guardQuestion(env, ctx, { section, piece, question, cls = null, target = null }) {
  if (!guarded(env, ctx)) return { ok: true, piece, question };
  const tag = `question guard: job ${ctx.job.slice(0, 8)}, section ${section}`;
  let own = { sections: new Map(), all: "" };
  const built = (why, pieceIsClean) => {
    log.info(`${tag}: held with a question built by code (${why})`);
    const words_ = pieceIsClean ? piece : own.sections.get(section)?.trim() || "a part of your note";
    return { ok: true, piece: clip(words_, 1000), question: plainQuestion(words_), built: why };
  };
  try {
    own = await ownText(env, ctx);
    const m = await memoryOf(env, ctx);
    if (m.lost) return built("what its worker read isn't known", false);
    const hidden = [...m.hidden.values(), ...(await hiddenClasses(env, ctx))];
    const seen = [...m.seen.values()];
    const check = async (text) => {
      const first = matches(text, own.all, hidden, seen);
      const known = first.length ? await writerKnows(env, ctx, first.filter((f) => /^[\p{L}\p{N} ]+$/u.test(f.value)).map((f) => f.value)) : new Set();
      const hint = hintIn(text, own.all, hidden, seen);
      return [...first.filter((f) => !known.has(f.value)), ...(hint ? [hint] : [])];
    };
    const inQuestion = await check(question);
    const inPiece = await check(piece);
    const found = [...new Map([...inQuestion, ...inPiece].map((f) => [`${f.kind}|${f.value}`, f])).values()];
    if (!found.length) {
      m.refused = m.refused.filter((r) => !(r.section === section && samePiece(r.piece, piece)));
      m.dirty = true;
      await save(env, ctx, m);
      return { ok: true, piece, question };
    }
    const kinds = Object.entries(found.reduce((n, f) => ({ ...n, [f.kind]: (n[f.kind] ?? 0) + 1 }), {})).map(([k, n]) => `${n} ${k}${n > 1 ? "s" : ""}`).join(", ");
    let r = m.refused.find((x) => x.section === section && samePiece(x.piece, piece));
    const inSection = m.refused.filter((x) => x.section === section).reduce((n, x) => n + x.times, 0);
    if ((r?.times ?? 0) >= REFUSALS_MAX || inSection >= SECTION_REFUSALS_MAX) {
      m.refused = m.refused.filter((x) => x !== r);
      m.dirty = true;
      await save(env, ctx, m);
      return built(`refused ${r?.times ?? inSection} times; still ${kinds}`, !inPiece.length);
    }
    if (!r) m.refused.push((r = { section, piece, times: 0 }));
    // enough to hold it later if the worker never sends it again (openRefusals); the piece's words only when clean
    Object.assign(r, { times: r.times + 1, at: env.now(), clean: !inPiece.length, cls, target });
    m.dirty = true;
    await save(env, ctx, m);
    log.info(`${tag}: refused a question, ${r.times} of ${REFUSALS_MAX}: ${kinds}`);
    const hint = found.some((f) => f.kind === "hint");
    const values = found.filter((f) => f.kind !== "hint").map((f) => `"${f.value}"`);
    return {
      refuse: `Not held, and nobody was asked: the question or the piece carries what whoever wrote the note can't see${values.length ? ` (${values.join(", ")})` : ""}${hint ? `${values.length ? "; it also" : ": it"} tells how many records there are, how they differ, or what a system holds` : ""}. Call graph-rag_hold_piece again with a piece and a question in the note's own words only, and what people at the writer's position can see: no name, number or record you found elsewhere, nothing on how many you found, which is active, or what a system does or doesn't hold.`,
    };
  } catch (e) {
    log.warn(`${tag}: the check failed: ${String(e?.message ?? e).slice(0, 160)}`);
    return built("the check failed", false);
  }
}

/**
 * The holds refused and never sent again, as holds with a plain question (giveAccount asks): not those the worker has
 * since settled, by an entry for the same piece or for the same table of that section.
 */
export async function openRefusals(env, ctx) {
  if (!guarded(env, ctx)) return [];
  const m = await memoryOf(env, ctx);
  if (!m.refused.length) return [];
  const own = await ownText(env, ctx).catch(() => ({ sections: new Map() }));
  const later = await env.store.entries({ worker: ctx.job });
  const open = m.refused.filter((r) => r.target && !later.some((e) => e.section === r.section && String(e.at) >= String(r.at) && (samePiece(e.piece, r.piece) || (e.target?.table && e.target.table === r.target.table))));
  m.refused = [];
  m.dirty = true;
  await save(env, ctx, m);
  if (open.length) log.info(`question guard: job ${ctx.job.slice(0, 8)}: ${open.length} refused and not sent again, held with a question built by code`);
  return open.map((r) => {
    const text = r.clean ? r.piece : own.sections.get(r.section)?.trim() || "a part of your note";
    return { section: r.section, piece: clip(text, 1000), cls: r.cls, target: r.target, question: plainQuestion(text), built: `refused ${r.times} times and not sent again` };
  });
}

/** FilingRead: what a job's worker was shown, for this guard only; a document, never a vertex or an edge (R9) */
export async function ensureGuardSchema(db) {
  await db.adbCommand("CREATE DOCUMENT TYPE FilingRead IF NOT EXISTS").catch(() => {});
  for (const prop of ["job", "reads", "at"]) await db.adbCommand(`CREATE PROPERTY FilingRead.${prop} IF NOT EXISTS STRING`).catch(() => {});
  await db.adbCommand("CREATE INDEX IF NOT EXISTS ON FilingRead (job) UNIQUE").catch(() => {});
}
