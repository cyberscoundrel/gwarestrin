# The signals probe, third round

Branch `claude/oracle-signals`, directory `graph-rag/eval/signals-r3/` (a copy of `signals-r2/`; earlier parts and runs are untouched). Agents: GLM 5.3 Flash. All scoring: the Jev decision model. Synthetic database only. Four full runs of the same 68 notes in the same order, side by side on separate copies of the database: two in the hand arm (hand-1, hand-2: the tree starts as the 19 classes) and two in the roots arm (roots-1, roots-2: it starts as the six ruled classes). R2-1 and R2-2 are round two's runs.

**What this test freezes or flattens.**

- The admitting agent is one GLM call for each request. It sees one note and the tree as it stands; it has no memory of earlier requests and never looks at a batch. Ruling 7 has the orchestrator read batches; this stand-in does not.
- A class, once admitted, stays. Nothing merges, renames or retires a class, and no person corrects one.
- A relationship between instances is a free phrase and an optional dependency. Nothing reads a timeline from it, nothing checks it, and the caller is not shown it.
- The sideways hop is one hop.
- The worker prompt's sentence on when a subclass is the right answer was reworded twice before the freeze, on made-up notes, because the first two wordings produced no request at all. The frozen wording is the third.
- As before: three oracles carved from one database; the harness ingests and the caller is a fresh agent per note; every node the worker makes is admitted; pruning judges every node at the end; the oracle scoring's setting was tuned on these notes.
- The roots arm's class names are the model's own. Its tree is compared with the hand tree by a rule written before the runs (`tree-rules.json`): by name, else by the table that holds the rows a class's instances stand for.

## Takeaway

1. **With the hand tree, the round's changes cost nothing and the tree barely moves.** Links 71 and 72 of 82 (round two 71 and 72). Right oracle for 45 of 45 and 46 of 47 new nodes that have a row. The worker asked for a subclass 4 and 3 times; 3 and 3 were admitted (Job opening, Fund, Schedule or document, Quality problem), each for a kind the hand tree has no class for.
2. **From the six roots, the tree grows lopsided.** The worker asked 17 and 15 times and the admitting agent said yes to 16 and 14. Resource split into 13 and 10 narrow classes (Time clock, Anti-fatigue mat, Backup alarm), 6 and 7 of the grown classes have one instance, agent split into company and person (and one department), and commitment and event hardly split at all. 6 and 5 of the 13 hand classes got a counterpart. Customer, Vendor, Job, Sales Order and Purchase Order never appeared.
3. **The coarse tree hurts what rests on class.** In the roots arm half the nodes that have a row sit at a class above their row's class (18 of 42 and 20 of 44). Class evidence then mixes kinds: the right oracle for 41 of 44 and 40 of 44, two sales orders sent to production because jobs sit under the same class, and 12 and 13 links resting on a relationship a signal had to make. Links: 71 and 66.
4. **Relationships between instances are stated freely; few say what the source cannot.** 57 to 71 a run, in 37 to 44 of the 68 notes. Where both ends have a key (25 to 33), 16 to 21 repeat what the source already holds, 3 to 6 are ones the source cannot hold, 6 or 7 more a third table could hold and does not, and 0 to 2 contradict the source. 47 to 58 distinct phrases: no vocabulary forms.
5. **The sideways hop was never used.** It brought 214 to 273 instances into the candidates over 21 to 24 notes; the worker linked or related none of them. In these notes the descent already reaches the class of everything a note names.
6. **A receipt as a signal only is clean.** No wrong key from a receipt (round two: 4 and 4) and no read refused for one. 2 to 8 receipts a run are for a row of another class than the node named; for those there is almost never a node for the row. The offline rule (a receipt sets the key only when the row's table is the class's) would set 1 to 3 keys a run, none wrong, and add no expected link.
7. **The code pruning rule cannot tell a new vendor from a fridge.** With the not-found exemption it marks 0, 0, 0 and 1 node. Without it, 4, 4, 7 and 4: about half are valid nodes with no row yet. Counting relationships between instances keeps 0, 5, 1 and 6 more nodes out of its reach.
8. **Cost.** 6.6 to 7.4 GLM calls a record (round two 6.1 and 6.4), GLM input tokens 2.4M to 2.7M (2.0M and 2.2M), worker tool calls 232 to 269 (160).

