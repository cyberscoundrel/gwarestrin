// Part A's labelled cases (keys/a-cases.json), made by code from the first probe's two full runs
// (eval/oracle/runs/B-1 and B-2, graph.json). Run once on the host, then frozen.   node a-cases.mjs
//
// A case is one new instance of those runs, with the note it came from and the class the worker gave it:
//   row             a caller handed a key back for it. True oracle: the oracle whose table holds the key
//   not in source   a caller looked and marked it "not in the source". True oracle: none. `class_oracle` is the oracle
//                   that holds the table of the instance's class, to see where such cases land
//   graph only      staged under a class with no table ("holiday party", "Thanksgiving closure"). True oracle: none
// An instance left pending is not a case. The same instance in both runs is one case. For the second question text
// each case carries the names of the instances that were tied to each oracle in its run, itself left out.
// Half the cases tune the threshold and half are held out: by the note's place in the 68, even places tune.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { HERE, noteText, readJson, records } from "./lib.mjs";

const { tables: owner } = readJson("model/oracles.json");
const recs = records();
const place = new Map(recs.map((r, i) => [r.note, i]));
const textOf = new Map(recs.map((r) => [r.note, noteText(r)]));
const fold = (s) => String(s ?? "").toLowerCase().replace(/\s+/g, " ").trim();
const firstClasses = JSON.parse(readFileSync(new URL("../oracle/model/classes.json", HERE), "utf8")).classes;
const entityOfClass = Object.fromEntries(firstClasses.filter((c) => c.represented_in).map((c) => [c.name, c.represented_in.identity.split(":")[1]]));

const cases = new Map();
for (const run of ["B-1", "B-2"]) {
  const g = JSON.parse(readFileSync(new URL(`../oracle/runs/${run}/graph.json`, HERE), "utf8"));
  const noteOf = new Map(g.sections.map((s) => [s.id, s.note]));
  const tied = g.instances.filter((i) => i.represented_in);
  const related = (except) => Object.fromEntries(["production", "people", "trade"].map((o) => [o, tied.filter((i) => i.id !== except && owner[i.represented_in.identity.split(":")[1]] === o).map((i) => i.names[0]).slice(0, 12)]));
  const add = (c) => {
    const k = `${c.note}|${fold(c.name)}|${c.class}|${c.label}`;
    if (!cases.has(k)) cases.set(k, { ...c, runs: [run] });
    else cases.get(k).runs.push(run);
  };
  for (const i of g.instances) {
    const note = noteOf.get(i.placed_in);
    if (i.represented_in) {
      const table = i.represented_in.identity.split(":")[1];
      add({ note, name: i.names[0], class: i.classes[0], label: "row", oracle: owner[table], table, key: i.represented_in.key, class_oracle: owner[entityOfClass[i.classes[0]]] ?? null, related: related(i.id) });
    } else if (i.state === "not_in_source") add({ note, name: i.names[0], class: i.classes[0], label: "not in source", oracle: null, class_oracle: owner[entityOfClass[i.classes[0]]] ?? null, related: related(i.id) });
  }
  for (const s of g.staged.instances) add({ note: s.note, name: s.name, class: s.class, label: "graph only", oracle: null, class_oracle: null, related: related(null) });
}
const out = [...cases.values()].sort((x, y) => place.get(x.note) - place.get(y.note) || x.name.localeCompare(y.name)).map((c, n) => ({ id: `c${n + 1}`, half: place.get(c.note) % 2 === 0 ? "tune" : "held out", ...c, note_text: textOf.get(c.note) }));
mkdirSync(new URL("keys/", HERE), { recursive: true });
writeFileSync(new URL("keys/a-cases.json", HERE), `${JSON.stringify({ about: "Made by a-cases.mjs; see its header.", cases: out }, null, 1)}\n`);
const count = (f) => out.filter(f).length;
console.log(`part A cases: ${out.length} (row ${count((c) => c.label === "row")}, not in source ${count((c) => c.label === "not in source")}, graph only ${count((c) => c.label === "graph only")}); tune ${count((c) => c.half === "tune")}, held out ${count((c) => c.half === "held out")}; rows by oracle: ${["production", "people", "trade"].map((o) => `${o} ${count((c) => c.oracle === o)}`).join(", ")}`);
