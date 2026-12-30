#!/usr/bin/env node
// Discovery-4: scoring the ten bare trees (arms 0 and S, five each) beside discovery-3's three bare trees ("before", run
// on the old capped client, no record sentence). No model.   node score4.mjs   writes runs/DISC4.md and .json
// 1 mixed classes: a class whose own source tables the full outline puts in different kinds (key3.mjs TABLE_KIND; the
//   full-outline key is the coordinator's yardstick, not the user's).
// 2 kinds with a class of their own: key3.mjs keyTree hasKind, of the twelve.
// 3/4 classes beyond the outline's lines: a class that is not one of the six given, not mixed, and either has no kind
//   (no table, no name kind) or is narrower than a kind (an ancestor is the class for the same kind) without a name the
//   full outline itself uses for a narrower kind (customer, vendor, supplier, stock, raw, bought, part, finished, step,
//   operation, punch, time, clock). Low-count kinds among them by name: storage (rack, location, storage, bin, shelf),
//   temp workers (temp, agency, contract); the rest listed. Each with its clues and their check status, and the hand
//   reading (out/hand-d4.json: a kind of thing, or a kind of record).
// 5 populate marks: the answer's stated mark against the outline line's (tree.mismatches); every one of the twelve
//   tables mapped to some class or not; the old failure: a class on a transaction table (Job, Sales_Order,
//   Purchase_Order, Maintenance, Job_Operation, Time_Punch) stated to populate.
// 6 agreement: classes grouped across the five passes of an arm by the same name (letters only, a trailing s off) or the
//   same non-empty set of own tables; groups in three or more passes. Survey candidate kinds ("about"), grouped across
//   the five surveys by word overlap (Jaccard 0.5 or more on words of three letters or more, a trailing s off); groups in
//   three or more surveys.
// 7 clues per type and check status; contradicted ones are the invented ones (a table, column, value or key not there).
// Discovery-4b adds arm C (clue-backed classes, structured from the surveys S-1..S-5) and:
//   - beyond the outline: the code rule above, unless out/hand-d4.json has an entry for the class with "beyond" (true or
//     false), which then decides (read by hand from the class's name, tables and members-are line);
//   - every class's cited clue ids: whether each exists in its survey and its check status; classes resting only on
//     unverifiable clues, or citing an id that does not exist;
//   - the low-count kinds per tree, class / proposal / absent, by name: temporary worker (temp, agency), storage place
//     (rack, locat, storage, place, bin, shelf), department (depart), the customer's own PO (customer with po or
//     purchase), job step (step, operation);
//   - classes per tree (size).
// Discovery-4c adds arms D1 and D2 (structured from the same surveys), coolant among the low-count kinds, and table-mirror
// classes: beyond the outline with exactly one source table of their own (listed; whether that table is the class's only
// ground is read by hand in the report).
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { GIVEN, KINDS, TABLE_KIND, keyTree } from "./key3.mjs";

const HERE = new URL("./", import.meta.url);
const has = (f) => existsSync(new URL(f, HERE));
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const HAND = has("out/hand-d4.json") ? read("out/hand-d4.json").cases : [];
const TX = ["job", "sales_order", "purchase_order", "maintenance", "job_operation", "time_punch"];
const ALL12 = Object.keys(TABLE_KIND);
const NAMED = /customer|vendor|supplier|stock|raw|bought|part|finished|step|operation|punch|time|clock/i;
const tbl = (t) => String(t ?? "").replace(/^dbo_/, "").toLowerCase();
const nm = (s) => String(s ?? "").toLowerCase().replace(/[^a-z]+/g, "").replace(/s$/, "");
const words = (s) => new Set(String(s ?? "").toLowerCase().split(/[^a-z]+/).filter((w) => w.length >= 3).map((w) => w.replace(/s$/, "")));
const jac = (a, b) => { const i = [...a].filter((x) => b.has(x)).length; const u = new Set([...a, ...b]).size; return u ? i / u : 0; };

