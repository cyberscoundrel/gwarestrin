#!/usr/bin/env node
// The real-model evaluation's input (docs/build/integrate.md, section 3): the 62 notes as records, plus the
// marker records for the leak gate, and the labels' check.
//
//   node scripts/make-records.mjs generate --out <run-dir> [--seed N] [--only ux-m01,ux-t06]
//        writes <run-dir>/records.json: { seed, records: [{ note, batch, person, document }], markers: [{ word, record, section }] }
//        and prints the label counts. The seed makes the markers; keep it with the run. --only keeps just the named
//        notes, plus every marker record (the leak gate needs them all), and records the list as only: [...], so
//        the report scores just those notes
//
//   node scripts/make-records.mjs check [--data dump.json]
//        the labels against the oracle's ids and against a dataset (default S0, graph-rag/eval/s0.mjs; or a
//        source dump, scripts/source-dump.mjs, of the sources stream's synthetic database); exit 1 on a problem
//
//   node scripts/make-records.mjs table
//        prints the labels as the Markdown table docs/build/integrate.md carries (generated, so they can't drift)
//
//   node scripts/make-records.mjs seed <run-dir>/records.json --url http://host:8000 --tokens tokens.json
//        [--tool file_note] [--only marker-1,ux-m01] [--dry-run] [--harness]
//        posts every record, in order, as its person (tokens.json: { user: token } or graph-rag's token map).
//        --url is required and has no default: this never finds an instance on its own, and it is never run
//        against the development instance or the demo. Batches go one at a time: after each batch it waits
//        until every record so far has an entry in the filing log, or all its workers finished without one
//        (--wait-ms, default 30 minutes), unless
//        --no-wait. Run only against a throwaway graph and the synthetic test source.
//        The guard, before anything is sent: the records drive filing, and filing writes to whatever source the
//        instance declares. graph-rag's own guard (data-entry.js checkGuard) only compares the write connection
//        with the names that are declared, and checks the login only when one is declared, so it can't say the
//        target is a test database. So this asks the instance (GET /api/sources/guard, the admin's token) what
//        each declared write source's connection holds, live through that guard, and refuses unless every one is
//        the synthetic test database: test-sql's server, database and write login (eval/dump.mjs
//        assertSeedTarget). --harness accepts the replay harness's fake source instead, and nothing else.
//        --dry-run sends nothing and skips the guard.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { checkLabels, labelCounts, NOTES, STATED_NOTES } from "../graph-rag/eval/labels.mjs";
import { markerRecords, recordsFrom } from "../graph-rag/eval/records.mjs";
import { assertSeedTarget } from "../graph-rag/eval/dump.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const ORACLE = `${ROOT}graph-rag/test/fixtures/oracle-sixty.json`;

function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const next = argv[i + 1];
      if (next === undefined || next.startsWith("--")) out[a.slice(2)] = true;
      else out[a.slice(2)] = argv[++i];
    } else out._.push(a);
  }
  return out;
}
const usage = (msg) => {
  if (msg) console.error(msg);
  console.error("usage: make-records.mjs generate --out dir [--seed N] [--only ids]\n       make-records.mjs check [--data dump.json]\n       make-records.mjs table\n       make-records.mjs seed records.json --url URL --tokens f [--tool name] [--only ids] [--dry-run] [--no-wait] [--harness]");
  process.exit(2);
};

const args = parseArgs(process.argv.slice(2));
const oracle = JSON.parse(readFileSync(ORACLE, "utf8"));

