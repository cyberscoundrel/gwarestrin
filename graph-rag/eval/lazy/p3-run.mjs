#!/usr/bin/env node
// Probe 3: do reads return the right source nodes? 12 real source nodes (source-nodes.txt) among 102 decoys
// (decoy-nodes.txt), 60 questions with a known answering table or pair and 15 that no source answers
// (p3-questions.json), all frozen before the first run.
//
//   node p3-run.mjs --embed full [--rep 1] [--no-choose]
//
// (a) embedding search over the node texts with the project's embedding model (litellm alias embed-minilm,
//     sentence-transformers/all-minilm-l6-v2), top 3 by cosine similarity;
// (b) embedding top 10, then one GLM 5.3 Flash call that chooses from those ten, and may choose none.
// --embed says which text of a node is embedded: "full" (the whole node, the untuned method), or a tuned variant
// reported apart: "holds" (the Holds paragraph alone), "head" (name and Holds paragraph).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { ask, chatClient, newStats } from "../pipeline/llm.mjs";
import { HERE, args, env, jsonl, parseNodes, pool } from "./lib.mjs";

const a = args();
const VARIANT = String(a.embed ?? "full");
const REP = String(a.rep ?? "1");
const E = env();
const OUT = new URL(`runs/p3-${a.from === "all" ? "all114" : VARIANT}-${REP}/`, HERE);
mkdirSync(OUT, { recursive: true });
const log = jsonl(new URL("calls.jsonl", OUT).pathname);

const real = parseNodes("source-nodes.txt").map((n) => ({ ...n, real: true }));
const decoys = parseNodes("decoy-nodes.txt").map((n) => ({ ...n, real: false }));
const nodes = [...real, ...decoys];
const Q = JSON.parse(readFileSync(new URL("p3-questions.json", HERE), "utf8"));
const questions = [...Q.answerable.map((q) => ({ ...q, answerable: true })), ...Q.none.map((q) => ({ ...q, tables: [], answerable: false }))];
const textOf = (n) => (VARIANT === "full" ? n.text : VARIANT === "holds" ? n.holds : VARIANT === "head" ? `${n.name.replace(/_/g, " ")}. ${n.holds}` : (() => { throw new Error(`--embed full, holds or head, not ${VARIANT}`); })());

