// Recovery-3: the two directions (the coordinator's wording, from the user's decision "No, let analysis propose"). Only
// THE DIRECTION of tree-pass-2's directed arm changes; everything else of recovery-2's prompt (rulings, research
// sentence, ground rule, JSON template) is unchanged.
import { DIRECTION } from "./directed.mjs";
import { recoverySystem } from "./recovery.mjs";

export const DIRECTION_A = `The direction for this pass (the user's): this process is "intended to coerce the graph to better generalize the organization", not to serve as "an exploration tool" of the data sources. You may propose a class for a distinction you find only in the data sources, when the graph and its notes do not show it yet. Do not propose a class that is only an abstraction of the software the data comes from ("abstractions that are only meaningful to the erp software it comes from"): a class is for a kind of thing the organization has or does, never for a kind of record.`;
export const ROUGH_SENTENCE = `The outline is "a rough outline of the structure to grow off of": a subclass under one of its lines is growth, not a contradiction of it.`;
export const DIRECTIONS = { A: DIRECTION_A, B: `${DIRECTION_A} ${ROUGH_SENTENCE}` };
export function systemForArm(arm) {
  const base = recoverySystem();
  if (base.split(DIRECTION).length !== 2) throw new Error("the old direction is not in the prompt exactly once");
  const s = base.replace(DIRECTION, DIRECTIONS[arm]);
  if (!s.includes(DIRECTIONS[arm]) || s.includes(DIRECTION)) throw new Error("direction not swapped");
  return s;
}
