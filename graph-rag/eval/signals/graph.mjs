// The signals probe's graph: classes, oracles, instances and sections, held in memory and written out as JSON.
// It has NO access to any data source: no address, no credentials, no client. It never builds or runs a view.
//
// Four kinds of node: class, oracle, instance, section. An oracle is a stand-in for a data source and is its own kind
// of node, not a class. A note is stored as a section with "about" relationships; a note is not an instance.
//
// What code enforces (check() verifies it after every record):
//   - the deepest-class rule: a new node may be an instance of a class only if it is not also made an instance of an
//     ancestor of that class. A call that names both is rejected and counted;
//   - a relationship from an instance to an oracle is either LIKELY (the decision model's score for that oracle met
//     the threshold when the node was made; no key) or RESOLVED (a read signal carried a key);
//   - nothing is declared up front about views. A view exists only as a read signal on a node: the call that worked,
//     in the interface's own form, the key beside it, and the day it last worked. It has no owner;
//   - a write signal is a receipt: the data as written, the table and key, who, when and through which interface. It
//     is posted by the source side for every successful write, not by an agent. It is filed on the node whose
//     resolved key matches; with no such node it is held unattached and filed when a node gets that key;
//   - identity is oracle + table + key, and only a RESOLVED relationship has one. Two nodes with the same identity are
//     merged, the later into the earlier. A relationship that is only likely never takes part in a merge.
//
// Two additions that are the coordinator's, not the user's, each behind its own switch so its effect can be counted:
//   addOns.signalCreatesRelationship   a read signal for an oracle the node has no relationship to creates it
//   addOns.notFoundNotes               "looked for, not found": a dated note on the node, with no owner

const fold = (s) => String(s ?? "").toLowerCase().replace(/\s+/g, " ").trim();
const norm = (s) => String(s ?? "").trim().toLowerCase();
const refuse = (error, extra = {}) => ({ ok: false, error, ...extra });

export class Graph {
  constructor({ classes, oracles, threshold, addOns = { signalCreatesRelationship: true, notFoundNotes: true }, now = () => new Date().toISOString() }) {
    this.classes = new Map(classes.map((c) => [c.name, c]));
    this.oracles = new Map(oracles.map((o) => [o.oracle, o]));
    this.threshold = threshold;
    this.addOns = addOns;
    this.now = now;
    this.instances = [];
    this.sections = [];
    this.proposed = [];
    this.unattached = [];
    this.merges = [];
    this.counts = { deepest_class_rejected: 0, relationships_by_score: 0, relationships_by_signal: 0, receipts_posted: 0, receipts_attached_at_once: 0, receipts_attached_later: 0, read_signals: 0, read_signals_repeated: 0, not_found_notes: 0, second_key_refused: 0 };
    this.rejected = [];
    this.n = 0;
  }

