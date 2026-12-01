# The signals probe: oracles as their own nodes, signals on the node

Branch `claude/oracle-signals` (cut from 49bfb27), directory `graph-rag/eval/signals/`. Agents: GLM 5.3 Flash. All scoring: the Jev decision model. Synthetic database only. Two full runs of the same 68 notes (B-1, B-2), side by side on separate copies of the database.

**What this test freezes or flattens.** Read these before the numbers.

- The class tree is fixed at 19 classes. No subclass is admitted during a run; a proposal is recorded (0 in B-1, 1 in B-2) and nothing more. So "a new node may be a child class" was not tested.
- The graph has three relationships only: a section is about a node, a node is an instance of a class, a node is related to an oracle. There are no relationships between instances, so "explore all other relationships in the graph first" reduces to "match an existing instance or make a new one".
- Every node the worker makes is admitted. Nothing is seeded: each run starts from an empty graph.
- The three oracles are one database behind one endpoint. I split the 12 tables (production: Job, Job_Operation, Work_Center, Equipment, Material, Maintenance; people: Employee, Time_Punch; trade: Customer, Vendor, Sales_Order, Purchase_Order) and offered the endpoint's tools three times, each copy restricted to its oracle's tables. This was the simpler of the two options.
- The harness does the ingestion and shows the caller the graph's reply. The caller is a fresh agent for each note and does not itself call an ingest tool.
- Write receipts are posted by a wrapper around the write tools, so "who" is always the caller. Read signals come only from the caller.
- Pruning treats every node as aged at once, after the run. No time passes; dates on signals are the run's clock. Nothing is removed.
- The descent setting is the first probe's (lookahead by text, 0.05) and was not swept again.

## Takeaway

1. **Links held without an instruction to hand keys back.** 72 and 71 of 82 expected links by resolved key (first probe: 72 and 70). The caller was told the hand-back call exists, not that it must use it, and used it for 43 of 44 and 42 of 43 nodes that have a row. No expected link was left with the right oracle relationship and no key.
2. **The oracle score did not get them there.** At the chosen setting it related the right oracle for 30 of 44 and 29 of 43 new nodes that have a row. The caller looked anyway and tied 13 of the 14 unrelated nodes to their rows in both runs. 23 and 25 of the links made rest on a relationship that a signal created, which is the coordinator's addition, not the user's design.
3. **A read signal as stored is a weak view.** 22 of 56 and 27 of 55 stored views return exactly their row when run again by code. The rest are not written as a runnable call (21, 13) or are whole-table reads that happen to contain the row (13, 15). No key was wrong.
4. **Receipts for new rows float.** 17 receipts in each run; 9 and 10 were filed on a node, 8 and 7 were not. Every unattached one is a created row: no node holds the key of a row that did not exist when the node was made.
5. **The pruning worker separates the labels; the code rule almost never fires.** The worker pruned 1 node that has a row in each run, 3 of 11 and 2 of 10 valid graph-only nodes, and 8 of 13 and 5 of 10 unwanted ones. The rule pruned 1 node in each run, because the caller nearly always left a read signal or a not-found note.
6. **Cost.** 6.2 and 6.3 GLM calls a record (first probe 4.7 and 5.0), GLM input tokens doubled, 27.8 and 26.8 seconds a record (28 and 30.9).

## Part A: a new node against the three oracles (offline)

77 labelled cases from the first probe's two runs: 48 with a row, 22 looked for and not in the source, 7 graph only. Each scored against the three oracles under two question texts (462 calls, median 167 ms, $0.009). "plain" is the oracle's description and its tables' names; "context" adds the node's class and the names of instances already related to that oracle. Threshold swept on 45 cases; the figures below are the 32 held out.

