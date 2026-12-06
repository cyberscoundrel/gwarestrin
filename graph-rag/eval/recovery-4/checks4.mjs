// Recovery-4: code checks of each proposed class's stated changes, for scoring only (never shown to the agent).
//   placing        named members that exist in the graph, and how many sit on a parent of the proposed class or on
//                  another class. Contradicted when placing is claimed and no named member exists.
//   flagging       the source tables of the members' resolved rows against those of the parent's other members (the
//                  instances whose class is a parent or any class below a parent): "true" when no member's table is among the others',
//                  "false" when one is, "unknown" when either side has no resolved row. For bare-off-1, how many of the
//                  run's wrong oracle flags (new nodes the class node flagged to an oracle that is not their true one;
//                  the true one from key3.mjs kindOf's table) fall on the named members. Contradicted when flagging is
//                  claimed and the check says false.
//   relationships  each relationship end of a member, keyed as its phrase (lower case, letters only) plus the class of
//                  the other end; counted against the same keys on the parent's other members: how many of the
//                  members' keys the others do not have, of all the members' keys. Contradicted when relationships is
//                  claimed and the members have no relationship, or every key is also on the others.
//   lasting        no code check.
// A claim is "none" when the text is empty or starts with none, n/a, no or not.
import { readFileSync } from "node:fs";
import { kindOf } from "./key3.mjs";

const { tables: owner } = JSON.parse(readFileSync(new URL("./model/oracles.json", import.meta.url), "utf8"));
const ORACLE_OF = Object.fromEntries(Object.entries(owner).map(([t, o]) => [t.replace(/^dbo_/, "").toLowerCase(), o]));
const claimed = (t) => typeof t === "string" && t.trim() && !/^\s*(none|n\/a|no\b|not\b)/i.test(t);
const tableOf = (i) => { const r = (i.relationships ?? []).find((x) => x.state === "resolved"); return r ? String(r.table).replace(/^dbo_/, "").toLowerCase() : null; };

export function checkClass(c, X) {
  const live = X.G.instances.filter((i) => !i.merged_into);
  const byId = new Map(live.map((i) => [i.id, i]));
  const mem = c.members.map((id) => byId.get(id)).filter(Boolean);
  const memIds = new Set(mem.map((i) => i.id));
  // the parent's other members: instances on a parent or on any class below a parent, the named members left out
  const below = new Set(c.parents);
  for (let grew = true; grew; ) { grew = false; for (const k of X.G.classes) if (!below.has(k.name) && k.parents.some((q) => below.has(q))) (below.add(k.name), (grew = true)); }
  const others = live.filter((i) => below.has(i.classes[0]) && !memIds.has(i.id));
  const placing = { named: c.members.length, exist: mem.length, on_a_parent: mem.filter((i) => c.parents.includes(i.classes[0])).length, elsewhere: mem.filter((i) => !c.parents.includes(i.classes[0])).length };
  const mt = new Set(mem.map(tableOf).filter(Boolean));
  const ot = new Set(others.map(tableOf).filter(Boolean));
  const flagging = { member_tables: [...mt], other_tables: [...ot], members_with_no_key: mem.filter((i) => !tableOf(i)).length, differ: !mt.size || !ot.size ? "unknown" : [...mt].some((t) => ot.has(t)) ? "false" : "true" };
  if (X.wrongFlags) flagging.wrong_flags_on_members = mem.filter((i) => X.wrongFlags.has(i.id)).length;
  const keyOf = (i) => X.G.relations.filter((r) => (r.a === i.id || r.b === i.id) && byId.has(r.a) && byId.has(r.b)).map((r) => `${String(r.how).toLowerCase().replace(/[^a-z]+/g, " ").trim()}|${r.a === i.id ? "a" : "b"}|${byId.get(r.a === i.id ? r.b : r.a).classes[0]}`);
  const mk = mem.flatMap(keyOf);
  const ok = new Set(others.flatMap(keyOf));
  const relationships = { member_ends: mk.length, not_on_others: mk.filter((k) => !ok.has(k)).length, others: others.length };
  const ch = c.changes ?? {};
  const contradicted = [];
  if (claimed(ch.placing) && placing.exist === 0) contradicted.push("placing: no named member exists");
  if (claimed(ch.flagging) && flagging.differ === "false") contradicted.push(`flagging: members' tables (${[...mt].join(", ")}) are also among the parent's others`);
  if (claimed(ch.relationships) && (mk.length === 0 || relationships.not_on_others === 0)) contradicted.push(mk.length ? "relationships: every relationship of the members is also on the others" : "relationships: the members have no relationship");
  return { placing, flagging, relationships, claims: Object.fromEntries(["placing", "flagging", "relationships", "lasting"].map((k) => [k, claimed(ch[k])])), contradicted };
}