## The main table

A link counts when the section is about a node whose resolved key is the expected row. In this round a key comes only from a read handed back.

| | hand-1 | hand-2 | roots-1 | roots-2 | R2-1 | R2-2 |
|---|--:|--:|--:|--:|--:|--:|
| Expected links made, by resolved key | 71 of 82 | 72 of 82 | 71 of 82 | 66 of 82 | 71 | 72 |
| the first 22 notes | 29 of 31 | 28 of 31 | 26 of 31 | 26 of 31 | 27 | 27 |
| resting on a relationship a signal made (addition) | 0 | 0 | 12 | 13 | 0 | 0 |
| Right oracle relationship, no resolved key | 0 | 2 | 0 | 4 | 1 | 0 |
| Missing altogether | 11 | 8 | 11 | 12 | 10 | 10 |
| Links to a wrong row | 2 | 2 | 2 | 3 | 3 | 3 |
| Nodes made; merged on identity | 93; 0 | 83; 0 | 86; 2 | 77; 0 | 73; 0 | 72; 1 |
| With a resolved key / likely only / no oracle relationship | 44 / 24 / 25 | 43 / 29 / 11 | 41 / 23 / 20 | 39 / 29 / 9 | 44 / 19 / 10 | 46 / 15 / 10 |
| Has a row / valid without one / unwanted / unlabelled | 45 / 11 / 19 / 18 | 45 / 11 / 15 / 12 | 42 / 11 / 11 / 20 | 44 / 11 / 14 / 8 | 45 / 11 / 13 / 4 | 46 / 10 / 10 / 5 |
| Two nodes for one row | 0 | 2 | 0 | 0 | 0 | 0 |
| Resolved keys that are no row; key and name disagree | 0; 0 | 0; 0 | 0; 0 | 0; 1 | 1; 1 | 0; 2 |
| Deepest-class rejections; nodes with more than one class | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0 | 0 |
| Nodes with a row: at their row's class / at a class above it / under another | 45 / 0 / 0 | 43 / 0 / 4 | 23 / 18 / 1 | 22 / 20 / 2 | 43 / 0 / 2 | 43 / 1 / 2 |
| Classes reached by the descent, a note | 12.3 | 12.6 | 8.7 | 8.5 | | |
| GLM calls a record (worker + admitting agent + caller) | 6.6 (2.7 + 0.1 + 3.9) | 6.6 (2.6 + 0 + 3.9) | 7.4 (2.8 + 0.2 + 4.3) | 7.1 (2.9 + 0.2 + 4.0) | 6.4 | 6.1 |
| Jev calls a record (descent + oracle scoring) | 19.4 (17.5 + 1.9) | 18.7 (17.2 + 1.5) | 16.2 (14.3 + 1.9) | 14.9 (13.5 + 1.4) | 17.2 | 17.4 |
| GLM tokens in / out | 2.39M / 0.51M | 2.40M / 0.44M | 2.68M / 0.53M | 2.56M / 0.50M | 2.22M / 0.34M | 2.03M / 0.33M |
| Seconds a record (four runs side by side; round two ran two) | 43.3 | 36.8 | 49.5 | 41.7 | 30.1 | 29.3 |

More nodes are made than in round two (77 to 93 against 72 and 73), and more of them are unlabelled or unwanted. That fits a worker that now has relationships to state and makes nodes for more of what a note mentions; the runs do not prove the cause.

A read handed back can still give a wrong key. hand-2: "Thanksgiving closure" tied to the SHIPPING work center. roots-2: "BSE" tied to a sales order. Wrong-row links: "BSE" on a Toro note and "the saw" for the deburr bench in every run, as before; roots-2 adds "inspect" for FINAL INSP.

