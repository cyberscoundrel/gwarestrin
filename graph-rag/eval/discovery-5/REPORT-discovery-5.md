# Discovery-5: an orchestrating agent merges five discovery passes into one tree

**Takeaway.** Merging gives one stable tree, and the no-table kinds survive into it.

The five merges of the D1 set agree closely:
- By name, 18 classes are in all five merged trees. By hand, about 21, counting work done or clock punch, and problem or maintenance ticket, as one each.
- Every D1 merge keeps all four no-table kinds as classes with no data source: temporary worker, storage place, department and the customer's own purchase order.
- In each D1 input pass, only 0 to 4 of the four were classes.
- No merged class lists no pass. None cites a clue id that does not exist. Only one class, D1-5's "person", cites no checked clue at all.

Merging did not clean what the passes shared:
- The mixed "order" class (sales orders + purchase orders) is in all eight merged trees.
- 7 to 9 table mirrors remain per tree.
- 1 to 3 record-named classes remain per tree, "customer purchase order" in all eight.

The majority baseline (code, no model) gets the same core but loses temporary worker and storage place. The second baseline (majority plus no-source classes on a verified clue) adds them back, and "supply" too.

On the merged tree, ingestion (two runs) ends about where discovery-3's bare runs did:
- links by key or name: 73 and 72 of 82, against 68 and 72;
- wrong-row links: 2 each;
- Diep: 6 of 6 right.

What did change:
- Flagging has no wrong flags: 7 right, 0 wrong, 2 none; and 7, 0, 0. Discovery-3's bare runs had 3 or 4 right against 5 or 4 wrong, because the "order" class there no longer mixes jobs with sales orders.
- Cohesion: 6 of the notes' nodes per run now sit right on a kind the bare outline lacks, against 0 before.

**Notes filled the no-source classes:** 11 nodes from 9 notes in run 1, and 8 nodes from 6 notes in run 2. Examples:
- Rack C, C1 and C2 on storage place;
- Andre on temporary worker;
- PO 4471 on customer purchase order;
- accounting, HR and payroll on department.

**Spend:** $1.01 this round.

## What this is and is not

**The user's words:**
- "Yes, test it", to the coordinator's "an orchestrating agent that merges five discovery passes into one tree";
- "the discovery process needs to be able to distill useful abstractions from the data sources, even if a count is low it needs to be able to use context clues".

**Standing rulings:**
- 2: recurrence is a signal for a discovered class;
- 5: no person gate; the orchestrating agent makes broad class decisions;
- 3: "A row earns a node when the graph must say something the source cannot hold".

**The merge design is the coordinator's.** That covers the prompt's points, the repeats, the baselines and the scoring list. The wording of the prompt (below) and the hand grouping are mine.

**Setup:**
- inputs: discovery-4's D1 and C trees with their proposals, the five surveys' checked clues (ids namespaced S<n>.c<k>), and the bare outline;
- the stream client (no max_tokens, no turn cap, reasoning sent back), with read access to the sources;
- the same lane and exclusions;
- GLM 5.3 Flash; tiny synthetic database.

**Freeze:** commit ac10621.

**Completeness:** all eight merges and both ingestion runs completed and are usable (68 records each, finished). Nothing was rerun. An ssh drop during the ingestion wait did not affect the runs.

## The merge prompt (merge.mjs MERGE_SYSTEM, in short)

"Five discovery agents each structured a class tree from the same outline and the same data sources. Before them, a survey of the data sources found clues, and code checked each clue against the sources. Your task is to make the one class tree the graph will start from." Then the framework, the outline, the data sources and the read tools, followed by HOW TO MERGE:
- "A class that recurs across the five passes is a signal for it."
- "A kind that no table holds but that rests on a checked clue may be kept even if only one pass made it, because no source can say it. Such a class has no data source."
- "A class is for a kind of thing the organization has or does, never for a kind of record. Do not keep a class only because a table exists."
- "Where the passes disagree on a parent, a name or a source, choose, and say why in one line."
- "Every class lists the passes that had it and the clue ids it rests on. Make no class that is in no pass and rests on no checked clue."
- Map sources with a list-all read, and give populate marks from the outline line.

The answer is discovery JSON plus "passes", "clues" and "why" on each class. The input message holds the five passes as JSON and all the checked clues.

## Stage 1: merged trees and baselines (runs/MERGE5.md)

