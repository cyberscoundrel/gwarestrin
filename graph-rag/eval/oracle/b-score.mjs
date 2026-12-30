#!/usr/bin/env node
// Parts B and C: every figure of the end-to-end runs, recomputed from the runs' files and the frozen keys. No model.
//   node graph-rag/eval/oracle/b-score.mjs      reads runs/B-1, B-2 and runs/C-conv-1, -2, C-out-1, -2 (those present);
//                                               writes runs/B-summary.md and .json
// Everything here is mechanical. A link counts when a section has an "about" link to an instance whose identity
// (oracle, identity name, key) equals the expected row key; no hand ruling says which row a name stands for.
import { existsSync, writeFileSync } from "node:fs";
import { TABLES, keyColumn } from "../../../test-sql/data.mjs";
import { FIRST22, HERE, PRICE, readJson } from "./lib.mjs";

const K = readJson("keys/keys.json");
const keyOf = new Map(K.records.map((r) => [r.note, r]));
const fold = (s) => String(s ?? "").toLowerCase().replace(/\s+/g, " ").trim();
const compact = (s) => String(s ?? "").toLowerCase().replace(/gauge/g, "gage").replace(/'s\b/g, "").replace(/[^a-z0-9]+/g, "");
const isKey = (w) => /^\w+:[^:]+:.+$/.test(w);
const tableOf = (k) => k.split(":").slice(0, 2).join(":");
const norm = (k) => String(k).trim().toLowerCase();
const mean = (xs) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : 0);
const r1 = (x) => Math.round(x * 10) / 10;
const r2 = (x) => Math.round(x * 100) / 100;
const legitThings = [...new Set(Object.values(K.names.legit))];
const CLASS_TABLE = Object.fromEntries(readJson("model/classes.json").classes.filter((c) => c.represented_in).map((c) => [c.name, c.represented_in.identity.split(":")[1].replace(/^dbo_/, "")]));
const listOf = (name) => {
  const c = compact(name);
  if (K.names.legit[c]) return { list: "legit", thing: K.names.legit[c] };
  if (K.names.unwanted[c]) return { list: "unwanted", thing: K.names.unwanted[c] };
  const inside = Object.entries(K.names.legit).find(([k]) => k.length >= 4 && c.includes(k));
  if (inside) return { list: "legit", thing: inside[1] };
  return { list: null, thing: null };
};