const trees = [];
for (const n of [1, 2, 3]) if (has(`../discovery-3/out/bare/tree-${n}.json`)) trees.push({ arm: "before", n, tree: read(`../discovery-3/out/bare/tree-${n}.json`), disc: read(`../discovery-3/out/bare/discovery-${n}.json`), survey: null });
for (const arm of ["0", "S", "C", "D1", "D2"]) for (const n of [1, 2, 3, 4, 5]) if (has(`out/${arm}-${n}/tree.json`)) trees.push({ arm, n, tree: read(`out/${arm}-${n}/tree.json`), disc: read(`out/${arm}-${n}/discovery.json`), survey: ["C", "D1", "D2"].includes(arm) ? read(`out/S-${n}/survey.json`) : has(`out/${arm}-${n}/survey.json`) ? read(`out/${arm}-${n}/survey.json`) : null });

const res = { trees: [], agreement: {}, survey_kinds: [], clues: {} };
for (const T of trees) {
  const tr = T.tree;
  const K = keyTree(tr, "bare");
  const cls = tr.classes;
  const own = (c) => [...new Set((c.sources ?? []).map((s) => tbl(s.table)))];
  const anc = (n, seen = new Set()) => { for (const p of cls.find((c) => c.name === n)?.parents ?? []) if (!seen.has(p)) (seen.add(p), anc(p, seen)); return seen; };
  const clueOf = (id) => (T.survey?.clues ?? []).find((c) => c.id === id);
  const rows = cls.filter((c) => !GIVEN.includes(c.name) || c.line || (c.sources ?? []).length).map((c) => {
    const tk = [...new Set(own(c).map((t) => TABLE_KIND[t]).filter(Boolean))];
    const kinds = K.kinds.get(c.name) ?? [];
    const mixed = tk.length > 1;
    const narrower = kinds.length === 1 && [...anc(c.name)].some((a) => K.isFor(a, kinds[0]));
    const handB = HAND.find((h) => h.arm === T.arm && h.n === T.n && h.name === c.name && typeof h.beyond === "boolean");
    const beyond = handB ? handB.beyond : !GIVEN.includes(c.name) && !mixed && (kinds.length === 0 || (narrower && !NAMED.test(c.name)));
    const filtered = (c.sources ?? []).some((s) => s.list_all?.arguments?.filter);
    return { name: c.name, parents: c.parents, tables: own(c), table_kinds: tk, kinds, mixed, beyond, filtered, populate: c.populate, stated: c.populate_stated, line: c.line, members_are: c.description, clues: (c.clues ?? []).map((id) => ({ id, status: clueOf(id)?.check?.status ?? (T.survey ? "no such clue" : null), about: clueOf(id)?.about ?? null })) };
  });
  const mapped = [...new Set(rows.flatMap((r) => r.tables))];
  const lowKind = (r) => (/rack|locat|storage|bin|shelf/i.test(r.name) ? "storage" : /temp|agency|contract/i.test(r.name) ? "temp workers" : "other");
  const D = T.disc;
  const LOW = { "temporary worker": /temp|agency/i, "storage place": /rack|locat|storage|place|bin|shelf/i, department: /depart/i, "customer's own PO": /customer.*(\bpo\b|purchase)/i, "job step": /step|operation/i, coolant: /coolant/i };
  const low = Object.fromEntries(Object.entries(LOW).map(([k, re]) => [k, rows.some((r) => re.test(r.name)) ? "class" : (tr.proposals ?? []).some((p) => re.test(String(p.name))) ? "proposal" : "absent"]));
  const clueTrouble = rows.filter((r) => r.clues.length && (r.clues.some((c) => c.status === "no such clue") || r.clues.every((c) => c.status === "unverifiable"))).map((r) => `${r.name}: ${r.clues.map((c) => `${c.id} ${c.status}`).join(", ")}`);
  res.trees.push({
    arm: T.arm, n: T.n, usable: tr.usable, classes: rows.length, mirrors: rows.filter((r) => r.beyond && r.tables.length === 1).map((r) => `${r.name} [${r.tables[0]}]`), no_source: rows.filter((r) => !GIVEN.includes(r.name) && !r.tables.length).map((r) => ({ name: r.name, parents: r.parents, line: r.line, populate: r.populate, clues: r.clues })), low, clue_trouble: clueTrouble, uncited: T.survey ? rows.filter((r) => !r.clues.length).map((r) => r.name) : null,
    mixed: rows.filter((r) => r.mixed).map((r) => `${r.name} (${r.tables.join(" + ")})`),
    own_kinds: KINDS.filter((k) => K.hasKind(k)),
    beyond: rows.filter((r) => r.beyond).map((r) => ({ ...r, low_kind: lowKind(r), hand: HAND.find((h) => h.arm === T.arm && h.n === T.n && h.name === r.name) ?? null })),
    mismatches: tr.mismatches, unmapped: ALL12.filter((t) => !mapped.includes(t)),
    old_failure: rows.filter((r) => r.stated && r.tables.some((t) => TX.includes(t))).map((r) => r.name),
    proposals: (tr.proposals ?? []).map((p) => p.name),
    rows,
    load: D.load ?? { input: D.usage?.input, output: D.usage?.output, requests: D.usage?.calls }, seconds: Math.round((D.ms ?? 0) / 1000), turns: D.turns, reads: (D.read_calls ?? []).length,
    survey: T.survey ? { clues: T.survey.clues.length, seconds: Math.round(T.survey.ms / 1000), turns: T.survey.turns, reads: T.survey.read_calls.length, load: T.survey.load, json: T.survey.json } : null,
  });
}
// agreement
for (const arm of ["before", "0", "S", "C", "D1", "D2"]) {
  const ts = res.trees.filter((t) => t.arm === arm);
  const groups = [];
  for (const t of ts) for (const r of t.rows) {
    const g = groups.find((x) => x.items.some((y) => nm(y.r.name) === nm(r.name) || (r.tables.length && y.r.tables.slice().sort().join() === r.tables.slice().sort().join())));
    if (g) g.items.push({ t, r }); else groups.push({ items: [{ t, r }] });
  }
  res.agreement[arm] = groups.map((g) => ({ passes: new Set(g.items.map((x) => x.t.n)).size, names: [...new Set(g.items.map((x) => x.r.name))], tables: [...new Set(g.items.flatMap((x) => x.r.tables))] })).filter((g) => g.passes >= 3).sort((a, b) => b.passes - a.passes);
}
// survey candidate kinds and clues
const surveys = trees.filter((t) => t.survey && t.arm === "S");
const kg = [];
for (const t of surveys) for (const c of t.survey.clues) { const w = words(c.about); const g = kg.find((x) => x.items.some((y) => jac(y.w, w) >= 0.5)); if (g) g.items.push({ n: t.n, about: c.about, w }); else kg.push({ items: [{ n: t.n, about: c.about, w }] }); }
res.survey_kinds = kg.map((g) => ({ surveys: new Set(g.items.map((x) => x.n)).size, abouts: [...new Set(g.items.map((x) => x.about))].slice(0, 6) })).filter((g) => g.surveys >= 3).sort((a, b) => b.surveys - a.surveys);
for (const t of surveys) for (const c of t.survey.clues) { const k = String(c.type); res.clues[k] ??= { all: 0, verified: 0, unverifiable: 0, contradicted: 0, contradicted_list: [] }; res.clues[k].all++; res.clues[k][c.check.status]++; if (c.check.status === "contradicted") res.clues[k].contradicted_list.push(`S-${t.n} ${c.id} about ${JSON.stringify(c.about)}: ${c.check.notes.join("; ")}`); }

