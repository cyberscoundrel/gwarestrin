# The signals probe, fourth round: ingestion alone

Branch `claude/oracle-signals`, directory `graph-rag/eval/signals-r4/` (a copy of `signals-r3/`; earlier rounds and their runs are untouched). Agents: GLM 5.3 Flash. Every score: the Jev decision model. Synthetic database only. Six full runs of the same 68 notes in the same order, in two waves of three on separate copies of the database.

The user's words this round rests on: "the class hierarchy really should be analyzed and modified separately from the process of ingesting notes from calling agents, right now all that matters on immediate ingestion is that the new or existing node gets relationships to the proper classes and instances that exist in the current structure and get flagged to the correct oracles immediately after and then respond with what was created to the caller, the relationships made between the new node and classes and instances is signal for whatever agent comes along later".

**What this test freezes or flattens.**

- The class tree is fixed for the whole run, this time by design: 19 classes (hand) or the six ruled classes (roots). The worker cannot ask for a class and nothing reviews the tree.
- One caller, a fresh agent for each note. Notes go in one at a time, in a fixed order.
- No pruning worker and no class review: they are not ingestion.
- Every node the worker makes is admitted. Each run starts from an empty graph.
- Three oracles carved from one database; the harness does the ingestion and shows the caller the reply.
- The same 68 notes as every earlier round, so no figure here is from unseen notes.

## Takeaway

1. **With the hand tree, a read-only tree costs nothing.** Links 71 and 75 of 82 (round three with admission: 71 and 72). The right oracle is flagged for every new node that has a row, 46 of 46 and 45 of 45. 45 of 46 and 45 of 45 sit under the class accepted for their row. The two evidence settings never differ.
2. **With the six-class tree, ingestion still links, and flagging is where it hurts.** Links 69 and 69 under "one", 68 and 73 under "r3". The right oracle is flagged for 34 of 41 and 34 of 44 ("one") and for 33 of 44 and 34 of 48 ("r3"). The cause is one class: agent holds people and companies, so its class evidence points to two oracles.
3. **The "one" setting is better than "r3" on the coarse tree, and still well short of the hand tree.** Paired on the same nodes: exactly right for 34, 34, 35 and 33 under "one" against 26, 29, 28 and 31 under "r3" (of 41, 44, 44 and 48). Where they differ, "one" alone is right 9, 8, 8 and 7 times and "r3" alone 1, 3, 1 and 5 times. Applied, "one" made 3 and 5 wrong-oracle relationships and "r3" made 14 and 14. "One" costs about twice the scoring calls (2.0 and 1.9 a note against 1.0 and 1.1).
4. **The candidate list does not grow with a coarse tree.** Candidate instances shown a note: median 43 to 48 on the six-class tree against 46 and 52 on the hand tree. In both trees the list is nearly every instance in the graph, because reaching a class brings in everything beneath it and the descent reaches a root in almost every note. What grows is the graph: worker input goes from about 6,000 tokens a note in the first third to 12,000 to 17,000 in the last.
5. **Placement on the six-class tree says nothing.** 77 to 90 of 79 to 94 nodes sit at a root, and every node with a row does. That counts as accepted by the key, 39 of 40 to 44 of 46, but only because a root is all there is.
6. **Flagging takes no time.** 0.1 to 0.3 seconds a note, against 13 to 19 for the worker and 20 to 25 for the caller.
7. **A wrong key handed back by the caller now does more damage than a receipt ever could.** No receipt set a key. But 0 to 2 nodes a run were tied by a read to a key that is no row ("Exatron" to an employee key, "Diep" to a work center key), and that produced up to 4 wrong-row links from one node.

## What "r3" does when the instances point to more than one oracle

If any earlier instance of the node's own class is resolved against an oracle, code relates the node to the oracle with the most of them, and makes no call. More than one oracle: the majority wins. A tie: every oracle that ties is related (5 people and 5 trade relates both). The decision model is not asked.

