# Part E: a class review over a batch, fed by signals

Branch `claude/oracle-signals`, directory `graph-rag/eval/signals-r3/`, files `e-review.mjs`, `e-run.mjs`, `e-score.mjs`, `e-rules.json`, `e-selftest.mjs` and `runs/E/`. Offline: no database, no container, no worker, no rerun. The reviewer is GLM 5.3 Flash, called at OpenRouter directly with the same model and provider exclusion as the stack's route. No Jev call was needed.

**What this test freezes or flattens.**

- It is an end-of-run review of a graph the workers had already filled. The workers never file into the revised tree, the descent never runs over it, and no link is made or lost by it.
- Two graphs, both grown from the same 68 notes (roots-1, roots-2). The harm check uses the two hand-tree graphs from the same notes.
- The review is one call for the whole tree (at most 22 classes and 93 instances). A merge or a move can then cross roots, and repeats stay cheap.
- An instance ends in exactly one class. The six ruled classes cannot be merged away and no new root can appear; that guard is mine and refused nothing.
- The reviewer is shown, per instance, the table a read found it in, a not-found note, or nothing. Write receipts are not shown.
- The oracle scoring is replayed, not asked again: a node whose class evidence disappears and that has no stored score is left as the run related it.
- The idea under test is the coordinator's, not the user's: signals show where the tree is wrong (a class found in two tables holds two kinds; one-instance classes and sibling classes found in one table are one kind cut too fine).

## Takeaway

1. **The signals are what helps a GLM reviewer.** Shown the tables, it split company into Customer and Vendor and pulled the jobs out of commitment. roots-1: hand classes with a counterpart went from 6 to 9 and 8 of 13, and nodes at their row's class from 23 to 41 and 39 of 42. Shown the same tree without signals, it got 7 and 6 of 13 and 23 and 22 of 42 on roots-1 (those two only after the output limit was doubled; see 4), and 5 and 6 of 13 and 22 and 27 of 44 on roots-2. Without the tables it cannot tell a customer from a vendor or a job from an order.
2. **It does not beat the no-model rule.** The fixed rule gets 8 and 9 of 13 and 35 of 42 and 36 of 44, leaves no one-instance class, never differs between runs and costs nothing. GLM with signals is ahead on roots-1 (41 against 35) and behind on roots-2 (31 against 36). The rule's class names are table names, which is where its counterparts come from.
3. **Repeats disagree.** On roots-1 one repeat folded seven slivers into resource and left 1 class with no counterpart; the other left all 8. On roots-2 neither repeat split company, though the tables show customers and vendors apart; the second (run again after the freeze) added a work station, an incident and a purchase order class.
4. **Under the frozen output limit, 3 of 12 reviews produced nothing.** 10 of 19 calls were cut off at 16,384 output tokens before any answer was written. Run again with twice the allowance, after the freeze and reported apart, all three answered in one call.
5. **The replayed oracle scoring hardly moves**, and cannot show more. roots-1: 42 of 44 before and after. roots-2: 40 to 41 of 44, wrong-oracle relationships 2 to 1. The nodes still missed are the first of their class with a stored score under 0.5, and one sales order that has no stored score to fall back on.
6. **On a sound tree it does little, and not only good.** hand-1: 2 operations (a Safety Incident class; Fund and Schedule folded into resource). hand-2: 3 moves, two right and found by the signals (Brightline to Customer, its PO to Sales Order), one wrong (a saw blade to Material). No hand class lost its instances or its counterpart.
7. **Half the signals were enough on one graph.** After 34 notes: roots-1 went from 6 to 9 of 13 and from 19 to 30 of 31 nodes at their row's class. roots-2 went from 5 to 6, and the review dissolved the three equipment classes into resource.
8. **All four reviews of the final roots-1 graph made the same wrong move**: "Trirniox", the name a bonus plan is filed under, went to company. No review made a part a subclass of its whole.

## The table

"Counterpart" is by round three's `tree-rules.json`, unchanged. Where an arm ran twice, repeat 1 is the after-tree by the rule written beforehand; both are shown. The oracle scoring row is the replay; the runs' own figures were 41 of 44 with 0 wrong (roots-1) and 40 of 44 with 2 wrong (roots-2).

**roots-1**

