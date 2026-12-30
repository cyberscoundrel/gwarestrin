# Discovery test 2: discovery from an outline, then exploration, then ingestion

**What this is and is not.**
- **The outline (`outline.md`) is the coordinator's draft**, written for the user to correct later, and written with knowledge of the notes and the sources. It leaves out kinds known only from the notes, such as storage racks and prospects.
- **Three discovery passes** turned it into classes over a tiny synthetic source (the 85 standard rows).
- **Exploration** populated the classes the outline puts "in the graph from the start".
- **Ingestion of the same 68 notes** ran on the graphs that came out. Nothing here is from unseen notes.
- **The user's parts:** "actual direction from human input, so basically a rough outline of the structure to grow off of"; one agent structures the classes and one subagent per class populates it from the sources the node indicates; populate only what is useful "without cluttering"; no classes copied from tables.
- **The coordinator's parts:** the outline itself, the list-every-member read, proposals in place of extra classes, the code check of populate marks, the completeness check, the two ingestion arms, and the scoring keys.

Directory `graph-rag/eval/discovery-2/` (copied from `discovery/` with its two post-freeze fixes). This work's own stack (`gwsynth-eval-discovery-2`, the 85 standard rows).
- Freeze: 2f04512.
- Results: in the commit that adds this report.

## Phase 1: discovery from the outline

**Pass 1 gave no tree:** its final reply was empty after 5 turns and 18 reads. So ingestion ran on the trees of **passes 2 and 3**, not 1 and 2.

**Passes 2 and 3 both turned every outline line into a class,** under the framework class its heading names. Problems and decisions both went under event, decisions through the given decision class.

| Outline line | Pass 2 | Pass 3 | Key | Mapping (both passes) |
|---|---|---|---|---|
| Our people | Shop person | Our people | Employee | right |
| Companies we deal with | Company, with Customer and Vendor under it | Companies we deal with, with Customers and Vendors | Customer, Vendor | right |
| Stations | Station | Stations | Work_Center | right |
| Shop equipment | Shop equipment | Shop equipment | Equipment | right |
| Material and parts | Material and parts, with Material and Part | Material and parts, with Stock we buy and Parts we make for customers | Material | right |
| Jobs | Job | Jobs | Job | right |
| Customer orders | Customer order | Customer orders | Sales_Order | right |
| Purchases | Purchase | Purchases | Purchase_Order | right |
| Maintenance work | Maintenance work | Maintenance work | Maintenance | right |
| Work done | Work done (under action) | Work done, with Job steps and Time worked | Job_Operation, Time_Punch | right |
| Problems | Problem, no source | Problems, no source | none | right |
| Decisions | Decisions, under decision | Decisions, under decision | none | right |

- **Every check passed:**
  - every line has a class, and no class comes from no line;
  - populate marks agree with the outline in every class (no mismatch);
  - the source mapping agrees with the key on every line in both passes;
  - no class is table-shaped by test b.
- **Subclasses appear only where the outline names the narrower kinds:** customers and vendors; stock and parts; job steps and time worked.
- **Proposals** (the kinds the sources suggest and the outline lacks):
  - pass 2: Department ("both its people and its stations are organized by them");
  - pass 3: Department and Location ("equipment and stock both reference named locations").

  Neither pass proposed racks or prospects, which come only from the notes.
- **Discovery load:** pass 2 took 4 turns, 18 reads, about 21,000 tokens in and 136 s; pass 3 took 8 turns, 28 reads, about 67,000 tokens in and 200 s.

## Phase 2: exploration, with the completeness check

**Rows against instances, by table, after exploration:**

| Table | Pass 2 | Pass 3 |
|---|---|---|
| Employee | 8 of 9 | 9 of 9 |
| Customer | 7 of 7 | 7 of 7 |
| Vendor | 8 of 8 | 8 of 8 |
| Work_Center | 10 of 10 | 10 of 10 |
| Equipment | 4 of 4 | 4 of 4 |
| Material | 9 of 9 | 9 of 9 |

- **Pass 2's people list read was filtered to active staff** (`Status eq 'Active'`), so the inactive Diep Nguyen record (NGDT) was never made. The completeness check ran that same read and so did not find the gap.
- **Invented, doubled, wrong key: 0** in every class.
- **No subagent failed or ran out of turns.** Per class: 4 to 10 turns, 7 to 50 calls, 3 to 29 seconds.

