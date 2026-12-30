#!/usr/bin/env node
// Discovery-6 (copied from discovery-5's landing5.mjs): in the two ingestion runs on the one-agent tree, the nodes the notes made (not exploration's) that landed on
// a class with no data source, and which notes made them.   node landing5.mjs   -> runs/LANDING6.md
import { readFileSync, writeFileSync } from "node:fs";
const HERE = new URL("./", import.meta.url);
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const tree = read("out/bare/tree-1.json");
const noSource = tree.classes.filter((c) => !c.given && !(c.sources ?? []).length).map((c) => c.name);
const L = ["# Nodes on classes with no data source", "", `Classes with no source in the merged tree: ${noSource.join(", ") || "none"}`, ""];
for (const run of ["one-run-1", "one-run-2"]) {
  const G = read(`runs/${run}/graph.json`);
  const R = read(`runs/${run}/results.json`);
  const sec = new Map(G.sections.map((s) => [s.id, s]));
  const nodes = G.instances.filter((i) => !i.merged_into && i.made_by !== "exploration" && noSource.includes(i.classes[0]));
  const notes = new Set(nodes.map((i) => sec.get(i.made_in)?.note).filter(Boolean));
  L.push(`## ${run}`, "", `${nodes.length} nodes from ${notes.size} notes (of ${R.records.length}):`, ...nodes.map((i) => `- ${JSON.stringify(i.names[0])} on ${i.classes[0]} (note ${sec.get(i.made_in)?.note ?? "?"})`), "");
}
writeFileSync(new URL("runs/LANDING5.md", HERE), `${L.join("\n")}\n`);
console.log(L.join("\n"));
