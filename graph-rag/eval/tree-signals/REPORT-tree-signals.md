# Tree signals: what instances and sections show about a class that needs restructuring

**What this check freezes or flattens.**
- **It reads recorded runs only.** No worker, caller, stack or database was run, and nothing in the run directories was changed.
- **The truth is built from the source's tables**, through the scorer's name labels. A class "needs a split" when its instances' rows fall in two or more tables' classes. The signals that also rest on the tables (S1 tables, S2 flagging, S8 slivers, S9 same table in two places) are therefore close to circular: they measure nearly what the truth is made of. The signals that do not rest on tables are what the user asks about: S3 relationship groups, S7 Jev same-kind, and S4 to S6.
- **Twelve truth labels, in two cases:** eight coarse classes (agent and resource in four runs) and four grown classes (two company classes, and one merge case on the frozen definitions). Every number below is a list of classes, not a rate.
- **The runs:**
  - four coarse (round four's roots-one-1/2 and roots-r3-1/2: six classes, fixed);
  - eight fine (round four's hand-one-1/2, round five's guard-on-1/2 and guard-off-1/2, round seven's closing-1/2: 19 classes, fixed);
  - four grown (round three's hand-1/2 and roots-1/2: subclasses admitted inside notes).

  All on the same 68 notes in the same order.
- **Checkpoints** are the state after notes 17, 34, 51 and 68, rebuilt from the runs' timestamps:
  - nodes merged away are left out at every checkpoint;
  - in round three, an instance whose class was admitted later is placed at that class's parent before then.

Directory `graph-rag/eval/tree-signals/`. Freeze: cc255ac (truth labels, signal definitions, the Jev question).

The user's words: "i feel like class analysis will evaluate patterns other node types like instances and notes in semantically meaningful clusters but i dont exactly know what meaningful signals the worker agents should look for about non class nodes that indicate a serious need to restructure the tree", and earlier "the relationships made between the new node and classes and instances is signal for whatever agent comes along later".

## Step 1: the truth (frozen before any signal)

- **Labels.** Each live instance is labelled by its names only, with round four's scorer (`signals-r4/names.mjs`: code matching against the 85 standard rows, and the hand rulings). An instance "with a row" has the hand class made for that row's table as its row class. The graph's own read signals are not used.
- **Split needed.** A class whose instances with a row fall in two or more row classes, with at least two instances in each.
- **Merge needed** (grown trees). A class admitted during the run that meets three conditions:
  - it has no hand counterpart by name (part E's `tree-rules.json` rule 1);
  - its instances with a row are mostly (a strict majority) of one row class H;
  - H already existed in the tree when the class was admitted.

  This is part E's counterpart rule, with the name labels in place of part E's rule 2 (which used read signals).
- **New class needed.** No key exists for this, and none was made. S4 to S6 are set only against the key's "legit" and "unwanted" graph-only names.

Labelled split-needed:

| Run | Class | Row classes (instances) |
|---|---|---|
| roots-one-1 | agent | Customer 5, Employee 7, Vendor 6 |
| roots-one-1 | resource | Work Center 7, Equipment 3, Material 4 |
| roots-one-2 | agent | 6, 6, 6 |
| roots-one-2 | resource | Work Center 6, Equipment 2, Material 6 |
| roots-r3-1 | agent | 7, 6, 6 |
| roots-r3-1 | resource | Work Center 8, Equipment 3, Material 5, Maintenance 1 |
| roots-r3-2 | agent | 7, 7, 6 |
| roots-r3-2 | resource | Work Center 6, Equipment 3, Material 6 |
| r3-roots-1 | company | Customer 7, Vendor 5 |
| r3-roots-2 | company | Customer 6, Vendor 6 |

None in the fine runs or in round three's hand runs.

Labelled merge-needed: only r3-roots-2 "bearing job" (one Material instance; Material already existed as "part"). The frozen rule labels nothing else; see "What the truth misses" below.

## Step 2 and 3: the signals

Each class below is shown with its firing pattern at the four checkpoints: Y fired, n not, - no class yet. The full lists and the per-class table are in `out/signals.md`; the raw values are in `out/signals.json`.

### S1, tables (rests on the tables)

**S1a: two tables with two or more tied instances each.**
- **Classes that need a split:** fires on all 10.
  - The eight coarse classes fire from the first checkpoint: [YYYY].
  - r3-roots-1 company [nnYY] and r3-roots-2 company [nYYY] fire later.
  - Once fired, it stays fired in every case.
- **Classes that do not:** fires on 2, both commitment classes holding jobs and sales orders tied by reads: roots-r3-2 commitment [nnYY] and r3-roots-2 commitment [nnYY]. The truth does not call them a split because only one sales order is labelled by name.

**S1b: two tables with one or more each.** Fires on all 10 that need a split and on 11 that do not:
- roots-r3-2 commitment and r3-roots-2 commitment;
- in the fine runs: Customer, Vendor and Material in hand-one-1; Vendor, Job and Material in guard-off-1; Employee and Material in guard-off-2;
- r3-hand-2 Vendor.

Each of those is a single wrong key handed back by the caller.

### S2, flagging (rests on the tables, through the oracles)

**S2a: 20% or more of the class's flagged instances had class evidence pointing to more than one oracle.**
- **Fires on:** 5 of the 10 that need a split: all four coarse agent classes [YYYY], and roots-r3-2 resource [nnYY].
- **Silent on:** the other three coarse resource classes and both company classes. Resource's tables all belong to one oracle (production), and company's to one (trade).
- **False alarms:** 5 classes that need no split: roots-r3-2 commitment, r3-roots-2 commitment, guard-off-1 Job and Material, guard-off-2 Employee.

**S2b: two or more instances flagged to one oracle and later tied by a read to a row of another.**
- **Fires on:** 4 of 10: the four coarse agent classes. roots-one-1 agent fires at [nnYY]; the other three from the first checkpoint.
- **False alarms:** 2: the two commitment classes again.
- **What it means:** S2 sees a class that mixes oracles, not one that mixes tables of one oracle.

### S3, relationship groups (does not rest on the tables)

**The rule.**
- **Features:** an instance's features are (side, class of the other end) for every relationship between instances it is an end of.
- **Groups:** an instance belongs to the group of its most frequent feature (ties: the first in sort order). Instances with no relationship belong to no group.
- **Not grouped on:** the phrase's main word is reported but not used.

**S3a: two groups of two or more.** Fires on all 10 that need a split, but also on 54 classes that need none. In the fine runs Employee, Equipment and Work Center fire in almost every run. As a firing rule it is useless.

**S3b: two groups of three or more.**
- **Fires on:** 9 of the 10 that need a split: the eight coarse classes from the second checkpoint [nYYY], r3-roots-2 company [nnYY]. r3-roots-1 company never fires.
- **False alarms:** 8 classes:
  - roots-one-2 commitment [nnYY] and roots-r3-2 commitment [nYYY];
  - hand-one-1 Equipment and hand-one-2 Equipment [nnYY];
  - guard-off-2 decision and guard-off-2 Equipment [nnnY];
  - r3-roots-1 commitment [nnnY];
  - r3-roots-2 person [nnYY].

**What the groups contain is the useful part.** In every coarse agent class, the instances at the far end of a commitment's "is a job for" form a group that is 75 to 100% customers. The group of things that "quoted" or are "cheaper" is 50 to 100% vendors. The groups of instances that "cover" or "run" are 50 to 100% employees. Each coarse agent class, its groups by profile ("main word"), size, majority row class and purity:

| Run | Groups |
|---|---|
| roots-one-1 | b:commitment "job" 5: Customer 0.75 · a:agent "quoted" 7: Employee 0.6 · b:agent "quoted" 5: Vendor 0.5 · a:resource "covers" 6: Employee 0.5 |
| roots-one-2 | b:commitment "job" 6: Customer 1.0 · a:agent "covers" 7: Employee 0.6 · b:agent "covers" 5: Vendor 0.5 |
| roots-r3-1 | b:commitment "job" 5: Customer 0.8 · b:agent "covers" 5: Vendor 0.67 · a:resource "covers" 4: Employee 1.0 · b:resource "quoted" 2: Vendor 1.0 |
| roots-r3-2 | b:commitment "job" 7: Customer 0.8 · b:agent "cheaper" 4: Vendor 0.67 · a:resource "quoted" 3: Employee 1.0 · b:resource "part" 2: Vendor 1.0 |

- **Resource:** less clean. Material sits apart through "waits" on another resource or "job" from a commitment; Work Center through "covers" and "quoted" from an agent.
- **Company** (r3-roots): the "is a job for" group is 100% customers, and the "quoted" group 100% vendors.

So relationships do separate kinds without any table: customers are what jobs are for, vendors are what quote and supply, employees are what cover and run. The separation is partial, roughly 0.5 to 1.0 pure.

### S7, Jev "same kind" (does not rest on the tables; the only paid part)

**The frozen question:** "`a` and `b` are two instances that a machine shop's knowledge graph has filed under the same class. Are they the same kind of thing, so that one narrower class would rightly hold both of them (for example two people, two machines, or two orders of the same sort)? Judge the kind, not whether they are the same instance: two different members of one kind are the same kind. A person and a company are not the same kind; a machine and a material are not the same kind; an order and the job made for it are not the same kind."

**Two variants:** the names alone, and the names with each instance's relationship lines.

**The sample:** 1,650 pairs, each asked both ways.
- 254 pairs: every pair within roots-one-1's agent, resource and commitment, for grouping.
- 1,396 pairs: 698 same-kind and 698 different-kind, seeded random, from the other runs. Only 698 different-kind pairs exist in all the runs.

**Separation overall.** The chance that a same-kind pair scores above a different-kind pair is 0.80 (names alone) and 0.84 (names with relationships). At 0.5 with names alone:
- 525 of 784 same-kind pairs score at or above 0.5;
- 680 of 866 different-kind pairs score below it.

Per class:

| Class | Pairs | Names | With relationships |
|---|--:|--:|--:|
| agent | 595 | 0.75 | 0.81 |
| resource | 366 | 0.79 | 0.84 |
| commitment | 47 | 0.95 | 0.93 |
| company | 102 | 0.58 | 0.58 |
| Employee (fine runs; 7 different-kind pairs) | 113 | 1.0 | 1.0 |
| Vendor (fine runs) | 84 | 0.47 | 0.35 |
| Material (fine runs) | 43 | 0.97 | 0.73 |

**By pair of kinds:**
- **Different-kind pairs, mean names score:**

  | Pair of kinds | Mean | Share at or above 0.5 |
  |---|--:|--:|
  | Customer and Vendor | 0.39 | 32% |
  | Employee and Vendor | 0.33 | |
  | Customer and Employee | 0.25 | |
  | Material and Work Center | 0.17 | |
  | Equipment and Work Center | 0.34 | |

- **Same-kind pairs, mean:** Employee 0.93, Job 0.84, Work Center 0.63, Material 0.52, Customer 0.49, Vendor 0.32, Equipment 0.26.

**What the scores show:**
- Jev tells a person from a company, and a machine from a material.
- It cannot tell a customer from a vendor by their names, and sees two vendors as the same kind less often than not.
- Relationships help in agent and resource and hurt in Vendor and Material.

**Grouping on the scores** (join at 0.5 or more, connected parts) does not recover the kinds:
- roots-one-1 agent becomes one group of all 17 customers, employees and vendors, plus one lone vendor.
- resource becomes one group of Work Center 6, Material 2, Equipment 2, plus small groups.
- commitment is all jobs (correctly one kind).

Single links chain kinds together; a stricter grouping was not tried, because the rule was frozen.

### S8, slivers, and S9, same kind in two places (rest on the tables)

Set against merge-needed (grown runs only).

**S8a: one instance or none.**
- **Fires on:** the one merge-needed class (r3-roots-2 bearing job [YYYY]).
- **False alarms:** 33 others. Most are empty starting classes (agent and resource once subclasses took their instances; Job Operation, Time Punch). The rest are one-instance grown classes: Fund, Schedule, Vehicle, Backup alarm, Time clock, Anti-fatigue mat, saw blade, coolant, department, mat.

**S8b: sibling classes whose tied instances all lie in one table, the same table.**
- **The one merge-needed class:** never fires.
- **11 other classes:** Part and Raw material (both Material); Gage pin and Vehicle; saw blade, gauge set and vehicle (all Equipment); part and bar stock (Material); round three's hand-2 Sales Order and Purchase Order (each holding one sales order row). It fires from the second or third checkpoint.

**S9: a table whose tied instances sit under two or more classes.**
- **The one merge-needed class:** never fires.
- **17 other classes:** the eleven above, plus a few fine-tree classes holding one wrong key: r3-hand-2 Customer, Vendor, event and Work Center; r3-roots-2 commitment and company.

**What the truth misses.** The frozen merge rule needs the hand class to exist before the grown class. In round three's roots runs Equipment and Material were never admitted under those names, so siblings like "Gage pin", "Vehicle", "saw blade" and "gauge set", all Equipment by name, are not labelled merge-needed, though they are one kind cut four ways. S8b and S9 fire on exactly these. On the frozen truth they count as false alarms. Read by hand, 10 of S8b's 11 firings are siblings of one hand class. This is a description; nothing was re-scored.

### S4, S5, S6 (no table; counts and lists, final state)

**S4, recurring and not found** (a not-found note, no row by name, two or more sections): 4 to 9 per run. The same names recur in nearly every run:
- **Key-legit** (graph-only things that are real): "Kayla", "Corvane Medical", and in round three "Vrothaerk Machining".
- **Key-unwanted:** "C1", "C2", "Rack C" (rack locations).
- **Unlabelled or ambiguous:** "gage pins" (ambiguous between rows), "Diep" (two rows in two runs), "payroll" (two runs), "the new coolant".

So S4 finds things the notes keep coming back to that the source has no row for. Each run's list mixes real members no class or oracle holds (a temp worker, a prospective customer) with a kind the tree lacks (storage racks). It does not say which.

**S5, name inside a name:** 6 to 17 per run. Almost all are an event, decision or action node named after a member:
- the same in many runs: "Brightline price hold", "Exatron burr problem", "exatron price increase";
- in several: "Kayla's temp assignment", "tomas injury", "diep lifting limit", "three saw blades", "CNC 2 warm-up problem".

Plus parts named after their customer ("Brightline titanium bar", "Brightline blanks") and "new HILL set", the one key-legit.

By label, most are unlabelled or unwanted. A few have a row ("CNC 2 warm-up problem" is maintenance ticket 1). S5 recurs across runs and points to two things: events about a member, which the tree files as named nodes instead of relationships; and parts named by their customer.

**S6, sections linked to a class with no instance:** 0 to 4 per run, the same notes each time:
- ux-w14 ("quotes stall everywhere"), linked to commitment or Sales Order, in 8 runs;
- ux-ab11 ("meeting notes"), linked to event;
- ux-ai06 ("overtime pay rate"), linked to Employee or decision;
- once each: ux-t22, ux-ae15, ux-aa11.

These are notes about a class as a whole, or about nothing particular. S6 is small and stable.

## Which signals separate, and how early

**Split needed:**
- **S1a** separates best: all 10 split-needed classes, 2 false alarms, from the first checkpoint for the coarse classes. It rests on the tables, as the truth does.
- **S2** catches only the classes that mix oracles (agent), from the first checkpoint, and misses resource and company.
- **S3b** (relationship groups, no tables) catches 9 of 10 from the second checkpoint, with 8 false alarms. Its groups line up with kinds about 0.5 to 1.0 pure.
- **S7** (Jev, no tables) separates person from company and machine from material well (0.75 to 0.84), customer from vendor not at all (0.58). Its grouping rule fails.

Every signal that fired on a class that needs a change stayed fired at every later checkpoint.

**Merge:** the frozen truth has one case, and only S8a fires on it. S8b and S9 fire on the sibling cases that the truth does not label.

**New class:** S4, S5 and S6 recur across runs on the same names and notes. They are lists to read, not tests to pass.

## Departures from the brief

- **Merge truth.** Its "already existed" condition is the brief's wording made exact: a class that is H, or H by name, earlier in the tree. Part E's keys are reused only through `tree-rules.json`'s name matching, with the name labels in place of its read-based rule 2. The result is one merge-needed class. The sibling cases are described, not labelled.
- **The S7 sample** is 1,650 pairs, not about 2,000. Only 698 different-kind pairs exist in these runs, and I balanced the sample to that.
- **The S7 grouping** is single-link at 0.5, as frozen. Nothing else was tried.
- **Checkpoints:** merged nodes are left out at every checkpoint, and round three's moves are approximated by parent placement, because the files hold no time for either.
- **A first commit attempt was refused by the local permission check** (its text contained a shell variable). Nothing ran from it. The files were sent again without that text, and the freeze was committed before any signal was computed.
- **The seeded runs** (rounds six and seven) are left out. Their classes are filled by table at seeding, so every class is pure by construction and the signals would only restate the seeding.

## Where the brief departs from the user's words

- **The user asks what workers should look for on non-class nodes.** The brief's truth and four of its signals are built on the source's tables, which a worker reading the graph only sees through the caller's reads. Only S3, S7 and S4 to S6 answer the user's question as asked.
- **The truth can only say "split" or "merge" by tables.** It cannot say when a kind with no table is missing (racks, events about people, temp workers). That is the "new class" case, which the user's "semantically meaningful clusters" points at and for which no key exists.
- **"Clusters" in the user's words suggests grouping the instances themselves.** S3 and S7 are the only grouping signals here. The relationship profiles (S3) came closest to the user's idea: "is a job for", "quoted", "covers" separate customers, vendors and people without any table.

## Spend

The Jev calls reported $0.063. The account's usage went from $114.930 to $114.985: **$0.055**, read right after the run. No GLM, no agent, no container.

## Rules

None broken, as far as I know:
- **Nothing ran on the Mac but the ssh client.**
- **The key** was passed only by path (`node --env-file`).
- **Jev** was the only model, used only for S7.
- **No container was started.** `/tmp/ts-containers-before.txt` was compared with the list after.
- **Run files were only read.**
- **Branch and rulings:** nothing was pushed, `main` was not moved, and the rulings file was not touched.