"One" (the coordinator's addition, not the user's): code decides only when every resolved instance of the class points to the same oracle. Otherwise Jev is asked the kind question with the class and the evidence line, and the top oracle is related at 0.5 or more with a lead of 0.2 or more. Both settings were worked out and logged for every new node in every run; the configured one was applied.

## The table

Round three's four runs are counted by the same code beside round four's six.

| | hand-one-1 | hand-one-2 | roots-one-1 | roots-one-2 | roots-r3-1 | roots-r3-2 | r3 hand-1 | r3 hand-2 | r3 roots-1 | r3 roots-2 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Tree | 19, fixed | 19, fixed | 6, fixed | 6, fixed | 6, fixed | 6, fixed | 19, grew to 22 | 19, grew to 22 | 6, grew to 22 | 6, grew to 20 |
| Evidence rule applied | one | one | one | one | r3 | r3 | r3 | r3 | r3 | r3 |
| **1. Links** | | | | | | | | | | |
| Expected links made, of 82 | 71 | 75 | 69 | 69 | 68 | 73 | 71 | 72 | 71 | 66 |
| of them the five name-only links | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 |
| resting on a relationship a signal made | 0 | 0 | 19 | 19 | 26 | 27 | 0 | 0 | 12 | 13 |
| Links to a wrong row | 6 | 2 | 6 | 3 | 1 | 3 | 2 | 2 | 2 | 3 |
| Two nodes for one row | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 2 | 0 | 0 |
| Nodes made | 87 | 84 | 80 | 87 | 86 | 96 | 93 | 83 | 86 | 77 |
| Unwanted nodes | 16 | 14 | 17 | 17 | 15 | 15 | 19 | 15 | 11 | 14 |
| Unlabelled nodes | 13 | 14 | 13 | 15 | 17 | 22 | 18 | 12 | 20 | 8 |
| **2. Oracle flagging, new nodes with a row** | | | | | | | | | | |
| Nodes | 46 | 45 | 41 | 44 | 44 | 48 | 45 | 47 | 44 | 44 |
| right oracle flagged | 46 | 45 | 34 | 34 | 33 | 34 | 45 | 46 | 41 | 40 |
| a wrong oracle only | 0 | 0 | 3 | 5 | 9 | 11 | 0 | 0 | 0 | 2 |
| none | 0 | 0 | 4 | 5 | 2 | 3 | 0 | 1 | 3 | 2 |
| decided by class evidence: right / wrong / none | 35 / 0 / 0 | 35 / 0 / 0 | 18 / 0 / 0 | 23 / 2 / 0 | 30 / 9 / 0 | 31 / 11 / 0 | 34 / 0 / 0 | 33 / 0 / 0 | 32 / 0 / 0 | 30 / 2 / 0 |
| decided by the score: right / wrong / none | 11 / 0 / 0 | 10 / 0 / 0 | 16 / 3 / 4 | 11 / 3 / 5 | 3 / 0 / 2 | 3 / 0 / 3 | 11 / 0 / 0 | 13 / 0 / 1 | 9 / 0 / 3 | 10 / 0 / 2 |
| Wrong-oracle relationships made | 0 | 0 | 3 | 5 | 14 | 14 | 0 | 0 | 0 | 2 |
| Jev scoring calls a note the applied setting needed | 1.5 | 1.4 | 2.0 | 1.9 | 1.0 | 1.1 | 1.9 | 1.5 | 1.9 | 1.4 |
| **The two settings, paired on every new node** | | | | | | | | | | |
| New nodes | 87 | 84 | 80 | 87 | 86 | 96 | | | | |
| class evidence pointing to more than one oracle | 2 | 0 | 25 | 19 | 23 | 50 | | | | |
| nodes where the settings differ | 0 | 0 | 17 | 15 | 16 | 29 | | | | |
| With a row: exactly right under r3 | 46 | 45 | 26 | 29 | 28 | 31 | | | | |
| With a row: exactly right under one | 46 | 45 | 34 | 34 | 35 | 33 | | | | |
| With a row and differing | 0 | 0 | 13 | 13 | 13 | 16 | | | | |
| only r3 right / only one right / neither | | | 1 / 9 / 3 | 3 / 8 / 2 | 1 / 8 / 4 | 5 / 7 / 4 | | | | |
| **3. Class placement** | | | | | | | | | | |
| Nodes with a row under an accepted class | 45 of 46 | 45 of 45 | 39 of 40 | 40 of 41 | 43 of 44 | 44 of 46 | 45 of 45 | 43 of 47 | 41 of 42 | 42 of 44 |
| Nodes sitting at a root, of all nodes | 14 of 87 | 11 of 84 | 77 of 79 | 79 of 84 | 83 of 86 | 90 of 94 | 13 of 93 | 6 of 83 | 18 of 84 | 22 of 77 |
| Nodes with a row sitting at a root | 0 | 0 | 40 of 40 | 41 of 41 | 44 of 44 | 46 of 46 | 0 | 1 | 6 | 9 |
| Classes a node; nodes with more than one | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 |
| **4. Load on the worker** | | | | | | | | | | |
| Candidate classes a note: median; largest | 13; 18 | 13; 18 | 6; 6 | 6; 6 | 6; 6 | 6; 6 | 12; 18 | 13; 18 | 9; 13 | 8; 13 |
| Candidate instances a note: median; largest | 52; 86 | 46; 84 | 43; 78 | 45; 84 | 46; 85 | 48; 93 | 48; 91 | 42; 81 | 49; 83 | 45; 76 |
| the median in the first / middle / last third | 24 / 50 / 79 | 22 / 44 / 74 | 21 / 41 / 67 | 22 / 43 / 74 | 22 / 45 / 75 | 22 / 47 / 79 | 21 / 46 / 79 | 20 / 40 / 69 | 23 / 45 / 66 | 23 / 42 / 67 |
| Worker input tokens a note: median; largest | 11,115; 25,061 | 11,366; 29,964 | 9,788; 20,307 | 9,803; 17,796 | 10,140; 17,367 | 11,060; 24,357 | 11,412; 24,395 | 10,211; 24,974 | 10,669; 22,829 | 10,820; 33,459 |
| the median in the first / middle / last third | 6,244 / 10,583 / 12,312 | 6,451 / 11,859 / 13,467 | 5,519 / 9,878 / 13,279 | 5,736 / 10,130 / 13,839 | 6,031 / 9,899 / 15,224 | 6,319 / 11,278 / 16,770 | 7,599 / 11,734 / 15,876 | 6,229 / 10,264 / 14,586 | 8,564 / 9,539 / 14,924 | 8,777 / 11,124 / 14,977 |
| Seconds a note, descent | 0.7 | 0.7 | 0.5 | 0.5 | 0.5 | 0.5 | 0.7 | 0.7 | 0.7 | 0.7 |
| Seconds a note, worker | 15.0 | 15.9 | 12.7 | 14.5 | 18.3 | 19.2 | 23.9 | 15.6 | 22.6 | 20.6 |
| Seconds a note, flagging | 0.1 | 0.1 | 0.2 | 0.2 | 0.2 | 0.3 | 0.2 | 0.1 | 0.1 | 0.1 |
| Seconds a note, caller | 20.1 | 19.8 | 23.9 | 25.4 | 24.8 | 24.9 | 18.5 | 20.3 | 26.0 | 20.3 |
| Seconds a note, whole | 36.0 | 36.6 | 37.3 | 40.7 | 43.7 | 45.0 | 43.3 | 36.8 | 49.5 | 41.7 |
| Jev calls a note for the descent | 16.1 | 16.2 | 6.0 | 6.0 | 6.0 | 6.0 | 17.5 | 17.2 | 14.3 | 13.5 |
| **5. Calls the code rejected** | | | | | | | | | | |
| Worker calls refused; malformed; out of turns | 3; 0; 1 | 4; 0; 0 | 5; 0; 0 | 3; 0; 0 | 7; 0; 0 | 4; 0; 1 | 2; 0; 0 | 8; 0; 1 | 13; 0; 0 | 10; 0; 0 |
| Notes where the worker made no call | 2 | 1 | 4 | 3 | 1 | 2 | 4 | 3 | 3 | 2 |
| Caller calls refused: sources; graph | 9; 4 | 11; 1 | 7; 3 | 15; 1 | 8; 2 | 24; 5 | 7; 0 | 14; 1 | 16; 1 | 15; 0 |
| **6. Receipts** | | | | | | | | | | |
| Posted | 17 | 17 | 20 | 20 | 17 | 19 | 16 | 22 | 19 | 19 |
| Keys set by a receipt (wrong or right) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Unattached at the end | 1 | 2 | 3 | 1 | 3 | 3 | 2 | 2 | 2 | 1 |
| **Also** | | | | | | | | | | |
| Relationships between instances stated | 70 | 61 | 59 | 66 | 71 | 79 | 71 | 60 | 57 | 61 |
| Resolved keys that are no row (a wrong key handed back) | 2 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |
| GLM calls a note (worker + caller) | 6.8 | 6.5 | 6.5 | 7.0 | 7.2 | 7.5 | 6.6 | 6.6 | 7.4 | 7.1 |
| GLM tokens in | 2.50M | 2.37M | 2.36M | 2.59M | 2.78M | 2.99M | 2.39M | 2.40M | 2.68M | 2.56M |

