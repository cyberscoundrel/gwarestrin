// The write pipeline's three model questions, each answered as one JSON object with fixed choices:
//   split   (step 1, once per record)   the note into pieces
//   choose  (step 3, twice per piece)   which found rows the piece means, where it goes, which row it writes
//   fill    (step 4, twice per piece)   the form for the row, and for a graph note its class and content
// Each of choose and fill has two wordings, A and B. The second opinion (step 7) is wording B with the choices in
// another order: the same information, nothing more. Every builder returns { system, user, check, meta }: `check`
// names what is wrong with an answer (a missing key, a value outside the choices), and `meta` is the same choices as
// data, which only the dry run's fake model reads.
import { rowLine } from "./candidates.mjs";
import { columnLine } from "./forms.mjs";
import { prng } from "../records.mjs";

const short = (t) => String(t).replace(/^dbo_/, "");

/** a seeded shuffle: reader A keeps the order, reader B gets one made from the piece's own seed */
export function shuffled(list, seed) {
  if (seed === null || seed === undefined) return [...list];
  const rand = prng(seed);
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
export const seedOf = (...parts) => {
  let h = 2166136261;
  for (const c of parts.join("|")) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return h;
};

const header = (rec) => {
  const d = rec.document;
  return [`Written by: ${d.recorded_by} (position: ${d.position}).`, `The record's own day: ${String(d.recorded_at).slice(0, 10)}.`, `Title: ${JSON.stringify(d.title)}`, `The note:`, ...d.sections.map((s, i) => `${d.sections.length > 1 ? `[section ${i + 1}] ` : ""}"""${s.text}"""`)].join("\n");
};

// ---- step 1: split ----

const SPLIT_SYSTEM = `You split a short work note from a machine shop into pieces for filing.

A piece is one statement that would be filed on its own: one fact, one change, one request, one question or one plan. Two statements that would go to two different places are two pieces, even inside one sentence. A note that says one thing is one piece. A reason, a condition or a detail stays with the statement it belongs to.

Rules:
- Copy each piece word for word from the note: a continuous run of the note's own words. Change nothing, add nothing.
- Every part of the note that says something belongs to exactly one piece. Leave nothing out and repeat nothing.
- Don't split a name, a number or an id away from the statement about it.

Answer with one JSON object and nothing else:
{"pieces": [{"section": 1, "text": "..."}]}
"section" is the number of the note's section the piece is copied from (1 when the note has one section).`;

/**
 * `fenced`: the layout used after runs P-1 and P-2, where one split copied the lines about the record as pieces: the
 * note is set apart under its own heading and the lines about the record are said not to be part of it.
 */
export function splitPrompt(rec, { fenced = false } = {}) {
  const n = rec.document.sections.length;
  const d = rec.document;
  const user = fenced
    ? ["ABOUT THE RECORD (not part of the note: never copy a piece from these lines)", `Written by: ${d.recorded_by} (position: ${d.position}).`, `The record's own day: ${String(d.recorded_at).slice(0, 10)}.`, `Title: ${JSON.stringify(d.title)}`, "", "THE NOTE (split only this)", ...d.sections.map((s, i) => `${d.sections.length > 1 ? `[section ${i + 1}] ` : ""}"""${s.text}"""`)].join("\n")
    : header(rec);
  return {
    system: SPLIT_SYSTEM,
    user,
    meta: { step: "split", sections: rec.document.sections.map((s) => s.text) },
    check(v) {
      const p = [];
      if (!v || !Array.isArray(v.pieces) || !v.pieces.length) return ['"pieces" must be a list with at least one piece'];
      v.pieces.forEach((x, i) => {
        if (!x || typeof x.text !== "string" || x.text.trim().length < 3) p.push(`pieces[${i}].text must be the piece's words`);
        const s = Number(x?.section ?? 1);
        if (!Number.isInteger(s) || s < 1 || s > n) p.push(`pieces[${i}].section must be a section number from 1 to ${n}`);
      });
      return p;
    },
  };
}

// ---- step 3: choose ----

const CHOOSE_SYSTEM = {
  A: `You file one piece of a work note from a machine shop. Code has already searched the shop's database and its knowledge graph for every name, number and id in the piece. You only choose among what it found. You never invent a row, a key or a name.

Decide four things.

1. "mentions": for each numbered mention, which of its listed rows the piece means. Give that row's id; or "none" when the piece means none of them (the word only looks alike); or "cant_tell" when it means one of them and the note doesn't say which.

2. "unmatched": for each name the search found nowhere: "new:<class>" when it is a lasting individual the shop would know by name (a person, a company, a machine) that the database doesn't hold, with the class it belongs under; "not_a_thing" when it is an ordinary word, a date, a note's code or anything else; "cant_tell" when you can't say.

3. "destination": where the piece goes.
   - "source": it states a fact that a column of a database row holds. Something changed or was done: a status, a quantity, a date, a maintenance job, an order placed.
   - "graph": the database has no column for what it says: a need, a request nobody granted yet, a question, a plan, a reason, an opinion, an observation. It is kept as a note linked to the things it mentions.
   - "both": a row changes, and the piece also says something no column holds.
   - "neither": it says nothing worth keeping.

4. "target": only when the destination is "source" or "both". The id of the row that changes; or "new_row:<Table>" when a row is added to that table; or "cant_tell" when a row should change and the note doesn't say which of several. In every other case "none".

Something that might happen, is wanted or is asked about changes no row.

Answer with one JSON object and nothing else.`,
  B: `Your job: decide how one piece of a machine shop's work note is filed. A program searched the shop database and the knowledge graph for each name, number and id in the piece, and lists what it found below. Pick only from that list. Do not make up rows, keys or names.

Give four answers in one JSON object, and no other text.

"destination" says where the piece belongs:
   - "neither": there is nothing in it worth keeping.
   - "graph": it is a need, an unanswered request, a question, a plan, a reason, an opinion or an observation, which no database column holds. It becomes a note attached to the things it mentions.
   - "source": it reports a fact that belongs in a column of a database row, because something was done or changed (a status, a quantity, a date, maintenance work, an order placed).
   - "both": it changes a row and also says more than the columns can hold.

"target" is the row written, and is "none" unless the destination is "source" or "both". Then it is the id of the row to change, or "new_row:<Table>" for a row to add to that table, or "cant_tell" if a row should change but the note does not settle which one.

"mentions" has one entry per numbered mention: the id of the listed row that the piece really means, "none" if it means none of the listed rows (a look-alike word), or "cant_tell" if it means one of them but the note does not settle which.

"unmatched" has one entry per name that was found nowhere: "not_a_thing" for a common word, a date, a note code or the like; "new:<class>" for a lasting individual with a name (a person, a company, a machine) that the database lacks, under the class given; "cant_tell" if unsure.

A wish, a question or something that only may happen does not change a row.`,
};

const tableLine = (info) => {
  const cols = info.columns.map((c) => (c.kind === "key" ? `${c.name} (key)` : c.kind === "choice" ? `${c.name} (${c.values.join("|")})` : c.kind === "yesno" ? `${c.name} (yes/no)` : c.kind === "reference" ? `${c.name} (a ${short(c.references)} key)` : c.kind === "number" ? `${c.name} (number)` : c.kind === "date" ? `${c.name} (date)` : c.name));
  return `- ${short(info.table)}: ${cols.join(", ")}`;
};

/**
 * `shortlist`: candidates.mjs findCandidates; `piece`: { text, section }; `thingClasses`: [{ key, name }] a new
 * individual may fall under; `reader`: "A" | "B"; `seed`: the shuffle's seed for reader B.
 */
export function choosePrompt({ rec, piece, shortlist, thingClasses, reader = "A", seed = 0 }) {
  const sh = (list, salt) => (reader === "B" ? shuffled(list, seedOf(seed, salt)) : [...list]);
  const c = shortlist.candidates;
  const open = shortlist.groups.filter((g) => !g.auto);
  const auto = shortlist.groups.filter((g) => g.auto);
  const L = [];
  const mentions = () => {
    L.push("MENTIONS");
    if (!open.length) L.push("(none to decide)");
    for (const g of sh(open, "groups")) {
      L.push(`${g.id}: ${JSON.stringify(g.term)} in ${g.table === "graph" ? "the graph" : short(g.table)}`);
      for (const id of sh(g.candidates, g.id)) L.push(`   ${id}: ${rowLine(c[id])}`);
    }
    if (auto.length) {
      L.push("", "ALREADY SETTLED BY CODE (their exact ids are in the piece)");
      for (const g of auto) L.push(`   ${g.candidates[0]}: ${rowLine(c[g.candidates[0]])}`);
    }
  };
  const others = () => {
    if (shortlist.related.length) {
      L.push("", "CONNECTED ROWS (not named in the piece; rows of other tables that point at the rows above)");
      for (const id of sh(shortlist.related, "related")) L.push(`   ${id}: ${rowLine(c[id])}  [through ${c[id].terms.join(", ")}]`);
    }
    if (shortlist.context.length) {
      L.push("", "ROWS NAMED ELSEWHERE IN THE NOTE");
      for (const id of sh(shortlist.context, "context")) L.push(`   ${id}: ${rowLine(c[id])}`);
    }
  };
  const unmatched = () => {
    L.push("", "NAMES FOUND NOWHERE");
    if (!shortlist.unmatched.length) L.push("(none)");
    for (const u of sh(shortlist.unmatched, "unmatched")) L.push(`${u.id}: ${JSON.stringify(u.term)}`);
    if (shortlist.unmatched.length) L.push(`Classes a new individual may fall under: ${sh(thingClasses, "classes").map((k) => k.key).join(", ")}`);
  };
  const tables = () => {
    L.push("", "THE DATABASE'S TABLES");
    for (const info of sh(Object.values(shortlist.tables), "tables")) L.push(tableLine(info));
  };
  const pieceBlock = () => L.push("", "THE PIECE TO FILE", `"""${piece.text}"""`, "");
  if (reader === "A") {
    L.push(header(rec));
    pieceBlock();
    mentions();
    others();
    unmatched();
    tables();
  } else {
    tables();
    L.push("", header(rec));
    pieceBlock();
    unmatched();
    L.push("");
    mentions();
    others();
  }
  const rowIds = Object.values(c).filter((x) => x.kind === "row").map((x) => x.id);
  const tableNames = Object.keys(shortlist.tables).map(short);
  const dest = sh(["source", "graph", "both", "neither"], "dest");
  const mentionShape = Object.fromEntries(open.map((g) => [g.id, `${sh(g.candidates, `${g.id}a`).join(" | ")} | none | cant_tell`]));
  const unmatchedShape = Object.fromEntries(shortlist.unmatched.map((u) => [u.id, "new:<class> | not_a_thing | cant_tell"]));
  L.push("", "ANSWER (one JSON object, these keys, values from the choices shown):", JSON.stringify({ mentions: mentionShape, unmatched: unmatchedShape, destination: dest.join(" | "), target: `${rowIds.length ? "<a row id above> | " : ""}new_row:<Table> | none | cant_tell` }, null, 1));
  const classKeys = new Set(thingClasses.map((k) => k.key));
  return {
    system: CHOOSE_SYSTEM[reader],
    user: L.join("\n"),
    meta: { step: "choose", reader, piece: piece.text, groups: open, candidates: c, related: shortlist.related, unmatched: shortlist.unmatched, tables: shortlist.tables },
    check(v) {
      const p = [];
      if (!v || typeof v !== "object") return ["the answer must be a JSON object"];
      const m = v.mentions && typeof v.mentions === "object" ? v.mentions : {};
      for (const g of open) {
        const x = m[g.id];
        if (x === undefined) p.push(`mentions.${g.id} is missing`);
        else if (!(g.candidates.includes(x) || x === "none" || x === "cant_tell")) p.push(`mentions.${g.id} must be one of ${g.candidates.join(", ")}, none, cant_tell`);
      }
      const u = v.unmatched && typeof v.unmatched === "object" ? v.unmatched : {};
      for (const x of shortlist.unmatched) {
        const a = u[x.id];
        if (a === undefined) p.push(`unmatched.${x.id} is missing`);
        else if (!(a === "not_a_thing" || a === "cant_tell" || (typeof a === "string" && a.startsWith("new:") && classKeys.has(a.slice(4))))) p.push(`unmatched.${x.id} must be not_a_thing, cant_tell, or new:<class> with one of the classes listed`);
      }
      if (!["source", "graph", "both", "neither"].includes(v.destination)) p.push('destination must be "source", "graph", "both" or "neither"');
      const t = v.target;
      const okTarget = t === "none" || t === "cant_tell" || rowIds.includes(t) || (typeof t === "string" && t.startsWith("new_row:") && tableNames.includes(short(t.slice(8))));
      if (!okTarget) p.push(`target must be a row id listed above, new_row:<Table> with one of the tables listed, none or cant_tell`);
      else if ((v.destination === "source" || v.destination === "both") && t === "none") p.push('with destination "source" or "both", target is a row id, new_row:<Table> or cant_tell, not none');
      return p;
    },
  };
}

/** a choose answer in its settled form: a target only with a source destination, the table's full name */
export function normalChoice(v, shortlist) {
  const wants = v.destination === "source" || v.destination === "both";
  let target = wants ? v.target : "none";
  if (typeof target === "string" && target.startsWith("new_row:")) target = `new_row:dbo_${short(target.slice(8))}`;
  return { mentions: { ...(v.mentions ?? {}) }, unmatched: { ...(v.unmatched ?? {}) }, destination: v.destination, target, known: Object.keys(shortlist.candidates) };
}

// ---- step 4: fill ----

const FILL_SYSTEM = {
  A: `You fill in a form for one piece of a work note from a machine shop. The form was made from the database table's own columns. Fill only what the piece itself states; leave every other field null.

Rules for a value:
- Text is the note's exact words: a continuous run copied from the note, nothing reworded, nothing added.
- A number is one written in the note.
- A date is a day the note gives, or the record's own day when the note gives none and the form says so. Write it as YYYY-MM-DD.
- A field with listed choices takes exactly one of them. Pick the one the piece means.
- A field that holds another table's key takes one of the keys listed for it, or null.
- Never fill a field with something the note doesn't say. A field already holding the right value stays null.

When the form has a GRAPH NOTE part: give "class", the kind of statement the piece itself is, chosen from the classes listed. The class is about the piece, never about the things it mentions (a customer, a machine, a person: those are linked separately). A need, a request, a task, a plan or a promise is a commitment; something that happened, was done or was noticed is an event. Take the most specific listed class that fits; "new" only when none fits, with a name and the listed class it goes under. And write "content": one or two plain sentences that say what the piece says and can be read on their own (names in place of "it" and "they"), with nothing the note doesn't say.

Answer with one JSON object and nothing else.`,
  B: `A machine shop's work note has a piece that must be entered on a form. The form's fields are the columns of the database table. Enter what the piece states and nothing else: any field the piece does not speak to is null, and so is a field whose current value is already right.

How to enter a value:
- A field showing a list of choices: exactly one choice from the list, the one the piece means.
- A field for a key of another table: one of the keys shown for that field, otherwise null.
- A date: YYYY-MM-DD, taken from the note, or the record's own day if the form offers it and the note names no day.
- A number: only a number that appears in the note.
- Text: copied from the note as one unbroken run of its words, with no rewording and no additions.

If there is a GRAPH NOTE part, also give "class" and "content". "class" names what sort of statement the piece is, from the listed classes: an event if it reports something that happened, was done or was observed; a commitment if it is a need, a request, a task, a plan or a promise. It never names the sort of thing the piece talks about (a person, a customer, a machine), since those are linked on their own. Use the most specific listed class that fits, and "new" with a name and a listed parent only if nothing listed fits. "content" is a sentence or two restating the piece so that it stands alone (use names, not "it" or "they") without adding anything the note does not say.

Reply with a single JSON object and no other text.`,
};

/**
 * `form`: forms.mjs sourceForm or null; `graph`: { classes: [{ key, name, parents, description }] } or null;
 * `choice`: what this reader chose in step 3, in words; `links`: the names of the things the piece is linked to.
 */
export function fillPrompt({ rec, piece, form = null, graph = null, reader = "A", seed = 0, links = [] }) {
  const sh = (list, salt) => (reader === "B" ? shuffled(list, seedOf(seed, salt)) : [...list]);
  const L = [header(rec), "", "THE PIECE", `"""${piece.text}"""`, ""];
  if (links.length) L.push(`It mentions: ${links.join("; ")}.`, "");
  const shape = {};
  if (form) {
    L.push(form.action === "update" ? `FORM: change ${short(form.table)} row ${form.key}` : `FORM: a new ${short(form.table)} row (its key is made by the database)`);
    const cols = sh(form.columns, "columns");
    for (const col of cols) L.push(columnLine(col));
    shape.fields = Object.fromEntries(cols.map((col) => [col.name, null]));
    L.push("");
  }
  if (graph) {
    L.push("GRAPH NOTE", "Classes:");
    for (const k of sh(graph.classes, "classes")) L.push(`- ${k.key}${k.parents?.length ? ` (under ${k.parents.join(", ")})` : ""}${k.description ? `: ${k.description}` : ""}`);
    shape.class = "<a class key above> | new";
    shape.new_class = "null, or {\"name\": \"...\", \"parent\": \"<a class key above>\"} when class is new";
    shape.content = "...";
    L.push("");
  }
  L.push("ANSWER (one JSON object with these keys; a field you leave empty is null):", JSON.stringify(shape, null, 1));
  const classKeys = new Set((graph?.classes ?? []).map((k) => k.key));
  return {
    system: FILL_SYSTEM[reader],
    user: L.join("\n"),
    meta: { step: "fill", reader, piece: piece.text, form, classes: graph?.classes ?? null, note: rec.document.sections.map((s) => s.text).join("\n"), day: String(rec.document.recorded_at).slice(0, 10) },
    check(v) {
      const p = [];
      if (!v || typeof v !== "object") return ["the answer must be a JSON object"];
      if (form && (!v.fields || typeof v.fields !== "object" || Array.isArray(v.fields))) p.push('"fields" must be an object of the form\'s fields');
      if (graph) {
        if (v.class === "new") {
          if (!v.new_class || typeof v.new_class.name !== "string" || v.new_class.name.trim().length < 2 || !classKeys.has(v.new_class.parent)) p.push('with class "new", new_class must be {"name": "...", "parent": "<a class key listed>"}');
        } else if (!classKeys.has(v.class)) p.push(`class must be one of the class keys listed, or "new"`);
        if (typeof v.content !== "string" || v.content.trim().length < 5) p.push('"content" must be a sentence or two');
      }
      return p;
    },
  };
}

/** the follow-up when code refuses values of a filled form: the same form, once more (step 4's one correction) */
export function refusedMessage(errors) {
  return [
    "Code checked your form and refused these values:",
    ...errors.map((e) => `- ${e.column}: ${e.why}.`),
    "",
    "Answer once more with the whole JSON object. For each refused field give the note's exact words (or a value the field allows), or null. Keep your other answers as they were.",
  ].join("\n");
}
