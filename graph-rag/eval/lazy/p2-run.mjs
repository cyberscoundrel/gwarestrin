#!/usr/bin/env node
// Probe 2, one run: the one-call write decision of the lazy design, over the pipeline probe's test records.
//
//   node p2-run.mjs --run 1 [--set all68|first22]
//
// For each record, in order: code gathers the candidates (the note classes of the pipeline probe's class tree, the
// entity nodes already in this run's in-memory graph that share a word with the note, and the 12 frozen source
// nodes); ONE GLM 5.3 Flash call picks from those fixed lists; code writes the node into the in-memory graph. There
// is no second opinion, no question to the writer and no source lookup: this script never opens a database
// connection, and an entity node is made on first mention and identified only by what the note says.
// An answer that isn't JSON or steps outside the lists is asked again once (pipeline/llm.mjs ask), and counted.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { ask, chatClient, newStats } from "../pipeline/llm.mjs";
import { HERE, args, env, jsonl, parseNodes } from "./lib.mjs";

const a = args();
const RUN = String(a.run ?? "1");
const SET = String(a.set ?? "all68");
const E = env();
const OUT = new URL(`runs/p2-${SET}-${RUN}/`, HERE);
mkdirSync(OUT, { recursive: true });
const log = jsonl(new URL("calls.jsonl", OUT).pathname);

// the 22 records of pipeline runs P-1 and P-2 (REPORT-pipeline.md): the 6 marker records and 16 notes
export const FIRST22 = ["marker-1", "marker-2", "marker-3", "marker-4", "marker-5", "marker-6", "ux-note 13", "ux-m01", "ux-t06", "ux-v02", "ux-w11", "ux-w14", "ux-z01", "ux-aa03", "ux-ab02", "ux-ab05", "ux-ag03", "ux-aj02", "ux-ak03", "ux-al04", "ux-as08", "ux-au04"];
const all = JSON.parse(readFileSync(new URL("p2-records.json", HERE), "utf8")).records;
const records = SET === "first22" ? all.filter((r) => FIRST22.includes(r.note)) : all;

// ---- the fixed lists ----
// The classes a note may take: the pipeline probe's rule (a note takes a class that holds no things), with the
// meanings from its graph.mjs ROOT_DESCRIPTIONS.
const CLASSES = [
  ["commitment", "An obligation one agent has to another to do or deliver something by some time: an order, a promise, a task, a need someone must meet."],
  ["event", "Something that happened at a time."],
  ["decision", "A decision someone made."],
  ["action", "Something someone did."],
];
// The kinds a new entity may take: the classes of the pipeline probe's stub class tree (graph.mjs STUB_TREE), and two
// of its roots for a thing that fits none of them.
const KINDS = [
  ["Customer", "A company that orders parts."],
  ["Vendor", "A company the shop buys from."],
  ["Organization", "A company the shop deals with, when the note doesn't say whether it is a customer or a vendor."],
  ["Employee", "A person who works at the shop."],
  ["Job", "A production job: a quantity of a part promised to a customer by a date."],
  ["Job Operation", "One step of a job at a work center."],
  ["Sales Order", "A customer's order."],
  ["Purchase Order", "An order the shop placed with a vendor."],
  ["Maintenance Issue", "Maintenance work or a fault on a machine or work center."],
  ["Time Punch", "An employee clocking in or out."],
  ["Equipment", "A piece of equipment: a forklift, a gage set."],
  ["Material", "A raw material or a finished part number."],
  ["Work Center", "A machine or station jobs run through."],
  ["agent", "Any other person or organization."],
  ["resource", "Any other thing of value the organization controls."],
];
const SOURCES = parseNodes("source-nodes.txt");