## Oracle scoring

| | hand-1 | hand-2 | roots-1 | roots-2 | R2-1 | R2-2 |
|---|--:|--:|--:|--:|--:|--:|
| New nodes; scorings skipped for matched nodes | 93; 48 | 83; 49 | 86; 48 | 77; 52 | 73; 50 | 72; 56 |
| Decided by class evidence, no call / by Jev | 49 / 44 | 49 / 34 | 43 / 43 | 45 / 32 | 48 / 25 | 44 / 28 |
| Relationships made by class evidence / Jev / a signal (addition) | 49 / 19 / 0 | 49 / 22 / 1 | 43 / 20 / 3 | 45 / 21 / 4 | 48 / 15 / 4 | 44 / 17 / 3 |
| New nodes with a row: right oracle related | 45 of 45 | 46 of 47 | 41 of 44 | 40 of 44 | 45 of 45 | 46 of 47 |
| Wrong-oracle relationships on those nodes | 0 | 0 | 0 | 2 | 0 | 0 |
| Valid nodes without a row: related | 10 of 11 | 10 of 11 | 9 of 11 | 10 of 11 | 10 of 11 | 9 of 10 |
| Unwanted nodes: related | 12 of 19 | 9 of 13 | 5 of 11 | 9 of 14 | 8 of 13 | 5 of 10 |
| Jev scoring calls a note | 1.9 | 1.5 | 1.9 | 1.4 | 1.1 | 1.2 |

Roots arm misses. "Exatron" (company) and job "3260356" (commitment), the first of their class, scored under 0.5 with only a broad class named in the question. In roots-1 the third is an event node that a read tied to an employee row. In roots-2, "PO 4471" and "Brightline's PO" (commitment) were related to production by class evidence, because the jobs already resolved sit under the same class; they are sales orders.

## Relationships between instances

| | hand-1 | hand-2 | roots-1 | roots-2 |
|---|--:|--:|--:|--:|
| Stated; refused by the graph | 71; 1 | 60; 8 | 57; 3 | 61; 3 |
| Notes that state one, of 68 | 44 | 38 | 37 | 41 |
| Distinct phrases | 58 | 51 | 47 | 53 |
| Dependencies | 17 | 12 | 17 | 7 |
| Both ends have a resolved key | 31 | 29 | 25 | 33 |
| agrees with the source (of those, through a third table) | 17 (3) | 16 (3) | 16 (3) | 21 (5) |
| contradicts the source | 1 | 2 | 0 | 1 |
| the source's column is empty | 0 | 1 | 0 | 1 |
| a third table could hold it and has no such row | 7 | 7 | 6 | 7 |
| the source cannot hold it | 6 | 3 | 3 | 3 |
| Not judged: an end has no resolved key | 40 | 31 | 32 | 28 |
| With an unwanted node at an end | 16 | 11 | 6 | 8 |
| Sideways hop: instances brought in; notes with one | 273; 24 | 232; 23 | 214; 21 | 253; 24 |
| of them used by the worker | 0 | 0 | 0 | 0 |

The commonest phrase is "is a job for" (5 or 6 a run); almost every other phrase occurs once. A dependency is most often a job or a part waiting on a work center, or a job "depending on" its customer.

"Sideways" before: an instance that shared a section with an instance under a class the descent reached. Now: an instance that a stated relationship joins to one. Either way it adds only instances whose class the descent did not reach, and the worker had no use for them.

**Contradict the source (in full).**
- hand-1, hand-2, ux-w11: "PO 4471" [is to be moved ahead of / is rushed ahead of] "BSE". The order's customer is TORO. The note does set the order against BSE; the relationship is real and is not the customer column.
- hand-2, ux-ab05: "3260357" [needs] "4140 bar". The job's part number is EPP-D98-2-B. The bar is its stock, not its part.
- roots-2, ux-w11: "PO 4471" [wants to move ahead of] "3260372". That job belongs to another sales order.

All four are true statements that the scorer's column test reads as a clash. None is an error by the worker.

