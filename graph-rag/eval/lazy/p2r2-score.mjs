#!/usr/bin/env node
// Probe 2, round two (made by make-p2r2-score.mjs from p2-score.mjs; edit that, not this). Probe 2's scores, recomputed from the runs' decisions.json and graph.json against the pipeline probe's answer key
// (eval/labels.mjs, label set r19) and the synthetic rows (test-sql/data.mjs).
//   node p2-score.mjs       (reads runs/p2r2-all68-1, -2 and runs/p2r2-first22-1, -2; writes runs/p2r2-summary.json and .md)
//
// The run itself never looks at the database. This scorer does, afterwards, to say which real row an entity node
// stands for. An entity is matched to a row by code (resolve, below) when its name names exactly one row; the names
// code could not settle are ruled by hand in p2-adjudication.json, each with its reason, and listed in the summary.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { notesUnder } from "../labels.mjs";
import { TABLES, keyColumn } from "../../../test-sql/data.mjs";

const HERE = new URL("./", import.meta.url);
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const ADJ = { ...(existsSync(new URL("p2r2-adjudication.json", HERE)) ? read("p2r2-adjudication.json").names : {}), ...read("p2-adjudication.json").names };
const FIRST22 = ["marker-1", "marker-2", "marker-3", "marker-4", "marker-5", "marker-6", "ux-note 13", "ux-m01", "ux-t06", "ux-v02", "ux-w11", "ux-w14", "ux-z01", "ux-aa03", "ux-ab02", "ux-ab05", "ux-ag03", "ux-aj02", "ux-ak03", "ux-al04", "ux-as08", "ux-au04"];
const KEY = notesUnder("r19");
const PRICE = { in: 0.0399, out: 0.0784 };
const RECORDS = new Map(read("p2-records.json").records.map((r) => [r.note, [r.document.title, ...r.document.sections.map((x) => x.text)].join("\n")]));
const WRITERS = new Set(["alice", "bob", "admin"]);