| question text, threshold | row cases: right oracle clears | no other oracle clears | exactly the right one | not in source: an oracle clears | graph only: none clears |
|---|--:|--:|--:|--:|--:|
| plain, 0.25 | 17 of 18 | 9 of 18 | 9 of 18 | 10 of 10 | 2 of 4 |
| plain, 0.5 | 17 of 18 | 13 of 18 | 12 of 18 | 7 of 10 | 4 of 4 |
| plain, 0.75 | 13 of 18 | 17 of 18 | 12 of 18 | 3 of 10 | 4 of 4 |
| context, 0.25 | 17 of 18 | 9 of 18 | 9 of 18 | 9 of 10 | 4 of 4 |
| **context, 0.5 (chosen)** | 14 of 18 | 17 of 18 | 13 of 18 | 5 of 10 | 4 of 4 |
| context, 0.75 | 6 of 18 | 18 of 18 | 6 of 18 | 0 of 10 | 4 of 4 |

Chosen by a rule written before any score existed (`hand-rulings.json`): the most row and graph-only cases exactly right on the tuning half, then the higher threshold. The scores are not well separated: at the chosen setting the right oracle's median is 0.67 and the best wrong oracle's is 0.27, and a not-in-source case scores like a row case (median top score 0.53). No setting has the right oracle clear and the other two stay under for more than 13 of 18 cases. Full sweep: `runs/A/summary.md`.

## Part B: the two full runs

Same table as the first probe. **How link counting differs:** a link counts only when the section is about a node whose resolved key is the expected row, and a key is resolved only by a read signal the caller chose to hand back. In the first probe the caller was told to hand every key back.

| | B-1 | B-2 | first probe B-1 | first probe B-2 |
|---|--:|--:|--:|--:|
| Expected links made, by resolved key | 72 of 82 | 71 of 82 | 72 of 82 | 70 of 82 |
| of them resting on a relationship a signal made (addition) | 23 | 25 | | |
| the first 22 notes | 28 of 31 | 28 of 31 | 28 of 31 | 27 of 31 |
| Right oracle relationship, no resolved key | 0 | 0 | | |
| Node names the row, no relationship to the right oracle | 1 | 1 | | |
| Missing altogether | 9 | 10 | 10 | 12 |
| Links to a wrong row | 2 | 2 | 2 | 2 |
| Nodes made; merged on identity | 76; 0 | 66; 0 | | |
| Nodes with a resolved key / likely only / no oracle relationship | 43 / 13 / 20 | 42 / 9 / 15 | | |
| Has a row / valid without one / unwanted / unlabelled | 44 / 11 / 13 / 8 | 43 / 10 / 10 / 3 | | |
| Two nodes for one row | 0 | 0 | 0 | 0 |
| Deepest-class violations rejected | 0 | 0 | | |
| GLM calls a record (worker + caller) | 6.2 (2.2 + 4.0) | 6.3 (2.1 + 4.2) | 4.7 | 5.0 |
| Jev calls a record (descent + oracle scoring) | 19.5 (16.1 + 3.4) | 19.1 (16.2 + 2.9) | 16.1 | 16.2 |
| GLM tokens in / out | 1.80M / 0.33M | 1.82M / 0.32M | 0.82M / 0.33M | 0.88M / 0.36M |
| Seconds a record | 27.8 | 26.8 | 28 | 30.9 |

Unwanted nodes are up on the first probe (which admitted 8 and 10 that stand for no row) because here every node is admitted and no class is without an oracle to hold one back. The unlabelled ones (8, 3) are names in no ruling file; by the rule frozen before the runs they are not ruled afterwards. Read plainly, all are the note's own event or subject ("layoff plan", "payroll biweekly").

The worker never named a class together with its ancestor, so the code rule rejected nothing. The user's rule is wider (the outermost class a node can have), so the scorer also checks each node that has a row against the class of that row's table: 42 of 44 and 43 of 43 sit at it, none sits at a class above it, 2 in B-1 sit under another class ("Brightline" as Vendor; "Brightline's PO" as Purchase Order).

### Oracle scoring as it ran

