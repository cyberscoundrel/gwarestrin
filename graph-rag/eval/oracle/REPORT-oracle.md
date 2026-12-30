# The oracle probe: what was measured

Written 2026-11-30. A build and test of the "oracle" write design in a harness, on the synthetic database, on the
same 68 records as the earlier probes. How it is built and run is in [README.md](README.md).

## The takeaway, in five lines

1. **Links came out at the earlier level, and this time nobody ruled by hand.** 72 and 70 of 82 expected links,
   counted by row key alone. The one-call design got 67 and 69 with 57 hand rulings behind it; the pipeline got 70.
2. **The caller did its part.** It came back for every pending instance but one in two runs, handed back a key for
   about seven in ten, and marked the rest "not in the source". Different spellings of one row merged by key.
3. **Clutter is down, not gone.** 8 and 10 instances that stand for no row and are not legitimately new, against 17
   before, and all but one are marked "not in the source". The writer's name, "the owner" and "bar stock" are gone.
4. **Writes to the source are the weak part.** The caller wrote 6 and 5 of the 7 changes the labels want and can be
   written, and also made 7 and 9 changes no label asks for, 2 and 1 of them on rows the key says must not change.
5. **The descent finds the classes only at a low cutoff, and then it passes most of the tree.** Lookahead changes
   little on the shallow hand tree and a lot on the deeper one. GLM's own 0 to 10 rating did the job as well as the
   decision model here.

Spend: $0.84 by the account's balance. Wall time: about 65 minutes, 35 of them the end-to-end runs.

## What was built

- **The model on disk.** 19 classes in a tree. One oracle node for the source, with no address and no credentials: a
  description, its interface names, and a sparse tree of conventions (source, interface, entity, field). A
  "represented in" link from each of the 12 table-backed classes to the oracle, carrying an identity name and read
  and write views as opaque text with a `{key}` blank.
- **The flow.** For each note: the decision model scores it against classes from the roots down (descent); code
  gathers candidates; a GLM write worker with five graph calls and no source access links the note's section to what
  exists and stages what is new; code builds a reply; a GLM caller with the source's own tools hands back a key for
  each pending instance, or marks it not in the source, and makes the source changes the note states; code fills the
  views, adds the link and merges on identity.
- **Models.** The descent's classifier is the decision model (`~typesafe/jev-latest`), as corrected during the job.
  The worker and the caller are GLM 5.3 Flash through the probe's own litellm, OpenInference excluded. No embedding
  model. A GLM-scored descent was run offline as a comparison only.

## Question 1: does the descent reach the classes a note needs?

Offline, on all 68 notes. Every class was scored once per note; every variant and cutoff was then worked out from
those scores. A record counts when every class its expected links and source pieces belong to is reached. The
setting for the end-to-end runs was chosen on the first 22 records only; the other 46 are held out.

Each cell: held-out records with every expected class reached (of 32 that have a key); classes reached a note;
scoring calls a note.

| the decision model | at 0.05 | at 0.25 | at 0.5 |
|---|--:|--:|--:|
| **Hand tree, 19 classes, 3 levels** | | | |
| prune on the parent's score | 31; 12.0; 16.8 | 27; 6.7; 13.3 | 24; 4.8; 11.5 |
| lookahead: the parent's text names its subclasses **(chosen, at 0.05)** | 31; 11.5; 15.6 | 27; 6.3; 12.1 | 24; 4.8; 11.0 |
| lookahead: a class stays if any subclass passes | 31; 12.7; 18.8 | 27; 7.3; 18.1 | 24; 5.2; 17.7 |
| score every class | 31; 12.4; 19 | 27; 7.1; 19 | 24; 5.0; 19 |
| **Run C-2's tree, 32 classes, 4 levels** | | | |
| prune on the parent's score | 31; 14.9; 28.4 | 23; 6.0; 16.5 | 9; 2.3; 9.6 |
| lookahead: the parent's text names its subclasses | 31; 14.4; 24.5 | 26; 6.6; 16.1 | 22; 4.0; 12.4 |
| lookahead: a class stays if any subclass passes | 31; 16.6; 31.9 | 26; 9.0; 30.4 | 23; 6.0; 29.0 |
| score every class | 31; 16.0; 32 | 26; 8.2; 32 | 23; 4.8; 32 |