| tree | classes | temporary worker | storage place | department | customer's own PO | supply / coolant | kinds of 12 | mixed order | record-named | table mirrors | clutter |
|---|--:|---|---|---|---|---|--:|---|---|--:|---|
| merge-D1-1 | 22 | class | class | class | class | proposal | 9 | yes | customer PO | 8 | certified job |
| merge-D1-2 | 21 | class | class | class | class | proposal | 9 | yes | customer PO, clock punch | 8 | – |
| merge-D1-3 | 21 | class | class | class | class | proposal | 10 | yes | customer PO, clock punch, maintenance ticket | 9 | – |
| merge-D1-4 | 28 | class | class | class | class | proposal | 9 | yes | customer PO | 7 | machine under work centre |
| merge-D1-5 | 21 | class | class | class | class | proposal | 10 | yes | customer PO, maintenance ticket | 8 | – |
| merge-C-1 | 23 | proposal | proposal | proposal | class | proposal | 10 | yes | customer PO, time punch, maintenance ticket | 9 | raw stock |
| merge-C-2 | 25 | class | proposal | class | class | proposal | 10 | yes (and on the roots) | same three | 9 | raw stock |
| merge-C-3 | 24 | class | proposal | proposal | class | proposal | 10 | yes (and on the roots) | same three | 8 | raw stock |
| baseline (a) majority | 19 | absent | absent | class | class | absent | 10 | yes | customer PO, maintenance ticket | 9 | – |
| baseline (b) + no-source on a verified clue | 23 | class | class | class | class | class (supply) | 11 | yes | same | 9 | – |
| D1 inputs (5) | 17–24 | 2 of 5 | 1 | 3 | 3 | 1 | 9–11 | 3 of 5 | 1–3 | 7–10 | 0–1 |
| C inputs (5) | 16–29 | 1 | 0 | 1 | 2 | 1 | 10 | 5 of 5 | 0–3 | 6–15 | 0–6 |

Reading the table:
- Every "class" in the no-table columns has no data source.
- The kinds of 12 are the coordinator's yardstick. 9 in three D1 merges: those merges named the time-punch class "work done" under action, or the maintenance class "problem", which the key reads as a heading class.

**The no-table kinds:**
- Every D1 merge kept all four as classes, with the passes and verified clues listed. For example, storage place in merge-D1-1: "Passes 3–4 only proposed it; kept as a class on the verified clue that the shop names these places".
- The C merges, from inputs where these kinds were mostly proposals, kept the customer's own PO in 3 of 3, temporary worker in 2 and department in 1.
- Supply or coolant stayed a proposal in every merge.

**Table mirrors** (beyond the bare outline, one table of their own; lists in MERGE5.md):
- 7 to 9 per merged tree; the inputs had 7 to 10 (D1) and 6 to 15 (C).
- Every merge keeps employee (D1), customer, vendor, work center, sales order, purchase order and job step or operation.
- Merging removes the finer clutter of C-2 (machining and turning centre, forklift, coolant supplier) but keeps "raw stock" in the C merges.

**Passes and clues:**
- No merged class lists no pass.
- No cited clue id fails to exist.
- No class rests only on unverified clues.
- The only class citing no checked clue is merge-D1-5's "person" (it lists passes).

**Consistency:**
- The one table shared by sibling classes is the Material table, under material and part, both with a Type filter (raw against finished). That is intended.
- No transaction table is marked to populate.
- Each D1 merge has one stated populate mismatch: "decision", stated true; the outline makes it false.

**Agreement across the repeats:**
- D1, by name: 18 classes in all five merges (decision, person, employee, temporary worker, company, customer, vendor, department, work center, equipment, material, part, order, sales order, purchase order, customer purchase order, production job, job step). 32 distinct names in all.
- D1, by hand: about 21 in all five, adding storage place or storage location, work done or clock punch, and problem or maintenance ticket.
- C (3 repeats): 22 by name in all three. 26 distinct names.

