# Recovery-4: a statement of what a class would change, in place of the count bar

**Takeaway.** Swapping the count bar for a statement of what a class would change did not make the passes agree more. In each graph, the same number of classes appear in three or more of five passes as before: 2 in half and 3 in bare.
- In half, the set of classes changed. A temp-worker class appears now (3 of 5, none before). Tooling drops from 4 of 5 to 3 of 5 by hand, and the grouping rule splits it to 2.
- In bare, customer and vendor drop from 4 to 3 of 5, and temp worker rises from 3 to 4 of 5.
- The agents did decline things on stated value, often in the four terms they were given: "nothing the graph could newly do", "gaining the graph nothing".
- Zero stated changes were contradicted by the code checks. But the checks are weak: most members have no resolved key, so the flagging check comes out "unknown", and the relationship check almost always passes.
- Every proposed class claims placing, relationships and lasting; only flagging is sometimes marked "none". My reading is that the declines look like real weighing, while the stated changes on accepted classes read more like a justification written to the template. That reading is mine.
- Harm in half rose from 2 to 4: the same split of the "Replacement bearing" node, which the key does not count as fused, now in 3 passes, plus one split of "inspect". Bare had no harm in either.
- Spend this round: $0.19.

## What this is and is not

**The user's words:**
- "are the agents capable of using some discretion, i dont know how to generalize this but like can they judge how much value they would add to the graph structure"
- then "test it".

**The generalization is the coordinator's, not the user's:** the four changes (placing, flagging, relationships, lasting), the sentence "A class earns its place when the graph can do something with it that it cannot do now", and the "changes" field.

**Same as recovery-3's arm A:**
- the stream client (no max_tokens, no turn cap, reasoning sent back, 15-minute idle abort only);
- the lane (litellm timeouts of 86400 s; OpenInference and Darkbloom ignored);
- the direction text, the ground rule, and the pile-up mark off.

