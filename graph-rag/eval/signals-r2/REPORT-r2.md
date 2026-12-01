# The signals probe, second round

Branch `claude/oracle-signals`, directory `graph-rag/eval/signals-r2/` (a copy of `signals/`; parts A to D and their runs are untouched). Agents: GLM 5.3 Flash. All scoring: the Jev decision model. Synthetic database only. Two full runs of the same 68 notes in the same order (R2-1, R2-2), side by side on separate copies of the database. B-1 and B-2 are the first round's runs.

**What this test freezes or flattens.**

- Everything the first round froze: the class tree is fixed at 19 classes and no subclass is admitted (1 proposal recorded in each run); the graph has no relationships between instances; every node the worker makes is admitted; the three oracles are one database behind one endpoint; the harness does the ingestion and the caller is a fresh agent per note; pruning judges every node at the end, on the run's own clock.
- The oracle scoring's setting came from part D, which tuned it on these same 68 notes. Its figures here are not held out.
- Receipts and read references are issued by a wrapper around the tools, standing in for a source service. The caller is the only agent that writes or reads.
- Two facts shown to the pruning side had to be reworded, because a node related by class evidence has no score: the code rule's "an oracle score met the threshold" is now "the scoring related the node to an oracle", and the pruning worker is shown "not scored: earlier instances of its class were found in X" in place of three scores. Its instructions are unchanged.

## Takeaway

1. **The oracle scoring is now right.** The right oracle is related for 45 of 45 and 46 of 47 new nodes that have a row (first round 30 of 44 and 29 of 43), with no wrong-oracle relationship from the scoring (2 and 1). It costs 1.1 and 1.2 Jev calls a note (3.4 and 2.9), because class evidence decided 48 of 73 and 44 of 72 nodes with no call. No expected link rests on a relationship a signal had to make (23 and 25).
2. **Receipts reach a node.** 15 of 17 and 17 of 18 were filed on the node the write named; 1 is unattached in each run (8 and 7). The caller named a node on 13 of 16 and 13 of 17 create calls and on 9 of 11 and 10 of 10 update calls, told only by the tool's description.
3. **But a receipt should not give the node its key.** Of the 9 and 10 keys that came from receipts, 4 and 4 are rows of another class than the node: a maintenance ticket's key on the machine it was opened for, a purchase order's key on the saw. That blocked 2 and 1 later reads, and none of the 4 and 3 relationships a signal made this round is to a row of the node's own class.
4. **Views now run.** 47 of 55 and 46 of 57 stored views return exactly their row when run again by code (22 of 56 and 27 of 55). None is unrunnable (21 and 13). What is left is whole-table reads (7 and 11) and one wrong key.
5. **Links are where they were.** 71 and 72 of 82 (72 and 71). Wrong-row links 3 and 3 (2 and 2); the extra ones come from a wrong key handed back and from a receipt key.
6. **Pruning: the worker improved, the code rule is still inert.** The worker pruned no node with a row (1 and 1) and 11 of 13 and 7 of 10 unwanted nodes (8 of 13 and 5 of 10). The rule marks 1 and 0 nodes. Nearly every node the caller looked for and did not find carries a not-found note, which sets it aside (22 and 20).
7. **Cost.** 6.4 and 6.1 GLM calls a record (6.2 and 6.3); GLM input tokens up to 2.22M and 2.03M (1.80M and 1.82M); 30.1 and 29.3 seconds a record (27.8 and 26.8).

## The main table

A link counts when the section is about a node whose resolved key is the expected row. In this round a key is resolved by a read handed back or by a receipt filed on the node.