  // ---- the class tree ----
  children(name) {
    return [...this.classes.values()].filter((c) => c.parents.includes(name)).map((c) => c.name);
  }
  descendants(name) {
    const out = [];
    const walk = (n) => this.children(n).forEach((k) => (out.push(k), walk(k)));
    walk(name);
    return out;
  }
  ancestors(name) {
    const out = [];
    const walk = (n) => (this.classes.get(n)?.parents ?? []).forEach((p) => (out.push(p), walk(p)));
    walk(name);
    return out;
  }
  classNamed(name) {
    const want = fold(name).replace(/_/g, " ");
    return [...this.classes.values()].find((c) => fold(c.name) === want) ?? null;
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
  /** the names of instances already related to an oracle, resolved ones first (for the decision model's question) */
  relatedNames(oracle, except = null) {
    const xs = this.live().filter((i) => i.id !== except && i.relationships.some((r) => r.oracle === oracle));
    return [...xs.filter((i) => i.relationships.some((r) => r.oracle === oracle && r.state === "resolved")), ...xs.filter((i) => !i.relationships.some((r) => r.oracle === oracle && r.state === "resolved"))].map((i) => i.names[0]);
  }

  // ---- candidates: the classes descent reached, the instances already under them and their subclasses, and one hop
  // sideways: instances that share a section with those instances ----
  candidates(reached) {
    const classNames = new Set(reached);
    const under = new Set([...classNames, ...[...classNames].flatMap((c) => this.descendants(c))]);
    const direct = this.live().filter((i) => i.classes.some((c) => under.has(c)));
    const ids = new Set(direct.map((i) => i.id));
    const hop = new Set();
    for (const s of this.sections) {
      const here = s.about.filter((a) => a.instance).map((a) => a.instance);
      if (here.some((id) => ids.has(id))) for (const id of here) if (!ids.has(id)) hop.add(id);
    }
    const sideways = this.live().filter((i) => hop.has(i.id));
    return { classes: [...classNames], instances: [...direct, ...sideways], direct: direct.map((i) => i.id), sideways: sideways.map((i) => i.id) };
  }

  // ---- one record's write: a section, and the write worker's context ----
  beginSection(rec, cands) {
    const d = rec.document;
    const section = { id: `s${this.sections.length + 1}`, note: rec.note, writer: d.recorded_by, day: String(d.recorded_at).slice(0, 10), title: d.title, text: d.sections.map((s) => s.text).join("\n"), about: [] };
    this.sections.push(section);
    return { section, classes: new Set(cands.classes), instances: new Set(cands.instances.map((i) => i.id)), made: [], matched: [], proposed: [] };
  }
  #about(section, rel) {
    if (!section.about.some((a) => a.instance === rel.instance && a.class === rel.class)) section.about.push(rel);
  }

