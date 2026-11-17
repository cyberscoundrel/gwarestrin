// Round two's read method: no embedding search. One GLM 5.3 Flash call reads the catalogue of every source node
// (catalogue-r2.txt: name and "Holds" paragraph, frozen) and picks the node or nodes to hand back; it may pick none.
//
// Two wordings, both frozen before any round-two run:
//   QUESTION  probe 3: word for word what round one's diagnostic sent (p3-run.mjs --from all), system and user text
//   TASK      probe 1, arm C: the same text widened so that it also fits something to enter or change, since 20 of
//             the 60 tasks are statements ("Job 3260372 needs certs with the shipment."), not questions
import { readFileSync } from "node:fs";
import { ask } from "../pipeline/llm.mjs";
import { HERE } from "./lib.mjs";

export const CATALOGUE = readFileSync(new URL("catalogue-r2.txt", HERE), "utf8").trim();
export const NAMES = [...CATALOGUE.matchAll(/^=== (.+?) ===$/gm)].map((m) => m[1]);

const SYSTEM_QUESTION = `You are the read side of a machine shop's knowledge graph. Someone asked a question. The graph does not hold the rows of the shop's ERP database: it holds one source node per table, which says what the table holds and how to query it, so that the asker can query the table themselves.

Below is every source node the graph holds, each with what its table holds. Choose the node or nodes whose table holds the answer.
- Choose two (or more) when the answer needs more than one table: for example a name that is in one table and the rows that point at it by a code in another.
- Choose none when no table's columns hold the answer: a reason, an opinion, a plan, something somebody said or agreed, or anything else that would live in a note. Do not choose a table only because it is about the same subject.

Answer with one JSON object and nothing else: {"sources": ["<node name>", "<node name>"]}, with an empty list for none.`;

const SYSTEM_TASK = `You are the front desk of a machine shop's knowledge graph. Someone asked a question, or told us something to look up, enter or change. The graph does not hold the rows of the shop's ERP database: it holds one source node per table, which says what the table holds and how to query it, so that the caller can read or change the table themselves.

Below is every source node the graph holds, each with what its table holds. Choose the node or nodes whose table holds the answer, or holds the row to add or change.
- Choose two (or more) when the work needs more than one table: for example a name that is in one table and the rows that point at it by a code in another.
- Choose none when no table's columns hold it: a reason, an opinion, a plan, something somebody said or agreed, or anything else that would live in a note. Do not choose a table only because it is about the same subject.

Answer with one JSON object and nothing else: {"sources": ["<node name>", "<node name>"]}, with an empty list for none.`;

export function pickPrompt(text, wording = "QUESTION") {
  const user = `${wording === "TASK" ? "What was said" : "The question"}: ${JSON.stringify(text)}\n\nSOURCE NODES (all ${NAMES.length}; each with what its table holds)\n\n${CATALOGUE}`;
  const check = (v) => (!Array.isArray(v.sources) ? ['"sources" must be a list'] : v.sources.filter((s) => !NAMES.includes(s)).map((s) => `"${s}" is not one of the nodes`));
  return { system: wording === "TASK" ? SYSTEM_TASK : SYSTEM_QUESTION, user, check, meta: { step: "pick" } };
}

/** one pick: { chosen: [names] | null when no usable answer, calls, ms, tokens: { in, out } } */
export async function pick({ client, text, wording, stats, log = () => {} }) {
  const seen = [];
  const c0 = stats.calls;
  const r = await ask({ client, prompt: pickPrompt(text, wording), stats, log: (e) => (seen.push(e), log(e)), where: {} });
  return {
    chosen: r.ok ? [...new Set(r.value.sources)] : null,
    calls: stats.calls - c0,
    ms: seen.reduce((s, e) => s + (e.ms ?? 0), 0),
    tokens: { in: seen.reduce((s, e) => s + (e.tokens?.input ?? 0), 0), out: seen.reduce((s, e) => s + (e.tokens?.output ?? 0), 0) },
  };
}
