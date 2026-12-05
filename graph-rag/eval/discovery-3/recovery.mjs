#!/usr/bin/env node
// Discovery test 3, recovery: one class analysis pass over the final graph of a run, three repeats each, for the first
// run of half/off, half/on, bare/off and bare/on (12 passes). tree-pass-2's "directed" arm (its prompt, systemFor
// "directed": the signals view, the read tools, THE DIRECTION, split_instance) with the coordinator's two additions:
//   - the pile-up mark: the view marks every instance that sits directly on a class with a subclass, or on a heading (one
//     of the six given classes, which the outline's headings name), and lists them grouped by class after the tree.
//     Departure after the freeze, before any recovery pass: the frozen code also counted as a heading every class whose
//     outline line is a heading line, which in the bare outline is every class (person, company, machine...), so it
//     marked every instance; a heading class that has subclasses is marked by the first rule anyway;
//   - the ground rule: every proposal must say what grounds it ("grounds": an outline line, a source finding, or notes);
//     code refuses a proposal with no ground that passes its check (below) and counts it.
// The view also gives the outline the run's tree was grown from (needed for an outline-line ground). The odd-one-out
// marks of tree-pass are not used (no Jev call here). GLM 5.3 Flash through this work's own stack.
//   stack.sh run rec a recovery.mjs            writes out/recovery.jsonl (resumes: passes already there are skipped)
//   node recovery.mjs --plan                   prints the system prompt and the first view only
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { mcpSession, runAgent } from "../driver/agent.mjs";
import { openaiClient } from "../driver/models.mjs";
import { load, view } from "../tree-pass-2/build.mjs";
import { systemFor } from "./directed.mjs";
import { compact } from "./names.mjs";
import { LINES_OF, outlineText } from "./prompts.mjs";
import { oracleTools } from "./source.mjs";

export const RUNS = ["half-off-1", "half-on-1", "bare-off-1", "bare-on-1"];
export const REPEATS = 3;
export const TURNS = 20;
const HERE = new URL("./", import.meta.url);
const readJ = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const GIVEN = ["agent", "commitment", "event", "resource", "decision", "action"];

export const GROUND_SENTENCE = `Every proposal must say what grounds it, in "grounds": a line of the outline below that names the kind (quote it as written), a finding in the data sources (what you read and what you found), or the work notes it rests on (how many, and their ids where you know them); give one or more. A proposal with no ground is refused.`;
export const GROUNDS_JSON = `"grounds": {"outline_line": "the outline line as written, or empty", "source_finding": "what you read in the data sources and what you found, or empty", "notes": {"how_many": 0, "ids": ["..."]}}`;
export const PILE_TEXT = "sits directly on a class that has subclasses or on a heading (pile-up)";
export function recoverySystem() {
  let s = systemFor("directed");
  const before = s;
  s = s.replace("Nothing you propose is applied now; a person will read it.", `Nothing you propose is applied now; a person will read it. ${GROUND_SENTENCE}`);
  // every proposal kind in the JSON template carries "grounds"
  s = s.replace(/"evidence": "\.\.\."\}/g, `"evidence": "...", ${GROUNDS_JSON}}`);
  if (s === before || !s.includes(GROUNDS_JSON)) throw new Error("ground rule not placed");
  return s;
}

/** a run's graph, loaded as tree-pass loads one, with the run's outline and tree */
export function loadRun(name) {
  const R = readJ(`runs/${name}/results.json`);
  const L = load({ name, dir: `discovery-3/runs/${name}` });
  const tree = readJ(`out/${R.outline}/tree-${R.pass}.json`);
  const lines = LINES_OF[R.outline];
  // an exploration node is made before note one, as a seeded node was: no "name contains" mark for it
  const inner = L.nameInside;
  L.nameInside = (i) => (i.made_by === "exploration" ? null : inner(i));
  const heading = (c) => GIVEN.includes(c);
  const hasSub = (c) => L.G.classes.some((x) => x.parents.includes(c));
  const pile = {};
  for (const [c, m] of Object.entries(L.members)) if (m.length && (heading(c) || hasSub(c))) pile[c] = { why: [heading(c) ? "a heading" : null, hasSub(c) ? "has subclasses" : null].filter(Boolean).join(", "), ids: m.map((i) => i.id) };
  return { R, L, tree, lines, pile, outline: outlineText(R.outline), workNotes: [...new Set(L.G.sections.filter((s) => s.writer !== "exploration").map((s) => s.note))] };
}
export function recoveryView(name, X = loadRun(name)) {
  const { L, pile, outline, workNotes } = X;
  const ids = new Map(Object.entries(pile).flatMap(([c, p]) => p.ids.map((id) => [id, c])));
  const lines = view({ name }, L, "signals", new Set()).split("\n").map((ln, k) => {
    if (k === 0) return ln.replace(/after a batch of \d+ work notes/, `after a batch of ${workNotes.length} work notes`);
    const m = /^  - (\S+) /.exec(ln);
    return m && ids.has(m[1]) ? `${ln} | PILE-UP: ${PILE_TEXT}` : ln;
  });
  const block = ["INSTANCES SITTING DIRECTLY ON A CLASS THAT HAS SUBCLASSES, OR ON A HEADING (the pile-up), by class:", ...Object.entries(pile).map(([c, p]) => `- ${c} (${p.why}): ${p.ids.length} instance${p.ids.length === 1 ? "" : "s"}: ${p.ids.map((id) => `${id} ${JSON.stringify(L.byId.get(id).names[0])}`).join(", ")}`), ""];
  return [`THE OUTLINE the people who run the shop wrote, which the tree was grown from:\n"""\n${outline}\n"""`, "", ...lines, ...(Object.keys(pile).length ? block : ["No instance sits directly on a class that has subclasses or on a heading.", ""])].join("\n");
}

