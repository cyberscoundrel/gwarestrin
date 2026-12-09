#!/usr/bin/env node
// Discovery test 3: discovery-2's phases with --outline full|half|bare (files under out/<outline>/), and four changes
// (the coordinator's): a discovery pass whose answer is empty or gives no usable tree is run once more (logged as a
// retry); exploration populates only the narrowest classes (a class with a subclass gets no subagent; logged); and the
// completeness check also reads each source table with no filter and reports any difference from the list read.
//   stack.sh run d3-half-1 a phases.mjs --outline half --discover 1
//   stack.sh run x3-half-1 a phases.mjs --outline half --explore 1
// Discovery test 2: discovery from the outline (outline.md), and exploration with a completeness check in code.
// Discovery test, phases 1 and 2, run inside this work's own stack (GLM 5.3 Flash through its litellm; reads only).
//   stack.sh run disc-1 a phases.mjs --discover 1        writes out/discovery-1.json (the raw answer and the log) and
//                                                         out/tree-1.json (the tree as the graph will hold it)
//   stack.sh run expl-1 a phases.mjs --explore 1         writes out/explored-1.json (instances, notes, relationships)
//                                                         and out/explore-log-1.json (one entry per subagent)
import { readFileSync, writeFileSync } from "node:fs";
import { mcpSession, runAgent } from "../driver/agent.mjs";
import { openaiClient } from "../driver/models.mjs";
import { COMPLETENESS, DISCOVERY_SYSTEM, EXPLORE_SYSTEM, LINES, OUTLINE_NAME, RULED, exploreUser, lineOf } from "./prompts.mjs";
import { keyColumn } from "../../../test-sql/data.mjs";
import { Graph } from "./graph.mjs";
import { oracleTools } from "./source.mjs";

