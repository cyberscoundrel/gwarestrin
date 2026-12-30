// Recovery-4: recovery-3's arm A prompt with one change (the coordinator's generalization of the user's question "can
// they judge how much value they would add to the graph structure"): the count bar is removed and in its place the
// prompt asks what a new class would change; the JSON template's new_subclass gains "changes".
import { systemForArm } from "./arms3.mjs";

export const REMOVED = "A change needs evidence across several instances and several notes, not one odd case.";
export const VALUE_TEXT = `A class earns its place when the graph can do something with it that it cannot do now. For every new_subclass, state under "changes" which of these it improves, with the instance and section ids that show it:
- placing: instances that now sit on the parent, or on a class they are not truly members of, would sit on a class of their own kind;
- flagging: its members are held by a different data source than the other members of the parent;
- relationships: its members take part in relationships the other members of the parent do not;
- lasting: its members will still be members later (a class that is retired never returns).
A proposal that improves none of these is not worth making. Say in no_change_because what you weighed and declined, and why.`;
export const CHANGES_JSON = `"changes": {"placing": "...", "flagging": "...", "relationships": "...", "lasting": "..."}`;
const NS = `{"kind": "new_subclass", "name": "...", "parents": ["..."], "members_are": "one line saying what its members are", "instances": ["i3", "..."], `;
export function systemValue() {
  const base = systemForArm("A");
  if (base.split(REMOVED).length !== 2) throw new Error("the count bar is not in the prompt exactly once");
  if (base.split(NS).length !== 2) throw new Error("new_subclass template not found once");
  const s = base.replace(` ${REMOVED} `, `\n${VALUE_TEXT}\n`).replace(NS, `${NS}${CHANGES_JSON}, `);
  if (s.includes(REMOVED) || !s.includes(VALUE_TEXT) || !s.includes(CHANGES_JSON)) throw new Error("prompt change not placed");
  return s;
}
