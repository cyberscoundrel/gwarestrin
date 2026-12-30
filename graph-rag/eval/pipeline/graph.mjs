// The write pipeline's graph side, against one graph-rag (the evaluation's own, on a throwaway ArcadeDB).
//
// What goes through which existing path:
//   the record        record_document, as its writer (the existing record path: it stamps the writer's position on
//                     the document and its sections; that stamp is the record path's, not a decision of the pipeline)
//   classes           create_class, as the orchestrator (the stub discovery below, and a class both calls agreed is new)
//   a thing's node    relate_instance, as the orchestrator (instances.js relateInstance: one node per source key, one
//                     per name under a class)
//   links, the note   graph-rag's raw write (execute_graph, the admin's): an ABOUT edge from the record's section to a
//                     thing, as filing.js `relate` writes it; a piece's note as a node of kind "piece" with its class
//                     (INSTANCE_OF) and its things (ABOUT)
// "Permissionless" (the experiment): no write here asks or answers who may read it. Where graph-rag's own path sets a
// home (a thing's node, an edge), it is overwritten with the one fixed value FIXED_HOME ("everyone"). The typed
// sensitivity check and grading are not called by anything the pipeline writes.
//
// Discovery is a stub: no model reads the source. The class tree is the one run C-2's discovery (GLM 5.3 Flash) made
// from the test tables, written here by hand (STUB_TREE), one class per table under the four roots.
import { randomUUID } from "node:crypto";
import { mcpSession } from "../driver/agent.mjs";
import { signAgentToken } from "../../src/delegation.js";
import { FIXED_HOME, SYSTEM } from "./pipeline.mjs";

export const STUB_TREE = [
  { name: "Organization", parents: ["agent"], description: "A company the shop deals with: a customer or a vendor.", evidence: [{ kind: "columns", ref: "mssql:dbo_Customer.Name" }, { kind: "columns", ref: "mssql:dbo_Vendor.Name" }] },
  { name: "Customer", parents: ["Organization"], table: "dbo_Customer", nodes: true, description: "A company that orders parts." },
  { name: "Vendor", parents: ["Organization"], table: "dbo_Vendor", nodes: true, description: "A company the shop buys from." },
  { name: "Employee", parents: ["agent"], table: "dbo_Employee", nodes: true, description: "A person who works at the shop." },
  { name: "Job", parents: ["commitment"], table: "dbo_Job", description: "A production job: a quantity of a part promised to a customer by a date." },
  { name: "Job Operation", parents: ["Job"], table: "dbo_Job_Operation", description: "One step of a job at a work center." },
  { name: "Sales Order", parents: ["commitment"], table: "dbo_Sales_Order", description: "A customer's order." },
  { name: "Purchase Order", parents: ["commitment"], table: "dbo_Purchase_Order", description: "An order the shop placed with a vendor." },
  { name: "Maintenance Issue", parents: ["event"], table: "dbo_Maintenance", description: "Maintenance work or a fault on a machine or work center." },
  { name: "Time Punch", parents: ["event"], table: "dbo_Time_Punch", description: "An employee clocking in or out." },
  { name: "Equipment", parents: ["resource"], table: "dbo_Equipment", nodes: true, description: "A piece of equipment: a forklift, a gage set." },
  { name: "Material", parents: ["resource"], table: "dbo_Material", nodes: true, description: "A raw material or a finished part number." },
  { name: "Work Center", parents: ["resource"], table: "dbo_Work_Center", nodes: true, description: "A machine or station jobs run through." },
];
// the roots' meanings, from the rulings (R1, R11.14), for a prompt: graph-rag stores no description on them
export const ROOT_DESCRIPTIONS = {
  agent: "A person, an organization or an AI agent.",
  commitment: "An obligation one agent has to another to do or deliver something by some time: an order, a promise, a task, a need someone must meet.",
  event: "Something that happened at a time.",
  resource: "Anything of value the organization controls: a machine, a vehicle, a building, material, software.",
  decision: "A decision someone made.",
  action: "Something someone did.",
};

const esc = (s) => String(s ?? "").replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/[\r\n]+/g, " ");
const q = (s) => `'${esc(s)}'`;
const ridOf = (v) => String(v?.["@rid"] ?? v ?? "");
const parse = (text) => {
  try {
    return JSON.parse(text);
  } catch {
    return { raw: String(text).slice(0, 500) };
  }
};

/**
 * `url`: the graph-rag; `tokenMap`: its token map ({ tokens: [{ token, user, positions, delegationKey }] }).
 * Returns the graph interface pipeline.mjs takes, plus setup() and sql().
 */
