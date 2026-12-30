// Discovery test (graph-rag/eval/discovery): round seven's graph plus what discovery and exploration need.
//   - classes may carry "oracles" (the data sources discovery indicated for them) and "sources";
//   - exploreInstance / exploreNote / exploreRelate: an exploration subagent's calls. An explored instance is resolved
//     to its row (table and key) and made_by "exploration"; a note is a section written by "exploration" (id e<n>);
//   - loadPrebuilt: ingestion starts from the graph exploration built; note sections are numbered s1.. as before;
//   - search results carry the first sentence of an instance's exploration note; graph_get_instance shows its notes;
//   - a relationship to an oracle may be made by "class node" (the class indicates exactly one oracle).
//
// Round seven (signals-r7), the closing ingestion run: round six's graph (search in the plain order, no ranker) and:
//   1. toReflag(): the nodes a note matched that have no oracle relationship at all, to be flagged again as new ones are;
//   2. reply(): each node lists the relationships stated in this note that it is an end of;
//   3. readWorked(): the key check. A hand-back that would newly tie a node to a row is refused when other instances of
//      the node's class are already tied to rows and none of them is in the handed-back table (the coordinator's);
//   4. sameName (switch): a link to node N is marked ambiguous when another live instance M of N's class has a name
//      whose compact form equals one of N's; the reply says so and the caller may settle it (settle()). The
//      coordinator's.
//
// Round six (signals-r6): round five's graph without the guard, with three changes. seedRows() makes a node for every
// row of the source before note one (a test device only: the design never seeds the graph from the source); a seeded
// node is resolved to its row and made_by "seed". examples() shows one example per candidate class, at most 10 in all,
// classes in descent-score order. searchInstances() gathers up to 30 by the code match and, given a ranker, also
// orders them by the decision model's score; both orders are logged and the configured one ("plain" or "jev") returned.
//
// Round five (signals-r5): the candidate pool stays as round four computes it but is no longer printed to the worker.
// The worker sees each candidate class with the number of pool instances under it and up to three examples
// (examples()), and reaches the rest with three calls answered here by code: searchInstances, listInstances and
// getInstance. newInstance logs every call and, with the guard on, holds back a node whose name is close to an
// existing node's (match.mjs closeMatch). Everything else is round four's.
//
// The signals probe's graph, third round: classes, oracles, instances and sections, held in memory and written out
// as JSON. It has NO access to any data source: no address, no credentials, no client. It never builds or runs a view.
//
// Four kinds of node: class, oracle, instance, section. An oracle is a stand-in for a data source and is its own kind
// of node, not a class. A note is stored as a section with "about" relationships; a note is not an instance.
//
// What code enforces (check() verifies it after every record):
//   - the deepest-class rule: a node is an instance of a class only if it is not also an instance of an ancestor of
//     that class. A call that names both is rejected and counted;
//   - a relationship from an instance to an oracle is either LIKELY (the scoring related the node's kind to that
//     source when the node was made; no key) or RESOLVED (a read handed back carried a key). Each relationship says
//     what made it: "class evidence", "score" (the decision model) or "signal";
//   - a view exists only as a read signal on a node: the call that ran, the key beside it, the day it last worked,
//     no owner;
//   - identity is oracle + table + key, and only a RESOLVED relationship has one. Two nodes with the same identity are
//     merged, the later into the earlier. A relationship that is only likely never takes part in a merge.
//
// New in this round:
//   1. relationships between instances. The write worker may state that two nodes are related: the two ends, the
//      section that states it, a short phrase, and whether one end depends on the other (the dependency is the ruled
//      part; the phrase is the coordinator's). Both ends must be nodes;
//   2. candidates: the one hop sideways now follows those relationships from the instances under the classes the
//      descent reached. Before, it followed sections: an instance that shared a section with one of them;
//   3. the class tree grows. A worker requests a subclass; code checks the request (checkSubclassRequest), an agent
//      standing in for the orchestrator decides it (the runner asks it), and settleSubclassRequest applies the answer:
//      admit, use an existing class, or refuse. On admission the node the request was for becomes an instance of the
//      new subclass, and instances of the parent that the agent names are moved down into it (addOns.moveDown; the
//      coordinator's). A class may have several parents;
//   4. a write receipt is a signal on the node and nothing more. It never gives a node a key or an identity, and it
//      makes no relationship to an oracle. A key comes only from a read handed back.
//
// The two earlier additions that are the coordinator's, each behind its own switch:
//   addOns.signalCreatesRelationship   a read signal for an oracle the node has no relationship to creates it
//   addOns.notFoundNotes               "looked for, not found": a dated note on the node, with no owner

import { bestMatch, compact, compareMatch } from "./match.mjs";

const fold = (s) => String(s ?? "").toLowerCase().replace(/\s+/g, " ").trim();
const norm = (s) => String(s ?? "").trim().toLowerCase();
const refuse = (error, extra = {}) => ({ ok: false, error, ...extra });
const given = (v) => v !== null && v !== undefined && String(v).trim() !== "";
const DEPENDENCIES = ["none", "a depends on b", "b depends on a"];

export class Graph {
  constructor({ classes, oracles, scoring = null, addOns = { signalCreatesRelationship: true, notFoundNotes: true, moveDown: true }, now = () => new Date().toISOString(), rank = "plain", ranker = null, sameName = false }) {
    // round seven: the same-name switch, its marks, and the key check's refusals
    this.sameName = Boolean(sameName);
    this.ambiguities = [];
    this.keyRefusals = [];
    // round six: the search's order ("plain" or "jev"), and the ranker that scores the gathered matches (both orders
    // are worked out whenever a ranker is given)
    this.rank = rank;
    this.ranker = ranker;
    this.classes = new Map(classes.map((c) => [c.name, { ...c, parents: [...c.parents] }]));
    this.startClasses = classes.map((c) => c.name);
    this.oracles = new Map(oracles.map((o) => [o.oracle, o]));
    this.scoring = scoring;
    this.addOns = addOns;
    this.now = now;
    this.instances = [];
    this.sections = [];
    this.relations = [];
    // discovery-7: relationships with a class or the note itself at an end (instance-instance ones stay in relations)
    this.classRelations = [];
    // discovery-8: links from a note to earlier notes; class links refused or dropped by the instance rule (change 2)
    this.noteLinks = [];
    this.classLinkRefused = [];
    this.classLinkDropped = [];
    this.addedMemberships = [];
    this.classRequests = [];
    this.unattached = [];
    this.reads = new Map();
    this.refusedReads = [];
    this.merges = [];
    this.counts = {
      deepest_class_rejected: 0, relations_stated: 0, relations_refused: 0,
      subclass_requests: 0, subclass_refused_by_code: 0, subclass_name_already_a_class: 0, subclass_admitted: 0, subclass_use_existing: 0, subclass_refused: 0, instances_moved_down: 0,
      relationships_by_class_evidence: 0, relationships_by_score: 0, relationships_by_signal: 0,
      receipts_posted: 0, receipts_filed_by_node: 0, receipts_filed_by_key: 0, receipts_attached_later: 0, receipts_on_a_node_for_another_row: 0, receipt_node_unknown: 0,
      reads_posted: 0, read_signals: 0, read_signals_repeated: 0, not_found_notes: 0, second_key_refused: 0,
    };
    this.rejected = [];
    this.n = 0;
    this.nRel = 0;
  }

  // ---- the class tree ----
  children(name) {
    return [...this.classes.values()].filter((c) => c.parents.includes(name)).map((c) => c.name);
  }
  descendants(name) {
    const out = [];
    const walk = (n) => this.children(n).forEach((k) => (out.includes(k) ? null : (out.push(k), walk(k))));
    walk(name);
    return out;
  }
  ancestors(name) {
    const out = [];
    const walk = (n) => (this.classes.get(n)?.parents ?? []).forEach((p) => (out.includes(p) ? null : (out.push(p), walk(p))));
    walk(name);
    return out;
  }
  classNamed(name) {
    const want = fold(name).replace(/_/g, " ");
    // discovery test: discovered class names may hold underscores ("production_job"); they are read as spaces on both sides
    return [...this.classes.values()].find((c) => fold(c.name).replace(/_/g, " ") === want) ?? null;
  }
  oracleNamed(name) {
    return this.oracles.get(norm(name)) ?? null;
  }
  live() {
    return this.instances.filter((i) => !i.merged_into);
  }
  instance(id) {
    return this.instances.find((i) => i.id === String(id ?? "").trim()) ?? null;
  }
  identity(rel) {
    return rel.state === "resolved" ? `${rel.oracle}:${rel.table}:${rel.key}` : null;
  }
  /** the stated relationships between instances that have this node as an end */
  relationsOf(id) {
    // retrieval-1: a replaced relationship is history, not current
    return this.relations.filter((r) => !r.replaced_by && (r.a === id || r.b === id));
  }