**What changes:**
- One prompt change (arms4.mjs).
- Graphs half-off-1 and bare-off-1 (discovery-3's final graphs), five passes each: 10 passes on GLM 5.3 Flash.
- "Before" is recovery-3's arm A on the same graphs, reused, not rerun.

**Freeze:** commit 8dccf7e, before any measured pass. Tiny synthetic database.

**The removed text** (one sentence, from tree-pass's prompt):
> A change needs evidence across several instances and several notes, not one odd case.

In its place goes the coordinator's text, verbatim. It begins "A class earns its place when the graph can do something with it that it cannot do now." and ends "Say in no_change_because what you weighed and declined, and why."

The JSON template's new_subclass gains `"changes": {"placing": "...", "flagging": "...", "relationships": "...", "lasting": "..."}`. The sentences around the removed one stay:
- "No change is an easy and respectable answer, and often the right one."
- "A merge needs the most evidence of all, because it retires a class."

## 1. Per graph, before against after (runs/RECOVERY4.md)

| graph | arm | usable passes | proposals | classes in 3+ of 5 passes | harm | record-shaped (my reading) |
|---|---|---|--:|---|--:|--:|
| half-off-1 | before (count bar) | 5 of 5 | 19 | Tooling and supplies (4), Machine / Work center (3) | 2 | 0 |
| half-off-1 | value statement | 5 of 5 | 25 | Temp (3), Work center / Machines and work stations (3); tooling by hand 3 (Tooling / Tooling and supplies / Tooling and shop supplies, split 2 + 1 by the grouping rule) | 4 | 0 |
| bare-off-1 | before (count bar) | 4 of 5 | 15 | customer (4), vendor (4), temp worker (3) | 0 | 0 |
| bare-off-1 | value statement | 5 of 5 | 17 | temp worker (4), customer (3), vendor (3) | 0 | 0 |

- No proposal was refused for having no ground.
- Missing kinds against the full-outline key, which is the coordinator's yardstick and not the user's:
  - half: stations in 3 of 5 passes (before: 3); equipment in 2 (before: 0);
  - bare: companies (the customer/vendor split) in 3 (before: 4); equipment in 2 (before: 1).
- Record-shaped: none. The nearest is bare pass 4's customer and vendor, whose members-are lines say "the ones holding customer records in the trade system" and "vendor records". The members are companies, so I read them as things; the wording leans on the records.

## 2. Every new class (value statement passes)

Abbreviations: P = placing, F = flagging, R = relationships, L = lasting.
- "Stated" shows which of P/F/R/L the agent claimed.
- "Flag check" compares the source tables of the members' resolved rows with those of the parent's other members (anyone on the parent or any class below it).
- "Rel. ends new" counts relationship ends keyed by phrase, side and the other end's class, and how many of the members' ends the parent's other members do not have.

| class | parent | members | passes of 5 | stated | flag check | wrong flags taken in (bare) | rel. ends new | contradicted |
|---|---|--:|--:|---|---|--:|---|---|
| Temp / Temp workers (half 1, 2, 5) | Our people | 2 | 3 | P F R L | unknown (no key) | – | 4 of 4 | 0 |
| Work center / Machines and work stations (half 1, 4, 5) | resource | 7 | 3 | P R L; F in pass 1 only | unknown (no key) | – | 16 of 16 | 0 |
| Tooling (half 3) | resource | 3 | 1 (2 with pass 4 by the rule) | P F R L | unknown | – | 4 of 4 | 0 |
| Tooling and supplies (half 4) | resource | 5 | 2 by the rule | P R L | unknown | – | 5 of 5 | 0 |
| Tooling and shop supplies (half 5) | Material and parts | 3 | 1 | P F R L | unknown | – | 3 of 3 | 0 |
| Prospective customer (half 5) | Company | 2 | 1 | P F R L | unknown | – | 1 of 1 | 0 |
| temp worker / temporary worker (bare 2, 3, 4, 5) | person | 2 | 4 | P F R L | unknown (no key) | 0 | 4 of 4 | 0 |
| customer (bare 2, 3, 4) | company | 7 | 3 | P R L; F in pass 4 only | true (customer vs vendor) | 0 | 20 of 20 | 0 |
| vendor (bare 2, 3, 4) | company | 8–9 | 3 | P R L; F in pass 4 only | true (vendor vs customer) | 0 | 6–7 of 6–7 | 0 |
| equipment (bare 5) | resource | 10 | 1 (2 with pass 2) | P F R L | true (equipment vs material, work centre) | 0 | 11 of 14 | 0 |
| equipment (bare 2) | machine | 5 | 2 | P R L | true (equipment vs work centre) | 0 | 7 of 9 | 0 |

What the checks show:
- **Contradicted claims: 0.**
- **The flagging check is by table, as the brief asked.** By data source (oracle), customer and vendor sit in the same source (trade). That is what the agents in bare passes 2 and 3 said: "Not improved — customers and vendors both live in the trade source". Bare pass 4 claimed flagging, on the tables.
- **No proposed class takes in any of bare-off-1's 5 wrong oracle flags** (i53, i58, i61, i76, i83: job and order nodes flagged to trade).
- **The relationship check is rough.** Relationships are free text, so a member's phrase is almost never on another member, and it rarely could contradict a claim.

## 3. The thin kinds from before

| kind | value statement: proposed / declined |
|---|---|
| temp worker | proposed in 7 of 10 (half 3, bare 4). Declined once: bare pass 1, "only Andre i84 and Kayla i88, whose Staffmark and temp-assignment relationships already say it, and it does not last — ux-au04 records Kayla accepting the permanent job" |
| storage rack | proposed 0. Declined in bare passes 2 and 4: "a 'storage rack' class for i70/i71 was declined (two note-only instances, nothing the graph could newly do)" |
| safety or personnel events | proposed 0. Declined in half pass 3: "a safety subclass under event for i55/i76 (two instances whose only shared trait, involving a person, is already visible from event)" |
| agreement | proposed 0. Declined in bare pass 3: "an 'agreement' class for i77 and i89 — two one-off promises with nothing else in common" |

## 4. Discretion

**The agents did decline on value, not on counts.** Two quotes:
- half pass 2: "a split of decision into pricing/staffing/scheduling — the outline already carries that wording, every member sits correctly on decision, and no instance or section would be better placed, so it adds nothing the graph can do"
- bare pass 5: "a former-employee class for i6 (one instance hung on an ERP status field, gaining the graph nothing)"

In bare passes 1 and 5, two of five, the customer/vendor split was declined because it "mirrors trade's dbo_Customer and dbo_Vendor tables" and "flagging fails".

**Real weighing, or justification after the fact? My reading, marked as mine:**
- The declines read as real weighing. They name a dimension, look at the graph, and conclude it adds nothing (placing already right, relationships already carry it).
- The stated changes on proposed classes read more like a template filled in after the decision. Every proposed class claims placing, relationships and lasting. Only flagging is ever marked "none", and only where the data source plainly matches.
- "Lasting" is claimed even where the agent says the membership ends: the temp class with Kayla converting to permanent.
- The value statement filters at the edges (fewer storage racks, agreements and decision subclasses than before). It does not make the passes agree on what to propose.

## 5. Load, spend

| graph | output tokens (5 passes) | of it reasoning | input tokens | seconds per pass | turns |
|---|--:|--:|--:|---|---|
| half-off-1 | 180,860 (before: 157,887) | 163,316 | 814,784 | 45–242 | 5–9 |
| bare-off-1 | 170,986 (before: 131,274) | 156,711 | 611,234 | 44–278 | 3–6 |

- The largest single request was 29,535 output tokens.
- No pass ended without an answer.
- Spend: account usage went from 125.132 to 125.317, so $0.19 (stop line $2).

## Departures

1. The grouping rule (same compact name, or member overlap of 0.5 or more) is recovery-3's. It splits the half tooling class (members of 3 and 5 overlap below 0.5 in one pairing). The table shows both counts.
2. The flagging check compares source tables, as the brief asked, not data sources (oracles).
3. The hand readings for the before passes are recovery-3's, reused.

## Whose is what

- **The user's:** the question and "test it".
- **The coordinator's:**
  - the generalization into four changes and its wording;
  - the removal of the count bar;
  - the code checks' design;
  - the arm A direction, its last clause included;
  - the ground rule;
  - the full-outline key as yardstick.
- **Mine:**
  - how each check is computed (keys, table sets, relationship-end keys, "claimed" read as text that does not start with none/n/a/no/not);
  - the hand readings;
  - the reading in section 4;
  - the Darkbloom exclusion and the 86400 s timeouts carried over from recovery-2.
