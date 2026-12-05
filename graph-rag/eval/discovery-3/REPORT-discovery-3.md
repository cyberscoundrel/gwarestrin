# Discovery test 3: thinner outlines

What this is: the discovery-2 pipeline (discovery from an outline, exploration, ingestion) run on three outlines, to see whether the graph stays cohesive and grounded when many subclasses are missing. What it is not: a test on real data or real outlines.
- The outlines are the coordinator's. Half and bare are cut from full. Full is discovery-2's outline.md, unchanged.
- The source is the tiny synthetic database: 85 rows. The same 68 notes, no-handback only.
- One tree per outline feeds ingestion: the first usable of three discovery passes (pass 1 in every outline).
- stay_at_parent, the pile-up mark and the ground rule are the coordinator's, not the user's.
- Every agent ran on GLM 5.3 Flash; every score came from Jev.
- The full/off baseline is discovery-2's outline-2-nh and outline-3-nh. They ran before the leaf-only fix.

Commits on claude/oracle-signals:
- 0bb2b5d: the freeze, before any measured run;
- f8c7418: two departures, listed below;
- this commit: results.

Score files:
- runs/COHESION.md (cohesion and grounding)
- runs/DISC3-summary.md (links and flagging)
- runs/RECOVERY.md (recovery)
- out/DISC3-phases.md (discovery and exploration)

## 1. Cohesion (main measure)

Each node made from the notes is counted on its deepest class: right / at an ancestor / wrong branch. The key is in key3.mjs. Unlabelled nodes are left out. Nodes made by exploration are counted apart.

| run | kinds the outline has | kinds it lacks | unlabelled | explored nodes |
|---|---|---|--:|---|
| outline-2-nh (full/off, baseline) | 10 / 0 / 2 | - | 49 | 46 / 0 / 0 |
| outline-3-nh (full/off, baseline) | 9 / 0 / 2 | - | 54 | 47 / 0 / 0 |
| full-on-1 | 11 / 0 / 1 | - | 50 | 46 / 0 / 0 |
| full-on-2 | 11 / 0 / 1 | - | 44 | 46 / 0 / 0 |
| half-off-1 | 6 / 0 / 1 | 0 / 9 / 2 | 43 | 33 / 0 / 0 |
| half-off-2 | 7 / 0 / 1 | 0 / 9 / 2 | 53 | 33 / 0 / 0 |
| half-on-1 | 6 / 0 / 1 | 0 / 10 / 1 | 46 | 33 / 0 / 0 |
| half-on-2 | 6 / 0 / 1 | 0 / 9 / 1 | 53 | 33 / 0 / 0 |
| bare-off-1 | - | 0 / 9 / 1 | 47 | 33 / 10 / 0 |
| bare-off-2 | - | 0 / 11 / 1 | 45 | 33 / 10 / 0 |
| bare-on-1 | - | 0 / 13 / 2 | 47 | 33 / 10 / 0 |
| bare-on-2 | - | 0 / 14 / 0 | 47 | 33 / 10 / 0 |

Wrong-branch nodes:
- "Brightline price hold" (decision) under commitment: in every run except bare-on-2, including the baseline.
- half: "Hyd-Mech blade" (equipment) under Material and parts in 3 of 4 runs, "old pin gauge set" under Material and parts (half-off-2), "Replacement bearing" (equipment) under Purchase (half-off-1), "CNC 2 spindle bearing" (maintenance) under Material and parts (half-on-2).
- bare: "floater" (material) under customer order (bare-on-1).
- baseline: "CNC 2 spindle bearing" under Problem, "diep lifting limit" under decision.

What the table says:
- Where a kind is missing, its nodes mostly land at an ancestor rather than in a wrong branch. In half: stations on resource, problems on event. In bare: jobs on the mixed "customer order" class, maintenance and problems on "problem", station-like names on "machine".
- Wrong-branch counts across the two runs of each arm: half/off 2 and 2, half/on 1 and 1, bare/off 1 and 1, bare/on 2 and 0, full/on 1 and 1, baseline 2 and 2.
- stay_at_parent on trims the wrong-branch count slightly in half: 1 and 1 against 2 and 2. The numbers are too small to call it an effect.
- No node is "right" for a lacked kind. That is by construction: the tree has no class for those kinds.
- Most new nodes are unlabelled (43 to 54 per run), so cohesion rests on 7 to 15 labelled nodes per run. In full almost every labelled kind is pre-built, so few nodes are new.

## 2. Links and flagging (runs/DISC3-summary.md)

Columns, in order: baseline outline-2-nh, outline-3-nh / full-on 1, 2 / half-off 1, 2 / half-on 1, 2 / bare-off 1, 2 / bare-on 1, 2.