/** wrong oracle flags of a run: new nodes the flagging step related to an oracle that is not their true one */
export function wrongFlags(X) {
  const byId = new Map(X.G.instances.map((i) => [i.id, i]));
  const out = new Set();
  for (const rec of X.R.records) for (const n of rec.scoring?.nodes ?? []) {
    const i = byId.get(n.id);
    if (!i || !n.related_to?.length) continue;
    const k = kindOf(i);
    const truth = k.table ? ORACLE_OF[k.table] : null;
    if (truth && !n.related_to.includes(truth)) out.add(n.id);
  }
  return out;
}

export function checksSection(res, runOf) {
  const L = ["", "## Code checks of the stated changes (never shown to the agent)", "", "Checks as in checks4.mjs's header. Relationships are counted by relationship end, keyed by the phrase (lower case, letters only), the side and the other end's class.", "", "| graph and arm | pass | class | parent | members (exist; on a parent / elsewhere) | stated: placing / flagging / relationships / lasting | flagging check (member tables vs others) | wrong flags on members | relationship ends not on others | contradicted |", "|---|--:|---|---|---|---|---|--:|---|---|"];
  res.checks = [];
  let contradictions = 0;
  for (const p of res.passes) {
    const X = runOf(p.run);
    if (p.run === "bare-off-1" && !X.wrongFlags) X.wrongFlags = wrongFlags(X);
    for (const c of p.classes_full) {
      const k = checkClass(c, X);
      contradictions += k.contradicted.length;
      res.checks.push({ arm: p.arm, run: p.run, rep: p.rep, name: c.name, ...k });
      const st = c.changes ? ["placing", "flagging", "relationships", "lasting"].map((x) => (k.claims[x] ? "yes" : "no")).join(" / ") : "(not asked)";
      L.push(`| ${p.arm} | ${p.rep} | ${c.name} | ${c.parents.join(", ")} | ${k.placing.named} (${k.placing.exist}; ${k.placing.on_a_parent} / ${k.placing.elsewhere}) | ${st} | ${k.flagging.differ} (${k.flagging.member_tables.join(", ") || "-"} vs ${k.flagging.other_tables.join(", ") || "-"}; ${k.flagging.members_with_no_key} with no key) | ${k.flagging.wrong_flags_on_members ?? "-"} | ${k.relationships.not_on_others} of ${k.relationships.member_ends} | ${k.contradicted.join("; ") || "-"} |`);
    }
  }
  const wf = runOf("bare-off-1").wrongFlags;
  L.push("", `Contradicted claims in all: ${contradictions}. Wrong oracle flags in bare-off-1's run: ${wf ? wf.size : "?"}${wf ? ` (${[...wf].join(", ")})` : ""}.`, "");
  L.push("## Stated changes, in the agent's words (arm VALUE)", "");
  for (const p of res.passes.filter((q) => q.dir === "VALUE")) for (const c of p.classes_full) L.push(`- ${p.run} pass ${p.rep}, "${c.name}": ${["placing", "flagging", "relationships", "lasting"].map((x) => `${x}: ${JSON.stringify(String(c.changes?.[x] ?? "").slice(0, 220))}`).join("; ")}`);
  L.push("", "## no_change_because (arm VALUE)", "", ...res.passes.filter((q) => q.dir === "VALUE").map((p) => `- ${p.run} pass ${p.rep}: ${JSON.stringify(String(p.no_change_because ?? "").slice(0, 900))}`), "");
  return L;
}
