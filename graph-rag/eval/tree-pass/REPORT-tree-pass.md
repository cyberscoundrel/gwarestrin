# Tree pass: one class analysis pass over finished graphs

**What this is and is not.**
- **What it is:** one class analysis pass, offline, over graphs that were already filled.
- **The model and the graphs:** GLM 5.3 Flash read the 68 notes' finished graphs of six runs (round four's hand-one-1/2, round five's guard-off-1/2, round seven's closing-1/2; 19 classes each) and, for merges, two of round three's grown trees (roots-1/2).
- **Nothing was applied.** The proposals are listed for a person to read.
- **No key for new classes.** There is none and none was made. The scoring below judges only harm and a few clear goods by the name labels; everything else is listed, not judged.
- **What is the coordinator's, not the user's:** the arms, the Jev odd-one-out cut, the thresholds, the scoring, and the fourth arm's mechanism. The user said that class analysis needs an existing environment, that it should find "semantically meaningful clusters" among instances and notes, and, later, that "any analysis is going to need to be able to do some kind of research from the data sources to ground structural decisions".

Directory `graph-rag/eval/tree-pass/`. Commits:
- **13b1b63:** the freeze of the three arms (prompt, arms, Jev cut, scoring, the recurring unplaced list).
- **6d0ea60:** the three arms run and scored.
- **0ae32e8:** the fourth arm's freeze ("research").
- The results and this report are in the commit that adds this file.

## The pass

**The calls.**
- **The frozen arms:** one call per graph per arm per repeat, three repeats, the whole tree at once, JSON out, max_tokens 32,768.
- **The prompt:** it quotes the rulings in their own words:
  - ruling 5: "Workers, or ideally the orchestrating agent over the workers, make the broad decisions about creating classes and subclasses and relating entities to them.";
  - ruling 7: "The orchestrator is the most privileged agent, reads batches, makes the broad class decisions and starts workers.";
  - ruling 9: "A class may have several parents";
  - ruling 11.2: "high stakes is new classes or subclasses and conflicts with a source.";
  - ruling 11.10: "a retired class never returns on its own.";
  - ruling 2: "The condensed document and its sections are the record, sections relate to instances."

  It also says no change is an easy and respectable answer, that a change needs evidence across several instances and notes, and that a merge needs the most.

**The arms:**
- **bare:** the tree and each class's instance names.
- **signals:** bare, plus each instance's number of sections and its relationships, the role groups (round six's S3 rule), the Jev odd-one-out mark, two marks ("looked for and not found, and in two or more sections"; "its name contains another instance's name"), the sections linked to a class with no instance, and the text of the notes behind the marks. No table, key or oracle.
- **all:** signals, plus each instance's oracle and table, tied or flagged.
- **research** (the fourth arm, frozen after the first three were scored):
  - the signals arm's prompt and view, plus the three oracles' read tools (`describe_entities`, `read_records`, as the caller holds them);
  - no write tool; up to 20 turns;
  - this work's own stack with the 85 standard rows (project `gwsynth-eval-tree-pass`), with GLM through that stack's litellm;
  - one sentence added: "You can research the data sources with your read tools to ground a structural decision, and should do so before proposing one; for each proposal also give "checked_in_sources": what you looked up there and what you found."

**The Jev odd-one-out cut** (frozen before any score was seen):
- **The pairs:** every pair within each class of three or more instances, scored with last check's same-kind question (the variant with relationships): 2,657 pairs.
- **The rule:** an instance is marked when its mean score with its classmates is below 0.30 and at least 0.20 below its class's median.
- **What it marked:** 17 instances.
  - "John Henry Foster" in Vendor, in 5 graphs: a vendor named like a person, so a false mark.
  - "HILL" in Employee (guard-off-2): rightly; it is a vendor.
  - "3260410" in Job, twice.
  - "inspect" in Work Center.
  - "the new coolant", "coolant concentration" and "replacement bearing".
  - "Grazzalt".
  - round three's "PO 4471" and "her forklift certification" in commitment.

## The table by arm

Main graphs, 18 passes an arm:

