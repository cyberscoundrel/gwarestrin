#!/usr/bin/env node
// Discovery test 3: cohesion (the main measure) and grounding, frozen before any measured run. No model.
//   node cohesion.mjs     writes runs/COHESION.md and .json
// COHESION, per run, by key3.mjs: every live node the notes made (not merged, not made by exploration) gets its true
// kind and its position on its class: right / ancestor / wrong branch, counted separately for the kinds the run's
// outline has a line of its own for and the kinds it lacks (half lacks stations, equipment, customer orders,
// maintenance, problems; bare lacks all twelve); unlabelled nodes are counted and left out. Every wrong-branch node is
// listed with where it went. The nodes exploration made are counted apart (they are placed by construction). For each
// kind: whether the tree has a class for it (where it lacks one, ancestor is the best possible).
// Runs: this test's ten, and the full/off baseline, discovery-2's outline-2-nh and outline-3-nh (trees 2 and 3 of
// ../discovery-2/out; they ran before the leaf-only fix).
// GROUNDING, per tree (out/<outline>/tree-<n>.json, every pass): every class with what grounds it: given (one of the six),
// an outline line (the label it was matched to by code), or none (a class from no outline line, listed with its tables).
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { KINDS, keyTree, kindOf } from "./key3.mjs";
import { LINES_OF, kindsHad } from "./prompts.mjs";

const HERE = new URL("./", import.meta.url);
const has = (f) => existsSync(new URL(f, HERE));
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
// discovery-5: the two ingestion runs on the first usable merged D1 tree (out/bare/tree-1.json), beside discovery-3's
// bare-off-1/2 and the full/off baseline (discovery-2's outline-2-nh, outline-3-nh)
export const RUNS = [["outline-2-nh", "../discovery-2/runs", "../discovery-2/out/tree-2.json", "full", "off (baseline)"], ["outline-3-nh", "../discovery-2/runs", "../discovery-2/out/tree-3.json", "full", "off (baseline)"],
  ["bare-off-1", "../discovery-3/runs", "../discovery-3/out/bare/tree-1.json", "bare", "off (discovery-3)"], ["bare-off-2", "../discovery-3/runs", "../discovery-3/out/bare/tree-1.json", "bare", "off (discovery-3)"],
  ["merged-1", "../discovery-5/runs", "../discovery-5/out/bare/tree-1.json", "bare", "off (merged tree)"], ["merged-2", "../discovery-5/runs", "../discovery-5/out/bare/tree-1.json", "bare", "off (merged tree)"],
  ["wide-1", "runs", "out/bare/tree-1.json", "bare", "off (wide worker)"], ["wide-2", "runs", "out/bare/tree-1.json", "bare", "off (wide worker)"],
  ["fix-1", "runs", "out/bare/tree-1.json", "bare", "off (wide, two fixes)"], ["fix-2", "runs", "out/bare/tree-1.json", "bare", "off (wide, two fixes)"],
  ["nocap-1", "runs", "out/bare/tree-1.json", "bare", "off (fixes, no caps)"], ["nocap-2", "runs", "out/bare/tree-1.json", "bare", "off (fixes, no caps)"]];

export function cohesionOf(G, tree, outline) {
  const K = keyTree(tree, outline);
  const had = kindsHad(outline);
  const live = G.instances.filter((i) => !i.merged_into);
  const count = () => ({ right: 0, ancestor: 0, wrong: 0 });
  const out = { had: count(), lacked: count(), unlabelled: 0, wrong_list: [], ancestor_list: [], per_kind: {}, explored: { ...count(), unlabelled: 0 }, nodes: [] };
  for (const k of KINDS) out.per_kind[k] = { outline_has: had.includes(k), tree_has: K.hasKind(k), ...count() };
  for (const i of live) {
    const x = kindOf(i);
    const c = i.classes[0];
    if (i.made_by === "exploration") { if (!x.kind) out.explored.unlabelled++; else out.explored[K.position(c, x.kind, x.table)]++; continue; }
    if (!x.kind) { out.unlabelled++; continue; }
    const p = K.position(c, x.kind, x.table);
    out[had.includes(x.kind) ? "had" : "lacked"][p]++;
    out.per_kind[x.kind][p]++;
    out.nodes.push({ id: i.id, name: i.names[0], kind: x.kind, by: x.by, class: c, position: p });
    if (p === "wrong") out.wrong_list.push(`${JSON.stringify(i.names[0])} (${x.kind.replace(/_/g, " ")}) under ${c}`);
    if (p === "ancestor") out.ancestor_list.push(`${JSON.stringify(i.names[0])} (${x.kind.replace(/_/g, " ")}) under ${c}`);
  }
  return out;
}
export function groundingOf(tree, outline) {
  const lines = LINES_OF[outline];
  return tree.classes.map((c) => ({ name: c.name, parents: c.parents, ground: c.given && !c.line ? "given" : c.line ? `outline line "${lines.find((l) => l.id === c.line)?.label}"` : null, tables: (c.sources ?? []).map((s) => s.table) }));
}