async function embed(texts) {
  const out = [];
  for (let i = 0; i < texts.length; i += 32) {
    const batch = texts.slice(i, i + 32);
    let res;
    for (let attempt = 0; attempt < 4; attempt++) {
      res = await fetch(`${E.litellm}/embeddings`, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${E.key}` }, body: JSON.stringify({ model: E.embedModel, input: batch }), signal: AbortSignal.timeout(120_000) });
      if (res.status !== 429 && res.status < 500) break;
      await new Promise((r) => setTimeout(r, 2000 * 2 ** attempt));
    }
    const body = await res.text();
    if (!res.ok) throw new Error(`embeddings: ${res.status} ${body.slice(0, 300)}`);
    const j = JSON.parse(body);
    const vs = j.data.sort((x, y) => x.index - y.index).map((d) => d.embedding);
    if (vs.length !== batch.length) throw new Error(`embeddings: ${vs.length} vectors for ${batch.length} texts`);
    out.push(...vs);
    log({ step: "embed", texts: batch.length, usage: j.usage ?? null, model: j.model ?? null });
  }
  return out;
}
const cos = (x, y) => {
  let d = 0, nx = 0, ny = 0;
  for (let i = 0; i < x.length; i++) (d += x[i] * y[i]), (nx += x[i] * x[i]), (ny += y[i] * y[i]);
  return d / Math.sqrt(nx * ny);
};

const t0 = Date.now();
const nodeVecs = await embed(nodes.map(textOf));
const qVecs = await embed(questions.map((q) => q.ask));
const embedMs = Date.now() - t0;
console.log(`probe 3 (${VARIANT}): ${nodes.length} nodes (${real.length} real), ${questions.length} questions embedded in ${embedMs} ms, ${nodeVecs[0].length} dimensions`);
const ranked = questions.map((q, i) => {
  const sims = nodes.map((n, k) => ({ name: n.name, real: n.real, sim: Number(cos(qVecs[i], nodeVecs[k]).toFixed(4)) })).sort((x, y) => y.sim - x.sim);
  // where each expected table sits in the whole ranking (1 is nearest)
  const rank = Object.fromEntries(q.tables.map((t) => [t, sims.findIndex((s) => s.real && s.name === t) + 1]));
  return { id: q.id, ask: q.ask, tables: q.tables, answerable: q.answerable, top10: sims.slice(0, 10), rank };
});

// ---- (b): one GLM call choosing from the ten ----
const SYSTEM = `You are the read side of a machine shop's knowledge graph. Someone asked a question. The graph does not hold the rows of the shop's ERP database: it holds one source node per table, which says what the table holds and how to query it, so that the asker can query the table themselves.

${a.from === "all" ? "Below is every source node the graph holds, each with what its table holds." : "Below are the ten source nodes an embedding search found nearest to the question."} Choose the node or nodes whose table holds the answer.
- Choose two (or more) when the answer needs more than one table: for example a name that is in one table and the rows that point at it by a code in another.
- Choose none when no table's columns hold the answer: a reason, an opinion, a plan, something somebody said or agreed, or anything else that would live in a note. Do not choose a table only because it is about the same subject.

Answer with one JSON object and nothing else: {"sources": ["<node name>", "<node name>"]}, with an empty list for none.`;
const byName = new Map(nodes.map((n) => [n.name, n]));
const stats = newStats();
let chooseMs = 0;
if (!a["no-choose"]) {
  const client = chatClient({ baseUrl: E.litellm, apiKey: E.key, model: E.model, maxTokens: 16384 });
  const t1 = Date.now();
  // --from all (a diagnostic, not one of the probe's two methods): no embedding search; the one call chooses from
  // every node, each shown by its name and Holds paragraph only, in one fixed shuffled order
  const everyNode = (() => {
    let s = 20261117;
    const rand = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
    const xs = nodes.map((n) => n.name);
    for (let i = xs.length - 1; i > 0; i--) {
      const k = Math.floor(rand() * (i + 1));
      [xs[i], xs[k]] = [xs[k], xs[i]];
    }
    return xs;
  })();
  await pool(ranked, Number(a.conc ?? 6), async (r) => {
    const names = a.from === "all" ? everyNode : r.top10.map((s) => s.name);
    const user =
      a.from === "all"
        ? `The question: ${JSON.stringify(r.ask)}\n\nSOURCE NODES (all ${names.length}; each with what its table holds)\n\n${names.map((n) => `=== ${n} ===\nHolds: ${byName.get(n).holds}`).join("\n\n")}`
        : `The question: ${JSON.stringify(r.ask)}\n\nSOURCE NODES (the ten nearest)\n\n${names.map((n) => byName.get(n).text).join("\n\n")}`;
    const check = (v) => (!Array.isArray(v.sources) ? ['"sources" must be a list'] : v.sources.filter((s) => !names.includes(s)).map((s) => `"${s}" is not one of the nodes`));
    const c0 = stats.calls;
    const ans = await ask({ client, prompt: { system: SYSTEM, user, check, meta: { step: "choose" } }, stats, log: (e) => log({ question: r.id, ...e }), where: {} });
    r.chosen = ans.ok ? [...new Set(ans.value.sources)] : null;
    r.calls = stats.calls - c0;
    console.log(`  ${r.id} ${r.tables.join("+") || "(none)"} -> top3 ${names.slice(0, 3).join(", ")} | chose ${r.chosen ? r.chosen.join(", ") || "(none)" : "NO USABLE ANSWER"}`);
  });
  chooseMs = Date.now() - t1;
}
writeFileSync(new URL("results.json", OUT), JSON.stringify({ variant: VARIANT, rep: REP, model: E.model, embed_model: E.embedModel, nodes: nodes.length, real: real.length, embed_ms: embedMs, choose_ms: chooseMs, stats, questions: ranked }, null, 1));
writeFileSync(new URL("vectors.json", OUT), JSON.stringify({ nodes: nodes.map((n, i) => ({ name: n.name, v: nodeVecs[i].map((x) => Math.round(x * 1e5) / 1e5) })), questions: questions.map((q, i) => ({ id: q.id, v: qVecs[i].map((x) => Math.round(x * 1e5) / 1e5) })) }));
console.log(`done -> ${OUT.pathname}`);
