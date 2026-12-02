// Round four's one switch on oracle flagging: the evidence rule. Both settings are worked out for every new node.
//   r3    round three's. If any earlier instance of the node's own class is resolved against an oracle, relate the
//         oracle with the most of them, and every oracle that ties for the most; no call. So when the instances point
//         to more than one oracle the majority wins, and a tie relates them all.
//   one   the coordinator's addition, not the user's. Class evidence decides by code only when every resolved
//         instance of the node's class points to the same oracle.
// Where code does not decide, the decision model's scores decide: the top oracle, when its score is `min` or more and
// leads the second by `margin` or more (d-jev.mjs relate, as rounds two and three).
import { byEvidence, relate } from "./d-jev.mjs";

export const EVIDENCE_RULES = ["one", "r3"];
/** how many oracles the class evidence points to */
export const pointing = (evidence) => Object.values(evidence ?? {}).filter((n) => n > 0).length;
/** whether either setting needs the decision model's scores for this node */
export const needsScores = (evidence) => pointing(evidence) !== 1;
/**
 * `evidence`: per oracle, how many other instances of the node's class are resolved against it; `scores`: per oracle,
 * the decision model's score, or null when no call was made. Returns { r3: { related, by }, one: { related, by } }.
 */
export function bothSettings(evidence, scores, params = { min: 0.5, margin: 0.2 }) {
  const withAny = Object.keys(evidence).filter((o) => evidence[o] > 0);
  const byScore = () => ({ related: relate(scores, "top", params), by: "score" });
  return {
    r3: withAny.length ? { related: byEvidence(evidence), by: "class evidence" } : byScore(),
    one: withAny.length === 1 ? { related: withAny, by: "class evidence" } : byScore(),
  };
}