| | R2-1 | R2-2 | B-1 | B-2 |
|---|--:|--:|--:|--:|
| Expected links made, by resolved key | 71 of 82 | 72 of 82 | 72 of 82 | 71 of 82 |
| of them resting on a relationship a signal made (addition) | 0 | 0 | 23 | 25 |
| of them resting on a key from a receipt | 2 | 2 | | |
| the first 22 notes | 27 of 31 | 27 of 31 | 28 of 31 | 28 of 31 |
| Right oracle relationship, no resolved key | 1 | 0 | 0 | 0 |
| Missing altogether | 10 | 10 | 9 | 10 |
| Links to a wrong row | 3 | 3 | 2 | 2 |
| Nodes made; merged on identity | 73; 0 | 72; 1 | 76; 0 | 66; 0 |
| Nodes with a resolved key / likely only / no oracle relationship | 44 / 19 / 10 | 46 / 15 / 10 | 43 / 13 / 20 | 42 / 9 / 15 |
| Has a row / valid without one / unwanted / unlabelled | 45 / 11 / 13 / 4 | 46 / 10 / 10 / 5 | 44 / 11 / 13 / 8 | 43 / 10 / 10 / 3 |
| Two nodes for one row | 0 | 0 | 0 | 0 |
| Resolved keys that are no row; key and name disagree | 1; 1 | 0; 2 | 0; 0 | 0; 0 |
| Deepest-class violations rejected | 0 | 0 | 0 | 0 |
| Nodes with a row: at their class / above it / under another | 43 / 0 / 2 | 43 / 1 / 2 | 42 / 0 / 2 | 43 / 0 / 0 |
| GLM calls a record (worker + caller) | 6.4 (2.1 + 4.3) | 6.1 (2.2 + 3.9) | 6.2 | 6.3 |
| Jev calls a record (descent + oracle scoring) | 17.2 (16.1 + 1.1) | 17.4 (16.1 + 1.2) | 19.5 | 19.1 |
| GLM tokens in / out | 2.22M / 0.34M | 2.03M / 0.33M | 1.80M / 0.33M | 1.82M / 0.32M |
| Seconds a record | 30.1 | 29.3 | 27.8 | 26.8 |

"Has a row" is not quite the same count as before: a label follows the node's resolved key first, so a node keyed by a receipt to a row the caller created now has a row ("forklift tire leak" was unwanted in the first round), and a node keyed to another class's row counts under that row.

The wrong-row links. In both runs, "BSE" on a Toro note, as before. R2-1: "CNC 3" tied to an employee key "CNC 3" that is no row, on two notes; the caller handed back a read of the people source with a wrong key, and the graph cannot check a key. R2-2: "CNC 2 spindle bearing" tied to a new ticket the caller created where ticket 1 already existed; "the saw", as before.

## Oracle scoring

| | R2-1 | R2-2 | B-1 | B-2 | part D replay |
|---|--:|--:|--:|--:|--:|
| New nodes; scorings skipped for matched nodes | 73; 50 | 72; 56 | 76; 49 | 66; 53 | |
| Decided by class evidence, no call / by Jev | 48 / 25 | 44 / 28 | 0 / 76 | 0 / 66 | 47 / 29, 41 / 25 |
| Relationships made by class evidence / Jev / a signal (addition) | 48 / 15 / 4 | 44 / 17 / 3 | 0 / 45 / 13 | 0 / 39 / 13 | |
| New nodes with a row: right oracle related | 45 of 45 | 46 of 47 | 30 of 44 | 29 of 43 | 44 of 44, 43 of 43 |
| Wrong-oracle relationships on those nodes | 0 | 0 | 2 | 1 | 0, 0 |
| Valid nodes without a row: related | 10 of 11 | 9 of 10 | 7 of 11 | 6 of 10 | 10 of 11, 9 of 10 |
| Unwanted nodes: related | 8 of 13 | 5 of 10 | 6 of 13 | 3 of 10 | 9 of 13, 6 of 10 |
| Jev scoring calls a note | 1.1 | 1.2 | 3.4 | 2.9 | |

The one miss in R2-2 is "forklift near miss", classed event. It has a row only because a receipt keyed it to the ticket the caller created.

## Receipts

| | R2-1 | R2-2 | B-1 | B-2 |
|---|--:|--:|--:|--:|
| Receipts posted (every successful write) | 17 | 18 | 17 | 17 |
| filed by the node argument | 15 | 17 | | |
| filed by key at once / later | 1 / 0 | 0 / 0 | 7 / 2 | 7 / 3 |
| unattached at the end | 1 | 1 | 8 | 7 |
| Created rows: receipts; named a node | 8; 8 | 10; 9 | | |
| Updated rows: receipts; named a node | 9; 7 | 8; 8 | | |
| Write calls naming a node, refused ones included: create / update | 13 of 16 / 9 of 11 | 13 of 17 / 10 of 10 | | |
| Receipts that gave a node its key | 9 | 11 | | |
| Receipts kept on a node already tied to another row | 4 | 2 | | |
| Keys from receipts at the end | 9 | 10 | | |
| of them, a row of another class than the node | 4 | 4 | | |
| Reads handed back and refused because a receipt had already given the node a key | 2 | 1 | | |
| Nodes merged on a key from a receipt | 0 | 1 | | |