const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const write = (f, x) => writeFileSync(new URL(f.replace(/^out\//, `out/${OUTLINE_NAME}/`), import.meta.url), `${JSON.stringify(x, null, 1)}\n`);
const readOut = (f) => read(f.replace(/^out\//, `out/${OUTLINE_NAME}/`));
const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };
const { oracles, tables: owner } = read("model/oracles.json");
if (process.env.ORACLE_MODEL !== "glm-5.3-flash") throw new Error("this test runs on glm-5.3-flash only");
const client = openaiClient({ baseUrl: process.env.ORACLE_LITELLM_URL, apiKey: process.env.ORACLE_LITELLM_KEY, model: process.env.ORACLE_MODEL, maxTokens: 32768, timeoutMs: 600_000 });
export const DISCOVERY_TURNS = 30;
export const EXPLORE_TURNS = 20;
const parseJson = (t) => { const s = String(t ?? "").replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, ""); const a = s.indexOf("{"); const b = s.lastIndexOf("}"); if (a < 0 || b <= a) return null; try { return JSON.parse(s.slice(a, b + 1)); } catch { return null; } };
async function readTools(only = null) {
  const session = mcpSession(process.env.ORACLE_DAB_URL);
  let n = 0;
  const all = await oracleTools({ session, oracles: only ? oracles.filter((o) => only.includes(o.oracle)) : oracles, owner, onRead: () => `r${++n}`, by: "discovery" });
  return all.filter((t) => /_(read_records|describe_entities)$/.test(t.name));
}
const logged = (tools, calls) => tools.map((t) => ({ ...t, call: async (args) => { const r = await t.call(args); calls.push({ tool: t.name, args, error: Boolean(r.error), chars: String(r.text).length }); return r; } }));

/**
 * the discovery answer, checked by code and made into a tree: the six ruled classes and the added ones. An answer class
 * that names a given class attaches its outline line and sources to it. Each class's outline line is matched by code
 * (prompts.mjs lineOf); its populate mark is the line's (the outline decides), and a mark the answer states that differs
 * is recorded as a mismatch. A class with no outline line is kept and recorded; it gets populate false.
 */
export function treeOf(answer) {
  const problems = [];
  const mismatches = [];
  const classes = RULED.map((c) => ({ name: c.name, parents: c.parents, description: c.description, given: true, outline_line: null, line: null, sources: [], oracles: [], populate: false, populate_stated: null }));
  const byLower = () => new Map(classes.map((c) => [c.name.toLowerCase(), c]));
  for (const c of Array.isArray(answer?.classes) ? answer.classes : []) {
    const name = String(c?.name ?? "").trim();
    if (!name) { problems.push("a class with no name"); continue; }
    const line = lineOf(c.outline_line);
    const sources = (Array.isArray(c.sources) ? c.sources : []).filter((x) => { const ok = oracles.some((o) => o.oracle === x?.oracle) && owner[x?.table] === x?.oracle; if (!ok) problems.push(`${name}: source ${JSON.stringify(x?.oracle)} ${JSON.stringify(x?.table)} is not a table of that oracle`); return ok; });
    const stated = c.populate === true || c.populate === "yes" || c.populate === "true";
    const populate = line ? line.populate : false;
    if (line && stated !== line.populate) mismatches.push(`${name} (${line.label}): stated ${stated}, the outline says ${line.populate}`);
    if (!line) problems.push(`${name}: outline line ${JSON.stringify(c.outline_line)} matches no outline line`);
    const existing = byLower().get(name.toLowerCase());
    if (existing?.given) { Object.assign(existing, { outline_line: c.outline_line ?? null, line: line?.id ?? null, sources, oracles: [...new Set(sources.map((x) => x.oracle))], populate, populate_stated: stated, description: String(c.members_are ?? "").trim() || existing.description }); continue; }
    if (existing) { problems.push(`${name}: listed twice`); continue; }
    classes.push({ name, parents: (Array.isArray(c.parents) ? c.parents : [c.parents]).map((p) => String(p ?? "").trim()).filter(Boolean), description: String(c.members_are ?? "").trim(), given: false, outline_line: c.outline_line ?? null, line: line?.id ?? null, sources, oracles: [...new Set(sources.map((x) => x.oracle))], populate, populate_stated: stated });
  }
  const names = byLower();
  for (const c of classes) {
    c.parents = c.parents.map((p) => names.get(p.toLowerCase())?.name ?? p);
    const bad = c.parents.filter((p) => !names.has(p.toLowerCase()));
    if (bad.length) (problems.push(`${c.name}: parent ${bad.join(", ")} is no class; dropped`), (c.parents = c.parents.filter((p) => names.has(p.toLowerCase()))));
    if (!c.given && !c.parents.length) (problems.push(`${c.name}: no parent; placed under resource`), (c.parents = ["resource"]));
  }
  const parentsOf = (n) => classes.find((c) => c.name === n)?.parents ?? [];
  for (const c of classes) for (const p of [...c.parents]) { const seen = new Set(); const up = (x) => (x === c.name ? true : seen.has(x) ? false : (seen.add(x), parentsOf(x).some(up))); if (up(p)) (problems.push(`${c.name}: parent ${p} closes a cycle; dropped`), (c.parents = c.parents.filter((x) => x !== p))); }
  return { classes, proposals: Array.isArray(answer?.proposals) ? answer.proposals : [], problems, mismatches, lines_without_class: LINES.filter((l) => !classes.some((c) => c.line === l.id)).map((l) => l.label), usable: classes.some((c) => !c.given) };
}

const D = arg("discover");
const X = arg("explore");
if (D) {
  if (!OUTLINE_NAME) throw new Error("--outline full|half|bare");
  const attempt = async () => {
    const calls = [];
    const t0 = Date.now();
    const r = await runAgent({ client, system: DISCOVERY_SYSTEM, prompt: "Structure the class hierarchy now. Look at the data sources first.", tools: logged(await readTools(), calls), maxTurns: DISCOVERY_TURNS });
    const answer = parseJson(r.text);
    const tree = answer ? treeOf(answer) : { classes: [], proposals: [], problems: ["no JSON answer"], mismatches: [], lines_without_class: [], usable: false };
    return { r, calls, answer, tree, ms: Date.now() - t0 };
  };
  // discovery test 3: an empty answer (no JSON, or no class added to the six given) is retried once
  const first = await attempt();
  const second = first.tree.usable ? null : await attempt();
  const { r, calls, answer, tree, ms } = second ?? first;
  const retry = second ? { retried: true, first: { ms: first.ms, turns: first.r.turns, stopped: first.r.stopped ?? null, usage: { input: first.r.usage.input, output: first.r.usage.output, calls: first.r.usage.calls }, read_calls: first.calls.length, text: String(first.r.text ?? "").slice(0, 20000), problems: first.tree.problems } } : { retried: false };
  write(`out/discovery-${D}.json`, { outline: OUTLINE_NAME, pass: Number(D), ms, turns: r.turns, stopped: r.stopped ?? null, usage: { input: r.usage.input, output: r.usage.output, calls: r.usage.calls }, read_calls: calls, text: String(r.text ?? "").slice(0, 100000), answer, ...retry });
  write(`out/tree-${D}.json`, tree);
  console.log(`discovery ${OUTLINE_NAME} ${D}${second ? " (RETRIED once)" : ""}: ${r.turns} turns, ${calls.length} reads, ${tree.classes.length} classes (${tree.classes.filter((c) => c.populate).length} to populate), ${tree.proposals.length} proposals, usable ${tree.usable}; outline lines with no class: ${tree.lines_without_class.join(", ") || "none"}; mark mismatches: ${tree.mismatches.join("; ") || "none"}; problems: ${tree.problems.join("; ") || "none"}`);
}
if (X) {
  if (!OUTLINE_NAME) throw new Error("--outline full|half|bare");
  const tree = readOut(`out/tree-${X}.json`);
  if (!tree.usable) throw new Error(`tree ${X} is not usable`);
  const graph = new Graph({ classes: tree.classes.map((c) => ({ name: c.name, parents: c.parents, description: c.description })), oracles });
  const log = [];
  // discovery test 3: only the narrowest classes are populated; a class with a subclass gets no subagent
  const hasChild = (n) => tree.classes.some((x) => x.parents.includes(n));
  const jobs = tree.classes.filter((c) => c.populate && c.sources.length && !hasChild(c.name));
  const skipped = tree.classes.filter((c) => c.populate && c.sources.length && hasChild(c.name)).map((c) => ({ class: c.name, tables: c.sources.map((x) => x.table), subclasses: tree.classes.filter((x) => x.parents.includes(c.name)).map((x) => x.name) }));
  console.log(`explore ${OUTLINE_NAME} ${X}: ${jobs.length} classes to populate; not populated for having a subclass: ${skipped.map((x) => `${x.class} (${x.subclasses.join(", ")})`).join("; ") || "none"}`);
  let next = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (next < jobs.length) {
      const c = jobs[next++];
      const calls = [];
      const made = [];
      const reads = await readTools(c.oracles);
      const own = (id) => made.includes(id);
      const tools = [
        { name: "explore_new_instance", description: `Make one instance of your class (${c.name}) for one row of an indicated source, tied to that row.`, schema: { type: "object", properties: { names: { type: "array", items: { type: "string" }, description: "The member's name as the source has it; add the row's key as a second name when people may name the member by it." }, table: { type: "string", description: "The table, as the read tool names it (for example dbo_Customer)." }, key: { type: "string", description: "The value of the row's key column." } }, required: ["names", "table", "key"] }, call: async (a) => { const oracle = owner[a.table]; if (!c.oracles.includes(oracle)) return { text: JSON.stringify({ ok: false, error: `${a.table} is not a table of your class's indicated sources` }), error: true }; const r = graph.exploreInstance({ cls: c.name, names: a.names, oracle, table: a.table, key: a.key, by: c.name }); if (r.ok) made.push(r.instance); return { text: JSON.stringify(r), error: !r.ok }; } },
        { name: "explore_note", description: "Write one note about an instance you made: a few plain sentences of what its row says.", schema: { type: "object", properties: { instance: { type: "string" }, text: { type: "string" } }, required: ["instance", "text"] }, call: async (a) => { if (!own(a.instance)) return { text: JSON.stringify({ ok: false, error: "only an instance you made" }), error: true }; const r = graph.exploreNote({ instance: a.instance, text: a.text, by: c.name }); return { text: JSON.stringify(r), error: !r.ok }; } },
        { name: "explore_relate", description: "State how two of your instances are related, when a row says so.", schema: { type: "object", properties: { a: { type: "string" }, b: { type: "string" }, how: { type: "string", description: 'A few words that read "a ... b".' } }, required: ["a", "b", "how"] }, call: async (a) => { if (!own(a.a) || !own(a.b)) return { text: JSON.stringify({ ok: false, error: "only instances you made" }), error: true }; const r = graph.exploreRelate({ a: a.a, b: a.b, how: a.how, by: c.name }); return { text: JSON.stringify(r), error: !r.ok }; } },
        ...reads,
      ];
      const t0 = Date.now();
      const wrappedTools = logged(tools, calls);
      const r = await runAgent({ client, system: EXPLORE_SYSTEM, prompt: exploreUser(c), tools: wrappedTools, maxTurns: EXPLORE_TURNS });
      // the completeness check (the coordinator's): code runs the class node's list reads and compares the rows with the
      // instances made; rows with no instance are given back to the subagent once. A list read that fails, or none
      // given, is replaced by a read of the whole table, and that is logged.
      const listed = [];
      const listLog = [];
      for (const src of c.sources) {
        const tool = reads.find((t) => t.name === src.list_all?.tool) ?? null;
        let res = tool ? await tool.call(src.list_all.arguments ?? {}) : null;
        let how = "its list read";
        if (!res || res.error) {
          how = tool ? "its list read failed; the whole table was read" : "no usable list read; the whole table was read";
          res = await reads.find((t) => t.name === `${src.oracle}_read_records`).call({ entity: src.table, first: 1000 });
        }
        let rows = [];
        try { const j = JSON.parse(res.text); rows = j.result?.value ?? []; } catch { rows = []; }
        // discovery test 3: the same table read with no filter; any difference from the list read is reported (only)
        const whole = await reads.find((t) => t.name === `${src.oracle}_read_records`).call({ entity: src.table, first: 1000 });
        let all = [];
        try { all = JSON.parse(whole.text).result?.value ?? []; } catch { all = []; }
        const kc = keyColumn(src.table.replace(/^dbo_/, ""));
        const inList = new Set(rows.map((x) => String(x[kc])));
        const notListed = all.filter((x) => !inList.has(String(x[kc]))).map((x) => String(x[kc]));
        listLog.push({ table: src.table, how, rows: rows.length, unfiltered_rows: all.length, difference: all.length - rows.length, not_in_the_list_read: notListed, list_read: src.list_all ?? null });
        for (const row of rows) listed.push({ table: src.table, key: String(row[keyColumn(src.table.replace(/^dbo_/, ""))]) });
      }
      const keyNow = () => new Set(graph.instances.filter((i) => made.includes(i.id)).map((i) => { const x = i.relationships.find((y) => y.state === "resolved"); return `${x.table}|${String(x.key).toLowerCase()}`; }));
      const missingBefore = listed.filter((x) => !keyNow().has(`${x.table}|${x.key.toLowerCase()}`));
      const madeBefore = made.length;
      let r2 = null;
      if (missingBefore.length) r2 = await runAgent({ client, system: EXPLORE_SYSTEM, prompt: COMPLETENESS(missingBefore), history: r.messages, tools: wrappedTools, maxTurns: EXPLORE_TURNS });
      const missingAfter = listed.filter((x) => !keyNow().has(`${x.table}|${x.key.toLowerCase()}`));
      log.push({ class: c.name, oracles: c.oracles, ms: Date.now() - t0, turns: r.turns + (r2?.turns ?? 0), stopped: r.stopped ?? r2?.stopped ?? null, usage: { input: r.usage.input + (r2?.usage.input ?? 0), output: r.usage.output + (r2?.usage.output ?? 0), calls: r.usage.calls + (r2?.usage.calls ?? 0) }, calls, made, said: String((r2 ?? r).text ?? "").slice(0, 500), completeness: { list_reads: listLog, listed: listed.length, made_before: madeBefore, missing_before: missingBefore.map((x) => `${x.table} ${x.key}`), second_go: Boolean(r2), made_after: made.length, missing_after: missingAfter.map((x) => `${x.table} ${x.key}`) } });
      console.log(`explore ${X} ${c.name}: ${calls.length} calls, ${madeBefore} instances, then ${made.length} after the check (${missingBefore.length} missing before, ${missingAfter.length} after)${r.stopped ? `; STOPPED ${r.stopped}` : ""}`);
    }
  }));
  write(`out/explore-skipped-${X}.json`, skipped);
  write(`out/explored-${X}.json`, { outline: OUTLINE_NAME, pass: Number(X), instances: graph.instances, sections: graph.sections, relations: graph.relations });
  write(`out/explore-log-${X}.json`, log);
}
