#!/usr/bin/env node
// Discovery-6: discovery-5's merged-tree scorer (score5.mjs), the same measures, over the five one-agent trees
// (out/one-1..5) beside discovery-5's merge-D1-1 and baseline (b). Adds: a mixed "machine" (own tables Work_Center and
// Equipment), and classes with no grounding in the sources or the outline: no source and no outline line matched by code
// (listed for the hand reading in the report). Per run: turns, reads, output tokens, wall time, finish reason.
//   node score6.mjs   -> runs/ONE6.md and .json
// (score5.mjs's header follows)
// Discovery-5: scoring the merged trees (out/merge-D1-1..5, out/merge-C-1..3) and the two baselines (out/baseline-a/b),
// with the input sets' means beside them (../discovery-4/out/D1-n, C-n). No model.   node score5.mjs  -> runs/MERGE5.md, .json
// Per tree:
//   no-table kinds as classes, by name: temporary worker (temp, agency); storage place (rack, locat, storage, place,
//     bin, shelf); department (depart); customer's own PO (customer with po or purchase); supply or coolant (supply,
//     supplies, coolant); each with whether it has a source;
//   kinds with a class of their own, of the full outline's twelve (key3.mjs; the coordinator's yardstick);
//   the mixed "order": a class whose own tables include both Sales_Order and Purchase_Order; other mixed classes
//     (own tables of different full-outline kinds);
//   record-named classes: name has ticket, punch, or customer with po / purchase order;
//   table mirrors: a class the bare outline does not name (any name other than decision, action, person, people,
//     company, machine, equipment, material, part, work, order, problem, work done, job, production job and the four
//     roots) with exactly one table of its own;
//   finer clutter: machining or turning center, forklift, coolant supplier, raw stock or raw material, finished part,
//     certified job;
//   classes (non-given, plus given ones carrying a line or tables);
//   merged trees only: classes listing no input pass, classes citing no clue id that exists among the checked clues,
//     cited ids that do not exist, and classes with neither (which the prompt forbids);
//   consistency: a table mapped to two classes with a common parent (siblings), with or without a filter; a class on a
//     transaction table (Job, Sales_Order, Purchase_Order, Maintenance, Job_Operation, Time_Punch) whose final populate
//     mark is true or whose stated mark is true;
//   agreement across the repeats of a set: classes by name (letters only, a trailing s off) in every repeat;
//   load per merge: requests, output and reasoning tokens, the largest single request against the route's 131,072
//     ceiling, seconds, reads.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { GIVEN, KINDS, TABLE_KIND, keyTree } from "./key3.mjs";

const HERE = new URL("./", import.meta.url);
const has = (f) => existsSync(new URL(f, HERE));
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const tbl = (t) => String(t ?? "").replace(/^dbo_/, "").toLowerCase();
const nm = (s) => String(s ?? "").toLowerCase().replace(/[^a-z]+/g, "").replace(/s$/, "");
const TX = ["job", "sales_order", "purchase_order", "maintenance", "job_operation", "time_punch"];
const NAMED = new Set(["decision", "action", "person", "people", "company", "machine", "equipment", "material", "part", "work", "order", "problem", "workdone", "job", "productionjob", "agent", "commitment", "event", "resource"].map(nm));
const LOW = { "temporary worker": /temp|agency/i, "storage place": /rack|locat|storage|place\b|bin\b|shelf/i, department: /depart/i, "customer's own PO": /customer.*(\bpo\b|purchase)/i, "supply / coolant": /\bsuppl(y|ies)\b|coolant/i };
const RECORD = /ticket|punch|customer.*(\bpo\b|purchase order)/i;
const CLUTTER = /machining|turning|forklift|coolant supplier|raw stock|raw material|finished part|certified/i;
const ROUTE_CEILING = 131072;
// the checked clues of the five surveys, namespaced
const CLUES = new Map();
for (let n = 1; n <= 5; n++) for (const c of read(`../discovery-4/out/S-${n}/survey.json`).clues) CLUES.set(`S${n}.${c.id}`, c.check.status);