| | before | signals 1 | signals 2 | plain 1 | plain 2 | rule |
|---|--:|--:|--:|--:|--:|--:|
| Usable answer | | yes | yes | no | no | |
| Classes | 22 | 20 | 22 | 22 | 22 | 17 |
| Classes with one instance or none, of those not fixed | 6 of 16 | 3 of 14 | 5 of 16 | 6 of 16 | 6 of 16 | 0 of 11 |
| Deepest level | 2 | 3 | 3 | 2 | 2 | 3 |
| Hand classes with a counterpart, of 13 | 6 | 9 | 8 | 6 | 6 | 8 |
| Hand classes with two or more | 2 | 2 | 0 | 2 | 2 | 0 |
| Classes with no counterpart | 8 | 1 | 8 | 8 | 8 | 3 |
| Nodes with a row at the counterpart of their row's class, of 42 | 23 | 41 | 39 | 23 | 23 | 35 |
| at a class above it / at a wrong class | 18 / 1 | 0 / 1 | 2 / 1 | 18 / 1 | 18 / 1 | 6 / 1 |
| Oracle scoring replayed: right oracle, of 44; wrong | 42; 0 | 42; 0 | 42; 0 | 42; 0 | 42; 0 | 42; 0 |
| Operations proposed; applied; refused by code | | 6; 6; 0 | 5; 5; 0 | 0 | 0 | 8; 8; 0 |
| split / merge into one / merge into parent / merge under a new parent / move | | 2 / 0 / 1 / 2 / 1 | 2 / 1 / 1 / 0 / 1 | | | 1 / 2 / 5 / 0 / 0 |
| Instances whose class changed | | 29 | 25 | 0 | 0 | 20 |

**roots-2**

| | before | signals 1 | signals 2 | plain 1 | plain 2 | rule |
|---|--:|--:|--:|--:|--:|--:|
| Usable answer | | yes | no | yes | yes | |
| Classes | 20 | 22 | 20 | 19 | 20 | 17 |
| Classes with one instance or none, of those not fixed | 7 of 14 | 6 of 16 | 7 of 14 | 6 of 13 | 6 of 14 | 0 of 11 |
| Deepest level | 2 | 3 | 2 | 2 | 2 | 3 |
| Hand classes with a counterpart, of 13 | 5 | 8 | 5 | 5 | 6 | 9 |
| Hand classes with two or more | 2 | 1 | 2 | 2 | 2 | 0 |
| Classes with no counterpart | 6 | 5 | 6 | 5 | 5 | 2 |
| Nodes with a row at the counterpart of their row's class, of 44 | 22 | 31 | 22 | 22 | 27 | 36 |
| at a class above it / at a wrong class | 20 / 2 | 11 / 2 | 20 / 2 | 20 / 2 | 13 / 4 | 6 / 2 |
| Oracle scoring replayed: right oracle, of 44; wrong | 40; 2 | 41; 1 | 40; 2 | 40; 2 | 40; 2 | 41; 1 |
| Operations proposed; applied; refused by code | | 5; 5; 0 | 0 | 3; 3; 0 | 3; 2; 1 | 8; 8; 0 |
| split / merge into one / merge into parent / merge under a new parent / move | | 2 / 2 / 0 / 1 / 0 | | 0 / 0 / 1 / 0 / 2 | 1 / 1 / 0 / 0 / 0 | 2 / 2 / 4 / 0 / 0 |
| Instances whose class changed | | 11 | 0 | 3 | 8 | 21 |

The one refusal: plain 2 on roots-2 tried to split resource and named an instance that sits under machine.

**The three reviews with no usable answer, run again with twice the output allowance (after the freeze; not part of the table above)**

| | roots-1 plain 1 | roots-1 plain 2 | roots-2 signals 2 |
|---|--:|--:|--:|
| Classes; with one instance or none | 24; 6 of 18 | 16; 0 of 10 | 25; 8 of 19 |
| Hand classes with a counterpart, of 13 | 7 | 6 | 8 |
| Hand classes with two or more | 2 | 1 | 3 |
| Classes with no counterpart | 9 | 3 | 5 |
| Nodes with a row at the counterpart of their row's class | 23 of 42 | 22 of 42 | 29 of 44 |
| at a class above it / at a wrong class | 12 / 7 | 19 / 1 | 11 / 4 |
| Oracle scoring replayed: right oracle; wrong | 42 of 44; 0 | 42 of 44; 0 | 41 of 44; 1 |
| Operations applied; refused | 3; 0 | 3; 0 | 7; 0 |
| Instances whose class changed | 9 | 8 | 16 |

**The harm check and the half-way graphs (signals arm, once each)**