The unattached one: an update of ticket 1 with no node named (R2-1); a new sales order with no node named (R2-2).

Where a receipt gave the wrong key. R2-1: "Hyd-Mech blade" (Equipment) got ticket 3; "3260357" (Job) got sales order 51041; "4140 bar" (Material) got purchase order 3; "Hyd-Mech" (Work Center) got purchase order 4. R2-2: "3260357" got sales order 51041; "CNC 1" (Work Center) got ticket 5, and the read that later offered its real key was refused; "forklift near miss" (event) got ticket 6, which is arguably its own subject under a class with no table; "the saw" got purchase order 3.

Where it gave the right one (5 and 6 keys): the node made for the note's own subject ("forklift tire leak", "coolant concentration", "coffee maker broken") and a job updated before its read was handed back. One of the 6 is a second ticket the caller opened where ticket 1 existed. In R2-2 an update of job 3260357 named a second Job node, "the floater"; it took the job's key and was merged into the job's node, which is right.

## Views

| | R2-1 | R2-2 | B-1 | B-2 |
|---|--:|--:|--:|--:|
| Stored views | 55 | 57 | 56 | 55 |
| return exactly the row their key names, run again by code | 47 | 46 | 22 | 27 |
| not runnable as stored | 0 | 0 | 21 | 13 |
| return more rows, the keyed row among them (R2: all whole-table reads) | 7 | 11 | 13 | 15 |
| a filter, and no row with the key (a wrong key) | 1 | 0 | 0 | 0 |
| Nodes with a row; with a stored view; of those, no stored example to copy | 45; 42; 39 | 46; 41; 38 | 44; 43; 42 | 43; 42; 39 |
| A later caller ran a stored view again as it stood | 19 | 11 | 8 | 12 |
| Classes with two or more views; whose views differ only in the key | 8; 1 | 7; 0 | 7; 0 | 8; 0 |

The description says the read handed back should be the one that fetches just the node's row. The caller still handed back the list read it found the row in 7 and 11 times, mostly for vendors, customers and work centers, where the conventions tell it to read the short table whole.

## Signals

| | R2-1 | R2-2 | B-1 | B-2 |
|---|--:|--:|--:|--:|
| Reads that worked | 160 | 142 | 131 | 124 |
| Read signals handed back | 69 | 66 | 67 | 67 |
| Records with a working read; of them with a hand-back | 54; 40 | 52; 38 | 50; 39 | 54; 39 |
| Not-found notes (addition) | 29 | 28 | 23 | 23 |
| New nodes the scoring related | 63 | 61 | 44 | 38 |
| got a read signal / a receipt only / a not-found note / nothing | 42 / 2 / 18 / 1 | 42 / 4 / 15 / 0 | 31 / 0 / 12 / 1 | 29 / 0 / 8 / 1 |

## Source rows (the caller's own work)

| | R2-1 | R2-2 | B-1 | B-2 |
|---|--:|--:|--:|--:|
| Rows changed | 16 | 18 | 17 | 17 |
| matching a labelled piece (with extra columns) | 7 (1) | 6 (1) | 7 (1) | 7 (1) |
| on a row the key says must not change | 3 | 3 | 2 | 1 |
| the wrong row of a labelled table | 0 | 1 | 0 | 0 |
| with no label for it | 6 | 8 | 8 | 9 |
| Labelled pieces not written | 5 | 6 | 5 | 5 |

## Pruning

| R2-1 (B-1 in brackets) | nodes | worker prunes | rule prunes | rule keeps | rule sets aside |
|---|--:|--:|--:|--:|--:|
| has a row | 45 (44) | 0 (1) | 1 (0) | 42 (42) | 2 (2) |
| valid without a row | 11 (11) | 3 (3) | 0 (0) | 0 (1) | 11 (10) |
| unwanted | 13 (13) | 11 (8) | 0 (1) | 4 (5) | 9 (7) |
| unlabelled | 4 (8) | 4 (8) | 0 (0) | 4 (7) | 0 (1) |

| R2-2 (B-2 in brackets) | nodes | worker prunes | rule prunes | rule keeps | rule sets aside |
|---|--:|--:|--:|--:|--:|
| has a row | 46 (43) | 0 (1) | 0 (0) | 45 (42) | 1 (1) |
| valid without a row | 10 (10) | 1 (2) | 0 (0) | 0 (1) | 10 (9) |
| unwanted | 10 (10) | 7 (5) | 0 (1) | 3 (4) | 7 (5) |
| unlabelled | 5 (3) | 5 (2) | 0 (0) | 3 (2) | 2 (1) |