**The source cannot hold (in full).**
- A part waiting on a work center, ux-m01: "EPP-D98-1-A" and "EPP-D98-2-B" [wait for] "inspect" (hand-1, both; hand-2, one; roots-1, both; roots-2, both, as "inspect is down, holding up").
- A person and a customer: "Karl" [thinks the shop loses money on every bearing job for] "Aetrium" (hand-1, hand-2, roots-1); "Lucas" [is working overtime to clear the backlog of] "Exatron" (hand-1, hand-2, roots-2).
- hand-1 only: "HILL" [invoiced] "gage pins"; "Diep" [heard grinding on] "CNC 2 warm-up problem".

**A third table could hold it and has no such row** (6 or 7 a run): who covers for whom, who is on which station this week, which vendor quoted cheaper than which. For example "Brian" [covers shipping sign-off for] "Marisol Vega"; "Tomas Reyes" [finished his first week on] "CNC 3"; "Master Fluid" [quoted cheaper than] "Hangsterfer's". The scorer finds a table that points at both ends (a time punch, a purchase order), but that table means something else. In plain reading these too are relationships the source does not hold.

## Subclass admission

| | hand-1 | hand-2 | roots-1 | roots-2 |
|---|--:|--:|--:|--:|
| Requests | 4 | 3 | 17 | 15 |
| Admitted | 3 | 3 | 16 | 14 |
| Told to use an existing class | 0 | 0 | 0 | 0 |
| Refused by the admitting agent | 1 | 0 | 0 | 1 |
| Refused by code (the name was already a class) | 0 | 0 | 1 | 0 |
| Instances moved down on admission | 0 | 0 | 0 | 2 |
| Classes at the start; at the end | 19; 22 | 19; 22 | 6; 22 | 6; 20 |
| Deepest level | 3 | 3 | 2 | 2 |
| Grown classes with one instance or none | 2 of 3 | 1 of 3 | 6 of 16 | 7 of 14 |
| Classes with more than one parent | 0 | 0 | 0 | 0 |
| Requests that name a part of something as a subclass of it (read by hand) | 0 | 0 | 0 | 0 |
| Admitting agent: calls; asked again; no usable answer | 4; 0; 0 | 3; 0; 0 | 16; 0; 0 | 15; 0; 0 |

The two refusals: "Acquisition target" under Organization ("a passing state or role, not a kind of company") and, in roots-2, "schedule" under resource. The one move: when "company" was admitted in roots-2, the agent moved "Vrothaerk Machining" and "Kvouskirk Metals" down from agent.

Read by hand, marked as such: no request asked for a part as a subclass of the whole. The nearest are "Backup alarm" and "Saw blade", parts of a forklift and a saw, asked for directly under resource and admitted.

**The roots arm against the hand tree** (by the rule frozen before the runs):

| | roots-1 | roots-2 |
|---|--:|--:|
| Hand classes with a grown counterpart, of 13 | 6 | 5 |
| Grown classes with no counterpart | 8 | 6 |
| Hand classes with two or more grown counterparts | 2 | 2 |
| Nodes with a row whose deepest class is the counterpart of their row's class | 23 of 42 | 22 of 44 |
| at a class above it | 18 | 20 |
| Right oracle related for new nodes with a row | 41 of 44 | 40 of 44 |

- Counterparts found: Organization (company), Employee (person, by rows), Work Center (machine), Material (part; raw material or bar stock), Equipment (gage pin or gauge set, vehicle, saw blade). In roots-1 the rule also matched "Saw blade" to Maintenance Issue, because the one keyed instance of that class had been tied to a maintenance ticket by a read; that match is the rule's, and it is wrong.
- Never grown: Customer, Vendor, Job, Job Operation, Sales Order, Purchase Order, Time Punch (and Maintenance Issue in roots-2).
- No counterpart: Work shift, Appliance, Assembly fixture, Backup alarm, Storage rack, Time clock, Schedule, Anti-fatigue mat (roots-1); bearing job, appliance, rack, coolant, department, mat (roots-2).