| | hand-1 before | after | hand-2 before | after | roots-1 at 34 notes | after | roots-2 at 34 notes | after |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| Classes | 22 | 21 | 22 | 22 | 18 | 18 | 15 | 13 |
| Classes with one instance or none, of those not fixed | 6 of 16 | 4 of 15 | 4 of 16 | 3 of 16 | 5 of 12 | 3 of 12 | 4 of 9 | 1 of 7 |
| Hand classes with a counterpart, of 13 | 13 | 13 | 13 | 13 | 6 | 9 | 5 | 6 |
| Classes with no counterpart | 3 | 2 | 3 | 3 | 4 | 3 | 2 | 1 |
| Nodes with a row at the counterpart of their row's class | 45 of 45 | 45 of 45 | 43 of 47 | 44 of 47 | 19 of 31 | 30 of 31 | 18 of 31 | 21 of 31 |
| Oracle scoring replayed: right oracle; wrong | 45 of 45; 0 | 45 of 45; 0 | 46 of 47; 0 | 46 of 47; 0 | 29 of 31; 0 | 29 of 31; 0 | 28 of 31; 1 | 28 of 31; 1 |
| Operations applied; refused | | 2; 0 | | 3; 0 | | 5; 0 | | 4; 0 |
| Instances whose class changed | | 4 | | 3 | | 18 | | 13 |
| Hand classes that lost their instances; their counterpart | | 0; 0 | | 0; 0 | | 0; 0 | | 0; 1 |

The half-way graph could be rebuilt: classes and instances by the note that made them, each instance under the class it had then, and only signals dated before note 35. Names added to an instance by a later note cannot be dated and stay.

**Calls.** Frozen plan: 12 model reviews, 19 calls, 7 asked again, 3 with no usable answer; 50,136 tokens in and 269,302 out; $0.084. The three run again: 3 calls, 7,628 in and 49,554 out; $0.013. The no-model rule: 0.

## The trees

Each class with the number of instances that have it as their deepest class. `+` marks a class the review made.

roots-1, before
```
agent 0
    company 17
    Person 13
commitment 13
event 5
    decision 2
    action 4
    Work shift 2
resource 0
    Machine 8
    Saw blade 2
    Part 2
    Appliance 2
    Assembly fixture 1
    Gage pin 2
    Vehicle 1
    Backup alarm 1
    Raw material 3
    Storage rack 3
    Time clock 1
    Schedule 1
    Anti-fatigue mat 1
```

roots-1, signals, repeat 1 (the after-tree)
```
agent 0
    company 6
        + Customer 7
        + Vendor 5
    Person 13
commitment 6
    + Production job 6
event 5
    decision 2
    action 4
    Work shift 2
resource 10
    Machine 8
    Saw blade 2
    + Material 0
        Part 2
        Raw material 3
    + Equipment 0
        Gage pin 2
        Vehicle 1
```

roots-1, signals, repeat 2
```
agent 0
    company 6
        + Customer 7
        + Vendor 5
    Person 13
commitment 6
    + Job 6
event 5
    decision 2
    action 4
    Work shift 2
resource 3
    Machine 8
    Saw blade 2
    Part 5
    Appliance 2
    Assembly fixture 1
    Backup alarm 1
    Storage rack 3
    Time clock 1
    Schedule 1
    Anti-fatigue mat 1
```

roots-1, plain, repeats 1 and 2: no usable answer; the tree is unchanged. Run again with the larger allowance:
```
plain 1                             plain 2
agent 0                             agent 0
    company 18                          company 18
    Person 13                           Person 13
commitment 6                        commitment 11
    + Customer order 6              event 5
event 3                                 decision 3
    decision 2                          action 4
    action 4                            Work shift 2
    Work shift 2                    resource 6
    + Incident 2                        Machine 8
resource 0                              Saw blade 2
    (the 13 classes as before)          Part 2
                                        Appliance 2
                                        Gage pin 2
                                        Raw material 3
                                        Storage rack 3
```

roots-1, the no-model rule
```
agent 0
    company 5
        + Customer 7
        + Vendor 5
    Person 13
commitment 13
event 5
    decision 2
    action 4
    Work shift 2
resource 5
    Machine 8
    Saw blade 2
    Appliance 2
    Gage pin 3
    Raw material 5
    Storage rack 3
```

roots-2, before
```
agent 0
    person 13
    company 17
    department 1
commitment 11
    bearing job 1
event 9
    decision 1
    action 0
resource 2
    machine 8
    saw blade 1
    part 3
    appliance 2
    gauge set 2
    vehicle 1
    rack 2
    bar stock 1
    coolant 1
    mat 1
```

