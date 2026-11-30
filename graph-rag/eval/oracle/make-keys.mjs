// Writes the oracle probe's answer keys (keys/keys.json) and the second descent tree (model/tree-c2.json).
// Run once on the host before any model run, then frozen.   node graph-rag/eval/oracle/make-keys.mjs
//
// keys.json, per record, derived by code from the pipeline probe's labels (eval/labels.mjs, r19):
//   expected_links     the labels' `resolves`: row keys (mssql:dbo_Job:3260356) and two names with no row
//   expected_classes   the class of each expected link's table and of each source piece's table; each entry is a set
//                      of alternatives (one class, except where hand-rulings.json says otherwise)
//   source_pieces      the labels' pieces that target a row or a new row, with outcome and accepted outcomes
//   must_not           the labels' "must not" lines
// and two name lists taken from the lazy probe's hand rulings: legitimately new, previously unwanted.
// tree-c2.json: the 32 classes GLM built in run C-2, copied read-only from the integrator worktree's snapshot.json
// (name, parents, description as the run wrote it; six have no description).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { notesUnder } from "../labels.mjs";
import { records, readJson, FIRST22, HERE } from "./lib.mjs";

const hand = readJson("hand-rulings.json");
const classes = readJson("model/classes.json").classes;
const classOfEntity = Object.fromEntries(classes.filter((c) => c.represented_in).map((c) => [c.represented_in.identity.split(":")[1], c.name]));
const classOfKey = (k) => classOfEntity[k.split(":")[1]];
const isKey = (w) => /^\w+:[^:]+:.+$/.test(w);
const KEY = new Map(notesUnder("r19").map((n) => [n.id, n]));

const out = [];
for (const rec of records()) {
  const n = KEY.get(rec.note);
  const marker = hand.marker_records[rec.note];
  const sets = [];
  const add = (alts) => {
    if (!sets.some((s) => s.join("|") === alts.join("|"))) sets.push(alts);
  };
  if (n) {
    for (const w of n.resolves ?? []) add(isKey(w) ? [classOfKey(w)] : (hand.expected_class_of_a_name[w] ?? (() => { throw new Error(`no class ruled for the name ${w}`); })()));
    for (const p of n.pieces) if (p.target.kind === "row" || p.target.kind === "new-row") add([classOfEntity[p.target.table.split(":")[1]]]);
  } else if (marker) for (const alts of marker) add(alts);
  out.push({
    note: rec.note,
    first22: FIRST22.includes(rec.note),
    labelled: Boolean(n),
    expected_classes: sets,
    expected_links: n?.resolves ?? [],
    source_pieces: (n?.pieces ?? []).filter((p) => p.target.kind === "row" || p.target.kind === "new-row").map((p) => ({ about: p.about, kind: p.target.kind, table: p.target.table.split(":")[1].replace(/^dbo_/, ""), key: p.target.key ? p.target.key.split(":").slice(2).join(":") : null, columns: p.target.columns, outcome: p.outcome, accept: p.accept ?? [], stated: p.stated ?? null })),
    must_not: n?.mustNot ?? [],
  });
}

// the two name lists, from the lazy probe's rulings
const compact = (s) => String(s ?? "").toLowerCase().replace(/gauge/g, "gage").replace(/'s\b/g, "").replace(/[^a-z0-9]+/g, "");
const legit = {};
const unwanted = {};
for (const f of ["../lazy/p2-adjudication.json", "../lazy/p2r2-adjudication.json"]) {
  for (const [name, r] of Object.entries(readJson(f).names)) {
    if (!r.thing) continue;
    const key = name.split("|")[0];
    (r.accepted ? legit : unwanted)[key] ??= r.thing;
    if (r.accepted) legit[compact(r.thing)] ??= r.thing;
  }
}
const things = (m) => [...new Set(Object.values(m))];

mkdirSync(new URL("keys/", HERE), { recursive: true });
writeFileSync(new URL("keys/keys.json", HERE), `${JSON.stringify({ about: "Made by make-keys.mjs; see its header.", records: out, names: { legit, unwanted } }, null, 1)}\n`);

// the second tree
const snap = JSON.parse(readFileSync(`${process.env.HOME}/gw-dev/.claude/worktrees/build-integrate-a53e86/graph-rag/eval/runs/C-2/snapshot.json`, "utf8"));
const nameOf = new Map(snap.classes.map((c) => [c.key, c.name]));
const tree = snap.classes.filter((c) => (c.status ?? "active") === "active").map((c) => ({ name: c.name, parents: c.parents.map((p) => nameOf.get(p) ?? p), description: c.description ?? null, table: c.record_table ?? null }));
writeFileSync(new URL("model/tree-c2.json", HERE), `${JSON.stringify({ about: "The class tree of run C-2 (GLM 5.3 Flash's discovery plus the classes its workers added), copied from eval/runs/C-2/snapshot.json in the integrator worktree. Descriptions are the run's own.", classes: tree }, null, 1)}\n`);

const withKey = out.filter((r) => r.expected_classes.length);
console.log(`keys: ${out.length} records, ${out.filter((r) => r.labelled).length} labelled; expected links ${out.reduce((s, r) => s + r.expected_links.length, 0)} (first 22: ${out.filter((r) => r.first22).reduce((s, r) => s + r.expected_links.length, 0)}); records with expected classes ${withKey.length} (first 22: ${withKey.filter((r) => r.first22).length}); expected classes ${out.reduce((s, r) => s + r.expected_classes.length, 0)}; source pieces ${out.reduce((s, r) => s + r.source_pieces.length, 0)}`);
console.log(`names: ${things(legit).length} legitimately new (${things(legit).join(", ")}); ${things(unwanted).length} previously unwanted`);
console.log(`tree-c2: ${tree.length} classes, ${tree.filter((c) => !c.description).length} with no description, ${tree.filter((c) => c.table).length} table-backed; classes of the key missing from it: ${[...new Set(out.flatMap((r) => r.expected_classes.flat()))].filter((c) => !tree.some((t) => t.name === c)).join(", ") || "none"}`);
