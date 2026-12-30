#!/usr/bin/env node
// Discovery-8: the new measures for combo-1/2 (and the class measures for nocap-1/2 beside them). No model.
//   note links against out/key8.json (this agent's key; pairs unordered): strong found, weak found, links outside the
//   key (listed for the hand reading); notes whose worker searched earlier notes, read one, linked one;
//   class links: every one, with words; refused and dropped by change 2; class relationships; add-class calls; instances
//   with two classes; new instances moved down on creation.   node score8.mjs   -> runs/SCORE8.md
import { readFileSync, writeFileSync } from "node:fs";
const HERE = new URL("./", import.meta.url);
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const K = read("out/key8.json");
const pair = (a, b) => [a, b].sort().join(" | ");
const strong = new Map(K.strong.map(([a, b, w]) => [pair(a, b), w]));
const weak = new Map(K.weak.map(([a, b, w]) => [pair(a, b), w]));
const L = ["# Discovery-8: new measures", ""];
for (const [run, dir] of [["nocap-1", "../discovery-7/runs"], ["nocap-2", "../discovery-7/runs"], ["combo-1", "runs"], ["combo-2", "runs"]]) {
  let G, R;
  try { G = read(`${dir}/${run}/graph.json`); R = read(`${dir}/${run}/results.json`).records; } catch { continue; }
  const nm = (id) => G.instances.find((i) => i.id === id)?.names[0] ?? id;
  const end = (e) => (e.kind === "note" ? "[this note]" : e.kind === "class" ? `<${e.ref}>` : nm(e.ref));
  const first = (note) => { const s = G.sections.find((x) => x.note === note); return s ? `${s.title}: ${String(s.text).split(/(?<=[.!?])\s+/)[0]}`.slice(0, 140) : note; };
  const links = G.note_links ?? [];
  const sFound = links.filter((l) => strong.has(pair(l.from, l.to)));
  const wFound = links.filter((l) => weak.has(pair(l.from, l.to)));
  const outside = links.filter((l) => !strong.has(pair(l.from, l.to)) && !weak.has(pair(l.from, l.to)));
  const calls = (t) => R.filter((r) => r.worker.calls.some((c) => c.tool === t)).length;
  L.push(`## ${run}`, "");
  if (run.startsWith("combo")) {
    L.push(`Note links: ${links.length}. Strong pairs found: ${new Set(sFound.map((l) => pair(l.from, l.to))).size} of ${strong.size}; weak pairs found: ${new Set(wFound.map((l) => pair(l.from, l.to))).size} of ${weak.size}; outside the key: ${outside.length}. Notes that searched earlier notes: ${calls("graph_search_notes")}; read one: ${calls("graph_read_note")}; linked one: ${calls("graph_link_note")}.`, "");
    L.push("Every note link (from → to, how; key):", ...links.map((l) => `- ${l.from} → ${l.to} (${l.how}); ${strong.has(pair(l.from, l.to)) ? "STRONG" : weak.has(pair(l.from, l.to)) ? "weak" : "OUTSIDE"} | ${JSON.stringify(first(l.from))} → ${JSON.stringify(first(l.to))}`), "");
    L.push(`Strong pairs missed: ${[...strong.keys()].filter((p) => !sFound.some((l) => pair(l.from, l.to) === p)).join("; ") || "none"}`, "");
  }
  const cl = G.sections.filter((s) => s.writer !== "exploration").flatMap((s) => s.about.filter((a) => a.class).map((a) => `${s.note} → ${a.class}${a.words ? ` (words: ${JSON.stringify(a.words)})` : ""}`));
  L.push(`Class links (${cl.length}): ${cl.join("; ") || "none"}`, `Refused by change 2: ${(G.class_link_refused ?? []).map((x) => `${x.note} ${x.class}${x.words ? ` (${JSON.stringify(x.words)})` : ""} [by ${x.by_name}]`).join("; ") || "none"}`, `Dropped by change 2: ${(G.class_link_dropped ?? []).map((x) => `${x.note} ${x.class}${x.words ? ` (${JSON.stringify(x.words)})` : ""} [by ${x.by_name}]`).join("; ") || "none"}`);
  L.push("Class relationships:", ...(G.class_relations ?? []).map((r) => `- ${r.note}: ${end(r.a)} ${r.how} ${end(r.b)}${r.depends ? ` [dependency: ${end(r.depends.dependent)} on ${end(r.depends.on)}]` : ""}`));
  L.push(`Add-class: ${(G.added_memberships ?? []).map((m) => `${m.note} ${nm(m.instance)} +${m.class} ${m.outcome ?? ""}${m.from?.length ? ` from ${m.from}` : ""}`).join("; ") || "none"}`, `Instances with two classes: ${G.instances.filter((i) => !i.merged_into && i.classes.length > 1).map((i) => `${nm(i.id)} [${i.classes.join(" + ")}]`).join("; ") || "none"}`, `Moved down on creation: ${(G.moved_down_on_new ?? []).map((m) => `${m.note} ${m.name}: ${m.dropped} → ${m.kept}`).join("; ") || "none"}`, "");
}
writeFileSync(new URL("runs/SCORE8.md", HERE), `${L.join("\n")}\n`);
console.log(L.join("\n").slice(0, 3000));