## The class trees

Each class with the number of instances that have it as their deepest class. A class not in the starting tree shows the note that admitted it.

hand-1
```
agent 0
    Organization 1
        Customer 8
        Vendor 8
    Employee 13
commitment 3
    Job 5
        Job Operation 0
    Sales Order 2
    Purchase Order 0
    Job Opening 2            (ux-ab06)
event 10
    decision 6
    action 1
    Maintenance Issue 4
    Time Punch 0
resource 0
    Equipment 13
    Material 7
    Work Center 8
    Fund 1                   (marker-2)
    Schedule 1               (ux-as08)
```

hand-2
```
agent 0
    Organization 2
        Customer 6
        Vendor 9
    Employee 13
commitment 2
    Job 5
        Job Operation 0
    Sales Order 1
    Purchase Order 3
    Job opening 2            (ux-ab06)
event 4
    decision 2
    action 0
    Maintenance Issue 3
    Time Punch 0
    Quality problem 1        (ux-af04)
resource 0
    Equipment 11
    Material 8
    Work Center 9
    document 2               (ux-as08)
```

roots-1
```
agent 0
    company 17               (marker-1)
    Person 13                (marker-4)
commitment 13
event 5
    decision 2
    action 4
    Work shift 2             (marker-4)
resource 0
    Machine 8                (marker-4)
    Saw blade 2              (marker-5)
    Part 2                   (ux-note 13)
    Appliance 2              (ux-t01)
    Assembly fixture 1       (ux-t03)
    Gage pin 2               (ux-y02)
    Vehicle 1                (ux-aa05)
    Backup alarm 1           (ux-aa05)
    Raw material 3           (ux-ab05)
    Storage rack 3           (ux-ac13)
    Time clock 1             (ux-as08)
    Schedule 1               (ux-as08)
    Anti-fatigue mat 1       (ux-au13)
```

roots-2
```
agent 0
    person 13                (marker-4)
    company 17               (marker-5)
    department 1             (ux-ai06)
commitment 11
    bearing job 1            (ux-m03)
event 9
    decision 1
    action 0
resource 2
    machine 8                (marker-4)
    saw blade 1              (marker-5)
    part 3                   (ux-note 13)
    appliance 2              (ux-t01)
    gauge set 2              (ux-z04)
    vehicle 1                (ux-aa05)
    rack 2                   (ux-ac13)
    bar stock 1              (ux-ac13)
    coolant 1                (ux-ae15)
    mat 1                    (ux-au13)
```

Every request, with the admitting agent's reason, is in `runs/R3-summary.md`.

## Receipts

| | hand-1 | hand-2 | roots-1 | roots-2 | R2-1 | R2-2 |
|---|--:|--:|--:|--:|--:|--:|
| Receipts posted | 16 | 22 | 19 | 19 | 17 | 18 |
| filed on the node the write named | 10 | 16 | 14 | 14 | 15 | 17 |
| filed by key at once / later | 3 / 1 | 4 / 0 | 2 / 1 | 3 / 1 | 1 / 0 | 0 / 0 |
| unattached at the end | 2 | 2 | 2 | 1 | 1 | 1 |
| Write calls naming a node: create | 11 of 14 | 16 of 18 | 11 of 13 | 11 of 13 | 13 of 16 | 13 of 17 |
| Write calls naming a node: update | 5 of 9 | 8 of 13 | 10 of 14 | 10 of 16 | 9 of 11 | 10 of 10 |
| Keys set by a receipt | 0 | 0 | 0 | 0 | 9 | 10 |
| of them a row of another class than the node | | | | | 4 | 4 |
| Reads refused because the node already had another key | 0 | 0 | 0 | 0 | 2 | 1 |
| On a named node, a row of the node's own class | 8 | 10 | 6 | 9 | | |
| On a named node, a row of another class | 2 | 6 | 8 | 5 | | |
| no node stands for that row | 2 | 5 | 6 | 5 | | |
| a node stands for it and is related to the named node | 0 | 0 | 0 | 0 | | |
| a node stands for it and is not related | 0 | 1 | 2 | 0 | | |

