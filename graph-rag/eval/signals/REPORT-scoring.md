# Part D: making the oracle score accurate (offline)

Branch `claude/oracle-signals`, directory `graph-rag/eval/signals/`, files `d-*` and `runs/D/`. Jev only: no agent, no database, no container, no full rerun. Parts A to C and their runs are untouched.

**What the score is for.** It answers "is this kind of data held in this source". It does not answer "does this row exist"; only a read can, and the signals record that. So a case's label is the oracle its kind belongs in, or none. A new vendor with no row yet is labelled trade, and relating it to trade is right.

## Takeaway

1. **The score can be made accurate on these cases.** Held out, exactly right goes from 36 of 45 (the runs' setting) to 45 of 45. Replayed over the runs, the right oracle is related for 44 of 44 and 43 of 43 nodes that have a row (the runs: 30 of 44 and 29 of 43), with no wrong-oracle relationship (the runs: 2 and 1).
2. **What fixes it is telling the scorer the node's class.** The kind text with the class and the evidence line in it is 45 of 45 held out at the plain 0.5 threshold, and 17 of 17 on held-out cases made before any evidence existed. The evidence line is not what does the work; the class is.
3. **Class evidence by code does as well and saves two thirds of the calls.** Letting earlier resolved instances of the same class decide gives 45 of 45 held out on the runs' own question text, at 1.13 Jev calls a node in place of 3. It cannot help the first node of a class.
4. **The decision rule matters least.** With the old text, top score with a margin lifts 36 to 40 of 45; a threshold per oracle makes it worse (33). With the new text the plain 0.5 threshold is already 45 of 45 and the other rules add nothing.
5. **The caveat that matters.** In this test a kind is a class and each class's table sits in one oracle. A plain table of class to oracle, with no model and no signal, is 45 of 45 held out and 94 of 96 overall. The fixed score is accurate because it has learned to read that table. This test cannot show it doing more.
6. **It scores the kind, so it relates junk of a kept kind.** Under the chosen variant 9 of 13 and 6 of 10 unwanted nodes are related to an oracle (a break room fridge is Equipment). That is the design: the pruning rule then catches the ones nobody ever read or wrote.

## Cases

96 cases: part A's 77 and 19 new nodes of B-1 and B-2 that part A does not cover by name. 57 labelled by a resolved key, 39 by hand ruling written before any score (`d-rulings.json`), 16 of those marked unsure. Has a row 58; kind belongs, no row yet 23; graph only 15. Tune 51, held out 45. Part A's halves are kept; added cases are split by note. Class evidence existed at the time for 60 of 96 cases (held out 28 of 45).

## The table (held out; tune half in brackets)

| variant | exactly right | right oracle related | a wrong oracle related | nothing related when one was due | Jev calls a node |
|---|--:|--:|--:|--:|--:|
| Baseline, as the runs scored (context text, fixed 0.5) | 36 of 45 (34 of 51) | 29 of 36 | 2 | 7 | 3 |
| Fix 1 alone: kind text | 37 of 45 (41 of 51) | 32 of 36 | 5 | 3 | 3 |
| Fix 2 (a) alone: class evidence decides by code | 45 of 45 (44 of 51) | 36 of 36 | 0 | 0 | 1.13 |
| Fix 2 (b) alone: evidence in the question text | 38 of 45 (35 of 51) | 29 of 36 | 0 | 7 | 3 |
| Fix 3 (b) alone: top score, min 0.25, margin 0.05 | 40 of 45 (46 of 51) | 33 of 36 | 3 | 2 | 3 |
| Fix 3 (c) alone: per oracle, 0.45 / 0.4 / 0.35 | 33 of 45 (42 of 51) | 30 of 36 | 6 | 6 | 3 |
| **Combined (chosen): kind text with class and evidence, evidence by code, top score min 0.5 margin 0.2** | **45 of 45 (50 of 51)** | 36 of 36 | 0 | 0 | 1.13 |
| The same text alone, fixed 0.5, no evidence by code | 45 of 45 (50 of 51) | 36 of 36 | 0 | 0 | 3 |
| No model: a table of class to oracle (added after the freeze) | 45 of 45 (49 of 51) | | | | 0 |

Median Jev call: 160 ms for every question text. All thirty variants are in `runs/D/summary.md`.

**By class, cases exactly right.** Held out has one Vendor, so both halves are shown.

| | Vendor, held out | Vendor, tune | Customer, held out | Customer, tune |
|---|--:|--:|--:|--:|
| Baseline | 0 of 1 | 3 of 7 | 3 of 5 | 3 of 5 |
| Fix 1 alone | 0 of 1 | 5 of 7 | 3 of 5 | 3 of 5 |
| Fix 2 (a) alone | 1 of 1 | 6 of 7 | 5 of 5 | 4 of 5 |
| Fix 3 (b) alone | 0 of 1 | 7 of 7 | 4 of 5 | 4 of 5 |
| Combined | 1 of 1 | 7 of 7 | 5 of 5 | 5 of 5 |

**By label type, held out, cases exactly right.**

| | has a row | kind belongs, no row yet | graph only |
|---|--:|--:|--:|
| Baseline | 20 of 26 | 7 of 10 | 9 of 9 |
| Fix 1 alone | 19 of 26 | 10 of 10 | 8 of 9 |
| Fix 2 (a) alone | 26 of 26 | 10 of 10 | 9 of 9 |
| Fix 2 (b) alone | 21 of 26 | 8 of 10 | 9 of 9 |
| Fix 3 (b) alone | 24 of 26 | 9 of 10 | 7 of 9 |
| Fix 3 (c) alone | 16 of 26 | 8 of 10 | 9 of 9 |
| Combined | 26 of 26 | 10 of 10 | 9 of 9 |

**How far apart the scores sit (held out, cases due an oracle).** Median for the right oracle against the best wrong one: context text 0.66 against 0.16; kind text 0.88 against 0.15; kind text with class and evidence 0.95 against 0.06. The right oracle has the top score in 34, 35 and 36 of 36.

The one miss of the chosen variant on the tune half: "ux-z03", a reference to another note that the worker made an Equipment node. The score follows the class it is given.

## The replay on B-1 and B-2 (not held out)

The chosen variant applied to every new node in the order made, using only signals that existed before each node. The signals are the runs' own.

| | B-1, the run | B-1, chosen variant | B-2, the run | B-2, chosen variant |
|---|--:|--:|--:|--:|
| Nodes that have a row: right oracle related | 30 of 44 | 44 of 44 | 29 of 43 | 43 of 43 |
| Wrong-oracle relationships on those nodes | 2 | 0 | 1 | 0 |
| Valid nodes without a row: related | 7 of 11 | 10 of 11 | 6 of 10 | 9 of 10 |
| Unwanted nodes: related | 6 of 13 | 9 of 13 | 3 of 10 | 6 of 10 |
| Unlabelled nodes: related | 0 of 8 | 0 of 8 | 0 of 3 | 0 of 3 |
| Nodes decided by class evidence, no Jev call | 0 | 47 of 76 | 0 | 41 of 66 |
| Jev calls a node | 3 | 1.14 | 3 | 1.14 |
| Code pruning rule: prune / keep / set aside | 1 / 55 / 20 | 3 / 53 / 20 | 1 / 49 / 16 | 3 / 47 / 16 |

- The valid node left unrelated is "Vrothaerk Machining", a company the owners may buy, classed Organization.
- The rule would prune, in B-1: "forklift tire leak", "the time clock", "Montana". In B-2: "forklift tire leak", "The break room fridge", "FINAL INSP".
- "Montana" and "FINAL INSP" have rows. The caller never read them, so the rule sees a kind that belongs in a source and no signal. The rule still fires rarely because the runs' callers left a signal on nearly every node.

## What this test cannot show

- **Kind and class are the same here.** Three oracles were carved from one database and every class's table sits in exactly one of them. No case has a kind that two sources hold, or a class that spans sources. That is where a score would have to do more than read a table.
- **The hand labels lean the same way.** 39 labels are mine, 16 unsure. I ruled by what the instance is, and that mostly agrees with the class the worker gave. On sure cases only, held out: baseline 31 of 38, chosen variant 38 of 38.
- **Recurring names.** Two runs of the same 68 notes produced the cases, so the same names recur. One name (Corvane Medical) sits on both sides through part A's own split, which was kept. Five added cases stand for a row that a part A case also stands for under another name; each pair is on one side. The replay is not held out at all.
- **Held out has one Vendor.**
- **A wrong class is carried through.** The score cannot correct the worker's class and does not judge the instance: a fridge classed Equipment is related to production.
- **Evidence needs callers to hand reads back.** The evidence came from signals the runs' callers left, under the old relationships. A caller that hands nothing back gives no evidence.
- **One scoring pass.** The decision model was called once per case, text and oracle.
- **The parts of the winning text were not scored apart.** There is no text with the class and without the evidence line. The split by evidence stands in for it: 17 of 17 held out and 36 of 36 overall on cases with no evidence yet.

## The rulings I was unsure of (not relabelled)

Ruled production, could be none: break room fridge, break room coffee maker, the time clock, The new mats, C1, C2, Rack C, Replacement bearing, the new coolant. Ruled people, could be none: Andre (an agency temp). Ruled trade, could be none: Corvane Medical as an Organization. Ruled none, could be trade: Vrothaerk Machining, brightline price hold, exatron price increase. Ruled none, could be production: forklift near miss as an event, first floaters shipped.

## What was added to the metadata

Twelve lines, one per table, saying what one row is (`d-rows.json`). They are used by the kind text only; `model/oracles.json` is unchanged.

## Changed after the freeze

Freeze: fb3d064 (cases, rulings, split, choice rules, code). After it, one script was added, `d-extra.mjs`: four readings from the scores already taken (the split by evidence, the score medians, the class table with no model, the shared rows). It calls no model and changes no label, number or choice. Part A's context scores are not reused: part A showed the scorer every related instance of the whole run, and here it sees only those that existed at the time.

## Rules

None broken that I know of. Nothing ran on the Mac but the ssh client; the key was passed by path. Before the freeze I ran the evaluation and replay code once on made-up random numbers to check it, with no model call, and deleted the output.

## Recompute

`node d-cases.mjs`; `node --env-file=$HOME/gwsynth-models.env d-scores.mjs`; `node d-eval.mjs`; `node --env-file=$HOME/gwsynth-models.env d-replay.mjs` (it reuses saved scores); `node d-extra.mjs`.