| GLM 5.3 Flash, hand tree, comparison only | rating at least 1 | rating at least 5 | rating at least 8 |
|---|--:|--:|--:|
| prune on the parent's score | 29; 7.6; 13.5 | 25; 4.8; 10.6 | 19; 2.4; 8.0 |
| lookahead: the parent's text names its subclasses | 29; 7.6; 13.5 | 27; 5.5; 11.6 | 19; 3.0; 9.1 |
| lookahead: a class stays if any subclass passes | 31; 9.2; 18.4 | 29; 6.3; 17.8 | 24; 3.9; 17.3 |
| score every class | 32; 8.6; 19 | 29; 5.7; 19 | 25; 3.3; 19 |

The chosen setting, by a rule fixed before any score existed (the most first-22 records covered, then the smallest
candidate set): **lookahead by text at 0.05**.

| the chosen setting | first 22 | held-out 46 |
|---|--:|--:|
| records with every expected class reached | 20 of 20 | 31 of 32 |
| classes reached a note, of 19 | 14.0 | 11.5 |
| scoring calls a note | 17.5 | 15.6 |
| the same at 0.25, the cutoff of the earlier probes | 18 of 20; 9.2 classes | 27 of 32; 6.3 classes |

What it says:

- **Full coverage needs a low cutoff.** The decision model gives a class that is only mentioned in passing a low
  probability. At 0.05 it covers every first-22 record, and it reaches 11 to 14 of the 19 classes while doing so. At
  that point the descent filters little.
- **On the shallow hand tree the variants barely differ**, as expected: same coverage at every cutoff, 15 to 19 calls.
- **On the deeper tree lookahead matters.** At 0.25, pruning on the parent's own score covers 23 of 32 held-out
  records; naming the subclasses in the parent's text covers 26, the same as scoring all 32 classes, for half the
  calls (16 against 32). At 0.5 pruning falls to 9 and the text lookahead holds 22. The cause is plain in that tree:
  six classes, the four roots among them, have no description and were scored on the name alone, so a root scores
  low and pruning never goes below it.
- **The other lookahead costs as much as scoring everything** (30 of 32 calls) for the same coverage.
- **Is the decision model needed? Not on this evidence.** GLM's 0 to 10 rating reached every expected class for 32 of
  32 held-out records with 8.6 classes a note (rating at least 1, every class scored), against the decision model's
  31 of 32 with 12.4 at 0.05. On the first 22 it covered 19 of 20 against 20 of 20. The decision model is three times
  faster a call. GLM's yes/no probability is no use as a score: it is all-or-nothing after the model's
  mandatory reasoning (73 of 1,700 scores fell between 0.05 and 0.95), and one call in four had to be repeated
  because the provider returned no log-probabilities.
