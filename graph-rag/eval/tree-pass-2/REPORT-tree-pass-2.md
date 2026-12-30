# Tree pass 2: the research pass rerun with a direction and a narrow lookup

**What this is and is not.**
- **What it is:** one class analysis pass, offline, over the same finished graphs as tree-pass: six main graphs from rounds four, five and seven (19 classes), and round three's roots-1 and roots-2.
- **Nothing was applied.** The proposals are listed for a person to read.
- **No key for new classes.** There is none and none was made.
- **The user's part is the direction**, worded close to their words: the pass is "intended to coerce the graph to better generalize the organization", not "an exploration tool"; class proposals come from the graph structure; the sources' "abstractions that are only meaningful to the erp software" must not shape classes.
- **The coordinator's parts:** the "lookup" arm's one-call restriction, the `split_instance` proposal kind, the amended scoring (fused nodes, table-shaped classes), the arms and the thresholds.

Directory `graph-rag/eval/tree-pass-2/` (copied from `tree-pass/`).
- Freeze: 21353f8 (the direction, the lookup call, `split_instance`, the amended scoring, the test-b criterion), before any pass.
- The two old arms come from `tree-pass/out` and are rescored here; the old figures are shown beside the amended ones.

## The two new arms

**The setup.**
- **Model:** GLM 5.3 Flash, through this work's own stack (project `gwsynth-eval-tree-pass-2`, the 85 standard rows, reads only).
- **The view:** the signals arm's, with the Jev odd-one-out marks copied from tree-pass. No new Jev call was made.
- **Runs:** three repeats on all eight graphs, at most 20 turns: 24 passes an arm.
- **Rows:** counts per table on both lanes used were identical before and after (7, 8, 10, 9, 4, 9, 6, 8, 15, 5, 2, 2).

**directed** is tree-pass's research arm exactly, with all the read tools, including `describe_entities`, which lists tables and columns. It adds the direction and the `split_instance` kind.

**The frozen direction:** "The direction for this pass (the user's): this process is "intended to coerce the graph to better generalize the organization", not to serve as "an exploration tool" of the data sources. Derive every class proposal only from what the graph shows: its instances, the notes (sections) about them, and the relationships between instances. Use the data sources only to check facts about particular instances: whether a named thing exists there, what it is, which of two things a name means. Never name or shape a class after a data source's tables, columns or record types: those are abstractions that are only meaningful to the ERP software they come from, not kinds of things in the organization."

**lookup** has the signals view, the direction, `split_instance`, and one call only: `source_lookup {name}`. Its sentence: "You can look up a particular instance's name in the data sources with source_lookup to check a fact about it, and should do so before proposing a change that depends on such a fact; …"

**How `source_lookup` matches** (code, no model):
- **The rows:** all twelve tables are read once per run through the lane's `read_records`.
- **The match:** a row matches when either
  1. one of its text cells, in compact form (letters and digits only, lower case, "gauge" read as "gage", a trailing "'s" off), equals the name's compact form, or contains it when that form is three characters or longer; or
  2. every significant token of the name (names.mjs tokens without the NOISE words) is among the row's text tokens.
- **What is compared:** every text column, the key included; number columns are not.
- **What comes back:** at most 10 rows, exact matches first, each with its source, table, key and all fields. There is no call that lists tables or columns, and no free query.

**`split_instance`:** one node that stands for two different members, divided into two, with which names, sections and relationships belong to each.

## The amended scoring (applied to the old arms too)

- **Fused node:** its names, each labelled alone, name two or more different rows. A move of a fused node is "fused, moved", not harm. A `split_instance` of a fused node is good; of any other node, harm.

  The fused nodes in these graphs:
  - "inspect" (INSPECT-2 + FINAL INSP) in five graphs;
  - "John F." (employee FRAJ + vendor JOHNH) in guard-off-2 and closing-2;
  - "CNC 2" with "CNC 2 spindle bearing" (hand-one-2);
  - "EPP-D98-1-A" with "COPPERHEAD SOCKET FLOATER" (round three's roots-2).
- **Table-shaped class:**
  - **Test a, by code:** the name or members-are line contains a table name, one of the listed column names, or record, row, table, ERP or dbo. The twelve table names are also hand class names, so test a also catches classes named "customer" or "job". The listing gives the word.
  - **Test b, read by hand by a frozen criterion:** the stated evidence gives a source's structure (a table's rows, a column or field value, the tables a source has) as the ground for the class, rather than notes or relationships. A source cited only to confirm one instance does not count.

## The four arms

Main graphs, 18 passes an arm. Signals and research are from tree-pass; directed and lookup are new.

