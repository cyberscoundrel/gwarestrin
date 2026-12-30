#!/usr/bin/env node
// Recovery-4: recovery-3's runner, arm A only, with arms4.mjs systemValue (the count bar replaced by the value
// statement). Graphs half-off-1 and bare-off-1, five repeats: 10 passes. Writes out/recovery4.jsonl.
//   stack.sh run rec4 a recovery4.mjs      node recovery4.mjs --plan RUN A
// Recovery-3: recovery-2's passes (same stream client: no max_tokens, no turn cap, reasoning sent back, idle abort only)
// with THE DIRECTION swapped for arm A (sources allowed) or B (A plus the rough-outline sentence), arms3.mjs. Graphs
// half-off-1 and bare-off-1 only, pile-up mark OFF everywhere, five repeats per graph and arm: 20 passes.
//   stack.sh run rec3 a recovery3.mjs [--concurrency N]    appends out/recovery3.jsonl; conversations in out/conv/
//   node recovery3.mjs --plan RUN A|B                       prints the system prompt and the view
// (recovery-2's header follows)
// Recovery-2: discovery-3's class analysis passes again, with no output cap, GLM's reasoning kept across tool calls and
// no turn cap (stream-client.mjs), over the same four graphs (the final graphs of ../discovery-3/runs half-off-1,
// half-on-1, bare-off-1, bare-on-1), the same "directed" prompt and ground rule (recovery.mjs recoverySystem, groundOf,
// unchanged), three repeats each, with the pile-up mark ON (discovery-3's view) and OFF (the same view without the
// per-instance PILE-UP mark and without the grouped block): 24 passes. GLM 5.3 Flash through this work's own litellm.
//   stack.sh run rec2 a recovery2.mjs [--only RUN] [--concurrency N]   appends out/recovery2.jsonl (resumes); full
//                                                                       conversations in out/conv/<run>-<pile>-<rep>.json
//   node recovery2.mjs --plan RUN on|off                                prints the system prompt and the view
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { mcpSession } from "../driver/agent.mjs";
import { load, view } from "../tree-pass-2/build.mjs";
import { LINES_OF, outlineText } from "./prompts.mjs";
import { PILE_TEXT, groundOf } from "./recovery.mjs";
import { systemValue } from "./arms4.mjs";
import { oracleTools } from "./source.mjs";
import { runAgentUncapped, streamClient } from "./stream-client.mjs";

export const RUNS = ["half-off-1", "bare-off-1"];
export const ARMS = ["A"];
export const REPEATS = 5;
const HERE = new URL("./", import.meta.url);
const D3 = new URL("../discovery-3/", HERE);
const readD3 = (f) => JSON.parse(readFileSync(new URL(f, D3), "utf8"));
const readJ = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const GIVEN = ["agent", "commitment", "event", "resource", "decision", "action"];