function score(label, tr, merged) {
  const K = keyTree(tr, "bare");
  const cls = tr.classes.filter((c) => !GIVEN.includes(c.name) || c.line || (c.sources ?? []).length);
  const own = (c) => [...new Set((c.sources ?? []).map((s) => tbl(s.table)))];
  const low = Object.fromEntries(Object.entries(LOW).map(([k, re]) => { const c = cls.find((x) => re.test(x.name)); return [k, c ? `class${own(c).length ? " (with a source)" : " (no source)"}: ${c.name}` : (tr.proposals ?? []).some((p) => re.test(String(p.name))) ? "proposal" : "absent"]; }));
  const mixed = cls.filter((c) => new Set(own(c).map((t) => TABLE_KIND[t])).size > 1).map((c) => `${c.name} (${own(c).join(" + ")})`);
  const mixedOrder = cls.filter((c) => own(c).includes("sales_order") && own(c).includes("purchase_order")).map((c) => c.name);
  const mirrors = cls.filter((c) => !NAMED.has(nm(c.name)) && own(c).length === 1).map((c) => `${c.name} [${own(c)[0]}]`);
  const machine = cls.filter((c) => own(c).includes("work_center") && own(c).includes("equipment")).map((c) => c.name);
  const ungrounded = cls.filter((c) => !GIVEN.includes(c.name) && !(c.sources ?? []).length && !c.line).map((c) => c.name);
  const out = {
    mixed_machine: machine, ungrounded,
    tree: label, usable: tr.usable, classes: cls.length, low, own_kinds: KINDS.filter((k) => K.hasKind(k)), mixed, mixed_order: mixedOrder,
    record_named: cls.filter((c) => RECORD.test(c.name)).map((c) => c.name), mirrors, clutter: cls.filter((c) => CLUTTER.test(c.name)).map((c) => c.name),
    siblings_sharing_a_table: [], tx_populate: cls.filter((c) => own(c).some((t) => TX.includes(t)) && (c.populate || c.populate_stated === true)).map((c) => `${c.name}${c.populate ? "" : " (stated only)"}`),
    names: cls.map((c) => c.name),
  };
  for (let i = 0; i < cls.length; i++) for (let j = i + 1; j < cls.length; j++) { const a = cls[i]; const b = cls[j]; if (!a.parents.some((p) => b.parents.includes(p))) continue; for (const t of own(a).filter((x) => own(b).includes(x))) { const f = (c) => (c.sources ?? []).some((s) => tbl(s.table) === t && s.list_all?.arguments?.filter); out.siblings_sharing_a_table.push(`${a.name} and ${b.name} on ${t}${f(a) && f(b) ? " (both filtered)" : ""}`); } }
  if (merged) {
    const valid = (c) => (c.clues ?? []).filter((id) => CLUES.has(id));
    out.no_pass = cls.filter((c) => !Array.isArray(c.passes) || !c.passes.length).map((c) => c.name);
    out.no_valid_clue = cls.filter((c) => !GIVEN.includes(c.name) && !valid(c).length).map((c) => c.name);
    out.bad_ids = cls.flatMap((c) => (c.clues ?? []).filter((id) => !CLUES.has(id)).map((id) => `${c.name}: ${id}`));
    out.neither = cls.filter((c) => (!Array.isArray(c.passes) || !c.passes.length) && !valid(c).length).map((c) => c.name);
    out.unverified_only = cls.filter((c) => valid(c).length && valid(c).every((id) => CLUES.get(id) !== "verified")).map((c) => c.name);
  }
  return out;
}
const rows = [];
for (let n = 1; n <= 5; n++) if (has(`out/one-${n}/tree.json`)) { const D = read(`out/one-${n}/discovery.json`); rows.push({ ...score(`one-${n}`, read(`out/one-${n}/tree.json`), false), set: "one", retried: has(`out/one-${n}/attempt-1/tree.json`), load: { ...D.load, seconds: Math.round(D.ms / 1000), turns: D.turns, reads: D.read_calls.length, stopped: D.stopped, finish: D.finish ?? D.load.finishes.at(-1) } }); }
const inputs = [];
if (has("../discovery-5/out/merge-D1-1/tree.json")) inputs.push({ ...score("merge-D1-1", read("../discovery-5/out/merge-D1-1/tree.json"), true), set: "discovery-5" });
if (has("../discovery-5/out/baseline-b.json")) inputs.push({ ...score("baseline (b)", read("../discovery-5/out/baseline-b.json"), false), set: "discovery-5" });
const agreement = {};
{ const rs = rows.filter((r) => r.usable); const cnt = {}; for (const r of rs) for (const n of new Set(r.names.map(nm))) cnt[n] = (cnt[n] ?? 0) + 1; agreement.one = { repeats: rs.length, in_4_or_5: Object.entries(cnt).filter(([, v]) => v >= 4).map(([n, v]) => `${rs.find((r) => r.names.some((x) => nm(x) === n)).names.find((x) => nm(x) === n)} (${v})`), in_some: Object.keys(cnt).length }; }
const res = { rows, inputs, agreement };
const M = ["# Discovery-6: one plain agent, five runs, beside discovery-5", ""];
const line = (r) => `| ${r.tree} | ${r.usable} | ${r.classes} | ${Object.values(r.low).map((v) => v.replace(/: .*/, "")).join(" | ")} | ${r.own_kinds.length} | ${r.mixed_order.join(", ") || "-"} | ${r.mixed.filter((x) => !r.mixed_order.some((o) => x.startsWith(o))).join("; ") || "-"} | ${r.record_named.join(", ") || "-"} | ${r.mirrors.length} | ${r.clutter.join(", ") || "-"} |`;
M.push(`| tree | usable | classes | ${Object.keys(LOW).join(" | ")} | kinds of 12 | mixed order | other mixed | record-named | table mirrors | clutter |`, `|---|---|--:|${Object.keys(LOW).map(() => "---").join("|")}|--:|---|---|---|--:|---|`, ...rows.map(line), ...inputs.map(line));
M.push("", "## No-table kinds, by class name", "", ...rows.map((r) => `- ${r.tree}: ${Object.entries(r.low).map(([k, v]) => `${k}: ${v}`).join("; ")}`));
M.push("", "## Table mirrors", "", ...rows.map((r) => `- ${r.tree}: ${r.mirrors.join(", ") || "none"}`));
M.push("", "## Merged trees: passes and clues", "", ...rows.filter((r) => r.no_pass).map((r) => `- ${r.tree}: no pass listed: ${r.no_pass.join(", ") || "none"}; no clue id that exists: ${r.no_valid_clue.join(", ") || "none"}; ids that do not exist: ${r.bad_ids.join(", ") || "none"}; neither a pass nor a clue: ${r.neither.join(", ") || "none"}; only unverified clues: ${r.unverified_only.join(", ") || "none"}`));
M.push("", "## Consistency", "", ...rows.map((r) => `- ${r.tree}: siblings sharing a table: ${r.siblings_sharing_a_table.join("; ") || "none"}; transaction table marked to populate: ${r.tx_populate.join(", ") || "none"}`));
M.push("", "## Agreement across the five (by name)", "", ...Object.entries(agreement).map(([s, a]) => `- ${s}: ${a.repeats} usable runs; ${a.in_4_or_5.length} classes in 4 or 5 of them (${a.in_4_or_5.join(", ")}); ${a.in_some} distinct names in all`), "", "## Mixed machine and ungrounded", "", ...[...rows, ...inputs].map((r) => `- ${r.tree}: mixed machine ${r.mixed_machine.join(", ") || "none"}; no source and no outline line: ${r.ungrounded.join(", ") || "none"}`));
M.push("", "## Load per run", "", "| run | retried | turns | reads | output tokens | reasoning | largest request (of 131,072) | seconds | finish |", "|---|---|--:|--:|--:|--:|---|--:|---|", ...rows.map((r) => `| ${r.tree} | ${r.retried ? "yes" : "no"} | ${r.load.turns} | ${r.load.reads} | ${r.load.output} | ${r.load.reasoning} | ${r.load.largest_output} (${((100 * r.load.largest_output) / ROUTE_CEILING).toFixed(0)}%) | ${r.load.seconds} | ${r.load.finish}${r.load.stopped ? ` (${r.load.stopped})` : ""} |`));
writeFileSync(new URL("runs/ONE6.json", HERE), `${JSON.stringify(res, null, 1)}\n`);
writeFileSync(new URL("runs/ONE6.md", HERE), `${M.join("\n")}\n`);
console.log(M.join("\n").slice(0, 3000));