A row of another class is nearly always a new ticket or order opened for a machine or a part: a maintenance ticket filed on "gage pins", "CNC 1", "the Toyota forklift"; a purchase order filed on "4140 bar" or "the saw". No node stands for the new row, so there is no node to relate. The three with a node: two job updates filed on the part "EPP-D98-2-B" (roots-1), whose job nodes exist and are not related to the part in the graph; and, in hand-2, "Thanksgiving closure", an event node that a read had already tied to the SHIPPING work center row it was filed for.

**Offline, no effect on any run:** if a receipt set the key only when the row's table is the one earlier instances of the node's class were resolved in.

| | hand-1 | hand-2 | roots-1 | roots-2 |
|---|--:|--:|--:|--:|
| Receipts on a named node | 10 | 16 | 14 | 14 |
| would set the key | 3 | 2 | 1 | 2 |
| the run later gave the same key by a read | 2 | 1 | 1 | 2 |
| the run later gave another key | 0 | 0 | 0 | 0 |
| the run never gave a key | 1 | 1 | 0 | 0 |
| Expected links it would add | 0 | 0 | 0 | 0 |
| No key: the table is not the class's | 1 | 5 | 1 | 2 |
| No key: no earlier instance of the class was resolved | 2 | 4 | 5 | 4 |

The two new keys are "forklift tire leak" and "coffee maker broken", each given the ticket opened for it. The rule sets no wrong key and stops every case that went wrong in round two; it also does almost nothing.

## Views and signals

| | hand-1 | hand-2 | roots-1 | roots-2 | R2-1 | R2-2 |
|---|--:|--:|--:|--:|--:|--:|
| Stored views | 56 | 46 | 52 | 44 | 55 | 57 |
| return exactly their row, run again by code | 43 | 41 | 42 | 38 | 47 | 46 |
| whole-table reads | 11 | 4 | 10 | 7 | 7 | 11 |
| not runnable | 0 | 0 | 0 | 0 | 0 | 0 |
| a filter and still not exactly their row | 2 | 1 | 0 | 0 | 1 | 0 |
| A later caller ran a stored view again | 8 | 16 | 14 | 7 | 19 | 11 |
| Reads that worked | 138 | 145 | 168 | 150 | 160 | 142 |
| Read signals handed back | 61 | 59 | 65 | 51 | 69 | 66 |
| Not-found notes (addition) | 29 | 28 | 30 | 28 | 29 | 28 |
| New nodes the scoring related | 68 | 71 | 63 | 66 | 63 | 61 |
| got a read signal / a receipt only / a not-found note / nothing | 44 / 2 / 22 / 0 | 42 / 6 / 18 / 5 | 40 / 1 / 21 / 1 | 37 / 1 / 21 / 7 | 42 / 2 / 18 / 1 | 42 / 4 / 15 / 0 |

## Source rows (the caller's own work)

| | hand-1 | hand-2 | roots-1 | roots-2 | R2-1 | R2-2 |
|---|--:|--:|--:|--:|--:|--:|
| Rows changed | 16 | 22 | 18 | 18 | 16 | 18 |
| matching a labelled piece (with extra columns) | 7 (1) | 7 (1) | 7 (1) | 7 (1) | 7 (1) | 6 (1) |
| on a row the key says must not change | 1 | 3 | 2 | 3 | 3 | 3 |
| the wrong row of a labelled table | 0 | 0 | 0 | 0 | 0 | 1 |
| with no label for it | 8 | 12 | 9 | 8 | 6 | 8 |
| Labelled pieces not written | 5 | 5 | 5 | 5 | 5 | 6 |

## Pruning

The worker, and the code rule three ways: as specified (a not-found note sets the node aside), without that exemption, and as round two had it (relationships between instances not counted).

