// The oracle probe's graph: classes, one oracle, instances and sections, held in memory and written out as JSON.
// It has NO source access of any kind: no address, no credentials, no client. A view is opaque text to it; the only
// thing code ever does with one is fill the {key} blank.
//
// Vocabulary: class, subclass, instance. A note is stored as a section with "about" links; a note is not an instance.
//
// The rules code enforces (check() verifies them after every record):
//   - an instance exists only because a section refers to it; nothing is seeded;
//   - an instance under a class that is "represented in" the oracle is in exactly one state:
//       linked          it has its own "represented in" link: the identity name, a key, the filled views, who supplied
//                       the key and when
//       pending         placed by the write worker, no key yet; kept out of merges
//       not_in_source   the caller looked and found no row
//   - identity is oracle + identity name + key (text compared case-insensitively after trimming); two instances with
//     the same identity are one: the later is merged into the earlier;
//   - the write worker can link and update what exists, and only STAGE what is new: a pending instance under a class
//     with an oracle link (admitted, pending); an instance under a class with no oracle link, or a subclass (both
//     recorded for reading by hand and not admitted to the graph in this round).

const fold = (s) => String(s ?? "").toLowerCase().replace(/\s+/g, " ").trim();
const keyNorm = (k) => String(k ?? "").trim().toLowerCase();
const refuse = (error) => ({ ok: false, error });

export class Graph {
  /** `context`: "conventions" (the oracle's tree) or "outline" (the tree plus the column outline; part C's second arm) */
  constructor({ classes, oracle, outline = null, context = "conventions", now = () => new Date().toISOString() }) {
    this.classes = new Map(classes.map((c) => [c.name, c]));
    this.oracle = oracle;
    this.outline = context === "outline" ? outline : null;
    this.context = context;
    this.now = now;
    this.instances = [];
    this.sections = [];
    this.staged = { instances: [], subclasses: [] };
    this.merges = [];
    this.n = 0;
  }

  // ---- the class tree ----
  roots() {
    return [...this.classes.values()].filter((c) => !c.parents.length).map((c) => c.name);
  }
  children(name) {
    return [...this.classes.values()].filter((c) => c.parents.includes(name)).map((c) => c.name);
  }
  descendants(name) {
    const out = [];
    const walk = (n) => this.children(n).forEach((k) => (out.push(k), walk(k)));
    walk(name);
    return out;
  }
  classNamed(name) {
    const want = fold(name).replace(/_/g, " ");
    return [...this.classes.values()].find((c) => fold(c.name) === want) ?? null;
  }
  live() {
    return this.instances.filter((i) => !i.merged_into);
  }
  instance(id) {
    return this.instances.find((i) => i.id === String(id).trim()) ?? null;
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

  // ---- one record's write: a section, and the worker's context ----
  beginSection(rec, cands) {
    const d = rec.document;
    const section = { id: `s${this.sections.length + 1}`, note: rec.note, writer: d.recorded_by, day: String(d.recorded_at).slice(0, 10), title: d.title, text: d.sections.map((s) => s.text).join("\n"), about: [] };
    this.sections.push(section);
    return { section, classes: new Set(cands.classes), instances: new Set(cands.instances.map((i) => i.id)), made: [], source_content: [], staged: [], proposed: [] };
  }
  #about(section, link) {
    if (!section.about.some((a) => a.instance === link.instance && a.class === link.class)) section.about.push(link);
  }

