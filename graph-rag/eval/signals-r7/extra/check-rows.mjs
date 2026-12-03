#!/usr/bin/env node
// Round six: no invented row may be a plausible referent of anything the 68 notes or the key name.   node extra/check-rows.mjs
//
// The rule, checked by code:
//   - the vocabulary: every significant token (match.mjs: names.mjs's normalising, NOISE words dropped) of the 68
//     notes' titles and text, of the key's names, and of the identifying cells of the 85 standard rows;
//   - an invented row's identifying cells (IDENT below: its key and its name or description columns) may share a token
//     with that vocabulary only when the token is a word on the GENERIC list. A shared number is never allowed;
//   - no invented employee carries a first or last name that is in the vocabulary at all (stricter than the brief:
//     a first name the notes use with more than the first name is not allowed either);
//   - no invented row's identifying cell has the same compact form as a standard row's or a name in the key.
// It also checks that the 85 standard rows are untouched (the generator does not write them) and lists every invented
// row that shares a token with the vocabulary, with the tokens. Exit 1 on any violation.
import { readFileSync } from "node:fs";
import { TABLES } from "../../../../test-sql/data.mjs";
import { compact, significant, toks } from "../match.mjs";

const HERE = new URL("../", import.meta.url);
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
export const IDENT = { Customer: ["Customer", "Name"], Vendor: ["Vendor", "Name"], Employee: ["Employee", "First_Name", "Last_Name"], Work_Center: ["Work_Center", "Description"], Equipment: ["Equipment", "Description"], Material: ["Material", "Description"], Sales_Order: ["Sales_Order", "Customer_PO"], Job: ["Job"], Job_Operation: ["Job_Operation"], Time_Punch: ["Time_Punch"], Purchase_Order: ["Purchase_Order", "Description"], Maintenance: ["Maintenance", "Description"] };
// words that name a kind, not a member: sharing one is what makes search hard, and is allowed
// (in their normalised form: "instruments" is read as "instrument")
export const GENERIC = new Set(["instrument", "medical", "metal", "supply", "staffing", "system", "tool", "tooling", "industrial", "service", "product", "vertical", "horizontal", "machining", "center", "turning", "cnc", "set", "restock", "temporary", "staff", "shipping", "calibration", "and"]);

const recs = JSON.parse(readFileSync(new URL("../lazy/p2-records.json", HERE), "utf8")).records;
const key = read("keys/keys.json");
const extra = read("extra/extra-rows.json").rows;
const sig = (s) => significant(toks(s));
const vocab = new Map();
const add = (s, from) => { for (const w of sig(s)) if (!vocab.has(w)) vocab.set(w, from); };
for (const r of recs) add(`${r.document.title} ${r.document.sections.map((x) => x.text).join(" ")}`, `note ${r.note}`);
for (const [k, v] of Object.entries(key.names ?? {})) for (const [a, b] of Object.entries(v)) (add(a, "the key's names"), add(String(b), "the key's names"));
const standardCompacts = new Set();
for (const [t, v] of Object.entries(TABLES)) for (const row of v.rows) for (const c of IDENT[t]) (add(String(row[c] ?? ""), `standard ${t}`), standardCompacts.add(compact(row[c])));
for (const v of Object.values(key.names ?? {})) for (const [a, b] of Object.entries(v)) (standardCompacts.add(compact(a)), standardCompacts.add(compact(b)));

const bad = [];
const sharing = [];
let n = 0;
for (const [t, rows] of Object.entries(extra)) {
  for (const row of rows) {
    n++;
    const k = row[IDENT[t][0]];
    const shared = [...new Set(IDENT[t].flatMap((c) => sig(String(row[c] ?? ""))).filter((w) => vocab.has(w)))];
    if (shared.length) sharing.push(`${t} ${k}: ${IDENT[t].map((c) => JSON.stringify(row[c])).join(" / ")} shares ${shared.map((w) => `"${w}" (${vocab.get(w)})`).join(", ")}`);
    for (const w of shared) if (/^\d+$/.test(w) || !GENERIC.has(w)) bad.push(`${t} ${k}: shares "${w}" with ${vocab.get(w)}`);
    if (t === "Employee") for (const c of ["First_Name", "Last_Name"]) if (sig(row[c]).some((w) => vocab.has(w))) bad.push(`${t} ${k}: ${c} ${row[c]} is used in the vocabulary`);
    for (const c of IDENT[t]) if (standardCompacts.has(compact(row[c]))) bad.push(`${t} ${k}: ${c} ${JSON.stringify(row[c])} is a standard row's or the key's name`);
  }
}
// the standard rows are where data.mjs has them, and no invented key repeats one
for (const [t, rows] of Object.entries(extra)) for (const row of rows) { const kc = IDENT[t][0]; if (TABLES[t].rows.some((r) => String(r[kc]).toUpperCase() === String(row[kc]).toUpperCase())) bad.push(`${t} ${row[kc]}: the key of a standard row`); }
console.log(`${n} invented rows; vocabulary ${vocab.size} tokens. Invented rows sharing a significant token with it: ${sharing.length}`);
for (const x of sharing) console.log(`  ${x}`);
console.log(bad.length ? `VIOLATIONS (${bad.length}):\n  ${bad.join("\n  ")}` : "no violations");
process.exit(bad.length ? 1 : 0);
