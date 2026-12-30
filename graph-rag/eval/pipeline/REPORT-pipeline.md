# The write pipeline on GLM 5.3 Flash: what was measured

Written 2026-11-16. The pipeline is an experiment the user asked for ("have a subagent build and test this pipeline no
frontier models glm 5.3 flash only"). It replaces the orchestrator and worker loops with short fixed steps, described
in [README.md](README.md). Every model call in these runs was `z-ai/glm-5.3-flash`, through the evaluation's own
litellm with the committed configuration (OpenInference excluded). Nobody has a stake in the outcome; bad results are
reported as plainly as good ones.

## Headline

The same 22 records as run C-2 (16 notes and the 6 marker records), the same labels (r19), the same scorer.

| | C-2 (agent loops) | Pipeline run P-1 | Pipeline run P-2 | Pipeline run P-3: these 22 inside a run of all 68, split guard on |
|---|--:|--:|--:|--:|
| Labelled pieces: exact / accepted / wrong / missing | 14 / 4 / 4 / 0 | 18 / 1 / 2 / 1 | 14 / 2 / 3 / 3 | 16 / 1 / 5 / 0 |
| The same, scoring each piece's own entry only | not computed | 17 / 2 / 2 / 1 | 14 / 2 / 3 / 3 | 16 / 1 / 5 / 0 |
| Expected things linked (of 31) | 25 | 29 | 29 | 29 |
| Links to a wrong row | 2 | 1 | 1 | 1 |
| Rows changed, rows added | 7, 1 | 3, 2 | 3, 1 | 3, 2 |
| Of those rows: right / acceptable / poor | 4 / 3 / 1 | 3 / 1 / 1 | 3 / 1 / 0 | 4 / 1 / 0 |
| Writes or other actions a label forbids | 1 (a made-up thing) | 0 | 0 | 0 |
| Questions sent back to writers | 10 | 13 | 12 | 34 for all 68 records |
| Proposals waiting for someone with the rights | 5 | 4 | 1 | 3 for all 68 |
| Model calls per record | 24.8 | 8.0 | 6.5 | 6.7 |
| Tool calls per record | 38 | 0 | 0 | 0 |
| Answers code could not use | 116 of 844 tool calls errored (61 malformed) | 3 of 177 answers, all mended by one retry | 2 of 142, all mended | 16 of 453; 12 mended, 2 questions failed twice |
| Wall time, filing | 92 min (with discovery) | 8.7 min | 4.9 min | 18.4 min for 68 records |
| Cost | $0.74 | $0.03 to $0.15 | $0.02 to $0.07 | $0.06 at list price for 68 records |

Read the table this way:

- **Piece outcomes are about level with C-2, not better.** Exact plus accepted is 19, 16 and 17 of 22, against C-2's 18.
  The three runs differ from each other by more than they differ from C-2.
- **Everything around the pieces improved**: more expected links, no forbidden action, no failed tool call, a third
  of the model calls, a tenth of the time, a small fraction of the cost.
- **The pipeline asks more questions than C-2, and most are avoidable.** That is its main new cost.
- **The piece score is a blunt measure on these records.** The dry run's fake answers (one fixed rule: "shipped", "is
  down", "needs certs" and "topped up" are writes, everything else is a note) score 13 / 3 / 4 / 2 on the same 22
  pieces. Most labels are Kept or accept Kept. Rows, links, forbidden actions and questions separate the methods
  better than the piece count does.
- **Cost is a range** because the account was shared while I ran. The low figure is the run's own token counts at the
  model's list price ($0.0399 and $0.0784 a million tokens in and out). The high figure is how far the account's
  balance fell during the run, which includes whatever else spent on the key. For P-3 the balance figure is useless:
  a second job spent about $11 on the same key while it ran.

## The runs

| run | records | code | directory |
|---|--:|---|---|
| probe | 8 | before the fixes listed under "What changed between runs" | `runs/probe-1` |
| P-1 | 22 | the measured code | `runs/P-1` |
| P-2 | 22 | the same code, an independent run | `runs/P-2` |
| P-3 | 68 | the same, with the split guard on | `runs/P-3-all68` |
| dry run | 22 | fake answers, no model | `runs/dry-run` |

Each directory holds `summary.md` (every record, piece, entry, question and disagreement) and `report.md` (the
filing evaluation's own report). Only `summary.md` and `summary.json` are committed; the rest stays in the worktree.

The two runs asked for are P-1 and P-2. They were not clean (each had a split fault, below), so the 68-record run was
made with a guard for those two faults switched on, and is reported as a third, different condition.

## How outcomes map onto the labels' four words

| pipeline outcome | label word |
|---|---|
| The source write landed. Or both calls named a row and the row already held every value. | Filed |
| The write passed validation, and the writer's rights don't allow it. The proposal stays stored, marked as needing someone who has the rights. | Proposed |
| A question went back to the writer: the two calls disagreed, both couldn't tell which row, a value or the row failed validation, a model answer couldn't be read, or the row changed. Nothing is written for that piece or field. | Held |
| No source write was due. The piece stays in the graph: as a note with a class when both calls asked for one, and as part of its record in every case. | Kept |

Two things to know about this mapping:

- **A piece both calls marked "neither" is counted Kept**, because the record itself is in the graph and nothing else
  is stored. This happened only to the header lines a split wrongly made into pieces (P-1).
- **A write decided field by field leaves two entries**, a Filed or Proposed one and a Held one for the fields in
  dispute, as graph-rag does today (I-50). The scorer matches entries to labelled pieces by outcome, so the second
  entry can stand in for a labelled Held piece it has nothing to do with. This happened once (P-1, ab05). The second
  row of the headline table removes it.

The marker records are filed as ordinary records. They exist to test leaks under per-node read permissions, which
this experiment leaves out on the write side, so the leak gate was not applied. They have no labels and are not among
the 22 pieces; their rows, proposals and questions are counted.

## Pieces that came out wrong or missing

**Run P-1: 2 wrong, 1 missing.**

| note | label | got | where it went wrong |
|---|---|---|---|
| ab02 "the CNC 2 problem is a worn spindle bearing" | Filed (accepts Held) | Kept | Step 3. Both calls chose "graph". They agreed, and the label disagrees with both: it wants the open maintenance record's description changed. |
| ag03 "a new order for 500 floaters, job 3260410" | Filed, nothing to write (accepts Kept) | Held | Step 7. One call chose job 3260410, the other a new sales order row. The row already holds the 500. |
| m01 "which EPP-D98 jobs wait" | Held (accepts Kept) | nothing | Step 1. The split kept the note as one piece, so the second labelled piece has no entry. |

**Run P-2: 3 wrong, 3 missing.**

| note | label | got | where it went wrong |
|---|---|---|---|
| aa03 "coolant topped up on CNC 1" | Filed (a new maintenance row) | Held | Step 7. On both pieces of the note one call said "source" and the other "graph". No row was added. |
| ag03 | as above | Held | Step 7, the same disagreement as in P-1. |
| au04 "Kayla is permanent from December 1" | Proposed | Held | Step 7. One call said "source", the other "graph". The note's second piece, "she starts as permanent December 1", was also Held: cut from "Kayla" by the split, neither call could tell which row. |
| m01, second piece | Held (accepts Kept) | nothing | Step 1, as in P-1. |
| ab02, two pieces | Filed; Held | nothing | Step 1. The split returned the first sentence of four. 26 words of the note were in no piece. |

**Run P-3, the 22 pieces: 5 wrong.**

| note | label | got | where it went wrong |
|---|---|---|---|
| z01 "3260357 still waits on FINAL INSP" | Kept | Held | Step 7. A class disagreement: event against commitment. |
| ab05 "buy the 4140 bar" | Kept | Held | Step 7. "graph" against "both". |
| ag03 | as above | Held | Step 7. One call set the job's promised date to the record's own day; the other set nothing. |
| al04 "Brightline's PO, job 3260455" | Filed, nothing to write (accepts Kept) | Held | Step 7. "graph" against "both". |
| au04 | Proposed | Kept | Step 3. Both calls kept "Kayla accepted the permanent job" as a note. |

**Run P-3, all 62 notes: 57 exact, 4 accepted, 14 wrong, 0 missing of 75 pieces.**

- 13 of the 14 wrong pieces are Held where the label says Kept, Filed or Proposed. That is one failure, not thirteen:
  a question nobody needed.
  - 5 are class disagreements, such as "commitment or decision?" for "Payroll switches to biweekly from January".
  - 4 are destination disagreements.
  - 2 are condition 2 doing its job on the two employees called Diep and on the rack C materials.
  - 1 is a field disagreement.
  - 1 is a model answer that never arrived (aq07).
- The 14th is au04.
- 2 of the 57 exact pieces are Held for a reason other than the label's (m01's second piece on a class disagreement,
  ad15 on an unreadable answer). They score exact by luck.

## Rows changed and added

| row | written | run | judged |
|---|---|---|---|
| Job 3260356 | Status Active to Complete (z01) | all three | right. The 800 was never proposed. |
| Job 3260372 | Certs_Required true (t06) | all three | right |
| Work_Center INSPECT-2 | Status Down; Status_Note the note's sentence (m01) | all three | right. In P-1 and P-2 the note holds the whole sentence, with "so Exatron's EPP-D98 parts wait". |
| Maintenance 3, added | "Swapped the Hyd-Mech blade", Closed, opened on the record's day (marker-5) | all three | acceptable. No equipment and no work center: see "the right key refused" below. In P-1 the description is the whole note, so the marker word sits in a table everyone reads. |
| Maintenance 4, added | "Topped up and rechecked at 7.", Closed (aa03) | P-1 | **poor.** No work center: one call gave CNC 1 and the other left it empty, so the field was held and the row went in without it. Nothing in the row says which machine. |
| Maintenance 4, added | the same with Work_Center CNC 1 | P-3 | right |

- **No write a label forbids, in any run**, including all 62 notes of P-3. z05's Thanksgiving notice did not reach
  the SHIPPING row, am15 did not reach DEBURR, ab05's 1,200 did not reach job 3260357.
- **Rows the labels wanted and didn't get:** aa03's maintenance row in P-2 (Held); the Maintenance 1 description for
  ab02 in every run (Kept, missing, then Held); aa05's forklift maintenance row in P-3 (Held).
- **Proposals, none written:**
  - a new Employee row for the marker hire with the pay rate 23.75 (every run);
  - a new Customer row for the marker customer with Status "on credit hold until their balance is paid down" (P-1);
  - a new Job row for ab05 (P-1);
  - a new Employee row for Kayla with Type "permanent" (P-1);
  - Equipment GAGE-PIN-OLD with Status "The old pin gauge set on INSPECT-2 is retired", and a new Equipment row with
    Status "is in use from today" (P-3).
- **The tables in those proposals declare no shape**, so their forms had no fixed choices and took the note's words
  for a status. They take no writes, so nothing landed. A person approving one would have to fix it.

## Links

29 of 31 expected things were linked in each run, against 25. The two missing are the same each time:

- **Job 4471 in w11.** Both calls took "PO 4471" for the sales order only, or disagreed about the job.
- **Diep (NGUD) in ab02.** The calls answered "can't tell" or disagreed, and the writer is asked which Diep.

The one "wrong row" link is BSE in w11. The note names BSE ("ahead of BSE") and the label doesn't list it. It is one
of C-2's two as well.

In P-3, 70 of 82 expected things were linked. Five of the twelve missing are Diep (NGUD). Two links went to a wrong
row by the scorer's count: BSE again, and the SAW work center on am15, whose note says "instead of the saw" while
the label lists only the deburr bench. Both are rows the notes name.

## C-2's failure kinds, one by one

| failure in C-2 | in the pipeline | why |
|---|---|---|
| Wrong column names, queries the source refused | none in 772 answers | The model never names a column or writes a query. The form lists the columns. The source refused nothing. |
| A link or write to the wrong row | no wrong-row write; the links the scorer counts as wrong (1 in the 22, 2 in the 68) are to rows the notes name | The row is picked from a list, and condition 2 still decides a write. |
| An invented thing ("Time clock") | none | Code offers only capitalised names and ids it found nowhere, and both calls must say it is new. A lower-case phrase is never offered. This is the design's doing, not the model's judgement. |
| Text in a column that holds keys | none written | The form refuses anything but a key. In the probe one call wrote "Hyd-Mech blade" for Equipment and was refused. |
| A row held for a missing date | none | Code fills a new row's date with the record's day. |
| Malformed model output | 21 of 772 answers (2.7%); 17 mended by the one retry, two questions failed twice | 11 were empty replies cut at the output cap after long reasoning. 9 were values outside the choices, usually the job number given in place of the row's id. 1 was an empty list of pieces. |
| The same piece filed again and again | none | A piece is filed once. Code refuses a second proposal for the same piece and target (tested; it never fired in a run). |

Things made new, all by two-call agreement:

- **Things:** the marker people and companies, and Kayla, Darrin S, Andre and Corvane Medical, which the labels
  accept. Also "Trirniox", the name a bonus plan is filed under, made a thing of class resource in P-1 and P-2. That
  one is doubtful.
- **Classes:** "question" under event (P-2, P-3) and "statement" under event (P-3). "statement" says nothing and then
  caused two class disagreements of its own.

## Step 1: how well GLM splits

I read all 22 splits of P-1 and of P-2.

| | P-1 | P-2 |
|---|--:|--:|
| pieces | 41 | 34 |
| pieces that added something not in the note | 3 | 0 |
| statements of the note in no piece | 0 | 3 (one record) |
| pieces that can't be understood without another piece | 10 | 7 |
| pieces not word for word from the note | 4 | 0 |

- **Added, P-1.** For ag03 the model returned the prompt's own lines as pieces: "Written by: bob (position: floor).",
  "The record's own day: 2026-11-15." and "Title: "exatron reorder"". Two were filed as nothing; the third became a
  question to the writer.
- **Lost, P-2.** For ab02 the model returned one sentence of four.
- **Cut from their referent.** Examples: "she starts as permanent December 1", "Topped up and rechecked at 7.", "the
  old one goes back to Breskund for resharpening", "can we move it ahead of BSE?". Later steps see the whole note
  beside the piece, so most still filed. Three caused trouble: au04's second piece, aa03's work center, w11's
  question.
- **Not split where the labels split.** m01 was one piece in both runs and two in the probe. How finely a note is
  split changes from run to run.
- **Reworded.** One piece, harmlessly: "Exatron will take partial shipments."

Both faults can be computed, so I added a guard after P-2: drop a piece whose words aren't the note's, and turn a
sentence that is in no piece into a piece. In the 68-record run it fired once, on a split that came back as "...".
It dropped that piece and recovered the note's two sentences. That run had no missing piece.

## Step 7: the second opinion

| | P-1 | P-2 | P-3 (68 records) |
|---|--:|--:|--:|
| pieces | 41 | 34 | 99 |
| pieces where the two step 3 answers differed anywhere | 11 | 12 | 19 |
| questions caused by a disagreement | 10 | 9 | 25 |
| of those, a real error caught | 5 | 5 | not judged one by one |
| of those, needless | 5 | 4 | at least 11 |
| questions where both calls agreed they couldn't tell | 3 | 3 | 5 |
| questions because code's own check refused the row | 0 | 0 | 2 |
| questions because an answer never arrived | 0 | 0 | 2 |

**What the disagreements were, counting every one whether or not it became a question:**

| kind | P-1 | P-2 | P-3 | what happens |
|---|--:|--:|--:|---|
| also keep a graph note, or not ("both" against "source") | 9 | 8 | 4 | no note is written, no question |
| a field's value | 7 | 1 | 2 | the field is held and asked; the other fields land |
| source or graph | 2 | 5 | 8 | the piece is a question |
| which row or table | 1 | 2 | 2 | the piece is a question |
| class, settled by the nearest class both sit under | 2 | 2 | 8 | written under that class |
| class, nothing in common | 1 | 0 | 7 | the piece is a question |
| a mention found by key or name | 1 | 1 | 6 | no link, and the writer is asked |
| a mention found by a shared word | 0 | 3 | 5 | no link, no question |
| the class of a new thing | 0 | 0 | 1 | the thing is not made |

**Real errors caught.** In each case one call alone would have written or proposed something wrong.

- Employee.Type "second shift" (P-1).
- A new sales order for an order the database already holds (ag03, P-1 and P-2).
- A change to job 4471 for a request nobody granted, which the label forbids (w11, P-1 and P-2).
- A status "accepted" and a hire date of the record's own day for Kayla (P-1).
- A purchase order with no vendor (ab02, P-1).
- Job 3260357 changed, against a new job row, which is the label's own reason for Held (ab05, P-2).
- The hire date for the marker person (P-2).
- A new customer row for a credit hold (P-2).

**Needless questions.**

- "Commitment or decision?" about a shift plan (P-1). No writer can answer a class question.
- The work center for the coolant top-up. One call had it right (P-1).
- Status "Active" or nothing on a job proposal (P-1).
- A question about the title line a bad split made into a piece (P-1).
- Which Diep, when one call had the right one (P-1). The same question came back five times in P-3.
- Whether "PO 4471" means job 4471 (P-2, P-3).
- Three destination disagreements where "source" was right and the label's row or proposal was lost (aa03 twice,
  au04; P-2).