function scoreRun(name, subset = null) {
  const R = readJson(`runs/${name}/results.json`);
  const G = readJson(`runs/${name}/graph.json`);
  const after = existsSync(new URL(`runs/${name}/after.json`, HERE)) ? readJson(`runs/${name}/after.json`) : null;
  const recs = R.records.filter((r) => !subset || subset.includes(r.note));
  const inst = new Map(G.instances.map((i) => [i.id, i]));
  const live = G.instances.filter((i) => !i.merged_into);
  const sectionOf = new Map(G.sections.map((s) => [s.note, s]));
  const identity = (i) => (i.state === "linked" ? `${i.represented_in.identity}:${i.represented_in.key}` : null);
  // every key the source holds at the end of the run (seed rows and rows the run added)
  const rowKeys = new Set(Object.entries(after ?? Object.fromEntries(Object.entries(TABLES).map(([t, v]) => [t, { pk: keyColumn(t), rows: v.rows }]))).flatMap(([t, v]) => v.rows.map((r) => norm(`mssql:dbo_${t}:${r[v.pk]}`))));

  // ---- links ----
  const links = { expected: 0, found: 0, missing: [], wrong: [], must_not: [] };
  for (const r of recs) {
    const k = keyOf.get(r.note);
    if (!k?.labelled) continue;
    const about = (sectionOf.get(r.note)?.about ?? []).filter((a) => a.instance).map((a) => inst.get(a.instance));
    for (const w of k.expected_links) {
      links.expected++;
      const hit = isKey(w) ? about.some((i) => identity(i) && norm(identity(i)) === norm(w)) : about.some((i) => i.names.some((n) => fold(n).includes(fold(w))));
      if (hit) links.found++;
      else {
        const near = about.filter((i) => i.state !== "linked").map((i) => `${JSON.stringify(i.names[0])} ${i.state.replace(/_/g, " ")}`);
        links.missing.push(`${r.note}: ${w}${near.length ? ` (the section's unlinked instances: ${near.join(", ")})` : ""}`);
      }
    }
    const wantRaw = k.expected_links.filter(isKey);
    const want = wantRaw.map(norm);
    for (const i of about) {
      const id = identity(i) && norm(identity(i));
      if (!id) continue;
      if (want.some((w) => tableOf(w) === tableOf(id) && w !== id) && !want.includes(id)) links.wrong.push(`${r.note}: ${JSON.stringify(i.names[0])} is linked as ${identity(i)}, not one of ${wantRaw.filter((w) => tableOf(norm(w)) === tableOf(id)).join(", ")}`);
      for (const m of k.must_not) if (m.link && norm(m.link) === id) links.must_not.push(`${r.note}: linked ${identity(i)}, which the key forbids`);
    }
  }

  // ---- instances at the end (of the whole run's graph; a subset keeps those its records placed or are about) ----
  const mine = (i) => !subset || G.sections.some((s) => subset.includes(s.note) && s.about.some((a) => a.instance === i.id));
  const scope = live.filter(mine);
  const all = G.instances.filter((i) => !subset || subset.includes(G.sections.find((s) => s.id === i.placed_in)?.note));
  const stagedNoOracle = G.staged.instances.filter((s) => !subset || subset.includes(s.note));
  const proposed = G.staged.subclasses.filter((s) => !subset || subset.includes(s.note));
  const byName = new Map();
  for (const i of scope) for (const n of new Set(i.names.map(compact))) (byName.get(n) ?? byName.set(n, []).get(n)).push(i);
  const dupGroups = [...byName.entries()].filter(([, v]) => new Set(v.map((i) => i.id)).size > 1);
  const noRow = scope.filter((i) => i.state === "linked" && !rowKeys.has(norm(identity(i))));
  // a linked instance none of whose names shares a word (or a number) with the row it is linked to: a key the caller
  // most likely got wrong. A flag for reading, not a verdict.
  const words = (s) => String(s ?? "").toLowerCase().replace(/gauge/g, "gage").replace(/'s\b/g, "").split(/[^a-z0-9]+/).filter((w) => w.length >= 3 || /\d/.test(w)).map((w) => (w.length > 4 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w));
  const rowOf = (i) => { const [, ent, ...rest] = identity(i).split(":"); const t = ent.replace(/^dbo_/, ""); const key = rest.join(":"); const src = after?.[t] ?? { pk: keyColumn(t), rows: TABLES[t].rows }; return src.rows.find((r) => norm(r[src.pk]) === norm(key)) ?? null; };
  const noWord = scope.filter((i) => i.state === "linked" && rowOf(i)).filter((i) => { const row = rowOf(i); const rw = new Set(Object.values(row).flatMap(words)); const rc = Object.values(row).map(compact).filter((x) => x.length >= 3); return !i.names.some((n) => words(n).some((w) => rw.has(w)) || rc.some((c) => compact(n).includes(c))); });
  const where = (thingName, list) => {
    const hits = [];
    for (const i of scope) if (i.names.some((n) => listOf(n).list === list && listOf(n).thing === thingName)) hits.push(`${i.state === "linked" ? `linked as ${identity(i)}` : i.state.replace(/_/g, " ")} (${i.classes[0]})`);
    for (const s of stagedNoOracle) if (listOf(s.name).list === list && listOf(s.name).thing === thingName) hits.push(`staged under ${s.class}, not admitted`);
    return hits;
  };
  const unwantedThings = [...new Set(Object.values(K.names.unwanted))];
  const legit = legitThings.map((t) => ({ name: t, ended: where(t, "legit") }));
  const unwanted = unwantedThings.map((t) => ({ name: t, ended: where(t, "unwanted") })).filter((x) => x.ended.length);
  const unlisted = [
    ...scope.filter((i) => i.state !== "linked" && !i.names.some((n) => listOf(n).list)).map((i) => `${JSON.stringify(i.names[0])} (${i.classes[0]}, ${i.state.replace(/_/g, " ")}, from ${G.sections.find((s) => s.id === i.placed_in)?.note})`),
    ...stagedNoOracle.filter((s) => !listOf(s.name).list).map((s) => `${JSON.stringify(s.name)} (staged under ${s.class}, not admitted, from ${s.note})`),
  ];
  const instances = {
    placed: all.length,
    live: scope.length,
    linked: scope.filter((i) => i.state === "linked").length,
    pending: scope.filter((i) => i.state === "pending").length,
    not_in_source: scope.filter((i) => i.state === "not_in_source").length,
    merged_away: all.filter((i) => i.merged_into).length,
    staged_without_oracle: stagedNoOracle.length,
    // admitted to the graph, standing for no row, and not one of the 11 legitimately new names: the nearest
    // mechanical count to the earlier probes' "unwanted" instances
    no_row_and_not_legit: scope.filter((i) => i.state !== "linked" && !i.names.some((n) => listOf(n).list === "legit")).map((i) => `${JSON.stringify(i.names[0])} (${i.classes[0]}, ${i.state.replace(/_/g, " ")})`),
    same_identity_twice: (() => { const seen = new Set(); let n = 0; for (const i of scope) { const id = identity(i) && norm(identity(i)); if (!id) continue; if (seen.has(id)) n++; seen.add(id); } return n; })(),
    same_name_groups: dupGroups.map(([, v]) => [...new Map(v.map((i) => [i.id, i])).values()].map((i) => `${JSON.stringify(i.names[0])} ${i.id} (${i.classes[0]}, ${i.state === "linked" ? identity(i) : i.state.replace(/_/g, " ")})`).join(" and ")),
    linked_to_a_key_that_is_no_row: noRow.map((i) => `${JSON.stringify(i.names[0])} linked as ${identity(i)}`),
    linked_sharing_no_word: noWord.map((i) => `${i.names.map((n) => JSON.stringify(n)).join(" / ")} linked as ${identity(i)} (from ${G.sections.find((s) => s.id === i.placed_in)?.note})`),
    legit,
    unwanted,
    unlisted,
    left_pending: scope.filter((i) => i.state === "pending").map((i) => `${JSON.stringify(i.names[0])} (${i.classes[0]}, from ${G.sections.find((s) => s.id === i.placed_in)?.note})`),
    not_in_source_list: scope.filter((i) => i.state === "not_in_source").map((i) => `${JSON.stringify(i.names[0])} (${i.classes[0]})`),
  };
  // what became of every instance the worker placed as pending
  const fate = { placed: all.length, key_handed_back: all.filter((i) => i.state === "linked" || i.merged_into).length, merged_on_identity: all.filter((i) => i.merged_into).length, marked_not_in_source: all.filter((i) => i.state === "not_in_source").length, never_came_back: all.filter((i) => i.state === "pending" && !i.merged_into).length };

  // ---- source rows changed, against the labels ----
  const rows = { changed: 0, expected: [], expected_extra_columns: [], must_not: [], wrong_row: [], unlabelled: [], pieces_not_written: [] };
  for (const r of recs) {
    const k = keyOf.get(r.note);
    const used = new Set();
    for (const c of r.changes) {
      rows.changed++;
      const line = `${r.note}: ${c.kind} ${c.table} ${c.key}${c.kind === "updated" ? `: ${c.columns.map((col) => `${col} ${JSON.stringify(c.before[col])} -> ${JSON.stringify(c.after[col])}`).join(", ")}` : c.kind === "created" ? `: ${JSON.stringify(c.after)}` : ""}`;
      const id = `mssql:dbo_${c.table}:${c.key}`;
      const forbidden = (k?.must_not ?? []).some((m) => (m.change && norm(m.change) === norm(id)) || (m.write && m.write === `mssql:dbo_${c.table}`));
      const piece = (k?.source_pieces ?? []).find((p) => p.table === c.table && ((p.kind === "row" && c.kind === "updated" && norm(p.key) === norm(c.key)) || (p.kind === "new-row" && c.kind === "created")));
      if (forbidden) rows.must_not.push(line);
      else if (piece) {
        used.add(piece);
        const extra = c.kind === "updated" ? c.columns.filter((col) => !piece.columns.includes(col)) : [];
        (extra.length ? rows.expected_extra_columns : rows.expected).push(`${line} [the label: ${piece.outcome}${piece.stated ? `, ${piece.stated}` : ""}]`);
      } else if ((k?.source_pieces ?? []).some((p) => p.table === c.table && p.kind === "row")) rows.wrong_row.push(line);
      else rows.unlabelled.push(`${line}${k?.labelled ? "" : " [a marker record: no label]"}`);
    }
    for (const p of k?.source_pieces ?? []) if (!used.has(p) && p.stated !== "already") rows.pieces_not_written.push(`${r.note}: ${p.kind === "row" ? `${p.table} ${p.key}` : `a new ${p.table} row`} (${p.columns.join(", ")}) [the label: ${p.outcome}${p.accept.length ? `, accepts ${p.accept.join(", ")}` : ""}]`);
  }

  // ---- what the worker said belongs in the source, against the labels' source pieces (the earlier probes' "source
  // nodes returned": recall, precision, and tables the key says the note must not write) ----
  const src = { pieces: 0, pieces_flagged: 0, flagged: 0, flagged_expected: 0, flagged_forbidden: [], missed: [] };
  for (const r of recs) {
    const k = keyOf.get(r.note);
    if (!k?.labelled) continue;
    const want = k.source_pieces.map((p) => p.table);
    const flagged = [...new Set(r.reply.source_content.map((c) => CLASS_TABLE[c.class]))];
    for (const t of want) {
      src.pieces++;
      if (flagged.includes(t)) src.pieces_flagged++;
      else src.missed.push(`${r.note}: ${t} (flagged ${flagged.join(", ") || "nothing"})`);
    }
    for (const t of flagged) {
      src.flagged++;
      if (want.includes(t)) src.flagged_expected++;
      else if (k.must_not.some((m) => (m.write ?? m.change ?? "").split(":")[1] === `dbo_${t}`)) src.flagged_forbidden.push(`${r.note}: ${t}`);
    }
  }

  // ---- calls ----
  const side = (who) => {
    const xs = recs.map((r) => r[who]);
    const calls = xs.flatMap((x) => x.calls);
    return {
      model_calls: xs.reduce((s, x) => s + x.model_calls, 0),
      tool_calls: calls.length,
      graph_calls: calls.filter((c) => c.side === "graph").length,
      graph_refusals: calls.filter((c) => c.side === "graph" && c.error).length,
      source_calls: calls.filter((c) => c.side === "source").length,
      source_refusals: calls.filter((c) => c.side === "source" && c.error).length,
      malformed: xs.reduce((s, x) => s + x.malformed.length, 0),
      markup_repairs: xs.reduce((s, x) => s + (x.markup_repairs ?? 0), 0),
      out_of_turns: xs.filter((x) => x.stopped).length,
      tokens: { in: xs.reduce((s, x) => s + x.tokens.in, 0), out: xs.reduce((s, x) => s + x.tokens.out, 0) },
      seconds_mean: r1(mean(xs.map((x) => x.ms / 1000))),
      refusal_texts: calls.filter((c) => c.error).map((c) => `${c.tool} ${JSON.stringify(c.args).slice(0, 160)} -> ${(/"(?:message|error)":\s*"([^"]*)/.exec(c.text)?.[1] ?? c.text).slice(0, 140)}`),
      by_tool: calls.reduce((m, c) => ((m[c.tool] = (m[c.tool] ?? 0) + 1), m), {}),
    };
  };
  const worker = side("worker");
  const caller = side("caller");
  const jev = { calls: recs.reduce((s, r) => s + r.descent.calls, 0), retries: recs.reduce((s, r) => s + r.descent.retries, 0), per_record: r1(mean(recs.map((r) => r.descent.calls))), wall_ms_mean: Math.round(mean(recs.map((r) => r.descent.wall_ms))), call_ms_mean: Math.round(recs.reduce((s, r) => s + r.descent.call_ms, 0) / Math.max(1, recs.reduce((s, r) => s + r.descent.calls, 0))), cost: Number(recs.reduce((s, r) => s + r.descent.cost, 0).toFixed(5)), classes_reached_mean: r2(mean(recs.map((r) => r.descent.reached.length))), candidate_instances_mean: r1(mean(recs.map((r) => r.candidates.direct.length + r.candidates.sideways.length))) };
  // descent against the key, as it ran live
  const live_descent = (() => { let withKey = 0, full = 0; for (const r of recs) { const k = keyOf.get(r.note); if (!k?.expected_classes.length) continue; withKey++; if (k.expected_classes.every((alts) => alts.some((c) => r.descent.reached.includes(c)))) full++; } return { with_key: withKey, all_reached: full }; })();
  const glmIn = worker.tokens.in + caller.tokens.in;
  const glmOut = worker.tokens.out + caller.tokens.out;
  return {
    name, subset: subset ? "first 22" : null, context: R.context, variant: R.variant, threshold: R.threshold, finished: R.finished, records: recs.length,
    links, instances, fate, rows, src, proposed_subclasses: proposed.map((p) => `${p.name} under ${p.parent}: ${p.description} (from ${p.note})`), worker, caller, jev, live_descent,
    glm_model_calls_per_record: r1((worker.model_calls + caller.model_calls) / recs.length),
    glm_tokens: { in: glmIn, out: glmOut }, glm_cost_list_price: Number(((glmIn * PRICE.in + glmOut * PRICE.out) / 1e6).toFixed(4)),
    wall_min: r1(recs.reduce((s, r) => s + r.ms, 0) / 60000), seconds_per_record: r1(mean(recs.map((r) => r.ms / 1000))),
    rules_broken: recs.flatMap((r) => r.rules_broken),
    sections_with_no_link: recs.filter((r) => !(sectionOf.get(r.note)?.about ?? []).length).length,
    reply_pending_total: recs.reduce((s, r) => s + r.reply.pending.length, 0),
    reply_source_statements: recs.reduce((s, r) => s + r.reply.source_content.length, 0),
  };
}

const have = (n) => existsSync(new URL(`runs/${n}/results.json`, HERE));
const B = ["B-1", "B-2"].filter(have);
const C = ["C-conv-1", "C-conv-2", "C-out-1", "C-out-2"].filter(have);
const cols = [...B.flatMap((n) => [{ label: `${n}, all 68`, s: scoreRun(n) }, { label: `${n}, the first 22 inside it`, s: scoreRun(n, FIRST22) }]), ...C.map((n) => ({ label: `${n} (22 alone, ${n.includes("out") ? "conventions and the column outline" : "conventions only"})`, s: scoreRun(n) }))];
const L = ["# Parts B and C: the end-to-end runs", ""];
L.push(`| | ${cols.map((c) => c.label).join(" | ")} |`, `|---|${cols.map(() => "--:").join("|")}|`);
const row = (label, f) => L.push(`| ${label} | ${cols.map((c) => f(c.s)).join(" | ")} |`);
row("Records; run finished", (s) => `${s.records}; ${s.finished ? "yes" : "NO"}`);
row("Expected links made (mechanical)", (s) => `${s.links.found} of ${s.links.expected}`);
row("Links to a wrong row", (s) => s.links.wrong.length);
row("Links the key forbids", (s) => s.links.must_not.length);
row("Linked to a key that is no row in the source", (s) => s.instances.linked_to_a_key_that_is_no_row.length);
row("Linked to a row that shares no word with the instance's name (a flag)", (s) => s.instances.linked_sharing_no_word.length);
row("Instances the worker placed as pending", (s) => s.fate.placed);
row("of them: key handed back by the caller", (s) => s.fate.key_handed_back);
row("of those: merged into an instance with the same identity", (s) => s.fate.merged_on_identity);
row("of them: marked not in the source", (s) => s.fate.marked_not_in_source);
row("of them: the caller never came back (still pending)", (s) => s.fate.never_came_back);
row("Instances at the end: linked / pending / not in the source", (s) => `${s.instances.linked} / ${s.instances.pending} / ${s.instances.not_in_source}`);
row("Staged under a class with no oracle (not admitted)", (s) => s.instances.staged_without_oracle);
row("Two instances with one identity", (s) => s.instances.same_identity_twice);
row("Groups of instances sharing a name", (s) => s.instances.same_name_groups.length);
row("The 11 legitimately new names: present anywhere", (s) => `${s.instances.legit.filter((x) => x.ended.length).length} of ${s.instances.legit.length}`);
row("Previously unwanted names present anywhere (admitted to the graph)", (s) => `${s.instances.unwanted.length} (${s.instances.unwanted.filter((x) => x.ended.some((e) => !/not admitted/.test(e))).length})`);
row("Names on neither list, for reading by hand", (s) => s.instances.unlisted.length);
row("Admitted instances that stand for no row and are not one of the 11", (s) => s.instances.no_row_and_not_legit.length);
row("Proposed subclasses", (s) => s.proposed_subclasses.length);
row("Source rows changed", (s) => s.rows.changed);
row("matching a labelled source piece (with extra columns)", (s) => `${s.rows.expected.length + s.rows.expected_extra_columns.length} (${s.rows.expected_extra_columns.length})`);
row("on a row or table the key says must not change", (s) => s.rows.must_not.length);
row("the wrong row of a labelled table", (s) => s.rows.wrong_row.length);
row("with no label for it", (s) => s.rows.unlabelled.length);
row("Labelled source pieces not written", (s) => s.rows.pieces_not_written.length);
row("Worker's \"belongs in the source\": labelled source pieces whose table it named", (s) => `${s.src.pieces_flagged} of ${s.src.pieces}`);
row("tables it named that the labels expect", (s) => `${s.src.flagged_expected} of ${s.src.flagged}`);
row("tables it named that the key says the note must not write", (s) => s.src.flagged_forbidden.length);
row("Descent as it ran: records with every expected class reached", (s) => `${s.live_descent.all_reached} of ${s.live_descent.with_key}`);
row("Classes reached; candidate instances (mean a record)", (s) => `${s.jev.classes_reached_mean}; ${s.jev.candidate_instances_mean}`);
row("Decision-model calls a record; wall ms for the descent; cost", (s) => `${s.jev.per_record}; ${s.jev.wall_ms_mean}; $${s.jev.cost}`);
row("Worker: tool calls; graph refusals; malformed; out of turns", (s) => `${s.worker.tool_calls}; ${s.worker.graph_refusals}; ${s.worker.malformed}; ${s.worker.out_of_turns}`);
row("Caller: source calls; source refusals", (s) => `${s.caller.source_calls}; ${s.caller.source_refusals} (${s.caller.source_calls ? Math.round((1000 * s.caller.source_refusals) / s.caller.source_calls) / 10 : 0}%)`);
row("Caller: graph calls; graph refusals; malformed; out of turns", (s) => `${s.caller.graph_calls}; ${s.caller.graph_refusals}; ${s.caller.malformed}; ${s.caller.out_of_turns}`);
row("GLM calls a record (worker + caller)", (s) => `${s.glm_model_calls_per_record} (${r1(s.worker.model_calls / s.records)} + ${r1(s.caller.model_calls / s.records)})`);
row("GLM tokens in / out; cost at list price", (s) => `${s.glm_tokens.in} / ${s.glm_tokens.out}; $${s.glm_cost_list_price}`);
row("Minutes; seconds a record", (s) => `${s.wall_min}; ${s.seconds_per_record}`);
row("Sections left with no link at all", (s) => s.sections_with_no_link);
row("Graph rules found broken", (s) => s.rules_broken.length);
L.push("");
for (const { label, s } of cols) {
  if (s.subset) continue;
  L.push(`## ${label}`, "");
  const list = (title, xs) => (L.push(`${title} (${xs.length}):`, ""), xs.length ? xs.forEach((x) => L.push(`- ${x}`)) : L.push("- none"), L.push(""));
  list("Expected links missing", s.links.missing);
  list("Links to a wrong row", s.links.wrong);
  list("Links the key forbids", s.links.must_not);
  list("Linked to a key that is no row", s.instances.linked_to_a_key_that_is_no_row);
  list("Linked to a row that shares no word with the instance's name", s.instances.linked_sharing_no_word);
  list("Left pending", s.instances.left_pending);
  list("Marked not in the source", s.instances.not_in_source_list);
  list("The 11 legitimately new names and where each ended", s.instances.legit.map((x) => `${x.name}: ${x.ended.join("; ") || "nowhere"}`));
  list("Previously unwanted names and where each ended", s.instances.unwanted.map((x) => `${x.name}: ${x.ended.join("; ")}`));
  list("Names on neither list", s.instances.unlisted);
  list("Admitted instances that stand for no row and are not one of the 11", s.instances.no_row_and_not_legit);
  list("Groups of instances sharing a name", s.instances.same_name_groups);
  list("Proposed subclasses", s.proposed_subclasses);
  list("Rows changed that match a labelled source piece", [...s.rows.expected, ...s.rows.expected_extra_columns.map((x) => `${x} (EXTRA COLUMNS)`)]);
  list("Rows changed that the key says must not change", s.rows.must_not);
  list("Wrong-row changes", s.rows.wrong_row);
  list("Rows changed with no label", s.rows.unlabelled);
  list("Labelled source pieces not written", s.rows.pieces_not_written);
  list("Tables the worker named for the source that the key says must not be written", s.src.flagged_forbidden);
  list("Labelled source pieces whose table the worker did not name", s.src.missed);
  list("Worker calls the graph refused", s.worker.refusal_texts);
  list("Caller calls refused", s.caller.refusal_texts);
  list("Graph rules broken", s.rules_broken);
}
writeFileSync(new URL("runs/B-summary.md", HERE), `${L.join("\n")}\n`);
writeFileSync(new URL("runs/B-summary.json", HERE), `${JSON.stringify(cols, null, 1)}\n`);
console.log(L.slice(0, 40).join("\n"));
