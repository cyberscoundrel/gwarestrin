# Recovery-3: class analysis may propose a distinction seen only in the data sources

**Takeaway.** With the new direction, the bare passes now split company into customer and vendor: 4 of 5 passes in both arm A and arm B, against 1 of 6 before.
- These classes are grounded on source findings as well as on outline lines and notes. They are roles the shop has, not records.
- Nothing else in bare changed much. The passes still decline the thin candidates (temp workers, racks, safety events) as resting on "only about two instances and two notes", not because the outline lumps them.
- In half, A and B keep finding a machines/work-centre class and a tooling class. Before, about half the passes also proposed decision and event subclasses (staffing decisions, safety events); now none do.
- Missing kinds recovered against the full-outline key barely move: half stations 3 of 5 (A) and 2 of 5 (B), plus equipment 2 of 5 (B); bare companies 4 of 5 in both arms.
- Arm B (the rough-outline sentence) adds nothing measurable over arm A.
- No proposal was refused for having no ground. My hand reading found no record-shaped class. Harm is 0–2 per arm, all of it splits of an instance that is not fused, the same kind as before.
- Two of the 20 passes gave no answer (half B pass 5, bare A pass 1). Each ended on a reasoning-only turn with finish "stop" and empty content, as in recovery-2.
- Spend this round: $0.34.

## What this is and is not

**Same as recovery-2 (unchanged):**
- the stream client: no max_tokens, no turn cap, reasoning sent back, a 15-minute idle abort only;
- the lane: litellm timeouts at 86400 s, OpenInference and Darkbloom ignored;
- the graphs: discovery-3's final graphs of half-off-1 and bare-off-1;
- the rest of the "directed" prompt and the ground rule.

**What changes:**
- Only THE DIRECTION text (arms3.mjs).
- The pile-up mark is off everywhere.
- Five repeats per graph and arm: 20 passes on GLM 5.3 Flash.

**Before:** recovery-2's six passes on each of the two graphs (old direction; three with the pile-up mark on, three off).

**Freeze:** commit 5e1a331, before any measured pass. Tiny synthetic database.

**The user's decision:**
- The coordinator asked "Should a distinction seen only in the tables enter the graph only through the outline?"
- The user chose "No, let analysis propose": a button worded by the coordinator, the decision the user's.

**The user's earlier words, still standing:**
- the process is "intended to coerce the graph to better generalize the organization not as an exploration tool";
- classes copied from tables are "abstractions that are only meaningful to the erp software it comes from";
- the outline is "a rough outline of the structure to grow off of based on what the people who are involved at a high level determin are good abstractions".

**Arm A's direction** is the coordinator's wording. Its last clause, "a class is for a kind of thing the organization has or does, never for a kind of record", is the coordinator's interpretation of the user's words, not the user's.

**Arm B** is A plus the coordinator's sentence quoting "a rough outline of the structure to grow off of".

## 1. Per graph and arm (runs/RECOVERY3.md)

Missing kinds are counted against the full-outline key (key3.mjs). That key is the coordinator's yardstick, not the user's.

| graph and arm | usable passes | missing kinds recovered (passes) | in every pass | proposals | refused (no ground) | harm |
|---|---|---|---|--:|--:|--:|
| half-off-1 BEFORE (recovery-2, 6 passes) | 6 of 6 | stations (3) | none | 22 | 0 | 3 |
| half-off-1 arm A | 5 of 5 | stations (3) | none | 19 | 0 | 2 |
| half-off-1 arm B | 4 of 5 | stations (2), equipment (2) | none | 7 | 0 | 1 |
| bare-off-1 BEFORE (recovery-2, 6 passes) | 6 of 6 | companies (1), equipment (1) | none | 16 | 0 | 1 |
| bare-off-1 arm A | 4 of 5 | companies (4), equipment (1) | none | 15 | 0 | 0 |
| bare-off-1 arm B | 5 of 5 | companies (4), equipment (1) | none | 15 | 0 | 0 |

The bare tree already had a company class, so "companies" recovered here means customer and vendor under company: a narrower split, not a kind that was missing from the tree.

Harm:
- split_instance of "Replacement bearing" (half A pass 2, half B pass 1) and of "inspect" (half A pass 3). Neither node is fused by the key.
- bare A and B: 0.
- The fused "Inspection" node was split well in 4 of 5 bare A passes and 4 of 5 bare B passes.

Other proposals:
- in half, i48 "PO 4471" moved to Job (A 4 of 5, B 2 of 5);
- i94 moved to decision;
- i35 "Trirniox" moved to Company.

## 2. Every new class (full table, with members, ground and hand reading, in runs/RECOVERY3.md under "Every new class")