**The completeness check, class by class:**
- **Leaf classes:** every one had 0 rows missing before the check, so it gave no second go to any of them.
- **Classes that sit above populated subclasses:** a class whose line is "in the graph from the start" is marked populate by code, so the parent classes Company and Material and parts (both passes) were explored too, beside their subclasses.
  - The graph refuses a second node for one row, so whichever subagent got to a row first kept it.
  - In pass 2, "Material and parts" took all 9 materials, and Material and Part made none.
  - In pass 3, "Stock we buy" took the 3 raw ones and the parent the 6 parts.
  - Company and Companies we deal with made none: their subclasses had every row.
  - For these parent and subclass pairs the check counts "missing" rows that another class already holds. Its second go (5 times) made nothing new, and refused 6 to 30 new-instance calls each.

**Notes say only what the row says, read by hand** (two notes per class that made instances, per pass):
- pass 2: 10 of 12;
- pass 3: 12 of 14.

The misses compare a member with another row ("Unlike the other forklift row", "distinguish it from CNC 1"), or add a word the row lacks ("steel", "general-purpose").

## Phase 3: ingestion

Arms: hb = handback (round seven's caller calls, same-name marks on); nh = no-handback (no graph call for the caller). The last test's ingest-1 runs and round seven's runs are beside them.

| | outline-2-hb | outline-2-nh | outline-3-hb | outline-3-nh | last ingest-1-hb | last ingest-1-nh | r7 closing-1 | r7 closing-2 | r7 seeded-on-1 | r7 seeded-on-2 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Links of 82, by key | 74 | 67 | 71 | 64 | 74 | 66 | 61 | 70 | 77 | 73 |
| by key or by name | 74 | 76 | 71 | 72 | 74 | 75 | 70 | 71 | 77 | 73 |
| Wrong-row links | 2 | 2 | 1 | 1 | 2 | 2 | 2 | 2 | 3 | 2 |
| Diep right / wrong, of 6 | 4 / 0 | 6 / 0 | 6 / 0 | 6 / 0 | 5 / 0 | 6 / 0 | 4 / 0 | 6 / 0 | 6 / 1 | 6 / 0 |
| Nodes the worker made | 55 | 61 | 72 | 65 | 47 | 47 | 90 | 94 | 50 | 51 |
| Unwanted; unlabelled | 16; 19 | 17; 25 | 16; 33 | 15; 32 | 17; 12 | 11; 17 | 14; 17 | 17; 22 | 18; 15 | 16; 18 |
| New nodes with a row, right oracle | 8 of 9 | 8 of 8 | 11 of 12 | 7 of 7 | 8 of 8 | 8 of 8 | 48 of 49 | 43 of 44 | 6 of 6 | 6 of 6 |
| Recall (b): returned by a call, linked | 49 of 53 | 47 of 49 | 44 of 48 | 42 of 46 | 47 of 49 | 45 of 48 | 15 of 16 | 15 of 17 | 58 of 63 | 54 of 63 |
| Same-name marks; settled right | 0 | - | 12; 9 | - | 5; 5 | - | 0 | 0 | 11; 9 | 9; 8 |
| Caller graph calls a note | 1.3 | 0 | 1.7 | 0 | 1.4 | 0 | 1.5 | 1.4 | 1.7 | 1.5 |
| Caller seconds a note | 22.6 | 13.4 | 26.7 | 20.1 | 20.9 | 11.7 | 22.0 | 21.5 | 27.7 | 30.4 |
| Reads handed back | 63 | 0 | 71 | 0 | 66 | 0 | 60 | 69 | 81 | 70 |
| Worker turns a note, median | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 5 | 4 | 4 |
| Worker input tokens a note, summed, median | 13,000 | 13,122 | 13,790 | 13,494 | 12,667 | 12,482 | 12,305 | 13,181 | 13,136 | 12,826 |
| Whole note seconds, mean | 48.3 | 36.9 | 56.6 | 43.1 | 39.4 | 31.0 | 47.3 | 47.1 | 50.6 | 53.0 |

**Where the recurring names landed.** A node matches a name when its compact form contains it; "c1" and "c2" also catch "CNC 1" and "CNC 2", which were left out here.

| Name | Where it landed |
|---|---|
| Exatron burr problem | **Problem / Problems in all four runs.** Earlier runs: event or maintenance_ticket. |
| tomas injury | Problem / Problems in three runs. Earlier: event. |
| Diep lifting limit | Problem(s) in three runs, decision in one. Earlier: decision. |
| CNC 2 warm-up problem | Problem(s) in three runs. Earlier: maintenance_ticket or Maintenance Issue. In 2-hb it filed as a node of its own, and the maintenance ticket went under Maintenance work as "CNC 2 spindle bearing replacement". |
| Exatron price increase, Kayla's temp assignment extended, Kayla accepted the permanent job | Decisions in every run where they appear. Earlier: commitment or decision. |
| Brightline price hold | Under the commitment root in three runs, and under Decisions in 3-hb. |
| Racks C1, C2, Rack C | Shop equipment (three runs) or Material (2-hb), labelled unwanted every time. The outline has no kind for a rack or a location. |
| Kayla | Our people / Shop person every time: the outline's "including temps an agency places with us". |
| Corvane Medical | Customer(s) in three runs, the agent root in one. Never a prospect, a kind the outline lacks. |

**So the outline's problems and decisions classes do take in what earlier runs filed as events, things or commitments.** But the unlabelled nodes rise (19 to 33 against 12 to 22): the worker now names more problems and decisions as nodes of their own ("low coolant concentration on CNC 1", "setup errors on CNC 2", "run CNC 2 at reduced speed").

## What it shows

1. **An outline makes discovery agree with itself.** Two usable passes produced the same twelve classes, the same source mapping and the same populate marks, all matching the outline and the key, with no table-shaped class. In the last test, without an outline, the three passes disagreed on six transaction tables, and one built classes "per the records".
2. **Ingestion links as well as the last test's best tree.** By key: 74 and 71 in the handback runs against 74. By key or name: 71 to 76.
3. **The outline's problems and decisions become the home for note-only events and decisions,** which earlier trees scattered.
4. **Its weak points:**
   - kinds it lacks (racks, prospects) still land somewhere wrong;
   - parent classes marked populate compete with their subclasses for rows;
   - a list read the agent filters (active staff only) silently drops a member, and the completeness check, which runs the same read, cannot see it.
5. **No-handback again loses keys** (74 to 67, 71 to 64 by key) but not links by name (76, 72). It saves 6 to 9 caller seconds a note.

## Departures from the brief

- **Pass 1 gave no answer,** so ingestion used the trees of passes 2 and 3. The runs are named outline-2-* and outline-3-*, and the scorer's run list was changed to those names after the freeze. No other scorer change.
- **Parent classes were explored beside their subclasses.** The frozen code takes populate from the outline line, so a parent class whose line is "in the graph from the start" was explored too. I did not change that after the freeze; its effect is reported above.
- **The completeness check runs the class's own list read.** It cannot see a member that read filters out (pass 2's inactive Diep).
- **Hand readings:** the note reading covered two notes per class that made instances, per pass. Test b was read for every class of passes 2 and 3; none was table-shaped.
- **The recurring-names match** uses tree-pass's frozen compact items. "c1" and "c2" also match "CNC 1" and "CNC 2"; those were set aside by hand when reading the lists.