- **Caveat on the deeper tree.** GLM built it from these same notes, so several of its extra classes ("Holiday
  Schedule", "Credit Hold") were made for particular notes here. They are distractors that are easy to hit.

| what scoring cost | scores | median call | cost a call | a note at the chosen setting |
|---|--:|--:|--:|--:|
| decision model, hand tree | 1,700 | 164 ms | $0.000016 | 15.6 calls, $0.00025, 2.6 s of call time (0.7 s wall, side by side) |
| decision model, C-2 tree | 2,788 | 165 ms | $0.000017 | 24.5 calls, $0.00043 |
| GLM rating, hand tree | 1,700 | 490 ms | $0.000009 at list price | 19 calls, $0.00015, 10.8 s of call time |
| GLM P(yes), hand tree | 1,700 | 585 ms | $0.000011 at list price | |

## Question 2: does the flow link notes to the right rows?

Two end-to-end runs over all 68 records, one record at a time. A link counts when the note's section has an "about"
link to an instance whose identity (oracle, identity name, key) equals the expected row key. Nothing is ruled by hand.

| | pipeline P-3 | one-call, round two | oracle, run 1 | oracle, run 2 |
|---|--:|--:|--:|--:|
| Expected links made, of 82 | 70 | 67, 69 | **72** | **70** |
| on the first 22 records, of 31 | 29 | 26, 28 | 28 | 27 |
| the first 22 run alone, of 31 (part C's four runs) | 29 (P-1, P-2) | 27, 27 | 29, 29, 29, 28 | |
| Links to a wrong row | 2 | 3, 2 | 2 | 2 |
| Links the key forbids | 0 | 1, 1 | 0 | 0 |
| How a link was counted | by row key | by a name, with 57 hand rulings | by row key, no ruling | by row key, no ruling |
| Questions sent back to writers | 34 | 0 | 0 | 0 |

- **Not like for like with the one-call figures.** Those counted a link when a name matched a row, by code or by one
  of 57 hand rulings (three links a run rested on a single ruling). Here the caller looked the row up and the count
  compares keys. The oracle count is the stricter one and came out a little higher.
- **Like for like with the pipeline**, which also linked by key: 72 and 70 against 70.
- **"Diep" is no longer ambiguous.** The caller found two employees of that name, read the convention ("look at
  Status and Hire_Date"), and handed back the active one in both runs. Six expected links that the one-call design
  could not count are counted here.
- **What is still missing, the same ten in both runs:** Job 4471 where the note says "PO 4471" (the worker placed a
  sales order); Montana in "not just Montana" (nothing placed); the purchase order behind "HILL invoiced the gage
  pins"; the job behind "Brightline blanks"; the vendor behind "the Hyd-Mech"; and five materials, three of them in
  two notes about racks C1 and C2, where the worker placed the racks. Mostly these are rows the note does not name
  outright. The worker has no source access, and the caller only resolves what the worker placed. Run 2 missed two
  more: the CNC 2 maintenance ticket, and Corvane in one of its two notes.
- **The wrong-row links.** In both runs BSE, in a note about Toro that does name BSE (the same in every earlier
  run). In run 1 "deliver the blanks" linked to the titanium bar. In run 2 the saw, in a note about the deburr bench
  that names the saw.

## Question 3: does it keep clutter out?

| instances at the end of a run of 68 | one-call, round two | oracle, run 1 | oracle, run 2 |
|---|--:|--:|--:|
| Instances the worker placed | 77, 76 made | 59 | 63 |
| Linked to a row by key | 46, 46 (by name) | 42 | 42 |
| Marked "not in the source" | no such state | 17 | 18 |
| Left pending | no such state | 0 | 1 |
| Two instances for one row | 2, 1 | **0** | **0** |
| Spellings merged into one instance by key | not possible | 0 | 2 |
| Instances that are no row and not legitimately new | 17, 17 | **8** | **10** |
| Staged under a class with no oracle link (not admitted) | all were admitted | 6 | 5 |
| Proposed subclasses (not admitted) | none could be | 0 | 0 |
| Links to the note's writer | 0, 0 | 0 | 0 |

- **Duplicates are gone by construction.** Identity is the row key, so "EPP-D98-2-B", "floaters" and "Exatron's
  floater" are one instance with three names. In run 2 two pending instances were handed a key that an instance
  already had, and code merged them.
- **The 11 legitimately new names.** Nine ended where they should: under their class, marked "not in the source"
  (Kvouskirk Metals, Traernax Lindqvist, Grazzalt, Breskund, Glioxiomb Instruments, Darrin S., Andre, Kayla, Corvane
  Medical). Vrothaerk Machining was staged under Organization, which has no oracle link, and so was not admitted.
  The new HILL gage set is in the graph as "new HILL set", not in the source; the name list did not match that
  spelling, so the scorer shows it as unlisted.
- **The previously unwanted names.** Gone in both runs: the writers, "the owner", "our lawyer", "bar stock",
  "compressor", "the machine builder", "holiday schedule". Still admitted, marked not in the source: "break room
  fridge", "break room coffee maker", "C1" and "C2" (the racks) in both runs; "ux-z03" (a note's code) in run 1; "the
  time clock", "the new mats", "Replacement bearing" in run 2. Staged and not admitted: "holiday party" in both runs,
  "Trirniox" in run 1.
- **Names on neither list, read by hand** (5 a run): "Saw blade swap" and "forklift tire leak" placed as Maintenance
  Issue instances; "new HILL set"; "the new coolant"; "4140 bar" left pending; and "Thanksgiving closure",
  "brightline price hold" and "tomas injury" staged under event or commitment and not admitted. The last three show
  the worker trying to make the note itself an instance.
- **Proposed subclasses.** None in the two runs of 68. In part C's runs "Quote" under commitment was proposed twice,
  for the note "quotes stall everywhere lately".
- **"Not in the source" is doing two jobs.** It holds real people the database lacks (Kayla) and items that are not
  members of the class at all (the fridge, as Equipment). The state does not tell them apart.

## Question 4: does the caller do its part?

| | oracle, run 1 | oracle, run 2 |
|---|--:|--:|
| Pending instances the worker placed | 59 | 63 |
| key handed back | 42 | 44 |
| marked not in the source | 17 | 18 |
| the caller never came back | **0** | **1** |
| Keys handed back that are no row in the source | 0 | 0 |
| **Source rows changed** | 13 | 14 |
| matching a labelled source piece | 6 | 5 |
| on a row the key says must not change | 2 | 1 |
| the wrong row of a labelled table | 0 | 1 |
| with no label asking for it | 5 | 7 |
| Labelled source pieces not written | 6 | 7 |
| of those, on tables that take no writes here | 5 | 5 |

- **Resolving instances works.** One was never resolved in two runs ("4140 bar"). No key was handed back that is not
  a row. In part C one key was wrong: "Breskund", a made-up sharpening shop, was handed the key of the vendor
  Hyd-Mech. A check that flags a linked instance sharing no word with its row caught it; it fired nowhere else.
- **The writes the labels want.** Of 14 labelled source pieces, 2 need no write and 5 are on tables this source takes
  no writes for (Employee, Equipment, Material); the caller did not try those. Of the 7 that can be written it
  wrote 6 and 5: the certs flag, the shipped job, two maintenance tickets, the purchase order for saw blades, and in
  run 1 the corrected maintenance description. Both runs missed the INSPECT-2 status.
- **The writes nobody asked for** are the problem. Both runs set CNC 3 to Down because a note says a staffing gap
  "left CNC 3 idle". Both opened a maintenance ticket for the break room coffee maker and one for a tire leak on the
  Toyota forklift, when the note says only "the forklift" and there are two. Run 1 created a sales order with an
  empty customer PO for a repeat order the key holds back.
- **Must-not rows.** Run 1 changed job 3260357 twice (quantity 600 to 1,200 and the due date, then the due date
  again). Run 2 set its shipped quantity to 250. Two of those three notes say only "the floater" or "floaters", and
  there are two floater jobs; the third is a repeat order the key holds back.
- **The worker points the caller at the source too often.** It named the table of 13 and 12 of the 14 labelled source
  pieces, and named 45 and 43 tables in all. Six and seven of those are tables the key says the note must not write.
  The one-call design had the same fault (12 or 13 of 41 or 43 expected, 10 and 11 must-not).

## Question 5: what does it cost?

| a record | pipeline P-3 | one-call, round two | oracle, run 1 | oracle, run 2 |
|---|--:|--:|--:|--:|
| GLM calls | 6.7 | 1.0 | 4.7 (worker 2.1, caller 2.6) | 5.0 (worker 2.0, caller 2.9) |
| Decision-model calls | 0 | 0 | 16.1 | 16.2 |
| Seconds | 16 (four at a time) | 15 | 28 | 31 |
| of which the descent | | | 0.7 | 0.7 |
| GLM cost at list price | $0.0009 | $0.0002 | $0.0009 | $0.0009 |
| Decision-model cost | | | $0.00026 | $0.00027 |

| tool calls in a run of 68 | oracle, run 1 | oracle, run 2 |
|---|--:|--:|
| Worker: calls; refused by the graph; malformed | 185; 0; 0 | 184; 0; 0 |
| Caller, on the source: calls; refused by the source | 136; 4 (2.9%) | 162; 6 (3.7%) |
| Caller, on the graph: calls; refused by the graph; malformed | 59; 0; 0 | 63; 1; 0 |
| Out of turns (worker 6, caller 10) | 0 | 0 |
| GLM tokens in / out | 0.82M / 0.33M | 0.88M / 0.36M |
| Minutes | 31.7 | 35.0 |

- Every source refusal was a new row sent without a required field; the source named the field and the next call had
  it. The one graph refusal was a second "not in the source" for an instance already marked.
- The graph's rules were checked after every record of every run; none was found broken.

## Question 6: is the interface's own context plus conventions enough?

The first 22 records alone, two runs each way. One arm gives the caller the conventions on the path. The other adds
a column outline for the entity: column names and types, and what a new row needs.

| the first 22 records | conventions only, run 1 / 2 | conventions and the outline, run 1 / 2 |
|---|--:|--:|
| Expected links made, of 31 | 29 / 29 | 29 / 28 |
| Pending instances resolved (key or "not in the source"), of those placed | 29 of 31 / 31 of 31 | 32 of 32 / 32 of 32 |
| Caller's source calls; refused | 90; 4 (4.4%) / 81; 7 (8.6%) | 64; 0 / 77; 2 (2.6%) |
| Source rows changed | 14 / 9 | 10 / 12 |
| matching a labelled source piece | 5 / 4 | 4 / 4 |
| on a must-not row; with no label | 1; 8 / 0; 5 | 1; 5 / 1; 7 |
| GLM calls a record | 5.8 / 5.8 | 5.0 / 5.5 |

- **Enough to do the job, yes.** Links and resolved instances are the same either way. With conventions alone the
  caller reads a row to see the columns and learns what a new row needs from the source's own refusal.
- **The outline removes the failed first attempt at a new row.** Nine of the eleven refusals without it were a
  missing required field; with it there were none of that kind. It also saves about 15 source calls in a run of 22.
- **It does not make the writes more right.** Unasked-for changes are as common with it.

## What did not work, with one example each

1. **A low cutoff passes most of the tree.** "The break room fridge gets cleaned out every Friday at 3pm." reached
   Equipment, and the worker placed "break room fridge" there as an instance.
2. **The worker tries to make the note an instance.** "The plant is closed Thursday and Friday for Thanksgiving"
   was staged as "Thanksgiving closure" under event. It was not admitted, because event has no oracle link.
3. **The worker over-reports what belongs in the source.** For "the inspect- is backed up again, so job 3260356 ...
   probably slips to next week" it named Job, and the key says that job must not change.
4. **The caller writes what it infers.** "Posted two second-shift CNC operator openings to cover the gap that left
   CNC 3 idle." Both runs set work center CNC 3 to Down. The prompt forbids inferred changes in so many words.
5. **The caller settles an ambiguity the key holds.** "Exatron moved the floater due date to December 12." There are
   two floater jobs. Run 1 changed job 3260357's promised date; run 2 handed back that job's key for "the floater".
6. **A legitimately new instance under a class with no oracle link is dropped.** "Vrothaerk Machining" was staged
   under Organization in every run and never admitted. The round's rule did that, as the brief set it.
7. **A row the note does not name is never linked.** "Brightline blanks run at about a 22 percent margin" expects
   job 3260455; the worker placed Brightline and the blanks, and nothing in the flow goes looking for the job.
8. **One wrong key.** In part C, "the old one goes back to Breskund for resharpening": the caller handed back
   Hyd-Mech's key for Breskund. The graph cannot check a key, so the link stood.

## What was not tested

- Admitting instances under classes with no oracle link, and admitting proposed subclasses. Both were only counted.
- Any check of a handed-back key by the graph side. It has no source access by design, so a wrong key stands.
- Per-person rights at the source. One login served every caller, so "the caller has no right to write this" was
  never exercised. The five label pieces marked "proposed" for lack of rights were either unwritable here or written.
- The end-to-end flow on the deeper tree, or with GLM as the descent's scorer, or at a cutoff other than the chosen.
- Reads. This is the write flow only.
- More than two runs, more than one source, more than 19 classes in the flow, or a graph large enough that the
  candidate instances (36 a record by the end) would need trimming.
- Concurrent writers. Records were written one at a time.

## Choices made where the brief left one

- **The main runs give the caller conventions only**; the column outline is part C's extra arm.
- **A write view may list more than one call form**: the update form and, where the table takes new rows, the create
  form, which has no key blank.
- **The worker may use only the classes the descent reached.** A class it did not reach is refused.
- **Staging a name that an instance of that class already has is refused**, with the existing id in the refusal.
- **The worker has a fifth call**, `graph_belongs_in_source`, to say which class's table a stated fact belongs under.
  That is how the reply knows to carry a write view.
- **The caller runs for every record**, also when nothing is pending, and may leave an instance pending when two
  rows could be meant.
- **A later instance is merged into the earlier one**, keeping the earlier id and both names.
- **The writer is not shown to the worker or the caller**, as in round two of the lazy probe.
- **Turn caps:** worker 6, caller 10.
- **The lookahead-by-text variant names the direct subclasses with their descriptions.**
- **The rule that picks the descent setting**, in `hand-rulings.json`.
- **GLM's classifier calls asked for low reasoning effort** (the route refuses to turn reasoning off). The worker
  and the caller ran at the route's defaults.
- **Both agents' prompts were sharpened once on two made-up notes** before anything was frozen.

## Hand rulings, with counts

| what | rulings | used for |
|---|--:|---|
| Which row a name stands for | **0** | links are counted by key |
| The class of an expected name that has no row (Kayla, Corvane) | 2 | the descent key |
| The classes of the six marker records' made-up names | 6 records, 8 class sets | the descent key, so that all 22 carry one |
| Which names are legitimately new, which previously unwanted | 39 names (11 and 28), reused from the lazy probe's 57 | two rows of question 3; the unlisted names were read by hand |
| The rule that picks the descent setting | 1 | question 1 |

All of it is in `hand-rulings.json`, committed (27f1e7b) with the model, the keys, the prompts and the code before
any model saw a test record.

## Rules, spend and files

- **Containers.** 39 were running before; the same 39 are running after. Only the compose project
  `gwsynth-eval-oracle` was started, and it is removed.
- **The key** was never read, printed or copied. It reaches litellm, the balance check and the driver container by
  path only. The driver needed it because the decision model is called at OpenRouter directly; for that it also got
  a route out.
- **Nothing ran on the Mac but `ssh`.** One command line never ran: a shell variable held the ssh command, the local
  shell could not find a program by that name, and nothing executed on either machine.
- **Changed after the freeze:** the two scorers only (`a-eval.mjs`: GLM cost and the compact tables; `b-score.mjs`:
  five more rows). The model, the keys, the rulings, the prompts and the flow's code are as committed in 27f1e7b.
- **Spend.** The account's usage rose from $103.044 to $103.882: **$0.84**. Of that the decision model reported $0.14
  for about 8,200 calls; GLM's tokens come to about $0.26 at list price.
- **Files.** `runs/A/` (scores, `summary.md`, `chosen.json`); `runs/B-1`, `runs/B-2`, `runs/C-conv-1`, `-2`,
  `runs/C-out-1`, `-2` (each: `results.json` with every record's scores, calls, reply and row diff; `graph.json`;
  `events.jsonl`; `before.json`, `after.json`); `runs/B-summary.md` and `.json`. Recompute with `node a-eval.mjs` and
  `node b-score.mjs`.