| | signals | research | directed | lookup |
|---|--:|--:|--:|--:|
| Usable passes | 18 | 16 | 17 | 15 |
| Passes proposing nothing | 8 | 1 | 3 | 3 |
| Proposals (per pass) | 17 (0.9) | 30 (1.7) | 37 (2.1) | 31 (1.7) |
| Harm: old / amended | 1 / 1 | 3 / 2 | 0 / 3 | 6 / 7 |
| Fused, moved | 0 | 1 | 0 | 0 |
| Good: old / amended | 7 / 7 | 9 / 9 | 7 / 10 | 7 / 9 |
| split_instance proposals | - | - | 6 | 3 |
| Table-shaped: test a / test b | 2 / 0 | 11 / 6 | 10 / 1 | 7 / 0 |
| Recur in 2+ of 3 repeats; in all 3 | 11; 9 | 13; 9 | 10; 0 | 8; 6 |

Secondary graphs (round three's roots-1/2), 6 passes an arm:

| | signals | research | directed | lookup |
|---|--:|--:|--:|--:|
| Usable | 6 | 6 | 5 | 4 |
| Proposals per pass | 1.3 | 1.7 | 1.8 | 2.0 |
| Harm: old / amended | 0 / 0 | 2 / 1 | 0 / 0 | 1 / 1 |
| Good amended | 0 | 0 | 1 | 1 |
| Table-shaped: a / b | 8 / 0 | 9 / 3 | 9 / 0 | 6 / 0 |

Load per pass (all graphs):

| | signals | research | directed | lookup |
|---|--:|--:|--:|--:|
| Seconds, median (largest) | 99 (185) | 160 (370) | 243 (512) | 161 (421) |
| Tokens in, median | 7,323 | 51,866 | 76,814 | 17,492 |
| Tokens out, median | 13,959 | 24,535 | 38,689 | 23,120 |
| Turns, median | 1 | 5 | 6 | 2 |
| Stopped at 20 turns | - | 0 | 1 | 0 |
| Failed | - | 0 | 0 | 2 (connection failed) |

**Unusable passes:**
- **research:** two (one unparsable answer, one blank reply).
- **directed:** two (one unparsable answer; one stopped at 20 turns on round three's roots-2).
- **lookup:** six:
  - two "fetch failed" (the model's connection);
  - three with no parsable JSON;
  - one cut off for length (round three's roots-1).

**Research behaviour:**

| | research | directed | lookup |
|---|---|---|---|
| Calls per pass, median (largest) | 18 (24) | 18 (38) | 5 (46) |
| Passes with no call | 1 | 0 | 5 |
| Calls that list tables or columns | 109, in 23 of 24 passes | 137, in all 24 passes | none possible |
| Proposals citing a source finding | 28 of 40 | 25 of 48 | 13 of 43 |

- **The direction did not stop listing.** It did not stop the directed arm listing tables and columns; it listed them in every pass.
- **What the lookup arm looked up:** mostly names that are not in the sources, to confirm their absence: "Trirniox" 13 times, "John Henry Foster" 10, "Brightline" 8, "payroll", "Corvane Medical", "Vrothaerk Machining" and "Kayla" 7 each.

## Table-shaped classes, listed

**Test b (read by hand), 10 cases:**
- **research:**
  - "Coolant Vendor" (rests on dbo_Vendor's Supplies column);
  - "Temp Employee" (dbo_Employee's Type field);
  - "Service Vendor" ("dbo_Vendor distinguishes service vendors by its Supplies field");
  - the Work Center split "Inspection Station / Machining and Cutting Station" and "Inspection Station" (dbo_Work_Center's two records);
  - "Purchase Order Record" (the dbo_Purchase_Order table's two rows);
  - round three's "customer" and "vendor" (dbo_Customer's and dbo_Vendor's rows);
  - "customer order" (each "traces to a record in the trade source").
- **directed:** "Shop Supply" (its boundary is dbo_Material's Type field).
- **lookup:** none.
- **signals:** none.

**Test a (by code)** caught 2 classes in signals, 20 in research, 19 in directed and 13 in lookup (main and secondary together); every one is listed in `out/score2.md` with the word that matched.
- **Most matches are hand-class words:** "customer", "vendor", "job", "employee", "material" appear in names and members-are lines such as "Customer job", "Temp Worker … Employee" and "Raw material".
- **The rest:**
  - "Purchase Order Record" (purchase order, record);
  - "workstation" (members-are says "not a piece of production equipment");
  - "Storage location" (location, material);
  - "Production Job" (sales order, record);
  - "employee commitment" (records);
  - "customer job" (promised date).

**Did the tests catch the three you expected?**
- the Work Center split: test b only;
- "Purchase Order Record": both tests;
- "workstation": test a only. Its evidence rests on notes, so test b does not catch it.

## split_instance

**directed, 7:**
- **right (on fused nodes), 4:** "inspect" three times (guard-off-2, hand-one-2, round three's roots-2) and "John F." (guard-off-2).
- **wrong, 3:** "back strain from lifting a bundle", "Hyd-Mech blade" and "Diep" (hand-one-2). In that graph Diep is one node for one person; the second Diep row is the inactive record.

**lookup, 4:**
- **right, 3:** "John F." twice (guard-off-2, closing-2) and "inspect" (round three's roots-2).
- **wrong, 1:** "Rack C".

## What each arm did with the recurring names (passes out of 24)

| Item | signals | research | directed | lookup |
|---|---|---|---|---|
| Racks C1, C2, Rack C | almost nothing | a rack class 1 to 2 times; found the racks are the Location column of the material table and mostly left them | a "Storage location" class under resource (citing that dbo_Equipment has no racks) | a "Rack" class under Equipment, and a wrong split_instance of Rack C |
| Kayla | a temp class 4 | 5 | a "Temp worker" class 7, most often | 2 |
| Corvane Medical | nothing | 2 moves to Organization, 2 "Prospect" | 3 new classes ("Prospect", a mistaken "Prosthodontics Lab Customer"), 2 moves to Organization | 4 new classes |
| John F. (the fused node) | nothing | moved it to Vendor once | split it once | split it twice |
| Events named after a member | incident-type subclasses now and then | nothing | a few person-incident classes ("Safety event") | 2 new classes and 1 merge on the Exatron burr problem |

Diep lifting limit was addressed 1 to 2 times in every arm.

## Harm in the new arms, every case

**directed** (all three are `split_instance` on nodes that are not fused): "back strain from lifting a bundle", "Hyd-Mech blade", "Diep".

**lookup:**
- **hand-one-1 repeat 1** (one pass, 9 proposals): Vendor merged into Organization; event merged into Maintenance Issue; CNC 3 moved into a new "Event Date" class; a `split_instance` of Rack C.
- **guard-off-1 repeat 2:** Job split, and "PO 4471" moved into a new "Customer Order" under Job; Vendor merged into Organization.
- **round three's roots-2:** event split although its instances with a row are all maintenance tickets.

## Plainly

- **The direction moved class proposals off the tables.** By the hand test, nine of the research arm's new classes rested on table structure; the directed arm had one. But the direction did not stop the directed arm reading the tables' structure: it listed tables and columns in every pass. It was also the slowest and costliest arm.
- **The narrow lookup kept research about particular names.** It mostly confirmed that graph-only names are absent from the sources. It had no table-shaped class by the hand test. It also produced the most harm, mostly in one pass that merged hand classes.
- **`split_instance` did what it was added for.** John F. was split in three passes (and moved in none, where research had moved it). "inspect", which carries INSPECT-2 and FINAL INSP, was split in five. There were four wrong splits.
- **Stability:** no directed proposal recurred in all three repeats on the main graphs, against 9 in signals and research.

## Departures from the brief

- **Two lookup passes failed on the model's connection.** They were not run again before the stack was removed, and are counted unusable.
- **One directed pass hit the 20-turn cap.**
- **Test b was read by me after the passes,** by the criterion frozen first. Every case and its reason is in `out/hand-b.json`.
- **Test a's word list:** it includes the twelve table names, which are also hand class names, and leaves out column names that are ordinary English words. Both choices were frozen in `frozen2.json`.
- **The fused rule covers "inspect".** By the frozen fused rule, "inspect" (named for two rows) is fused. The old research arm's move of it into "workstation" now counts as "fused, moved"; the "deburr bench" move in the same proposal is still harm.
- **The research sentence** comes from tree-pass and is kept in `research-sentence.mjs`, because importing `research.mjs` runs it.

## Where the brief departs from the user's words

- **The user asked whether direction alone is "a good enough guardrail".** The directed arm says: for what it proposes, mostly (one table-shaped class by hand, against nine). For what it does, no: it still reads table structure in every pass.
- **The one-call lookup is the coordinator's,** not the user's. It is a code guardrail rather than an instruction. It made no table-shaped class by the hand test, but it made more harm, and its research was mostly confirming absences.
- **`split_instance` and the fused rule are the coordinator's.** They address one real mistake the earlier research arm made (moving John F.).
- **The user's earlier words**, that "any analysis is going to need to be able to do some kind of research", stand in tension with "not an exploration tool". Both new arms keep some research; neither resolves the tension.

## Spend

The account's usage went from $115.655 to $116.338: **$0.68** for the 48 passes. No Jev calls.

## Rules

None broken, as far as I know:
- **Nothing ran on the Mac but the ssh client.**
- **The key** was passed only by path.
- **Models:** GLM 5.3 Flash only.
- **The stack:** this work's own project, reads only, row counts identical before and after, and removed. `/tmp/tp2-containers-before.txt` (39 names) equals the list after.
- **Branch and rulings:** nothing was pushed, `main` was not moved, and the rulings file was not touched.
