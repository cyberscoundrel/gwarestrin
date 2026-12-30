// Step 7 of the write pipeline: the second opinion. Steps 3 and 4 are answered twice, by two independent calls of the
// same model (different wording, shuffled choices, the same information). Code compares the two answers; no model
// judges them and there is no stronger model. What the two agree on goes ahead; what they disagree on becomes a
// question to the note's writer.
//
// What "agree" means here is the builder's choice (the design says only "agree"):
//   - where the piece goes is compared as two questions: does a source row change (source or both), and is it kept
//     as a graph node (graph or both). A disagreement on the first makes the piece a question. A disagreement on the
//     second only means no graph node is written.
//   - the row or table a source write goes to must be the same.
//   - a mention: the same pick lands the link. Otherwise no link; when the mention was found by key or by a whole
//     name, the writer is asked which was meant (a question beside the piece, which doesn't stop it).
//   - a form's values, field by field (as R16 to R19 decide writes, I-50): numbers, dates, yes/no, fixed choices and
//     keys must be equal; free text agrees when both quote the note and one quote holds the other or they share
//     half their words, and the first call's quote is written. A field they disagree on doesn't land and is asked.
//   - a class: the same class, else the nearest class both sit under; with none, the piece is a question.
//   - anything new (a new graph node for a name found nowhere, a new class) needs both calls to say nothing existing fits.
import { normText, sameCell } from "../../src/model/write-conditions.js";

const words = (s) => new Set(normText(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean));
/** do two quotes of the same note say the same thing */
export function textAgrees(a, b) {
  const x = normText(a);
  const y = normText(b);
  if (!x || !y) return x === y;
  if (x === y || x.includes(y) || y.includes(x)) return true;
  const wa = words(x);
  const wb = words(y);
  const both = [...wa].filter((w) => wb.has(w)).length;
  return both / (wa.size + wb.size - both) >= 0.5;
}

const wantsSource = (d) => d === "source" || d === "both";
const wantsGraph = (d) => d === "graph" || d === "both";

/**
 * Two answers to step 3 compared. `shortlist`: candidates.mjs findCandidates. Each answer: { mentions: { groupId:
 * candidateId | "none" | "cant_tell" }, unmatched: { id: "new_thing" | "not_a_thing" | "cant_tell" }, destination, target }.
 * Returns {
 *   links: [candidateId],                 picks both made, and the groups code resolved
 *   linkQuestions: [{ group, a, b }],     strong mentions they disagree on, or both can't tell
 *   weakDropped: [{ group, a, b }],       weak mentions they disagree on: no link, no question
 *   newThings: [unmatchedId],             both say it is a new thing
 *   source: { agree, wants, target },     target: candidateId | "new_row:<table>" | null
 *   graph: { agree, wants },
 *   question: { kind, a, b } | null,      the disagreement that makes the whole piece a question
 *   disagreements: [{ kind, detail }]
 * }
 */