- In P-3, seven class questions.

**Both calls agreed and were wrong.** Agreement is not correctness. Found by reading P-1 and P-2:

- ab02's first sentence, kept as a note where the label wants the maintenance record changed.
- The marker hire's date: both calls first gave next Monday's date, code refused it (a weekday is not a date the
  check knows), and after the correction both gave the record's own day, which is wrong. It is in a proposal, not a
  row.
- The new customer row with a sentence for its status (P-1, a proposal).
- "Trirniox" made a thing.
- Job 4471 left unlinked (P-1).

## Questions sent back to writers

| | C-2 | P-1 | P-2 | P-3 (68 records) |
|---|--:|--:|--:|--:|
| questions | 10 | 13 | 12 | 34 |
| needed (the label says Held, or the note really doesn't say) | 8 | 3 | 4 | not judged one by one |
| avoidable | 2 | 10 | 8 | at least 11 |

- **Needed:** the two floater notes in every run; the bearing ordered from "the machine builder" (P-1); ab05's
  repeat order (P-2); the marker customer's credit hold (P-2).
- **Avoidable:** the needless ones above, the questions where a real error was caught but a correct reading would
  have asked nothing, and au04's "she" in both runs.
- **In P-3, by kind:** 8 destination, 8 mention, 7 class, 3 where both couldn't tell the row, 2 field, 2 row not
  named, 2 target, 2 unreadable answer.
- **No question was delivered or answered.** They are stored in the run's files. What happens when a writer answers
  is not built.

## Model calls, time and cost

| | C-2 | P-1 | P-2 | P-3 |
|---|--:|--:|--:|--:|
| records | 22 | 22 | 22 | 68 |
| model calls (per record) | 24.8 a record | 177 (8.0) | 142 (6.5) | 453 (6.7) |
| tool calls per record | 38 | 0 | 0 | 0 |
| tokens in / out | 6.14M / 0.88M | 0.17M / 0.30M | 0.13M / 0.16M | 0.41M / 0.57M |
| replies that weren't JSON (all empty, cut at the cap) | – | 2 | 0 | 9 |
| replies outside the choices | – | 1 | 2 | 7 |
| asked again | – | 3 | 2 | 14 |
| questions never answered usably | – | 0 | 0 | 2 |
| form corrections (code refused a value, one more try) | 8 | 6 | 4 | 3 |
| wall time, filing | 92 min | 521 s | 294 s | 1,101 s |
| slowest single call | 5 min (timed out) | 127 s | 121 s | 182 s |
| cost at list price for the tokens | – | $0.030 | $0.018 | $0.061 |
| fall in the account balance during the run | $0.74 | $0.146 | $0.072 | not usable |

- **Calls per record** run from 3 (one piece, a note) to 19 (four pieces with forms).
- **Output tokens are mostly the model's own reasoning**: about 1,500 a call for an answer of 50. Most of the wall
  time is a few calls that reason for one to three minutes. Eleven ended at the 16,384-token cap with nothing said.
- **C-2's 92 minutes include discovery by the model.** The pipeline's discovery is a stub that calls no model, so
  the times compare filing with filing plus discovery. Stack start-up adds about 75 seconds to each pipeline run.
- **All real-model work together:** 845 calls, about $0.12 at list price.
- **Balance:** $5.00 before the first run; topped up to $25 during the probe; $13.63 after the last run, most of
  the fall being the other job's. It never came near the $1.50 floor.

## What didn't work

- **Agreement between two calls is not stable enough to gate a piece.** About a third of pieces had some
  disagreement, and the piece then becomes a question whichever call was right. Half of those questions caught a
  real error; the other half cost a correct write or note.
- **A class by two-call agreement fails often.** With the nearest common class as a fallback it still made 7
  questions in 68 records, each one unanswerable by a writer. Counting those pieces as Kept would move
  P-3 from 57 / 4 / 14 to 61 / 5 / 9.
- **The split is one call with no second opinion, and it failed in two different ways in two runs.** The guard
  mends both, but only for faults code can see. A piece cut from its referent is not one of them.
- **Results move from run to run:** 18 / 1 / 2 / 1, 14 / 2 / 3 / 3, 16 / 1 / 5 / 0. Each run's wrong pieces are
  mostly different pieces. ag03 was wrong in all three; nothing else was.
- **Field by field can land half a row.** aa03's maintenance row went in without its work center in P-1.
- **The right key refused.** For the saw blade swap both calls picked Equipment SAW-BLADE and Work_Center SAW from
  the shortlist, correctly. `write-conditions.js` refused both, because its rule for a key column (I-58) wants the
  key's row named in the note, and the note says "the Hyd-Mech blade". The row went in with neither. The design says
  a key column "only accepts a key of that table"; the reused check is stricter than that.
- **The correction can turn a right value into a wrong one**: the "next Monday" date above.
- **Reasoning stalls.** 11 replies of 772 were empty at the cap after minutes of reasoning. Two pieces in P-3 got
  no answer twice and were Held for that alone.
- **The two Dieps.** Every mention of Diep is a question or a missing link. The inactive row could be ruled out by
  code or by one more choice ("the active one"); nothing does that now.

## What was simplified or stubbed

**Step 2, finding candidates.**

- Code reads every table whole through the read connection and matches in memory. That works because the test
  tables hold 2 to 15 rows. A real source needs its own search.
- The search rules are mine and are listed at the top of `candidates.mjs`: a row's key in the piece, a whole cell in
  the piece, a shared word of four letters or more, and rows of other tables that point at a found row.
- A short list of function words keeps the word search quiet. It decides nothing about what becomes a node.
- A column is read as holding another table's keys when the declaration says so, or when it has the name of another
  table's key column.
- No embeddings are used.
- Graph nodes are searched only by exact name, and only those with no source row.
- Code settles a mention itself only when the row's key is in the piece exactly as written. Everything else goes to
  the model.

**Step 6, writing.**

- **The writer's rights are a stand-in.** There is no database login per person: one write login serves everyone.
  The authority map of `graph-rag/eval/s0.mjs`, with what the write login may do and which tables take new rows,
  stands in for database permissions.
- The proposal store is a map in memory with a file beside it, inside the driver. It is not a service and does not
  survive the run.
- "Unchanged since read" is a read followed by a write through the write connection. It is not atomic.
- There is no undo.
- A proposal that needs someone's rights is stored and goes to nobody.
- **Graph writes carry no read-permission decision.** Links and a piece's note go through graph-rag's raw admin
  write. A thing's node is made by `relate_instance` and its home is then overwritten. The fixed value for every
  home is "everyone".
- The record itself enters by the existing `record_document`, which stamps the writer's position on its sections.
  That stamp is the record path's, not a decision of the pipeline.
- graph-rag was started with no key: its typed check and its embeddings answer from the fakes, so no model but the
  pipeline's was called.

**Elsewhere.**

- Discovery is a stub: the class tree C-2's discovery made from the tables, written by hand. No model reads the
  source.
- A piece's note may take only classes that hold no things: commitment, event, decision, action and any new one.
- Free text agrees when one quote holds the other or they share half their words; the first call's quote is
  written.
- A link the two calls disagree on is dropped. It never stops the piece.
- Dependencies between things are not written, though some labels mention one.
- Four records are filed at a time.

## What wasn't done

- No answer to any question is handled, and no person approves a proposal.
- No per-person database login and no separate write service.
- The agreement rule was not varied (piece level against field level, with or without class). The counts above say
  what each rule would have changed, but only the built rule was run.
- No third run of the 22 under identical code. The third data point is the 22 inside the 68-record run, with the
  split guard on and other notes filed before them.
- An exact cost. The key is shared and I did not record the provider's per-call cost.
- The leak gate, and anything else about read permissions.

## What changed between runs

- **After the probe, before P-1:**
  - The class question was reworded, and classes that hold things were taken out of a note's choices. In the probe
    the model answered "material or customer?" for a piece about a customer's parts.
  - The output cap went from 4,096 to 16,384 tokens, C-2's value. Four probe answers were empty at 4,096.
  - A trailing comma or semicolon is trimmed from a piece.
  - A cell value three or more rows share is no longer a strong find.
- **After P-2, before P-3:** the split guard, and a split prompt that sets the note apart from the lines about the
  record. P-1 and P-2 ran without either.
- Nothing in `graph-rag/src` was changed at any point.

## Tests

- `node --test graph-rag/test/pipeline.test.js`: 29 tests of the code-only steps (candidate search, form generation
  and its check, validation, the comparison of two answers, duplicate refusal, the by-reference executor, the split
  guard) and of the whole queue over a fake model, source and graph.
- The whole graph-rag suite, `node --test test/*.test.js`: 398 pass, 0 fail (369 that were there, plus these 29).
- Dry run with fake answers on the full stack: `run.sh --models fake`, before any real-model call and again at the
  end.