| | B-1 | B-2 |
|---|--:|--:|
| New nodes scored (three scores each) | 76 | 66 |
| Scorings skipped: the node matched an existing instance | 49 | 53 |
| New nodes that have a row: right oracle related | 30 of 44 | 29 of 43 |
| the same, tied to their row by the caller afterwards | 30 of 30 | 29 of 29 |
| New nodes that have a row: right oracle not related | 14 of 44 | 14 of 43 |
| the same, tied to their row by the caller afterwards | 13 of 14 | 13 of 14 |
| Wrong-oracle relationships made on nodes that have a row | 2 | 1 |
| New nodes with no row: none related / some related | 11 / 13 of 24 | 11 / 9 of 20 |
| Label unknown | 8 | 3 |
| Relationships made by a score / by a signal (addition) | 45 / 13 | 39 / 13 |

The misses are mostly Customer and Vendor names scoring under the threshold against trade (0.10 to 0.49).

### Views

| | B-1 | B-2 |
|---|--:|--:|
| Nodes that have a row | 44 | 43 |
| with a working view handed back | 43 | 42 |
| of those, no stored example in the reply to copy | 42 | 39 |
| Stored views | 56 | 55 |
| return exactly the row their key names, run again by code | 22 | 27 |
| not a runnable call as stored (of which the text does filter on the key) | 21 (11) | 13 (6) |
| return more rows, the keyed row among them | 13 | 15 |
| return no row with the key | 0 | 0 |
| Resolved keys that are no row; key and name disagree | 0; 0 | 0; 0 |
| A later caller ran a stored view again as it stood | 8 | 12 |
| Classes with two or more views; whose views differ only in the key | 7; 0 | 8; 0 |

The call's description asks for "the tool's name, a space, then the arguments as JSON". The caller often wrote `entity=dbo_Job filter=Job eq 3260356` instead, or handed back the list read it found the row in. The key beside the view was right every time; the view text was not dependable.

### Signals

| | B-1 | B-2 |
|---|--:|--:|
| Write receipts posted (every successful write) | 17 | 17 |
| filed at once / filed later, when a node got the key / unattached at the end | 7 / 2 / 8 | 7 / 3 / 7 |
| Reads that worked | 131 | 124 |
| Read signals handed back | 67 | 67 |
| Records with a working read; of them with a read signal handed back | 50; 39 | 54; 39 |
| Not-found notes (addition) | 23 | 23 |
| New nodes with a likely relationship | 44 | 38 |
| got a read signal / a not-found note / the caller never came back | 31 / 12 / 1 | 29 / 8 / 1 |

The one node the caller never came back for is "forklift tire leak" in both runs. The caller created a Maintenance row for it in both; that receipt is one of the unattached.

### Source rows (the caller's own work)

| | B-1 | B-2 | first probe |
|---|--:|--:|--:|
| Rows changed | 17 | 17 | 13, 14 |
| matching a labelled piece (with extra columns) | 7 (1) | 7 (1) | 6, 5 |
| on a row the key says must not change | 2 | 1 | 2, 1 |
| the wrong row of a labelled table | 0 | 0 | 0, 1 |
| with no label for it | 8 | 9 | 5, 7 |
| Labelled pieces not written | 5 | 5 | 6, 7 |

### Tool use by role

| | B-1 | B-2 |
|---|--:|--:|
| Worker: calls (new instance / link / update / propose subclass) | 170 (76 / 59 / 35 / 0) | 155 (66 / 66 / 22 / 1) |
| Worker: refused; malformed; out of turns | 0; 0; 0 | 0; 0; 0 |
| Caller on the sources: calls (describe / read / create / update) | 255 (73 / 155 / 15 / 12) | 262 (88 / 147 / 15 / 12) |
| refused; of those for another oracle's table | 24 (9.4%); 0 | 22 (8.4%); 0 |
| Caller on the graph: read worked / not found | 67 / 23 | 67 / 24 (1 refused) |
| Caller: out of turns; made no call at all | 1; 10 | 1; 11 |
| Pruning worker: calls; asked again | 76; 0 | 66; 0 |

## Part C: pruning