export function realGraph({ url, tokenMap, log = () => {}, fetch: f = globalThis.fetch }) {
  const base = String(url).replace(/\/$/, "");
  const adminEntry = tokenMap.tokens.find((t) => t.user === "admin");
  const tokenOf = (user) => tokenMap.tokens.find((t) => t.user === user)?.token;
  const sign = (claims) => signAgentToken(adminEntry.delegationKey, { u: "admin", a: randomUUID(), p: adminEntry.positions, iat: Math.floor(Date.now() / 1000), ...claims });
  const admin = mcpSession(`${base}/mcp`, adminEntry.token, { fetch: f });
  const people = new Map();
  const as = (user) => people.get(user) ?? people.set(user, mcpSession(`${base}/mcp`, tokenOf(user), { fetch: f })).get(user);
  let master = null;
  const orchestrator = () => (master ??= mcpSession(`${base}/mcp`, sign({ r: "master" }), { fetch: f }));
  const errors = [];
  const call = async (session, name, args) => {
    const r = await session.call(name, args);
    const v = parse(r.text);
    if (r.error || v?.error) {
      const error = String(v?.error ?? r.text).slice(0, 400);
      errors.push({ tool: name, error });
      log({ step: "graph-error", tool: name, args, error });
      throw new Error(`${name}: ${error}`);
    }
    return v;
  };
  const sql = async (query) => (await call(admin, "query_graph", { query, language: "sql" })).rows ?? [];
  const exec = (command) => call(admin, "execute_graph", { command, language: "sql" });
  const api = async (path, init = {}) => {
    const r = await f(`${base}${path}`, { method: init.method ?? "GET", headers: { authorization: `Bearer ${adminEntry.token}`, "content-type": "application/json" }, ...(init.body !== undefined ? { body: JSON.stringify(init.body) } : {}) });
    return { status: r.status, body: parse(await r.text()) };
  };

  let classCache = null;
  const classes = async () => {
    if (classCache) return classCache;
    const rows = await sql("SELECT @rid AS rid, _class_key, _class_name, _description, _rows_are_nodes, _record_table, _status, _mirror, out('SUBCLASS_OF')._class_key AS parents FROM Entity WHERE _kind = 'class'");
    classCache = rows
      .filter((c) => (c._status ?? "active") !== "retired" && !c._mirror)
      .map((c) => ({ rid: ridOf(c.rid), key: c._class_key, name: c._class_name ?? c._class_key, parents: c.parents ?? [], description: c._description ?? ROOT_DESCRIPTIONS[c._class_key] ?? null, rows_are_nodes: Boolean(c._rows_are_nodes), record_table: c._record_table ?? null }));
    return classCache;
  };
  const classOfTable = async (table) => (await classes()).find((c) => String(c.record_table ?? "").toLowerCase() === `${SYSTEM}:${table}`.toLowerCase()) ?? null;

  const things = async () =>
    (await sql("SELECT @rid AS rid, name, label, _keys, out('INSTANCE_OF')._class_key AS classes FROM Entity WHERE _kind = 'thing'")).map((t) => ({ rid: ridOf(t.rid), name: t.label ?? t.name, keys: Array.isArray(t._keys) ? t._keys : [], classes: t.classes ?? [] }));
  const fixHome = (rid) => exec(`UPDATE ${rid} SET _home = ${q(FIXED_HOME)}, _homes = [${q(FIXED_HOME)}], _origin = ${q(FIXED_HOME)}`).catch(() => null);
  const byKey = new Map();
  const pending = new Map();
  /** one at a time per key or name: two pieces filed side by side never make two nodes */
  const once = (k, fn) => {
    const run = (pending.get(k) ?? Promise.resolve()).then(fn, fn);
    pending.set(k, run.catch(() => null));
    return run;
  };

  return {
    errors,
    sql,
    exec,
    api,
    classes,
    things,
    /** graph-rag up, its worker pool off (no agent runs in this experiment), and the stub class tree in place */
    async setup() {
      const end = Date.now() + 300_000;
      while (Date.now() < end) {
        try {
          if ((await api("/api/worker")).status === 200) break;
        } catch {}
        await new Promise((r) => setTimeout(r, 3000));
      }
      const off = await api("/api/worker", { method: "PUT", body: { enabled: false } });
      if (off.status !== 200) throw new Error(`the worker pool wasn't turned off: ${off.status} ${JSON.stringify(off.body).slice(0, 200)}`);
      const disc = await api("/api/classes/discovery", { method: "POST", body: { connections: [{ name: SYSTEM, digest: null }], focus: "" } });
      if (disc.status !== 200) throw new Error(`the discovery run didn't start: ${disc.status} ${JSON.stringify(disc.body).slice(0, 300)}`);
      const run = mcpSession(`${base}/mcp`, sign({ r: "master", d: disc.body.run }), { fetch: f });
      for (const c of STUB_TREE) {
        await call(run, "create_class", { name: c.name, parents: c.parents, description: c.description, evidence: c.evidence ?? [{ kind: "table", ref: `${SYSTEM}:${c.table}` }], ...(c.table ? { record_table: `${SYSTEM}:${c.table}`, rows_are_nodes: Boolean(c.nodes) } : {}) });
      }
      await call(run, "record_examined", { system: SYSTEM, tables: STUB_TREE.filter((c) => c.table).map((c) => c.table) }).catch(() => null);
      classCache = null;
      return { run: disc.body.run, classes: (await classes()).length };
    },
    /** the record on record, as its writer; waits until its sections are in the graph */
    async record(rec) {
      const r = await call(as(rec.person), "record_document", { document: rec.document });
      const title = rec.document.title;
      const end = Date.now() + 180_000;
      while (Date.now() < end) {
        const docs = await sql(`SELECT @rid AS rid, _doc_id, _doc_title, name, _recorded_by FROM Entity WHERE _kind = 'document' AND (_doc_title = ${q(title)} OR name = ${q(title)})`);
        const doc = docs.find((d) => !d._recorded_by || d._recorded_by === rec.person) ?? null;
        if (doc?._doc_id) {
          const secs = await sql(`SELECT @rid AS rid, _section FROM Entity WHERE _kind = 'section' AND _doc_id = ${q(doc._doc_id)} ORDER BY _section`);
          if (secs.length >= rec.document.sections.length) return { docId: doc._doc_id, docRid: ridOf(doc.rid), sections: secs.map((s) => ridOf(s.rid)), reply: r };
        }
        await new Promise((res) => setTimeout(res, 1500));
      }
      throw new Error(`the record "${title}" didn't appear in the graph`);
    },
    /** the node of a source row: made once per key, under its table's class */
    thingForRow(table, keyValue, name) {
      const key = `${SYSTEM}:${table}:${keyValue}`;
      if (byKey.has(key)) return Promise.resolve(byKey.get(key));
      return once(key, async () => {
        if (byKey.has(key)) return byKey.get(key);
        const cls = await classOfTable(table);
        if (!cls) return null;
        const r = await call(orchestrator(), "relate_instance", { class: cls.key, key, name, reason: "a record's piece is about this row, which the source can't say" });
        if (r.created) await fixHome(r.instance);
        byKey.set(key, r.instance);
        return r.instance;
      });
    },
    /** a new individual no source holds, under an existing class: one node per name under that class */
    newThing(name, classKey) {
      return once(`name:${classKey}:${name.toLowerCase()}`, async () => {
        const r = await call(orchestrator(), "relate_instance", { class: classKey, name });
        if (r.created) await fixHome(r.instance);
        return r.instance;
      });
    },
    link(section, rid) {
      return once(`link:${section}:${rid}`, async () => {
        const out = await sql(`SELECT @in AS dst FROM (SELECT expand(outE('ABOUT')) FROM ${section})`).catch(() => []);
        if (out.some((e) => ridOf(e.dst) === rid)) return false;
        await exec(`CREATE EDGE ABOUT FROM ${section} TO ${rid} SET role = 'about', home = ${q(FIXED_HOME)}`);
        return true;
      });
    },
    async pieceNode({ record, section, text, content, classKey, things: about = [], note, index }) {
      const mint = randomUUID();
      const cls = (await classes()).find((c) => c.key === classKey);
      await exec(`CREATE VERTEX Entity SET name = ${q(content.slice(0, 200))}, _kind = 'piece', _piece_text = ${q(text)}, _content = ${q(content)}, _doc_id = ${q(record)}, _section_rid = ${q(section)}, _piece_class = ${q(classKey)}, _home = ${q(FIXED_HOME)}, _homes = [${q(FIXED_HOME)}], _origin = ${q(FIXED_HOME)}, _mint = ${q(mint)}, _written_by = 'pipeline', _note = ${q(note ?? "")}, _piece_index = ${Number(index) || 0}`);
      const rid = ridOf((await sql(`SELECT @rid AS rid FROM Entity WHERE _mint = ${q(mint)}`))[0]?.rid);
      if (!rid) throw new Error("the piece's node wasn't found after it was written");
      if (cls) await exec(`CREATE EDGE INSTANCE_OF FROM ${rid} TO ${cls.rid} SET added_by = 'pipeline', home = ${q(FIXED_HOME)}`);
      for (const t of about) await exec(`CREATE EDGE ABOUT FROM ${rid} TO ${t} SET role = 'about', home = ${q(FIXED_HOME)}`);
      return rid;
    },
    /** a class both calls agreed is new, under the parent they agreed on; an existing class of that name is reused */
    createClass({ name, parent, note, record }) {
      return once(`class:${name.toLowerCase()}`, async () => {
        const have = (await classes()).find((c) => c.name.toLowerCase() === name.toLowerCase() || c.key === name.toLowerCase().replace(/[^a-z0-9]+/g, "_"));
        if (have) return { key: have.key, created: false };
        const r = await call(orchestrator(), "create_class", { name, parents: [parent], description: `Made by the write pipeline for: ${String(note).slice(0, 200)}`, evidence: [{ kind: "notes", ref: String(record).slice(0, 200), note: String(note).slice(0, 500) }] });
        classCache = null;
        return { key: r.class?.key ?? r.class?.name ?? null, created: true };
      });
    },
  };
}