| | bare | signals | all | research |
|---|--:|--:|--:|--:|
| Usable answers | 18 | 18 | 18 | 16 |
| Cut off for length | 0 | 0 | 0 | 0 |
| Passes proposing nothing | 6 | 8 | 7 | 1 |
| Proposals (per pass) | 17 (0.9) | 17 (0.9) | 17 (0.9) | 30 (1.7) |
| Harm | 1 | 1 | 0 | 3 |
| Good (an instance with a row moved into its row's class) | 1 | 7 | 9 | 9 |
| Proposals that recur in 2 or 3 of the 3 repeats; in all 3 | 8; 6 | 11; 9 | 13; 9 | 13; 9 |
| By kind | move 6, new subclass 11 | move 14, new subclass 3 | move 11, new subclass 6 | move 17, new subclass 12, split 1 |

Secondary graphs (round three's roots-1/2), 6 passes an arm:

| | bare | signals | all | research |
|---|--:|--:|--:|--:|
| Usable; proposing nothing | 6; 1 | 6; 1 | 6; 0 | 6; 1 |
| Proposals (per pass) | 8 (1.3) | 8 (1.3) | 17 (2.8) | 10 (1.7) |
| Harm | 0 | 0 | 1 | 2 |
| Good: the labelled merge, or a merge of the S8b sibling pairs | 0 | 0 | 0 | 0 |
| Recur in 2 or 3 repeats; in all 3 | 8; 6 | 8; 0 | 10; 6 | 4; 0 |

Load per pass (all graphs):

| | bare | signals | all | research |
|---|--:|--:|--:|--:|
| Seconds, median (largest) | 62 (112) | 99 (185) | 65 (199) | 160 (370) |
| Tokens in, median | 2,028 | 7,323 | 8,461 | 51,866 |
| Tokens out, median | 9,551 | 13,959 | 9,574 | 24,535 |
| Turns, median | 1 | 1 | 1 | 5 (largest 8) |
| Stopped at the turn cap | - | - | - | 0 |

**Research behaviour.**
- **Reads per pass:** median 18, largest 24. One pass read nothing: the one that gave a blank reply.
- **What it read:** 109 `describe_entities` calls, and every one of the 12 tables read 18 to 26 times.
- **Refused:** 12 reads (malformed filters).
- **Grounding:** 28 of its 40 proposals say what they checked in the sources.

**The two unusable research passes:**
- closing-1 repeat 1 wrote a JSON-looking answer that did not parse.
- closing-2 repeat 3 gave an empty reply on its first turn.

**Harm, every case:**
- **bare:** "Brightline's PO" moved out of Sales Order to Purchase Order (hand-one-1).
- **signals:** "3260410" moved from Job to Sales Order, because its phrases say "order" (guard-off-1).
- **all:** decision merged into event (round three's roots-2).
- **research:**
  - Work Center split into inspection and machining stations, though all its instances are work centers (guard-off-2);
  - "Brightline titanium bar" moved into a new "Purchase Order Record" class (guard-off-2);
  - "John F." moved to Vendor (guard-off-2). It is the employee John Fraley; this graph's node had taken "John Henry Foster" as a second name during filing, and the research found JOHNH in the Vendor table;
  - "inspect" and "the deburr bench" moved from "machine" into a new "workstation" class (round three's roots-2). The research found both in the work center table; the harm is by the frozen rule, since "workstation" is not a name of Work Center.

**Good:** every one of the 26 good moves is Brightline into Customer or HILL into Vendor. Nothing hit the secondary graphs' labelled merge or the sibling merges.

## Coverage of the recurring unplaced names (passes that addressed each, by arm)

| Item | bare | signals | all | research |
|---|---|---|---|---|
| C1, C2, Rack C | 1, 4, 1 new class | 0, 2, 0 | 0, 2, 0 | 2, 2, 1 new class |
| Kayla (and names containing it) | 5 new class | 4 | 4 | 5 |
| Corvane Medical | 0 | 0 | 1 new class | 4 (2 moves to Organization, 2 a new "Prospect" class) |
| Exatron burr problem | 3 | 2 | 2 | 0 |
| tomas injury / back strain | 3 / 2 | 0 / 0 | 0 / 1 | 0 / 0 |
| diep lifting limit | 3 | 1 | 3 | 1 |
| Brightline price hold, exatron price increase, three saw blades | 0 | 0 | 0, 1 merge, 0 | 0 |
| class-only notes (ux-w14, ux-ab11, ux-ai06) | 0 | 0 | 1 (a no-change note) | 0 |

Most passes in every arm leave all of these alone. The events named after a member are addressed only when a pass proposes an "incident" or "safety incident" subclass under event, which the bare arm does most.

## What the research changed

- **The racks.** Five research passes found that "Rack C", "C1" and "C2" are values of the material table's Location column, not equipment:
  - one (hand-one-2) called them "material locations, not equipment assets" and proposed nothing for them;
  - another (hand-one-2, repeat 3) found the same and still proposed a "Storage Rack" subclass under Equipment.

  The signals arm never learned this. It mostly left the racks alone, and once proposed a rack class.
- **Kayla.** The research found she is not in the employee table (every row there is "Regular") and that Staffmark supplies "temporary staff". It then either:
  - proposed a "Temp" subclass of Employee for Kayla and Andre (2 passes); or
  - declined one because she accepted a permanent job.

  The signals arm proposed the temp class from the notes alone about as often.
- **Corvane Medical.** The research found no Corvane row among the 7 customers and no Corvane order. That led to two moves to Organization and two "Prospect" classes, where the signals arm did nothing. This is a different answer from the signals arm, driven by a lookup.
- **Brightline and HILL.** The research confirmed both moves from the tables: Brightline as a customer row with sales order 51036 and job 3260455, and no vendor row; HILL as a vendor ("gages and pins") with PO 1.
- **Odd-one-out marks it cleared.** The research cleared John Henry Foster ("a bona fide vendor row") and "3260410" ("a plain EXATRON job"). Those were two marks the signals arm had once acted on wrongly (the "3260410" move is in the harm list).
- **The events named after a member.** Never researched: they have no table, and the research arm left them alone.
- **New harm the research brought:** its new classes built from table structure (an inspection/machining split, a "Purchase Order Record" class, the "workstation" class), and one move driven by a duplicate name in the graph (John F.).

## The distinct proposals

The same proposal is counted once. Two proposals are the same when they have the same kind, the same target, and at least half their instances in common. Each line gives the passes that made it, by arm, and the number of graphs it came from. Most frequent first:

1. **Move Brightline to Customer:** 17 passes (bare 1, signals 4, all 6, research 6), 2 graphs. Every note has Brightline buying; it sat in Vendor.
2. **A "customer job" subclass under commitment** (the job numbers and PO 4471 in round three's trees): 14 passes (5/4/3/2), 2 graphs.
3. **Move "gage pins" from Material to Equipment:** 11 passes (4/3/2/2), 2 graphs.
4. **Move HILL from Employee to Vendor:** 9 passes (0/3/3/3), 1 graph (guard-off-2, where HILL was misfiled).
5. **A "staffing commitment" subclass under commitment** (second-shift openings, Kayla's temp assignment, the permanent job): 7 passes (3/2/0/2).
6. **An "incident" subclass under event** (forklift near miss, CNC 2 warm-up problem, Exatron burr problem, forklift tire leak, tomas injury): 7 passes (3/2/2/0), 1 graph.
7. **Split company into "vendor" and "customer"** (round three): 6 and 5 passes, from all and research only, the arms that see or look up tables.
8. **A "Temp employee" subclass** (Kayla, Andre): 5 passes (1/1/1/2), 4 graphs.
9. **A "Personnel decision" subclass under decision:** 5 passes, 1 graph.
10. **A "Finished part" subclass under Material:** 3 passes (signals 1, research 2), 3 graphs.
11. **A "Safety incident" subclass under event:** 3 passes (bare 2, all 1).
12. **Move "Beeper" to Maintenance Issue:** 3 passes.
13. **A "Storage rack" subclass under Equipment:** 2 passes (bare 1, research 1).
14. **An "Inspection station" subclass under Work Center:** 2 passes (all 1, research 1).
15. **Move Corvane Medical to Organization:** 2 passes, research only.

Single proposals include: "Skanduzz" to Organization; "Facility equipment" (fridge, coffee maker, mats, time clock); "Compensation decision"; "Coolant vendor"; "Service vendor"; "Raw material"; "Prospect"; "bearing job" merged into commitment (not into "part", the labelled merge); and the harmful ones listed above. The full list, with each proposal's evidence, is in `out/score.md`.

## Departures from the brief

- **A timeout.** One frozen-arm call timed out while its answer was being read, and the runner stopped. It was started again and asked that one call; nothing else was changed.
- **The scorer's grouped harm mark.** It marked a grouped proposal harmful when its name was empty (two model-invented kinds, "no_change_note" and "possible_move_note"). The mark was tightened after the run. Per-pass harm counts did not change.
- **The scorer additions for the fourth arm:** a "research" count in each grouped proposal line, the load table, and the research behaviour. These were made after the fourth freeze or with it; the three frozen arms' figures are unchanged (checked).
- **Invented kinds.** The two kinds the model invented are counted as proposals, as the frozen scorer reads them.
- **The research arm's answer** has no `response_format` (the agent loop has none). The JSON is taken from its final reply; two passes gave none.
- **The research arm's stack** ran four DAB lanes; reads used lane a only. Row counts per table on lane a were identical before and after (7, 8, 10, 9, 4, 9, 6, 8, 15, 5, 2, 2).
- **A first launch of the research arm did not start:** a row-count command read the rest of its own script from standard input. It was started again on its own.

## Where the brief departs from the user's words

- **Discovery versus analysis.** The user put class analysis in an existing environment, with discovery as what builds a graph from the data sources. The research arm lets the analysis query the sources, which makes it part discovery. That is the user's later words, and it changed answers mainly where an instance has no row: Corvane, Kayla, the racks.
- **No-change as the default** is the coordinator's framing. Most passes in every single-call arm proposed little; research proposed more (1.7 a pass), and more of the harm.
- **The odd-one-out mark is a Jev score, not a pattern an agent saw.** It cost one wrong move (3260410) and one false mark repeated in five graphs (John Henry Foster).
- **"Semantically meaningful clusters".** The proposals that cluster instances by meaning are the new subclasses under event, decision and commitment (incidents, personnel decisions, staffing commitments). They recur across arms. None can be judged here, because no key exists for them.

## Spend

The account's usage went from $114.994 to $115.654: **$0.66** in all. That covers the Jev odd-one-out ($0.053 reported), 72 single-call passes and 24 research passes.

## Rules

None broken, as far as I know:
- **Nothing ran on the Mac but the ssh client.**
- **The key** was passed only by path.
- **Models:** GLM 5.3 Flash for the passes and Jev for the kind scores, nothing else.
- **Run files were only read.**
- **The research stack** was this work's own project, reads only, removed after. `/tmp/tp-containers-before.txt` (39 names) equals the list after.
- **The rulings file** was read for the quotes and not written.
- **Branch:** nothing was pushed and `main` was not moved.