const M = ["# Discovery-4: a clue survey before structuring, bare outline", ""];
M.push("## Per tree", "", "| tree | usable | classes | mixed classes | kinds with a class of their own (of 12) | beyond the outline's lines | stated populate mismatches | tables not mapped | old failure (transaction table stated to populate) | proposals |", "|---|---|--:|---|---|---|--:|---|---|---|");
for (const t of res.trees) M.push(`| ${t.arm}-${t.n} | ${t.usable} | ${t.classes} | ${t.mixed.join("; ") || "none"} | ${t.own_kinds.length}: ${t.own_kinds.join(", ")} | ${t.beyond.map((b) => b.name).join(", ") || "none"} | ${t.mismatches.length} | ${t.unmapped.join(", ") || "none"} | ${t.old_failure.join(", ") || "none"} | ${t.proposals.join("; ") || "none"} |`);
M.push("", "## Low-count kinds per tree (class / proposal / absent), classes per tree, clue trouble", "", `| tree | classes | ${Object.keys(res.trees[0]?.low ?? {}).join(" | ")} | classes resting only on unverifiable clues, or citing an id that does not exist | classes citing no clue |`, `|---|--:|${Object.keys(res.trees[0]?.low ?? {}).map(() => "---").join("|")}|---|---|`);
for (const t of res.trees) M.push(`| ${t.arm}-${t.n} | ${t.classes} | ${Object.values(t.low).join(" | ")} | ${t.clue_trouble.join("; ") || "none"} | ${t.uncited ? t.uncited.join(", ") || "none" : "-"} |`);
M.push("", "## Table mirrors and classes with no source", "");
for (const t of res.trees.filter((x) => ["C", "D1", "D2"].includes(x.arm))) M.push(`- ${t.arm}-${t.n}: mirrors ${t.mirrors.join(", ") || "none"}; no source: ${t.no_source.map((c) => `${c.name} under ${c.parents.join(", ")} (populate ${c.populate}; clues ${c.clues.map((k) => `${k.id} ${k.status}`).join(", ") || "none"})`).join("; ") || "none"}`);
M.push("", "## Classes beyond the outline's lines", "");
for (const t of res.trees) for (const b of t.beyond) M.push(`- ${t.arm}-${t.n}: "${b.name}" under ${b.parents.join(", ")} (${b.low_kind}; tables ${b.tables.join(", ") || "none"}${b.filtered ? ", filtered" : ""}): ${JSON.stringify(String(b.members_are ?? "").slice(0, 200))}; clues ${b.clues.map((c) => `${c.id} ${c.status}${c.about ? ` (${c.about})` : ""}`).join(", ") || "none"}; hand reading: ${b.hand ? `${b.hand.reading}${b.hand.note ? ` (${b.hand.note})` : ""}` : "NOT READ"}`);
M.push("", "## Agreement: classes in three or more passes", "");
for (const [arm, gs] of Object.entries(res.agreement)) M.push(`- ${arm} (${res.trees.filter((t) => t.arm === arm).length} passes): ${gs.map((g) => `${g.names.join(" / ")} [${g.tables.join(", ") || "no table"}] (${g.passes})`).join("; ") || "none"}`);
M.push("", "Survey candidate kinds in three or more of the five surveys:", ...res.survey_kinds.map((g) => `- (${g.surveys}) ${g.abouts.map((a) => JSON.stringify(a)).join(" / ")}`));
M.push("", "## Clues", "", "| type | clues | verified | unverifiable | contradicted (dropped) |", "|---|--:|--:|--:|--:|", ...Object.entries(res.clues).map(([k, x]) => `| ${k} | ${x.all} | ${x.verified} | ${x.unverifiable} | ${x.contradicted} |`), "", "Contradicted clues:", ...Object.values(res.clues).flatMap((x) => x.contradicted_list.map((l) => `- ${l}`)));
M.push("", "## Load", "", "| tree | survey: turns, reads, clues, output (reasoning) tokens, s | structuring: turns, reads, output (reasoning) tokens, s |", "|---|---|---|");
for (const t of res.trees.filter((x) => x.arm !== "before")) M.push(`| ${t.arm}-${t.n} | ${t.survey ? `${t.survey.turns}, ${t.survey.reads}, ${t.survey.clues}, ${t.survey.load.output} (${t.survey.load.reasoning}), ${t.survey.seconds}` : "-"} | ${t.turns}, ${t.reads}, ${t.load.output} (${t.load.reasoning}), ${t.seconds} |`);
writeFileSync(new URL("runs/DISC4.json", HERE), `${JSON.stringify(res, null, 1)}\n`);
writeFileSync(new URL("runs/DISC4.md", HERE), `${M.join("\n")}\n`);
console.log(M.join("\n").slice(0, 5000));