  // ---- the write worker's four calls ----
  link(ctx, node) {
    const text = String(node ?? "").trim();
    if (!text) return refuse('give "node": an instance id from CANDIDATE INSTANCES or a class name from CANDIDATE CLASSES');
    const inst = this.instance(text);
    if (inst) {
      if (inst.merged_into) return refuse(`${inst.id} was merged into ${inst.merged_into}; link that one`);
      if (!ctx.instances.has(inst.id) && !ctx.made.includes(inst.id)) return refuse(`${inst.id} is not among this note's candidate instances`);
      this.#about(ctx.section, { instance: inst.id });
      if (!ctx.made.includes(inst.id) && !ctx.matched.includes(inst.id)) ctx.matched.push(inst.id);
      return { ok: true, linked: inst.id, name: inst.names[0] };
    }
    const cls = this.classNamed(text);
    if (cls) {
      if (!ctx.classes.has(cls.name)) return refuse(`the class ${cls.name} is not among this note's candidate classes`);
      this.#about(ctx.section, { class: cls.name });
      return { ok: true, linked: `class ${cls.name}` };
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
    // the deepest-class rule
    const clash = found.filter((c) => found.some((o) => o !== c && this.ancestors(o).includes(c)));
    if (clash.length) {
      this.counts.deepest_class_rejected++;
      this.rejected.push({ note: ctx.section.note, name: nm, classes: found, ancestors: clash });
      return refuse(`a node is an instance of its deepest class only: ${clash.join(", ")} ${clash.length > 1 ? "are ancestors" : "is an ancestor"} of another class you gave. Give the deepest class alone.`, { rule: "deepest class" });
    }
    const twin = this.live().find((i) => i.classes.some((c) => found.includes(c)) && i.names.some((n) => fold(n) === fold(nm)));
    if (twin) return refuse(`${twin.id} under ${twin.classes.join(", ")} already has the name ${JSON.stringify(nm)}: link ${twin.id}`);
    const inst = { id: `i${++this.n}`, names: [nm], description: null, classes: found, relationships: [], scores: null, signals: { reads: [], writes: [], not_found: [] }, made_in: ctx.section.id, made_by: "worker", made_at: this.now() };
    this.instances.push(inst);
    ctx.made.push(inst.id);
    this.#about(ctx.section, { instance: inst.id });
    return { ok: true, instance: inst.id, classes: found };
  }
  proposeSubclass(ctx, parent, name, description) {
    const cls = this.classNamed(parent);
    if (!cls) return refuse(`no class ${JSON.stringify(parent)}`);
    if (!ctx.classes.has(cls.name)) return refuse(`the class ${cls.name} is not among this note's candidate classes`);
    if (!String(name ?? "").trim()) return refuse('give "name"');
    if (this.classNamed(name)) return refuse(`a class named ${JSON.stringify(name)} already exists`);
    const p = { parent: cls.name, name: String(name).trim(), description: String(description ?? "").trim().slice(0, 300), note: ctx.section.note, section: ctx.section.id };
    this.proposed.push(p);
    ctx.proposed.push(p);
    return { ok: true, admitted: false, message: "proposed for review; the class tree is fixed in this test and a subclass is not added" };
  }

  // ---- oracle scores for a node made in this record (the scores come from the decision model, called by the runner) ----
  /** the nodes of this record that are still new: made here and not merged away */
  stillNew(ctx) {
    return ctx.made.map((id) => this.instance(id)).filter((i) => !i.merged_into);
  }
  applyScores(id, scores) {
    const inst = this.instance(id);
    inst.scores = scores;
    for (const [oracle, score] of Object.entries(scores)) {
      if (score >= this.threshold && !inst.relationships.some((r) => r.oracle === oracle)) {
        inst.relationships.push({ oracle, state: "likely", score, made_by: "score", made_at: this.now() });
        this.counts.relationships_by_score++;
      }
    }
    return inst.relationships;
  }

  // ---- the reply: the nodes made or matched and their relationships. Nothing about what to write. ----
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
      };
    });
    const named = [...new Set(nodes.flatMap((n) => n.relationships.map((r) => r.oracle)))];
    return {
      section: { id: s.id, title: s.title, text: s.text },
      nodes,
      classes: s.about.filter((a) => a.class).map((a) => a.class),
      proposed_subclasses: ctx.proposed,
      oracles: named.map((o) => this.oracles.get(o)),
    };
  }

  // ---- signals ----
  /** the table as the oracle's metadata tree names it, or null */
  #table(oracle, table) {
    const names = Object.keys(oracle.conventions.read.entities);
    const want = norm(table);
    return names.find((n) => norm(n) === want) ?? names.find((n) => norm(n) === `dbo_${want}`) ?? null;
  }
  /** a read signal: the view that worked, the key beside it. No owner. A key resolves the relationship. */
  readWorked({ node, oracle, table, key, view }) {
    const inst = this.instance(node);
    if (!inst) return refuse(`no node ${JSON.stringify(node)}`);
    if (inst.merged_into) return refuse(`${inst.id} was merged into ${inst.merged_into}`);
    const o = this.oracleNamed(oracle);
    if (!o) return refuse(`no oracle ${JSON.stringify(oracle)}; the oracles are ${[...this.oracles.keys()].join(", ")}`);
    const t = this.#table(o, table);
    if (!t) return refuse(`the oracle ${o.oracle} has no table ${JSON.stringify(table)}; its tables are ${Object.keys(o.conventions.read.entities).join(", ")}`);
    const k = typeof key === "object" && key !== null ? "" : String(key ?? "").trim();
    if (!k || k.length > 60 || /[{}]/.test(k)) return refuse('give "key": the value of the row\'s key column, as the data source holds it');
    const v = String(view ?? "").trim();
    if (!v || v.length > 600) return refuse('give "view": the read call that worked, the tool name and then its arguments as JSON');
    let rel = inst.relationships.find((r) => r.oracle === o.oracle);
    if (rel && rel.state === "resolved" && (norm(rel.table) !== norm(t) || norm(rel.key) !== norm(k))) {
      this.counts.second_key_refused++;
      return refuse(`${inst.id} is already tied to ${this.identity(rel)}; a node stands for one row of an oracle`);
    }
    if (!rel) {
      if (!this.addOns.signalCreatesRelationship) return refuse(`${inst.id} has no relationship to the oracle ${o.oracle}`);
      rel = { oracle: o.oracle, state: "likely", score: inst.scores?.[o.oracle] ?? null, made_by: "signal", made_at: this.now() };
      inst.relationships.push(rel);
      this.counts.relationships_by_signal++;
    }
    const at = this.now();
    if (rel.state !== "resolved") Object.assign(rel, { state: "resolved", table: t, key: k, resolved_at: at });
    const old = inst.signals.reads.find((r) => r.oracle === o.oracle && r.view === v);
    if (old) {
      old.last_worked = at;
      old.times++;
      this.counts.read_signals_repeated++;
    } else {
      inst.signals.reads.push({ oracle: o.oracle, table: t, key: k, view: v, first_worked: at, last_worked: at, times: 1 });
      this.counts.read_signals++;
    }
    // receipts held for this identity are filed now
    const id = norm(this.identity(rel));
    const mine = this.unattached.filter((r) => norm(`${r.oracle}:${r.table}:${r.key}`) === id);
    for (const r of mine) {
      inst.signals.writes.push({ ...r, attached_at: at });
      this.counts.receipts_attached_later++;
    }
    this.unattached = this.unattached.filter((r) => !mine.includes(r));
    // merge on identity: only resolved keys take part
    const twin = this.live().find((x) => x !== inst && x.relationships.some((r) => r.state === "resolved" && norm(this.identity(r)) === id));
    if (twin) {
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
      inst.merged_into = twin.id;
      this.merges.push({ from: inst.id, into: twin.id, identity: this.identity(rel), names: inst.names });
      return { ok: true, node: twin.id, identity: this.identity(rel), merged: `${inst.id} stands for the same row as ${twin.id} and was merged into it` };
    }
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
  /** a write receipt, posted by the source side for a write that succeeded */
  postReceipt({ oracle, table, key, kind, data, by, interface: via }) {
    const r = { oracle, table, key: String(key), kind, data, by, interface: via, at: this.now() };
    this.counts.receipts_posted++;
    const id = norm(`${oracle}:${table}:${key}`);
    const inst = this.live().find((x) => x.relationships.some((rel) => rel.state === "resolved" && norm(this.identity(rel)) === id));
    if (inst) {
      inst.signals.writes.push({ ...r, attached_at: r.at });
      this.counts.receipts_attached_at_once++;
      return { attached: inst.id };
    }
    this.unattached.push(r);
    return { attached: null };
  }

  /** the rules, verified: returns every violation found */
  check() {
    const bad = [];
    const seen = new Map();
    for (const i of this.live()) {
      if (i.classes.some((c) => i.classes.some((o) => o !== c && this.ancestors(o).includes(c)))) bad.push(`${i.id}: an instance of a class and of its ancestor`);
      if (!i.classes.length || i.classes.some((c) => !this.classes.has(c))) bad.push(`${i.id}: no class, or an unknown one`);
      for (const r of i.relationships) {
        if (!this.oracles.has(r.oracle)) bad.push(`${i.id}: a relationship to an unknown oracle`);
        if (r.state === "resolved") {
          if (!r.table || !r.key) bad.push(`${i.id}: resolved without a table or a key`);
          if (!i.signals.reads.some((v) => v.oracle === r.oracle && norm(v.key) === norm(r.key))) bad.push(`${i.id}: resolved with no read signal carrying the key`);
          const id = norm(this.identity(r));
          if (seen.has(id)) bad.push(`${i.id} and ${seen.get(id)} share the identity ${id}`);
          seen.set(id, i.id);
        } else if (r.state === "likely") {
          if (r.key || r.table) bad.push(`${i.id}: a likely relationship with a key`);
        } else bad.push(`${i.id}: a relationship in state ${r.state}`);
      }
      for (const w of i.signals.writes) if (!i.relationships.some((r) => r.state === "resolved" && norm(this.identity(r)) === norm(`${w.oracle}:${w.table}:${w.key}`))) bad.push(`${i.id}: a receipt for a row it is not tied to`);
      if (!this.sections.some((s) => s.about.some((a) => a.instance === i.id))) bad.push(`${i.id}: no section is about it`);
    }
    for (const s of this.sections) for (const a of s.about) if (a.instance && this.instance(a.instance)?.merged_into) bad.push(`${s.id}: about a merged instance ${a.instance}`);
    return bad;
  }
  snapshot() {
    return { threshold: this.threshold, add_ons: this.addOns, oracles: [...this.oracles.keys()], instances: this.instances, sections: this.sections, proposed_subclasses: this.proposed, receipts_unattached: this.unattached, merges: this.merges, counts: this.counts, deepest_class_rejected: this.rejected };
  }
}