export function compareChoices(a, b, shortlist) {
  const links = [];
  const linkQuestions = [];
  const weakDropped = [];
  const disagreements = [];
  for (const g of shortlist.groups) {
    if (g.auto) {
      links.push(g.candidates[0]);
      continue;
    }
    const pa = a.mentions?.[g.id] ?? "none";
    const pb = b.mentions?.[g.id] ?? "none";
    const real = (p) => p !== "none" && p !== "cant_tell";
    if (pa === pb && real(pa)) links.push(pa);
    else if (pa === pb && pa === "none") continue;
    else if (g.strength === "token" && !(real(pa) && real(pb))) {
      if (pa !== pb) (weakDropped.push({ group: g.id, a: pa, b: pb }), disagreements.push({ kind: "weak-mention", detail: `${g.term}: ${pa} / ${pb}` }));
    } else {
      linkQuestions.push({ group: g.id, a: pa, b: pb });
      if (pa !== pb) disagreements.push({ kind: "mention", detail: `${g.term}: ${pa} / ${pb}` });
    }
  }
  const newThings = [];
  for (const u of shortlist.unmatched) {
    const pa = a.unmatched?.[u.id] ?? "not_a_thing";
    const pb = b.unmatched?.[u.id] ?? "not_a_thing";
    const isNew = (p) => typeof p === "string" && p.startsWith("new:");
    if (isNew(pa) && isNew(pb)) newThings.push(u.id);
    else if (isNew(pa) !== isNew(pb)) disagreements.push({ kind: "new-thing", detail: `${u.term}: ${pa} / ${pb}` });
  }
  const sa = wantsSource(a.destination);
  const sb = wantsSource(b.destination);
  const ga = wantsGraph(a.destination);
  const gb = wantsGraph(b.destination);
  let question = null;
  let target = null;
  if (sa !== sb) {
    question = { kind: "destination", a: a.destination, b: b.destination, targetA: a.target, targetB: b.target };
    disagreements.push({ kind: "destination", detail: `${a.destination} / ${b.destination}` });
  } else if (sa) {
    if (a.target === b.target && a.target !== "cant_tell" && a.target !== "none") target = a.target;
    else {
      question = { kind: a.target === b.target ? "target-unclear" : "target", a: a.target, b: b.target };
      if (a.target !== b.target) disagreements.push({ kind: "target", detail: `${a.target} / ${b.target}` });
    }
  }
  if (ga !== gb) disagreements.push({ kind: "graph-part", detail: `${a.destination} / ${b.destination}` });
  return { links: [...new Set(links)], linkQuestions, weakDropped, newThings, source: { agree: sa === sb, wants: sa && sb, target }, graph: { agree: ga === gb, wants: ga && gb }, question, disagreements };
}

/**
 * Two filled forms compared, field by field. `fa`, `fb`: the checked fields of each call (forms.mjs checkAnswer);
 * `form`: the form. Returns { agreed: { column: value }, disagreed: [{ column, a, b }] }.
 */
export function compareFields(fa, fb, form) {
  const agreed = {};
  const disagreed = [];
  for (const c of form.columns) {
    const x = fa[c.name];
    const y = fb[c.name];
    const hasX = x !== undefined && x !== null;
    const hasY = y !== undefined && y !== null;
    if (!hasX && !hasY) continue;
    if (hasX && hasY && (c.kind === "text" ? textAgrees(x, y) : sameCell(x, y))) agreed[c.name] = x;
    else disagreed.push({ column: c.name, a: hasX ? x : null, b: hasY ? y : null });
  }
  return { agreed, disagreed };
}

/** a class and everything above it, itself first (several parents: breadth first) */
export function ancestors(key, classes) {
  const byKey = new Map(classes.map((c) => [c.key, c]));
  const out = [];
  const queue = [key];
  while (queue.length) {
    const k = queue.shift();
    if (!byKey.has(k) || out.includes(k)) continue;
    out.push(k);
    queue.push(...(byKey.get(k).parents ?? []));
  }
  return out;
}

/**
 * Two class picks compared. Each: { class: key } | { class: "new", name, parent }. `classes`: [{ key, parents }].
 * Returns { ok, class, how: "same" | "ancestor", new?: { name, parent } } or { ok: false, a, b }.
 */
export function compareClasses(a, b, classes) {
  const isNew = (x) => x?.class === "new";
  if (isNew(a) && isNew(b)) {
    const pa = ancestors(a.parent, classes);
    const pb = ancestors(b.parent, classes);
    const parent = pa.find((k) => pb.includes(k));
    return parent ? { ok: true, how: a.parent === b.parent ? "same" : "ancestor", class: "new", new: { name: a.name, parent } } : { ok: false, a: `new under ${a.parent}`, b: `new under ${b.parent}` };
  }
  // one says new, the other an existing class: nothing new is made; the existing one stands if the new one would sit under it
  const ka = isNew(a) ? a.parent : a?.class;
  const kb = isNew(b) ? b.parent : b?.class;
  const aa = ancestors(ka, classes);
  const ab = ancestors(kb, classes);
  if (!aa.length || !ab.length) return { ok: false, a: ka ?? null, b: kb ?? null };
  if (ka === kb && !isNew(a) && !isNew(b)) return { ok: true, how: "same", class: ka };
  const common = aa.find((k) => ab.includes(k));
  return common ? { ok: true, how: "ancestor", class: common } : { ok: false, a: ka, b: kb };
}