**Every node the code rule marks.** One, in R2-1: "CNC 2 spindle bearing", a Maintenance Issue node related to production by class evidence. It stands for maintenance ticket 1, which exists. The caller updated that ticket without naming a node, so the receipt had no node to land on and the node shows no signal. In R2-2 the rule marks none.

- The rule no longer marks "forklift tire leak": its receipt is now on the node.
- The part D replay expected 3 marks a run. It assumed the first round's signals. With the better scoring more nodes are related, the caller looks for more of them, and those it does not find get a not-found note: 22 and 20 set aside, of which 9 and 7 are unwanted and 11 and 10 are valid nodes with no row.
- The rule keeps the unwanted nodes the scoring did not relate ("holiday party", "thanksgiving closure").
- The valid nodes the worker pruned are again a new vendor, a new hire and the new HILL set (R2-1), and a new customer (R2-2): each in one note, looked for and not found.

## Tool use by role

| | R2-1 | R2-2 | B-1 | B-2 |
|---|--:|--:|--:|--:|
| Worker: calls (new instance / link / update / propose subclass) | 160 (73 / 57 / 29 / 1) | 160 (72 / 66 / 21 / 1) | 170 | 155 |
| Worker: refused; malformed; out of turns | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 |
| Caller on the sources: calls (describe / read / create / update) | 276 (66 / 183 / 16 / 11) | 262 (77 / 158 / 17 / 10) | 255 | 262 |
| refused; of those for another oracle's table | 15 (5.4%); 2 | 11 (4.2%); 1 | 24 (9.4%); 0 | 22 (8.4%); 0 |
| Caller on the graph: read worked / not found | 71 / 31 | 69 / 29 | 67 / 23 | 67 / 24 |
| refused; malformed; out of turns | 4; 0; 1 | 4; 0; 0 | 0; 0; 1 | 1; 0; 1 |
| Caller made no call at all | 8 | 7 | 10 | 11 |
| Pruning worker: calls; asked again | 73; 0 | 71; 0 | 76; 0 | 66; 0 |

The graph refusals: 2 and 1 reads for a node a receipt had already keyed; a not-found note for a node id that does not exist (2, R2-1); a not-found note for a node already found, a hand-back for a node just merged, and one hand-back with no reference (R2-2).

## The two additions, separately

- **A signal creates a missing relationship.** 4 and 3 relationships (13 and 13). No expected link rests on one. Three in each run come from a receipt that keyed a node to a row of another class (a job to a sales order, a work center to a purchase order, an event to a ticket); the fourth in R2-1 is the wrong employee key on "CNC 3". With the scoring fixed, this addition made no relationship to a row of the node's own class.
- **Not-found notes.** 29 and 28 (23 and 23). They change no link. They take 22 and 20 nodes out of the code rule's hands.

## Changed after the freeze

Freeze: 862ae47. Nothing changed after it: no code, prompt, model or scorer edit. Before the freeze I ran one plumbing check on two made-up notes (not test records) on a lane that was then seeded again. It showed a receipt keying a forklift's node to its new ticket; I added a count of the reads that refuses, and left the rule as briefed.

## Not measured

- The run with "a receipt gives the node its key" switched off. The harm is counted from what the keys are; the links it cost are not isolated beyond the one refused read of a right key.
- Receipts and reads from any agent other than the caller.
- The scoring on notes it was not tuned on, or with oracles whose tables overlap in kind.
- Whether the caller would name a node as often with more than one candidate node in the reply for the same row.
- Aging. Two runs only; no figure has a spread.

## Rules

None broken that I know of. Nothing ran on the Mac but the ssh client; the key was passed by path and never read; the stack was its own compose project (`gwsynth-eval-signals-r2`) and is removed; the pre-existing containers were listed before and after.

## Recompute

In `graph-rag/eval/signals-r2/`: `./stack.sh up`; `node selftest.mjs`; `./stack.sh reset a` then `./stack.sh run R2-1 a flow-run.mjs --name R2-1` (R2-2 on lane b); `./stack.sh run prune-R2-1 - c-prune.mjs --name R2-1`; `node b-score.mjs` (no model; writes `runs/R2-summary.md`, which holds every list behind these tables).