**Load:**
- D1 merges: 2 to 4 turns, 3 to 11 reads, 10k to 16k output tokens, 75 to 112 s.
- C merges: 3 to 4 turns, 4 to 17 reads, 37k to 40k output tokens, 336 to 377 s.
- The largest single request was 34,248 output tokens (26% of the route's 131,072 ceiling, merge-C-3). D1 requests stayed under 7%.

**Baselines** (baseline.mjs; the hand grouping of every D1 class, written before scoring):
- (a) majority: the groups in 3 or more of 5 passes, 19 groups.
- (b) adds the groups that have no source and rest on a verified clue in any pass: temporary worker, supply, storage place, and the table-less "problem" of D1-5.

## Stage 2: ingestion on merge-D1-1

**Setup:**
- Exploration as in discovery-3: leaf-only, populate classes with a source only. 47 instances; invented 0, doubled 0, missing 0.
- The no-source classes (person, temporary worker, department, storage place, customer purchase order) got no exploration subagent.
- Then two runs of the 68 notes, exactly as discovery-3 ran bare: no-handback arm, stay_at_parent off, the same note worker and its client.

| measure | full/off baseline (outline-2-nh, 3-nh) | discovery-3 bare-off-1, 2 | merged-1, 2 |
|---|---|---|---|
| expected links by key or name, of 82 | 76, 72 | 68, 72 | 73, 72 |
| the same, by key only | 67, 64 | 58, 59 | 65, 64 |
| links to a wrong row; two nodes for one row | 2;0, 1;0 | 2;0, 2;0 | 2;2, 2;1 |
| Diep (NGUD) right / to the other Diep, of 6 | 6/0, 6/0 | 6/0, 6/0 | 6/0, 6/0 |
| new nodes with a row, flagged right / wrong / none | 8/0/0, 7/0/0 | 3/5/0, 4/4/1 | 7/0/2, 7/0/0 |
| worker's nodes; unwanted; unlabelled | 61;17;25, 65;15;32 | 57;13;24, 57;16;21 | 70;17;32, 68;14;36 |

**Cohesion** (right / at an ancestor / wrong branch, the notes' labelled nodes):

| run | kinds the outline has | kinds the outline lacks |
|---|---|---|
| outline-2-nh | 10 / 0 / 2 | – |
| outline-3-nh | 9 / 0 / 2 | – |
| bare-off-1 | – | 0 / 9 / 1 |
| bare-off-2 | – | 0 / 11 / 1 |
| merged-1 | – | 6 / 7 / 1 |
| merged-2 | – | 6 / 2 / 1 |

- The bare outline names no full-outline kind of its own, so every kind is "lacked" for bare runs.
- The only wrong-branch node, in every run, is "Brightline price hold" (a decision) under commitment.
- In merged-1 the ancestors include "the dock" under storage place: the key reads the dock as a station.
- The explored nodes: 47 right, against discovery-3's 33 right and 10 at an ancestor (its "machine" class mixed equipment and work centres).

**Nodes on classes with no data source** (runs/LANDING5.md):
- merged-1: 11 nodes from 9 notes. "Darrin S." and "Kayla" on person; "PO 4471" and "Brightline's PO" on customer purchase order; "accounting" and "HR" on department; "the dock", "Rack C", "C1" and "C2" on storage place; "Andre" on temporary worker.
- merged-2: 8 nodes from 6 notes. The same, with "payroll" on department, and without the dock, accounting, HR or Brightline's PO.
- Kayla, the temp who converts to permanent, was put on person both times, not on temporary worker.

## Spend

Account usage went from 125.958 to 126.965, so $1.01 for the merges, exploration and the two ingestion runs (stop line $4). About $8.03 is left.

## Departures

1. **The hand grouping and both baselines are built from discovery-4's D1 trees by code** (baseline.mjs).
   - The given class "decision" stays the given class in the baselines.
   - Baseline (b) also takes D1-5's table-less "problem", which rests on a verified clue.
2. **Stage 2 used merge-D1-1 (the first usable)** as out/bare/tree-1.json. Exploration and ingestion ran discovery-3's code unchanged, through the copies in this directory. Only the run names and score lists were changed.
3. **The cohesion key reads some no-source landings as ancestors.** "The dock" is a station by its name label. I did not change the key.
4. **An ssh drop during the stage 2 wait;** the runs were unaffected and nothing was rerun.

## Whose is what

- **The user's:** "Yes, test it" and the quoted words; rulings 2, 3 and 5.
- **The coordinator's:**
  - the merge design (inputs, the prompt's points, repeats);
  - the two baselines;
  - the scoring list;
  - the 12-kind yardstick.
- **Mine:**
  - the prompt's wording;
  - the clue namespacing;
  - the hand grouping;
  - the scorer's rules (score5.mjs header);
  - the landing count;
  - the Darkbloom exclusion and the 86,400 s timeouts carried over.