## Where the brief departs from the user's words

- **"Actual direction from human input … a rough outline … based on what the people who are involved at a high level determine are good abstractions."** This outline was written by the coordinator, not by the people who run the shop, and with knowledge of the notes. So this tests what an outline does, not whether people would write this one.
- **"Row count is a crude and bad metric".** The populate marks here come from the outline, not from a count or a model's judgement; that follows the user. Taking them from the outline by code, and checking the agent's stated mark, is the coordinator's mechanism.
- **"One subagent per class … from the data sources that are indicated by the node"** is followed. The list-every-member read and the completeness check are the coordinator's.
- **Proposals instead of classes** for what the outline lacks keeps the outline in charge, as "a rough outline … to grow off of" suggests. How proposals would be accepted is not part of this test.

## Spend

The account's usage went from $118.846 to $120.375: **$1.53**. That covers three discovery passes, exploration on two trees and four ingestion runs.

## Rules

None broken, as far as I know:
- **Nothing ran on the Mac but the ssh client.**
- **The key** was passed only by path.
- **Models:** GLM 5.3 Flash for every agent, Jev for every score.
- **The stack** was this work's own project with the standard rows:
  - discovery and exploration read only; row counts on all four lanes were identical before and after them;
  - ingestion's caller writes went to its own lanes;
  - the project was removed. `/tmp/disc2-containers-before.txt` (39 names) equals the list after.
- **Branch and rulings:** nothing was pushed, `main` was not moved, and the rulings file was not touched.
