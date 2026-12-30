#!/usr/bin/env node
// One run of the write pipeline (an experiment), end to end, against one graph-rag and the synthetic test database:
// the records generated as the filing evaluation generates them, the source dumped before and after, every record
// filed by pipeline.mjs, and the run scored by the evaluation's own scorer (score.mjs). Started by pipeline/run.sh,
// never by hand.
//
//   node graph-rag/eval/pipeline/run.mjs --graph URL --tokens tokens.json --dab-read URL --dab-write URL --run-dir DIR
//        --models fake | --models real   [--run 1] [--seed 42] [--only ux-m01,ux-t06] [--concurrency 4]
//
// --models real: one model, by name. The model is the litellm alias in PIPE_MODEL, and this refuses to start on any
// other than glm-5.3-flash (the user's instruction for the experiment: no other chat or decision model anywhere,
// the split included). It is reached through the evaluation's own litellm (PIPE_LITELLM_URL, PIPE_LITELLM_KEY: the
// run's own key, made by run.sh); the OpenRouter key is never in this process.
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { sourceConnection } from "../../src/data-entry.js";
import { testDeclaration, TEST_SHAPES } from "../../src/sources.js";
import { COMMIT, MAP, POSITIONS } from "../s0.mjs";
import { fakePolicy } from "./fakes.mjs";
import { realGraph } from "./graph.mjs";
import { chatClient, fakeClient, newStats } from "./llm.mjs";
import { loadTables, newContext, runQueue } from "./pipeline.mjs";
import { proposalStore, rightsOf } from "./proposals.mjs";
import { scoreRun } from "./score.mjs";

export const ONLY_MODEL = "glm-5.3-flash";
const REPO = fileURLToPath(new URL("../../../", import.meta.url));
const args = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1] && !all[i + 1].startsWith("--") ? all[i + 1] : true]] : acc), []));
const need = (k) => {
  if (typeof args[k] !== "string") {
    console.error(`--${k} is required (see the header)`);
    process.exit(2);
  }
  return args[k];
};
const GRAPH = need("graph").replace(/\/$/, "");
const RUN_DIR = need("run-dir").replace(/\/$/, "");
const DAB_READ = need("dab-read");
const DAB_WRITE = need("dab-write");
const MODE = need("models");
const RUN = Number(args.run ?? 1);
const SEED = Number(args.seed ?? 42);
const CONCURRENCY = Number(args.concurrency ?? 4);
mkdirSync(RUN_DIR, { recursive: true });

const SECRETS = Object.entries(process.env).filter(([k, v]) => /KEY|TOKEN|SECRET|PASSWORD/i.test(k) && String(v ?? "").length >= 12).map(([, v]) => String(v));
const scrub = (line) => SECRETS.reduce((s, k) => s.split(k).join("[key removed]"), line);
const logFile = `${RUN_DIR}/pipeline.log`;
const log = (event) => appendFileSync(logFile, `${scrub(JSON.stringify({ at: new Date().toISOString(), ...event }))}\n`);
const say = (s) => {
  console.log(s);
  log({ say: s });
};
const node = (script, argv) =>
  new Promise((resolve) => {
    const p = spawn(process.execPath, [`${REPO}${script}`, ...argv], { stdio: ["ignore", "pipe", "pipe"] });
    let out = "";
    p.stdout.on("data", (d) => (out += d));
    p.stderr.on("data", (d) => (out += d));
    p.on("close", (code) => resolve({ code, out }));
  });

// ---- the model: one, by name ----
let clients;
let model = "fake";
if (MODE === "real") {
  model = process.env.PIPE_MODEL ?? "";
  if (model !== ONLY_MODEL) {
    console.error(`refusing to start: the pipeline runs on ${ONLY_MODEL} only, not "${model}"`);
    process.exit(2);
  }
  const base = { baseUrl: process.env.PIPE_LITELLM_URL, apiKey: process.env.PIPE_LITELLM_KEY, model, maxTokens: Number(process.env.PIPE_MAX_TOKENS ?? 16384), responseFormat: process.env.PIPE_RESPONSE_FORMAT ?? "json_object" };
  const r = await fetch(`${String(base.baseUrl).replace(/\/$/, "")}/models`, { headers: { authorization: `Bearer ${base.apiKey}` } });
  if (!r.ok) throw new Error(`litellm's model list: ${r.status}`);
  if (!((await r.json()).data ?? []).some((m) => m.id === model)) throw new Error(`${model} is not in the committed litellm configuration`);
  const c = chatClient(base);
  clients = { split: c, A: c, B: c };
} else if (MODE === "fake") {
  const c = fakeClient(fakePolicy(typeof args.variant === "string" ? args.variant : "plain"));
  clients = { split: c, A: c, B: fakeClient(fakePolicy(typeof args["variant-b"] === "string" ? args["variant-b"] : "plain")) };
} else {
  console.error("--models fake or --models real");
  process.exit(2);
}

