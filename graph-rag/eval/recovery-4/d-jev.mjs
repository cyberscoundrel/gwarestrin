// Part D: three fixes to the oracle score, tested offline on cases already collected. What is shared by the part's
// scripts: the question texts, the decision rules, and the state of a run's graph at the moment a node was made.
//
// What the score is for: it answers "is this kind of data held in this source". It does not answer "does this row
// exist"; only a read can, and the signals record that.
import { oracleQuestion } from "./jev.mjs";
import { readJson } from "./lib.mjs";

export const ORACLES = ["production", "people", "trade"];
/** what one row of each table is: the twelve lines added for the kind text (d-rows.json) */
export const ROWS = readJson("d-rows.json").rows;

// ---- fix 1 and fix 2 (b): the question texts ----
//   plain, context   part A's two texts (jev.mjs), unchanged
//   kind             is data of this kind kept in this source, given the oracle's description, its tables and what one
//                    row of each table is
//   context-ev       part A's context text, plus one line of class evidence from signals
//   kind-ev          the kind text, plus the node's class and the same line of class evidence
export const TEXTS = ["plain", "context", "kind", "context-ev", "kind-ev"];
export function kindQuestion(oracle) {
  const tables = Object.keys(oracle.conventions.read.entities).map((e) => `- ${e}: ${ROWS[e]}`).join("\n");
  return `The instance named in \`node\` is mentioned in the machine shop work note in \`note\`. Is data of this instance's kind kept in the data source described below? Judge the kind, not whether this one instance has already been entered: a new instance of a kind the source keeps counts as kept there. An instance whose kind matches no table's rows is not kept there. Answer for this one instance, not for the note as a whole.\nThe data source "${oracle.oracle}": ${oracle.description}\nIts tables, and what one row of each is:\n${tables}`;
}
/** class evidence as one line: how many earlier instances of the node's own class were found in each data source */
export function evidenceLine(classes, evidence) {
  const cls = classes.join(", ") || "(none)";
  const total = ORACLES.reduce((s, o) => s + (evidence?.[o] ?? 0), 0);
  if (!total) return `What the graph has seen so far: no earlier instance of the class ${cls} has been found in any data source yet.`;
  return `What the graph has seen so far: of the earlier instances of the class ${cls}, ${ORACLES.map((o) => `${evidence[o]} ${evidence[o] === 1 ? "was" : "were"} found in "${o}"`).join(", ")}.`;
}
export function question({ oracle, text, classes = [], related = [], evidence = null }) {
  if (text === "plain" || text === "context") return oracleQuestion({ oracle, text, classes, related });
  if (text === "kind") return kindQuestion(oracle);
  if (text === "context-ev") return `${oracleQuestion({ oracle, text: "context", classes, related })}\n${evidenceLine(classes, evidence)}`;
  if (text === "kind-ev") return `${kindQuestion(oracle)}\nThe instance's class in the shop's knowledge graph: ${classes.join(", ") || "(none)"}.\n${evidenceLine(classes, evidence)}`;
  throw new Error(`text: ${TEXTS.join(", ")}, not ${text}`);
}

// ---- fix 3: the decision rules (the numbers are tuned in d-eval.mjs by the rules in d-rulings.json) ----
export const RULES = ["fixed", "top", "per-oracle"];
export const GRID = { min: [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5], margin: [0, 0.02, 0.05, 0.1, 0.15, 0.2], perOracle: [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.6, 0.7] };
export function relate(scores, rule, params) {
  if (rule === "fixed") return ORACLES.filter((o) => scores[o] >= 0.5);
  if (rule === "top") {
    const s = ORACLES.map((o) => [o, scores[o]]).sort((x, y) => y[1] - x[1]);
    return s[0][1] >= params.min && s[0][1] - s[1][1] >= params.margin - 1e-9 ? [s[0][0]] : [];
  }
  if (rule === "per-oracle") return ORACLES.filter((o) => scores[o] >= params[o]);
  throw new Error(`rule: ${RULES.join(", ")}, not ${rule}`);
}
// ---- fix 2 (a): class evidence decides by code ----
/** the oracle(s) with the most earlier resolved instances of the node's class, or null when there are none */
export function byEvidence(evidence) {
  const max = Math.max(...ORACLES.map((o) => evidence?.[o] ?? 0));
  return max > 0 ? ORACLES.filter((o) => evidence[o] === max) : null;
}
/** one node's relationships under a variant: { related, by: "evidence" | "score", calls } */
export function decide({ scores, evidence, rule, params, codeEvidence }) {
  const e = codeEvidence ? byEvidence(evidence) : null;
  return e ? { related: e, by: "evidence", calls: 0 } : { related: relate(scores, rule, params), by: "score", calls: 3 };
}

// ---- the state of a signals run's graph just before a node was made: nothing later is looked at ----
/**
 * `g`: a signals run's graph.json; `node`: one of its instances. Returns
 *   evidence   per oracle, how many earlier instances of the node's own class (its deepest class; no ancestor, no
 *              subclass) had a relationship resolved by a read signal before the node was made
 *   related    per oracle, the names of earlier instances related to it by then, the resolved ones first (what the
 *              context text shows)
 */
export function signalsState(g, node) {
  const T = Date.parse(node.made_at);
  const earlier = g.instances.filter((j) => j.id !== node.id && Date.parse(j.made_at) < T);
  const evidence = Object.fromEntries(ORACLES.map((o) => [o, 0]));
  const related = Object.fromEntries(ORACLES.map((o) => [o, []]));
  for (const o of ORACLES) {
    const res = earlier.filter((j) => j.relationships.some((r) => r.oracle === o && r.state === "resolved" && Date.parse(r.resolved_at) < T));
    const likely = earlier.filter((j) => !res.includes(j) && j.relationships.some((r) => r.oracle === o && Date.parse(r.made_at) < T));
    evidence[o] = res.filter((j) => j.classes.some((c) => node.classes.includes(c))).length;
    related[o] = [...res, ...likely].map((j) => j.names[0]);
  }
  return { evidence, related };
}