In the two "r3" runs both settings were worked out, so the decision model was called for nodes whose evidence pointed to more than one oracle although "r3" itself did not need it: 2.0 and 3.4 scoring calls a note were made in all.

Seconds a note are means. Round four ran three at a time and round three ran four at a time, so the times of the two rounds are not strictly comparable.

## What the numbers come from

**Flagging on the six-class tree.** Nearly every miss is an agent.
- Under "r3": once a few people are resolved, the majority sends companies to people (Aetrium, BSE, Cohu, John Henry Foster, Brightline, Staffmark), and once the companies outnumber them, people go to trade (Diep, Brian, Marisol Vega, Tomas Reyes). A tie relates both, which is how "r3" makes 14 wrong relationships a run.
- Under "one": the decision model is asked, with the class "agent" and a line saying how many agents were found in people and in trade. It is right about people. It flags three vendors as people in both runs (John Henry Foster, HILL, Staffmark), and it flags nothing when the top two scores are within 0.2 of each other (BSE, Toro, Master Fluid, Brightline).
- Under both: the first node of a class has no evidence and only a broad class named. "Exatron" and job "3260356" are flagged to nothing in all four roots runs.
- In roots-one-2 two people were sent to trade by class evidence: one company was the only resolved agent, so the evidence pointed to one oracle and "one" let code decide. A single instance is thin evidence.
- commitment mixes jobs and sales orders the same way, with fewer nodes: "Brightline's PO" and "the repeat order" went to production under "r3".

