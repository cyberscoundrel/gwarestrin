// December (docs/build/december.md): the worker's linking, relationship, earlier-note and updating calls, the
// neighbourhood search returns, open_node, and the connecting pass's calls and undo route, over the real MCP server
// and HTTP routes. Scripted callers only: graph-rag runs no agent and makes no model call for any of this.
const q = (s) => String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
const PREFIX = "e2e-dec";

async function exec(ctx, command) {
  const r = await ctx.tool("admin", "execute_graph", { language: "sql", command });
  ctx.check(!r.error, `${command.slice(0, 60)}: ${JSON.stringify(r).slice(0, 200)}`);
  return r;
}

/** a record on record at `home`, its sections, and the filing job its worker runs as */
async function record(ctx, tag, texts, home = "floor", by = "bob") {
  const doc = `${PREFIX}-${tag}-${ctx.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  await exec(ctx, `CREATE VERTEX Entity SET name = '${doc} title', _kind = 'document', _doc_id = '${doc}', _home = '${home}', _origin = '${home}', _on_record = true, _recorded_by = '${by}', _record_position = '${home}', updated_at = '${now}'`);
  const sections = [];
  for (const [i, text] of texts.entries()) {
    await exec(ctx, `CREATE VERTEX Entity SET name = '${doc} §${i + 1}', _kind = 'section', _doc_id = '${doc}', _doc_title = '${doc}', _section = ${i}, _home = '${home}', _origin = '${home}', _written_by = '${by}', text_identity = '${q(text)}', _filed_at = '${now}', updated_at = '${now}'`);
    const rid = String((await ctx.sql(`SELECT @rid AS rid FROM Entity WHERE name = '${doc} §${i + 1}' AND _kind = 'section'`))[0].rid);
    // embedded as a write would embed it (the fake model's word vectors), so search_graph finds it
    const vec = (await ctx.models("/v1/embeddings", { model: "embed", input: [text] })).data?.[0]?.embedding;
    if (vec) await exec(ctx, `UPDATE ${rid} SET embed_identity = [${vec.join(",")}]`);
    sections.push(rid);
  }
  const job = ctx.randomUUID();
  const payload = JSON.stringify({ rid: sections[0], sections, record: doc, home, parent: "master", label: `${PREFIX} ${tag}` });
  await exec(ctx, `INSERT INTO Job SET id = '${job}', kind = 'review', job_key = 'file:${doc}:${home}', payload = '${q(payload)}', status = 'running', attempts = 0, priority = 0, created_at = '${now}', updated_at = '${now}'`);
  return { doc, sections, job, worker: ctx.workerToken(sections[0], job) };
}

async function thing(ctx, label, homes) {
  await exec(ctx, `CREATE VERTEX Entity SET name = '${q(label)}', label = '${q(label)}', _norm = '${q(label.toLowerCase())}', _kind = 'thing', _home = 'org', _origin = 'org', _homes = [${homes.map((h) => `'${h}'`).join(", ")}], _keys = ['mssql:dbo_Work_Center:${q(label)}']`);
  return String((await ctx.sql(`SELECT @rid AS rid FROM Entity WHERE _kind = 'thing' AND label = '${q(label)}'`))[0].rid);
}

async function klass(ctx, name, home) {
  if (!(await ctx.sql(`SELECT @rid FROM Entity WHERE _kind = 'class' AND _class_key = '${name}'`)).length) await exec(ctx, `CREATE VERTEX Entity SET name = '${name}', _kind = 'class', _class_key = '${name}', _class_name = '${name}', _home = '${home}', _origin = '${home}', _rows_are_nodes = true, _status = 'active'`);
}

async function toolNames(ctx, token) {
  const r = await fetch(`${ctx.GRAPH}/mcp`, { method: "POST", headers: { authorization: `Bearer ${token}`, "content-type": "application/json", accept: "application/json, text/event-stream" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }) });
  const t = await r.text();
  const line = t.split("\n").find((l) => l.startsWith("data:"));
  return new Set((JSON.parse(line ? line.slice(5) : t).result?.tools ?? []).map((x) => x.name));
}

export default [
  {
    name: "December: a worker has the linking and updating calls and no source write; the pass has its own three",
    async run(ctx) {
      const rec = await record(ctx, "tools", ["A note to list tools by."]);
      const names = await toolNames(ctx, rec.worker);
      for (const t of ["relate_section", "add_class", "relate", "replace_relationship", "search_notes", "read_note", "list_notes", "link_note", "update_note", "open_node", "search_graph"]) ctx.check(names.has(t), `the worker has ${t}`);
      ctx.check(!names.has("file_to_source"), "the workers should not write to data sources");
      const r = await ctx.tool(rec.worker, "file_to_source", { section: "s1", piece: "x", said: "x", class: "x", key: "mssql:dbo_Job:1", fields: { Status: "x" } });
      ctx.check(Boolean(r.error), `a call to it is refused: ${JSON.stringify(r).slice(0, 160)}`);
      const pass = ctx.delegated({ r: "connector" });
      const p = await toolNames(ctx, pass);
      for (const t of ["pass_sections", "pass_connect", "pass_finish", "search_graph", "open_node", "search_notes", "read_note"]) ctx.check(p.has(t), `the pass has ${t}`);
      ctx.check(!p.has("upsert_entities") && !p.has("find_rows") && !p.has("relate"), `the pass has no other write and no source: ${[...p].join(", ")}`);
      ctx.check(!(await toolNames(ctx, ctx.delegated({ r: "master" }))).has("pass_connect"), "the orchestrator does not get the pass's calls");
    },
  },
  {
    name: "December: a worker links, relates, links an earlier note and changes it; readers see it within their homes; the pass connects and is undone",
    async run(ctx) {
      await klass(ctx, "e2e_dec_machines", "floor");
      const tag = ctx.randomUUID().slice(0, 6);
      const cnc = await thing(ctx, `E2E CNC ${tag}`, ["floor"]);
      const diep = await thing(ctx, `E2E Diep ${tag}`, ["floor"]);
      const early = await record(ctx, "early", [`E2E CNC ${tag} spindle bearing ${tag} is noisy.`]);
      const later = await record(ctx, "later", [`E2E CNC ${tag} bearing ${tag} replaced; full speed again.`]);
      const opsRec = await record(ctx, "ops", [`Ops: rush on E2E CNC ${tag} bearing ${tag} parts.`], "ops", "alice");
      await exec(ctx, `CREATE EDGE ABOUT FROM ${early.sections[0]} TO ${cnc} SET role = 'about'`);
      await exec(ctx, `CREATE EDGE ABOUT FROM ${opsRec.sections[0]} TO ${cnc} SET role = 'about'`);
      const w = later.worker;
      let r = await ctx.tool(w, "relate_section", { section: "s1", instance: cnc });
      ctx.check(!r.error, `linked to the instance: ${JSON.stringify(r)}`);
      r = await ctx.tool(w, "relate_section", { section: "s1", class: "e2e_dec_machines", words: "the lathes" });
      ctx.check(r.class === "e2e_dec_machines" && r.words === "the lathes", `linked to the class with words: ${JSON.stringify(r)}`);
      const rel = await ctx.tool(w, "relate", { section: "s1", a: diep, b: cnc, how: "runs", dependency: "none" });
      ctx.check(/^#\d+:\d+$/.test(String(rel.relationship)), `related: ${JSON.stringify(rel)}`);
      const found = await ctx.tool(w, "search_notes", { text: `bearing ${tag}` });
      const ids = (found.notes ?? []).map((n) => n.note);
      ctx.check(ids.includes(early.sections[0]), `the earlier note is found: ${JSON.stringify(found).slice(0, 300)}`);
      ctx.check(!ids.includes(opsRec.sections[0]) && !ids.includes(later.sections[0]), "not the ops note, not this record");
      r = await ctx.tool(w, "link_note", { section: "s1", note: early.sections[0], how: "follows up" });
      ctx.check(!r.error, `linked to the earlier note: ${JSON.stringify(r)}`);
      r = await ctx.tool(w, "update_note", { section: "s1", note: early.sections[0], text: `E2E CNC ${tag} spindle bearing ${tag} was noisy; it has been replaced.` });
      ctx.check(r.previous_kept === true, `changed: ${JSON.stringify(r)}`);
      const n = await ctx.tool("bob", "open_node", { node: early.sections[0] });
      ctx.check(/has been replaced/.test(n.text ?? "") && n.changed === 1, `bob reads the current text: ${JSON.stringify(n).slice(0, 300)}`);
      const rep = await ctx.tool(w, "replace_relationship", { section: "s1", relationship: rel.relationship, a: diep, b: cnc, how: "no longer runs", dependency: "none" });
      ctx.check(rep.replaced === rel.relationship, `replaced: ${JSON.stringify(rep)}`);
      const o = await ctx.tool("bob", "open_node", { node: cnc });
      ctx.check((o.stands_for ?? []).length === 1, `the instance shows the row it stands for: ${JSON.stringify(o).slice(0, 200)}`);
      ctx.check(!(o.connections ?? []).some((c) => c.id === rel.relationship), "the replaced relationship is not current");
      ctx.check(!(o.connections ?? []).some((c) => c.a === opsRec.sections[0]), "bob at the floor does not see the ops note's connection");
      const alice = await ctx.tool("alice", "open_node", { node: cnc });
      ctx.check((alice.connections ?? []).some((c) => c.a === opsRec.sections[0]), "alice at Operations does");
      // the pass, as the app would run it: the pool asks over HTTP what is pending, the agent works by MCP
      ctx.check((await ctx.api("/api/connect-passes/pending")).sections?.every((x) => x.note !== early.sections[0]), "a note still being filed is not pending");
      await exec(ctx, `UPDATE Job SET status = 'done' WHERE id = '${early.job}'`);
      const pending = await ctx.api("/api/connect-passes/pending");
      ctx.check((pending.sections ?? []).some((x) => x.note === early.sections[0]), `pending lists the new notes: ${JSON.stringify(pending).slice(0, 200)}`);
      const pass = ctx.delegated({ r: "connector" });
      const s = await ctx.tool(pass, "pass_sections", { limit: 200 });
      ctx.check(Boolean(s.pass) && (s.sections ?? []).length > 0, `listed: ${JSON.stringify(s).slice(0, 200)}`);
      const c = await ctx.tool(pass, "pass_connect", { a: opsRec.sections[0], b: early.sections[0], how: "same bearing matter", notes: [opsRec.sections[0]] });
      ctx.check(/^#\d+:\d+$/.test(String(c.connection)), `connected: ${JSON.stringify(c)}`);
      const f = await ctx.api(`/api/connect-passes/${s.pass}/finish`, { method: "POST" });
      ctx.check(f.added === 1 && f.finished === true, `finished over HTTP: ${JSON.stringify(f)}`);
      const again = await ctx.tool(pass, "pass_finish", {});
      ctx.check(Boolean(again.error), `nothing left open for the agent: ${JSON.stringify(again).slice(0, 160)}`);
      const list = await ctx.api("/api/connect-passes");
      ctx.check((list.passes ?? []).some((x) => x.id === s.pass && x.status === "finished"), `the pass is listed: ${JSON.stringify(list).slice(0, 200)}`);
      const u = await ctx.api(`/api/connect-passes/${s.pass}/undo`, { method: "POST" });
      ctx.check(u.removed === 1, `undone: ${JSON.stringify(u)}`);
      ctx.check((await ctx.sql(`SELECT @rid FROM RELATES_TO WHERE pass = '${s.pass}'`)).length === 0, "nothing the pass added is left");
      const nobody = await fetch(`${ctx.GRAPH}/api/connect-passes/${s.pass}/undo`, { method: "POST", headers: { authorization: `Bearer ${ctx.TOKENS.bob}` } });
      ctx.check(nobody.status === 403, `only the root takes a pass out: ${nobody.status}`);
    },
  },
  {
    name: "December: search_graph returns the neighbourhood of its matches, within the reader's homes",
    async run(ctx) {
      const tag = ctx.randomUUID().slice(0, 6);
      const cnc = await thing(ctx, `E2E Saw ${tag}`, ["floor"]);
      const a = await record(ctx, "hood-a", [`E2E saw ${tag} blade is dull and wanders.`]);
      const b = await record(ctx, "hood-b", [`Three blades ordered for the saw ${tag}.`]);
      const o = await record(ctx, "hood-o", [`Ops: the saw ${tag} vendor raised prices.`], "ops", "alice");
      for (const s of [a, b, o]) await exec(ctx, `CREATE EDGE ABOUT FROM ${s.sections[0]} TO ${cnc} SET role = 'about'`);
      const r = await ctx.tool("bob", "search_graph", { query: `saw ${tag} blade dull wanders` });
      const nodes = r.neighbourhood?.nodes ?? [];
      ctx.check(nodes.some((x) => x.id === cnc), `the instance is in the neighbourhood: ${JSON.stringify(r).slice(0, 400)}`);
      ctx.check(nodes.some((x) => x.id === b.sections[0] && /Three blades/.test(x.text ?? "")), "the other note on it comes back with its text");
      ctx.check(!nodes.some((x) => x.id === o.sections[0]), "the ops note does not, for bob at the floor");
      const off = await ctx.tool("bob", "search_graph", { query: `saw ${tag}`, neighbourhood: false });
      ctx.check(!off.neighbourhood, "neighbourhood: false leaves it out");
      const small = await ctx.tool("bob", "search_graph", { query: `saw ${tag} blade dull wanders`, max_nodes: 1 });
      ctx.check(/cut at 1 nodes/.test(small.neighbourhood?.cut ?? ""), `the cut is said plainly: ${JSON.stringify(small.neighbourhood).slice(0, 300)}`);
    },
  },
];