| | hand-1 | hand-2 | roots-1 | roots-2 | R2-1 | R2-2 |
|---|--:|--:|--:|--:|--:|--:|
| Worker prunes: has a row | 0 of 45 | 0 of 45 | 1 of 42 | 1 of 44 | 0 of 45 | 0 of 46 |
| Worker prunes: valid without a row | 0 of 11 | 2 of 11 | 1 of 11 | 2 of 11 | 3 of 11 | 1 of 10 |
| Worker prunes: unwanted | 10 of 19 | 5 of 15 | 7 of 11 | 7 of 14 | 11 of 13 | 7 of 10 |
| Worker prunes: unlabelled | 9 of 18 | 4 of 12 | 6 of 20 | 2 of 8 | 4 of 4 | 5 of 5 |
| Rule, as specified: prune / keep / set aside | 0 / 69 / 24 | 0 / 60 / 23 | 0 / 56 / 28 | 1 / 50 / 26 | 1 / 50 / 22 | 0 / 51 / 20 |
| Rule without the exemption: prune | 4 | 4 | 7 | 4 | | |
| of them has a row / valid without one / unwanted / unlabelled | 0 / 2 / 2 / 0 | 0 / 2 / 2 / 0 | 0 / 3 / 3 / 1 | 0 / 1 / 2 / 1 | | |
| Kept only because another node is related to them | 0 | 5 | 1 | 6 | | |

- As specified, the rule marks one node in four runs: "the holiday schedule" in roots-2, filed under event and related to production by class evidence.
- Without the exemption it marks, among others, "Kvouskirk Metals" and "Glioxiomb Instruments" (a new vendor and a new customer) beside "break room fridge", "time clock", "new coolant" and "the new mats". It marks no node that has a row. The full lists are in `runs/R3-summary.md`.
- Counting relationships between instances keeps unwanted nodes that a relationship hangs on ("Replacement bearing", "saw blades"). In roots-2 it also keeps four nodes that have rows and that the caller never read (three vendors and "bearing job").
- The worker kept more unwanted nodes than in round two. It is now shown the node's relationships to other nodes, and its reasons cite them.
- The two nodes with a row the worker pruned are "Hyd-Mech blade" (roots-1) and "bearing job" (roots-2), a class of one made into a node of the same name.

## Tool use by role

| | hand-1 | hand-2 | roots-1 | roots-2 | R2-1 | R2-2 |
|---|--:|--:|--:|--:|--:|--:|
| Worker: calls | 249 | 232 | 256 | 269 | 160 | 160 |
| new instance / link / update / relate / request subclass | 91 / 62 / 20 / 72 / 4 | 80 / 66 / 15 / 68 / 3 | 79 / 76 / 23 / 61 / 17 | 70 / 89 / 31 / 64 / 15 | 73 / 57 / 29 | 72 / 66 / 21 |
| Worker: refused; malformed; out of turns | 2; 0; 0 | 8; 0; 1 | 13; 0; 0 | 10; 0; 0 | 0; 0; 0 | 0; 0; 0 |
| Admitting agent: calls; no usable answer | 4; 0 | 3; 0 | 16; 0 | 15; 0 | | |
| Caller on the sources: calls | 237 | 266 | 300 | 280 | 276 | 262 |
| refused; of those for another oracle's table | 7 (3.0%); 0 | 14 (5.3%); 1 | 16 (5.3%); 0 | 15 (5.4%); 0 | 15; 2 | 11; 1 |
| Caller on the graph: read worked / not found | 61 / 29 | 59 / 29 | 66 / 30 | 51 / 28 | 71 / 31 | 69 / 29 |
| refused; malformed; out of turns | 0; 0; 0 | 1; 0; 0 | 1; 0; 2 | 0; 0; 1 | 4; 0; 1 | 4; 0; 0 |
| Pruning worker: calls; asked again | 93; 0 | 83; 0 | 84; 0 | 77; 0 | 73; 0 | 71; 0 |

## What each item marked as the coordinator's did