const isMain = process.argv[1] && process.argv[1].endsWith("/cohesion.mjs");
if (isMain) {
  const res = { runs: {}, grounding: {} };
  const M = ["# Discovery test 3: cohesion and grounding", ""];
  const tri = (x) => `${x.right} / ${x.ancestor} / ${x.wrong}`;
  M.push("| run | outline | stay | tree | kinds the outline has: right / ancestor / wrong | kinds it lacks: right / ancestor / wrong | unlabelled (left out) | explored nodes: right / ancestor / wrong |", "|---|---|---|---|---|---|--:|---|");
  for (const [name, dir, treeFile, outline, stay] of RUNS) {
    if (!has(`${dir}/${name}/graph.json`)) continue;
    const G = read(`${dir}/${name}/graph.json`);
    const R = read(`${dir}/${name}/results.json`);
    const tf = treeFile ?? `out/${outline}/tree-${R.pass}.json`;
    const c = cohesionOf(G, read(tf), outline);
    res.runs[name] = { outline, stay, tree: tf, ...c };
    M.push(`| ${name} | ${outline} | ${stay} | ${tf.replace(/^.*out\//, "")} | ${tri(c.had)} | ${tri(c.lacked)} | ${c.unlabelled} | ${tri(c.explored)} |`);
  }
  M.push("", "## Per kind (right / ancestor / wrong; * the tree has no class for the kind; ° the outline lacks the kind)", "", `| run | ${KINDS.map((k) => k.replace(/_/g, " ")).join(" | ")} |`, `|---|${KINDS.map(() => "---").join("|")}|`);
  for (const [n, r] of Object.entries(res.runs)) M.push(`| ${n} | ${KINDS.map((k) => { const x = r.per_kind[k]; return `${tri(x)}${x.tree_has ? "" : "*"}${x.outline_has ? "" : "°"}`; }).join(" | ")} |`);
  M.push("", "## Wrong-branch nodes", "");
  for (const [n, r] of Object.entries(res.runs)) M.push(`- ${n}: ${r.wrong_list.join("; ") || "none"}`);
  M.push("", "## Ancestor nodes", "");
  for (const [n, r] of Object.entries(res.runs)) M.push(`- ${n}: ${r.ancestor_list.join("; ") || "none"}`);
  M.push("", "## Grounding: every class of every tree", "");
  for (const o of ["full", "half", "bare"]) for (const p of [1, 2, 3]) {
    if (!has(`out/${o}/tree-${p}.json`)) continue;
    const g = groundingOf(read(`out/${o}/tree-${p}.json`), o);
    res.grounding[`${o}-${p}`] = g;
    const none = g.filter((c) => !c.ground);
    M.push(`- ${o} tree ${p}: ${g.filter((c) => c.ground !== "given").map((c) => `${c.name} (under ${c.parents.join(", ") || "root"}): ${c.ground ?? "NO GROUND"}${c.tables.length ? `; ${c.tables.join(", ")}` : ""}`).join(" | ")}`, `  classes with no ground: ${none.map((c) => `${c.name}${c.tables.length ? ` (tables ${c.tables.join(", ")})` : ""}`).join(", ") || "none"}`);
  }
  writeFileSync(new URL("runs/COHESION.json", HERE), `${JSON.stringify(res, null, 1)}\n`);
  writeFileSync(new URL("runs/COHESION.md", HERE), `${M.join("\n")}\n`);
  console.log(M.join("\n").slice(0, 6000));
}
