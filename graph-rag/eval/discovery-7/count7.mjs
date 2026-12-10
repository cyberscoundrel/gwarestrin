#!/usr/bin/env node
// Discovery-7: the new counts per run, for wide-1/2 and the baseline merged-1/2 (../discovery-5/runs). No model.
//   note-to-class links and notes with any; instances with more than one class, new / existing; relationships with a
//   class at an end and how many are dependencies; note-to-class dependencies; and the risk: notes where the key
//   (keys/keys.json) expects an instance link, the section links no instance, and links a class.
//   node count7.mjs   -> runs/COUNT7.md
import { readFileSync, writeFileSync } from "node:fs";
const HERE = new URL("./", import.meta.url);
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const K = read("keys/keys.json");
const expectsInstance = new Set(K.records.filter((r) => (r.expected ?? r.links ?? r.expected_links ?? []).length).map((r) => r.note));
const L = ["# New counts", "", "| run | note-to-class links (notes) | instances with >1 class: new / existing | relationships with a class end (dependencies) | note-to-class dependencies | notes expecting an instance link that got none but a class link |", "|---|---|---|---|---|---|"];
for (const [run, dir] of [["merged-1", "../discovery-5/runs"], ["merged-2", "../discovery-5/runs"], ["wide-1", "runs"], ["wide-2", "runs"], ["fix-1", "runs"], ["fix-2", "runs"], ["nocap-1", "runs"], ["nocap-2", "runs"]]) {
  const G = read(`${dir}/${run}/graph.json`);
  const secs = G.sections.filter((s) => s.writer !== "exploration");
  const cl = secs.flatMap((s) => s.about.filter((a) => a.class).map(() => s.note));
  const multi = G.instances.filter((i) => !i.merged_into && i.classes.length > 1);
  const cr = G.class_relations ?? [];
  const risk = secs.filter((s) => expectsInstance.has(s.note) && !s.about.some((a) => a.instance) && s.about.some((a) => a.class)).map((s) => s.note);
  L.push(`| ${run} | ${cl.length} (${new Set(cl).size}) | ${multi.filter((i) => i.made_by === "worker").length} / ${multi.filter((i) => i.made_by !== "worker").length} | ${cr.length} (${cr.filter((r) => r.depends).length}) | ${cr.filter((r) => r.depends && (r.a.kind === "note" || r.b.kind === "note")).length} | ${risk.length}${risk.length ? `: ${risk.join(", ")}` : ""} |`);
}
L.push("", `Notes the key expects an instance link in: ${expectsInstance.size}.`);
writeFileSync(new URL("runs/COUNT7.md", HERE), `${L.join("\n")}\n`);
console.log(L.join("\n"));