  // ---- the write worker's five calls ----
  link(ctx, node) {
    const text = String(node ?? "").trim();
    if (!text) return refuse('give "node": an instance id from CANDIDATE INSTANCES or a class name from CANDIDATE CLASSES');
    const inst = this.instance(text);
    if (inst) {
      if (inst.merged_into) return refuse(`${inst.id} was merged into ${inst.merged_into}; link that one`);
      if (!ctx.instances.has(inst.id) && !ctx.made.includes(inst.id)) return refuse(`${inst.id} is not among this note's candidate instances`);
      this.#about(ctx.section, { instance: inst.id });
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
    inst.updated_in = [...new Set([...(inst.updated_in ?? []), ctx.section.id])];
    return { ok: true, instance: inst.id, names: inst.names };
  }
  stageInstance(ctx, className, name) {
    const cls = this.classNamed(className);
    const nm = String(name ?? "").trim();
    if (!cls) return refuse(`no class ${JSON.stringify(className)}`);
    if (!ctx.classes.has(cls.name)) return refuse(`the class ${cls.name} is not among this note's candidate classes`);
    if (!nm || nm.length > 80) return refuse('give "name": the name as the note writes it, at most 80 characters');
    if (!cls.represented_in) {
      // a class with no oracle link: recorded for reading by hand, not admitted in this round
      const s = { class: cls.name, name: nm, note: ctx.section.note, section: ctx.section.id };
      this.staged.instances.push(s);
      ctx.staged.push(s);
      return { ok: true, staged: true, admitted: false, message: `staged for review under ${cls.name}; an instance under a class with no data source is not added to the graph by a write worker` };
    }
    const twin = this.live().find((i) => i.classes.includes(cls.name) && i.names.some((n) => fold(n) === fold(nm)));
    if (twin) return refuse(`${twin.id} under ${cls.name} already has the name ${JSON.stringify(nm)}: link ${twin.id}`);
    const inst = { id: `i${++this.n}`, names: [nm], description: null, classes: [cls.name], state: "pending", represented_in: null, placed_in: ctx.section.id, placed_by: "worker", placed_at: this.now() };
    this.instances.push(inst);
    ctx.made.push(inst.id);
    this.#about(ctx.section, { instance: inst.id });
    return { ok: true, staged: true, admitted: true, instance: inst.id, state: "pending", message: `${inst.id} placed under ${cls.name}, pending: the caller will look it up in the source` };
  }
  proposeSubclass(ctx, parent, name, description) {
    const cls = this.classNamed(parent);
    if (!cls) return refuse(`no class ${JSON.stringify(parent)}`);
    if (!ctx.classes.has(cls.name)) return refuse(`the class ${cls.name} is not among this note's candidate classes`);
    if (!String(name ?? "").trim()) return refuse('give "name"');
    if (this.classNamed(name)) return refuse(`a class named ${JSON.stringify(name)} already exists`);
    const p = { parent: cls.name, name: String(name).trim(), description: String(description ?? "").trim().slice(0, 300), note: ctx.section.note, section: ctx.section.id };
    this.staged.subclasses.push(p);
    ctx.proposed.push(p);
    return { ok: true, staged: true, admitted: false, message: "proposed for review; a subclass is not added to the graph by a write worker" };
  }
  belongsInSource(ctx, className, statement) {
    const cls = this.classNamed(className);
    if (!cls) return refuse(`no class ${JSON.stringify(className)}`);
    if (!ctx.classes.has(cls.name)) return refuse(`the class ${cls.name} is not among this note's candidate classes`);
    if (!cls.represented_in) return refuse(`${cls.name} is not represented in any data source`);
    if (!String(statement ?? "").trim()) return refuse('give "statement": what the note states, in its own words');
    if (!ctx.source_content.some((s) => s.class === cls.name && fold(s.statement) === fold(statement))) ctx.source_content.push({ class: cls.name, statement: String(statement).trim().slice(0, 300) });
    return { ok: true, class: cls.name, message: "the caller will be given this class's write view" };
  }

  // ---- the conventions on one class's path of the oracle's tree ----
  conventionsFor(className) {
    const cls = this.classes.get(className);
    const entity = cls.represented_in.identity.split(":")[1];
    const t = this.oracle.conventions;
    const side = (s) => ({ entity: t[s].entities?.[entity]?.entity ?? [], fields: t[s].entities?.[entity]?.fields ?? {}, ...(this.outline ? { outline: this.outline[entity]?.[s] ?? [] } : {}) });
    return { entity, read: side("read"), write: side("write") };
  }

  // ---- the reply to the caller ----
  reply(ctx) {
    const s = ctx.section;
    const describe = (i) => ({ id: i.id, name: i.names[0], class: i.classes[0], state: i.state, ...(i.state === "linked" ? { key: i.represented_in.key } : {}) });
    const linked = s.about.map((a) => (a.instance ? describe(this.instance(a.instance)) : { class: a.class }));
    // every pending instance the section is about, placed now or earlier: a later caller gets another chance at it
    const pending = s.about.filter((a) => a.instance).map((a) => this.instance(a.instance)).filter((i) => i.state === "pending").map((i) => {
      const cls = this.classes.get(i.classes[0]);
      return { id: i.id, name: i.names[0], class: cls.name, oracle: cls.represented_in.oracle, identity: cls.represented_in.identity, views: cls.represented_in.views, conventions: this.conventionsFor(cls.name) };
    });
    const source_content = ctx.source_content.map((c) => {
      const cls = this.classes.get(c.class);
      return { class: cls.name, statement: c.statement, oracle: cls.represented_in.oracle, identity: cls.represented_in.identity, write_views: cls.represented_in.views.write, conventions: this.conventionsFor(cls.name) };
    });
    const t = this.oracle.conventions;
    return {
      section: { id: s.id, title: s.title, text: s.text },
      links: linked,
      pending,
      source_content,
      staged_for_review: { instances: ctx.staged, subclasses: ctx.proposed },
      oracle: pending.length || source_content.length ? { oracle: this.oracle.oracle, description: this.oracle.description, interfaces: this.oracle.interfaces, conventions: { source: t.source, read: t.read.interface, write: t.write.interface } } : null,
    };
  }

  // ---- the caller's two calls; code applies the key ----
  static fill(view, key) {
    return String(view).split("{key}").join(String(key));
  }
  supplyKey(id, key, by = "caller") {
    const inst = this.instance(id);
    if (!inst) return refuse(`no instance ${JSON.stringify(id)}`);
    if (inst.merged_into) return refuse(`${inst.id} was merged into ${inst.merged_into}`);
    if (inst.state !== "pending") return refuse(`${inst.id} is not pending (it is ${inst.state.replace(/_/g, " ")})`);
    const k = typeof key === "object" && key !== null ? "" : String(key ?? "").trim();
    if (!k) return refuse('give "key": the value of the row\'s key column, as the source holds it');
    if (/[{}]/.test(k) || k.length > 60) return refuse("that is not a row key");
    const link = this.classes.get(inst.classes[0]).represented_in;
    inst.represented_in = { oracle: link.oracle, identity: link.identity, key: k, views: { read: link.views.read.map((v) => Graph.fill(v, k)), write: link.views.write.map((v) => Graph.fill(v, k)) }, supplied_by: by, supplied_at: this.now() };
    inst.state = "linked";
    // merge on identity: oracle + identity name + key
    const twin = this.live().find((o) => o !== inst && o.state === "linked" && o.represented_in.oracle === link.oracle && o.represented_in.identity === link.identity && keyNorm(o.represented_in.key) === keyNorm(k));
    if (twin) {
      for (const s of this.sections) {
        const had = s.about.some((a) => a.instance === inst.id);
        s.about = s.about.filter((a) => a.instance !== inst.id);
        if (had && !s.about.some((a) => a.instance === twin.id)) s.about.push({ instance: twin.id });
      }
      for (const n of inst.names) if (!twin.names.some((x) => fold(x) === fold(n))) twin.names.push(n);
      inst.merged_into = twin.id;
      this.merges.push({ from: inst.id, into: twin.id, identity: `${link.identity}:${k}`, names: inst.names });
      return { ok: true, instance: twin.id, state: "linked", merged: `${inst.id} is the same row as ${twin.id} and was merged into it` };
    }
    return { ok: true, instance: inst.id, state: "linked", key: k };
  }
  notInSource(id, by = "caller") {
    const inst = this.instance(id);
    if (!inst) return refuse(`no instance ${JSON.stringify(id)}`);
    if (inst.merged_into) return refuse(`${inst.id} was merged into ${inst.merged_into}`);
    if (inst.state !== "pending") return refuse(`${inst.id} is not pending (it is ${inst.state.replace(/_/g, " ")})`);
    inst.state = "not_in_source";
    inst.looked = { by, at: this.now() };
    return { ok: true, instance: inst.id, state: "not in the source" };
  }

  /** the rules, verified: throws with every violation */
  check() {
    const bad = [];
    const seen = new Map();
    for (const i of this.live()) {
      const cls = this.classes.get(i.classes[0]);
      if (!cls?.represented_in) bad.push(`${i.id}: an instance under a class with no oracle link was admitted`);
      if (!["linked", "pending", "not_in_source"].includes(i.state)) bad.push(`${i.id}: state ${i.state}`);
      if (i.state === "linked" && !(i.represented_in?.key && i.represented_in.supplied_by && i.represented_in.supplied_at)) bad.push(`${i.id}: linked without a key, a supplier or a time`);
      if (i.state !== "linked" && i.represented_in) bad.push(`${i.id}: ${i.state} with a "represented in" link`);
      if (i.state === "linked") {
        const idn = `${i.represented_in.oracle}|${i.represented_in.identity}|${keyNorm(i.represented_in.key)}`;
        if (seen.has(idn)) bad.push(`${i.id} and ${seen.get(idn)} share the identity ${idn}`);
        seen.set(idn, i.id);
      }
      if (!this.sections.some((s) => s.about.some((a) => a.instance === i.id))) bad.push(`${i.id}: no section refers to it`);
    }
    for (const s of this.sections) for (const a of s.about) if (a.instance && this.instance(a.instance)?.merged_into) bad.push(`${s.id}: about a merged instance ${a.instance}`);
    if (bad.length) throw new Error(`graph rules broken: ${bad.join("; ")}`);
  }
  snapshot() {
    return { context: this.context, oracle: this.oracle.oracle, instances: this.instances, sections: this.sections, staged: this.staged, merges: this.merges };
  }
}