| class (names across the repeats) | parent | members | graph / arm | passes of 5 | ground | my reading |
|---|---|--:|---|--:|---|---|
| customer | company | 7 | bare A | 4 | outline line + source finding + notes | thing (a role the shop has; mirrors dbo_Customer and the full outline names it) |
| vendor | company | 8–9 | bare A | 4 | same | thing (same, dbo_Vendor) |
| temp worker | person (one pass: agent) | 2 | bare A | 3 | same | thing |
| storage rack | resource | 2 | bare A | 1 | same | thing |
| equipment | resource | 5 | bare A | 1 | same | thing (a mixed bag defined by what it is not) |
| customer | company | 7 | bare B | 4 | same | thing |
| vendor | company | 8–9 | bare B | 4 | same | thing |
| temp worker | person | 2 | bare B | 2 | same | thing |
| equipment | resource | 10 | bare B | 1 | same | thing (forklifts, gage sets, racks, fridge, time clock) |
| Tooling and supplies / Tooling and consumables | Material and parts | 3–5 | half A | 4 | same | thing |
| Machine / Work center | resource | 5–7 | half A | 3 | same | thing ("Work center" borrows the ERP table's name; the full outline says Stations) |
| Machine / Work center | resource | 6–7 | half B | 2 | same | thing (same note) |
| Tooling / Tooling and consumables | resource; Material and parts + resource | 3–5 | half B | 2 | same | thing |

- Every accepted class carried all three grounds (outline line, source finding and notes), and every one passed the code check.
- **Record-shaped classes: none by my reading.** The nearest are customer/vendor, which mirror two tables, and "Work center", which uses a table's name. All of them name things or roles the shop has. Their members-are lines describe companies and stations, not rows.

## 3. Agreement (classes in three or more of the five passes)

| graph and arm | groups in three or more passes |
|---|---|
| bare A | 3: customer (4), vendor (4), temp worker (3) |
| bare B | 2: customer (4), vendor (4) |
| half A | 2: Tooling and supplies / Tooling and consumables (4), Machine / Work center (3) |
| half B | 0 |
| before, bare (6 passes) | 0 |
| before, half (6 passes) | 3: machines/work-centres, staffing decisions, tooling (3 each) |

## 4. Does arm B change what the bare passes say about the outline?

Hardly. Before, the bare passes leaned on the outline and the table rule; under A and B they lean on the evidence bar.

Before (recovery-2), pile on pass 3:
> "company should not be split by customer/vendor roles since the sources' own Customer and Vendor tables (r9, r10) miss members the graph rightly keeps ... and classes may not be shaped after source tab[les]"

Under the new direction:
- Arm B pass 4: "Other candidate distinctions — temp workers i84/i88, racks i70/i71, safety events i65/i85 — each rest on only about two instances and two notes, below the several-instances-and-several-notes bar, so I left them unproposed."
- One arm B pass (pass 2) still declined the customer/vendor split, and said the outline was the reason: "the company class deliberately spans customers and vendors (its description says so, and the trade source's separate customer/vendor lists are ERP record-keeping)".

Arm A says the same as arm B. The rough-outline sentence shows no visible effect.

## 5. Load, spend

Per arm, over five passes:

| graph / arm | output tokens | reasoning tokens | input tokens | seconds per pass |
|---|--:|--:|--:|---|
| half A | 157,887 | 145,152 | 780,729 | 47–309 |
| half B | 111,811 | 104,249 | 526,737 | 9–144 |
| bare A | 131,274 | 121,157 | 635,825 | 31–250 |
| bare B | 200,894 | 188,525 | 809,796 | 24–477 |

- Passes took 1 to 7 turns.
- The largest single request was 31,032 output tokens.
- Tool-call markup inside reasoning: 0.

Spend: account usage went from 124.791 to 125.131, so $0.34 (stop line $3).

## Departures

1. The two passes with no answer were not rerun.
2. Grouping across repeats is mine: the same compact name, or member overlap (Jaccard) of 0.5 or more.
3. The hand reading (thing or record) is mine. It comes from each class's name, its members-are line and its members, read after the passes. It is written in out/hand-rec3.json and counted in the "record-shaped" column.
4. "Before" mixes three passes with the pile-up mark on and three with it off, because recovery-2 ran both.

## What is mine (and the coordinator's) against the user's words

**The user's:**
- the decision "No, let analysis propose";
- the three standing quotes above.

**The coordinator's:**
- the wording of both directions, including the clause "a class is for a kind of thing the organization has or does, never for a kind of record";
- the full-outline key as the yardstick;
- the ground rule;
- dropping the pile-up mark.

**Mine:**
- the grouping rule;
- the hand readings;
- the Darkbloom exclusion and the 86400 s timeouts carried over from recovery-2.
