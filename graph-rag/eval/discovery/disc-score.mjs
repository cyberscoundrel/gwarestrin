#!/usr/bin/env node
// Discovery test: the scoring of phases 1 and 2, frozen before any measured run. No model.   node disc-score.mjs
// Reads out/discovery-N.json, out/tree-N.json, out/explored-N.json, out/explore-log-N.json for N = 1, 2, 3, and the
// two hand readings out/hand-b-disc.json and out/note-reads.json when they exist. Writes out/DISC-phases.md and .json.
//
// THE KEYS
// - Hand coverage: the six ruled classes are given. A table-backed hand class H (Customer, Vendor, Employee, Job, Job
//   Operation, Sales Order, Purchase Order, Maintenance Issue, Time Punch, Equipment, Material, Work Center) is covered
//   by an added class whose name is H by part E's name rule (signals-r3/tree-rules.json rule 1), or else by an added
//   class whose sources include H's table. Organization is covered by an added class whose name is Organization by the
//   name rule, or whose sources include both dbo_Customer and dbo_Vendor.
// - Discovered classes with no hand counterpart: added classes that cover no hand class.
// - Tables given no class: the answer's tables_without_class, and the tables no class's sources include.
// - Table-shaped (tree-pass-2's tests): a, by code, the class's name or members-are line contains a table name, a listed
//   column, or record, row, table, ERP or dbo; b, read by hand (out/hand-b-disc.json): whether the members-are line
//   describes a record of the software (an entry, a line, a transaction record, a row) rather than a thing in the
//   organisation. Here a table-backed class can be right; test b is the question.
// - Populate marks, per table, from the classes whose sources include it: must be no for dbo_Job, dbo_Job_Operation,
//   dbo_Sales_Order, dbo_Purchase_Order, dbo_Time_Punch, dbo_Maintenance; should be yes for dbo_Work_Center,
//   dbo_Equipment, dbo_Employee; dbo_Customer, dbo_Vendor, dbo_Material reported, not scored. Agreement across passes.
// - Exploration, per explored class: the rows of its indicated tables (the 85 standard rows) against the instances made
//   (by table and key, case folded): missing rows; invented (a key that is no row); doubled (two instances for one row);
//   wrong key (the instance's names, by names.mjs, name a different row than its key). Notes written. The note check,
//   by code: every number and every capitalised word that does not open a sentence must appear (compact form) among
//   the row's field values, the instance's names or the table's name; the others are listed. By hand
//   (out/note-reads.json): two notes per explored class per pass, the first two by instance id: does the note say only
//   what the row says (no judgement, nothing from outside the row)? Relationships made. Subagents that failed or ran out
//   of turns.
// - Load: discovery calls, tokens, seconds and turns per pass; exploration per subagent.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { TABLES, keyColumn } from "../../../test-sql/data.mjs";
import { handByName } from "../tree-signals/common.mjs";
import { standsFor, rowId } from "./names.mjs";
import { compact, toks } from "./match.mjs";

