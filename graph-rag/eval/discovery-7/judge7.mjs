#!/usr/bin/env node
// Discovery-7: Jev judges each new link of a run (frozen before any run). For every section-to-class link, added
// membership, and relationship with a class or the note at an end, Jev is asked JUDGE_QUESTION with the note and the
// statement; p >= 0.6 right, p <= 0.4 wrong, between debatable. Also counts hits against out/key7.json (a key entry is
// hit when the run made the same kind of statement in that note naming the key's class).
//   stack.sh run j7 a judge7.mjs RUN [RUN...]       writes runs/<RUN>/judged.json
import { readFileSync, writeFileSync } from "node:fs";
import { askJev } from "./jev.mjs";
import { records } from "./lib.mjs";
export const JUDGE_QUESTION = "The machine shop work note in `note` was filed into a knowledge graph. A filing agent made the statement in `statement` about the note. Does the note itself state this, or plainly imply it? Judge only what the note says, not what is likely true. Answer for this one statement.";
const HERE = new URL("./", import.meta.url);
const read = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));
const noteText = new Map(records().map((r) => [r.note, `${r.document.title}: ${r.document.sections.map((s) => s.text).join(" ")}`]));
for (const run of process.argv.slice(2)) {
  const G = read(`runs/${run}/graph.json`);
  const name = (id) => G.instances.find((i) => i.id === id)?.names[0] ?? id;
  const endText = (e) => (e.kind === "note" ? "this note" : e.kind === "class" ? `the class "${e.ref}"` : `"${name(e.ref)}"`);
  const items = [];
  for (const s of G.sections.filter((x) => x.writer !== "exploration")) for (const a of s.about.filter((x) => x.class)) items.push({ type: "class link", note: s.note, statement: `The note is about the class "${a.class}" as a kind.`, class: a.class });
  for (const m of G.added_memberships ?? []) items.push({ type: "added membership", note: m.note, statement: `"${name(m.instance)}" is a member of the class "${m.class}".`, class: m.class, existing: m.existing });
  for (const i of G.instances.filter((x) => x.made_by === "worker" && x.classes.length > 1)) { const s = G.sections.find((x) => x.id === i.made_in); items.push({ type: "new with several classes", note: s?.note, statement: `"${i.names[0]}" is a member of each of the classes ${i.classes.map((c) => `"${c}"`).join(" and ")}.`, class: i.classes.join(" + ") }); }
  for (const r of G.class_relations ?? []) items.push({ type: r.depends ? "class dependency" : "class relationship", note: r.note, statement: `${endText(r.a)} ${r.how} ${endText(r.b)}${r.depends ? `; ${endText(r.depends.dependent)} depends on ${endText(r.depends.on)}` : ""}.`, class: [r.a, r.b].filter((e) => e.kind === "class").map((e) => e.ref).join(" "), note_end: r.a.kind === "note" || r.b.kind === "note" });
  for (const it of items) { const r = await askJev({ state: { note: noteText.get(it.note) ?? "", statement: it.statement }, instructions: JUDGE_QUESTION }); it.p = r.p; it.verdict = r.p >= 0.6 ? "right" : r.p <= 0.4 ? "wrong" : "debatable"; }
  const key = read("out/key7.json").entries;
  const hits = key.map((k) => ({ ...k, hit: items.some((it) => it.note === k.note && (k.kind === "class link" ? it.type === "class link" && it.class === k.class : k.kind === "class relationship" ? it.type.startsWith("class ") && it.type !== "class link" && it.class.includes(k.ends[1]) : (k.classes ?? []).some((c) => String(it.class).includes(c)) && it.type !== "class link")) }));
  writeFileSync(new URL(`runs/${run}/judged.json`, HERE), JSON.stringify({ items, key_hits: hits }, null, 1));
  console.log(`${run}: ${items.length} new statements; right ${items.filter((i) => i.verdict === "right").length}, wrong ${items.filter((i) => i.verdict === "wrong").length}, debatable ${items.filter((i) => i.verdict === "debatable").length}; key hits ${hits.filter((h) => h.hit).length} of ${hits.length}`);
}
