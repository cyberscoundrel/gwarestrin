// Round two's two derived inputs, made once from round one's frozen files and then frozen themselves:
//   source-nodes-v2.txt   the 12 real source nodes of source-nodes.txt, each with two more hint lines for the two DAB
//                         quirks behind all ten of round one's arm B refusals; nothing else changes
//   catalogue-r2.txt      the catalogue the one-call picker reads: every source node (12 real from v2, 102 decoys),
//                         one entry each, the node's name and its "Holds" paragraph, in one fixed shuffled order
//   node graph-rag/eval/lazy/make-r2-inputs.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { HERE, parseNodes } from "./lib.mjs";

const EXTRA = [
  "- Leave \"after\" out of a read unless a previous reply gave you a cursor to pass back; never send a placeholder such as \"null\" or \"0\".",
  "- Write \"select\" with no spaces after the commas: \"A,B,C\", never \"A, B, C\".",
];
const v1 = readFileSync(new URL("source-nodes.txt", HERE), "utf8");
const lines = v1.split("\n");
const out = [];
let added = 0;
for (const line of lines) {
  if (line.startsWith("Lookup example:")) (out.push(...EXTRA), added++);
  out.push(line);
}
if (added !== 12) throw new Error(`expected 12 nodes, found ${added} lookup examples`);
writeFileSync(new URL("source-nodes-v2.txt", HERE), out.join("\n"));

// the order: the shuffle round one's diagnostic used (p3-run.mjs --from all), over the real nodes then the decoys
const nodes = [...parseNodes("source-nodes-v2.txt"), ...parseNodes("decoy-nodes.txt")];
let s = 20261117;
const rand = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
const order = nodes.map((n) => n.name);
for (let i = order.length - 1; i > 0; i--) {
  const k = Math.floor(rand() * (i + 1));
  [order[i], order[k]] = [order[k], order[i]];
}
const by = new Map(nodes.map((n) => [n.name, n]));
writeFileSync(new URL("catalogue-r2.txt", HERE), `${order.map((n) => `=== ${n} ===\nHolds: ${by.get(n).holds}`).join("\n\n")}\n`);
console.log(`source-nodes-v2.txt: ${added} nodes, ${EXTRA.length} lines added to each; catalogue-r2.txt: ${order.length} entries`);
