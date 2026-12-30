#!/usr/bin/env node
// Offline only, with no effect on any run: what would have happened if a write receipt had set the node's key, but
// only when the row's table is the one that earlier instances of the node's class were resolved in.
//   node e-receipt-key.mjs      reads the finished runs' graph.json; writes runs/R3-receipt-keys.md
// In the runs a receipt gives no key. Here each receipt filed on a named node is taken in the order it was posted.
// For the node as it stood then: if it had no key for that oracle, and at least one other instance of its class had
// been resolved by a read before that moment, and the table with the most of them is the receipt's table, the receipt
// "would have set the key". Nothing later is looked at to decide that. What the run went on to do is then set beside
// it: the node later got the same key by a read, another key, or none.
import { existsSync, writeFileSync } from "node:fs";
import { HERE, readJson } from "./lib.mjs";
import { rowId } from "./names.mjs";

const K = readJson("keys/keys.json");
const expected = new Map(K.records.map((r) => [r.note, r.expected_links.filter((w) => /^\w+:[^:]+:.+$/.test(w)).map((w) => rowId(w.split(":")[1], w.split(":").slice(2).join(":")))]));
const L = ["# Offline: a receipt sets the key only when the row's table is where the node's class was resolved before", "", "No run used this. A receipt gave no key in any run of this round.", ""];
const out = {};
for (const run of ["hand-1", "hand-2", "roots-1", "roots-2"]) {
  if (!existsSync(new URL(`runs/${run}/graph.json`, HERE))) continue;
  const g = readJson(`runs/${run}/graph.json`);
  const live = g.instances.filter((i) => !i.merged_into);
  const receipts = live.flatMap((i) => i.signals.writes.filter((w) => w.filed_by === "node" && w.key !== null).map((w) => ({ w, i }))).sort((x, y) => Date.parse(x.w.at) - Date.parse(y.w.at));
  const rows = [];
  for (const { w, i } of receipts) {
    const t = Date.parse(w.at);
    const had = i.relationships.find((r) => r.oracle === w.oracle && r.state === "resolved" && Date.parse(r.resolved_at) < t);
    const tally = {};
    for (const j of live) {
      if (j.id === i.id || !j.classes.some((c) => i.classes.includes(c))) continue;
      for (const r of j.relationships) if (r.state === "resolved" && Date.parse(r.resolved_at) < t) tally[r.table] = (tally[r.table] ?? 0) + 1;
    }
    const ranked = Object.entries(tally).sort((x, y) => y[1] - x[1]);
    const classTable = ranked.length && (ranked.length === 1 || ranked[0][1] > ranked[1][1]) ? ranked[0][0] : null;
    const final = i.relationships.find((r) => r.oracle === w.oracle && r.state === "resolved");
    const sameRow = (r) => r && rowId(r.table, r.key) === rowId(w.table, w.key);
    const what = had ? (sameRow(had) ? "the node already had this key" : "the node already had another key") : !ranked.length ? "no earlier instance of its class was resolved: no key" : classTable !== w.table ? `its class was resolved in ${classTable ?? "more than one table equally"}, not ${w.table}: no key` : "WOULD SET THE KEY";
    const then = what !== "WOULD SET THE KEY" ? null : !final ? "the run never gave the node a key for that oracle" : sameRow(final) ? "the run later gave the node the same key by a read" : `the run later gave the node another key, ${final.table} ${final.key}`;
    const notes = g.sections.filter((s) => s.about.some((a) => a.instance === i.id)).map((s) => s.note);
    const adds = what === "WOULD SET THE KEY" && !final ? notes.filter((n) => (expected.get(n) ?? []).includes(rowId(w.table, w.key))).length : 0;
    rows.push({ line: `${w.kind} ${w.table} ${w.key}, filed on ${JSON.stringify(i.names[0])} (${i.classes.join(", ")}): ${what}${then ? `; ${then}` : ""}${adds ? `; ${adds} expected link${adds > 1 ? "s" : ""} would be made` : ""}`, what, then, adds });
  }
  const n = (f) => rows.filter(f).length;
  const set = rows.filter((r) => r.what === "WOULD SET THE KEY");
  out[run] = { receipts_on_a_named_node: rows.length, would_set_the_key: set.length, of_them_the_run_later_gave_the_same_key: n((r) => /the same key/.test(r.then ?? "")), of_them_the_run_later_gave_another_key: n((r) => /another key/.test(r.then ?? "")), of_them_the_run_never_gave_a_key: n((r) => /never gave/.test(r.then ?? "")), expected_links_it_would_add: rows.reduce((s, r) => s + r.adds, 0), no_key_because_the_table_is_not_the_classs: n((r) => /^its class was resolved in/.test(r.what)), no_key_because_no_earlier_instance: n((r) => /^no earlier instance/.test(r.what)), the_node_already_had_a_key: n((r) => /^the node already had/.test(r.what)) };
  L.push(`## ${run}`, "", `${rows.length} receipts were filed on a named node. ${set.length} would have set the node's key: for ${out[run].of_them_the_run_later_gave_the_same_key} the run later gave the same key by a read, for ${out[run].of_them_the_run_later_gave_another_key} another key, for ${out[run].of_them_the_run_never_gave_a_key} none (${out[run].expected_links_it_would_add} expected links would be added). No key: the table is not the one the node's class was resolved in, ${out[run].no_key_because_the_table_is_not_the_classs}; no earlier instance of the class was resolved, ${out[run].no_key_because_no_earlier_instance}; the node already had a key, ${out[run].the_node_already_had_a_key}.`, "", ...rows.map((r) => `- ${r.line}`), "");
}
writeFileSync(new URL("runs/R3-receipt-keys.md", HERE), `${L.join("\n")}\n`);
writeFileSync(new URL("runs/R3-receipt-keys.json", HERE), `${JSON.stringify(out, null, 1)}\n`);
console.log(L.join("\n").slice(0, 3000));