- **The phrase on a relationship.** 47 to 58 distinct phrases for 57 to 71 relationships. Each reads well on its own; nothing can be counted or joined on them.
- **The dependency flag.** 7 to 17 a run. Used for a job or a part waiting on a work center, and also for a job "depending on" its customer.
- **One hop sideways.** Used 0 times.
- **Moving instances down on admission.** 2 instances, once, both rightly.
- **A signal creates a missing relationship** (from earlier rounds). 0, 1, 3 and 4 relationships; in the roots arm 12 and 13 links rest on them.
- **Not-found notes** (from earlier rounds). 28 to 30 a run; they take 23 to 28 nodes out of the code rule's hands.

## Changed after the freeze

Freeze: 0599b32. Nothing changed after it: no code, prompt, model, rule or scorer edit.

Before the freeze, on two made-up notes in the roots arm, three plumbing checks. They led to: the worker prompt's subclass sentence reworded twice (no request, no request, then one); the scorer's test of a relationship against the source extended to a third table that joins the two; and a node at a class above its row's class no longer counted as "another class" for receipts.

## Not measured

- Whether a class with no counterpart is a good class. The rule counts and lists them; it does not judge them.
- An admitting agent that sees a batch, or its own earlier decisions.
- The same runs with the sideways hop off, with the move off, or with a fixed list of relationship phrases.
- A request for a part as a subclass of its whole: none was made, so the admitting agent's handling of one was not seen.
- Whether relationships between instances help a later reader. Nothing reads them.
- Aging, and a timeline from times and dependencies.
- Timing: four runs shared the model route, so seconds a record are not comparable with round two.
- Two runs an arm; no figure has a spread.

## Where my reading differs from the brief

- **Ruling 5 and ruling 7 against "decides each request at once".** The rulings give class decisions to an orchestrator that reads batches, and say a class is never negotiated in a record. Here the decision is made inside one record, by an agent that sees that record only. It said yes to 30 of 32 requests in the roots arm.
- **Ruling 10 against the worker prompt.** Workers keep requests to a minimum. To get any request at all from GLM I had to tell the worker not to file a member under a broad heading. With that sentence it asked 15 and 17 times, nearly all under resource.
- **Ruling 3 against what the flow makes nodes for.** Transactional rows stay in the source, and a row earns a node when the graph must say what the source cannot. The flow still makes a node for every job, order and ticket a note names, and 16 to 21 of the judged relationships only repeat a column the source holds.
- **A receipt and the oracle relationship.** The brief says a receipt never sets the key or identity. I also made it create no relationship to an oracle: the earlier addition (a signal creates a missing relationship) now applies to reads only. Otherwise a ticket opened for a machine would relate the machine to whatever source the ticket is in.
- **A request for a node not yet made.** The brief has the worker name "the node it is for". I let it give the member's name when the node does not exist, and the node is then made under the class decided.
- **A request whose name is already a class.** Code refuses it and adds that class to the note's candidates, so the worker can use it. This happened once.

## Rules

One slip to report. After the runs, a commit message with two apostrophes in it broke the quoting of one ssh command. The host ran the first part (it made the runs commit with a cut-off message, which I then corrected by amending that one unpushed commit). The remainder reached the Mac's own shell as a single command name, which the shell refused as too long; it printed nothing and, as far as I can tell, ran nothing. Otherwise nothing ran on the Mac but the ssh client; the key was passed by path and never read; the stack was its own compose project (`gwsynth-eval-signals-r3`) and is removed; the pre-existing containers were listed before and after. I read `~/reviews/design-rulings.md` on the host, as asked, and changed nothing there.

## Recompute

In `graph-rag/eval/signals-r3/`: `./stack.sh up`; `node selftest.mjs`; `./stack.sh reset a` then `./stack.sh run hand-1 a flow-run.mjs --name hand-1 --arm hand` (hand-2 on b; roots-1 and roots-2 with `--arm roots` on c and d); `./stack.sh run prune-hand-1 - c-prune.mjs --name hand-1` for each; `node b-score.mjs` and `node e-receipt-key.mjs` (no model; they write `runs/R3-summary.md` and `runs/R3-receipt-keys.md`).
