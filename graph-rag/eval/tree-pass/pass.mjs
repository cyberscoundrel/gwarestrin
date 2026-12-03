#!/usr/bin/env node
// The pass: one GLM 5.3 Flash call per graph per arm per repeat, the whole tree at once, JSON out. Proposals are not
// applied. Run with the user's model env file passed by path to node (--env-file). Writes out/passes.jsonl (one line
// per call, kept across restarts) and prints the spend. --plan prints the prompts' sizes only; --show G A writes the
// user message of graph G, arm A to stdout.
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { GRAPHS, SYSTEM, load, view } from "./build.mjs";

const MODEL = "z-ai/glm-5.3-flash";
const URL_ = "https://openrouter.ai/api/v1/chat/completions";
const OUT = new URL("./out/passes.jsonl", import.meta.url);
const odd = existsSync(new URL("./out/odd.json", import.meta.url)) ? JSON.parse(readFileSync(new URL("./out/odd.json", import.meta.url), "utf8")) : null;
const oddSet = (g) => new Set(Object.values(odd?.[g] ?? {}).flatMap((c) => c.marked));
const L = Object.fromEntries(GRAPHS.map((g) => [g.name, load(g)]));
const user = (g, arm) => view(g, L[g.name], arm, oddSet(g.name));
if (process.argv.includes("--show")) { const [gn, arm] = process.argv.slice(process.argv.indexOf("--show") + 1); process.stdout.write(user(GRAPHS.find((g) => g.name === gn), arm)); process.exit(0); }
const plan = GRAPHS.flatMap((g) => ["bare", "signals", "all"].flatMap((arm) => [1, 2, 3].map((rep) => ({ g, arm, rep }))));
if (process.argv.includes("--plan")) { for (const g of GRAPHS) console.log(g.name, ["bare", "signals", "all"].map((a) => `${a} ${user(g, a).length} chars`).join(", ")); console.log(`calls ${plan.length}; odd marks ${odd ? "loaded" : "MISSING"}`); process.exit(0); }
if (!odd) throw new Error("run odd.mjs first");
const key = process.env.OPENROUTER_API_KEY;
if (!key) throw new Error("no OPENROUTER_API_KEY in the environment (the env file is passed by path)");
const done = new Set(existsSync(OUT) ? readFileSync(OUT, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)).map((r) => `${r.graph}|${r.arm}|${r.rep}`) : []);
const todo = plan.filter((p) => !done.has(`${p.g.name}|${p.arm}|${p.rep}`));
let cost = 0;
let next = 0;
async function call(messages) {
  const body = { model: MODEL, max_tokens: 32768, messages, response_format: { type: "json_object" }, provider: { ignore: ["OpenInference"] }, usage: { include: true } };
  let res = null;
  let last = null;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      res = await fetch(URL_, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${key}` }, body: JSON.stringify(body), signal: AbortSignal.timeout(600_000) });
      if (res.status !== 429 && res.status < 500) break;
      last = `HTTP ${res.status}`;
    } catch (e) {
      last = String(e?.message ?? e).slice(0, 200);
      res = null;
    }
    await new Promise((r) => setTimeout(r, 2000 * 2 ** attempt));
  }
  if (!res) return { error: `no answer (${last})` };
  const text = (await res.text()).replace(/"user_id":"[^"]*"/g, '"user_id":"(removed)"');
  if (!res.ok) return { error: `${res.status} ${text.slice(0, 300)}` };
  const j = JSON.parse(text);
  if (j.error) return { error: JSON.stringify(j.error).slice(0, 300) };
  return { text: j.choices?.[0]?.message?.content ?? "", finish: j.choices?.[0]?.finish_reason ?? null, provider: j.provider ?? null, usage: { input: j.usage?.prompt_tokens ?? 0, output: j.usage?.completion_tokens ?? 0 }, cost: j.usage?.cost ?? 0 };
}
await Promise.all(Array.from({ length: 6 }, async () => {
  while (next < todo.length) {
    const p = todo[next++];
    const t0 = Date.now();
    const r = await call([{ role: "system", content: SYSTEM }, { role: "user", content: user(p.g, p.arm) }]);
    let parsed = null;
    try { parsed = r.text ? JSON.parse(r.text) : null; } catch { parsed = null; }
    cost += r.cost ?? 0;
    appendFileSync(OUT, `${JSON.stringify({ graph: p.g.name, set: p.g.set, arm: p.arm, rep: p.rep, ms: Date.now() - t0, ...r, parsed })}\n`);
    console.log(`${p.g.name} ${p.arm} ${p.rep}: ${r.error ?? `${r.finish}, ${parsed?.proposals?.length ?? "no JSON"} proposals, ${r.usage?.output} tokens out`}`);
  }
}));
console.log(`spent ${cost.toFixed(4)} dollars (reported) on ${todo.length} calls`);