**The paired comparison where neither setting is right** (2 to 4 a run): mostly a company for which "r3" says people and "one" says nothing.

**Placement.** The accepted-class key was frozen before the runs (`keys/accepted-classes.json`). Hand tree: the one class made for the table. Six-class tree: agent for companies and people; commitment for jobs, job steps and orders; resource for equipment, materials and work centers; event, action or commitment for a maintenance ticket; event or action for a time punch; decision for nothing. The misses: "Brightline" under Vendor (hand-one-1); and, on the six-class tree, a node filed under resource that a read had tied to a maintenance ticket or a purchase order ("beeper", "front left tire", "CNC 2 spindle bearing", "Hyd-Mech blade", "the 4140 bar").

Nodes by class on the six-class tree, in the four runs: agent 29 to 32, commitment 11 to 19, event 6 to 9, resource 28 to 31, decision 2 to 4, action 0 to 2.

**Load.** The candidates are the instances under the classes the descent reached and under their subclasses. The descent reaches 12 of 19 classes in a typical note on the hand tree and nearly all 6 on the six-class tree; either way that covers most roots, and so most of the graph. By the last third of the notes the worker is shown about 70 to 80 of the roughly 80 to 95 instances that exist. The sideways hop adds what is left over and the worker used none of it, as in round three.