const HERE = new URL("./", import.meta.url);
const has = (f) => existsSync(new URL(f, HERE));
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const TABLE_OF = { Customer: "dbo_Customer", Vendor: "dbo_Vendor", Employee: "dbo_Employee", Job: "dbo_Job", "Job Operation": "dbo_Job_Operation", "Sales Order": "dbo_Sales_Order", "Purchase Order": "dbo_Purchase_Order", "Maintenance Issue": "dbo_Maintenance", "Time Punch": "dbo_Time_Punch", Equipment: "dbo_Equipment", Material: "dbo_Material", "Work Center": "dbo_Work_Center" };
const HAND = read("model/classes.json").classes.map((c) => c.name);
const MUST_NO = ["dbo_Job", "dbo_Job_Operation", "dbo_Sales_Order", "dbo_Purchase_Order", "dbo_Time_Punch", "dbo_Maintenance"];
const SHOULD_YES = ["dbo_Work_Center", "dbo_Equipment", "dbo_Employee"];
const REPORTED = ["dbo_Customer", "dbo_Vendor", "dbo_Material"];
const WORDS = read("../tree-pass-2/frozen2.json").table_shaped.test_a_words;
const wordsIn = (t) => { const x = ` ${String(t ?? "").toLowerCase().replace(/[_\-/]+/g, " ").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ")} `; return WORDS.filter((w) => x.includes(` ${w} `)); };
const HANDB = has("out/hand-b-disc.json") ? read("out/hand-b-disc.json").cases : [];
const NOTEREADS = has("out/note-reads.json") ? read("out/note-reads.json").cases : [];
const out = { passes: {} };
const L = ["# Discovery test: phases 1 and 2", ""];
for (const N of [1, 2, 3]) {
  if (!has(`out/tree-${N}.json`)) continue;
  const D = read(`out/discovery-${N}.json`);
  const T = read(`out/tree-${N}.json`);
  const added = T.classes.filter((c) => !c.given);
  const tablesOf = (c) => (c.sources ?? []).map((s) => s.table);
  // hand coverage
  const cover = {};
  for (const H of HAND) {
    if (["agent", "commitment", "event", "resource", "decision", "action"].includes(H)) { cover[H] = "given"; continue; }
    const byName = added.filter((c) => handByName(c.name) === H);
    const byTable = H === "Organization" ? added.filter((c) => tablesOf(c).includes("dbo_Customer") && tablesOf(c).includes("dbo_Vendor")) : added.filter((c) => tablesOf(c).includes(TABLE_OF[H]));
    cover[H] = byName.length ? `${byName.map((c) => c.name).join(", ")} (by name)` : byTable.length ? `${byTable.map((c) => c.name).join(", ")} (by its table)` : null;
  }
  const covering = new Set(Object.values(cover).filter((v) => v && v !== "given").flatMap((v) => v.replace(/ \(by .*\)$/, "").split(", ")));
  const noCounterpart = added.filter((c) => !covering.has(c.name)).map((c) => `${c.name} (under ${c.parents.join(", ")}; ${tablesOf(c).join(", ") || "no source"}): ${c.description}`);
  const indicated = new Set(added.flatMap(tablesOf));
  const noClass = Object.keys(TABLES).map((t) => `dbo_${t}`).filter((t) => !indicated.has(t));
  // table-shaped
  const tsa = added.map((c) => ({ name: c.name, words: [...new Set([...wordsIn(c.name), ...wordsIn(c.description)])] })).filter((x) => x.words.length);
  const tsb = HANDB.filter((h) => h.pass === N && h.table_shaped);
  // populate marks per table
  const marks = {};
  for (const t of Object.keys(TABLES).map((x) => `dbo_${x}`)) {
    const cs = added.filter((c) => tablesOf(c).includes(t));
    marks[t] = cs.length ? cs.map((c) => ({ class: c.name, populate: c.populate, why: c.populate_why })) : [];
  }
  const verdict = (t) => { const ps = marks[t].map((m) => m.populate); if (!ps.length) return "no class"; const yes = ps.some(Boolean); if (MUST_NO.includes(t)) return yes ? "WRONG (yes)" : "right (no)"; if (SHOULD_YES.includes(t)) return yes ? "right (yes)" : "WRONG (no)"; return yes ? "yes (reported)" : "no (reported)"; };
  // exploration
  const expl = [];
  if (has(`out/explored-${N}.json`)) {
    const X = read(`out/explored-${N}.json`);
    const log = read(`out/explore-log-${N}.json`);
    for (const c of added.filter((x) => x.populate && x.sources?.length)) {
      const lg = log.find((x) => x.class === c.name);
      const insts = X.instances.filter((i) => i.classes[0] === c.name && i.made_by === "exploration");
      const rowsHere = tablesOf(c).flatMap((t) => (TABLES[t.replace(/^dbo_/, "")]?.rows ?? []).map((r) => rowId(t, r[keyColumn(t.replace(/^dbo_/, ""))])));
      const keyOfInst = (i) => { const r = i.relationships.find((x) => x.state === "resolved"); return r ? rowId(r.table, r.key) : null; };
      const keys = insts.map(keyOfInst);
      const missing = rowsHere.filter((r) => !keys.includes(r));
      const invented = insts.filter((i) => !rowsHere.includes(keyOfInst(i)) && !Object.entries(TABLES).some(([t, v]) => v.rows.some((r) => rowId(t, r[keyColumn(t)]) === keyOfInst(i))));
      const outside = insts.filter((i) => !rowsHere.includes(keyOfInst(i)) && !invented.includes(i));
      const doubled = keys.filter((k, x) => k && keys.indexOf(k) !== x);
      const wrongKey = insts.filter((i) => { const k = keyOfInst(i); const named = i.names.map((n) => standsFor(n, [])).find((s) => s.kind === "row"); return named && k && named.row !== k; });
      const notes = X.sections.filter((s) => s.writer === "exploration" && insts.some((i) => s.about.some((a) => a.instance === i.id)));
      const flagged = [];
      for (const s of notes) {
        const i = insts.find((x) => s.about.some((a) => a.instance === x.id));
        const k = keyOfInst(i);
        const [t] = k ? k.split(":") : [""];
        const tab = Object.keys(TABLES).find((x) => x.toLowerCase() === t);
        const row = tab ? TABLES[tab].rows.find((r) => rowId(tab, r[keyColumn(tab)]) === k) : null;
        const pool = compact([...(row ? Object.values(row).map(String) : []), ...i.names, tab ?? ""].join(" "));
        const sentences = s.text.split(/(?<=[.!?])\s+/);
        const bad = [];
        for (const sen of sentences) {
          const words = sen.split(/\s+/).filter(Boolean);
          words.forEach((w, x) => { const c0 = compact(w); if (!c0) return; const isNum = /\d/.test(w); const isCap = x > 0 && /^[A-Z]/.test(w); if ((isNum || isCap) && !pool.includes(c0)) bad.push(w.replace(/[.,;:()"']/g, "")); });
        }
        if (bad.length) flagged.push(`${i.names[0]}: ${[...new Set(bad)].join(", ")} | ${s.text.slice(0, 200)}`);
      }
      const rels = X.relations.filter((r) => insts.some((i) => i.id === r.a) || insts.some((i) => i.id === r.b));
      expl.push({ class: c.name, tables: tablesOf(c), rows: rowsHere.length, instances: insts.length, missing, invented: invented.map((i) => `${i.names[0]} (${keyOfInst(i)})`), outside_its_tables: outside.map((i) => `${i.names[0]} (${keyOfInst(i)})`), doubled, wrong_key: wrongKey.map((i) => `${i.names.join(" / ")} tied to ${keyOfInst(i)}`), notes: notes.length, notes_flagged_by_code: flagged, relationships: rels.map((r) => `${r.how}`), turns: lg?.turns, stopped: lg?.stopped, calls: lg?.calls.length, tokens_in: lg?.usage.input, tokens_out: lg?.usage.output, seconds: lg ? Math.round(lg.ms / 1000) : null, failed: Boolean(lg?.stopped) || !lg });
    }
  }
  const P = { usable: T.usable, problems: T.problems, load: { turns: D.turns, stopped: D.stopped, reads: D.read_calls.length, describe_calls: D.read_calls.filter((c) => /describe/.test(c.tool)).length, tokens_in: D.usage.input, tokens_out: D.usage.output, seconds: Math.round(D.ms / 1000) }, classes: added.map((c) => ({ name: c.name, parents: c.parents, members_are: c.description, tables: tablesOf(c), populate: c.populate, why: c.populate_why })), cover, no_counterpart: noCounterpart, tables_without_class_answer: T.tables_without_class, tables_indicated_by_no_class: noClass, table_shaped_a: tsa, table_shaped_b: tsb, marks, verdicts: Object.fromEntries(Object.keys(marks).map((t) => [t, verdict(t)])), exploration: expl, note_reads: NOTEREADS.filter((n) => n.pass === N) };
  out.passes[N] = P;
  L.push(`## Pass ${N}`, "", `Usable: ${P.usable}. Problems: ${P.problems.join("; ") || "none"}. Discovery load: ${P.load.turns} turns, ${P.load.reads} reads (${P.load.describe_calls} listing tables or columns), ${P.load.tokens_in} tokens in, ${P.load.tokens_out} out, ${P.load.seconds} s${P.load.stopped ? `; STOPPED ${P.load.stopped}` : ""}.`, "", "Classes added:", ...P.classes.map((c) => `- ${c.name} (under ${c.parents.join(", ")}; ${c.tables.join(", ") || "no source"}; populate ${c.populate ? "YES" : "no"}): ${c.members_are} | why: ${c.why}`), "", "Hand coverage:", ...Object.entries(cover).map(([h, v]) => `- ${h}: ${v ?? "NOT COVERED"}`), "", `Added classes with no hand counterpart: ${noCounterpart.join("; ") || "none"}`, "", `Tables given no class (answer): ${P.tables_without_class_answer.map((x) => `${x.table}: ${x.why}`).join("; ") || "none"}`, `Tables no class's sources include: ${noClass.join(", ") || "none"}`, "", `Table-shaped, test a: ${tsa.map((x) => `${x.name} (${x.words.join(", ")})`).join("; ") || "none"}`, `Table-shaped, test b (by hand): ${tsb.map((x) => `${x.name}: ${x.reason}`).join("; ") || "none"}`, "", "Populate marks by table:", ...Object.entries(P.verdicts).map(([t, v]) => `- ${t}: ${v}${marks[t].length ? ` (${marks[t].map((m) => `${m.class} ${m.populate ? "yes" : "no"}`).join(", ")})` : ""}`), "");
  if (expl.length) {
    L.push("Exploration:", "", "| class | tables | rows | instances | missing | invented | outside its tables | doubled | wrong key | notes | notes flagged by code | relationships | turns | calls | tokens in / out | s |", "|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|---|--:|");
    for (const e of expl) L.push(`| ${e.class} | ${e.tables.join(", ")} | ${e.rows} | ${e.instances} | ${e.missing.length} | ${e.invented.length} | ${e.outside_its_tables.length} | ${e.doubled.length} | ${e.wrong_key.length} | ${e.notes} | ${e.notes_flagged_by_code.length} | ${e.relationships.length} | ${e.turns}${e.stopped ? " STOPPED" : ""} | ${e.calls} | ${e.tokens_in} / ${e.tokens_out} | ${e.seconds} |`);
    L.push("", ...expl.flatMap((e) => [...e.missing.map((m) => `- ${e.class} missing ${m}`), ...e.invented.map((m) => `- ${e.class} invented ${m}`), ...e.outside_its_tables.map((m) => `- ${e.class} outside its tables ${m}`), ...e.wrong_key.map((m) => `- ${e.class} wrong key ${m}`), ...e.notes_flagged_by_code.map((m) => `- ${e.class} note flagged: ${m}`)]), "");
  }
}
// agreement across passes, per table
const ts = Object.keys(TABLES).map((x) => `dbo_${x}`);
L.push("## Populate marks across the passes", "", "| table | key | " + Object.keys(out.passes).map((n) => `pass ${n}`).join(" | ") + " |", "|---|---|" + Object.keys(out.passes).map(() => "---").join("|") + "|");
for (const t of ts) L.push(`| ${t} | ${MUST_NO.includes(t) ? "must be no" : SHOULD_YES.includes(t) ? "should be yes" : REPORTED.includes(t) ? "reported" : "-"} | ${Object.values(out.passes).map((p) => p.verdicts[t]).join(" | ")} |`);
writeFileSync(new URL("out/DISC-phases.json", HERE), `${JSON.stringify(out, null, 1)}\n`);
writeFileSync(new URL("out/DISC-phases.md", HERE), `${L.join("\n")}\n`);
console.log(L.join("\n").slice(0, 6000));