roots-2, signals, repeat 1 (the after-tree)
```
agent 0
    person 13
    company 17
    department 1
commitment 4
    + job 6
    + customer order 2
event 7
    decision 1
    action 0
    + maintenance 2
resource 2
    machine 8
    part 4
    appliance 2
    rack 2
    coolant 1
    mat 1
    + equipment 0
        saw blade 1
        gauge set 2
        vehicle 1
```

roots-2, signals, repeat 2: no usable answer; unchanged. Run again with the larger allowance:
```
agent 0
    person 13
    company 17
    department 1
commitment 4
    + job 6
    + purchase order 2
event 4
    decision 1
    action 0
    + incident 5
resource 1
    machine 6
        + work station 2
    appliance 2
    rack 2
    coolant 1
    mat 1
    + equipment 1
        saw blade 1
        gauge set 2
        vehicle 1
    + material 0
        part 3
        bar stock 1
```

roots-2, plain
```
repeat 1                            repeat 2
agent 0                             agent 0
    person 13                           person 13
    company 17                          company 17
    department 1                        department 1
commitment 12                       commitment 4
event 8                                 + order 8
    decision 1                      event 9
    action 0                            decision 1
resource 2                              action 0
    machine 9                       resource 2
    saw blade 1                         (the 10 classes as before)
    part 3
    appliance 2
    gauge set 2
    vehicle 1
    rack 2
    bar stock 1
    coolant 1
    mat 1
```

roots-2, the no-model rule
```
agent 1
    person 13
    company 10
        + Customer 5
        + Vendor 2
commitment 5
    + Job 5
    + Sales Order 2
event 9
    decision 1
    action 0
resource 4
    machine 8
    part 4
    appliance 2
    gauge set 4
    rack 2
```

hand-1 after (harm check)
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
    Job Opening 2
event 8
    decision 6
    action 1
    Maintenance Issue 4
    Time Punch 0
    + Safety Incident 2
resource 2
    Equipment 13
    Material 7
    Work Center 8
```

hand-2 after (harm check): the tree's classes are unchanged. Three instances moved: Customer 6 to 7, Vendor 9 to 8, Sales Order 1 to 2, Purchase Order 3 to 2, Equipment 11 to 10, Material 8 to 9.

roots-1 after 34 notes, signals
```
agent 0
    company 4
        + Customer 6
        + Vendor 1
    Person 10
commitment 1
    + Job 4
event 3
    decision 0
    action 3
    Work shift 2
resource 0
    Machine 6
    Saw blade 2
    Appliance 1
    Assembly fixture 1
    + Material 3
    + Equipment 4
```

roots-2 after 34 notes, signals
```
agent 1
    person 10
    company 3
        + customer 5
        + vendor 2
commitment 5
event 4
    decision 0
    action 0
resource 6
    machine 7
    part 2
    appliance 1