const t0 = Date.now();
say(`pipeline run ${RUN}: ${MODE} model${MODE === "real" ? ` ${model} through the evaluation's litellm` : ""}, graph-rag ${GRAPH}, seed ${SEED}`);

// 1. the records (the filing evaluation's own generator), and the source before anything happens
const gen = await node("scripts/make-records.mjs", ["generate", "--out", RUN_DIR, "--seed", String(SEED), ...(typeof args.only === "string" ? ["--only", args.only] : [])]);
if (gen.code) throw new Error(`records: ${gen.out}`);
const { records } = JSON.parse(readFileSync(`${RUN_DIR}/records.json`, "utf8"));
const dumpArgs = ["--read-url", DAB_READ, "--identity-url", DAB_WRITE, "--expect-server", "gwsynth-sql", "--expect-database", "GwSynthMfg"];
const before = await node("scripts/source-dump.mjs", [...dumpArgs, "--out", `${RUN_DIR}/before.json`]);
if (before.code) throw new Error(`the before dump refused or failed: ${before.out}`);
say(before.out.trim().split("\n").at(-1));

// 2. the graph: graph-rag up, its worker pool off, the stub class tree
const tokenMap = JSON.parse(readFileSync(need("tokens"), "utf8"));
const graph = realGraph({ url: GRAPH, tokenMap, log });
const setup = await graph.setup();
say(`graph: ${setup.classes} classes after the stub discovery (run ${setup.run}); worker pool off`);

// 3. the source, the proposal store, the writer's rights (the stand-in)
const decl = testDeclaration({ read: DAB_READ, write: DAB_WRITE });
const read = sourceConnection(decl, "read");
const write = sourceConnection(decl, "write");
const stats = newStats();
const ctx = newContext({
  clients,
  stats,
  log,
  seed: SEED * 1000 + RUN,
  // --split-guard: the split fix made after runs P-1 and P-2 (pipeline.mjs fileRecord); off, a run is as those were
  splitGuard: args["split-guard"] === true,
  shapes: TEST_SHAPES,
  write,
  store: proposalStore({ file: `${RUN_DIR}/proposals.jsonl` }),
  rights: (p) => rightsOf({ position: p.writer.position, table: p.table, action: p.action, columns: Object.keys(p.fields) }, { map: MAP, positions: POSITIONS, commit: COMMIT, shapes: TEST_SHAPES }),
  graph,
  classes: graph.classes,
});
ctx.tables = await loadTables(read, TEST_SHAPES);
ctx.reload = async (t) => Object.assign(ctx.tables, await loadTables(read, TEST_SHAPES, [t]));
say(`source: ${Object.entries(ctx.tables).map(([t, v]) => `${t.replace(/^dbo_/, "")} ${v.rows.length}`).join(", ")}`);

// 4. the queue
const filingStart = Date.now();
await runQueue(ctx, records, { concurrency: CONCURRENCY });
const filingMs = Date.now() - filingStart;
say(`filed ${records.length} records in ${Math.round(filingMs / 1000)} s: ${stats.calls} model calls, ${ctx.entries.length} entries, ${ctx.questions.length} questions`);

// 5. the source after, what the run recorded, and the score
const after = await node("scripts/source-dump.mjs", [...dumpArgs, "--out", `${RUN_DIR}/after.json`]);
if (after.code) throw new Error(`the after dump refused or failed: ${after.out}`);
const out = (name, v) => writeFileSync(`${RUN_DIR}/${name}`, `${JSON.stringify(v, null, 2)}\n`);
out("entries.json", ctx.entries);
out("questions.json", ctx.questions);
out("splits.json", ctx.splits);
out("disagreements.json", ctx.disagreements);
out("form-errors.json", ctx.formErrors);
out("created.json", ctx.created);
out("graph-errors.json", graph.errors);
out("proposals.json", ctx.store.list());
out("usage.json", { run: RUN, seed: SEED, models: MODE, model, records: records.length, concurrency: CONCURRENCY, split_guard: Boolean(ctx.splitGuard), filing_ms: filingMs, total_ms: Date.now() - t0, stats });
const result = await scoreRun({ dir: RUN_DIR, query: graph.sql, run: RUN, labels: "r19" });
say(result.line);
process.exit(0);