**Wrong-row links.** "BSE" on a Toro note, "inspect" for FINAL INSP and "the saw" for the deburr bench recur as before. The extra ones in hand-one-1 and roots-one-1 each come from one node with a wrong key: the caller handed back a read of the people source with the key "EXATRON" for the customer's node (3 links), and a read of the work centers with the key "NGUD" for Diep's node (4 links). The graph cannot check a key, and the addition that lets a signal create a missing relationship makes the wrong one stick.

**Rejected calls.** The worker's refused calls are almost all graph_relate naming a node by its name instead of its id, or a pair already related in the note. The notes where the worker made no call: ux-aa11 in every run; ux-ab11, ux-w14, ux-w11 and ux-av06 in some. Each is a note that names no particular member.

**New names.** Names in no ruling file that name no row by code stay unlabelled, by the rule frozen in round one of this probe. None was ruled after the runs. They are 13 to 22 a run and read as the note's own event or subject ("layoff plan", "payroll", "his 90-day review").

## Where this build departed from the brief

- **Worker step 2** kept its wording and gained one sentence pointing to step 4. Step 4 is rewritten as asked. Nothing else in the prompt changed.
- **Six runs in two waves of three**, one of each kind in a wave, because the stack has four lanes.
- **The scorer first ran while the last run had one note to go**; I ran it again when the run had finished and the figures above are from the second pass. No code changed.
- **Round three's runs are counted by round four's scorer** from their own files. Their pruning figures are not carried over.

## Where the brief departs from the user's words

- **"The new or existing node ... get flagged to the correct oracles."** The brief, like every round before it, flags only a node that is still new. A matched node is never flagged again. So a node that got no flag when it was made stays unflagged: "Exatron" is mentioned in many later notes and is never re-flagged. The caller's read then makes the relationship by the signal addition, which is why 19 to 27 links on the six-class tree rest on a relationship a signal made.
- **"Respond with what was created to the caller."** The reply lists the nodes, their classes and their oracle relationships. It does not list the relationships made between instances, which are also what was created.
- **"Flagged to the correct oracles"** is plural. The score rule relates at most one oracle. Only an "r3" tie relates two, and there it is wrong.
- **The "one" setting** is yours, as the brief says.
- **The caller's work** (reads, writes, hand-backs, not-found notes) is in every run as before. By the user's words it comes after ingestion and is not part of it; the measures of ingestion proper are links by class and instance, flagging and the reply.

## Changed after the freeze

Freeze: 29cc1e6. Nothing changed after it: no code, prompt, key or scorer edit.

Before the freeze: the self-test; the scorer tried on two of round three's runs; one plumbing check on two made-up notes on the six-class tree, on a lane that was then seeded again.

## Not measured

- Flagging a matched node, or re-flagging a node that got no flag.
- A worker shown fewer candidates: the list is nearly the whole graph in both trees, so the cost of a long list was not separated from the cost of a coarse tree.
- More notes than 68: the candidate list and the worker's input were still growing at the end.
- A later agent reading the relationships made here.
- Spread beyond two runs a kind.

## Rules

None broken that I know of. Nothing ran on the Mac but the ssh client; every command went to the host as a script on standard input, every file through `tee`, every commit message as a file. The key was passed by path and never read. The stack was its own compose project (`gwsynth-eval-signals-r4`) and is removed; the container list was saved to `/tmp/r4-containers-before.txt` before and compared after. Nothing was pushed, `main` was not moved and `~/reviews/design-rulings.md` was not written to.

## Recompute

In `graph-rag/eval/signals-r4/`: `./stack.sh up`; `node selftest.mjs`; `./stack.sh reset a` then `./stack.sh run hand-one-1 a flow-run.mjs --name hand-one-1 --arm hand --evidence one` (and `--arm roots --evidence one`, `--arm roots --evidence r3`); `node b-score.mjs` (no model; writes `runs/R4-summary.md`, which holds every list behind these tables).