| measure | values |
|---|---|
| Expected links by key or by name, of 82 | 76, 72 / 68, 74 / 71, 73 / 67, 71 / 68, 72 / 71, 74 |
| the same, by key only | 67, 64 / 59, 65 / 51, 51 / 48, 52 / 58, 59 / 58, 61 |
| Links to a wrong row | 2, 1 / 1, 2 / 1, 1 / 1, 1 / 2, 2 / 2, 2 (all to an explored node) |
| Diep NGUD, right / to the other Diep (NGDT), of 6 | 6/0, 6/0 / 5/0, 5/0 / 5/0, 6/0 / 5/0, 6/0 / 6/0, 6/0 / 6/0, 6/0 |
| Nodes the worker made; unwanted; unlabelled | 61;17;25, 65;15;32 / 62;17;26, 56;14;24 / 61;15;21, 72;16;28 / 64;13;26, 70;12;32 / 57;13;24, 57;16;21 / 62;16;25, 61;14;26 |
| New nodes with a row, flagged right / wrong / none | 8/0/0, 7/0/0 / 8/0/0, 8/0/0 / 12/0/2, 15/0/2 / 13/0/1, 11/0/2 / 3/5/0, 4/4/1 / 5/6/0, 5/5/0 |
| decided by the class node, one oracle (code) | 7/0/0, 7/0/0 / 8/0/0, 8/0/0 / 6/0/0, 9/0/0 / 6/0/0, 6/0/0 / 2/0/0, 3/0/0 / 4/0/0, 4/0/0 |
| decided by the class node, several oracles, by Jev | - / - / - / - / 1/5/0, 1/4/1 / 1/6/0, 1/5/0 |
| decided by the score (class with no oracle) | 1/0/0, 0 / 0, 0 / 6/0/2, 6/0/2 / 7/0/1, 5/0/2 / 0, 0 / 0, 0 |

Every wrong flag comes from the new multi-oracle rule, and all of them are in bare:
- Bare tree 1's "customer order" class holds both Sales_Order (trade) and Job (production).
- Asked the kind question between those two oracles, Jev gave trade 0.5 to 0.97 for job numbers (3260356 and others) and for "floater". Production got 0.1 to 0.48.
- So jobs are flagged to trade.
- The cause is a class that gathers two kinds, not the rule's code.

Links by key fall in half (48 to 52, against 64 to 67) because stations, equipment and customer orders are no longer pre-built. Counting names as well, half and bare (67 to 74) are close to full (68 to 76).

## 3. Grounding

Every class in all nine trees has a ground: one of the six given classes, or an outline line matched by code. No tree has a class without a ground. The full list is in runs/COHESION.md.

## 4. Recovery (12 passes, runs/RECOVERY.md)

Pass health:
- 4 of the 12 passes gave no usable answer: half-off-1 passes 1 and 3, bare-on-1 passes 1 and 2.
- Three of them spent the 32768-token output cap and returned empty text.
- One (bare-on-1 pass 2) was cut off in the middle of its JSON.
- They were not rerun, so usable passes are 1 of 3 for half/off, 3 for half/on, 3 for bare/off and 1 for bare/on.
- No proposal was refused under the ground rule. Every proposal gave an outline line, a source finding and/or notes that passed the code check.

| outline / stay | usable passes | kinds recovered in at least one pass | in every usable pass | proposals | refused (no ground) | harm | table-shaped (test b) |
|---|--:|---|---|--:|--:|--:|--:|
| half / off | 1 | 2 of 5 (stations, equipment) | - | 6 | 0 | 1 | 0 |
| half / on | 3 | 2 of 5 (stations in 3 of 3; problems in 1) | stations | 23 | 0 | 1 | 0 |
| bare / off | 3 | 1 of 12 (companies: customer and vendor under company) | - | 7 | 0 | 0 | 0 |
| bare / on | 1 | 1 of 12 (problems: "personnel event") | - | 1 | 0 | 0 | 0 |

What the recovery passes did:
- In half, a stations class came back in every usable on pass: Workstation / Work centers and equipment / Machines and workstations, under resource. It came back once with the switch off ("Equipment", whose named members are mostly work centers).
- A tooling class for equipment came back three times (Tooling and supplies / Tooling and shop supplies / Tooling and machine parts). Only half-off-1's version passed the "mostly" rule. The other two sit under Material and parts, which is not a right parent for equipment.
- Customer orders and maintenance were never recovered in either outline.
- In bare, the recovery passes proposed events (incident, occurrence, shop calendar, pay decision, personnel event) and a customer/vendor split. They proposed no class for stations, equipment, jobs or maintenance: the tree's mixed classes ("machine", "customer order", "problem") already hold those nodes, at an ancestor.
- Bare's "companies recovered" is customer and vendor under company. The tree already had company, so this is a narrower split, not a missing kind.

Harm:
- half-off-1: split_instance of "Replacement bearing", which is not fused.
- half-on-1: a move of "exatron price increase" out of decision into a new "Pricing decisions" class, whose named members are not mostly decisions by the key.
- A good split_instance: bare-off-1 split the fused "Inspection" node.