Labels come from the node's resolved key, else its name against the hand rulings: 57 from the lazy probe and 10 written for this probe before any run (`hand-rulings.json`). The rule: prune when an oracle score met the threshold, there is no read signal and no receipt, and no other note is about the node. A node with a not-found note is set aside.

| B-1 | nodes | worker prunes | worker keeps | rule prunes | rule keeps | rule sets aside |
|---|--:|--:|--:|--:|--:|--:|
| has a row | 44 | 1 | 43 | 0 | 42 | 2 |
| valid without a row | 11 | 3 | 8 | 0 | 1 | 10 |
| unwanted | 13 | 8 | 5 | 1 | 5 | 7 |
| unlabelled | 8 | 8 | 0 | 0 | 7 | 1 |

| B-2 | nodes | worker prunes | worker keeps | rule prunes | rule keeps | rule sets aside |
|---|--:|--:|--:|--:|--:|--:|
| has a row | 43 | 1 | 42 | 0 | 42 | 1 |
| valid without a row | 10 | 2 | 8 | 0 | 1 | 9 |
| unwanted | 10 | 5 | 5 | 1 | 4 | 5 |
| unlabelled | 3 | 2 | 1 | 0 | 2 | 1 |

- The node with a row that the worker pruned is the one the caller never tied ("Montana" in B-1, "FINAL INSP" in B-2): no relationship, no signal, one note.
- The valid nodes the worker pruned are people no source holds who appear in one note (Andre, Grazzalt, Traernax Lindqvist) and the new HILL set. Its prompt says to keep a particular person no source holds; it did not always.
- The unwanted nodes it kept are mostly the racks (C1, C2), which two notes are about.
- The rule pruned one node in each run, "forklift tire leak", the node whose row was in fact created. It cannot reach the unwanted nodes that never scored over the threshold ("holiday party", "thanksgiving closure"), and the not-found note takes 20 and 16 nodes out of its hands.

## The two additions, separately

- **A signal creates a missing relationship.** 13 relationships in each run; 23 and 25 of the expected links made rest on them. With the addition off those hand-backs would be refused. Not run with it off.
- **Not-found notes.** 23 in each run. They change no link. Their effect is on the rule: 20 and 16 nodes set aside, of which 2 and 1 have a row and 7 and 5 are unwanted.

## Changed after the freeze

Freeze: c209b40 (model, cases, hand rulings, prompts, code). After it, only the scorer `b-score.mjs` changed, each change marked in the file: the outermost-class check; links resting on a signal-made relationship; whether the caller tied a node the score did not relate; why a stored view fails; the first-22 column counting its own relationships. No prompt, model, graph, flow or pruning code changed. Part A's chosen setting was committed after the freeze, as planned, and before any full run.

## Not measured

- The additions were not ablated; their effect is counted from what rests on them.
- Signals from any agent other than the caller, and receipts for writes made outside the wrapper.
- Aging: every node is judged at the end of the run on the run's own clock.
- Whether a likely relationship steers the caller. It looked in the sources for nodes with no relationship as well (13 of 14 tied; not-found notes on nodes with no relationship), so this run cannot show the relationship doing work for the caller.
- The 8 and 3 unlabelled nodes carry no label in the pruning and scoring tables.
- Two runs only; no figure here has a spread.

## Rules

None broken that I know of. Nothing ran on the Mac but the ssh client; the key was passed by path and never read; the stack was its own compose project and is removed; the pre-existing containers were counted before and after. Before the freeze, one plumbing check ran on two made-up notes (not test records) on a lane that was then seeded again.

## Recompute

`./stack.sh up`; `node make-model.mjs`; `node a-cases.mjs`; `node selftest.mjs`; `./stack.sh run a-scores - a-scores.mjs`; `node a-eval.mjs`; `./stack.sh reset a` then `./stack.sh run B-1 a flow-run.mjs --name B-1` (B-2 on lane b); `./stack.sh run prune-B-1 - c-prune.mjs --name B-1`; `node b-score.mjs` (no model; writes `runs/B-summary.md`, which holds every list behind these tables).