/** discovery-3 recovery.mjs loadRun, reading the graph from ../discovery-3 */
export function loadRun(name) {
  const R = readD3(`runs/${name}/results.json`);
  const L = load({ name, dir: `discovery-3/runs/${name}` });
  const tree = readD3(`out/${R.outline}/tree-${R.pass}.json`);
  const inner = L.nameInside;
  L.nameInside = (i) => (i.made_by === "exploration" ? null : inner(i));
  const heading = (c) => GIVEN.includes(c);
  const hasSub = (c) => L.G.classes.some((x) => x.parents.includes(c));
  const pile = {};
  for (const [c, m] of Object.entries(L.members)) if (m.length && (heading(c) || hasSub(c))) pile[c] = { why: [heading(c) ? "a heading" : null, hasSub(c) ? "has subclasses" : null].filter(Boolean).join(", "), ids: m.map((i) => i.id) };
  void LINES_OF;
  return { R, L, tree, pile, outline: outlineText(R.outline), workNotes: [...new Set(L.G.sections.filter((s) => s.writer !== "exploration").map((s) => s.note))] };
}
/** discovery-3's recoveryView; with pile "off" the PILE-UP marks and the grouped block are left out */
export function viewFor(name, X, pileOn) {
  const { L, pile, outline, workNotes } = X;
  const ids = new Map(Object.entries(pile).flatMap(([c, p]) => p.ids.map((id) => [id, c])));
  const lines = view({ name }, L, "signals", new Set()).split("\n").map((ln, k) => {
    if (k === 0) return ln.replace(/after a batch of \d+ work notes/, `after a batch of ${workNotes.length} work notes`);
    const m = /^  - (\S+) /.exec(ln);
    return pileOn && m && ids.has(m[1]) ? `${ln} | PILE-UP: ${PILE_TEXT}` : ln;
  });
  const block = !pileOn ? [] : Object.keys(pile).length ? ["INSTANCES SITTING DIRECTLY ON A CLASS THAT HAS SUBCLASSES, OR ON A HEADING (the pile-up), by class:", ...Object.entries(pile).map(([c, p]) => `- ${c} (${p.why}): ${p.ids.length} instance${p.ids.length === 1 ? "" : "s"}: ${p.ids.map((id) => `${id} ${JSON.stringify(L.byId.get(id).names[0])}`).join(", ")}`), ""] : ["No instance sits directly on a class that has subclasses or on a heading.", ""];
  return [`THE OUTLINE the people who run the shop wrote, which the tree was grown from:\n"""\n${outline}\n"""`, "", ...lines, ...block].join("\n");
}
const parseJson = (t) => { const s = String(t ?? "").replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, ""); const a = s.indexOf("{"); const b = s.lastIndexOf("}"); if (a < 0 || b <= a) return null; try { return JSON.parse(s.slice(a, b + 1)); } catch { return null; } };
const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };
const isMain = process.argv[1] && process.argv[1].endsWith("/recovery4.mjs");
if (isMain && process.argv.includes("--plan")) { const i = process.argv.indexOf("--plan"); console.log(systemValue()); console.log("\n=====\n"); console.log(viewFor(process.argv[i + 1], loadRun(process.argv[i + 1]), false)); process.exit(0); }
if (isMain) {
  if (process.env.ORACLE_MODEL !== "glm-5.3-flash") throw new Error("this pass runs on glm-5.3-flash only");
  const client = streamClient({ baseUrl: process.env.ORACLE_LITELLM_URL, apiKey: process.env.ORACLE_LITELLM_KEY, model: process.env.ORACLE_MODEL });
  const OUT = new URL("./out/recovery4.jsonl", HERE);
  mkdirSync(new URL("./out/conv/", HERE), { recursive: true });
  const done = new Set(existsSync(OUT) ? readFileSync(OUT, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)).map((r) => `${r.run}|${r.arm}|${r.rep}`) : []);
  const only = arg("only");
  const plan = RUNS.filter((r) => !only || r === only).flatMap((run) => ARMS.flatMap((arm) => Array.from({ length: REPEATS }, (_, k) => ({ run, arm, rep: k + 1 })))).filter((p) => !done.has(`${p.run}|${p.arm}|${p.rep}`));
  const { oracles, tables: owner } = readJ("model/oracles.json");
  const SYS = { A: systemValue() };
  const X = Object.fromEntries(RUNS.map((r) => [r, loadRun(r)]));
  const N = Number(arg("concurrency") ?? 6);
  let next = 0;
  await Promise.all(Array.from({ length: N }, async () => {
    while (next < plan.length) {
      const p = plan[next++];
      const calls = [];
      const s2 = mcpSession(process.env.ORACLE_DAB_URL);
      let n = 0;
      const tools = (await oracleTools({ session: s2, oracles, owner, onRead: () => `r${++n}`, by: "recovery" })).filter((t) => /_(read_records|describe_entities)$/.test(t.name));
      const wrapped = tools.map((t) => ({ ...t, call: async (args) => { const r = await t.call(args); calls.push({ tool: t.name, args, error: Boolean(r.error), chars: String(r.text).length }); return r; } }));
      const t0 = Date.now();
      const prompt = viewFor(p.run, X[p.run], false);
      const tag = `${p.run}-${p.arm}-${p.rep}`;
      console.log(`${tag}: started`);
      const r = await runAgentUncapped({ client, system: SYS[p.arm], prompt, tools: wrapped, onRequest: (q) => console.log(`${tag} turn ${q.turn}: ${q.seconds} s, out ${q.output} (reasoning ${q.reasoning}), ${q.finish}, ${q.tool_calls} tool calls${q.provider ? `, ${q.provider}` : ""}`) });
      const parsed = parseJson(r.text);
      const reads = calls.filter((c) => !c.error).length;
      const checked = (parsed?.proposals ?? []).map((q) => ({ proposal: q, ...groundOf(q, X[p.run], reads) }));
      writeFileSync(new URL(`./out/conv/${tag}.json`, HERE), JSON.stringify(r.messages.slice(1)));
      const markup = r.requests.filter((q) => q.markup_in_reasoning);
      appendFileSync(OUT, `${JSON.stringify({ run: p.run, outline: X[p.run].R.outline, stay: X[p.run].R.stay, arm: p.arm, pile: "off", rep: p.rep, ms: Date.now() - t0, turns: r.turns, stopped: r.stopped ?? null, finish: r.finish ?? null, requests: r.requests, usage: { input: r.requests.reduce((s, q) => s + q.input, 0), output: r.requests.reduce((s, q) => s + q.output, 0), reasoning: r.requests.reduce((s, q) => s + (q.reasoning ?? 0), 0), cost: r.requests.reduce((s, q) => s + (q.cost ?? 0), 0), calls: r.requests.length }, markup_in_reasoning: { requests: markup.length, count: markup.reduce((s, q) => s + q.markup_in_reasoning.count, 0), example: markup[0]?.markup_in_reasoning.example ?? null }, view_chars: prompt.length, read_calls: calls, text: String(r.text ?? "").slice(0, 60000), parsed, checked, accepted: checked.filter((c) => !c.refused).length, refused: checked.filter((c) => c.refused).length })}\n`);
      console.log(`${tag}: DONE ${r.turns} turns, ${calls.length} reads, ${parsed?.proposals?.length ?? "no JSON"} proposals, ${checked.filter((c) => c.refused).length} refused, ${Math.round((Date.now() - t0) / 1000)} s${r.stopped ? `; STOPPED ${r.stopped}` : ""}`);
    }
  }));
}