```

Every operation, with the reviewer's reason, is in `runs/E/summary.md` and `runs/E/more-summary.md`.

## Lists

**Classes with no counterpart after the review.**
- roots-1 signals 1: Work shift. Signals 2: Work shift, Appliance, Assembly fixture, Backup alarm, Storage rack, Time clock, Schedule, Anti-fatigue mat. Rule: Work shift, Appliance, Storage rack.
- roots-2 signals 1, plain 1, plain 2: appliance, rack, coolant, department, mat. Rule: appliance, rack.
- hand-1: Job Opening, Safety Incident. hand-2: Job opening, Quality problem, document.

**Hand classes still with no counterpart.**
- roots-1 signals 1: Job Operation, Sales Order, Purchase Order, Time Punch. Signals 2: those and Equipment. Rule: those and Job.
- roots-2 signals 1: Customer, Vendor, Job Operation, Purchase Order, Time Punch. Rule: Job Operation, Purchase Order, Maintenance Issue, Time Punch.
- Job Operation and Time Punch have no node in any run; Purchase Order has no resolved node. No review could have found them.

**Read by hand after the runs, and marked so.**
- A part made a subclass of its whole: none, in any review.
- Operations that look wrong:
  - "Trirniox" moved from commitment to company, in all four reviews of the final roots-1 graph that answered (signals 1 and 2, and both plain reviews run again). It is the name a bonus plan is filed under.
  - roots-1 signals 2 and roots-2 at 34 notes: the equipment classes (Vehicle with Gage pin; saw blade, gauge set, vehicle) merged into resource, not into one class. The kind is lost; the reviewer's reason says the instances share the equipment table.
  - roots-1 signals 1 and roots-2 signals 1: Material and Equipment made as empty parents over the slivers, which stay.
  - roots-2 plain 2: one "order" class for jobs and sales orders together, which keeps the two kinds mixed.
  - roots-2 plain 1: "assembly fixtures" moved under machine.
  - roots-2 at 34 notes: "Vrothaerk Machining" moved up to agent on the reason that "the shop itself is an organization". It is a company the owners may buy.
  - hand-2: "Hyd-Mech blade" moved from Equipment to Material. Its row is in the equipment table.
  - roots-2 signals 2 run again: a class named "purchase order" for two rows found in the sales order table; "work station" split out of machine for two rows of the work center table; "incident" mixing maintenance problems and an injury.
  - roots-1 plain 1 run again: "Customer order" for the six jobs. Without the tables it cannot tell a job from an order; the name then matches Sales Order and all six count as at a wrong class.
  - The rule: the merged class keeps the larger sibling's name, so the forklift ends under "Gage pin" and parts under "Raw material". Right grouping, wrong name.

**Oracle scoring replay, what stays wrong.** "Exatron" and job "3260356" in every review: the first of their class, with a stored score under 0.5. "PO 4471" in roots-2: once sales orders have their own class it has no class evidence and no stored score, so it is left as the run had it (production). 2 to 9 nodes in each review that changed the tree are left that way; a fresh score for them was not asked.

## Changed after the freeze

Freeze: 86f7e04. After it:
- `e-run.mjs` gained `--unanswered` (run again only the reviews with no usable answer, with 32,768 output tokens in place of 16,384) and `e-score.mjs` gained `--more` (score those into `more-summary`). The three results are in their own table and trees and are not mixed into the frozen figures.
- Nothing else: no prompt, rule, number or scoring change.

Before the freeze: the self-test; the no-model rule alone through the scorer; one call on a small made-up tree to try the route.

## Not measured

- Workers filing into a revised tree, the descent over it, and any effect on links.
- A fresh oracle score for nodes whose class evidence the review removed.
- Whether a merged-away class would be asked for again by the next batch's workers.
- A review split by root, or shown write receipts, or shown which pieces had nowhere to go.
- A larger tree. These have at most 22 classes.
- Spread: two repeats, two graphs, one batch of notes.

## Where my reading of the rulings differs from the brief

- **Ruling 2 names a different signal.** "Recurring Kept is a signal for a discovered class": what recurs with no source to hold it. The signal tested here is the table a row was found in. That can only rediscover kinds the sources already hold (Customer, Vendor, Job, Sales Order). For the kinds no source holds (racks, appliances, job openings, safety incidents) it says nothing, and the reviewer fell back on counting instances.
- **The review pulls the tree toward the schema.** The no-model rule names classes after tables, and the model with signals does the same in its own words. Ruling 11.14 let a class hold a "source table if any"; the oracle design since moved the source out of the class. A tree corrected by table signals becomes a mirror of the tables again. That is part D's lesson from the other side.
- **Ruling 3.** The measure rewards a class for jobs and one for sales orders. The ruling keeps transactional rows in the source with no node of their own, so by the ruling those classes may not be wanted at all.
- **Rulings 5 and 7.** The orchestrator "reads batches, makes the broad class decisions and starts workers": the decision comes before or while workers file. This review comes after, and nothing files into its tree. It does satisfy "a class is never negotiated in a record".
- **Ruling 11.10.** "A retired class never returns on its own." The review merges classes away and keeps no memory of it.
- **One class an instance.** The brief has every instance end with exactly one deepest class. Ruling 9 allows several parents, and the worker may place a node on two branches. No instance had two classes in these graphs.

## Rules

None broken that I know of. Nothing ran on the Mac but the ssh client. Every command went to the host as a script on the ssh client's standard input, and every file as the standard input of `tee`; commit messages were files. The key was passed by path and never read. No container was started; the pre-existing containers were listed before and after. The first measured command outlived my 175-second wait and finished on the host by itself; I read its output afterwards.

## Recompute

In `graph-rag/eval/signals-r3/`: `node e-selftest.mjs`; `node --env-file=$HOME/gwsynth-models.env e-run.mjs`; `node e-score.mjs`. For the three run again: `node --env-file=$HOME/gwsynth-models.env e-run.mjs --unanswered`; `node e-score.mjs --more`.
