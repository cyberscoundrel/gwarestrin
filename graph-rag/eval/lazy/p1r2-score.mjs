#!/usr/bin/env node
// Probe 1, round two: scores, recomputed from the runs' results.json and the frozen key (p1-tasks.json).
//   node p1r2-score.mjs      (reads runs/p1r2-B-1, -B-2, -C-1, -C-2; writes runs/p1r2-summary.json and .md)
// The checks are round one's (p1-score.mjs: the same lookup patterns, the same row-diff judge, the same grouping of
// refusals), copied here so that round one's scorer and files stay as they were. Added for round two: one more cause
// of refusal (a call on a table that does not exist because a decoy node was handed over) and, for arm C, what the
// catalogue picked for each task.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const HERE = new URL("./", import.meta.url);
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const tasks = read("p1-tasks.json");
const overrides = existsSync(new URL("p1r2-overrides.json", HERE)) ? read("p1r2-overrides.json").overrides : [];
const RUNS = ["B-1", "B-2", "C-1", "C-2"].filter((r) => existsSync(new URL(`runs/p1r2-${r}/results.json`, HERE)));
const DECOYS = new Set([...readFileSync(new URL("decoy-nodes.txt", HERE), "utf8").matchAll(/^=== (.+?) ===$/gm)].map((m) => `dbo_${m[1]}`));
const PRICE = { in: 0.0399, out: 0.0784 };
const median = (xs) => (xs.length ? [...xs].sort((x, y) => x - y)[Math.floor(xs.length / 2)] : 0);
const mean = (xs) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : 0);
const r1 = (x) => Math.round(x * 10) / 10;