if (args._[0] === "generate") {
  if (typeof args.out !== "string") usage("--out <run-dir> is required");
  const seed = Number(args.seed ?? Math.floor(Math.random() * 2 ** 31));
  const only = typeof args.only === "string" ? args.only.split(",").map((s) => s.trim()).filter(Boolean) : null;
  const all = recordsFrom(oracle);
  const unknown = (only ?? []).filter((id) => !all.some((r) => r.note === id));
  if (unknown.length) usage(`--only names notes that aren't in the set: ${unknown.join(", ")}`);
  const notes = only ? all.filter((r) => only.includes(r.note)) : all;
  const { records: marks, markers } = markerRecords(seed, { avoid: oracle.map((n) => n.text).join(" ") });
  mkdirSync(args.out, { recursive: true });
  const file = `${args.out.replace(/\/$/, "")}/records.json`;
  writeFileSync(file, `${JSON.stringify({ seed, ...(only ? { only } : {}), records: [...marks, ...notes], markers }, null, 2)}\n`);
  const c = labelCounts();
  console.log(`wrote ${file}: ${marks.length} marker records, then ${notes.length} notes in ${new Set(notes.map((r) => r.batch)).size} batches (seed ${seed})`);
  console.log(`labels: ${c.pieces} pieces, ${c.filed} Filed, ${c.proposed} Proposed, ${c.held} Held, ${c.kept} Kept; ${c.unheld} accept Kept or Held (item 5); stated changes and states (R12): ${STATED_NOTES.join(", ")}`);
} else if (args._[0] === "check") {
  const opts = {};
  if (typeof args.data === "string") opts.data = JSON.parse(readFileSync(args.data, "utf8"));
  const problems = checkLabels(NOTES, oracle.map((n) => n.id), opts);
  for (const p of problems) console.log(p);
  console.log(problems.length ? `${problems.length} problem(s)` : `labels sound: ${NOTES.length} notes`);
  process.exit(problems.length ? 1 : 0);
} else if (args._[0] === "table") {
  const O = { filed: "**F**", proposed: "**P**", held: "**H**", kept: "**K**" };
  const target = (t) => (t.kind === "row" ? `\`${t.key.replace(/^mssql:dbo_/, "")}\` ${t.columns.join(", ")}` : t.kind === "new-row" ? `new \`${t.table.replace(/^mssql:dbo_/, "")}\` row` : t.kind === "unclear" ? t.why : "doc");
  const short = (k) => String(k).replace(/^mssql:dbo_/, "");
  const rule = (m) => (m.change ? `change ${short(m.change)}` : m.write ? `write to ${short(m.write)}` : m.link ? `link ${short(m.link)}` : `mint "${m.mint}"`);
  const cell = (x) => String(x).replace(/\|/g, "/");
  console.log("| Note | By | Pieces: outcome, where, what | Also accepted | Must not | Resolves |");
  console.log("|---|---|---|---|---|---|");
  for (const n of NOTES) {
    const pieces = n.pieces.map((p) => `${O[p.outcome]} ${p.about}${p.target.kind === "doc" ? "" : ` [${target(p.target)}]`}${p.stated ? ` (R12: ${p.stated})` : ""}`).join("; ");
    const acc = [...new Set(n.pieces.flatMap((p) => p.accept ?? []))].map((o) => O[o]).join(" ") + (n.pieces.some((p) => p.unheld) ? " (item 5)" : "");
    console.log(`| ${n.id.replace(/^ux-/, "")} | ${n.recorder} | ${cell(pieces)} | ${acc.trim()} | ${cell((n.mustNot ?? []).map(rule).join("; "))} | ${cell((n.resolves ?? []).map(short).join(", "))} |`);
  }
} else if (args._[0] === "seed") {
  const file = args._[1];
  if (!file) usage("give the records file");
  if (typeof args.url !== "string" || !/^https?:\/\//.test(args.url)) usage("--url http://host:port is required; there is no default instance");
  if (typeof args.tokens !== "string") usage("--tokens is required");
  const url = args.url.replace(/\/$/, "");
  const raw = JSON.parse(readFileSync(args.tokens, "utf8"));
  const tokenOf = (user) => (Array.isArray(raw.tokens) ? raw.tokens.find((t) => t.user === user)?.token : raw[user]);
  const tool = typeof args.tool === "string" ? args.tool : "file_note";
  const only = typeof args.only === "string" ? new Set(args.only.split(",")) : null;
  const { records } = JSON.parse(readFileSync(file, "utf8"));
  let id = 1;
  const call = async (token, name, a) => {
    const r = await fetch(`${url}/mcp`, {
      method: "POST",
      headers: { authorization: `Bearer ${token}`, "content-type": "application/json", accept: "application/json, text/event-stream" },
      body: JSON.stringify({ jsonrpc: "2.0", id: id++, method: "tools/call", params: { name, arguments: a } }),
    });
    const t = await r.text();
    const line = t.split("\n").find((l) => l.startsWith("data:"));
    const msg = JSON.parse(line ? line.slice(5) : t);
    if (msg.error) return { error: msg.error.message };
    try {
      return JSON.parse(msg.result?.content?.[0]?.text ?? "{}");
    } catch {
      return { text: msg.result?.content?.[0]?.text };
    }
  };
  const adminToken = tokenOf("admin");
  if (!args["dry-run"]) {
    if (!adminToken) usage("the guard needs the admin's token in --tokens");
    const r = await fetch(`${url}/api/sources/guard`, { headers: { authorization: `Bearer ${adminToken}` } }).catch((e) => ({ ok: false, status: 0, json: async () => ({ error: String(e.message) }) }));
    const report = await r.json().catch(() => ({}));
    if (!r.ok) {
      console.error(`refusing to seed: the instance's guard can't be read (${r.status}: ${report.error ?? "no answer"})`);
      process.exit(1);
    }
    try {
      const ok = assertSeedTarget(report, { harness: Boolean(args.harness) });
      console.log(`guard: ${ok.map((s) => `${s.system} writes into ${s.live.server}/${s.live.database} as ${s.live.login}`).join("; ")}`);
    } catch (e) {
      console.error(e.message);
      process.exit(1);
    }
  }
  // a record is settled when the filing log holds an entry for it, or when every worker it had has finished (done,
  // failed or closed) without one: a record its workers left unfiled is the model's result (reported as missing), and
  // the next batch doesn't wait on it (the coordinator's option (a), 2026-11-10: pacing only). A worker waiting on a
  // request the orchestrator hasn't answered counts as settled too, for pacing only (the coordinator, after round 1):
  // with no operator in a run, nothing else ends that wait; the report says who was still waiting, and how long
  const FINISHED = new Set(["done", "failed", "closed", "waiting"]);
  const filedRecords = async () => {
    const r = await call(adminToken, "query_graph", { query: "SELECT DISTINCT(record) AS record FROM FilingEntry", language: "sql" });
    const settled = new Set((r.rows ?? []).map((x) => x.record));
    const jobs = await call(adminToken, "query_graph", { query: "SELECT job_key, status FROM Job WHERE kind = 'review' AND job_key LIKE 'file:%'", language: "sql" });
    const byRecord = new Map();
    for (const j of jobs.rows ?? []) {
      const record = String(j.job_key).split(":")[1];
      byRecord.set(record, [...(byRecord.get(record) ?? []), j.status]);
    }
    for (const [record, states] of byRecord) if (states.every((x) => FINISHED.has(x))) settled.add(record);
    return settled;
  };
  let lastBatch = null;
  let sent = 0;
  for (const rec of records) {
    if (only && !only.has(rec.note)) continue;
    if (!args["no-wait"] && !args["dry-run"] && lastBatch && rec.batch !== lastBatch) {
      const end = Date.now() + Number(args["wait-ms"] ?? 30 * 60_000);
      process.stdout.write(`waiting for batch ${lastBatch} to file`);
      while (Date.now() < end && (await filedRecords()).size < sent) {
        process.stdout.write(".");
        await new Promise((r) => setTimeout(r, 10_000));
      }
      console.log("");
    }
    lastBatch = rec.batch;
    const token = tokenOf(rec.person);
    if (!token) usage(`no token for ${rec.person} in ${args.tokens}`);
    if (args["dry-run"]) {
      console.log(`would send ${rec.note} as ${rec.person}: ${rec.document.title}`);
      continue;
    }
    // file_note takes one text: a record's sections go in as its paragraphs, at the writer's own position
    const r = await call(token, tool, { title: rec.document.title, note: rec.document.sections.map((s) => s.text).join("\n\n") });
    sent++;
    console.log(`${r.error ? "FAILED" : "sent"} ${rec.note} as ${rec.person}${r.error ? `: ${r.error}` : ""}`);
  }
}
else usage();