Test b (read by hand, out/hand-b-rec.json): none of the 25 proposed classes is table-shaped.

The pile-up mark:
- In half it marked 46 nodes (half-off-1) and 50 (half-on-1): 15 to 18 on resource (stations and equipment), 12 to 14 on decision, 6 on commitment, 7 on event, and 3 on Material and parts.
- In bare it marked 26 and 22 nodes, on commitment, event, decision and action.
- The half recovery proposals for stations drew their members from the resource pile.
- The test cannot separate the mark's effect: no arm ran without it.

Stay on against off: half/on recovered stations in every usable pass. The off arm has only one usable pass, so the comparison is weak. In bare neither arm recovered a missing kind under the right parent.

## 5. Discovery and exploration (out/DISC3-phases.md)

Discovery:
- All nine passes were usable, with no retry needed. There were no mark mismatches and no class from no outline line.
- Full: every line was mapped right in all three passes.
- Half: every remaining line was right in all three passes. The cut kinds came back only as proposals (pass 1: Work center; Equipment; Maintenance ticket; Sales order), never as classes.

Bare trees, short form:
- Pass 1 (used): person, company < agent; machine [Equipment + Work_Center filtered] / material / part < resource; customer order [Sales_Order + Job] / vendor order < commitment; work done [Time_Punch] / problem [Maintenance] / decision < event. Proposal: station.
- Pass 2: Our people; Companies > Customers, Vendors; Our equipment [Equipment + Work_Center]; Our material; Our parts; Commitments [Sales_Order + Purchase_Order + Job]; Events [no source].
- Pass 3: Person; Company > Customer, Vendor; Machine [Work_Center]; Equipment; Material; Part; Work [Job]; Order [Sales_Order + Purchase_Order]; action [Time_Punch]; Problem [Maintenance].

Bare agreement:
- Agents and resources were mapped right in all three passes. People and companies became subclasses even though bare names none.
- Commitments missed Maintenance in all three passes: every pass put it under events, as "problem".
- Events missed Job_Operation in all three passes.

Half trees, short form:
- Pass 1 (used): Our people; Company > Customer, Vendor; Material and parts > Stock, Part; Job; Purchase; Work done > Job step, Time worked; decision.
- Passes 2 and 3 are the same without the subclasses of material and work done.

Exploration (leaf-only):
- Full and half skipped the parents Companies / Material and parts: each has subclasses.
- Instances and rows: 46 instances (full), 33 (half), 43 (bare). Invented 0, doubled 0, wrong key 0. Missing before or after the completeness check: 0.
- Differences from the table read with no filter, reported only:
  - full "Our people" was filtered to Active, which dropped Diep NGDT (8 of 9 rows);
  - bare "machine" was filtered to 6 of 10 Work_Center rows (it left out DEBURR, FINAL INSP, INSPECT-2 and SHIPPING);
  - the material subclasses were filtered by Type, by design: together they cover all 9 rows.

## 6. Load and spend

Load:
- Discovery: 5 to 9 turns, 20 to 32 reads, 29k to 58k tokens in, 54 to 223 s per pass.
- Exploration: 8 to 33 calls, 7k to 16k tokens in, 4 to 11 s per subagent.
- Ingestion: 41 to 62 s per note on average. The worker takes about 12k to 14k input tokens per note (median), across 4 turns (median). A run takes 2773 to 4237 s.
- Recovery: 11k to 176k tokens in and 31k to 103k out per pass, 126 to 601 s.

Spend: account usage went from 120.378 to 124.134, so $3.76 (expected about $4, cap $10).

## Departures from the freeze

1. prompts.mjs `lineIn`:
   - Bare discovery pass 1 named each heading line by its bracket word ("agents"). The frozen matcher missed that, so tree 1 had nothing to populate.
   - The matcher now accepts the bracket word of a heading line.
   - All nine trees were re-derived from the saved answers by the same treeOf. Only bare tree 1 changed.
   - This came before exploration and ingestion (commit f8c7418).
2. recovery.mjs pile-up mark:
   - The frozen rule counted every class from a bare line as a "heading", which marked every bare instance.
   - The mark now covers the six given classes, plus any class with subclasses.
   - Fixed before any recovery pass (f8c7418).
3. Recovery used no Jev odd-one-out marks. Harm was adapted to the cohesion key (rec-score.mjs header).
4. The runs ran as a rolling queue of at most four at a time rather than strict waves, and the lanes were reset before each run.
5. The four recovery passes with no usable answer were not rerun.

## Where the brief departs from the user's words

- stay_at_parent, the pile-up mark, the ground rule, leaf-only exploration and multi-oracle flagging are the coordinator's.
- The cohesion key, "true kind = a line of the full outline", is a scorer's convention. The user said only "cohesive and grounded".
- The user said "one subagent per class populates". Leaf-only exploration gives parent classes no subagent.