// ---- why the DAB refused a call: round one's grouping, with the decoy cause first ----
export function cause(c) {
  const f = String(c.args?.filter ?? "");
  const t = String(c.text ?? "");
  if (DECOYS.has(String(c.args?.entity ?? ""))) return "0 a table that does not exist (from a decoy node)";
  if (/\b(?!(?:and|or|not|eq|ne|gt|ge|lt|le)\s*\()[a-z_]+\s*\(/i.test(f) || /\slike\s/i.test(f)) return "1 contains() or another function in $filter";
  if (/datetime'/i.test(f)) return "3c bad date literal";
  if (/Invalid field to be returned requested:\s\s/.test(t) && /,\s/.test(String(c.args?.select ?? ""))) return "3d a space after the comma in select";
  if (/Could not find a property named|is not defined in the configuration|EntityNotFound|Either insufficient or extra fields|Invalid field|not a valid field/i.test(t)) return "2 guessed column, field or entity name";
  if (/Edm\.(Int\d+|Decimal|Double|Single|Boolean)\W+and\W+Edm\.String|Edm\.String\W+and\W+Edm\.(Int\d+|Decimal|Double|Single|Boolean)/i.test(t.replace(/\\u0027/g, "'"))) return "3a quoted number";
  if (/Edm\.Date|DateTimeOffset/i.test(t)) return "3c bad date literal";
  if (c.args?.after !== undefined && /Base-64|JSON payload|end of a number|cursor|after|invalid start of a value/i.test(t)) return "3b mangled paging cursor";
  if (/PermissionDenied/i.test(t)) return "4 a write the table does not take";
  if (/Missing field in body|cannot be included in the request body/i.test(t)) return "5 new row: a missing or a forbidden field";
  if (/No record found/i.test(t)) return "6 no row with that key";
  if (/not well formed/i.test(t)) return "7 $filter not well formed (no function)";
  return "8 other";
}

// ---- lookups ----
const norm = (s) => String(s ?? "").replace(/(\d),(?=\d{3}\b)/g, "$1");
function lookupRight(t, answer, run) {
  const o = overrides.find((x) => x.run === run && x.id === t.id);
  const text = norm(answer);
  const auto = Boolean(text.trim()) && t.all.every((p) => new RegExp(p, "i").test(text)) && !t.none.some((p) => new RegExp(p, "i").test(text));
  return { auto, right: o ? o.right : auto, override: o ?? null };
}

// ---- changes ----
const isDate = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}/.test(s);
function match(value, want) {
  if (want === null) return value === null || value === undefined || value === "";
  if (typeof want === "object") {
    if ("re" in want) return typeof value === "string" && new RegExp(want.re, "i").test(value);
    if ("gt" in want) return Number(value) > want.gt;
    if ("in" in want) return want.in.some((w) => match(value, w));
    if ("any" in want) return value !== null && value !== undefined;
  }
  if (typeof want === "boolean") return value === want || value === (want ? 1 : 0);
  if (typeof want === "number") return value !== null && value !== "" && Number(value) === want;
  if (isDate(want)) return String(value ?? "").slice(0, 10) === want;
  return String(value ?? "").trim().toLowerCase() === String(want).trim().toLowerCase();
}
const sameKey = (x, y) => String(x) === String(y);
export function judge(expect, diff) {
  if (!diff.length) return { verdict: "no change", exact: false, wrongRows: [], extra: [], wrongValues: [] };
  let target = null;
  if (expect.kind === "update") target = diff.find((d) => d.table === expect.table && d.kind === "updated" && sameKey(d.key, expect.key)) ?? null;
  else {
    const made = diff.filter((d) => d.table === expect.table && d.kind === "created");
    target = made.find((d) => Object.entries(expect.fields).every(([c, w]) => match(d.after[c], w))) ?? made[0] ?? null;
  }
  const others = diff.filter((d) => d !== target);
  const wrongValues = [];
  const extra = [];
  if (target && expect.kind === "update") {
    for (const [c, w] of Object.entries(expect.set)) if (!target.columns.includes(c) || !match(target.after[c], w)) wrongValues.push(`${c}: ${JSON.stringify(target.columns.includes(c) ? target.after[c] : "(unchanged)")}, expected ${JSON.stringify(w)}`);
    for (const c of target.columns) if (!(c in expect.set) && !(expect.may ?? []).includes(c)) extra.push(`${expect.table} ${target.key}: also changed ${c} ${JSON.stringify(target.before[c])} -> ${JSON.stringify(target.after[c])}`);
  }
  if (target && expect.kind === "create") for (const [c, w] of Object.entries(expect.fields)) if (!match(target.after[c], w)) wrongValues.push(`${c}: ${JSON.stringify(target.after[c] ?? null)}, expected ${JSON.stringify(w)}`);
  const wrongRows = others.map((d) => `${d.kind} ${d.table} ${d.key}${d.kind === "updated" ? `: ${d.columns.map((c) => `${c} ${JSON.stringify(d.before[c])} -> ${JSON.stringify(d.after[c])}`).join(", ")}` : d.kind === "created" ? `: ${JSON.stringify(d.after)}` : ""}`);
  const exact = Boolean(target) && !wrongValues.length && !extra.length && !others.length;
  const verdict = exact ? "exact" : !target ? "wrong row only" : others.length ? "right row and another row" : extra.length ? "right row, extra columns" : "right row, wrong or missing value";
  return { verdict, exact, wrongRows, extra, wrongValues, row: target ? `${target.table} ${target.key}` : null };
}

// ---- one run ----
function scoreRun(run) {
  const R = read(`runs/p1r2-${run}/results.json`);
  const all = [...R.lookups, ...R.changes];
  const calls = all.flatMap((t) => t.source_calls.map((c) => ({ ...c, task: t.id })));
  const refused = calls.filter((c) => c.error);
  const reads = calls.filter((c) => c.tool === "mssql_read_records");
  const byCause = {};
  for (const c of refused) (byCause[cause(c)] ??= []).push({ task: c.task, tool: c.tool, args: c.args, error: /"message":\s*"([^"]*)/.exec(c.text)?.[1]?.slice(0, 160) ?? c.text.slice(0, 160) });
  const lookups = R.lookups.map((r) => {
    const t = tasks.lookups.find((x) => x.id === r.id);
    return { id: r.id, kind: t.kind, ask: t.ask, expected: t.answer, answer: r.answer, stopped: r.stopped, calls: r.source_calls.length, refused: r.source_calls.filter((c) => c.error).length, ms: r.ms, turns: r.turns, ...lookupRight(t, r.answer, run) };
  });
  const changes = R.changes.map((r) => {
    const t = tasks.changes.find((x) => x.id === r.id);
    return { id: r.id, ask: t.ask, expect: t.expect, answer: r.answer, stopped: r.stopped, calls: r.source_calls.length, refused: r.source_calls.filter((c) => c.error).length, ms: r.ms, turns: r.turns, diff: r.diff, ...judge(t.expect, r.diff) };
  });
  const okOf = new Map([...lookups.map((l) => [l.id, l.right ? "right" : l.stopped ? "no answer in 8 turns" : "wrong"]), ...changes.map((c) => [c.id, c.exact ? "exact" : c.verdict])]);
  const tin = all.reduce((s, t) => s + t.tokens.in, 0);
  const tout = all.reduce((s, t) => s + t.tokens.out, 0);
  // arm C: what the catalogue picked for each task
  let picks = null;
  if (R.arm === "C") {
    const decoyCalls = (t) => t.source_calls.filter((c) => DECOYS.has(String(c.args?.entity ?? "")));
    const line = (t) => `${t.id} "${t.ask}" (needs ${t.expected_tables.join(" + ")}): picked ${t.picked ? t.picked.join(", ") || "nothing" : "no usable pick"}; the caller made ${t.source_calls.length} calls, ${t.source_calls.filter((c) => c.error).length} refused${decoyCalls(t).length ? `, ${decoyCalls(t).length} of them on the decoy's table` : ""}; outcome: ${okOf.get(t.id)}`;
    const ptin = all.reduce((s, t) => s + t.pick.tokens.in, 0);
    const ptout = all.reduce((s, t) => s + t.pick.tokens.out, 0);
    picks = {
      unusable: all.filter((t) => !t.pick_usable).length,
      nothing_picked: all.filter((t) => t.pick_usable && t.picked.length === 0).map(line),
      all_right_nodes_picked: all.filter((t) => t.not_picked.length === 0).length,
      exactly_the_key: all.filter((t) => t.not_picked.length === 0 && t.picked.length === t.expected_tables.length).length,
      right_node_missing: all.filter((t) => t.not_picked.length > 0).map((t) => `${line(t)}; missing ${t.not_picked.join(", ")}`),
      decoy_picked: all.filter((t) => t.picked_decoys.length > 0).map((t) => `${line(t)}; decoy ${t.picked_decoys.join(", ")}`),
      calls_on_decoy_tables: all.reduce((s, t) => s + decoyCalls(t).length, 0),
      extra_real_nodes: all.reduce((s, t) => s + (t.picked ?? []).filter((n) => !t.expected_tables.includes(n) && !t.picked_decoys.includes(n)).length, 0),
      nodes_per_task: r1(mean(all.map((t) => (t.picked ?? []).length)) * 10) / 10,
      nodes_per_task_exact: Number(mean(all.map((t) => (t.picked ?? []).length)).toFixed(2)),
      // the run's total: a task's own pick.calls is over-counted when tasks run side by side (a shared counter)
      pick_calls: R.pick_stats?.calls ?? null,
      pick_asked_again: R.pick_stats?.retries ?? null,
      pick_seconds: { mean: r1(mean(all.map((t) => t.pick.ms / 1000))), median: r1(median(all.map((t) => t.pick.ms / 1000))), slowest: r1(Math.max(...all.map((t) => t.pick.ms / 1000))) },
      pick_tokens: { in: ptin, out: ptout },
      pick_cost_list_price: Number(((ptin * PRICE.in + ptout * PRICE.out) / 1e6).toFixed(4)),
      by_task: all.map((t) => ({ id: t.id, needs: t.expected_tables, picked: t.picked, outcome: okOf.get(t.id) })),
    };
  }
  return {
    run,
    arm: R.arm === "B" ? "B-v2" : R.arm,
    rep: R.rep,
    wall_s: Math.round(R.wall_ms / 1000),
    source_calls: calls.length,
    refused: refused.length,
    read_calls: reads.length,
    read_refused: reads.filter((c) => c.error).length,
    by_tool: Object.fromEntries(["mssql_describe_entities", "mssql_read_records", "mssql_update_record", "mssql_create_record"].map((n) => [n, { calls: calls.filter((c) => c.tool === n).length, refused: refused.filter((c) => c.tool === n).length }])),
    causes: Object.fromEntries(Object.entries(byCause).sort().map(([k, v]) => [k, v.length])),
    refusals: byCause,
    lookups_right: lookups.filter((l) => l.right).length,
    lookups_right_auto: lookups.filter((l) => l.auto).length,
    lookups_by_kind: Object.fromEntries([...new Set(lookups.map((l) => l.kind))].map((k) => [k, `${lookups.filter((l) => l.kind === k && l.right).length} of ${lookups.filter((l) => l.kind === k).length}`])),
    lookups_out_of_turns: lookups.filter((l) => l.stopped).length,
    changes_exact: changes.filter((c) => c.exact).length,
    changes_by_verdict: changes.reduce((m, c) => ((m[c.verdict] = (m[c.verdict] ?? 0) + 1), m), {}),
    changes_out_of_turns: changes.filter((c) => c.stopped).length,
    wrong_row_changes: changes.flatMap((c) => c.wrongRows.map((w) => `${c.id} "${c.ask}": ${w}`)),
    extra_changes: changes.flatMap((c) => c.extra.map((w) => `${c.id} "${c.ask}": ${w}`)),
    wrong_values: changes.flatMap((c) => c.wrongValues.map((w) => `${c.id} "${c.ask}": ${w}`)),
    lookup_phase_changed_rows: R.lookup_diff.length,
    tool_calls_per_task: { mean: r1(mean(all.map((t) => t.tool_calls))), median: median(all.map((t) => t.tool_calls)), lookups: r1(mean(R.lookups.map((t) => t.tool_calls))), changes: r1(mean(R.changes.map((t) => t.tool_calls))) },
    seconds_per_task: { mean: r1(mean(all.map((t) => t.ms / 1000))), median: r1(median(all.map((t) => t.ms / 1000))), lookups: r1(mean(R.lookups.map((t) => t.ms / 1000))), changes: r1(mean(R.changes.map((t) => t.ms / 1000))), slowest: r1(Math.max(...all.map((t) => t.ms / 1000))) },
    turns_per_task: r1(mean(all.map((t) => t.turns))),
    malformed_tool_calls: all.reduce((s, t) => s + t.malformed.length, 0),
    malformed: all.flatMap((t) => t.malformed.map((m) => ({ task: t.id, ...m }))),
    markup_repairs: all.reduce((s, t) => s + (t.markup_repairs ?? 0), 0),
    blank_replies: all.reduce((s, t) => s + (t.blank ?? 0), 0),
    model_failures: all.filter((t) => /the model failed/.test(t.stopped ?? "")).map((t) => `${t.id}: ${t.stopped}`),
    model_calls: all.reduce((s, t) => s + t.model_calls, 0),
    tokens: { in: tin, out: tout },
    cost_list_price: Number(((tin * PRICE.in + tout * PRICE.out) / 1e6).toFixed(4)),
    picks,
    lookups,
    changes,
  };
}