  // ---- candidates: the classes descent reached, the instances already under them and their subclasses, and one hop
  // sideways along the stated relationships between instances ----
  candidates(reached) {
    const classNames = new Set(reached);
    const under = new Set([...classNames, ...[...classNames].flatMap((c) => this.descendants(c))]);
    const direct = this.live().filter((i) => i.classes.some((c) => under.has(c)));
    const ids = new Set(direct.map((i) => i.id));
    const hop = new Set();
    for (const r of this.relations) {
      if (ids.has(r.a) && !ids.has(r.b)) hop.add(r.b);
      if (ids.has(r.b) && !ids.has(r.a)) hop.add(r.a);
    }
    const sideways = this.live().filter((i) => hop.has(i.id));
    return { classes: [...classNames], instances: [...direct, ...sideways], direct: direct.map((i) => i.id), sideways: sideways.map((i) => i.id) };
  }

  // ---- one record's write: a section, and the write worker's context ----
  beginSection(rec, cands) {
    const d = rec.document;
    const section = { id: `s${this.sections.filter((x) => String(x.id).startsWith("s")).length + 1}`, note: rec.note, writer: d.recorded_by, day: String(d.recorded_at).slice(0, 10), title: d.title, text: d.sections.map((s) => s.text).join("\n"), about: [] };
    this.sections.push(section);
    return { section, reached: [...cands.classes], classes: new Set(cands.classes), instances: new Set(cands.instances.map((i) => i.id)), made: [], matched: [], related: [], requests: [], classOrder: [...cands.classes], searches: [], shown: { examples: [], search: [], list: [], get: [] } };
  }
  #about(section, rel) {
    if (!section.about.some((a) => a.instance === rel.instance && a.class === rel.class)) section.about.push(rel);
    if (rel.instance) this.#sweep(section);
  }
  /** discovery-8, change 2: does the instance belong to the class or to a class below it */
  covers(inst, cls) { return Boolean(inst) && inst.classes.some((c) => c === cls || this.ancestors(c).includes(cls)); }
  /** discovery-8, change 2: a section's class links that one of its instance links covers are dropped, with an event */
  #sweep(section) {
    if (this.classRule === false) return;
    const insts = section.about.filter((a) => a.instance).map((a) => this.instance(a.instance));
    const drop = section.about.filter((a) => a.class && insts.some((i) => this.covers(i, a.class)));
    for (const d of drop) {
      section.about.splice(section.about.indexOf(d), 1);
      const by = insts.find((i) => this.covers(i, d.class));
      this.classLinkDropped.push({ section: section.id, note: section.note, class: d.class, words: d.words ?? null, by: by.id, by_name: by.names[0], at: this.now() });
    }
  }

  // ---- the write worker's calls ----
  link(ctx, node, words = null) {
    const text = String(node ?? "").trim();
    if (!text) return refuse('give "node": an instance id from CANDIDATE INSTANCES or a class name from CANDIDATE CLASSES');
    const inst = this.instance(text);
    if (inst) {
      if (inst.merged_into) return refuse(`${inst.id} was merged into ${inst.merged_into}; link that one`);
      if (!ctx.instances.has(inst.id) && !ctx.made.includes(inst.id)) return refuse(`${inst.id} is not among this note's candidate instances`);
      this.#about(ctx.section, { instance: inst.id });
      if (!ctx.made.includes(inst.id) && !ctx.matched.includes(inst.id)) ctx.matched.push(inst.id);
      // round seven, same name: another live instance of the node's class with a name of the same compact form
      if (this.sameName) {
        const mine = new Set(inst.names.map(compact).filter(Boolean));
        const others = this.live().filter((m) => m.id !== inst.id && m.classes.some((c) => inst.classes.includes(c)) && m.names.some((n) => mine.has(compact(n))));
        if (others.length && !this.ambiguities.some((a) => a.section === ctx.section.id && a.node === inst.id)) {
          this.ambiguities.push({ section: ctx.section.id, note: ctx.section.note, node: inst.id, others: others.map((m) => m.id), settled: null });
          return { ok: true, linked: inst.id, name: inst.names[0], note: `linked; ${others.length === 1 ? "another node has" : `${others.length} other nodes have`} the same name (${others.map((m) => m.id).join(", ")}), and the reply will say so` };
        }
      }
      return { ok: true, linked: inst.id, name: inst.names[0] };
    }
    const cls = this.classNamed(text);
    if (cls) {
      if (!ctx.classes.has(cls.name)) return refuse(`the class ${cls.name} is not among this note's candidate classes`);
      const cover = ctx.section.about.filter((a) => a.instance).map((a) => this.instance(a.instance)).find((i) => this.covers(i, cls.name));
      if (cover && this.classRule !== false) { this.classLinkRefused.push({ section: ctx.section.id, note: ctx.section.note, class: cls.name, words: words ?? null, by: cover.id, by_name: cover.names[0] }); return refuse(`this note is already linked to ${cover.id} ${JSON.stringify(cover.names[0])}, a member of ${cls.name}; a note is not also linked to that member's class`, { rule: "instance covers class" }); }
      const w = String(words ?? "").trim().slice(0, 80);
      this.#about(ctx.section, w ? { class: cls.name, words: w } : { class: cls.name });
      return { ok: true, linked: `class ${cls.name}`, ...(w ? { words: w } : {}) };
    }
    return refuse(`"${text}" is neither an instance id nor a class name here`);
  }
  updateInstance(ctx, id, { add_name = null, description = null } = {}) {
    const inst = this.instance(id);
    if (!inst) return refuse(`no instance ${JSON.stringify(id)}`);
    if (inst.merged_into) return refuse(`${inst.id} was merged into ${inst.merged_into}`);
    if (!ctx.instances.has(inst.id) && !ctx.made.includes(inst.id)) return refuse(`${inst.id} is not among this note's candidate instances`);
    if (!add_name && !description) return refuse('give "add_name", "description" or both');
    if (add_name && !inst.names.some((n) => fold(n) === fold(add_name))) inst.names.push(String(add_name).trim());
    if (description) inst.description = String(description).trim().slice(0, 300);
    return { ok: true, instance: inst.id, names: inst.names };
  }
  newInstance(ctx, classNames, name) {
    const asked = (Array.isArray(classNames) ? classNames : [classNames]).map((c) => String(c ?? "").trim()).filter(Boolean);
    const nm = String(name ?? "").trim();
    if (!asked.length) return refuse('give "classes": one or more class names from CANDIDATE CLASSES');
    const found = [];
    for (const c of asked) {
      const cls = this.classNamed(c);
      if (!cls) return refuse(`no class ${JSON.stringify(c)}`);
      if (!ctx.classes.has(cls.name)) return refuse(`the class ${cls.name} is not among this note's candidate classes`);
      if (!found.includes(cls.name)) found.push(cls.name);
    }
    if (!nm || nm.length > 80) return refuse('give "name": the name as the note writes it, at most 80 characters');
    // the deepest-class rule; discovery-7 fix 1: a class given together with a class below it is dropped, no error
    const clash = found.filter((c) => found.some((o) => o !== c && this.ancestors(o).includes(c)));
    if (clash.length && this.moveDown) { for (const c of clash) found.splice(found.indexOf(c), 1); (this.movedDownOnNew ??= []).push({ note: ctx.section.note, name: nm, dropped: clash, kept: [...found] }); }
    else if (clash.length) {
      this.counts.deepest_class_rejected++;
      this.rejected.push({ note: ctx.section.note, name: nm, classes: found, ancestors: clash });
      return refuse(`never a class together with a class above it: ${clash.join(", ")} ${clash.length > 1 ? "are" : "is"} above another class you gave. Leave out the class above.`, { rule: "above it" });
    }
    const twin = this.live().find((i) => i.classes.some((c) => found.includes(c)) && i.names.some((n) => fold(n) === fold(nm)));
    if (twin) return refuse(`${twin.id} under ${twin.classes.join(", ")} already has the name ${JSON.stringify(nm)}: link ${twin.id}`);
    const inst = { id: `i${++this.n}`, names: [nm], description: null, classes: found, class_history: [], relationships: [], evidence: null, scores: null, scored_by: null, signals: { reads: [], writes: [], not_found: [] }, made_in: ctx.section.id, made_by: "worker", made_at: this.now() };
    this.instances.push(inst);
    ctx.made.push(inst.id);
    this.#about(ctx.section, { instance: inst.id });
    return { ok: true, instance: inst.id, classes: found };
  }
  // ---- discovery-8: notes and earlier notes ----
  /** the notes filed before this one (in the set's order); exploration's notes are not notes */
  earlierNotes(ctx) { const k = this.sections.indexOf(ctx.section); return this.sections.slice(0, k).filter((s) => s.writer !== "exploration" && String(s.id).startsWith("s")); }
  firstLine(s) { return `${s.title ? `${s.title}: ` : ""}${String(s.text).split(/(?<=[.!?])\s+/)[0]}`.slice(0, 180); }
  /** graph_search_notes: earlier notes whose title or text matches the text (match.mjs, as graph_search_instances), up to 10, most recent first among equals */
  async searchNotes(ctx, { text } = {}) {
    const t = String(text ?? "").trim();
    if (!t) return refuse('give "text": a few words to look for');
    const ear = this.earlierNotes(ctx);
    const hits = ear.map((s, k) => ({ s, k, m: bestMatch(t, [s.title ?? "", s.text]) })).filter((x) => x.m);
    hits.sort((a, b) => compareMatch(a.m, b.m) || b.k - a.k);
    const out = hits.slice(0, this.embed ? 5 : 10).map((x) => ({ note: x.s.note, day: x.s.day, first_line: this.firstLine(x.s), found_by: "words" }));
    let similar = 0;
    // retrieval-1, arm C: earlier notes ranked by embedding similarity to the text, added after the word matches
    if (this.embed && ear.length) {
      try {
        const texts = ear.map((s) => `${s.title ?? ""}: ${s.text}`);
        const vecs = await this.embed([t, ...texts]);
        const q = vecs[0];
        const cos = (a, b) => { let d = 0, x = 0, y = 0; for (let i = 0; i < a.length; i++) { d += a[i] * b[i]; x += a[i] * a[i]; y += b[i] * b[i]; } return d / Math.sqrt(x * y || 1); };
        const ranked = ear.map((s, k) => ({ s, c: cos(q, vecs[k + 1]) })).sort((a, b) => b.c - a.c).filter((x) => !out.some((o) => o.note === x.s.note)).slice(0, 10 - out.length);
        for (const x of ranked) out.push({ note: x.s.note, day: x.s.day, first_line: this.firstLine(x.s), found_by: "similar meaning", similarity: Math.round(x.c * 100) / 100 });
        similar = ranked.length;
      } catch (e) { (this.embedErrors ??= []).push(String(e?.message ?? e).slice(0, 200)); }
    }
    (ctx.noteSearches ??= []).push({ text: t, matches: hits.length, similar });
    return { ok: true, earlier_notes: ear.length, matches: hits.length, notes: out };
  }
  /** graph_read_note: one earlier note in full, with what it is linked to */
  readNote(ctx, { note } = {}) {
    const s = this.earlierNotes(ctx).find((x) => x.note === String(note ?? "").trim());
    if (!s) return refuse(`no earlier note ${JSON.stringify(note)}: only notes filed before this one can be read`);
    (ctx.notesRead ??= []).push(s.note);
    const name = (id) => this.instance(id)?.names[0] ?? id;
    return { ok: true, note: s.note, day: s.day, writer: s.writer, title: s.title, text: s.text, linked_to: s.about.map((a) => (a.instance ? `${a.instance} ${JSON.stringify(name(a.instance))}` : `class ${a.class}`)), linked_notes: this.noteLinks.filter((l) => l.from === s.note || l.to === s.note).map((l) => (l.from === s.note ? `${l.how} ${l.to}` : `${l.from} ${l.how} it`)) };
  }
  /** graph_link_note: this note bears on an earlier one */
  linkNote(ctx, { note, how } = {}) {
    const s = this.earlierNotes(ctx).find((x) => x.note === String(note ?? "").trim());
    if (!s) return refuse(`no earlier note ${JSON.stringify(note)}: a note links only to notes filed before it`);
    const phrase = String(how ?? "").trim().replace(/\s+/g, " ");
    if (!phrase || phrase.length > 60) return refuse('give "how": a few words, for example follows up, corrects, answers, same matter');
    if (this.noteLinks.some((l) => l.from === ctx.section.note && l.to === s.note)) return refuse(`this note is already linked to ${s.note}`);
    const l = { id: `nl${this.noteLinks.length + 1}`, from: ctx.section.note, to: s.note, from_section: ctx.section.id, to_section: s.id, how: phrase, at: this.now() };
    this.noteLinks.push(l);
    (ctx.noteLinked ??= []).push(l.id);
    return { ok: true, note_link: l.id, to: s.note };
  }
  // ---- retrieval-1: updating (this agent's mechanism) ----
  /** graph_list_notes: every earlier note on an instance, newest first, with its current text */
  listNotes(ctx, { instance } = {}) {
    const inst = this.instance(String(instance ?? "").trim());
    if (!inst) return refuse(`no instance ${JSON.stringify(instance)}`);
    const ss = this.earlierNotes(ctx).filter((s) => s.about.some((a) => a.instance === inst.id)).reverse();
    (ctx.notesListed ??= []).push(inst.id);
    return { ok: true, instance: inst.id, name: inst.names[0], notes: ss.map((s) => ({ note: s.note, day: s.day, title: s.title, text: s.text, ...(s.history?.length ? { changed: s.history.length } : {}) })) };
  }
  /** graph_update_note: an earlier note's text is replaced; the previous version is kept behind it; code links the two notes */
  updateNote(ctx, { note, text } = {}) {
    const s = this.earlierNotes(ctx).find((x) => x.note === String(note ?? "").trim());
    if (!s) return refuse(`no earlier note ${JSON.stringify(note)}: only a note filed before this one can be changed`);
    const t = String(text ?? "").trim();
    if (!t || t.length > 2000) return refuse('give "text": the whole new text of that note, at most 2000 characters');
    if (t === s.text) return refuse("that is the note's text already");
    (s.history ??= []).push({ text: s.text, changed_by_note: ctx.section.note, changed_by_section: ctx.section.id, at: this.now() });
    s.text = t;
    (this.noteUpdates ??= []).push({ note: s.note, section: s.id, by_note: ctx.section.note, at: this.now(), before: s.history.at(-1).text, after: t });
    if (!this.noteLinks.some((l) => l.from === ctx.section.note && l.to === s.note)) this.noteLinks.push({ id: `nl${this.noteLinks.length + 1}`, from: ctx.section.note, to: s.note, from_section: ctx.section.id, to_section: s.id, how: "changes", by: "code", at: this.now() });
    (ctx.notesUpdated ??= []).push(s.note);
    return { ok: true, note: s.note, text: t, previous_kept: true };
  }
  /** graph_replace_relationship: the new relationship stands; the old one is kept as history, marked replaced */
  replaceRelation(ctx, { relationship, a, b, how, dependency = "none" } = {}) {
    const id = String(relationship ?? "").trim();
    const old = this.relations.find((r) => r.id === id) ?? this.classRelations.find((r) => r.id === id);
    if (!old) return refuse(`no relationship ${JSON.stringify(id)}`);
    if (old.replaced_by) return refuse(`${id} was already replaced by ${old.replaced_by}`);
    const r = this.relate(ctx, { a, b, how, dependency });
    if (!r.ok) return r;
    const newId = r.relationship ?? r.class_relationship;
    Object.assign(old, { replaced_by: newId, replaced_in: ctx.section.note, replaced_at: this.now() });
    (this.relationReplacements ??= []).push({ old: id, new: newId, note: ctx.section.note });
    return { ok: true, replaced: id, by: newId };
  }
  /** discovery-7: one more class for an instance already in the graph; never a class together with a class above it */
  addClass(ctx, id, className) {
    const inst = this.instance(String(id ?? "").trim());
    if (!inst) return refuse(`no instance ${JSON.stringify(id)}`);
    if (inst.merged_into) return refuse(`${inst.id} was merged into ${inst.merged_into}`);
    if (!ctx.instances.has(inst.id) && !ctx.made.includes(inst.id)) return refuse(`${inst.id} is not among this note's candidate instances`);
    const cls = this.classNamed(String(className ?? "").trim());
    if (!cls) return refuse(`no class ${JSON.stringify(className)}`);
    if (!ctx.classes.has(cls.name)) return refuse(`the class ${cls.name} is not among this note's candidate classes`);
    if (inst.classes.includes(cls.name)) return refuse(`${inst.id} is already an instance of ${cls.name}`);
    const clash = inst.classes.filter((c) => this.ancestors(cls.name).includes(c) || this.ancestors(c).includes(cls.name));
    let above = [];
    if (clash.length && this.moveDown) {
      // discovery-7 fix 1: a class below one it has moves it down; a class above one it has is already implied
      const below = inst.classes.filter((c) => this.ancestors(c).includes(cls.name));
      if (below.length) { this.addedMemberships.push({ instance: inst.id, class: cls.name, section: ctx.section.id, note: ctx.section.note, existing: !ctx.made.includes(inst.id), made_by: inst.made_by, outcome: "already implied", by: below }); return { ok: true, instance: inst.id, classes: inst.classes, note: `already implied: ${below.join(", ")} is below ${cls.name}` }; }
      above = inst.classes.filter((c) => this.ancestors(cls.name).includes(c));
    } else if (clash.length) return refuse(`never a class together with a class above it: ${cls.name} and ${clash.join(", ")} are on one line`, { rule: "above it" });
    const before = [...inst.classes];
    inst.classes = [...inst.classes.filter((c) => !above.includes(c)), cls.name];
    inst.class_history.push({ from: before, to: [...inst.classes], section: ctx.section.id, why: "added by the worker" });
    const m = { instance: inst.id, class: cls.name, section: ctx.section.id, note: ctx.section.note, existing: !ctx.made.includes(inst.id), made_by: inst.made_by, outcome: above.length ? "moved down" : "added", from: above };
    this.addedMemberships.push(m);
    (ctx.addedClasses ??= []).push(m);
    this.#about(ctx.section, { instance: inst.id });
    for (const s of this.sections.filter((x) => x.about.some((a) => a.instance === inst.id))) this.#sweep(s);
    return { ok: true, instance: inst.id, classes: inst.classes, ...(above.length ? { moved_down_from: above } : {}) };
  }
  /**
   * A relationship between two instances, as the note states it. `dependency`: "none", "a depends on b" or
   * "b depends on a". Both ends must be nodes; either may sit anywhere in the tree.
   */
  relate(ctx, { a, b, how, dependency = "none" }) {
    const bad = (error) => (this.counts.relations_refused++, refuse(error));
    // discovery-7: either end may be a candidate class, or "this note" (the section); an instance-instance relationship
    // is stored as before
    const end = (x) => { const t = String(x ?? "").trim(); if (/^this note$/i.test(t)) return { kind: "note", ref: ctx.section.id }; const i = this.instance(t); if (i) return { kind: "instance", ref: i.id, inst: i }; const c = this.classNamed(t); if (c) return { kind: "class", ref: c.name }; return null; };
    const EA = end(a);
    const EB = end(b);
    if (EA && EB && (EA.kind !== "instance" || EB.kind !== "instance")) {
      if (EA.kind === "note" && EB.kind === "note") return bad("one end must be an instance or a class");
      if (EA.kind !== "class" && EB.kind !== "class") return bad('"this note" and an instance: link the section to the instance with graph_link instead');
      for (const e of [EA, EB]) {
        if (e.kind === "class" && !ctx.classes.has(e.ref)) return bad(`the class ${e.ref} is not among this note's candidate classes`);
        if (e.kind === "instance") { if (e.inst.merged_into) return bad(`${e.ref} was merged into ${e.inst.merged_into}; use that one`); if (!ctx.instances.has(e.ref) && !ctx.made.includes(e.ref)) return bad(`${e.ref} is not among this note's candidate instances`); }
      }
      if (EA.kind === "class" && EB.kind === "class") return bad("one end must be an instance or this note; the class tree is not changed while notes are filed");
      const phrase = String(how ?? "").trim().replace(/\s+/g, " ");
      if (!phrase || phrase.length > 60) return bad('give "how": a few words saying how a is related to b, at most 60 characters');
      const dep = fold(dependency || "none");
      if (!DEPENDENCIES.includes(dep)) return bad(`"dependency" is one of: ${DEPENDENCIES.join("; ")}`);
      const strip = (e) => ({ kind: e.kind, ref: e.ref });
      const rel = { id: `y${this.classRelations.length + 1}`, a: strip(EA), b: strip(EB), how: phrase, depends: dep === "none" ? null : dep === "a depends on b" ? { dependent: strip(EA), on: strip(EB) } : { dependent: strip(EB), on: strip(EA) }, section: ctx.section.id, note: ctx.section.note, stated_by: "worker", at: this.now() };
      this.classRelations.push(rel);
      (ctx.classRelated ??= []).push(rel.id);
      if (EA.kind === "instance" || EB.kind === "instance") this.#about(ctx.section, { instance: (EA.kind === "instance" ? EA : EB).ref });
      return { ok: true, class_relationship: rel.id, a: strip(EA), b: strip(EB) };
    }
    const A = this.instance(a);
    const B = this.instance(b);
    if (!A || !B) return bad(`both ends must be nodes: no instance ${JSON.stringify(!A ? a : b)}`);
    if (A.merged_into || B.merged_into) return bad(`${(A.merged_into ? A : B).id} was merged into ${A.merged_into ?? B.merged_into}; use that one`);
    if (A.id === B.id) return bad("a node is not related to itself");
    const phrase = String(how ?? "").trim().replace(/\s+/g, " ");
    if (!phrase || phrase.length > 60) return bad('give "how": a few words saying how a is related to b, at most 60 characters');
    const dep = fold(dependency || "none");
    if (!DEPENDENCIES.includes(dep)) return bad(`"dependency" is one of: ${DEPENDENCIES.join("; ")}`);
    if (this.relations.some((r) => r.section === ctx.section.id && ((r.a === A.id && r.b === B.id) || (r.a === B.id && r.b === A.id)))) return bad(`${A.id} and ${B.id} are already related in this note`);
    const rel = { id: `x${++this.nRel}`, a: A.id, b: B.id, how: phrase, depends: dep === "none" ? null : dep === "a depends on b" ? { dependent: A.id, on: B.id } : { dependent: B.id, on: A.id }, section: ctx.section.id, note: ctx.section.note, stated_by: "worker", at: this.now() };
    this.relations.push(rel);
    ctx.related.push(rel.id);
    this.counts.relations_stated++;
    return { ok: true, relationship: rel.id, between: [A.id, B.id] };
  }

  // ---- subclass admission ----
  /** a node's class set after it is placed under `cls`: the class's ancestors go, the class comes in */
  #place(inst, cls, why) {
    const up = this.ancestors(cls);
    const before = [...inst.classes];
    inst.classes = [...inst.classes.filter((c) => c !== cls && !up.includes(c)), cls];
    inst.class_history.push({ from: before, to: [...inst.classes], section: this.sections.at(-1)?.id ?? null, why });
  }
  /**
   * The checks code makes on a subclass request before any agent sees it: the parents exist, the name is new, there
   * is a description, no cycle, and the node it is for is a node or a name. Returns a refusal, or
   * { ok: true, request } for the runner to put to the deciding agent.
   */
  checkSubclassRequest(ctx, { name, parents, description, node }) {
    this.counts.subclass_requests++;
    const entry = { note: ctx.section.note, section: ctx.section.id, name: String(name ?? "").trim(), parents: (Array.isArray(parents) ? parents : [parents]).map((p) => String(p ?? "").trim()).filter(Boolean), description: String(description ?? "").trim().slice(0, 300), node: String(node ?? "").trim(), outcome: null, why: null, class: null, moved: [], instance: null };
    this.classRequests.push(entry);
    const byCode = (reason, extra = {}) => (this.counts.subclass_refused_by_code++, Object.assign(entry, { outcome: "refused by code", why: reason }), refuse(reason, extra));
    if (!entry.name || entry.name.length > 60) return byCode('give "name": the new class\'s name, at most 60 characters');
    const exists = this.classNamed(entry.name);
    if (exists) {
      // the name is not new. The class is made a candidate for this note, so the worker can use it.
      this.counts.subclass_name_already_a_class++;
      ctx.classes.add(exists.name);
      return byCode(`a class named ${exists.name} already exists (${exists.description}). It is now among this note's candidate classes: use it.`, { existing: exists.name });
    }
    if (!entry.parents.length) return byCode('give "parents": one or more existing class names');
    const found = [];
    for (const p of entry.parents) {
      const cls = this.classNamed(p);
      if (!cls) return byCode(`no class ${JSON.stringify(p)}: a parent must be an existing class`);
      if (!found.includes(cls.name)) found.push(cls.name);
    }
    const redundant = found.filter((p) => found.some((o) => o !== p && this.ancestors(o).includes(p)));
    if (redundant.length) return byCode(`${redundant.join(", ")} is an ancestor of another parent you gave; give the nearest parents only`);
    if (found.some((p) => fold(p) === fold(entry.name))) return byCode("a class is not its own parent");
    if (!entry.description) return byCode('give "description": one line saying what the members of the new class are');
    if (!entry.node) return byCode('give "node": the id of the node the subclass is for, or its name as the note writes it if it is not made yet');
    const inst = this.instance(entry.node);
    if (inst?.merged_into) return byCode(`${inst.id} was merged into ${inst.merged_into}`);
    entry.parents = found;
    return { ok: true, request: entry, node: inst ? { id: inst.id } : { name: entry.node } };
  }
  /**
   * The deciding agent's answer, applied. `decision`: { decision: "admit" | "use_existing" | "refuse", existing, move, why }.
   * Returns what the worker is told.
   */
  settleSubclassRequest(ctx, request, decision) {
    const why = String(decision?.why ?? "").slice(0, 300);
    const forNode = (cls) => {
      const inst = this.instance(request.node);
      if (inst && !inst.merged_into) {
        this.#place(inst, cls, `subclass request: ${request.outcome}`);
        if (!ctx.made.includes(inst.id) && !ctx.matched.includes(inst.id)) (this.#about(ctx.section, { instance: inst.id }), ctx.matched.push(inst.id));
        return inst.id;
      }
      const made = this.newInstance(ctx, [cls], request.node);
      return made.ok ? made.instance : null;
    };
    const kind = String(decision?.decision ?? "");
    if (kind === "admit") {
      this.classes.set(request.name, { name: request.name, parents: request.parents, description: request.description, admitted_in: ctx.section.id, admitted_from: ctx.section.note, admitted_by: "orchestrator" });
      ctx.classes.add(request.name);
      this.counts.subclass_admitted++;
      Object.assign(request, { outcome: "admitted", why, class: request.name });
      request.instance = forNode(request.name);
      if (this.addOns.moveDown) {
        for (const id of Array.isArray(decision.move) ? decision.move : []) {
          const inst = this.instance(id);
          if (!inst || inst.merged_into || inst.id === request.instance || !inst.classes.some((c) => request.parents.includes(c))) continue;
          this.#place(inst, request.name, "moved down on admission");
          request.moved.push(inst.id);
          this.counts.instances_moved_down++;
        }
      }
      return { ok: true, decision: "admitted", class: request.name, instance: request.instance, moved_down: request.moved, note: `the class ${request.name} now exists and is among this note's candidate classes` };
    }
    const existing = kind === "use_existing" ? this.classNamed(decision.existing) : null;
    if (existing) {
      ctx.classes.add(existing.name);
      this.counts.subclass_use_existing++;
      Object.assign(request, { outcome: "use existing", why, class: existing.name });
      request.instance = forNode(existing.name);
      return { ok: true, decision: "not admitted: use the existing class", class: existing.name, instance: request.instance, why, note: `${existing.name} is now among this note's candidate classes` };
    }
    this.counts.subclass_refused++;
    Object.assign(request, { outcome: kind === "use_existing" ? "refused (named a class that does not exist)" : "refused", why });
    return { ok: true, decision: "refused", why, note: "no class was added; use a candidate class" };
  }

  // ---- round five: the pool out of context, and the calls that reach it ----
  /** the oracle relationship line, as round four's worker prompt prints it (agents.mjs relText), or "none" */
  oracleLine(i) {
    const xs = i.relationships.map((r) => (r.state === "resolved" ? `stands for ${r.oracle} ${r.table} ${r.key}` : `likely in ${r.oracle}`));
    return xs.length ? xs.join("; ") : "none";
  }
  /** how many sections are about a node, and the number of the latest one (0 when none) */
  standing(i) {
    const ss = this.sections.filter((s) => s.about.some((a) => a.instance === i.id));
    return { sections: ss.length, last: ss.length ? Number(ss.at(-1).id.slice(1)) : 0 };
  }
  /** most sections about it first, then the most recently linked, then the older id */
  byStanding(xs) {
    const st = new Map(xs.map((i) => [i.id, this.standing(i)]));
    return [...xs].sort((a, b) => st.get(b.id).sections - st.get(a.id).sections || st.get(b.id).last - st.get(a.id).last || Number(a.id.slice(1)) - Number(b.id.slice(1)));
  }
  entry(i) {
    return { id: i.id, names: i.names, classes: i.classes, oracles: this.oracleLine(i) };
  }
  /** the note's pool: the candidate instances round four computes, and the nodes made in this note */
  pool(ctx) {
    return this.live().filter((i) => ctx.instances.has(i.id) || ctx.made.includes(i.id));
  }
  underClass(name) {
    const set = new Set([name, ...this.descendants(name)]);
    return (i) => i.classes.some((c) => set.has(c));
  }
  #candidateClass(ctx, name) {
    const cls = this.classNamed(name);
    if (!cls) return { error: `no class ${JSON.stringify(name)}` };
    if (!ctx.classes.has(cls.name)) return { error: `the class ${cls.name} is not among this note's candidate classes` };
    return { cls };
  }
  /**
   * What the worker is shown of the pool: for each candidate class, the number of pool instances under it (the class
   * and its subclasses) and up to `k` examples. Each pool instance is offered as an example under one class only: its
   * nearest candidate class (its own class if that is a candidate, else the nearest candidate above it). Among those,
   * the examples are the instances with the most sections about them, ties to the most recently linked. The note is
   * not used. `others`: pool instances under no candidate class (the sideways hop brings these in).
   */
  examples(ctx, total = 10) {
    const pool = this.live().filter((i) => ctx.instances.has(i.id));
    const nearest = (i) => {
      for (const c of i.classes) if (ctx.classes.has(c)) return c;
      let level = i.classes.flatMap((c) => this.classes.get(c)?.parents ?? []);
      const seen = new Set();
      while (level.length) {
        const hit = level.find((p) => ctx.classes.has(p));
        if (hit) return hit;
        level = level.flatMap((p) => (seen.has(p) ? [] : (seen.add(p), this.classes.get(p)?.parents ?? [])));
      }
      return null;
    };
    const home = new Map(pool.map((i) => [i.id, nearest(i)]));
    // round six: one example per candidate class, at most `total` in all, the classes taken in descent-score order
    // (ctx.classOrder); a class with no instance of its own gets none and the next class is taken
    let left = total;
    const picked = new Map();
    for (const c of ctx.classOrder) {
      if (left <= 0) break;
      const best = this.byStanding(pool.filter((i) => home.get(i.id) === c))[0];
      if (best) (picked.set(c, [best.id]), left--);
    }
    const out = [...ctx.classes].map((c) => ({ class: c, count: pool.filter(this.underClass(c)).length, examples: picked.get(c) ?? [] }));
    const others = pool.filter((i) => !home.get(i.id)).length;
    ctx.shown.examples.push(...ctx.classOrder.flatMap((c) => picked.get(c) ?? []));
    return { classes: out, others, pool: pool.length };
  }
  /**
   * graph_search_instances: names in the pool that match the text (match.mjs). The code order gathers up to 30; with a
   * ranker the decision model scores each of those against the note, and the score order (ties kept in the code order)
   * is worked out too. The configured order's first 10 are returned; both orders are logged on ctx.searches.
   */
  async searchInstances(ctx, { text, class: className = null } = {}) {
    const t = String(text ?? "").trim();
    if (!t) return refuse('give "text": a name or a few words to look for');
    let pool = this.pool(ctx);
    if (given(className)) {
      const c = this.#candidateClass(ctx, className);
      if (c.error) return refuse(c.error);
      pool = pool.filter(this.underClass(c.cls.name));
    }
    const st = new Map(pool.map((i) => [i.id, this.standing(i)]));
    const hits = pool.map((i) => ({ i, m: bestMatch(t, i.names) })).filter((x) => x.m);
    hits.sort((a, b) => compareMatch(a.m, b.m) || st.get(b.i.id).sections - st.get(a.i.id).sections || st.get(b.i.id).last - st.get(a.i.id).last || Number(a.i.id.slice(1)) - Number(b.i.id.slice(1)));
    const gathered = hits.slice(0, 30).map((x) => x.i);
    const log = { text: t, class: className ?? null, matches: hits.length, plain: gathered.map((i) => i.id), jev: null, jev_ms: 0, jev_calls: 0, jev_cost: 0, jev_failed: null, returned: [], order: this.rank };
    ctx.searches.push(log);
    let order = gathered;
    if (this.ranker && gathered.length) {
      const t0 = Date.now();
      try {
        const scored = await this.ranker(ctx, t, gathered.map((i) => this.entry(i)));
        log.jev_calls = scored.reduce((a, x) => a + (x.calls ?? 1), 0);
        log.jev_cost = scored.reduce((a, x) => a + (x.cost ?? 0), 0);
        const byScore = gathered.map((i, k) => ({ id: i.id, p: scored[k].p, k })).sort((a, b) => b.p - a.p || a.k - b.k);
        log.jev = byScore.map(({ id, p }) => ({ id, p }));
        if (this.rank === "jev") order = byScore.map((x) => gathered[x.k]);
      } catch (e) {
        log.jev_failed = String(e?.message ?? e).slice(0, 200);
      }
      log.jev_ms = Date.now() - t0;
    }
    const top = order.slice(0, 10);
    log.returned = top.map((i) => i.id);
    ctx.shown.search.push(...log.returned);
    return { ok: true, matches: hits.length, shown: top.length, instances: top.map((i) => ({ ...this.entry(i), ...(this.firstNoteSentence(i) ? { note: this.firstNoteSentence(i) } : {}) })) };
  }
  /** graph_list_instances: the pool instances under a candidate class, 20 a page, by standing */
  listInstances(ctx, { class: className, page = 1 } = {}) {
    if (!given(className)) return refuse('give "class": a candidate class');
    const c = this.#candidateClass(ctx, className);
    if (c.error) return refuse(c.error);
    const all = this.byStanding(this.pool(ctx).filter(this.underClass(c.cls.name)));
    const pages = Math.max(1, Math.ceil(all.length / 20));
    const p = Math.trunc(Number(page ?? 1)) || 1;
    if (p < 1 || p > pages) return refuse(`there ${pages === 1 ? "is 1 page" : `are ${pages} pages`} for ${c.cls.name}`);
    const xs = all.slice((p - 1) * 20, p * 20);
    ctx.shown.list.push(...xs.map((i) => i.id));
    return { ok: true, class: c.cls.name, instances_in_all: all.length, page: p, pages, instances: xs.map((i) => this.entry(i)) };
  }
  /** graph_get_instance: one pool node, with every stated relationship to another instance */
  getInstance(ctx, { id } = {}) {
    const inst = this.instance(id);
    if (!inst) return refuse(`no instance ${JSON.stringify(id)}`);
    if (inst.merged_into) return refuse(`${inst.id} was merged into ${inst.merged_into}; ask for that one`);
    if (!ctx.instances.has(inst.id) && !ctx.made.includes(inst.id)) return refuse(`${inst.id} is not under this note's candidate classes`);
    ctx.shown.get.push(inst.id);
    const name = (x) => this.instance(x)?.names[0] ?? x;
    const relationships = this.relationsOf(inst.id).map((r) => {
      const other = r.a === inst.id ? r.b : r.a;
      return { id: r.id, reads: r.a === inst.id ? `${inst.id} ${r.how} ${other}` : `${other} ${r.how} ${inst.id}`, other: { id: other, name: name(other) }, dependency: r.depends ? `${r.depends.dependent} depends on ${r.depends.on}` : "none", from_note: r.note };
    });
    // retrieval-1: its current relationships to a class or a note too, with their ids
    const endName = (e) => (e.kind === "note" ? `note ${this.sections.find((s) => s.id === e.ref)?.note ?? e.ref}` : e.kind === "class" ? `the class ${e.ref}` : `${e.ref} ${JSON.stringify(name(e.ref))}`);
    for (const r of this.classRelations.filter((x) => !x.replaced_by && [x.a, x.b].some((e) => e.kind === "instance" && e.ref === inst.id))) relationships.push({ id: r.id, reads: `${endName(r.a)} ${r.how} ${endName(r.b)}`, dependency: r.depends ? `${endName(r.depends.dependent)} depends on ${endName(r.depends.on)}` : "none", from_note: r.note });
    // discovery-8: the most recent notes linked to it (at most five), id and first line
    const recent = this.sections.filter((s) => s.writer !== "exploration" && s !== ctx.section && s.about.some((a) => a.instance === inst.id)).slice(-5).reverse().map((s) => ({ note: s.note, first_line: this.firstLine(s) }));
    return { ok: true, ...this.entry(inst), description: inst.description, relationships, sections_about_it: this.standing(inst).sections, recent_notes: recent, exploration_notes: this.explorationNotes(inst) };
  }
  // ---- round seven ----
  /** the nodes this note matched (not made) that have no relationship to any oracle: flagged again as a new node is */
  toReflag(ctx) {
    return [...new Set(ctx.matched.map((id) => { let i = this.instance(id); while (i?.merged_into) i = this.instance(i.merged_into); return i; }).filter((i) => i && !ctx.made.includes(i.id) && !i.relationships.length))];
  }
  /** graph_settle: the caller says which node a marked link means; the link moves there if needed and is unmarked */
  settle({ section, node }) {
    if (!this.sameName) return refuse("this graph keeps no same-name marks");
    const sec = this.sections.find((x) => x.id === String(section ?? "").trim());
    if (!sec) return refuse(`no section ${JSON.stringify(section)}`);
    const target = this.instance(node);
    if (!target || target.merged_into) return refuse(`no live node ${JSON.stringify(node)}`);
    const amb = this.ambiguities.find((a) => a.section === sec.id && !a.settled && (a.node === target.id || a.others.includes(target.id)));
    if (!amb) return refuse(`${target.id} is not marked as the same name as another node in ${sec.id}`);
    const at = this.now();
    if (amb.node !== target.id) {
      sec.about = sec.about.filter((x) => x.instance !== amb.node);
      if (!sec.about.some((x) => x.instance === target.id)) sec.about.push({ instance: target.id });
    }
    amb.settled = { to: target.id, moved: amb.node !== target.id, by: "caller", at };
    (target.signals.settled ??= []).push({ section: sec.id, from: amb.node, by: "caller", at });
    return { ok: true, section: sec.id, node: target.id, moved: amb.settled.moved };
  }

  // ---- discovery test: exploration's calls, and starting ingestion from what exploration built ----
  explorationNotes(i) {
    return this.sections.filter((x) => x.writer === "exploration" && x.about.some((a) => a.instance === i.id)).map((x) => x.text);
  }
  firstNoteSentence(i) {
    const t = this.explorationNotes(i)[0];
    if (!t) return null;
    const m = /^(.+?[.!?])(\s|$)/.exec(t.trim());
    return (m ? m[1] : t.trim()).slice(0, 240);
  }
  /** an exploration subagent makes an instance of its class tied to its row */
  exploreInstance({ cls, names, oracle, table, key, by }) {
    if (!this.classes.has(cls)) return refuse(`no class ${JSON.stringify(cls)}`);
    const ns = (Array.isArray(names) ? names : [names]).map((n) => String(n ?? "").trim()).filter(Boolean);
    if (!ns.length) return refuse('give "names": the member\'s name as the source has it (and its key, if that is how people name it)');
    if (!this.oracles.has(oracle)) return refuse(`no oracle ${JSON.stringify(oracle)}`);
    const t = String(table ?? "").trim();
    const k = String(key ?? "").trim();
    if (!t || !k) return refuse('give "table" (as the read tool names it, for example dbo_Customer) and "key": the row\'s key value');
    const id = norm(`${oracle}:${t}:${k}`);
    const twin = this.live().find((x) => x.relationships.some((r) => r.state === "resolved" && norm(this.identity(r)) === id));
    if (twin) return refuse(`${twin.id} already stands for ${oracle} ${t} ${k}`);
    const at = this.now();
    const inst = { id: `i${++this.n}`, names: [...new Set(ns)], description: null, classes: [cls], class_history: [], relationships: [{ oracle, state: "resolved", table: t, key: k, score: null, made_by: "exploration", made_at: at, resolved_at: at, resolved_by: "exploration" }], evidence: null, scores: null, scored_by: null, signals: { reads: [], writes: [], not_found: [] }, made_in: null, made_by: "exploration", explored_by: by ?? null, made_at: at };
    this.instances.push(inst);
    return { ok: true, instance: inst.id, names: inst.names };
  }
  exploreNote({ instance, text, by }) {
    const inst = this.instance(instance);
    if (!inst || inst.made_by !== "exploration") return refuse(`${JSON.stringify(instance)} is not an instance you made`);
    const tx = String(text ?? "").trim();
    if (!tx || tx.length > 800) return refuse('give "text": a few plain sentences, at most 800 characters');
    const n = this.sections.filter((x) => String(x.id).startsWith("e")).length + 1;
    this.sections.push({ id: `e${n}`, note: `explore:${inst.id}:${n}`, writer: "exploration", by: by ?? null, day: null, title: `about ${inst.names[0]}`, text: tx, about: [{ instance: inst.id }] });
    return { ok: true, section: `e${n}` };
  }
  exploreRelate({ a, b, how, by }) {
    const A = this.instance(a);
    const B = this.instance(b);
    if (!A || !B || A.id === B.id) return refuse("both ends must be two different instances");
    const phrase = String(how ?? "").trim();
    if (!phrase || phrase.length > 60) return refuse('give "how": a few words that read "a ... b", at most 60 characters');
    const rel = { id: `x${++this.nRel}`, a: A.id, b: B.id, how: phrase, depends: null, section: null, note: "exploration", stated_by: "exploration", by: by ?? null, at: this.now() };
    this.relations.push(rel);
    return { ok: true, relationship: rel.id };
  }
  /** ingestion starts from the graph exploration built */
  loadPrebuilt({ instances, sections, relations }) {
    this.instances = JSON.parse(JSON.stringify(instances));
    this.sections = JSON.parse(JSON.stringify(sections));
    this.relations = JSON.parse(JSON.stringify(relations));
    this.n = Math.max(0, ...this.instances.map((i) => Number(String(i.id).slice(1)) || 0));
    this.nRel = Math.max(0, ...this.relations.map((r) => Number(String(r.id).slice(1)) || 0));
  }

  // ---- round six: seeding the graph from the source, by code, before note one (a test device, not the design) ----
  /** rows: [{ table: "dbo_X", key, oracle, cls, names }] in the order to seed. Each becomes a node resolved to its row. */
  seedRows(rows) {
    for (const r of rows) {
      if (!this.classes.has(r.cls) || !this.oracles.has(r.oracle)) throw new Error(`seed: ${r.cls} / ${r.oracle}`);
      const at = this.now();
      const names = [...new Set(r.names.map((n) => String(n).trim()).filter(Boolean))];
      this.instances.push({ id: `i${++this.n}`, names, description: null, classes: [r.cls], class_history: [], relationships: [{ oracle: r.oracle, state: "resolved", table: r.table, key: String(r.key), score: null, made_by: "seed", made_at: at, resolved_at: at, resolved_by: "seed" }], evidence: null, scores: null, scored_by: null, signals: { reads: [], writes: [], not_found: [] }, made_in: null, made_by: "seed", made_at: at });
    }
    return this.instances.length;
  }

  // ---- the oracle scoring of a node made in this record (the runner asks the decision model; the graph does not) ----
  /** the nodes of this record that are still new: made here and not merged away */
  stillNew(ctx) {
    return ctx.made.map((id) => this.instance(id)).filter((i) => !i.merged_into);
  }
  /**
   * Class evidence, as the graph stands at this moment: per oracle, how many other instances of the node's own class
   * (its deepest class; no ancestor, no subclass) are resolved against it.
   */
  classEvidence(id) {
    const inst = this.instance(id);
    const out = Object.fromEntries([...this.oracles.keys()].map((o) => [o, 0]));
    for (const j of this.live()) {
      if (j.id === inst.id || !j.classes.some((c) => inst.classes.includes(c))) continue;
      for (const r of j.relationships) if (r.state === "resolved") out[r.oracle]++;
    }
    return out;
  }
  /** the scoring's answer for a new node. `by`: "class evidence" or "score"; `related`: the oracles to relate it to */
  applyRelationships(id, { evidence, scores = null, related, by }) {
    const inst = this.instance(id);
    if (!["class evidence", "score", "class node", "class node, score"].includes(by)) throw new Error(`by: ${by}`);
    Object.assign(inst, { evidence, scores, scored_by: by, scored_as: [...inst.classes] });
    for (const oracle of related) {
      if (!this.oracles.has(oracle) || inst.relationships.some((r) => r.oracle === oracle)) continue;
      inst.relationships.push({ oracle, state: "likely", score: scores?.[oracle] ?? null, made_by: by, made_at: this.now() });
      this.counts[by === "class evidence" ? "relationships_by_class_evidence" : by === "class node" ? "relationships_by_class_node" : "relationships_by_score"] = (this.counts[by === "class evidence" ? "relationships_by_class_evidence" : by === "class node" ? "relationships_by_class_node" : "relationships_by_score"] ?? 0) + 1;
    }
    return inst.relationships;
  }

  // ---- the reply: the nodes made or matched and their relationships to oracles. Nothing about what to write. ----
  reply(ctx) {
    const s = ctx.section;
    const nodes = s.about.filter((a) => a.instance).map((a) => {
      const i = this.instance(a.instance);
      return {
        id: i.id,
        names: i.names,
        classes: i.classes,
        how: ctx.made.includes(i.id) ? "new" : "matched",
        relationships: i.relationships.map((r) => ({ oracle: r.oracle, state: r.state, ...(r.state === "resolved" ? { table: r.table, key: r.key } : { score: r.score }) })),
        views: i.signals.reads.map((v) => ({ oracle: v.oracle, view: v.view, key: v.key, last_worked: v.last_worked })),
        not_found: i.signals.not_found.map((n) => ({ oracle: n.oracle, at: n.at })),
        // round seven: the relationships stated in this note that the node is an end of
        stated: this.relations.filter((r) => !r.replaced_by && ctx.related.includes(r.id) && (r.a === i.id || r.b === i.id)).map((r) => {
          const other = r.a === i.id ? r.b : r.a;
          const nm = (x) => this.instance(x)?.names.at(-1) ?? x;
          return { reads: `${nm(r.a)} ${r.how} ${nm(r.b)}`, other: { id: other, name: nm(other) }, dependency: r.depends ? `${nm(r.depends.dependent)} depends on ${nm(r.depends.on)}` : null };
        }),
        // round seven, same name: the nodes the graph cannot tell this one from, in this section
        same_name: this.ambiguities.filter((a) => a.section === s.id && a.node === i.id && !a.settled).flatMap((a) => a.others).map((m) => { const x = this.instance(m); return { id: x.id, names: x.names, stands_for: this.oracleLine(x) }; }),
      };
    });
    const named = [...new Set(nodes.flatMap((n) => n.relationships.map((r) => r.oracle)))];
    // discovery-7: the reply also lists the classes the section is linked to, memberships added and class relationships
    const endText = (e) => (e.kind === "note" ? "this note" : e.kind === "class" ? `the class ${e.ref}` : (this.instance(e.ref)?.names.at(-1) ?? e.ref));
    const classRelations = this.classRelations.filter((r) => (ctx.classRelated ?? []).includes(r.id)).map((r) => ({ reads: `${endText(r.a)} ${r.how} ${endText(r.b)}`, dependency: r.depends ? `${endText(r.depends.dependent)} depends on ${endText(r.depends.on)}` : null }));
    const added = (ctx.addedClasses ?? []).map((m) => ({ instance: m.instance, name: this.instance(m.instance)?.names[0], added_class: m.class }));
    return { section: { id: s.id, title: s.title, text: s.text }, nodes, classes: s.about.filter((a) => a.class).map((a) => (a.words ? { class: a.class, words: a.words } : a.class)), note_links: this.noteLinks.filter((l) => (ctx.noteLinked ?? []).includes(l.id)).map((l) => ({ to: l.to, how: l.how })), added_memberships: added, class_relationships: classRelations, oracles: named.map((o) => this.oracles.get(o)) };
  }

  // ---- signals ----
  /** the node's relationship to an oracle; made by the read signal when there is none (the addition), else null */
  #relFor(inst, oracle) {
    let rel = inst.relationships.find((r) => r.oracle === oracle);
    if (!rel && this.addOns.signalCreatesRelationship) {
      rel = { oracle, state: "likely", score: inst.scores?.[oracle] ?? null, made_by: "signal", made_at: this.now() };
      inst.relationships.push(rel);
      this.counts.relationships_by_signal++;
    }
    return rel ?? null;
  }
  /**
   * A key resolves a relationship. Receipts held for that identity are filed on the node, and two nodes with one
   * identity are merged, the later into the earlier. Returns the node the other was merged into, or null.
   */
  #resolve(inst, rel, table, key) {
    const at = this.now();
    if (rel.state !== "resolved") Object.assign(rel, { state: "resolved", table, key, resolved_at: at, resolved_by: "read signal" });
    const id = norm(this.identity(rel));
    const mine = this.unattached.filter((r) => norm(`${r.oracle}:${r.table}:${r.key}`) === id);
    for (const r of mine) {
      inst.signals.writes.push({ ...r, attached_at: at, filed_by: "key, later", its_row: true });
      this.counts.receipts_attached_later++;
    }
    this.unattached = this.unattached.filter((r) => !mine.includes(r));
    const twin = this.live().find((x) => x !== inst && x.relationships.some((r) => r.state === "resolved" && norm(this.identity(r)) === id));
    if (!twin) return null;
    for (const s of this.sections) {
      const had = s.about.some((a) => a.instance === inst.id);
      s.about = s.about.filter((a) => a.instance !== inst.id);
      if (had && !s.about.some((a) => a.instance === twin.id)) s.about.push({ instance: twin.id });
    }
    for (const n of inst.names) if (!twin.names.some((x) => fold(x) === fold(n))) twin.names.push(n);
    for (const r of inst.signals.reads) {
      const same = twin.signals.reads.find((x) => x.oracle === r.oracle && x.view === r.view);
      if (same) (same.last_worked = r.last_worked), (same.times += r.times);
      else twin.signals.reads.push(r);
    }
    twin.signals.writes.push(...inst.signals.writes);
    twin.signals.not_found.push(...inst.signals.not_found);
    for (const r of inst.relationships) if (!twin.relationships.some((x) => x.oracle === r.oracle)) twin.relationships.push(r);
    // the merged node's relationships to other instances go to the node it was merged into
    for (const r of this.relations) {
      if (r.a === inst.id) r.a = twin.id;
      if (r.b === inst.id) r.b = twin.id;
      if (r.depends?.dependent === inst.id) r.depends.dependent = twin.id;
      if (r.depends?.on === inst.id) r.depends.on = twin.id;
    }
    this.relations = this.relations.filter((r) => r.a !== r.b);
    inst.merged_into = twin.id;
    this.merges.push({ from: inst.id, into: twin.id, identity: this.identity(rel), names: inst.names });
    return twin;
  }

  /** the source side posts every read that returned a row: a short reference and the call that ran behind it */
  postRead({ ref, oracle, table, view }) {
    this.reads.set(String(ref), { ref: String(ref), oracle, table, view, at: this.now() });
    this.counts.reads_posted++;
  }
  /**
   * A read signal: the caller hands back a read's reference and the key of the node's row. The view kept on the node
   * is the call text behind the reference, as it ran. No owner. The key resolves the relationship. The key is not
   * checked: the graph has no connection.
   */
  readWorked({ node, read, key }) {
    const inst = this.instance(node);
    if (!inst) return refuse(`no node ${JSON.stringify(node)}`);
    if (inst.merged_into) return refuse(`${inst.id} was merged into ${inst.merged_into}`);
    const rd = this.reads.get(String(read ?? "").trim());
    if (!rd) return refuse(`no read has the reference ${JSON.stringify(read)}; a reference (read_ref) comes back with every read that returned a row`);
    const k = typeof key === "object" && key !== null ? "" : String(key ?? "").trim();
    if (!k || k.length > 60 || /[{}]/.test(k)) return refuse('give "key": the value of the row\'s key column, as the data source holds it');
    let rel = inst.relationships.find((r) => r.oracle === rd.oracle);
    if (rel && rel.state === "resolved" && (norm(rel.table) !== norm(rd.table) || norm(rel.key) !== norm(k))) {
      this.counts.second_key_refused++;
      this.refusedReads.push({ node: inst.id, name: inst.names[0], classes: inst.classes, section: this.sections.at(-1)?.note ?? null, has: this.identity(rel), offered: `${rd.oracle}:${rd.table}:${k}` });
      return refuse(`${inst.id} is already tied to ${this.identity(rel)}; a node stands for one row of an oracle`);
    }
    // round seven, the key check: a hand-back that would newly tie this node to a row is refused when other instances of
    // its class are already tied to rows and none of them is in the handed-back table
    if (!(rel && rel.state === "resolved")) {
      const tables = new Map(this.live().filter((j) => j.id !== inst.id && j.classes.some((c) => inst.classes.includes(c))).flatMap((j) => j.relationships.filter((r) => r.state === "resolved").map((r) => [norm(r.table), r.table])));
      if (tables.size && !tables.has(norm(rd.table))) {
        this.keyRefusals.push({ section: this.sections.at(-1)?.id ?? null, note: this.sections.at(-1)?.note ?? null, node: inst.id, name: inst.names[0], classes: [...inst.classes], offered: { oracle: rd.oracle, table: rd.table, key: k }, class_tables: [...tables.values()] });
        return refuse(`not tied: ${inst.id} is an instance of ${inst.classes.join(", ")}, and the instances of that class already tied to rows are all in ${[...tables.values()].join(", ")}, not in ${rd.table}. If this read found the row of another node in the reply, hand it back for that node.`);
      }
    }
    rel ??= this.#relFor(inst, rd.oracle);
    if (!rel) return refuse(`${inst.id} has no relationship to the oracle ${rd.oracle}`);
    const at = this.now();
    const old = inst.signals.reads.find((r) => r.oracle === rd.oracle && r.view === rd.view);
    if (old) {
      old.last_worked = at;
      old.times++;
      this.counts.read_signals_repeated++;
    } else {
      inst.signals.reads.push({ oracle: rd.oracle, table: rd.table, key: k, view: rd.view, ref: rd.ref, first_worked: at, last_worked: at, times: 1 });
      this.counts.read_signals++;
    }
    const twin = this.#resolve(inst, rel, rd.table, k);
    if (twin) return { ok: true, node: twin.id, identity: this.identity(rel), merged: `${inst.id} stands for the same row as ${twin.id} and was merged into it` };
    return { ok: true, node: inst.id, identity: this.identity(rel) };
  }
  /** "looked for, not found": a dated note with no owner (an addition; see the header) */
  notFound({ node, oracle }) {
    if (!this.addOns.notFoundNotes) return refuse("this graph keeps no such note");
    const inst = this.instance(node);
    if (!inst) return refuse(`no node ${JSON.stringify(node)}`);
    if (inst.merged_into) return refuse(`${inst.id} was merged into ${inst.merged_into}`);
    const o = this.oracleNamed(oracle);
    if (!o) return refuse(`no oracle ${JSON.stringify(oracle)}; the oracles are ${[...this.oracles.keys()].join(", ")}`);
    const rel = inst.relationships.find((r) => r.oracle === o.oracle);
    if (rel?.state === "resolved") return refuse(`${inst.id} is tied to ${this.identity(rel)}: it was found`);
    inst.signals.not_found.push({ oracle: o.oracle, at: this.now() });
    this.counts.not_found_notes++;
    return { ok: true, node: inst.id, noted: `looked for in ${o.oracle}, not found` };
  }
  /**
   * A write receipt, posted by the source side for a write that succeeded. `node`: the node the write was for, when
   * the write named one. The receipt is a signal on a node: it is kept there and changes nothing else. It gives no
   * key, no identity and no relationship to an oracle. Returns { attached, filed_by: "node" | "key" | null, its_row }.
   *   - a named node gets the receipt, whichever row was written;
   *   - with no named node, the receipt is filed by key on the node already tied to that row by a read;
   *   - with neither, it is held unattached and filed when a read later ties a node to that row.
   */
  postReceipt({ oracle, table, key, kind, data, by, interface: via, node = null }) {
    const hasKey = given(key);
    const r = { oracle, table, key: hasKey ? String(key) : null, kind, data, by, interface: via, at: this.now() };
    this.counts.receipts_posted++;
    const id = hasKey ? norm(`${oracle}:${table}:${key}`) : null;
    const tiedTo = (x) => x.relationships.some((rel) => rel.state === "resolved" && norm(this.identity(rel)) === id);
    let inst = given(node) ? this.instance(node) : null;
    if (given(node) && !inst) this.counts.receipt_node_unknown++;
    while (inst?.merged_into) inst = this.instance(inst.merged_into);
    if (inst) {
      const own = Boolean(hasKey && tiedTo(inst));
      inst.signals.writes.push({ ...r, attached_at: r.at, filed_by: "node", its_row: own });
      this.counts.receipts_filed_by_node++;
      if (!own) this.counts.receipts_on_a_node_for_another_row++;
      return { attached: inst.id, filed_by: "node", its_row: own };
    }
    const holder = hasKey ? this.live().find(tiedTo) : null;
    if (holder) {
      holder.signals.writes.push({ ...r, attached_at: r.at, filed_by: "key", its_row: true });
      this.counts.receipts_filed_by_key++;
      return { attached: holder.id, filed_by: "key", its_row: true };
    }
    this.unattached.push(r);
    return { attached: null, filed_by: null, its_row: false };
  }

  /** the rules, verified: returns every violation found */
  check() {
    const bad = [];
    const seen = new Map();
    for (const c of this.classes.values()) {
      for (const p of c.parents) if (!this.classes.has(p)) bad.push(`class ${c.name}: its parent ${p} is no class`);
      if (this.ancestors(c.name).includes(c.name)) bad.push(`class ${c.name}: a cycle`);
    }
    for (const i of this.live()) {
      if (i.classes.some((c) => i.classes.some((o) => o !== c && this.ancestors(o).includes(c)))) bad.push(`${i.id}: an instance of a class and of its ancestor`);
      if (!i.classes.length || i.classes.some((c) => !this.classes.has(c))) bad.push(`${i.id}: no class, or an unknown one`);
      for (const r of i.relationships) {
        if (!this.oracles.has(r.oracle)) bad.push(`${i.id}: a relationship to an unknown oracle`);
        if (!["class evidence", "score", "signal", "seed", "class node", "class node, score", "exploration"].includes(r.made_by)) bad.push(`${i.id}: a relationship made by ${r.made_by}`);
        if (r.state === "resolved") {
          if (!r.table || !r.key) bad.push(`${i.id}: resolved without a table or a key`);
          if (r.resolved_by !== "seed" && r.resolved_by !== "exploration" && !i.signals.reads.some((x) => x.oracle === r.oracle && norm(x.key) === norm(r.key))) bad.push(`${i.id}: resolved with no read signal carrying the key`);
          const id = norm(this.identity(r));
          if (seen.has(id)) bad.push(`${i.id} and ${seen.get(id)} share the identity ${id}`);
          seen.set(id, i.id);
        } else if (r.state === "likely") {
          if (r.key || r.table) bad.push(`${i.id}: a likely relationship with a key`);
        } else bad.push(`${i.id}: a relationship in state ${r.state}`);
      }
      for (const w of i.signals.writes) if (w.filed_by !== "node" && !i.relationships.some((r) => r.state === "resolved" && norm(this.identity(r)) === norm(`${w.oracle}:${w.table}:${w.key}`))) bad.push(`${i.id}: a receipt filed by key for a row it is not tied to`);
      if (i.made_by !== "seed" && i.made_by !== "exploration" && !this.sections.some((s) => s.about.some((a) => a.instance === i.id))) bad.push(`${i.id}: no section is about it`);
    }
    for (const r of this.relations) {
      const A = this.instance(r.a);
      const B = this.instance(r.b);
      if (!A || !B || A.merged_into || B.merged_into || A === B) bad.push(`relationship ${r.id}: an end is not a live node, or both ends are one node`);
    }
    for (const s of this.sections) for (const a of s.about) if (a.instance && this.instance(a.instance)?.merged_into) bad.push(`${s.id}: about a merged instance ${a.instance}`);
    return bad;
  }
  snapshot() {
    return { same_name: this.sameName, ambiguities: this.ambiguities, key_refusals: this.keyRefusals, rank: this.rank, scoring: this.scoring, add_ons: this.addOns, oracles: [...this.oracles.keys()], start_classes: this.startClasses, classes: [...this.classes.values()], class_requests: this.classRequests, instances: this.instances, sections: this.sections, relations: this.relations, class_relations: this.classRelations, added_memberships: this.addedMemberships, note_links: this.noteLinks, note_updates: this.noteUpdates ?? [], relation_replacements: this.relationReplacements ?? [], embed_errors: this.embedErrors ?? [], class_link_refused: this.classLinkRefused, class_link_dropped: this.classLinkDropped, moved_down_on_new: this.movedDownOnNew ?? [], receipts_unattached: this.unattached, reads_posted: [...this.reads.values()], reads_refused_for_a_second_key: this.refusedReads, merges: this.merges, counts: this.counts, deepest_class_rejected: this.rejected };
  }
}