/**
 * The ground rule, by code. A proposal is grounded when at least one of these holds:
 *   outline line: its text, compact, is 8 characters or more and is contained in the outline (compact);
 *   source finding: its text is 10 characters or more and the pass made at least one read;
 *   notes: how_many is 1 or more (or ids are given) and the work notes about the instances the proposal names (for a
 *     merge, the members of the class it folds) number at least 1, counted by code.
 * Otherwise it is refused and counted, with the reason.
 */
export function groundOf(p, X, readCalls) {
  const g = p?.grounds ?? {};
  const out = [];
  const ol = String(g.outline_line ?? "").trim();
  if (compact(ol).length >= 8 && compact(X.outline).includes(compact(ol))) out.push("outline line");
  const sf = String(g.source_finding ?? "").trim();
  if (sf.length >= 10 && readCalls > 0) out.push("source finding");
  const nn = g.notes ?? {};
  const stated = Number(nn.how_many ?? (typeof nn === "number" ? nn : 0)) || (Array.isArray(nn.ids) ? nn.ids.filter(Boolean).length : 0) || (Array.isArray(nn) ? nn.length : 0);
  const named = [p.instance, ...(p.instances ?? []), ...(p.into ?? []).flatMap((x) => x.instances ?? [])].filter(Boolean);
  if (p.kind === "merge") named.push(...(X.L.members[p.class] ?? []).map((i) => i.id));
  const counted = new Set(X.L.G.sections.filter((s) => s.writer !== "exploration" && s.about.some((a) => named.includes(a.instance))).map((s) => s.note)).size;
  if (stated >= 1 && counted >= 1) out.push("notes");
  return { grounds: out, stated_notes: stated, counted_notes: counted, refused: out.length === 0, reason: out.length ? null : `no ground that passes: outline line ${JSON.stringify(ol.slice(0, 80))}, source finding ${sf ? `${sf.length} characters, ${readCalls} reads` : "none"}, notes stated ${stated}, counted ${counted}` };
}

const parseJson = (t) => { const s = String(t ?? "").replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, ""); const a = s.indexOf("{"); const b = s.lastIndexOf("}"); if (a < 0 || b <= a) return null; try { return JSON.parse(s.slice(a, b + 1)); } catch { return null; } };
const isMain = process.argv[1] && new URL(`file://${process.argv[1]}`).pathname.endsWith("/recovery.mjs");
if (isMain && process.argv.includes("--plan")) { console.log(recoverySystem()); console.log("\n=====\n"); console.log(recoveryView(process.argv[process.argv.indexOf("--plan") + 1] ?? RUNS[0])); process.exit(0); }
if (isMain) {
  if (process.env.ORACLE_MODEL !== "glm-5.3-flash") throw new Error("this pass runs on glm-5.3-flash only");
  const client = openaiClient({ baseUrl: process.env.ORACLE_LITELLM_URL, apiKey: process.env.ORACLE_LITELLM_KEY, model: process.env.ORACLE_MODEL, maxTokens: 32768, timeoutMs: 600_000 });
  const OUT = new URL("./out/recovery.jsonl", HERE);
  const done = new Set(existsSync(OUT) ? readFileSync(OUT, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)).map((r) => `${r.run}|${r.rep}`) : []);
  const plan = RUNS.flatMap((run) => Array.from({ length: REPEATS }, (_, k) => ({ run, rep: k + 1 }))).filter((p) => !done.has(`${p.run}|${p.rep}`));
  const { oracles, tables: owner } = readJ("model/oracles.json");
  const SYS = recoverySystem();
  const X = Object.fromEntries(RUNS.map((r) => [r, loadRun(r)]));
  let next = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (next < plan.length) {
      const p = plan[next++];
      const calls = [];
      const s2 = mcpSession(process.env.ORACLE_DAB_URL);
      let n = 0;
      const tools = (await oracleTools({ session: s2, oracles, owner, onRead: () => `r${++n}`, by: "recovery" })).filter((t) => /_(read_records|describe_entities)$/.test(t.name));
      const wrapped = tools.map((t) => ({ ...t, call: async (args) => { const r = await t.call(args); calls.push({ tool: t.name, args, error: Boolean(r.error), chars: String(r.text).length }); return r; } }));
      const t0 = Date.now();
      const prompt = recoveryView(p.run, X[p.run]);
      const r = await runAgent({ client, system: SYS, prompt, tools: wrapped, maxTurns: TURNS });
      const parsed = parseJson(r.text);
      const reads = calls.filter((c) => !c.error).length;
      const checked = (parsed?.proposals ?? []).map((q) => ({ proposal: q, ...groundOf(q, X[p.run], reads) }));
      appendFileSync(OUT, `${JSON.stringify({ run: p.run, outline: X[p.run].R.outline, stay: X[p.run].R.stay, rep: p.rep, ms: Date.now() - t0, turns: r.turns, stopped: r.stopped ?? null, usage: { input: r.usage.input, output: r.usage.output, calls: r.usage.calls }, view_chars: prompt.length, read_calls: calls, text: String(r.text ?? "").slice(0, 60000), parsed, checked, accepted: checked.filter((c) => !c.refused).length, refused: checked.filter((c) => c.refused).length })}\n`);
      console.log(`${p.run} ${p.rep}: ${r.turns} turns, ${calls.length} reads, ${parsed?.proposals?.length ?? "no JSON"} proposals, ${checked.filter((c) => c.refused).length} refused for no ground${r.stopped ? `; STOPPED ${r.stopped}` : ""}`);
    }
  }));
}
