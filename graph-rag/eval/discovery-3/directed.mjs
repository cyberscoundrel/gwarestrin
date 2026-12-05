// tree-pass-2 arms2.mjs lines 21-35 (THE DIRECTION, split_instance, systemFor), copied unchanged: arms2.mjs runs on import.
import { SYSTEM } from "../tree-pass-2/build.mjs";
import { RESEARCH_SENTENCE } from "../tree-pass-2/research-sentence.mjs";
// THE DIRECTION: the user's, worded close to their words
export const DIRECTION = `The direction for this pass (the user's): this process is "intended to coerce the graph to better generalize the organization", not to serve as "an exploration tool" of the data sources. Derive every class proposal only from what the graph shows: its instances, the notes (sections) about them, and the relationships between instances. Use the data sources only to check facts about particular instances: whether a named thing exists there, what it is, which of two things a name means. Never name or shape a class after a data source's tables, columns or record types: those are abstractions that are only meaningful to the ERP software they come from, not kinds of things in the organization.`;
export const LOOKUP_SENTENCE = 'You can look up a particular instance\'s name in the data sources with source_lookup to check a fact about it, and should do so before proposing a change that depends on such a fact; for each proposal also give "checked_in_sources": what you looked up there and what you found.';
export const SPLIT_INSTANCE = `- split_instance: one instance (node) that stands for two different members, divided into two, saying which of its names, sections and relationships belong to each.`;
export const SPLIT_INSTANCE_JSON = `  {"kind": "split_instance", "instance": "i25", "into": [{"is": "one line saying which member this is", "names": ["..."], "sections": ["ux-..."], "relationships": ["..."]}, {"is": "...", "names": ["..."], "sections": ["..."], "relationships": ["..."]}], "evidence": "..."},`;
const add = (s, after, text) => { if (!s.includes(after)) throw new Error(`prompt anchor missing: ${after.slice(0, 50)}`); return s.replace(after, `${after}${text}`); };
export function systemFor(arm) {
  let s = SYSTEM;
  s = add(s, "- move: one instance moved to another existing class.", `\n${SPLIT_INSTANCE}`);
  s = add(s, `  {"kind": "move", "instance": "i7", "to": "...", "evidence": "..."}`, "");
  s = s.replace(`  {"kind": "move", "instance": "i7", "to": "...", "evidence": "..."}\n]`, `  {"kind": "move", "instance": "i7", "to": "...", "evidence": "..."},\n${SPLIT_INSTANCE_JSON.replace(/,$/, "")}\n]`);
  s = add(s, "Nothing you propose is applied now; a person will read it.", ` ${arm === "directed" ? RESEARCH_SENTENCE : LOOKUP_SENTENCE}\n\n${DIRECTION}`);
  if (!s.includes('"kind": "split_instance"')) throw new Error("split_instance not in the JSON template");
  return s;
}