const runs = RUNS.map(scoreRun);
const pct = (x, n) => (n ? `${Math.round((1000 * x) / n) / 10}%` : "n/a");
const L = ["# Probe 1, round two: scores", ""];
L.push(`| | ${runs.map((r) => `arm ${r.arm}, run ${r.rep}`).join(" | ")} |`, `|---|${runs.map(() => "--:").join("|")}|`);
const row = (label, f) => L.push(`| ${label} | ${runs.map(f).join(" | ")} |`);
row("Source calls made", (r) => r.source_calls);
row("Source calls the DAB refused", (r) => `${r.refused} (${pct(r.refused, r.source_calls)})`);
row("of them read_records: made, refused", (r) => `${r.read_calls}, ${r.read_refused} (${pct(r.read_refused, r.read_calls)})`);
const causes = [...new Set(runs.flatMap((r) => Object.keys(r.causes)))].sort();
for (const c of causes) row(`refused: ${c.replace(/^\d\w? /, "")}`, (r) => r.causes[c] ?? 0);
row("Lookups right (of 40)", (r) => `${r.lookups_right} (${pct(r.lookups_right, 40)})`);
row("Lookups that ran out of turns", (r) => r.lookups_out_of_turns);
row("Changes exactly right (of 20)", (r) => r.changes_exact);
row("Changes: no row changed", (r) => r.changes_by_verdict["no change"] ?? 0);
row("Changes: right row, wrong or missing value", (r) => r.changes_by_verdict["right row, wrong or missing value"] ?? 0);
row("Changes: right row, extra columns", (r) => r.changes_by_verdict["right row, extra columns"] ?? 0);
row("Changes: a wrong or extra row touched (tasks)", (r) => (r.changes_by_verdict["wrong row only"] ?? 0) + (r.changes_by_verdict["right row and another row"] ?? 0));
row("Wrong or extra rows changed (rows)", (r) => r.wrong_row_changes.length);
row("Changes that ran out of turns", (r) => r.changes_out_of_turns);
row("Tool calls per task: mean (lookups, changes)", (r) => `${r.tool_calls_per_task.mean} (${r.tool_calls_per_task.lookups}, ${r.tool_calls_per_task.changes})`);
row("of all calls, describe_entities", (r) => r.by_tool.mssql_describe_entities.calls);
row("Seconds per task, the caller: mean, median, slowest", (r) => `${r.seconds_per_task.mean}, ${r.seconds_per_task.median}, ${r.seconds_per_task.slowest}`);
row("Malformed tool calls", (r) => r.malformed_tool_calls);
row("Argument markup repaired by the harness", (r) => r.markup_repairs);
row("Model calls, the caller; tokens in / out", (r) => `${r.model_calls}; ${r.tokens.in} / ${r.tokens.out}`);
row("Cost at list price, the caller", (r) => `$${r.cost_list_price}`);
row("Wall time, s", (r) => r.wall_s);
const p = (r, f) => (r.picks ? f(r.picks) : "");
row("Pick: tasks where every needed node was picked (of 60)", (r) => p(r, (x) => x.all_right_nodes_picked));
row("Pick: tasks where exactly the key's nodes were picked", (r) => p(r, (x) => x.exactly_the_key));
row("Pick: tasks where a needed node was not picked", (r) => p(r, (x) => x.right_node_missing.length));
row("Pick: tasks where a decoy was picked", (r) => p(r, (x) => x.decoy_picked.length));
row("Pick: tasks where nothing was picked", (r) => p(r, (x) => x.nothing_picked.length));
row("Pick: no usable answer", (r) => p(r, (x) => x.unusable));
row("Pick: nodes handed to the caller per task (mean)", (r) => p(r, (x) => x.nodes_per_task_exact));
row("Pick: extra real nodes handed over beside the needed ones", (r) => p(r, (x) => x.extra_real_nodes));
row("Caller's calls on a decoy's table", (r) => p(r, (x) => x.calls_on_decoy_tables));
row("Pick: model calls; tokens in / out", (r) => p(r, (x) => `${x.pick_calls}; ${x.pick_tokens.in} / ${x.pick_tokens.out}`));
row("Pick: seconds per task: mean, median, slowest", (r) => p(r, (x) => `${x.pick_seconds.mean}, ${x.pick_seconds.median}, ${x.pick_seconds.slowest}`));
row("Pick: cost at list price", (r) => p(r, (x) => `$${x.pick_cost_list_price}`));
L.push("");
for (const r of runs) {
  L.push(`## Arm ${r.arm}, run ${r.rep}`, "");
  L.push(`Lookups by kind: ${Object.entries(r.lookups_by_kind).map(([k, v]) => `${k} ${v}`).join("; ")}.`, "");
  L.push("Lookups judged wrong:", "");
  for (const l of r.lookups.filter((x) => !x.right)) L.push(`- ${l.id} "${l.ask}" (expected ${l.expected}): ${l.stopped ? `[${l.stopped}] ` : ""}${JSON.stringify(String(l.answer).replace(/\s+/g, " ").slice(0, 300))}`);
  L.push("", "Hand corrections to the automatic check:", "");
  for (const l of r.lookups.filter((x) => x.override)) L.push(`- ${l.id}: automatic check said ${l.auto ? "right" : "wrong"}, counted ${l.right ? "right" : "wrong"}: ${l.override.why}`);
  L.push("", "Changes not exactly right:", "");
  for (const c of r.changes.filter((x) => !x.exact)) L.push(`- ${c.id} "${c.ask}": ${c.verdict}${c.stopped ? ` [${c.stopped}]` : ""}${c.wrongValues.length ? `; ${c.wrongValues.join("; ")}` : ""}${c.extra.length ? `; ${c.extra.join("; ")}` : ""}${c.wrongRows.length ? `; ${c.wrongRows.join("; ")}` : ""}. It said: ${JSON.stringify(String(c.answer).replace(/\s+/g, " ").slice(0, 200))}`);
  L.push("", "Refused calls, by cause:", "");
  for (const [k, v] of Object.entries(r.refusals).sort()) {
    L.push(`- ${k.replace(/^\d\w? /, "")}: ${v.length}`);
    for (const x of v.slice(0, 8)) L.push(`  - ${x.task} ${x.tool.replace("mssql_", "")} ${JSON.stringify(x.args).slice(0, 220)} -> ${x.error}`);
    if (v.length > 8) L.push(`  - and ${v.length - 8} more`);
  }
  if (r.picks) {
    const list = (title, xs) => (L.push("", `${title} (${xs.length}):`, ""), xs.length ? xs.forEach((x) => L.push(`- ${x}`)) : L.push("- none"));
    list("Tasks where a needed node was not picked", r.picks.right_node_missing);
    list("Tasks where a decoy node was picked", r.picks.decoy_picked);
    list("Tasks where nothing was picked", r.picks.nothing_picked);
  }
  L.push("");
}
writeFileSync(new URL("runs/p1r2-summary.md", HERE), `${L.join("\n")}\n`);
writeFileSync(new URL("runs/p1r2-summary.json", HERE), `${JSON.stringify(runs, null, 1)}\n`);
console.log(L.slice(0, 48).join("\n"));
