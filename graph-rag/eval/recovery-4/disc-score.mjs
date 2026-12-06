#!/usr/bin/env node
// Discovery test 3: discovery-2's scoring of discovery and exploration, for each outline (out/<outline>/, against that
// outline's lines and keys, prompts.mjs LINES_OF; a bare line's key is the union of the tables of the kinds it covers),
// adding: retries (an empty answer run once more), the classes not populated for having a subclass, and the list reads
// against the same tables read with no filter (the difference, and the rows the list read left out).
// Writes out/DISC3-phases.md and .json.
// Discovery test 2: the scoring of phases 1 and 2, frozen before any measured run. No model.   node disc-score.mjs
// Reads out/discovery-N.json, out/tree-N.json, out/explored-N.json, out/explore-log-N.json for N = 1, 2, 3, and the
// hand readings out/hand-b-disc.json and out/note-reads.json when they exist. Writes out/DISC-phases.md and .json.
//
// THE KEYS
// - Against the outline (prompts.mjs LINES): each outline line has a class (matched by the class's outline_line); classes
//   that come from no outline line (should be none); populate marks: the answer's stated mark against the line's (the
//   tree takes the line's); the source mapping per line, the union of its classes' tables, against the key:
//   our people = Employee; companies = Customer and Vendor; stations = Work_Center; shop equipment = Equipment;
//   material and parts = Material; jobs = Job; customer orders = Sales_Order; purchases = Purchase_Order;
//   maintenance work = Maintenance; work done = Job_Operation and Time_Punch; problems and decisions = none.
//   Agreement across the three passes, per line. Table-shaped by tree-pass-2's test b, read by hand
//   (out/hand-b-disc.json): does the members-are line describe a record of the software rather than a thing in the
//   organisation? The proposals, listed.
// - Exploration, per explored class: the rows its list reads returned against the instances made, before and after the
//   completeness check (from the explore log); against the 85 standard rows of its tables: invented (a key that is no
//   row), doubled (two instances for one row), wrong key (the instance's names, by names.mjs, name another row). Notes:
//   by hand (out/note-reads.json), two notes per explored class per pass, the first two by instance id: does the note
//   say only what the row says (no judgement, nothing from outside the row)?
// - Load: discovery calls, tokens, seconds and turns per pass; exploration per subagent.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { TABLES, keyColumn } from "../../../test-sql/data.mjs";
import { standsFor, rowId } from "./names.mjs";
import { LINES_OF } from "./prompts.mjs";