// ---- candidates, in code ----
const STOP = new Set("the a an and or of for to in on at by with from is are was were be been it its this that these those our their his her they them we us you he she not no new old next last first job po order note says said about until then than when what which who will would can could should has have had do does did up down out off so if as but also still just only one two three".split(" "));
const fold = (s) => String(s ?? "").toLowerCase().replace(/gauge/g, "gage").replace(/'s\b/g, "");
const tokens = (s) => fold(s).split(/[^a-z0-9]+/).filter(Boolean).map((w) => (w.length > 4 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w));
export const compact = (s) => fold(s).replace(/[^a-z0-9]+/g, "");
const strong = (w) => (w.length >= 3 || /\d/.test(w)) && !STOP.has(w);
/** entity nodes already in the graph that the note may mean: a shared word, or the name run together inside the note */
function candidates(rec, entities, max = 30) {
  const text = [rec.document.title, ...rec.document.sections.map((s) => s.text)].join("\n");
  const noteTokens = new Set(tokens(text).filter(strong));
  const noteCompact = compact(text);
  const scored = [];
  for (const e of entities) {
    const shared = [...new Set(tokens(e.name).filter(strong))].filter((w) => noteTokens.has(w)).length;
    const inside = compact(e.name).length >= 4 && noteCompact.includes(compact(e.name));
    if (shared || inside) scored.push({ e, score: shared + (inside ? 2 : 0) });
  }
  return scored.sort((x, y) => y.score - x.score || x.e.n - y.e.n).slice(0, max).map((x) => x.e);
}

// ---- the one question ----
const SYSTEM = `You file one short work note from a machine shop into the organization's knowledge graph. You answer four things about the note, each from the fixed lists you are given, in one JSON object.

How the graph works. The graph keeps the organization's own notes: reasons, plans, requests, opinions, questions, events, decisions, commitments. It does not copy the ERP database. The database's tables are listed as SOURCES; whoever sent the note updates those tables themselves. You never see the database's rows, and you must not guess at them.

1. keep: true when the note says something worth keeping that no source table has a column for: a reason, a plan, a request, a question, an opinion, something that happened, a decision, who said what. false when everything the note says is a value a source table holds (a status, a quantity, a date, a rate, a new row to add), so that it belongs in the source and nowhere else, or when the note says nothing at all.
2. class: when keep is true, the one class from CLASSES that fits the note best. null when keep is false.
3. links: every particular thing the note names: a person, a company, a machine or station, a piece of equipment, a material or part, a job, an order. For each one, either an entity that is already in the graph (from EXISTING ENTITIES, when it is the same real thing, even if it is written a little differently there), or a new one: the name exactly as the note writes it, and its kind from KINDS. Don't link a date, a quantity, a price, a place in the building, or a general thing with no name of its own ("the meeting", "payroll", "several customers"). Give the links whether keep is true or false.
4. sources: the tables from SOURCES where a row would have to be added or changed for the database to say what this note says, or where a row already says exactly this. An empty list when the note changes nothing a table holds. Naming a job or a company is not a reason to list its table; a value for one of the table's columns is.

Answer with one JSON object and nothing else:
{"keep": true or false, "class": "<a class>" or null, "links": [{"entity": "<id from EXISTING ENTITIES>"}, {"new": "<name as the note writes it>", "kind": "<a kind>"}], "sources": ["<a table from SOURCES>"]}`;

function prompt(rec, cands) {
  const d = rec.document;
  const user = [
    `Written by: ${d.recorded_by} (position: ${d.position}).`,
    `The record's own day: ${String(d.recorded_at).slice(0, 10)}.`,
    `Title: ${JSON.stringify(d.title)}`,
    "The note:",
    ...d.sections.map((s, i) => `${d.sections.length > 1 ? `[section ${i + 1}] ` : ""}"""${s.text}"""`),
    "",
    "CLASSES (for the note itself)",
    ...CLASSES.map(([n, m]) => `- ${n}: ${m}`),
    "",
    "KINDS (for a new entity)",
    ...KINDS.map(([n, m]) => `- ${n}: ${m}`),
    "",
    "EXISTING ENTITIES (already in the graph, found by a word they share with this note)",
    ...(cands.length ? cands.map((e) => `- ${e.id}: ${JSON.stringify(e.name)} (${e.kind})`) : ["(none)"]),
    "",
    "SOURCES (tables of the ERP database)",
    ...SOURCES.map((s) => `- ${s.name}: ${s.holds}`),
  ].join("\n");
  const ids = new Set(cands.map((e) => e.id));
  const classNames = new Set(CLASSES.map(([n]) => n));
  const kindNames = new Set(KINDS.map(([n]) => n));
  const sourceNames = new Set(SOURCES.map((s) => s.name));
  const check = (v) => {
    const p = [];
    if (typeof v.keep !== "boolean") p.push('"keep" must be true or false');
    if (v.keep === true && !classNames.has(v.class)) p.push(`"class" must be one of ${[...classNames].join(", ")}`);
    if (!Array.isArray(v.links)) p.push('"links" must be a list');
    else
      for (const l of v.links) {
        if (l && typeof l.entity === "string") {
          if (!ids.has(l.entity)) p.push(`"${l.entity}" is not in EXISTING ENTITIES`);
        } else if (l && typeof l.new === "string" && l.new.trim() && l.new.length <= 80) {
          if (!kindNames.has(l.kind)) p.push(`the kind of "${l.new}" must be one of KINDS`);
        } else p.push('each link is {"entity": "<id>"} or {"new": "<name>", "kind": "<kind>"}');
      }
    if (!Array.isArray(v.sources)) p.push('"sources" must be a list');
    else for (const s of v.sources) if (!sourceNames.has(s)) p.push(`"${s}" is not in SOURCES`);
    return p;
  };
  return { system: SYSTEM, user, check, meta: { step: "decide" } };
}

// ---- the run ----
const client = chatClient({ baseUrl: E.litellm, apiKey: E.key, model: E.model, maxTokens: 16384 });
const stats = newStats();
const graph = { entities: [], notes: [] };
const decisions = [];
const t0 = Date.now();
console.log(`probe 2, run ${RUN}, ${SET}: ${records.length} records, one call each`);
for (const rec of records) {
  const cands = candidates(rec, graph.entities);
  const callsBefore = stats.calls;
  const r = await ask({ client, prompt: prompt(rec, cands), stats, log: (e) => log({ note: rec.note, ...e }), where: {} });
  const d = { note: rec.note, candidates: cands.map((e) => e.id), calls: stats.calls - callsBefore, answered: r.ok, answer: r.ok ? r.value : null, node: false, links: [], made: [], merged_by_code: [], sources: [] };
  if (r.ok) {
    const v = r.value;
    d.sources = [...new Set(v.sources)];
    // the links as answered; entity nodes are made, and links written, only when the note itself becomes a node
    const linked = [];
    for (const l of v.links) {
      if (typeof l.entity === "string") {
        linked.push({ id: l.entity, how: "existing" });
        continue;
      }
      const name = l.new.trim();
      const twin = graph.entities.find((e) => compact(e.name) === compact(name));
      if (twin) {
        linked.push({ id: twin.id, how: "merged", name });
        continue;
      }
      if (v.keep) {
        const e = { n: graph.entities.length + 1, id: `e${graph.entities.length + 1}`, name, kind: l.kind, first: rec.note, notes: [] };
        graph.entities.push(e);
        d.made.push(e.id);
        linked.push({ id: e.id, how: "new", name });
      } else linked.push({ id: null, how: "not made (no node)", name, kind: l.kind });
    }
    d.links_answered = linked;
    d.merged_by_code = linked.filter((l) => l.how === "merged").map((l) => ({ id: l.id, name: l.name }));
    if (v.keep) {
      d.node = true;
      d.class = v.class;
      d.links = [...new Set(linked.map((l) => l.id).filter(Boolean))];
      for (const id of d.links) graph.entities.find((e) => e.id === id).notes.push(rec.note);
      graph.notes.push({ note: rec.note, class: v.class, links: d.links, sources: d.sources });
    }
  }
  decisions.push(d);
  const names = (d.links_answered ?? []).map((l) => (l.id ? `${graph.entities.find((e) => e.id === l.id).name}${l.how === "new" ? "*" : ""}` : `(${l.name})`));
  console.log(`  ${rec.note}: ${r.ok ? `${d.node ? `node (${d.class})` : "no node"}; links ${names.join(", ") || "none"}; sources ${d.sources.join(", ") || "none"}` : "NO USABLE ANSWER"}${d.calls > 1 ? ` [${d.calls} calls]` : ""}`);
}
const wall = Date.now() - t0;
writeFileSync(new URL("decisions.json", OUT), JSON.stringify(decisions, null, 1));
writeFileSync(new URL("graph.json", OUT), JSON.stringify(graph, null, 1));
writeFileSync(new URL("usage.json", OUT), JSON.stringify({ run: RUN, set: SET, model: E.model, records: records.length, wall_ms: wall, stats }, null, 1));
console.log(`done: ${stats.calls} calls for ${records.length} records in ${Math.round(wall / 1000)} s; ${graph.notes.length} nodes, ${graph.entities.length} entities`);