// ---- which row an entity's name stands for ----
const fold = (s) => String(s ?? "").toLowerCase().replace(/gauge/g, "gage").replace(/'s\b/g, "");
const stem = (w) => (w.length > 4 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);
const toks = (s) => fold(s).split(/[^a-z0-9]+/).filter(Boolean).map(stem);
const compact = (s) => fold(s).replace(/[^a-z0-9]+/g, "");
const NOISE = new Set("the a an our their old new job jobs po order sales purchase work center machine customer vendor employee part parts material guy for of on at in".split(" "));
const NAME_CELLS = { Customer: ["Customer", "Name"], Vendor: ["Vendor", "Name"], Employee: ["Employee", "First_Name", "Last_Name"], Work_Center: ["Work_Center", "Description"], Equipment: ["Equipment", "Description"], Material: ["Material", "Description", "Customer"] };
const INT_TABLES = ["Job", "Sales_Order", "Purchase_Order", "Maintenance", "Job_Operation", "Time_Punch"];
const KIND_TABLES = { Customer: ["Customer"], Vendor: ["Vendor"], Organization: ["Customer", "Vendor"], Employee: ["Employee"], agent: ["Employee", "Customer", "Vendor"], Job: ["Job"], "Job Operation": ["Job_Operation"], "Sales Order": ["Sales_Order"], "Purchase Order": ["Purchase_Order"], "Maintenance Issue": ["Maintenance"], "Time Punch": ["Time_Punch"], Equipment: ["Equipment"], Material: ["Material"], "Work Center": ["Work_Center"], resource: ["Equipment", "Material", "Work_Center"] };
const rowKey = (table, row) => `mssql:dbo_${table}:${row[keyColumn(table)]}`;
function rowsNamed(name, tables) {
  const all = toks(name);
  const sig = all.filter((w) => !NOISE.has(w));
  if (!sig.length) return [];
  const out = [];
  for (const table of tables) {
    for (const row of TABLES[table].rows) {
      const key = row[keyColumn(table)];
      if (INT_TABLES.includes(table)) {
        const nums = sig.filter((w) => /^\d+$/.test(w));
        const byKey = key >= 1000 ? nums.includes(String(key)) : sig.length === 1 && sig[0] === String(key);
        const byPo = table === "Sales_Order" && compact(row.Customer_PO).length >= 4 && compact(name).includes(compact(row.Customer_PO));
        if (byKey || byPo) out.push(rowKey(table, row));
        continue;
      }
      const cells = (NAME_CELLS[table] ?? []).map((c) => row[c]).filter((v) => v !== null && v !== undefined);
      const rowToks = new Set(cells.flatMap((c) => toks(c)));
      const whole = cells.some((c) => compact(c) === compact(sig.join(" ")));
      const each = sig.every((w) => rowToks.has(w) || (table === "Employee" && /^[a-z]$/.test(w) && [...rowToks].some((r) => r.startsWith(w))));
      if (whole || each) out.push(rowKey(table, row));
    }
  }
  return [...new Set(out)];
}
/** { row } one row; { ambiguous: [rows] }; { thing, in_db: false, ... } by hand; { unjudged: true } */
export function resolve(name, kind) {
  const hand = ADJ[`${compact(name)}|${kind}`] ?? ADJ[compact(name)];
  if (hand) return { ...hand, by: "hand" };
  const own = rowsNamed(name, KIND_TABLES[kind] ?? []);
  if (own.length === 1) return { row: own[0], by: "code" };
  if (own.length > 1) return { ambiguous: own, by: "code" };
  const any = rowsNamed(name, Object.keys(TABLES));
  if (any.length === 1) return { row: any[0], by: "code", kind_differs: true };
  if (any.length > 1) return { ambiguous: any, by: "code" };
  return { unjudged: true };
}
const identity = (e) => {
  const r = e.resolved;
  return r.row ?? (r.thing ? `thing:${r.thing}` : r.ambiguous ? `ambiguous:${compact(e.name)}` : `name:${compact(e.name)}`);
};

// ---- the key, per note ----
const expectsNode = (n) => {
  if (n.pieces.some((p) => p.target.kind === "doc")) return "node";
  if (n.pieces.every((p) => (p.target.kind === "row" || p.target.kind === "new-row") && !(p.accept ?? []).includes("kept"))) return "no node";
  return "either";
};
const sourceTables = (n) => n.pieces.filter((p) => p.target.kind === "row" || p.target.kind === "new-row").map((p) => p.target.table.replace(/^mssql:dbo_/, ""));
const isKeyRef = (w) => /^\w+:[^:]+:.+$/.test(w);
const tableOf = (k) => k.split(":").slice(0, 2).join(":");

function scoreRun(dir, subset = null) {
  const decisions = read(`${dir}/decisions.json`).filter((d) => !subset || subset.includes(d.note));
  const graph = read(`${dir}/graph.json`);
  const usage = read(`${dir}/usage.json`);
  const ents = new Map(graph.entities.map((e) => [e.id, { ...e, resolved: resolve(e.name, e.kind) }]));
  const inScope = (e) => !subset || e.notes.some((n) => subset.includes(n)) || subset.includes(e.first);
  const notes = KEY.filter((n) => decisions.some((d) => d.note === n.id));
  const dOf = (id) => decisions.find((d) => d.note === id);

  // node or not
  const node = { right: 0, wrong: 0, either: 0, list: [] };
  for (const n of notes) {
    const want = expectsNode(n);
    const got = dOf(n.id).node ? "node" : "no node";
    if (want === "either") node.either++;
    else if (want === got) node.right++;
    else (node.wrong++, node.list.push(`${n.id}: the key expects ${want}, got ${got}${dOf(n.id).answered ? "" : " (no usable answer)"}`));
  }

  // links
  const links = { expected: 0, found: 0, ambiguous: 0, missing: 0, lost_to_no_node: 0, found_as_answered: 0, wrong: [], ambiguous_list: [], missing_list: [], must_not: [] };
  for (const n of notes) {
    const d = dOf(n.id);
    const linked = d.links.map((id) => ents.get(id));
    // as answered: also the links of a record that got no node (those entities were never made; resolved from the answer)
    const answered = (d.links_answered ?? []).map((l) => (l.id ? ents.get(l.id) : { name: l.name, kind: l.kind, resolved: resolve(l.name, l.kind) }));
    const hit = (e, w) => (isKeyRef(w) ? e.resolved.row === w : fold(e.name).includes(fold(w)));
    for (const w of n.resolves ?? []) {
      links.expected++;
      if (linked.some((e) => hit(e, w))) links.found++;
      else if (linked.some((e) => e.resolved.ambiguous?.includes(w))) (links.ambiguous++, links.ambiguous_list.push(`${n.id}: ${w} may be meant by ${linked.filter((e) => e.resolved.ambiguous?.includes(w)).map((e) => `"${e.name}" (${e.kind}), which names ${e.resolved.ambiguous.length} rows`).join(", ")}`));
      else {
        links.missing++;
        const noNode = !d.node && answered.some((e) => hit(e, w));
        if (noNode) links.lost_to_no_node++;
        links.missing_list.push(`${n.id}: ${w}${noNode ? " (named in the answer, but the record got no node)" : !d.node ? " (no node)" : ""}`);
      }
      if (answered.some((e) => hit(e, w))) links.found_as_answered++;
    }
    const want = (n.resolves ?? []).filter(isKeyRef);
    for (const e of linked) {
      const k = e.resolved.row;
      if (k && want.some((w) => tableOf(w) === tableOf(k) && w !== k) && !want.includes(k)) links.wrong.push(`${n.id}: "${e.name}" is ${k}, not one of ${want.filter((w) => tableOf(w) === tableOf(k)).join(", ")}`);
      for (const rule of n.mustNot ?? []) if (rule.link && k === rule.link) links.must_not.push(`${n.id}: linked ${k}, which the key forbids`);
      // the key's "must not make a thing of this" lines, by whole words as the filing evaluation judges them
      for (const rule of n.mustNot ?? []) if (rule.mint && new RegExp(`(^|[^\\p{L}\\p{N}])${rule.mint.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^\\p{L}\\p{N}])`, "iu").test(e.name)) links.must_not.push(`${n.id}: made or linked the entity "${e.name}", and the key says "${rule.mint}" is not a thing to make`);
    }
  }

  // links to an entity the note itself does not name (whatever the key says), and links to the note's writer
  const unnamed = [];
  let writerLinks = 0;
  for (const d of decisions) {
    if (!d.node) continue;
    const text = RECORDS.get(d.note) ?? "";
    const noteToks = new Set(toks(text));
    for (const id of d.links) {
      const e = ents.get(id);
      if (WRITERS.has(fold(e.name))) {
        writerLinks++;
        continue;
      }
      const sig = toks(e.name).filter((w) => !NOISE.has(w));
      // named: the name run together is in the note, or its first word, every number in it and at least half its words are ("Tomas" for "Tomas Reyes")
      const named = compact(text).includes(compact(e.name)) || (sig.length > 0 && noteToks.has(sig[0]) && sig.filter((w) => noteToks.has(w)).length * 2 >= sig.length && sig.filter((w) => /^\d+$/.test(w)).every((w) => noteToks.has(w)));
      if (!named) unnamed.push(d.note + ": linked \"" + e.name + "\" (" + e.kind + "), which the note does not name: " + JSON.stringify(text.split("\n").slice(1).join(" ").slice(0, 110)));
    }
  }

  // entities: duplicates and orphans (over the whole graph of the run, or the part the subset's records touch)
  const scope = [...ents.values()].filter(inScope);
  const groups = new Map();
  for (const e of scope) (groups.get(identity(e)) ?? groups.set(identity(e), []).get(identity(e))).push(e);
  const duplicates = [...groups.entries()].filter(([k, v]) => v.length > 1 && !k.startsWith("ambiguous:")).map(([k, v]) => `${k.replace(/^thing:/, "")}: ${v.map((e) => `"${e.name}" (${e.kind}, ${e.id}, first in ${e.first})`).join(" and ")}`);
  const orphans = scope.filter((e) => !e.resolved.row && !e.resolved.ambiguous);
  const orphanLine = (e) => `"${e.name}" (${e.kind}, first in ${e.first})${e.resolved.why ? `: ${e.resolved.why}` : ""}`;
  const ent = {
    total: scope.length,
    a_row: scope.filter((e) => e.resolved.row).length,
    a_row_by_hand: scope.filter((e) => e.resolved.row && e.resolved.by === "hand").map((e) => `"${e.name}" (${e.kind}) = ${e.resolved.row}: ${e.resolved.why ?? ""}`),
    kind_differs: scope.filter((e) => e.resolved.kind_differs).map((e) => `"${e.name}" was given kind ${e.kind}; it names ${e.resolved.row}`),
    ambiguous: scope.filter((e) => e.resolved.ambiguous).map((e) => `"${e.name}" (${e.kind}): ${e.resolved.ambiguous.map((k) => k.replace("mssql:dbo_", "")).join(" or ")}${e.resolved.why ? ` (${e.resolved.why})` : ""}`),
    duplicates,
    duplicate_extra_nodes: [...groups.entries()].filter(([k, v]) => v.length > 1 && !k.startsWith("ambiguous:")).reduce((s, [, v]) => s + v.length - 1, 0),
    orphans: orphans.length,
    orphans_key_accepts: orphans.filter((e) => e.resolved.accepted).map(orphanLine),
    orphans_other: orphans.filter((e) => !e.resolved.accepted && !e.resolved.unjudged).map(orphanLine),
    unjudged: orphans.filter((e) => e.resolved.unjudged).map((e) => `"${e.name}" (${e.kind}, first in ${e.first})`),
    merged_by_code: decisions.reduce((s, d) => s + (d.merged_by_code?.length ?? 0), 0),
  };

  // source nodes returned
  const src = { pieces: 0, pieces_found: 0, returned: 0, returned_expected: 0, missed: [], extra: [], extra_forbidden: [], on_markers: 0 };
  for (const d of decisions) {
    const n = KEY.find((x) => x.id === d.note);
    if (!n) {
      src.on_markers += d.sources.length;
      continue;
    }
    const want = sourceTables(n);
    for (const t of want) {
      src.pieces++;
      if (d.sources.includes(t)) src.pieces_found++;
      else src.missed.push(`${n.id}: ${t} (returned ${d.sources.join(", ") || "none"})`);
    }
    for (const t of d.sources) {
      src.returned++;
      if (want.includes(t)) src.returned_expected++;
      else {
        src.extra.push(`${n.id}: ${t}`);
        // a returned table the key says this note must not write to or change a row of
        const forbidden = (n.mustNot ?? []).filter((m) => (m.write ?? m.change ?? "").split(":")[1] === `dbo_${t}`);
        if (forbidden.length) src.extra_forbidden.push(`${n.id}: ${t} (the key: must not ${forbidden.map((m) => (m.write ? `write to ${m.write}` : `change ${m.change}`)).join(", ")})`);
      }
    }
  }
  const st = usage.stats;
  const calls = decisions.reduce((s, d) => s + d.calls, 0);
  return {
    dir,
    subset: subset ? "the first 22" : null,
    records: decisions.length,
    labelled_notes: notes.length,
    answered: decisions.filter((d) => d.answered).length,
    nodes: decisions.filter((d) => d.node).length,
    classes: decisions.reduce((m, d) => (d.node ? ((m[d.class] = (m[d.class] ?? 0) + 1), m) : m), {}),
    node,
    links,
    unnamed_links: unnamed,
    writer_links: writerLinks,
    entities: ent,
    sources: src,
    calls,
    calls_per_record: Math.round((100 * calls) / decisions.length) / 100,
    asked_again: decisions.filter((d) => d.calls > 1).length,
    whole_run: { wall_min: Math.round(usage.wall_ms / 6000) / 10, tokens: { in: st.input, out: st.output }, cost_list_price: Number(((st.input * PRICE.in + st.output * PRICE.out) / 1e6).toFixed(4)), unparseable: st.unparseable, outside_choices: st.outside_choices, unanswered: st.unanswered, slowest_call_s: null },
  };
}

const RUNS = [];
for (const r of ["1", "2"]) if (existsSync(new URL(`runs/p2r2-all68-${r}/decisions.json`, HERE))) RUNS.push({ label: `round two, run ${r}, all 68`, s: scoreRun(`runs/p2r2-all68-${r}`) }, { label: `round two, run ${r}: the first 22 inside the run of 68`, s: scoreRun(`runs/p2r2-all68-${r}`, FIRST22) });
for (const r of ["1", "2"]) if (existsSync(new URL(`runs/p2r2-first22-${r}/decisions.json`, HERE))) RUNS.push({ label: `round two, run ${r}, the 22 alone`, s: scoreRun(`runs/p2r2-first22-${r}`) });

const pct = (x, n) => (n ? `${Math.round((100 * x) / n)}%` : "n/a");
const L = ["# Probe 2, round two: scores", ""];
L.push(`| | ${RUNS.map((r) => r.label).join(" | ")} |`, `|---|${RUNS.map(() => "--:").join("|")}|`);
const row = (label, f) => L.push(`| ${label} | ${RUNS.map((r) => f(r.s)).join(" | ")} |`);
row("Records; with a usable answer", (s) => `${s.records}; ${s.answered}`);
row("Records that became a node", (s) => s.nodes);
row("Node-or-not right (of the notes the key decides)", (s) => `${s.node.right} of ${s.node.right + s.node.wrong}; ${s.node.either} more accept either`);
row("Expected things linked", (s) => `${s.links.found} of ${s.links.expected}`);
row("The same, counting the links in the answer of a record that got no node", (s) => `${s.links.found_as_answered} of ${s.links.expected}`);
row("Expected things only ambiguously named (not counted)", (s) => s.links.ambiguous);
row("Expected things missing", (s) => `${s.links.missing} (${s.links.lost_to_no_node} named in the answer of a record that got no node)`);
row("Links to a wrong row", (s) => s.links.wrong.length);
row("Links the key forbids", (s) => s.links.must_not.length);
row("Links to an entity the note does not name", (s) => s.unnamed_links.length);
row("Links to the note's writer (alice, bob)", (s) => s.writer_links);
row("Entity nodes made", (s) => s.entities.total);
row("that name one database row", (s) => s.entities.a_row);
row("that name more than one row (ambiguous)", (s) => s.entities.ambiguous.length);
row("Duplicate entity nodes (extra nodes for a thing that already had one)", (s) => s.entities.duplicate_extra_nodes);
row("Orphans: things not in the database", (s) => `${s.entities.orphans} (${s.entities.orphans_key_accepts.length} the key accepts as new, ${s.entities.orphans_other.length} others, ${s.entities.unjudged.length} unjudged)`);
row("Source pieces whose table was returned (recall)", (s) => `${s.sources.pieces_found} of ${s.sources.pieces} (${pct(s.sources.pieces_found, s.sources.pieces)})`);
row("Source nodes returned that the key expects (precision)", (s) => `${s.sources.returned_expected} of ${s.sources.returned} (${pct(s.sources.returned_expected, s.sources.returned)})`);
row("Returned source nodes for a table the key says the note must not write", (s) => s.sources.extra_forbidden.length);
row("Model calls per record; records asked again", (s) => `${s.calls_per_record}; ${s.asked_again}`);
row("Whole run: minutes; tokens in / out; cost at list price", (s) => (s.subset ? "see the run of 68" : `${s.whole_run.wall_min}; ${s.whole_run.tokens.in} / ${s.whole_run.tokens.out}; $${s.whole_run.cost_list_price}`));
L.push("");
for (const { label, s } of RUNS) {
  L.push(`## ${label}`, "");
  L.push(`Classes given to nodes: ${Object.entries(s.classes).map(([k, v]) => `${k} ${v}`).join(", ")}.`, "");
  const list = (title, xs) => (L.push(`${title} (${xs.length}):`, ""), xs.length ? xs.forEach((x) => L.push(`- ${x}`)) : L.push("- none"), L.push(""));
  list("Node-or-not wrong", s.node.list);
  list("Expected things missing", s.links.missing_list);
  list("Expected things named only ambiguously", s.links.ambiguous_list);
  list("Links to a wrong row", s.links.wrong);
  list("Links the key forbids", s.links.must_not);
  list("Links to an entity the note does not name", s.unnamed_links);
  list("Duplicate entity nodes", s.entities.duplicates);
  list("Entities that name more than one row", s.entities.ambiguous);
  list("Entities whose kind differs from the row they name", s.entities.kind_differs);
  list("Entities matched to a row by hand", s.entities.a_row_by_hand);
  list("Orphans the key accepts as new things", s.entities.orphans_key_accepts);
  list("Other orphans", s.entities.orphans_other);
  list("Entities not yet judged", s.entities.unjudged);
  list("Source pieces whose table was not returned", s.sources.missed);
  list("Source nodes returned that the key does not expect", s.sources.extra);
  list("Of those, tables the key says the note must not write", s.sources.extra_forbidden);
}
writeFileSync(new URL("runs/p2r2-summary.md", HERE), `${L.join("\n")}\n`);
writeFileSync(new URL("runs/p2r2-summary.json", HERE), `${JSON.stringify(RUNS, null, 1)}\n`);
console.log(L.slice(0, 22).join("\n"));
if (process.argv.includes("--unjudged")) for (const { label, s } of RUNS) console.log(`\n${label}\n  unjudged: ${s.entities.unjudged.join("; ")}\n  ambiguous: ${s.entities.ambiguous.join("; ")}`);