const HERE = new URL("./", import.meta.url);
const has = (f) => existsSync(new URL(f, HERE));
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const HANDB0 = has("out/hand-b-disc.json") ? read("out/hand-b-disc.json").cases : [];
const NOTEREADS0 = has("out/note-reads.json") ? read("out/note-reads.json").cases : [];
const all = {};
const L = ["# Discovery test 3: discovery and exploration, per outline", ""];
for (const O of ["full", "half", "bare"]) {
const LINES = LINES_OF[O];
const out = { passes: {} };
all[O] = out;
L.push(`# Outline ${O}`, "");
const isRow = (rid) => Object.entries(TABLES).some(([t, v]) => v.rows.some((r) => rowId(t, r[keyColumn(t)]) === rid));
const HANDB = HANDB0.filter((h) => (h.outline ?? O) === O);
const NOTEREADS = NOTEREADS0.filter((h) => (h.outline ?? O) === O);
for (const N of [1, 2, 3]) {
  const has = (f) => existsSync(new URL(f.replace(/^out\//, `out/${O}/`), HERE));
  const read = (f) => JSON.parse(readFileSync(new URL(f.replace(/^out\//, `out/${O}/`), HERE), "utf8"));
  if (!has(`out/tree-${N}.json`)) continue;
  const D = read(`out/discovery-${N}.json`);
  const T = read(`out/tree-${N}.json`);
  const cls = T.classes.filter((c) => !c.given || c.line);
  const perLine = Object.fromEntries(LINES.map((l) => { const cs = cls.filter((c) => c.line === l.id); const tables = [...new Set(cs.flatMap((c) => c.sources.map((s) => s.table)))].sort(); const key = [...l.key].sort(); return [l.id, { label: l.label, classes: cs.map((c) => c.name), tables, key, mapping: tables.join() === key.join() ? "right" : `${tables.filter((t) => !key.includes(t)).length ? `extra ${tables.filter((t) => !key.includes(t)).join(", ")}` : ""}${tables.filter((t) => !key.includes(t)).length && key.filter((t) => !tables.includes(t)).length ? "; " : ""}${key.filter((t) => !tables.includes(t)).length ? `missing ${key.filter((t) => !tables.includes(t)).join(", ")}` : ""}` || "right" }]; }));
  const noLine = cls.filter((c) => !c.line).map((c) => `${c.name} (under ${c.parents.join(", ")}): ${c.description}`);
  const expl = [];
  if (has(`out/explored-${N}.json`)) {
    const X = read(`out/explored-${N}.json`);
    const log = read(`out/explore-log-${N}.json`);
    for (const lg of log) {
      const insts = X.instances.filter((i) => i.classes[0] === lg.class && i.made_by === "exploration");
      const keyOfInst = (i) => { const r = i.relationships.find((x) => x.state === "resolved"); return r ? rowId(r.table, r.key) : null; };
      const keys = insts.map(keyOfInst);
      const invented = insts.filter((i) => !isRow(keyOfInst(i)));
      const doubled = keys.filter((k, x) => k && keys.indexOf(k) !== x);
      const wrongKey = insts.filter((i) => { const k = keyOfInst(i); const named = i.names.map((n) => standsFor(n, [])).find((s) => s.kind === "row"); return named && k && named.row !== k; });
      const notes = X.sections.filter((s) => s.writer === "exploration" && insts.some((i) => s.about.some((a) => a.instance === i.id)));
      const rels = X.relations.filter((r) => insts.some((i) => i.id === r.a || i.id === r.b));
      expl.push({ class: lg.class, list_reads: lg.completeness?.list_reads ?? [], listed: lg.completeness?.listed ?? null, made_before: lg.completeness?.made_before ?? insts.length, missing_before: lg.completeness?.missing_before ?? [], second_go: lg.completeness?.second_go ?? false, made_after: lg.completeness?.made_after ?? insts.length, missing_after: lg.completeness?.missing_after ?? [], instances: insts.length, invented: invented.map((i) => `${i.names[0]} (${keyOfInst(i)})`), doubled, wrong_key: wrongKey.map((i) => `${i.names.join(" / ")} tied to ${keyOfInst(i)}`), notes: notes.length, relationships: rels.length, turns: lg.turns, stopped: lg.stopped, calls: lg.calls.length, tokens_in: lg.usage.input, tokens_out: lg.usage.output, seconds: Math.round(lg.ms / 1000) });
    }
  }
  const P = { retried: Boolean(D.retried), retry_first: D.retried ? D.first : null, skipped_parents: has(`out/explore-skipped-${N}.json`) ? read(`out/explore-skipped-${N}.json`) : null, usable: T.usable, problems: T.problems, mismatches: T.mismatches, lines_without_class: T.lines_without_class, load: { turns: D.turns, stopped: D.stopped, reads: D.read_calls.length, describe_calls: D.read_calls.filter((c) => /describe/.test(c.tool)).length, tokens_in: D.usage.input, tokens_out: D.usage.output, seconds: Math.round(D.ms / 1000) }, classes: cls.map((c) => ({ name: c.name, line: c.line, parents: c.parents, members_are: c.description, tables: c.sources.map((s) => s.table), populate: c.populate, stated: c.populate_stated })), per_line: perLine, no_line: noLine, proposals: T.proposals, table_shaped_b: HANDB.filter((h) => h.pass === N && h.table_shaped), exploration: expl, note_reads: NOTEREADS.filter((n) => n.pass === N) };
  out.passes[N] = P;
  L.push(`## ${O}, pass ${N}`, "", `Retried: ${P.retried ? `yes (the first answer: ${P.retry_first.problems.join("; ")}; ${P.retry_first.turns} turns, ${P.retry_first.usage.input} tokens in)` : "no"}. Usable: ${P.usable}. Outline lines with no class: ${P.lines_without_class.join(", ") || "none"}. Populate marks stated against the outline, mismatches: ${P.mismatches.join("; ") || "none"}. Problems: ${P.problems.join("; ") || "none"}. Discovery load: ${P.load.turns} turns, ${P.load.reads} reads (${P.load.describe_calls} listing tables or columns), ${P.load.tokens_in} tokens in, ${P.load.tokens_out} out, ${P.load.seconds} s${P.load.stopped ? `; STOPPED ${P.load.stopped}` : ""}.`, "", "Classes:", ...P.classes.map((c) => `- ${c.name} [${c.line ?? "NO OUTLINE LINE"}] under ${c.parents.join(", ") || "(root)"}; ${c.tables.join(", ") || "no source"}; populate ${c.populate ? "YES" : "no"}${c.stated !== c.populate && c.stated !== null ? ` (stated ${c.stated})` : ""}: ${c.members_are}`), "", "Mapping against the key, per outline line:", ...Object.values(perLine).map((x) => `- ${x.label}: ${x.classes.join(", ") || "NO CLASS"}; ${x.tables.join(", ") || "no source"} (key ${x.key.join(", ") || "none"}): ${x.mapping}`), "", `Classes from no outline line: ${noLine.join("; ") || "none"}`, `Table-shaped, test b (by hand): ${P.table_shaped_b.map((x) => `${x.name}: ${x.reason}`).join("; ") || "none"}`, "", "Proposals:", ...(P.proposals.length ? P.proposals.map((p) => `- ${p.name}: ${p.why}${p.found ? ` | found: ${p.found}` : ""}`) : ["- none"]), "");
  if (P.skipped_parents) L.push(`Not populated for having a subclass: ${P.skipped_parents.map((x) => `${x.class} (${x.tables.join(", ")}; subclasses ${x.subclasses.join(", ")})`).join("; ") || "none"}`, "");
  if (expl.length) {
    L.push("List reads against the table read with no filter:", ...expl.flatMap((e) => e.list_reads.map((x) => `- ${e.class}: ${x.table} list read ${x.rows}, no filter ${x.unfiltered_rows ?? "?"}${x.difference ? `: DIFFERENCE ${x.difference} (${(x.not_in_the_list_read ?? []).join(", ")})` : ""}`)), "");
    L.push("Exploration:", "", "| class | list reads | rows listed | made before the check | missing before | second go | made after | missing after | invented | doubled | wrong key | notes | relationships | turns | calls | tokens in / out | s |", "|---|---|--:|--:|--:|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|---|--:|");
    for (const e of expl) L.push(`| ${e.class} | ${e.list_reads.map((x) => `${x.table} ${x.rows} (${x.how})`).join("; ")} | ${e.listed} | ${e.made_before} | ${e.missing_before.length} | ${e.second_go ? "yes" : "no"} | ${e.made_after} | ${e.missing_after.length} | ${e.invented.length} | ${e.doubled.length} | ${e.wrong_key.length} | ${e.notes} | ${e.relationships} | ${e.turns}${e.stopped ? " STOPPED" : ""} | ${e.calls} | ${e.tokens_in} / ${e.tokens_out} | ${e.seconds} |`);
    L.push("", ...expl.flatMap((e) => [...e.missing_before.map((m) => `- ${e.class} missing before the check: ${m}`), ...e.missing_after.map((m) => `- ${e.class} STILL missing after: ${m}`), ...e.invented.map((m) => `- ${e.class} invented ${m}`), ...e.wrong_key.map((m) => `- ${e.class} wrong key ${m}`)]), "");
  }
}
L.push(`## ${O}: agreement across the passes, per outline line`, "", `| line | key | ${Object.keys(out.passes).map((n) => `pass ${n}`).join(" | ")} |`, `|---|---|${Object.keys(out.passes).map(() => "---").join("|")}|`);
for (const l of LINES) L.push(`| ${l.label} | ${l.key.join(", ") || "none"}; populate ${l.populate ? "yes" : "no"} | ${Object.values(out.passes).map((p) => `${p.per_line[l.id].classes.join(", ") || "NO CLASS"}: ${p.per_line[l.id].mapping}`).join(" | ")} |`);
}
writeFileSync(new URL("out/DISC3-phases.json", HERE), `${JSON.stringify(all, null, 1)}\n`);
writeFileSync(new URL("out/DISC3-phases.md", HERE), `${L.join("\n")}\n`);
console.log(L.join("\n").slice(0, 4000));
