# The third round: the four full runs and the pruning pass

Hand rulings behind the labels and the "names the row" counts: 67 (57 from the lazy probe, 10 written for this probe before any run). A link itself is counted by resolved key alone.

| | hand-1 | hand-2 | roots-1 | roots-2 |
|---|--:|--:|--:|--:|
| Records; run finished | 68; yes | 68; yes | 68; yes | 68; yes |
| Expected links made (by resolved key) | 71 of 82 | 72 of 82 | 71 of 82 | 66 of 82 |
| the first 22 notes | 29 of 31 | 28 of 31 | 26 of 31 | 26 of 31 |
| of them resting on a relationship a signal made, not the scoring (an addition) | 0 | 0 | 12 | 13 |
| of them resting on a key that came from a write receipt | 0 | 0 | 0 | 0 |
| Expected links with the right oracle relationship, the node naming the row, and no resolved key | 0 | 2 | 0 | 4 |
| Expected links whose node names the row but has no relationship to the right oracle | 0 | 0 | 0 | 0 |
| Expected links whose node names more than one row | 0 | 0 | 0 | 0 |
| Expected links missing altogether | 11 | 8 | 11 | 12 |
| Links to a wrong row | 2 | 2 | 2 | 3 |
| Links the key forbids | 0 | 0 | 0 | 0 |
| Nodes made; merged on identity; at the end | 93; 0; 93 | 83; 0; 83 | 86; 2; 84 | 77; 0; 77 |
| At the end: with a resolved key / likely only / no relationship to an oracle | 44 / 24 / 25 | 43 / 29 / 11 | 41 / 23 / 20 | 39 / 29 / 9 |
| By label: has a row / valid without one / unwanted / names more than one row / unlabelled | 45 / 11 / 19 / 0 / 18 | 45 / 11 / 15 / 0 / 12 | 42 / 11 / 11 / 0 / 20 | 44 / 11 / 14 / 0 / 8 |
| Two nodes for one row (by key or by name) | 0 | 2 | 0 | 0 |
| Two nodes with one resolved key | 0 | 0 | 0 | 0 |
| Resolved keys that are no row; key and name disagree; key shares no word with the name | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 1; 0 |
| Deepest-class violations rejected; nodes with more than one class | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Nodes that have a row: at the class of their row (or its grown counterpart) / under a grown subclass of it / at a class above it / under another class | 45 / 0 / 0 / 0 | 43 / 0 / 0 / 4 | 23 / 0 / 18 / 1 | 22 / 0 / 20 / 2 |
| Relationships between instances stated; refused; notes that state one; distinct pairs | 71; 1; 44; 70 | 60; 8; 38; 59 | 57; 3; 37; 54 | 61; 3; 41; 58 |
| Distinct phrases; dependencies | 58; 17 | 51; 12 | 47; 17 | 53; 7 |
| Both ends have a resolved key: agrees with the source (of those, through a third table) / contradicts it / its column is empty / a third table could hold it and has no such row / the source cannot hold it | 17 (3) / 1 / 0 / 7 / 6 of 31 | 16 (3) / 2 / 1 / 7 / 3 of 29 | 16 (3) / 0 / 0 / 6 / 3 of 25 | 21 (5) / 1 / 1 / 7 / 3 of 33 |
| Relationships not judged (an end has no resolved key); with an unwanted node at an end | 40; 16 | 31; 11 | 32; 6 | 28; 8 |
| Sideways hop: instances brought in; notes with one; used by the worker; notes where one was used | 273; 24; 0; 0 | 232; 23; 0; 0 | 214; 21; 0; 0 | 253; 24; 0; 0 |
| Subclass requests; admitted / use an existing class / refused by the agent / refused by code (of those, the name was already a class) | 4; 3 / 0 / 1 / 0 (0) | 3; 3 / 0 / 0 / 0 (0) | 17; 16 / 0 / 0 / 1 (1) | 15; 14 / 0 / 1 / 0 (0) |
| Instances moved down on admission | 0 | 0 | 0 | 2 |
| Classes at the start; at the end; deepest level | 19; 22; 3 | 19; 22; 3 | 6; 22; 2 | 6; 20; 2 |
| Grown classes with one instance or none; all classes with one instance or none | 2 of 3; 9 | 1 of 3; 7 | 6 of 16; 8 | 7 of 14; 10 |
| Hand classes with a grown counterpart; grown classes with no counterpart; hand classes with two or more | 0 of 0; 3; 0 | 0 of 0; 3; 0 | 6 of 13; 8; 2 | 5 of 13; 6; 2 |
| Descent: classes reached a note (mean) | 12.3 | 12.6 | 8.7 | 8.5 |
| Keys from a read signal; from a write receipt | 44; 0 | 43; 0 | 41; 0 | 39; 0 |
| Oracle scoring: new nodes; scorings skipped (node matched an existing instance) | 93; 48 | 83; 49 | 86; 48 | 77; 52 |
| New nodes decided by class evidence (no call) / by the decision model | 49 / 44 | 49 / 34 | 43 / 43 | 45 / 32 |
| Oracle relationships by maker: class evidence / the decision model / a signal (an addition) | 49 / 19 / 0 | 49 / 22 / 1 | 43 / 20 / 3 | 45 / 21 / 4 |
| New nodes with no row that got related: valid without a row / unwanted | 10 of 11 / 12 of 19 | 10 of 11 / 9 of 13 | 9 of 11 / 5 of 11 | 10 of 11 / 9 of 14 |
| Decision-model scoring calls a note | 1.9 | 1.5 | 1.9 | 1.4 |
| New nodes that have a row: the right oracle related / not related | 45 / 0 of 45 | 46 / 1 of 47 | 41 / 3 of 44 | 40 / 4 of 44 |
| of those, tied to their row by the caller afterwards: the related / the not related | 44 of 45 / 0 of 0 | 42 of 46 / 1 of 1 | 40 of 41 / 3 of 3 | 35 of 40 / 4 of 4 |
| Wrong-oracle relationships made on those nodes | 0 | 0 | 0 | 2 |
| New nodes with no row (valid or unwanted): none related / some related | 8 / 22 of 30 | 5 / 19 of 24 | 8 / 14 of 22 | 6 / 19 of 25 |
| New nodes whose label is unknown (unlabelled or ambiguous name) | 18 | 12 | 20 | 8 |
| Stored views; return exactly the row their key names when run again | 56; 43 | 46; 41 | 52; 42 | 44; 38 |
| Stored views that do not: not a call as stored (of which the text filters on the key) / more rows, the keyed row among them / no row with the key / other | 0 (0) / 13 / 0 / 0 | 0 (0) / 5 / 0 / 0 | 0 (0) / 10 / 0 / 0 | 0 (0) / 6 / 0 / 0 |
| Stored views with no filter (whole-table reads); with a filter and still not exactly their row | 11; 2 | 4; 1 | 10; 0 | 7; 0 |
| Nodes that have a row; with a stored view; of those, no stored example in the reply | 45; 44; 41 | 47; 43; 40 | 42; 41; 38 | 44; 39; 36 |
| A stored view run again by a later caller; the same view handed back again | 8; 5 | 16; 13 | 14; 13 | 7; 7 |
| Classes with two or more views; whose views differ only in the key | 9; 1 | 7; 0 | 6; 0 | 6; 0 |
| Write receipts posted; attached at once; attached later; unattached at the end | 16; 13; 1; 2 | 22; 20; 0; 2 | 19; 16; 1; 2 | 19; 17; 1; 1 |
| Receipts filed by the node argument / by key at once / by key later / unattached at the end | 10 / 3 / 1 / 2 | 16 / 4 / 0 / 2 | 14 / 2 / 1 / 2 | 14 / 3 / 1 / 1 |
| Receipts filed on a named node: a row of the node's own class (of those, the node is tied to that row) / a row of another class | 8 (3) / 2 | 10 (4) / 6 | 6 (4) / 8 | 9 (4) / 5 |
| A row of another class: no node stands for the row / its node is related to the named node / its node is not related | 2 / 0 / 0 | 5 / 0 / 1 | 6 / 0 / 2 | 5 / 0 / 0 |
| Reads handed back and refused because the node already had another key | 0 | 0 | 0 | 0 |
| Created rows: receipts; named a node; filed by key; unattached when posted | 8; 6; 0; 2 | 10; 9; 0; 1 | 8; 7; 0; 1 | 8; 7; 0; 1 |
| Updated rows: receipts; named a node; filed by key; unattached when posted | 8; 4; 3; 1 | 12; 7; 4; 1 | 11; 7; 2; 2 | 11; 7; 3; 1 |
| Write calls naming a node, refused ones included: create / update | 11 of 14 / 5 of 9 | 16 of 18 / 8 of 13 | 11 of 13 / 10 of 14 | 11 of 13 / 10 of 16 |
| Reads that worked; read signals handed back | 138; 61 | 145; 59 | 168; 65 | 150; 51 |
| Records with a working read; of them with a read signal handed back | 55; 36 | 52; 37 | 52; 39 | 49; 32 |
| Not-found notes (an addition) | 29 | 28 | 30 | 28 |
| Relationships made by a signal (an addition); by a score | 0; 19 | 1; 22 | 3; 20 | 4; 21 |
| New nodes the scoring related: got a read signal / a receipt only / a not-found note / nothing (the caller never came back) | 44 / 2 / 22 / 0 of 68 | 42 / 6 / 18 / 5 of 71 | 40 / 1 / 21 / 1 of 63 | 37 / 1 / 21 / 7 of 66 |
| Source rows changed | 16 | 22 | 18 | 18 |
| matching a labelled source piece (with extra columns) | 7 (1) | 7 (1) | 7 (1) | 7 (1) |
| on a row or table the key says must not change | 1 | 3 | 2 | 3 |
| the wrong row of a labelled table | 0 | 0 | 0 | 0 |
| with no label for it | 8 | 12 | 9 | 8 |
| Labelled source pieces not written | 5 | 5 | 5 | 5 |
| Descent: records with every expected class reached | 51 of 52 | 52 of 52 | 22 of 52 | 20 of 52 |
| Decision-model calls a record (descent + oracle scoring) | 19.4 (17.5 + 1.9) | 18.7 (17.2 + 1.5) | 16.2 (14.3 + 1.9) | 14.9 (13.5 + 1.4) |
| Decision-model cost; descent wall ms; oracle scoring wall ms | $0.0228; 741; 204 | $0.0217; 732; 161 | $0.0193; 697; 178 | $0.0176; 681; 145 |
| GLM calls a record (worker + admitting agent + caller) | 6.6 (2.7 + 0.1 + 3.9) | 6.6 (2.6 + 0 + 3.9) | 7.4 (2.8 + 0.2 + 4.3) | 7.1 (2.9 + 0.2 + 4) |
| Admitting agent: calls; asked again; no usable answer; tokens in / out | 4; 0; 0; 3016 / 1525 | 3; 0; 0; 2462 / 2515 | 16; 0; 0; 12936 / 10612 | 15; 0; 0; 11542 / 11172 |
| Worker tokens in / out; caller tokens in / out | 786267 / 278015; 1601493 / 226460 | 727282 / 197875; 1670853 / 239540 | 753720 / 243564; 1912481 / 276601 | 791966 / 248760; 1761232 / 244550 |
| Worker: tool calls; refused by the graph; malformed; out of turns | 249; 2; 0; 0 | 232; 8; 0; 1 | 256; 13; 0; 0 | 269; 10; 0; 0 |
| Caller, on the sources: calls; refused; of those another oracle's table | 237; 7 (3%); 0 | 266; 14 (5.3%); 1 | 300; 16 (5.3%); 0 | 280; 15 (5.4%); 0 |
| Caller, on the graph: calls; refused; malformed; out of turns | 90; 0; 0; 0 | 88; 1; 0; 0 | 96; 1; 0; 2 | 79; 0; 0; 1 |
| GLM tokens in / out; cost at list price | 2390776 / 506000; $0.1351 | 2400597 / 439930; $0.1303 | 2679137 / 530777; $0.1485 | 2564740 / 504482; $0.1419 |
| Seconds a record; minutes | 43.3; 49.1 | 36.8; 41.7 | 49.5; 56.1 | 41.7; 47.3 |
| Sections related to nothing; graph rules found broken | 4; 0 | 3; 0 | 3; 0 | 2; 0 |

## Pruning, hand-1

| label | nodes | worker: prune | worker: keep | rule: prune | rule: keep | rule: set aside (a not-found note) | rule without the not-found exemption: prune | rule as round two had it (relationships between instances not counted): prune |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| has a row | 45 | 0 | 45 | 0 | 44 | 1 | 0 | 0 |
| valid without a row | 11 | 0 | 11 | 0 | 1 | 10 | 2 | 0 |
| unwanted | 19 | 10 | 9 | 0 | 7 | 12 | 2 | 0 |
| names more than one row | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| unlabelled | 18 | 9 | 9 | 0 | 17 | 1 | 0 | 0 |

Pruning worker: 93 GLM calls, 0 asked again, 0 unanswered, 41588 / 58462 tokens, 80 s.

## Pruning, hand-2

| label | nodes | worker: prune | worker: keep | rule: prune | rule: keep | rule: set aside (a not-found note) | rule without the not-found exemption: prune | rule as round two had it (relationships between instances not counted): prune |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| has a row | 45 | 0 | 45 | 0 | 43 | 2 | 0 | 0 |
| valid without a row | 11 | 2 | 9 | 0 | 0 | 11 | 2 | 0 |
| unwanted | 15 | 5 | 10 | 0 | 7 | 8 | 2 | 3 |
| names more than one row | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| unlabelled | 12 | 4 | 8 | 0 | 10 | 2 | 0 | 2 |

Pruning worker: 83 GLM calls, 0 asked again, 0 unanswered, 37261 / 47425 tokens, 58 s.

## Pruning, roots-1

| label | nodes | worker: prune | worker: keep | rule: prune | rule: keep | rule: set aside (a not-found note) | rule without the not-found exemption: prune | rule as round two had it (relationships between instances not counted): prune |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| has a row | 42 | 1 | 41 | 0 | 40 | 2 | 0 | 0 |
| valid without a row | 11 | 1 | 10 | 0 | 0 | 11 | 3 | 0 |
| unwanted | 11 | 7 | 4 | 0 | 3 | 8 | 3 | 0 |
| names more than one row | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| unlabelled | 20 | 6 | 14 | 0 | 13 | 7 | 1 | 1 |

Pruning worker: 84 GLM calls, 0 asked again, 0 unanswered, 37614 / 72246 tokens, 112 s.

## Pruning, roots-2

| label | nodes | worker: prune | worker: keep | rule: prune | rule: keep | rule: set aside (a not-found note) | rule without the not-found exemption: prune | rule as round two had it (relationships between instances not counted): prune |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| has a row | 44 | 1 | 43 | 0 | 42 | 2 | 0 | 4 |
| valid without a row | 11 | 2 | 9 | 0 | 1 | 10 | 1 | 1 |
| unwanted | 14 | 7 | 7 | 0 | 4 | 10 | 2 | 1 |
| names more than one row | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| unlabelled | 8 | 2 | 6 | 1 | 3 | 4 | 1 | 1 |

Pruning worker: 77 GLM calls, 0 asked again, 0 unanswered, 34617 / 45432 tokens, 72 s.

## hand-1

The class tree hand-1 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - Organization: 1
        - Customer: 8
        - Vendor: 8
    - Employee: 13
- commitment: 3
    - Job: 5
        - Job Operation: 0
    - Sales Order: 2
    - Purchase Order: 0
    - Job Opening: 2 (admitted at ux-ab06; no counterpart)
- event: 10
    - decision: 6
    - action: 1
    - Maintenance Issue: 4
    - Time Punch: 0
- resource: 0
    - Equipment: 13
    - Material: 7
    - Work Center: 8
    - Fund: 1 (admitted at marker-2; no counterpart)
    - Schedule: 1 (admitted at ux-as08; no counterpart)

Subclass requests, in order (4):

- marker-1: "Acquisition target" under Organization, for "Vrothaerk Machining": refused. Members: "A company the shop's owners are in talks to buy.". Why: "Acquisition target is a passing state or role in the shop's deal-making, not a kind of company like Customer or Vendor, so it belongs as a property or note, not a class."
- marker-2: "Fund" under resource, for "year-end bonus pool": admitted. Members: "A pool of money the shop sets aside for a purpose, such as a bonus pool.". Why: "A designated pool of money is a real kind of resource the shop will have again (bonus pool, training fund, petty cash), and no existing subclass of resource covers it."
- ux-ab06: "Job Opening" under commitment, for "second-shift CNC operator openings": admitted. Members: "An open hiring position the shop has posted: a need to recruit someone for a role.". Why: "A posted hiring position is a real recurring kind of need the shop must meet, distinct from the existing production-job and order classes, and no instance of commitment is shown to move."
- ux-as08: "Schedule" under resource, for "holiday schedule": admitted. Members: "A schedule document the shop keeps and posts for employees, such as the holiday schedule.". Why: "A schedule is a kind of controlled information asset the shop keeps and reuses (holiday, shift, vacation schedules), like software, and no existing class covers documents."

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (3):

- Fund under resource (1 instances): A pool of money the shop sets aside for a purpose, such as a bonus pool.
- Job Opening under commitment (2 instances): An open hiring position the shop has posted: a need to recruit someone for a role.
- Schedule under resource (1 instances): A schedule document the shop keeps and posts for employees, such as the holiday schedule.

Hand classes with no grown counterpart (0):

- none

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (2):

- Fund (1)
- Schedule (1)

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (71):

- marker-4: "CNC 3" [is a work center for] "Traernax Lindqvist" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron"; "3260356" depends on "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [runs through] "inspect"; "3260356" depends on "inspect" (through Job_Operation 5) -> agrees
- ux-note 13: "3260356" [is for part] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 14: "EPP-D98-2-B" [is the part Exatron wants earlier] "Exatron"; "Exatron" depends on "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [waits for] "inspect"; "EPP-D98-1-A" depends on "inspect" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits for] "inspect"; "EPP-D98-2-B" depends on "inspect" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "Karl" [thinks the shop loses money on every bearing job quoted for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-v02: "John Henry Foster" [quoted $1,840/yr quarterly compressor service for] "ux-z03" -> not judged
- ux-w05: "Lucas" [is working overtime to clear the backlog of] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a PO for] "Toro"; "PO 4471" depends on "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "PO 4471" [is to be moved ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-y02: "HILL" [invoiced] "gage pins" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z04: "gage pins" [is on] "inspect" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "new HILL set" [is on] "inspect" -> not judged
- ux-z04: "new HILL set" [is a set supplied by] "HILL" -> not judged
- ux-z04: "new HILL set" [replaces] "gage pins" -> not judged
- ux-z05: "thanksgiving closure" [closes] "Vrothaerk Machining" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "Toyota forklift" -> not judged
- ux-aa05: "beeper" [is the beeper on] "Toyota forklift" -> not judged
- ux-aa14: "Brian" [covers shipping sign-off while] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-aa14: "marisol vacation" [is the vacation of] "Marisol Vega" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "Diep" [heard grinding on] "CNC 2 warm-up problem" (no column and no table joins employee and maintenance) -> the source cannot hold it
- ux-ab02: "replacement bearing" [is a replacement bearing for] "CNC 2" -> not judged
- ux-ab05: "3260357" [is a repeat order for] "Exatron"; "3260357" depends on "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab05: "4140 bar" [must be bought before] "December 1 price increase" -> not judged
- ux-ab06: "second-shift CNC operator openings" [are openings to cover the gap that left idle] "CNC 3" -> not judged
- ux-ab06: "second-shift CNC operator openings" [whoever starts first from will be trained by] "Diep" -> not judged
- ux-ac13: "C1" [was split off from rack] "Rack C" -> not judged
- ux-ac13: "C2" [was split off from rack] "Rack C" -> not judged
- ux-ac13: "C1" [holds] "Brightline titanium bar" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep" [cleared to run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "C2" [holds] "Brightline titanium bar" -> not judged
- ux-ae15: "coolant dosing" [changes the dosing of] "the new coolant" -> not judged
- ux-af04: "layoff rumor" [was asked after] "Exatron burr problem" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron"; "3260410" depends on "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ai04: "brightline price hold" [is a price commitment with] "Brightline" -> not judged
- ux-ai04: "brightline price hold" [holds price only if shop meets] "deliver the blanks by March"; "deliver the blanks by March" depends on "brightline price hold" -> not judged
- ux-aj09: "forklift tire leak" [is a slow leak in the front left tire of] "Toyota forklift" -> not judged
- ux-aj10: "Tomas's 90-day review" [is the 90-day review of] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [shipped] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [shipped floaters for] "Exatron" -> not judged
- ux-al04: "Brightline's PO" [is a PO for] "Brightline"; "Brightline's PO" depends on "Brightline" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "3260455" [is a job for] "Brightline"; "3260455" depends on "Brightline" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-al04: "Brightline's PO" [came in for job] "3260455" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-am02: "Brightline blanks" [are blanks for] "Brightline"; "Brightline blanks" depends on "Brightline" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp worker from] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is an injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on the deburr bench this week instead of the saw] "deburr bench" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "deburr bench" [is instead of] "saw" (no Equipment row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the floater price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [is a price decision for] "Exatron" -> not judged
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla" -> not judged
- ux-aq01: "Diep" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq12: "meeting with Corvane Medical" [is a meeting about a possible order with] "Corvane Medical" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "the permanent job" [is accepted by] "Kayla"; "the permanent job" depends on "Kayla" -> not judged
- ux-au13: "new mats" [are a big help at] "CNC 3" -> not judged
- ux-av06: "owner retiring" [concerns the sale of] "Vrothaerk Machining" -> not judged

Phrases used (58):

- is a job for (5)
- is a problem on (3)
- covers setups on (2)
- waits for (2)
- is a po for (2)
- is on (2)
- was split off from rack (2)
- holds (2)
- quoted coolant cheaper than (2)
- is a work center for (1)
- goes back to for resharpening (1)
- runs through (1)
- is for part (1)
- is the part exatron wants earlier (1)
- is checking material for (1)
- thinks the shop loses money on every bearing job quoted for (1)
- quoted $1,840/yr quarterly compressor service for (1)
- is working overtime to clear the backlog of (1)
- is to be moved ahead of (1)
- invoiced (1)
- is waiting on (1)
- is a set supplied by (1)
- replaces (1)
- closes (1)
- is a near miss on (1)
- is the beeper on (1)
- covers shipping sign-off while (1)
- is the vacation of (1)
- heard grinding on (1)
- is a replacement bearing for (1)
- is a repeat order for (1)
- must be bought before (1)
- are openings to cover the gap that left idle (1)
- whoever starts first from will be trained by (1)
- finished his first week on (1)
- cleared to run setups on his own from next monday (1)
- changes the dosing of (1)
- was asked after (1)
- is a price commitment with (1)
- holds price only if shop meets (1)
- is a slow leak in the front left tire of (1)
- is the 90-day review of (1)
- shipped (1)
- shipped floaters for (1)
- came in for job (1)
- are blanks for (1)
- is a temp worker from (1)
- is an injury to (1)
- is on the deburr bench this week instead of the saw (1)
- is instead of (1)
- raises the floater price of (1)
- is a price decision for (1)
- is the temp assignment of (1)
- is running (1)
- is a meeting about a possible order with (1)
- is accepted by (1)
- are a big help at (1)
- concerns the sale of (1)

Dependencies (17):

- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "3260356" [is a job for] "Exatron"; "3260356" depends on "Exatron"
- ux-note 13: "3260356" [runs through] "inspect"; "3260356" depends on "inspect"
- ux-note 14: "EPP-D98-2-B" [is the part Exatron wants earlier] "Exatron"; "Exatron" depends on "EPP-D98-2-B"
- ux-m01: "EPP-D98-1-A" [waits for] "inspect"; "EPP-D98-1-A" depends on "inspect"
- ux-m01: "EPP-D98-2-B" [waits for] "inspect"; "EPP-D98-2-B" depends on "inspect"
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE"
- ux-w11: "PO 4471" [is a PO for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron"
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab05: "3260357" [is a repeat order for] "Exatron"; "3260357" depends on "Exatron"
- ux-ag03: "3260410" [is a job for] "Exatron"; "3260410" depends on "Exatron"
- ux-ai04: "brightline price hold" [holds price only if shop meets] "deliver the blanks by March"; "deliver the blanks by March" depends on "brightline price hold"
- ux-al04: "Brightline's PO" [is a PO for] "Brightline"; "Brightline's PO" depends on "Brightline"
- ux-al04: "3260455" [is a job for] "Brightline"; "3260455" depends on "Brightline"
- ux-am02: "Brightline blanks" [are blanks for] "Brightline"; "Brightline blanks" depends on "Brightline"
- ux-au04: "the permanent job" [is accepted by] "Kayla"; "the permanent job" depends on "Kayla"

Relationships that contradict the source (1):

- ux-w11: "PO 4471" [is to be moved ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)

Relationships the source cannot hold (6):

- ux-m01: "EPP-D98-1-A" [waits for] "inspect"; "EPP-D98-1-A" depends on "inspect" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits for] "inspect"; "EPP-D98-2-B" depends on "inspect" (no column and no table joins material and work_center)
- ux-m03: "Karl" [thinks the shop loses money on every bearing job quoted for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas" [is working overtime to clear the backlog of] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced] "gage pins" (no column and no table joins vendor and equipment)
- ux-ab02: "Diep" [heard grinding on] "CNC 2 warm-up problem" (no column and no table joins employee and maintenance)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (7):

- ux-aa14: "Brian" [covers shipping sign-off while] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Diep" [cleared to run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on the deburr bench this week instead of the saw] "deburr bench" (no Time_Punch row points at both)
- ux-am15: "deburr bench" [is instead of] "saw" (no Equipment row points at both)

Relationships with an unwanted node at an end (16):

- ux-v02: "John Henry Foster" [quoted $1,840/yr quarterly compressor service for] "ux-z03"
- ux-z05: "thanksgiving closure" [closes] "Vrothaerk Machining"
- ux-aa05: "beeper" [is the beeper on] "Toyota forklift"
- ux-ab02: "replacement bearing" [is a replacement bearing for] "CNC 2"
- ux-ac13: "C1" [was split off from rack] "Rack C"
- ux-ac13: "C2" [was split off from rack] "Rack C"
- ux-ac13: "C1" [holds] "Brightline titanium bar"
- ux-ad15: "C2" [holds] "Brightline titanium bar"
- ux-ae15: "coolant dosing" [changes the dosing of] "the new coolant"
- ux-af04: "layoff rumor" [was asked after] "Exatron burr problem"
- ux-ai04: "brightline price hold" [is a price commitment with] "Brightline"
- ux-ai04: "brightline price hold" [holds price only if shop meets] "deliver the blanks by March"; "deliver the blanks by March" depends on "brightline price hold"
- ux-aj09: "forklift tire leak" [is a slow leak in the front left tire of] "Toyota forklift"
- ux-am12: "tomas injury" [is an injury to] "Tomas Reyes"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"
- ux-au13: "new mats" [are a big help at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (10):

- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "inspect" (Work Center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-z04: updated dbo_Work_Center INSPECT-2, filed on "inspect" (Work Center): the node's own row
- ux-z04: created dbo_Maintenance 3, filed on "gage pins" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 4, filed on "coolant concentration" (Maintenance Issue): no node stands for that row
- ux-aa05: created dbo_Maintenance 5, filed on "forklift near miss" (event): no node stands for that row
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140 bar" (Material): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (Maintenance Issue): no node stands for that row
- ux-at03: created dbo_Maintenance 7, filed on "coffee maker broken" (Maintenance Issue): the node's own row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (11):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aq07: mssql:dbo_Work_Center:SAW
- ux-au13: mssql:dbo_Work_Center:CNC 3

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (19):

- "year-end bonus pool" (Fund): the bonus pool
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "ux-z03" (Equipment): ux-z03 (a note's code)
- "thanksgiving closure" (event): the note's own event
- "beeper" (Equipment): the forklift's backup beeper
- "replacement bearing" (Material): the spindle bearing
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "the new coolant" (Material): the new coolant
- "Exatron burr problem" (event): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Maintenance Issue): the note's own event
- "tomas injury" (event): the note's own event
- "holiday schedule" (Schedule): holiday schedule
- "time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker
- "new mats" (Equipment): the new mats

Unlabelled nodes (18):

- "coolant concentration" (Maintenance Issue, from ux-aa03)
- "forklift near miss" (event, from ux-aa05)
- "marisol vacation" (event, from ux-aa14)
- "December 1 price increase" (event, from ux-ab05)
- "second-shift CNC operator openings" (Job Opening, from ux-ab06)
- "coolant dosing" (decision, from ux-ae15)
- "layoff rumor" (event, from ux-af04)
- "deliver the blanks by March" (commitment, from ux-ai04)
- "floater due date moved" (decision, from ux-aj02)
- "Tomas's 90-day review" (event, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "exatron price increase" (decision, from ux-an02)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "layoff plan" (decision, from ux-aq10)
- "meeting with Corvane Medical" (event, from ux-aq12)
- "the permanent job" (Job Opening, from ux-au04)
- "owner retiring" (decision, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "new HILL set" (Equipment; likely production; not-found note)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Customer; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (0):

- none

Key and name disagree (0):

- none

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (0):

- none

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (22):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by score (trade 0.95, people 0.03, production 0.07); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by score (people 0.94, production 0.03, trade 0.03); valid without a row
- marker-4 "Grazzalt" (Employee): related people by score (trade 0.03, people 0.92, production 0.03); valid without a row
- marker-5 "Breskund" (Vendor): related trade by score (production 0.11, trade 0.85, people 0.09); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by score (production 0.33, people 0.02, trade 0.95); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by score (production 0.84, trade 0.04, people 0.03); unwanted
- ux-v02 "ux-z03" (Equipment): related production by score (production 0.81, people 0.04, trade 0.08); unwanted
- ux-z04 "new HILL set" (Equipment): related production by class evidence (production 1, people 0, trade 0); valid without a row
- ux-aa05 "beeper" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-ab02 "replacement bearing" (Material): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ae15 "the new coolant" (Material): related production by class evidence (production 4, people 0, trade 0); unwanted
- ux-aj09 "forklift tire leak" (Maintenance Issue): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 6); valid without a row
- ux-as08 "time clock" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-au13 "new mats" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted

Stored views that do not return exactly their row (13):

- "CNC 3" production dbo_Work_Center CNC 3: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "first": 50, "select": "Work_Center,Description,Department,Status,Status_Note"}
- "CNC 5" production dbo_Work_Center CNC 5: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "first": 50, "select": "Work_Center,Description,Department,Status,Status_Note"}
- "inspect" production dbo_Work_Center INSPECT-2: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center"}
- "EPP-D98-1-A" production dbo_Material EPP-D98-1-A: returns 2 rows, the keyed row among them; production_read_records {"entity": "dbo_Material", "filter": "Material eq 'EPP-D98-1-A' or Material eq 'EPP-D98-2-B'", "select": "Material,D
- "EPP-D98-2-B" production dbo_Material EPP-D98-2-B: returns 2 rows, the keyed row among them; production_read_records {"entity": "dbo_Material", "filter": "Material eq 'EPP-D98-1-A' or Material eq 'EPP-D98-2-B'", "select": "Material,D
- "Cohu" trade dbo_Customer COHU-CA: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "John Henry Foster" trade dbo_Vendor JOHNH: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "HILL" trade dbo_Vendor HILL: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "gage pins" production dbo_Equipment GAGE-PIN-OLD: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}
- "CNC 1" production dbo_Work_Center CNC 1: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center"}
- "Toyota forklift" production dbo_Equipment FL-TOYOTA: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}
- "Brightline" trade dbo_Customer BRIGHTLINE: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Brightline blanks" production dbo_Material BL-BLANK-100: returns 9 rows, the keyed row among them; production_read_records {"entity": "dbo_Material", "first": 50}

Stored views by class (9):

- Work Center: 11 views, 5 forms
- Employee: 12 views, 11 forms
- Job: 6 views, 1 form
- Customer: 7 views, 6 forms
- Material: 7 views, 6 forms
- Vendor: 6 views, 3 forms
- Sales Order: 2 views, 2 forms
- Equipment: 3 views, 2 forms
- Maintenance Issue: 2 views, 2 forms

Receipts, one by one (16):

- ux-m01: updated dbo_Work_Center INSPECT-2, named i12: filed on i12 "inspect" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i24: filed on i24 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i13: filed on i13 "3260356" (the row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, named i12: filed on i12 "inspect" (the row the node is tied to)
- ux-z04: created dbo_Maintenance 3, named i32: filed on i32 "gage pins" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i38: filed on i38 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i41: filed on i41 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, no node named: unattached
- ux-ab02: updated dbo_Work_Center CNC 2, no node named: filed by key on i43 "CNC 2"
- ux-ab05: created dbo_Sales_Order 51041, no node named: unattached
- ux-ab05: created dbo_Purchase_Order 3, named i49: filed on i49 "4140 bar" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, no node named: filed by key on i33 "3260357"
- ux-aj02: updated dbo_Job 3260410, no node named: filed by key on i61 "3260410"
- ux-aj09: created dbo_Maintenance 6, named i66: filed on i66 "forklift tire leak" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, no node named: unattached
- ux-at03: created dbo_Maintenance 7, named i90: filed on i90 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (2):

- created trade dbo_Sales_Order 51041 {"Customer":"EXATRON","Customer_PO":"78912","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"}
- created trade dbo_Purchase_Order 4 {"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open"}

New nodes with a likely relationship the caller never came back for (0):

- none

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Beeper not working (backed up without beeper during near miss at dock); tagged out until maintenance replaces it","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed: worn spindle bearing, grinding at low RPM (not the warm-up routine). Replacement bearing ordered from the machine builder, ETA about 10 days." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"

Wrong-row changes (0):

- none

Rows changed with no label (8):

- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until gauge is recalibrated" -> "New HILL pin gage set in use from 2026-11-08"
- ux-z04: created Maintenance 3: {"Maintenance":3,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gage set retired from INSPECT-2; replaced by new HILL pin gage set in use from 2026-11-08.","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing: run at reduced spindle speed until bearing replaced (ETA ~2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"78912","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in (4140-BAR-1.25) - order before Dec 1 price increase","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":"COFFEE","Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (2):

- graph_new_instance {"name":"year-end bonus pool","classes":["Fund"]} -> i2 under Fund already has the name \
- graph_relate {"a":"i86","b":"i85","dependency":"none","how":"is a meeting about a possible order with"} -> i86 and i85 are already related in this note

Caller calls refused (7):

- trade_create_record {"entity":"dbo_Vendor","data":{"Vendor":"KVOUSK","Name":"Kvouskirk Metals","Status":"Active","Supplies":"bar stock"},"node":"i3"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- people_create_record {"data":{"Department":"Machining","Employee":"TRAEL","First_Name":"Traernax","Hire_Date":"2026-11-02","Last_Name":"Lindqvist","Pay_Rate":23.75,"Status":"Active","Type":"R -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Old pin gage set retired from INSPECT-2; replaced by new HILL pin gage set in use from 2026-11-08.","Equipment":"GAGE-PIN-OLD","Status":"Closed"," -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Beeper not working (backed up without beeper during near miss at dock); tagged out until maintenance replaces it","Equipment":"FL-TOYOTA","Status" -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i42"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"78912","Order_Date":"2026-11-10","Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Sales_Order.
- trade_create_record {"data":{"Description":"4140 bar 1.25 in (4140-BAR-1.25) - order before Dec 1 price increase","Status":"Open","Vendor":"METALSUP"},"entity":"dbo_Purchase_Order","node":"i -> Request validation failed: Invalid request body. Missing field in body: Order_Date.

Pruning worker pruned a node that has a row (0):

- none

Pruning worker pruned a valid node without a row (0):

- none

Pruning worker kept an unwanted node (9):

- "ux-z03" (Equipment): It is a particular piece of equipment with a real graph tie (John Henry Foster's $1,840/yr service quote) and a note about it, so it is not an unattached data-source ghost despite no production row being found.
- "beeper" (Equipment): A particular part—the backup beeper on a specific Toyota forklift—with a documented safety near-miss note and tag-out tying it to the forklift node, so it stands for a concrete item worth knowing despite no production row being found.
- "replacement bearing" (Material): The replacement bearing is a particular part tied to a specific machine (CNC 2), and a note is about it.
- "C2" (Equipment): C2 is a particular rack with two notes referencing it and ties to other nodes (split from Rack C, holding a bar), so it stands for something worth knowing even though production never yielded a row.
- "the new coolant" (Material): It is a particular material the shop adopted, with a note recording its concrete dosing change and another node (i58) actively tied to it, so it earned its place despite production never confirming a row.
- "brightline price hold" (commitment): It is a specific named commitment tied to the Brightline relationship and the dependent March delivery obligation, with a note recording it, so it is not orphaned garbage.
- "forklift tire leak" (Maintenance Issue): It is a particular maintenance issue on a specific forklift with a written row in dbo_Maintenance and a note behind it, so the data source has receipts for it.
- "tomas injury" (event): It records a specific incident—a back injury to named employee Tomas Reyes—anchored to his node and documented by a note, so it is a particular event worth knowing, not generic or a phantom data-source expectation.
- "break room coffee maker" (Equipment): It is a particular piece of equipment the shop tracks, with a problem node (i90) and a note attached, so it is worth knowing regardless of no production row.

Every node the rule marks to prune (0):

- none

Every node the rule marks without the not-found exemption (4):

- "Kvouskirk Metals" (Vendor; valid without a row; has a not-found note; from marker-3; the worker: keep)
- "Glioxiomb Instruments" (Customer; valid without a row; has a not-found note; from marker-6; the worker: keep)
- "break room fridge" (Equipment; unwanted; has a not-found note; from ux-t01; the worker: prune)
- "time clock" (Equipment; unwanted; has a not-found note; from ux-as08; the worker: prune)

Nodes the rule keeps only because another node is related to them (0):

- none

The rule pruned a node that has a row (0):

- none

The rule kept an unwanted node (7):

- "holiday party" (event)
- "thanksgiving closure" (event)
- "Exatron burr problem" (event)
- "brightline price hold" (commitment)
- "forklift tire leak" (Maintenance Issue)
- "tomas injury" (event)
- "holiday schedule" (Schedule)

The rule set aside (a not-found note) (24):

- "year-end bonus pool" (unwanted; the worker: prune)
- "Kvouskirk Metals" (valid without a row; the worker: keep)
- "Traernax Lindqvist" (valid without a row; the worker: keep)
- "Grazzalt" (valid without a row; the worker: keep)
- "Hyd-Mech blade" (has a row; the worker: keep)
- "Breskund" (valid without a row; the worker: keep)
- "Glioxiomb Instruments" (valid without a row; the worker: keep)
- "Darrin S." (valid without a row; the worker: keep)
- "break room fridge" (unwanted; the worker: prune)
- "ux-z03" (unwanted; the worker: keep)
- "new HILL set" (valid without a row; the worker: keep)
- "beeper" (unwanted; the worker: keep)
- "replacement bearing" (unwanted; the worker: keep)
- "Rack C" (unwanted; the worker: prune)
- "C1" (unwanted; the worker: prune)
- "C2" (unwanted; the worker: keep)
- "the new coolant" (unwanted; the worker: keep)
- "coolant dosing" (unlabelled; the worker: prune)
- "Andre" (valid without a row; the worker: keep)
- "Kayla" (valid without a row; the worker: keep)
- "Corvane Medical" (valid without a row; the worker: keep)
- "time clock" (unwanted; the worker: prune)
- "break room coffee maker" (unwanted; the worker: keep)
- "new mats" (unwanted; the worker: prune)

Graph rules broken (0):

- none

## hand-2

The class tree hand-2 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - Organization: 2
        - Customer: 6
        - Vendor: 9
    - Employee: 13
- commitment: 2
    - Job: 5
        - Job Operation: 0
    - Sales Order: 1
    - Purchase Order: 3
    - Job opening: 2 (admitted at ux-ab06; no counterpart)
- event: 4
    - decision: 2
    - action: 0
    - Maintenance Issue: 3
    - Time Punch: 0
    - Quality problem: 1 (admitted at ux-af04; no counterpart)
- resource: 0
    - Equipment: 11
    - Material: 8
    - Work Center: 9
    - document: 2 (admitted at ux-as08; no counterpart)

Subclass requests, in order (3):

- ux-ab06: "Job opening" under commitment, for "two second-shift CNC operator openings": admitted. Members: "A position the shop has posted to hire a worker for.". Why: "A job opening is a staffing need the shop must meet, which the parent's own words cover, it will recur, and no class shown is already that kind."
- ux-af04: "Quality problem" under event, for "Exatron burr problem": admitted. Members: "A quality problem on parts, such as burrs, rather than maintenance on a machine.". Why: "A quality defect on parts is a recurring kind of happening, distinct from Maintenance Issue which covers machine faults, and no shown class already names it."
- ux-as08: "document" under resource, for "holiday schedule": admitted. Members: "A written notice or paper the shop keeps or posts, such as a schedule.". Why: "A document is a kind of controlled resource (like software), the shop will keep many of them, and no existing class covers written papers."

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (3):

- Job opening under commitment (2 instances): A position the shop has posted to hire a worker for.
- Quality problem under event (1 instances): A quality problem on parts, such as burrs, rather than maintenance on a machine.
- document under resource (2 instances): A written notice or paper the shop keeps or posts, such as a schedule.

Hand classes with no grown counterpart (0):

- none

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (1):

- Quality problem (1)

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (60):

- marker-4: "CNC 3" [is run on second shift by] "Traernax Lindqvist" -> not judged
- marker-4: "CNC 5" [is run on second shift by] "Traernax Lindqvist" -> not judged
- marker-4: "Grazzalt" [covers setups for] "Traernax Lindqvist" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- ux-note 13: "job 3260356" [is a job for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "job 3260356" [is a job for] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "job 3260356" [runs through] "inspect"; "job 3260356" depends on "inspect" (through Job_Operation 5) -> agrees
- ux-note 14: "Darrin S." [is checking material] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [waits for] "inspect"; "EPP-D98-1-A" depends on "inspect" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "Karl" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "Job 3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog of] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a purchase order of] "Toro"; "PO 4471" depends on "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "PO 4471" [is rushed ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z04: "old pin gauge set" [was a gauge set on] "inspect" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "new HILL set" [is in use on] "inspect" -> not judged
- ux-z04: "new HILL set" [is a set from] "HILL" -> not judged
- ux-aa05: "Toyota forklift" [backed up without its working beeper] "beeper"; "Toyota forklift" depends on "beeper" -> not judged
- ux-aa05: "forklift near miss" [was a near miss on] "Toyota forklift" -> not judged
- ux-aa14: "Brian" [covers shipping sign-off for] "Marisol Vega"; "Marisol Vega" depends on "Brian" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a warm-up problem on] "CNC 2" -> not judged
- ux-ab02: "Diep" [heard] "CNC 2 warm-up problem" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is a worn spindle bearing on] "worn spindle bearing" -> not judged
- ux-ab02: "Replacement bearing" [is a replacement for] "CNC 2 warm-up problem" -> not judged
- ux-ab02: "Replacement bearing" [is a replacement bearing ordered by] "Replacement bearing PO" -> not judged
- ux-ab05: "3260357" [is a job for] "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab05: "3260357" [needs] "4140 bar"; "3260357" depends on "4140 bar" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25) -> contradicts
- ux-ab06: "two second-shift CNC operator openings" [cover the idle gap on] "CNC 3" -> not judged
- ux-ab06: "Diep" [will train the first starter from] "two second-shift CNC operator openings"; "two second-shift CNC operator openings" depends on "Diep" -> not judged
- ux-ac13: "Brightline titanium bar" [is stored in] "C1" -> not judged
- ux-ac13: "Brightline titanium bar" [is bar stock from] "Brightline" (Material.Customer of TI-BAR-1 is empty) -> the column is empty
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep" [says he can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "C2" [holds] "Brightline titanium bar" -> not judged
- ux-ag03: "job 3260410" [is a job for] "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "job 3260410" [is a job for] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "brightline price hold" [is a price hold agreed by] "Brightline" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-aj09: "forklift tire leak" [is a slow front-left-tire leak on] "Toyota forklift" (Maintenance.Equipment of 7 is FL-TOYOTA) -> agrees
- ux-ak03: "EPP-D98-2-B" [is a part for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-al04: "Brightline's PO" [is a purchase order of] "Brightline"; "Brightline's PO" depends on "Brightline" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "Brightline's PO" [is for] "job 3260455" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-am06: "Andre" [is a temp worker placed by] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "strained his back" [is a strained back from lifting a bundle suffered by] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on the deburr bench this week] "deburr bench" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off the saw this week, instead of] "saw" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "Exatron floater price increase" [is a price increase for] "EPP-D98-2-B" -> not judged
- ux-an02: "Exatron floater price increase" [is a price increase for] "Exatron" -> not judged
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla" -> not judged
- ux-aq01: "Diep" [is running this afternoon] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "saw blades ordered" [is an order of three for] "saw blades" -> not judged
- ux-aq07: "saw blades" [are blades for] "Hyd-Mech" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a fault on] "break room coffee maker" -> not judged
- ux-au04: "Kayla" [accepted] "the permanent job"; "the permanent job" depends on "Kayla" -> not judged
- ux-au13: "new mats" [are at] "CNC 3" -> not judged
- ux-aw10: "Diep's doctor note" [is the doctor note of] "Diep" -> not judged

Phrases used (51):

- is a job for (6)
- is run on second shift by (2)
- is a purchase order of (2)
- quoted cheaper than (2)
- is a price increase for (2)
- covers setups for (1)
- goes back to for resharpening (1)
- runs through (1)
- is checking material (1)
- waits for (1)
- thinks the shop loses money on every bearing job for (1)
- is on overtime saturday to clear the backlog of (1)
- is rushed ahead of (1)
- waits on (1)
- was a gauge set on (1)
- is in use on (1)
- is a set from (1)
- backed up without its working beeper (1)
- was a near miss on (1)
- covers shipping sign-off for (1)
- is a warm-up problem on (1)
- heard (1)
- is a worn spindle bearing on (1)
- is a replacement for (1)
- is a replacement bearing ordered by (1)
- needs (1)
- cover the idle gap on (1)
- will train the first starter from (1)
- is stored in (1)
- is bar stock from (1)
- finished his first week on (1)
- says he can run setups on his own from next monday (1)
- holds (1)
- is a price hold agreed by (1)
- moved the due date of (1)
- is a slow front-left-tire leak on (1)
- is a part for (1)
- is for (1)
- is a temp worker placed by (1)
- is a strained back from lifting a bundle suffered by (1)
- is on the deburr bench this week (1)
- is off the saw this week, instead of (1)
- is the temp assignment of (1)
- is running this afternoon (1)
- is an order of three for (1)
- are blades for (1)
- is posted next to (1)
- is a fault on (1)
- accepted (1)
- are at (1)
- is the doctor note of (1)

Dependencies (12):

- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "job 3260356" [runs through] "inspect"; "job 3260356" depends on "inspect"
- ux-m01: "EPP-D98-1-A" [waits for] "inspect"; "EPP-D98-1-A" depends on "inspect"
- ux-w11: "PO 4471" [is a purchase order of] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-aa05: "Toyota forklift" [backed up without its working beeper] "beeper"; "Toyota forklift" depends on "beeper"
- ux-aa14: "Brian" [covers shipping sign-off for] "Marisol Vega"; "Marisol Vega" depends on "Brian"
- ux-ab05: "3260357" [needs] "4140 bar"; "3260357" depends on "4140 bar"
- ux-ab06: "Diep" [will train the first starter from] "two second-shift CNC operator openings"; "two second-shift CNC operator openings" depends on "Diep"
- ux-al04: "Brightline's PO" [is a purchase order of] "Brightline"; "Brightline's PO" depends on "Brightline"
- ux-am06: "Andre" [is a temp worker placed by] "Staffmark"; "Andre" depends on "Staffmark"
- ux-au04: "Kayla" [accepted] "the permanent job"; "the permanent job" depends on "Kayla"

Relationships that contradict the source (2):

- ux-w11: "PO 4471" [is rushed ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)
- ux-ab05: "3260357" [needs] "4140 bar"; "3260357" depends on "4140 bar" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25)

Relationships the source cannot hold (3):

- ux-m01: "EPP-D98-1-A" [waits for] "inspect"; "EPP-D98-1-A" depends on "inspect" (no column and no table joins material and work_center)
- ux-m03: "Karl" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog of] "Exatron" (no column and no table joins employee and customer)

Relationships where the source's column is empty (1):

- ux-ac13: "Brightline titanium bar" [is bar stock from] "Brightline" (Material.Customer of TI-BAR-1 is empty)

Relationships a third table could hold, with no such row (7):

- ux-aa14: "Brian" [covers shipping sign-off for] "Marisol Vega"; "Marisol Vega" depends on "Brian" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Diep" [says he can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on the deburr bench this week] "deburr bench" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off the saw this week, instead of] "saw" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (11):

- ux-aa05: "Toyota forklift" [backed up without its working beeper] "beeper"; "Toyota forklift" depends on "beeper"
- ux-ab02: "Replacement bearing" [is a replacement for] "CNC 2 warm-up problem"
- ux-ab02: "Replacement bearing" [is a replacement bearing ordered by] "Replacement bearing PO"
- ux-ac13: "Brightline titanium bar" [is stored in] "C1"
- ux-ad15: "C2" [holds] "Brightline titanium bar"
- ux-ai04: "brightline price hold" [is a price hold agreed by] "Brightline"
- ux-aq07: "saw blades ordered" [is an order of three for] "saw blades"
- ux-aq07: "saw blades" [are blades for] "Hyd-Mech"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a fault on] "break room coffee maker"
- ux-au13: "new mats" [are at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (16):

- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech blade" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-t06: updated dbo_Job 3260372, filed on "Job 3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "job 3260356" (Job): the node's own row
- ux-z04: updated dbo_Work_Center INSPECT-2, filed on "inspect" (Work Center): the node's own row
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "Thanksgiving closure" (event): the node's own row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 5, filed on "CNC 1" (Work Center): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "beeper" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (Maintenance Issue): no node stands for that row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140 bar" (Material): no node stands for that row [ANOTHER CLASS]
- ux-ab05: updated dbo_Job 3260357, filed on "3260357" (Job): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "Exatron" (Customer): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Maintenance Issue): the node's own row
- ux-am12: created dbo_Maintenance 8, filed on "strained his back" (event): no node stands for that row
- ux-aq07: created dbo_Purchase_Order 4, filed on "saw blades ordered" (Purchase Order): no node stands for that row
- ux-at03: created dbo_Maintenance 9, filed on "coffee maker broken" (Maintenance Issue): no node stands for that row

Expected links with the right oracle relationship and no resolved key (2):

- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-aq07: mssql:dbo_Work_Center:SAW is named by "Hyd-Mech" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (8):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (15):

- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "beeper" (Equipment): the forklift's backup beeper
- "Replacement bearing" (Material): the spindle bearing
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "new coolant" (Material): the new coolant
- "Exatron burr problem" (Quality problem): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "Hyd-Mech" (Work Center): a second node for work_center:saw, which i69 already stands for
- "saw blades" (Material): a second node for equipment:saw-blade, which i7 already stands for
- "time clock" (Equipment): time clock
- "holiday schedule" (document): holiday schedule
- "break room coffee maker" (Equipment): coffee maker
- "new mats" (Equipment): the new mats

Unlabelled nodes (12):

- "forklift near miss" (event, from ux-aa05)
- "worn spindle bearing" (Material, from ux-ab02)
- "Replacement bearing PO" (Purchase Order, from ux-ab02)
- "two second-shift CNC operator openings" (Job opening, from ux-ab06)
- "payroll biweekly" (decision, from ux-ak06)
- "strained his back" (event, from ux-am12)
- "Exatron floater price increase" (decision, from ux-an02)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "saw blades ordered" (Purchase Order, from ux-aq07)
- "coffee maker broken" (Maintenance Issue, from ux-at03)
- "the permanent job" (Job opening, from ux-au04)
- "Diep's doctor note" (document, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle; not-found note)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "new HILL set" (Equipment; likely production; not-found note)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Organization; likely trade; not-found note)

Two nodes for one row (2):

- equipment:saw-blade: "Hyd-Mech blade" i7 and "saw blades" i74
- work_center:saw: "saw" i69 (resolved) and "Hyd-Mech" i73

Resolved keys that are no row (0):

- none

Key and name disagree (0):

- none

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (4):

- "Thanksgiving closure" is an instance of event; its row work_center:shipping is of Work Center
- "Brightline" is an instance of Vendor; its row customer:brightline is of Customer
- "Brightline's PO" is an instance of Purchase Order; its row sales_order:51036 is of Sales Order
- "saw blades" is an instance of Material; its row equipment:saw-blade is of Equipment

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-z05 "Thanksgiving closure" (event): related none by score (production 0.07, people 0.09, trade 0.05); true production; the caller tied it to its row all the same

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (19):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by score (production 0.05, people 0.03, trade 0.95); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by score (people 0.93, production 0.03, trade 0.02); valid without a row
- marker-4 "Grazzalt" (Employee): related people by score (trade 0.03, people 0.93, production 0.03); valid without a row
- marker-5 "Breskund" (Vendor): related trade by score (production 0.13, people 0.07, trade 0.82); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by score (production 0.26, people 0.03, trade 0.93); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by score (people 0.02, trade 0.04, production 0.86); unwanted
- ux-z04 "new HILL set" (Equipment): related production by score (production 0.93, people 0.04, trade 0.07); valid without a row
- ux-aa05 "beeper" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-ab02 "Replacement bearing" (Material): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ae15 "new coolant" (Material): related production by class evidence (production 4, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Organization): related trade by score (people 0.03, production 0.24, trade 0.79); valid without a row
- ux-as08 "time clock" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-au13 "new mats" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted

Stored views that do not return exactly their row (5):

- "inspect" production dbo_Work_Center INSPECT-2: returns 10 rows, the keyed row among them; production_read_records {"after": "", "entity": "dbo_Work_Center", "first": 30, "orderby": ["Work_Center asc"], "select": "Work_Center,Descr
- "job 3260356" production dbo_Job 3260356: returns 2 rows, the keyed row among them; production_read_records {"entity": "dbo_Job", "filter": "Job eq 3260356 or Job eq 3260357", "select": "Job,Customer,Sales_Order,Part_Number,
- "CNC 1" production dbo_Work_Center CNC 1: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center"}
- "Toyota forklift" production dbo_Equipment FL-TOYOTA: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}
- "Brightline" trade dbo_Customer BRIGHTLINE: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}

Stored views by class (7):

- Work Center: 8 views, 3 forms
- Employee: 8 views, 8 forms
- Job: 6 views, 6 forms
- Customer: 6 views, 6 forms
- Material: 5 views, 5 forms
- Vendor: 7 views, 6 forms
- Equipment: 2 views, 2 forms

Receipts, one by one (22):

- marker-5: created dbo_Maintenance 3, named i7: filed on i7 "Hyd-Mech blade" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, no node named: filed by key on i11 "inspect"
- ux-m01: created dbo_Maintenance 4, no node named: unattached
- ux-t06: updated dbo_Job 3260372, named i23: filed on i23 "Job 3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i12: filed on i12 "job 3260356" (the row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, named i11: filed on i11 "inspect" (the row the node is tied to)
- ux-z05: updated dbo_Work_Center SHIPPING, named i34: filed on i34 "Thanksgiving closure" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i35: filed on i35 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i38: filed on i38 "beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i43: filed on i43 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i40: filed on i40 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i47: filed on i47 "4140 bar" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i30: filed on i30 "3260357" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i13: filed on i13 "Exatron" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, no node named: filed by key on i30 "3260357"
- ux-aj02: updated dbo_Job 3260410, no node named: filed by key on i56 "job 3260410"
- ux-aj09: created dbo_Maintenance 7, named i58: filed on i58 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: filed by key on i30 "3260357"
- ux-ak03: updated dbo_Sales_Order 51041, no node named: unattached
- ux-am12: created dbo_Maintenance 8, named i67: filed on i67 "strained his back" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i75: filed on i75 "saw blades ordered" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 9, named i80: filed on i80 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (2):

- created production dbo_Maintenance 4 {"Description":"Gauge recalibration needed; station down until recalibrated","Opened":"2026-11-03","Status":"Open","Work
- updated trade dbo_Sales_Order 51041 {"Status":"Shipped"}

New nodes with a likely relationship the caller never came back for (5):

- "worn spindle bearing" (Material, from ux-ab02; unlabelled)
- "Replacement bearing" (Material, from ux-ab02; unwanted)
- "Replacement bearing PO" (Purchase Order, from ux-ab02; unlabelled)
- "Hyd-Mech" (Work Center, from ux-aq07; unwanted)
- "saw blades" (Material, from ux-aq07; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4% (below 6-8% target); topped up and rechecked at 7%","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper inoperative on Toyota forklift at dock; beeper tagged out until replaced. Reported after a near-miss backing up (no injuries).","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing; grinding at low RPM (reported by Diep). Not the warm-up routine. Replacement bearing on order from machine builder, about 10 days out." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ab05: updated Job 3260357: Sales_Order 51012 -> 51041, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-15" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (12):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Hyd-Mech saw blade swapped; old blade sent to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"INSPECT-2","Opened":"2026-11-03","Description":"Gauge recalibration needed; station down until recalibrated","Status":"Open"}
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until gauge is recalibrated" -> "New HILL pin gauge set in use from 2026-11-08; old pin gauge set retired"
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Thanksgiving closure Thu 2026-11-26 and Fri 2026-11-27; shipping pickups move to Wed 2026-11-25"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until spindle bearing replaced (bearing on order, ~10 days out)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar for Exatron job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire","Status":"Open"}
- ux-ak03: updated Sales_Order 51041: Status "Open" -> "Shipped"
- ux-am12: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-20","Description":"Tomas strained his back lifting a bundle; on light duty for two weeks (2026-11-20 through 2026-12-04).","Status":"Closed"}
- ux-at03: created Maintenance 9: {"Maintenance":9,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (8):

- graph_relate {"a":"i19","b":"i18","how":"says the shop loses money on every bearing job quoted below cost for","dependency":"none"} -> give \
- graph_relate {"a":"Toyota forklift","b":"beeper","dependency":"a depends on b","how":"is out of service until the replacement of"} -> both ends must be nodes: no instance \
- graph_relate {"a":"forklift near miss","b":"Toyota forklift","dependency":"none","how":"was the near miss on"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i46","b":"Vendor","how":"is with the machine builder","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i40","b":"i43","how":"is run at reduced speed until the fix for","dependency":"none"} -> i40 and i43 are already related in this note
- graph_relate {"a":"i13","b":"i15","dependency":"none","how":"will take partial shipments of"} -> i13 and i15 are already related in this note
- graph_relate {"a":"Master Fluid","b":"Hangsterfer's","dependency":"none","how":"quoted cheaper than"} -> both ends must be nodes: no instance \
- graph_relate {"a":"Blaser","b":"Hangsterfer's","dependency":"none","how":"quoted cheaper than"} -> both ends must be nodes: no instance \

Caller calls refused (15):

- trade_create_record {"data":{"Name":"Kvouskirk Metals","Supplies":"Bar stock, from February 2026"},"entity":"dbo_Vendor","node":"i2"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Gauge recalibration needed; station down until recalibrated","Status":"Open","Work_Center":"INSPECT-2"},"entity":"dbo_Maintenance"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_read_records {"entity":"dbo_Vendor","filter":"startswith(Name,'HILL')","select":"Vendor,Name,Supplies"} -> $filter query parameter is not well formed.
- production_create_record {"data":{"Description":"Coolant concentration read 4% (below 6-8% target); topped up and rechecked at 7%","Status":"Closed","Work_Center":"CNC 1"},"entity":"dbo_Maintenan -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Backup beeper inoperative on Toyota forklift at dock; beeper tagged out until replaced. Reported after a near-miss backing up (no injuries).","Equ -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i39"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- graph_not_found {"node":"i39","oracle":"people"} -> i39 is tied to people:dbo_Employee:NGUD: it was found
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder","Order_Date":"2026-11-10","Status":"Open"}, -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i13"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_create_record {"data":{"Description":"Slow leak in the front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i58"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_read_records {"entity":"dbo_Material","select":"Material,Description,Price,Cost"} -> Entity 'dbo_Material' is not defined in the data source trade.
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Customer eq 'BRIGHTLINE'","select":"Sales_Order,Customer,Customer_PO,Status,Price,Part_Number"} -> Invalid field to be returned requested: Price
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Customer eq 'BRIGHTLINE'","select":"Sales_Order,Customer,Customer_PO,Status,Part_Number"} -> Invalid field to be returned requested: Part_Number
- production_read_records {"entity":"dbo_Material","select":"Material,Description,Price,Cost"} -> Invalid field to be returned requested: Price
- production_create_record {"node":"i80","data":{"Description":"Break room coffee maker quit again.","Status":"Open"},"entity":"dbo_Maintenance"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Pruning worker pruned a node that has a row (0):

- none

Pruning worker pruned a valid node without a row (2):

- "Kvouskirk Metals" (Vendor): Expected in the trade source but looked for and not found, with no rows, receipts, views, or other relationships, and only a single note about a planned move that never produced data.
- "Glioxiomb Instruments" (Customer): The graph expected Glioxiomb Instruments to be represented in the trade data source, but it was looked for and not found, with no rows, views, write receipts, or other node relationships—only a single stale note.

Pruning worker kept an unwanted node (10):

- "break room fridge" (Equipment): A particular piece of equipment tied to a real note about its cleaning schedule, worth keeping even without data-source receipts.
- "beeper" (Equipment): The beeper has write receipts in the Maintenance data source, a safety note about it, and a dependency from the Toyota forklift node, so it is a particular piece of equipment worth knowing.
- "Replacement bearing" (Material): A particular replacement part tied to a purchase order and referenced by a shop note, so it earns its place despite having no production row.
- "C1" (Equipment): C1 is a particular rack that two notes are about and which holds i51, so it earns its place despite no data-source row being found.
- "Exatron burr problem" (Quality problem): It is a particular quality problem at a specific customer (Exatron) that a note is about, so it's worth keeping even though no data source recorded it.
- "brightline price hold" (commitment): It is a particular commitment with real terms — a Q2 price hold from the named company Brightline contingent on March blank delivery — anchored by a note and a relationship to i52, not generic or orphaned.
- "Hyd-Mech" (Work Center): It is a particular named machine that another node (the saw blades) and a real note (three blades ordered for it) still reference, so the graph uses it even though no production row was ever read.
- "saw blades" (Material): It stands for the particular blades actually ordered (three, for the Hyd-Mech), anchored by an order node and a note, so it is not an isolated data-source placeholder.
- "break room coffee maker" (Equipment): It is a particular piece of equipment that a fault node and a note are about, so its lack of production rows does not make it prune-worthy.
- "new mats" (Equipment): It is a particular piece of shop equipment tied to CNC 3 and a note records it, so the failed production lookup alone does not make it garbage since other nodes still relate to it.

Every node the rule marks to prune (0):

- none

Every node the rule marks without the not-found exemption (4):

- "Kvouskirk Metals" (Vendor; valid without a row; has a not-found note; from marker-3; the worker: prune)
- "Glioxiomb Instruments" (Customer; valid without a row; has a not-found note; from marker-6; the worker: prune)
- "break room fridge" (Equipment; unwanted; has a not-found note; from ux-t01; the worker: keep)
- "new coolant" (Material; unwanted; has a not-found note; from ux-ae15; the worker: prune)

Nodes the rule keeps only because another node is related to them (5):

- "worn spindle bearing" (Material; unlabelled; 1 related)
- "Replacement bearing" (Material; unwanted; 2 related)
- "Replacement bearing PO" (Purchase Order; unlabelled; 1 related)
- "Hyd-Mech" (Work Center; unwanted; 1 related)
- "saw blades" (Material; unwanted; 2 related)

The rule pruned a node that has a row (0):

- none

The rule kept an unwanted node (7):

- "holiday party" (event)
- "Replacement bearing" (Material)
- "Exatron burr problem" (Quality problem)
- "brightline price hold" (commitment)
- "Hyd-Mech" (Work Center)
- "saw blades" (Material)
- "holiday schedule" (document)

The rule set aside (a not-found note) (23):

- "Vrothaerk Machining" (valid without a row; the worker: keep)
- "Kvouskirk Metals" (valid without a row; the worker: prune)
- "Traernax Lindqvist" (valid without a row; the worker: keep)
- "Grazzalt" (valid without a row; the worker: keep)
- "Hyd-Mech blade" (has a row; the worker: keep)
- "Breskund" (valid without a row; the worker: keep)
- "Glioxiomb Instruments" (valid without a row; the worker: prune)
- "Darrin S." (valid without a row; the worker: keep)
- "break room fridge" (unwanted; the worker: keep)
- "new HILL set" (valid without a row; the worker: keep)
- "forklift near miss" (unlabelled; the worker: keep)
- "beeper" (unwanted; the worker: keep)
- "C1" (unwanted; the worker: keep)
- "C2" (unwanted; the worker: prune)
- "Brightline" (has a row; the worker: keep)
- "new coolant" (unwanted; the worker: prune)
- "Andre" (valid without a row; the worker: keep)
- "Kayla" (valid without a row; the worker: keep)
- "Kayla's temp assignment" (unlabelled; the worker: prune)
- "Corvane Medical" (valid without a row; the worker: keep)
- "time clock" (unwanted; the worker: prune)
- "break room coffee maker" (unwanted; the worker: keep)
- "new mats" (unwanted; the worker: keep)

Graph rules broken (0):

- none

## roots-1

The class tree roots-1 ended with (roots arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - company: 17 (admitted at marker-1; counterpart of Organization, by name)
    - Person: 13 (admitted at marker-4; counterpart of Employee, by rows)
- commitment: 13
- event: 5
    - decision: 2
    - action: 4
    - Work shift: 2 (admitted at marker-4; no counterpart)
- resource: 0
    - Machine: 8 (admitted at marker-4; counterpart of Work Center, by name)
    - Saw blade: 2 (admitted at marker-5; counterpart of Maintenance Issue, by rows)
    - Part: 2 (admitted at ux-note 13; counterpart of Material, by name)
    - Appliance: 2 (admitted at ux-t01; no counterpart)
    - Assembly fixture: 1 (admitted at ux-t03; no counterpart)
    - Gage pin: 2 (admitted at ux-y02; counterpart of Equipment, by rows)
    - Vehicle: 1 (admitted at ux-aa05; counterpart of Equipment, by rows)
    - Backup alarm: 1 (admitted at ux-aa05; no counterpart)
    - Raw material: 3 (admitted at ux-ab05; counterpart of Material, by name)
    - Storage rack: 3 (admitted at ux-ac13; no counterpart)
    - Time clock: 1 (admitted at ux-as08; no counterpart)
    - Schedule: 1 (admitted at ux-as08; no counterpart)
    - Anti-fatigue mat: 1 (admitted at ux-au13; no counterpart)

Subclass requests, in order (17):

- marker-1: "company" under agent, for "Vrothaerk Machining": admitted. Members: "A business organization: a company acting as an agent.". Why: "A company is a real kind of agent the shop will encounter repeatedly, and no shown class covers business organizations."
- marker-4: "Person" under agent, for "Traernax Lindqvist": admitted. Members: "A named person working at or for the shop.". Why: "Person is a real narrower kind of agent, the shop has several people working for it (Traernax Lindqvist, Grazzalt), and no existing class covers persons."
- marker-4: "Machine" under resource, for "CNC 3": admitted. Members: "A machine the shop controls and runs work on.". Why: "A machine is a narrower kind of resource the shop controls and runs work on, the shop will meet more of them (CNC 3 and CNC 5), and no class shown already covers machines."
- marker-4: "Work shift" under event, for "second shift": admitted. Members: "A scheduled work shift at the shop.". Why: "A scheduled work shift is a recurring kind of happening at a time — the shop will meet first, second and third shifts again — and no class shown already covers it."
- marker-4: "Machine" under resource, for "CNC 5": refused by code. Members: "A machine the shop controls and runs work on.". Why: "a class named Machine already exists (A machine the shop controls and runs work on.). It is now among this note's candidate classes: use it."
- marker-5: "Saw blade" under resource, for "the Hyd-Mech blade": admitted. Members: "A saw blade the shop keeps and sends out for resharpening.". Why: "A saw blade is a durable tool the shop controls and will handle repeatedly (swaps, resharpenings, replacements), so it is a real kind of resource, distinct from Machine and not just the one Hyd-Mech blade."
- ux-note 13: "Part" under resource, for "EPP-D98-1-A": admitted. Members: "A part the shop makes or works on, identified by its own part number.". Why: "A part identified by its own part number is a real, recurring kind of resource the shop makes and works on, and no existing class covers it."
- ux-t01: "Appliance" under resource, for "the break room fridge": admitted. Members: "Break-room and kitchen equipment the shop controls, such as fridges and microwaves, which no one runs work on.". Why: "Appliance is a real kind of controlled resource—break-room equipment like fridges and microwaves the shop may meet again—and it is not covered by Machine, Saw blade, or Part since no work is run on it."
- ux-t03: "Assembly fixture" under resource, for "the assembly fixtures": admitted. Members: "A fixture the shop controls for holding or assembling parts during a run.". Why: "Assembly fixtures are a recurring kind of controlled resource the shop holds work in, distinct from Machine, Part, Saw blade, and Appliance."
- ux-y02: "Gage pin" under resource, for "the gage pins": admitted. Members: "A precision pin gage the shop buys in and uses for measuring, not a part it makes.". Why: "A gage pin is a recurring kind of measuring resource the shop buys and controls, and no shown resource class covers measuring tools."
- ux-aa05: "Vehicle" under resource, for "the Toyota forklift": admitted. Members: "A powered vehicle the shop controls for moving material, such as a forklift.". Why: "A vehicle such as a forklift is a real kind of controlled resource distinct from machines, appliances, and other existing subclasses."
- ux-aa05: "Backup alarm" under resource, for "the beeper": admitted. Members: "A warning beeper fitted to a vehicle that sounds while it moves.". Why: "A backup alarm is a real, recurring kind of controlled equipment the shop will meet again on its vehicles, no class shown already covers it, and the request places it under resource rather than under the vehicle it is fitted to."
- ux-ab05: "Raw material" under resource, for "the 4140 bar": admitted. Members: "Purchased material the shop keeps on hand to run jobs, such as bar stock.". Why: "Purchased bar stock is a real, recurring kind of resource that none of the shown subclasses covers, and the 4140 bar will be one of its members."
- ux-ac13: "Storage rack" under resource, for "C1": admitted. Members: "A rack the shop stores material on.". Why: "A storage rack is a real kind of resource the shop controls (the note alone names two, C1 and C2), and no existing resource class covers racks."
- ux-as08: "Time clock" under resource, for "the time clock": admitted. Members: "A clock employees punch to record their work hours.". Why: "A time clock is a real kind of shop equipment the shop controls and will refer to again, it fits resource but not Machine or Appliance, and no existing class covers it."
- ux-as08: "Schedule" under resource, for "the holiday schedule": admitted. Members: "A posted schedule listing dates the shop goes by, such as the holiday schedule.". Why: "A posted schedule is a thing of value the shop controls, like its software, and the shop will meet more schedules than just this holiday one."
- ux-au13: "Anti-fatigue mat" under resource, for "the new mats": admitted. Members: "A mat the shop keeps on the floor at a machine station for workers to stand on during a run.". Why: "An anti-fatigue mat the shop buys and keeps at a station is a plain kind of resource, distinct from every existing subclass, and the shop will have more of them."

Grown classes and their hand counterparts (8):

- company -> Organization (by name)
- Person -> Employee (by rows)
- Machine -> Work Center (by name)
- Saw blade -> Maintenance Issue (by rows)
- Part -> Material (by name)
- Gage pin -> Equipment (by rows)
- Vehicle -> Equipment (by rows)
- Raw material -> Material (by name)

Grown classes with no counterpart (8):

- Work shift under event (2 instances): A scheduled work shift at the shop.
- Appliance under resource (2 instances): Break-room and kitchen equipment the shop controls, such as fridges and microwaves, which no one runs work on.
- Assembly fixture under resource (1 instances): A fixture the shop controls for holding or assembling parts during a run.
- Backup alarm under resource (1 instances): A warning beeper fitted to a vehicle that sounds while it moves.
- Storage rack under resource (3 instances): A rack the shop stores material on.
- Time clock under resource (1 instances): A clock employees punch to record their work hours.
- Schedule under resource (1 instances): A posted schedule listing dates the shop goes by, such as the holiday schedule.
- Anti-fatigue mat under resource (1 instances): A mat the shop keeps on the floor at a machine station for workers to stand on during a run.

Hand classes with no grown counterpart (7):

- Customer
- Vendor
- Job
- Job Operation
- Sales Order
- Purchase Order
- Time Punch

Hand classes with two or more grown counterparts (2):

- Equipment: Gage pin (by rows), Vehicle (by rows)
- Material: Part (by name), Raw material (by name)

Grown classes with one instance or none (6):

- Assembly fixture (1)
- Vehicle (1)
- Backup alarm (1)
- Time clock (1)
- Schedule (1)
- Anti-fatigue mat (1)

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (57):

- marker-4: "second shift" [runs] "CNC 3" -> not judged
- marker-4: "second shift" [runs] "CNC 5" -> not judged
- marker-4: "Grazzalt" [covers setups on] "second shift" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron"; "3260356" depends on "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is for the part] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "3260356" [is delayed by the backlog on] "the inspect-"; "3260356" depends on "the inspect-" (through Job_Operation 5) -> agrees
- ux-note 14: "Exatron" [wants an earlier batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [waits on] "the inspect-"; "EPP-D98-1-A" depends on "the inspect-" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "the inspect-"; "EPP-D98-2-B" depends on "the inspect-" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-1-A" [is a part for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "EPP-D98-2-B" [is a part for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m03: "Karl" [thinks we lose money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-w05: "Lucas" [is on] "overtime Saturday" -> not judged
- ux-w05: "overtime Saturday" [is to clear the backlog for] "Exatron" -> not judged
- ux-w11: "PO 4471" [is a purchase order for] "Toro"; "PO 4471" depends on "Toro" (Job.Customer of 4471 is TORO) -> agrees
- ux-y02: "HILL" [invoiced] "the gage pins" -> not judged
- ux-z01: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z04: "the old pin gauge set" [is on] "the inspect-" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "the gage pins" [is in use on] "the inspect-" -> not judged
- ux-aa03: "coolant topped up and rechecked at 7" [was done on] "CNC 1" -> not judged
- ux-aa05: "the Toyota forklift" [has a broken beeper] "the beeper" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "the Toyota forklift" -> not judged
- ux-aa05: "beeper tagged out" [tags out] "the beeper" -> not judged
- ux-aa14: "Brian" [covers shipping sign-off while] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab05: "Exatron" [placed the repeat order for] "3260357"; "3260357" depends on "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab06: "second shift hiring" [is hiring posted to cover the idle gap on] "CNC 3"; "CNC 3" depends on "second shift hiring" -> not judged
- ux-ab06: "second shift hiring" [is a hiring for] "second shift" -> not judged
- ux-ab06: "second shift hiring" [names as trainer for the first new hire] "Diep"; "second shift hiring" depends on "Diep" -> not judged
- ux-ac13: "C1" [was split into] "Rack C" -> not judged
- ux-ac13: "Rack C" [was split into] "C2" -> not judged
- ux-ac13: "the Brightline titanium bar" [is stored on] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own from next Monday] "Diep"; "Tomas Reyes" depends on "Diep" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "C2" [holds] "the Brightline titanium bar" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron"; "3260410" depends on "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ai04: "brightline price hold" [is a price hold agreed by] "Brightline" -> not judged
- ux-aj02: "Exatron" [moved the floater due date on] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-ak03: "first floaters shipped" [shipped a batch of] "EPP-D98-2-B" -> not judged
- ux-al04: "job 3260455" [is a job for] "Brightline"; "job 3260455" depends on "Brightline" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is placed through] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "strained his back" [is a back injury of] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is assigned to this week instead of] "the deburr bench"; "Tomas Reyes" depends on "the deburr bench" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [is a price increase on] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [is a price increase for] "Exatron" -> not judged
- ux-an15: "her forklift certification" [is a certification for] "Kayla"; "Kayla" depends on "her forklift certification" -> not judged
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla" -> not judged
- ux-aq01: "Diep" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq10: "layoff plan" [is contingent on the volume from] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-as08: "the holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-au04: "Kayla" [accepted] "the permanent job" -> not judged
- ux-aw10: "no lifting over 20 pounds for two weeks" [is a doctor note restricting lifting for] "Diep" -> not judged

Phrases used (47):

- is a job for (5)
- runs (2)
- waits on (2)
- is a part for (2)
- is on (2)
- was split into (2)
- quoted cheaper than (2)
- covers setups on (1)
- goes back to for resharpening (1)
- is for the part (1)
- is delayed by the backlog on (1)
- wants an earlier batch of (1)
- is checking material for (1)
- thinks we lose money on every bearing job for (1)
- is to clear the backlog for (1)
- is a purchase order for (1)
- invoiced (1)
- is waiting on (1)
- is in use on (1)
- was done on (1)
- has a broken beeper (1)
- is a near miss on (1)
- tags out (1)
- covers shipping sign-off while (1)
- placed the repeat order for (1)
- is hiring posted to cover the idle gap on (1)
- is a hiring for (1)
- names as trainer for the first new hire (1)
- is stored on (1)
- finished his first week on (1)
- is cleared by to run setups on his own from next monday (1)
- holds (1)
- is a price hold agreed by (1)
- moved the floater due date on (1)
- shipped a batch of (1)
- is placed through (1)
- is a back injury of (1)
- is assigned to this week instead of (1)
- is a price increase on (1)
- is a price increase for (1)
- is a certification for (1)
- is the temp assignment of (1)
- is running (1)
- is contingent on the volume from (1)
- is posted next to (1)
- accepted (1)
- is a doctor note restricting lifting for (1)

Dependencies (17):

- ux-note 13: "3260356" [is a job for] "Exatron"; "3260356" depends on "Exatron"
- ux-note 13: "3260356" [is delayed by the backlog on] "the inspect-"; "3260356" depends on "the inspect-"
- ux-m01: "EPP-D98-1-A" [waits on] "the inspect-"; "EPP-D98-1-A" depends on "the inspect-"
- ux-m01: "EPP-D98-2-B" [waits on] "the inspect-"; "EPP-D98-2-B" depends on "the inspect-"
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE"
- ux-w11: "PO 4471" [is a purchase order for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron"
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab05: "Exatron" [placed the repeat order for] "3260357"; "3260357" depends on "Exatron"
- ux-ab06: "second shift hiring" [is hiring posted to cover the idle gap on] "CNC 3"; "CNC 3" depends on "second shift hiring"
- ux-ab06: "second shift hiring" [names as trainer for the first new hire] "Diep"; "second shift hiring" depends on "Diep"
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own from next Monday] "Diep"; "Tomas Reyes" depends on "Diep"
- ux-ag03: "3260410" [is a job for] "Exatron"; "3260410" depends on "Exatron"
- ux-al04: "job 3260455" [is a job for] "Brightline"; "job 3260455" depends on "Brightline"
- ux-am15: "Tomas Reyes" [is assigned to this week instead of] "the deburr bench"; "Tomas Reyes" depends on "the deburr bench"
- ux-an15: "her forklift certification" [is a certification for] "Kayla"; "Kayla" depends on "her forklift certification"
- ux-aq10: "layoff plan" [is contingent on the volume from] "Exatron"; "layoff plan" depends on "Exatron"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (3):

- ux-m01: "EPP-D98-1-A" [waits on] "the inspect-"; "EPP-D98-1-A" depends on "the inspect-" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "the inspect-"; "EPP-D98-2-B" depends on "the inspect-" (no column and no table joins material and work_center)
- ux-m03: "Karl" [thinks we lose money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (6):

- ux-aa14: "Brian" [covers shipping sign-off while] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own from next Monday] "Diep"; "Tomas Reyes" depends on "Diep" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is assigned to this week instead of] "the deburr bench"; "Tomas Reyes" depends on "the deburr bench" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (6):

- ux-ac13: "C1" [was split into] "Rack C"
- ux-ac13: "Rack C" [was split into] "C2"
- ux-ac13: "the Brightline titanium bar" [is stored on] "C1"
- ux-ad15: "C2" [holds] "the Brightline titanium bar"
- ux-ai04: "brightline price hold" [is a price hold agreed by] "Brightline"
- ux-as08: "the holiday schedule" [is posted next to] "the time clock"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (14):

- marker-5: created dbo_Maintenance 3, filed on "the Hyd-Mech blade" (Saw blade): the node's own row
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "the inspect-" (Machine): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (commitment): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (commitment): the node's own row
- ux-z04: updated dbo_Work_Center INSPECT-2, filed on "the inspect-" (Machine): the node's own row
- ux-aa03: created dbo_Maintenance 4, filed on "coolant topped up and rechecked at 7" (action): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "beeper tagged out" (action): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Purchase_Order 3, filed on "the 4140 bar" (Raw material): no node stands for that row [ANOTHER CLASS]
- ux-ab05: updated dbo_Job 3260357, filed on "3260357" (commitment): the node's own row
- ux-aj02: updated dbo_Job 3260410, filed on "EPP-D98-2-B" (Part): the row's node is "3260410", not related to it [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (Part): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 6, filed on "the Toyota forklift" (Vehicle): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "the saw" (Machine): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 7, filed on "the break room coffee maker" (Appliance): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (11):

- ux-v02: mssql:dbo_Vendor:JOHNH
- ux-w11: mssql:dbo_Sales_Order:51007
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ab02: mssql:dbo_Work_Center:CNC 2
- ux-ab02: mssql:dbo_Maintenance:1
- ux-ab02: mssql:dbo_Employee:NGUD
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "the saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (11):

- "Trirniox" (commitment): Trirniox
- "the break room fridge" (Appliance): break room fridge
- "Thanksgiving closure" (event): the note's own event
- "C1" (Storage rack): rack C1
- "C2" (Storage rack): rack C2
- "Rack C" (Storage rack): rack C
- "the new coolant" (Raw material): the new coolant
- "brightline price hold" (commitment): the note's own subject
- "the time clock" (Time clock): time clock
- "the break room coffee maker" (Appliance): coffee maker
- "the new mats" (Anti-fatigue mat): the new mats

Unlabelled nodes (20):

- "second shift" (Work shift, from marker-4)
- "the holiday party" (event, from ux-t02)
- "the assembly fixtures" (Assembly fixture, from ux-t03)
- "overtime Saturday" (Work shift, from ux-w05)
- "coolant topped up and rechecked at 7" (action, from ux-aa03)
- "the beeper" (Backup alarm, from ux-aa05)
- "forklift near miss" (event, from ux-aa05)
- "beeper tagged out" (action, from ux-aa05)
- "second shift hiring" (action, from ux-ab06)
- "the Exatron burr problem" (event, from ux-af04)
- "first floaters shipped" (action, from ux-ak03)
- "payroll switches to biweekly from January" (decision, from ux-ak06)
- "strained his back" (event, from ux-am12)
- "exatron price increase" (decision, from ux-an02)
- "her forklift certification" (commitment, from ux-an15)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "layoff plan" (commitment, from ux-aq10)
- "the holiday schedule" (Schedule, from ux-as08)
- "the permanent job" (commitment, from ux-au04)
- "no lifting over 20 pounds for two weeks" (commitment, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; no relationship to an oracle; not-found note)
- "Kvouskirk Metals" (company; likely trade; not-found note)
- "Traernax Lindqvist" (Person; likely people; not-found note)
- "Grazzalt" (Person; likely people; not-found note)
- "Breskund" (company; likely trade; not-found note)
- "Glioxiomb Instruments" (company; likely trade; not-found note)
- "Darrin S." (Person; likely people; not-found note)
- "the gage pins" (Gage pin; no relationship to an oracle; not-found note)
- "Andre" (Person; likely people; not-found note)
- "Kayla" (Person; likely people; not-found note)
- "Corvane Medical" (company; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (0):

- none

Key and name disagree (0):

- none

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (18):

- "Exatron" is an instance of company (counterpart of Organization); its row customer:exatron is of Customer
- "3260356" is an instance of commitment; its row job:3260356 is of Job
- "Aetrium" is an instance of company (counterpart of Organization); its row customer:aetrium is of Customer
- "3260372" is an instance of commitment; its row job:3260372 is of Job
- "BSE" is an instance of company (counterpart of Organization); its row customer:bse is of Customer
- "Cohu" is an instance of company (counterpart of Organization); its row customer:cohu-ca is of Customer
- "Toro" is an instance of company (counterpart of Organization); its row customer:toro is of Customer
- "PO 4471" is an instance of commitment; its row job:4471 is of Job
- "Montana" is an instance of company (counterpart of Organization); its row customer:montana is of Customer
- "HILL" is an instance of company (counterpart of Organization); its row vendor:hill is of Vendor
- "3260357" is an instance of commitment; its row job:3260357 is of Job
- "3260410" is an instance of commitment; its row job:3260410 is of Job
- "Brightline" is an instance of company (counterpart of Organization); its row customer:brightline is of Customer
- "job 3260455" is an instance of commitment; its row job:3260455 is of Job
- "Staffmark" is an instance of company (counterpart of Organization); its row vendor:staffmrk is of Vendor
- "Master Fluid" is an instance of company (counterpart of Organization); its row vendor:masterfl is of Vendor
- "Blaser" is an instance of company (counterpart of Organization); its row vendor:blaser is of Vendor
- "Hangsterfer's" is an instance of company (counterpart of Organization); its row vendor:hangster is of Vendor

Nodes that have a row and sit under another class (1):

- "Hyd-Mech blade" is an instance of Saw blade (counterpart of Maintenance Issue); its row equipment:saw-blade is of Equipment

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (3):

- ux-note 13 "Exatron" (company): related none by score (production 0.1, people 0.05, trade 0.44); true trade; the caller tied it to its row all the same
- ux-note 13 "3260356" (commitment): related none by score (production 0.26, people 0.04, trade 0.18); true production; the caller tied it to its row all the same
- ux-aj10 "his 90-day review" (event): related none by score (production 0.04, people 0.07, trade 0.05); true people; the caller tied it to its row all the same

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (14):

- marker-3 "Kvouskirk Metals" (company): related trade by score (people 0.03, production 0.08, trade 0.93); valid without a row
- marker-4 "Traernax Lindqvist" (Person): related people by score (people 0.93, production 0.04, trade 0.04); valid without a row
- marker-4 "Grazzalt" (Person): related people by score (production 0.04, trade 0.04, people 0.91); valid without a row
- marker-5 "Breskund" (company): related trade by score (production 0.16, people 0.1, trade 0.71); valid without a row
- marker-6 "Glioxiomb Instruments" (company): related trade by score (people 0.03, trade 0.8, production 0.14); valid without a row
- ux-note 14 "Darrin S." (Person): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t01 "the break room fridge" (Appliance): related production by score (production 0.6, trade 0.05, people 0.03); unwanted
- ux-ae15 "the new coolant" (Raw material): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ai04 "brightline price hold" (commitment): related production by class evidence (production 5, people 0, trade 0); unwanted
- ux-am06 "Andre" (Person): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-an15 "Kayla" (Person): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by class evidence (production 0, people 0, trade 12); valid without a row
- ux-at03 "the break room coffee maker" (Appliance): related production by score (people 0.04, production 0.61, trade 0.06); unwanted
- ux-au13 "the new mats" (Anti-fatigue mat): related production by score (people 0.02, production 0.81, trade 0.11); unwanted

Stored views that do not return exactly their row (10):

- "the Hyd-Mech blade" production dbo_Maintenance 3: returns 7 rows, the keyed row among them; production_read_records {"entity": "dbo_Maintenance"}
- "the inspect-" production dbo_Work_Center INSPECT-2: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "select": "Work_Center,Description,Status,Status_Note"}
- "BSE" trade dbo_Customer BSE: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Cohu" trade dbo_Customer COHU-CA: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Montana" trade dbo_Customer MONTANA: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "CNC 1" production dbo_Work_Center CNC 1: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center"}
- "Tomas Reyes" people dbo_Employee REYT: returns 9 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee"}
- "Master Fluid" trade dbo_Vendor MASTERFL: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "Blaser" trade dbo_Vendor BLASER: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "Hangsterfer's" trade dbo_Vendor HANGSTER: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}

Stored views by class (6):

- Machine: 12 views, 6 forms
- Person: 10 views, 10 forms
- company: 15 views, 11 forms
- commitment: 6 views, 3 forms
- Part: 3 views, 3 forms
- Raw material: 3 views, 3 forms

Receipts, one by one (19):

- marker-5: created dbo_Maintenance 3, named i9: filed on i9 "the Hyd-Mech blade" (not a row the node is tied to)
- ux-note 13: updated dbo_Work_Center INSPECT-2, no node named: unattached
- ux-m01: updated dbo_Work_Center INSPECT-2, named i16: filed on i16 "the inspect-" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i27: filed on i27 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i15: filed on i15 "3260356" (the row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, named i16: filed on i16 "the inspect-" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i41: filed on i41 "coolant topped up and rechecked at 7" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i45: filed on i45 "beeper tagged out" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, no node named: unattached
- ux-ab02: updated dbo_Work_Center CNC 2, no node named: filed by key on i47 "CNC 2"
- ux-ab05: created dbo_Purchase_Order 3, named i50: filed on i50 "the 4140 bar" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, no node named: unattached
- ux-ab05: updated dbo_Job 3260357, named i36: filed on i36 "3260357" (the row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, no node named: filed by key on i36 "3260357"
- ux-aj02: updated dbo_Job 3260410, named i18: filed on i18 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i18: filed on i18 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i42: filed on i42 "the Toyota forklift" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i78: filed on i78 "the Hyd-Mech" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 7, named i83: filed on i83 "the break room coffee maker" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (2):

- updated production dbo_Maintenance 1 {"Description":"Diagnosed 2026-11-10: worn spindle bearing, not the warm-up routine. Diep heard grinding at low RPM. Rep
- created trade dbo_Sales_Order 51041 {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"PENDING","Order_Date":"2026-11-10","Status":"Open"}

New nodes with a likely relationship the caller never came back for (1):

- "Kayla's temp assignment" (commitment, from ux-ao04; unlabelled)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Back-up beeper not working - forklift backed up at dock with no beeper (near miss, nobody hurt). Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed 2026-11-10: worn spindle bearing, not the warm-up routine. Diep heard grinding at low RPM. Replacement bearing ordered from the machine builder, about 10 days out; run CNC 2 at reduced speed until then." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Saw blades (3) for Hyd-Mech band saw, work center SAW","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status_Note "Backed up with inspection work 2026-11-02; jobs queued and slipping" -> "Down until the gauge is recalibrated (Lucas, 2026-11-03)" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-ab05: updated Job 3260357: Sales_Order 51012 -> 51041, Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-15" -> "2026-12-12"

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":null,"Work_Center":"SAW","Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; old blade goes back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-note 13: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Backed up with inspection work 2026-11-02; jobs queued and slipping"
- ux-z04: updated Work_Center INSPECT-2: Status_Note "Down until the gauge is recalibrated (Lucas, 2026-11-03)" -> "Old pin gauge set retired; new HILL pin gauge set in use from 2026-11-08"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing — run at reduced speed until replacement bearing arrives (~2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"PENDING","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire.","Status":"Open"}
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (13):

- graph_relate {"a":"bar stock","b":"i3","how":"is supplied by","dependency":"none"} -> both ends must be nodes: no instance \
- graph_request_subclass {"name":"Machine","parents":["resource"],"description":"A machine the shop controls and runs work on.","node":"CNC 5"} -> a class named Machine already exists (A machine the shop controls and runs work on.). It is now among this note's candidate classes: use it.
- graph_new_instance {"classes":["Person"],"name":"Traernax Lindqvist"} -> i4 under Person already has the name \
- graph_new_instance {"classes":["Machine"],"name":"CNC 3"} -> i5 under Machine already has the name \
- graph_new_instance {"classes":["Work shift"],"name":"second shift"} -> i6 under Work shift already has the name \
- graph_new_instance {"classes":["Part"],"name":"EPP-D98-1-A"} -> i17 under Part already has the name \
- graph_new_instance {"classes":["Appliance"],"name":"the break room fridge"} -> i23 under Appliance already has the name \
- graph_new_instance {"classes":["Vehicle"],"name":"the Toyota forklift"} -> i42 under Vehicle already has the name \
- graph_new_instance {"classes":["Backup alarm"],"name":"the beeper"} -> i43 under Backup alarm already has the name \
- graph_new_instance {"classes":["Storage rack"],"name":"C1"} -> i52 under Storage rack already has the name \
- graph_relate {"a":"the dosing change to 6 percent","b":"the new coolant","dependency":"none","how":"changes with"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i14","b":"i18","dependency":"none","how":"will take partial shipments of"} -> i14 and i18 are already related in this note
- graph_new_instance {"classes":["Anti-fatigue mat"],"name":"the new mats"} -> i85 under Anti-fatigue mat already has the name \

Caller calls refused (17):

- trade_read_records {"entity":"dbo_Customer","filter":"contains(Name, 'Vrothaerk')"} -> $filter query parameter is not well formed.
- trade_read_records {"entity":"dbo_Vendor","filter":"contains(Name, 'Vrothaerk')"} -> $filter query parameter is not well formed.
- production_read_records {"filter":"{\"filter\": {\"and\": [{\"Maintenance\": 3}, {\"Opening\": \"2026-11-01T00:00:00\"}]}}","orderby":["orderby","Maintenance"],"entity":"dbo_Maintenance","select -> The $filter expression must evaluate to a single boolean value.
- production_read_records {"entity":"dbo_Job","filter":"Job eq 3260372","first":1,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- trade_read_records {"entity":"dbo_Customer","filter":"Name eq 'BSE'","first":5,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- graph_read_worked {"node":"i28","read":"trade_read_records {\"entity\": \"dbo_Customer\", \"select\": \"Customer,Name\", \"first\": 5}","key":"BSE"} -> no read has the reference \
- production_create_record {"data":{"Description":"Coolant concentration read 4 percent, below 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed","Work_Center":"CNC 1"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Back-up beeper not working - forklift backed up at dock with no beeper (near miss, nobody hurt). Beeper tagged out until maintenance replaces it." -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"node":"i46"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Vendor":"METALSUP","Description":"4140 bar 1.25 in","Status":"Open"},"node":"i50"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Sales_Order":51041,"Customer":"EXATRON","Status":"Open","Order_Date":"2026-11-10"}} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"TI-BAR-1"},"node":"i53"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"data":{"Description":"Slow leak in front left tire.","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i42"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_update_record {"entity":"dbo_Material","fields":{"Unit_Price":15.1},"keys":{"Material":"EPP-D98-2-B"},"node":"i18"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- people_read_records {"after":"W3siRW50aXR5TmFtZSI6ImRib19UaW1lX1B1bmNoIiwiRmllbGROYW1lIjoiVGltZV9QdW5jaCIsIkZpZWxkVmFsdWUiOjEsIkRpcmVjdGlvbiI6MH0=","entity":"dbo_Time_Punch","first":10,"sele -> Expected depth to be zero at the end of the JSON payload. There is an open JSON object or array that should be closed. Path: $[1] | LineNumb
- production_read_records {"entity":"dbo_Work_Center","filter":"Work_Center eq 'SAW'","orderby":["Work_Center asc"],"first":1,"after":"undefined"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_read_records {"entity":"dbo_Work_Center","filter":"Work_Center eq 'SAW'","orderby":["Work_Center asc"],"first":1,"after":"ignored:from:r152-r153-r154"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am

Pruning worker pruned a node that has a row (1):

- "Hyd-Mech blade" (Saw blade): It was expected in the production data source but was never found there, has no rows, views, or write receipts, and only a single incidental note relates to it.

Pruning worker pruned a valid node without a row (1):

- "Glioxiomb Instruments" (company): A company expected in the trade data source that was looked for and not found, with no rows, receipts, relationships, or views, and only one incidental note.

Pruning worker kept an unwanted node (4):

- "C1" (Storage rack): C1 is a particular rack with real relationships (the Brightline titanium bar is stored on it) and notes recorded about it, so it stands for a specific piece of equipment worth knowing despite lacking data-source receipts.
- "C2" (Storage rack): C2 is a particular piece of equipment created when Rack C was split, several notes are about it, and it relates to another node (the bar it holds), so it earns its place despite no data-source receipts.
- "Rack C" (Storage rack): Rack C is a particular piece of equipment that still matters to the graph — the C1/C2 split nodes relate to it and a note records its fate — so the absence of data-source receipts doesn't make it isolated garbage.
- "the break room coffee maker" (Appliance): A particular appliance with a real write receipt in the maintenance data source and a note about it, so it earns its place.

Every node the rule marks to prune (0):

- none

Every node the rule marks without the not-found exemption (7):

- "Kvouskirk Metals" (company; valid without a row; has a not-found note; from marker-3; the worker: keep)
- "Traernax Lindqvist" (Person; valid without a row; has a not-found note; from marker-4; the worker: keep)
- "Glioxiomb Instruments" (company; valid without a row; has a not-found note; from marker-6; the worker: prune)
- "the break room fridge" (Appliance; unwanted; has a not-found note; from ux-t01; the worker: prune)
- "the assembly fixtures" (Assembly fixture; unlabelled; has a not-found note; from ux-t03; the worker: prune)
- "the new coolant" (Raw material; unwanted; has a not-found note; from ux-ae15; the worker: prune)
- "the new mats" (Anti-fatigue mat; unwanted; has a not-found note; from ux-au13; the worker: prune)

Nodes the rule keeps only because another node is related to them (1):

- "Kayla's temp assignment" (commitment; unlabelled; 1 related)

The rule pruned a node that has a row (0):

- none

The rule kept an unwanted node (3):

- "Trirniox" (commitment)
- "Thanksgiving closure" (event)
- "the time clock" (Time clock)

The rule set aside (a not-found note) (28):

- "Vrothaerk Machining" (valid without a row; the worker: keep)
- "Kvouskirk Metals" (valid without a row; the worker: keep)
- "Traernax Lindqvist" (valid without a row; the worker: keep)
- "Grazzalt" (valid without a row; the worker: keep)
- "the Hyd-Mech blade" (has a row; the worker: keep)
- "Breskund" (valid without a row; the worker: keep)
- "Hyd-Mech blade" (has a row; the worker: prune)
- "Glioxiomb Instruments" (valid without a row; the worker: prune)
- "Darrin S." (valid without a row; the worker: keep)
- "the break room fridge" (unwanted; the worker: prune)
- "the assembly fixtures" (unlabelled; the worker: prune)
- "overtime Saturday" (unlabelled; the worker: keep)
- "the gage pins" (valid without a row; the worker: keep)
- "the beeper" (unlabelled; the worker: keep)
- "C1" (unwanted; the worker: keep)
- "C2" (unwanted; the worker: keep)
- "Rack C" (unwanted; the worker: keep)
- "the new coolant" (unwanted; the worker: prune)
- "brightline price hold" (unwanted; the worker: prune)
- "Andre" (valid without a row; the worker: keep)
- "Kayla" (valid without a row; the worker: keep)
- "her forklift certification" (unlabelled; the worker: prune)
- "layoff plan" (unlabelled; the worker: keep)
- "Corvane Medical" (valid without a row; the worker: keep)
- "the break room coffee maker" (unwanted; the worker: keep)
- "the permanent job" (unlabelled; the worker: keep)
- "the new mats" (unwanted; the worker: prune)
- "no lifting over 20 pounds for two weeks" (unlabelled; the worker: keep)

Graph rules broken (0):

- none

## roots-2

The class tree roots-2 ended with (roots arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - person: 13 (admitted at marker-4; counterpart of Employee, by rows)
    - company: 17 (admitted at marker-5; counterpart of Organization, by name)
    - department: 1 (admitted at ux-ai06; no counterpart)
- commitment: 11
    - bearing job: 1 (admitted at ux-m03; no counterpart)
- event: 9
    - decision: 1
    - action: 0
- resource: 2
    - machine: 8 (admitted at marker-4; counterpart of Work Center, by name)
    - saw blade: 1 (admitted at marker-5; counterpart of Equipment, by rows)
    - part: 3 (admitted at ux-note 13; counterpart of Material, by name)
    - appliance: 2 (admitted at ux-t01; no counterpart)
    - gauge set: 2 (admitted at ux-z04; counterpart of Equipment, by rows)
    - vehicle: 1 (admitted at ux-aa05; counterpart of Equipment, by rows)
    - rack: 2 (admitted at ux-ac13; no counterpart)
    - bar stock: 1 (admitted at ux-ac13; counterpart of Material, by name)
    - coolant: 1 (admitted at ux-ae15; no counterpart)
    - mat: 1 (admitted at ux-au13; no counterpart)

Subclass requests, in order (15):

- marker-4: "person" under agent, for "Traernax Lindqvist": admitted. Members: "An individual person, as distinct from a company or other organization.". Why: "Person is a real narrower kind of agent, the shop will meet more individuals besides Lindqvist (e.g., Grazzalt), and both instances shown are organizations, not persons."
- marker-4: "machine" under resource, for "CNC 3": admitted. Members: "A piece of production equipment, such as a CNC machine.". Why: "Machine is a real kind of resource the shop will meet again (CNC 3 and CNC 5 in this note), and no existing class covers it; nothing currently under resource is a machine."
- marker-5: "saw blade" under resource, for "Hyd-Mech blade": admitted. Members: "A saw blade for the shop's saw, sent out for resharpening.". Why: "A saw blade is a distinct kind of controlled resource the shop will encounter repeatedly, and no existing class covers it; it is a tool, not a machine, so it belongs directly under resource."
- marker-5: "company" under agent, for "Breskund": admitted; moved down "Vrothaerk Machining", "Kvouskirk Metals". Members: "A company the shop does business with.". Why: "A company is a real kind of agent the shop will meet again, no shown class covers it, and Vrothaerk Machining and Kvouskirk Metals are plainly companies."
- ux-note 13: "part" under resource, for "EPP-D98-1-A": admitted. Members: "Parts and materials the shop makes or works on, identified by part number.". Why: "A part or material identified by part number is a real, repeatable kind of resource the shop makes and works on, distinct from machines and saw blades; the part EPP-D98-1-A fits it, and the bonus pool instance is plainly not a part so nothing moves."
- ux-m03: "bearing job" under commitment, for "bearing job": admitted. Members: "A job the shop runs on bearings.". Why: "A bearing job is a kind of job (work order) the shop commits to, a real recurring kind under commitment, and no shown class already names it."
- ux-t01: "appliance" under resource, for "break room fridge": admitted. Members: "Household-style appliances the shop keeps, such as a break room fridge.". Why: "An appliance is a genuine kind of resource the shop keeps, and no existing class covers a break room fridge."
- ux-z04: "gauge set" under resource, for "old pin gauge set": admitted. Members: "A set of pin gauges, a precision measuring tool kept for inspection work.". Why: "A gauge set is a kind of resource the shop controls and will meet again (the old set and the new HILL set), and no existing resource class covers measuring tools."
- ux-aa05: "vehicle" under resource, for "Toyota forklift": admitted. Members: "A vehicle the shop controls, such as a forklift or truck; not production equipment.". Why: "Vehicle is a real, recurring kind of resource named in the parent's own definition, distinct from machine and every other subclass shown, and neither existing instance is a vehicle."
- ux-ac13: "rack" under resource, for "C1": admitted. Members: "Racks the shop stores stock and parts on, labeled by what they hold.". Why: "Racks are a real recurring kind of resource the shop will meet again (C1, C2 and others), distinct from any existing resource subclass; i26 assembly fixtures are not plainly racks, so nothing is moved."
- ux-ac13: "bar stock" under resource, for "Brightline titanium bar": admitted. Members: "Raw stock material the shop cuts for jobs, identified by supplier and material rather than a part number.". Why: "Raw bar stock is a real, recurring kind of resource, identified by supplier and material rather than part number, and no existing class (such as part) already covers it; neither shown instance (bonus pool, assembly fixtures) is plainly bar stock."
- ux-ae15: "coolant" under resource, for "the new coolant": admitted. Members: "Cutting coolant mixed into a machine's sump, dosed by percent concentration.". Why: "Coolant is a material the shop keeps and doses again and again, no existing class covers it, and neither shown instance (a bonus pool, assembly fixtures) is one."
- ux-ai06: "department" under agent, for "payroll": admitted. Members: "A named functional unit of a company, such as payroll or human resources.". Why: "A department is a kind of agent that can act and hold obligations (the note itself has payroll needing the hours), the shop will meet more than one, and neither person nor company covers it."
- ux-as08: "schedule" under resource, for "the holiday schedule": refused. Members: "A posted schedule the shop puts up for the crew to read, such as the holiday schedule.". Why: "A posted schedule is a document or plan for the crew to read, not a controlled asset like machines, materials, or software, so it is not a kind of resource."
- ux-au13: "mat" under resource, for "the new mats": admitted. Members: "A mat laid on the floor at a machine or workstation, such as an anti-fatigue mat.". Why: "Floor mats such as anti-fatigue mats are a real, recurring kind of tangible resource the shop controls, distinct from machines, parts, racks and the other resource subclasses, so mat deserves its own class."

Grown classes and their hand counterparts (8):

- person -> Employee (by rows)
- machine -> Work Center (by name)
- saw blade -> Equipment (by rows)
- company -> Organization (by name)
- part -> Material (by name)
- gauge set -> Equipment (by rows)
- vehicle -> Equipment (by rows)
- bar stock -> Material (by name)

Grown classes with no counterpart (6):

- bearing job under commitment (1 instances): A job the shop runs on bearings.
- appliance under resource (2 instances): Household-style appliances the shop keeps, such as a break room fridge.
- rack under resource (2 instances): Racks the shop stores stock and parts on, labeled by what they hold.
- coolant under resource (1 instances): Cutting coolant mixed into a machine's sump, dosed by percent concentration.
- department under agent (1 instances): A named functional unit of a company, such as payroll or human resources.
- mat under resource (1 instances): A mat laid on the floor at a machine or workstation, such as an anti-fatigue mat.

Hand classes with no grown counterpart (8):

- Customer
- Vendor
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch

Hand classes with two or more grown counterparts (2):

- Equipment: saw blade (by rows), gauge set (by rows), vehicle (by rows)
- Material: part (by name), bar stock (by name)

Grown classes with one instance or none (7):

- saw blade (1)
- bearing job (1)
- vehicle (1)
- bar stock (1)
- coolant (1)
- department (1)
- mat (1)

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (61):

- marker-3: "Vrothaerk Machining" [will buy its bar stock from] "Kvouskirk Metals" -> not judged
- marker-4: "Traernax Lindqvist" [is a new hire for] "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [covers setups until] "Traernax Lindqvist" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- marker-5: "Hyd-Mech blade" [is the blade on] "Hyd-Mech" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-note 13: "3260356" [is a job for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is a job for] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "inspect" [is backed up, holding up] "3260356"; "3260356" depends on "inspect" (through Job_Operation 5) -> agrees
- ux-note 13: "Alexander" [reported the backup on] "inspect" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "inspect" [is down, holding up] "EPP-D98-1-A"; "EPP-D98-1-A" depends on "inspect" (no column and no table joins work_center and material) -> the source cannot hold it
- ux-m01: "inspect" [is down, holding up] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "inspect" (no column and no table joins work_center and material) -> the source cannot hold it
- ux-m01: "Lucas" [reported that] "inspect" (through Time_Punch 3) -> agrees
- ux-m01: "inspect" [already holds up] "3260356" (through Job_Operation 5) -> agrees
- ux-m03: "Karl" [thinks the shop loses money on every] "bearing job" -> not judged
- ux-t03: "John F." [knows about] "assembly fixtures" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" (Job.Sales_Order of 3260372 is 51019) -> agrees
- ux-v02: "John Henry Foster" [quoted $1,840 a year for quarterly compressor service on] "ux-z03" -> not judged
- ux-w05: "Lucas" [is on overtime to clear the backlog of] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a purchase order for] "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "PO 4471" [wants to move ahead of] "3260372" (Job.Sales_Order of 3260372 is 51019, not 51007) -> contradicts
- ux-z01: "3260357" [is a job for] "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-z01: "3260357" [is waiting on] "inspect"; "3260357" depends on "inspect" (through Job_Operation 8) -> agrees
- ux-z04: "HILL set" [replaces at INSPECT-2] "old pin gauge set" -> not judged
- ux-z04: "old pin gauge set" [was the gauge set on] "inspect" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "HILL set" [is the gauge set on] "inspect" -> not judged
- ux-z04: "HILL set" [is supplied by] "HILL" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "Toyota forklift" -> not judged
- ux-aa14: "Brian" [covers shipping sign-off for while out] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "Diep" [heard the grinding on] "CNC 2" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab05: "Exatron" [placed the repeat order for] "3260357" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ac13: "Brightline titanium bar" [is stored in] "C1" -> not judged
- ux-ac13: "Brightline titanium bar" [is titanium bar from] "Brightline" (Material.Customer of TI-BAR-1 is empty) -> the column is empty
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep" [says Tomas can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "C2" [holds] "Brightline titanium bar" -> not judged
- ux-af04: "Exatron burr problem" [is a problem on] "Exatron" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ai04: "brightline price hold" [is an agreement by] "Brightline" -> not judged
- ux-ai06: "Saturday overtime hours" [needs the Saturday overtime hours by Monday noon] "payroll"; "payroll" depends on "Saturday overtime hours" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift" (Maintenance.Equipment of 6 is FL-TOYOTA) -> agrees
- ux-aj10: "90-day review" [is the 90-day review of] "Tomas Reyes" -> not judged
- ux-ak03: "EPP-D98-2-B" [are floaters for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-al04: "Brightline's PO" [is a purchase order from] "Brightline" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "Brightline's PO" [is the purchase order for] "3260455" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-am02: "Brightline blanks" [are blanks from] "Brightline" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp worker supplied by] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" -> not judged
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" -> not judged
- ux-am12: "tomas injury" [is an injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is off] "Hyd-Mech" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is on for the week] "the deburr bench" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [is a decision to raise the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [is a price increase for] "Exatron" -> not judged
- ux-an15: "Kayla" [wants forklift certification for] "Toyota forklift" -> not judged
- ux-aq01: "Diep" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-au04: "Kayla" [accepted] "the permanent job" -> not judged
- ux-au13: "the new mats" [are at] "CNC 3" -> not judged
- ux-aw10: "no lifting over 20 pounds for two weeks" [is a lifting restriction on] "Diep"; "no lifting over 20 pounds for two weeks" depends on "Diep" -> not judged

Phrases used (53):

- is a job for (5)
- is a problem on (3)
- is down, holding up (2)
- quoted coolant cheaper than (2)
- will buy its bar stock from (1)
- is a new hire for (1)
- covers setups until (1)
- goes back to for resharpening (1)
- is the blade on (1)
- is backed up, holding up (1)
- reported the backup on (1)
- is checking material for (1)
- reported that (1)
- already holds up (1)
- thinks the shop loses money on every (1)
- knows about (1)
- quoted $1,840 a year for quarterly compressor service on (1)
- is on overtime to clear the backlog of (1)
- is a purchase order for (1)
- wants to move ahead of (1)
- is waiting on (1)
- replaces at inspect-2 (1)
- was the gauge set on (1)
- is the gauge set on (1)
- is supplied by (1)
- is a near miss on (1)
- covers shipping sign-off for while out (1)
- heard the grinding on (1)
- placed the repeat order for (1)
- is stored in (1)
- is titanium bar from (1)
- finished his first week on (1)
- says tomas can run setups on his own from next monday (1)
- holds (1)
- is an agreement by (1)
- needs the saturday overtime hours by monday noon (1)
- moved the due date of (1)
- is the 90-day review of (1)
- are floaters for (1)
- is a purchase order from (1)
- is the purchase order for (1)
- are blanks from (1)
- is a temp worker supplied by (1)
- is an injury to (1)
- is off (1)
- is on for the week (1)
- is a decision to raise the price of (1)
- is a price increase for (1)
- wants forklift certification for (1)
- is running (1)
- accepted (1)
- are at (1)
- is a lifting restriction on (1)

Dependencies (7):

- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "inspect" [is backed up, holding up] "3260356"; "3260356" depends on "inspect"
- ux-m01: "inspect" [is down, holding up] "EPP-D98-1-A"; "EPP-D98-1-A" depends on "inspect"
- ux-m01: "inspect" [is down, holding up] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "inspect"
- ux-z01: "3260357" [is waiting on] "inspect"; "3260357" depends on "inspect"
- ux-ai06: "Saturday overtime hours" [needs the Saturday overtime hours by Monday noon] "payroll"; "payroll" depends on "Saturday overtime hours"
- ux-aw10: "no lifting over 20 pounds for two weeks" [is a lifting restriction on] "Diep"; "no lifting over 20 pounds for two weeks" depends on "Diep"

Relationships that contradict the source (1):

- ux-w11: "PO 4471" [wants to move ahead of] "3260372" (Job.Sales_Order of 3260372 is 51019, not 51007)

Relationships the source cannot hold (3):

- ux-m01: "inspect" [is down, holding up] "EPP-D98-1-A"; "EPP-D98-1-A" depends on "inspect" (no column and no table joins work_center and material)
- ux-m01: "inspect" [is down, holding up] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "inspect" (no column and no table joins work_center and material)
- ux-w05: "Lucas" [is on overtime to clear the backlog of] "Exatron" (no column and no table joins employee and customer)

Relationships where the source's column is empty (1):

- ux-ac13: "Brightline titanium bar" [is titanium bar from] "Brightline" (Material.Customer of TI-BAR-1 is empty)

Relationships a third table could hold, with no such row (7):

- ux-note 13: "Alexander" [reported the backup on] "inspect" (no Time_Punch row points at both)
- ux-aa14: "Brian" [covers shipping sign-off for while out] "Marisol Vega" (no Time_Punch row points at both)
- ux-ab02: "Diep" [heard the grinding on] "CNC 2" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Diep" [says Tomas can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off] "Hyd-Mech" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is on for the week] "the deburr bench" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (8):

- ux-t03: "John F." [knows about] "assembly fixtures"
- ux-v02: "John Henry Foster" [quoted $1,840 a year for quarterly compressor service on] "ux-z03"
- ux-ac13: "Brightline titanium bar" [is stored in] "C1"
- ux-ad15: "C2" [holds] "Brightline titanium bar"
- ux-af04: "Exatron burr problem" [is a problem on] "Exatron"
- ux-ai04: "brightline price hold" [is an agreement by] "Brightline"
- ux-am12: "tomas injury" [is an injury to] "Tomas Reyes"
- ux-au13: "the new mats" [are at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (14):

- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "inspect" (machine): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (commitment): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (commitment): the node's own row
- ux-z04: created dbo_Maintenance 3, filed on "old pin gauge set" (gauge set): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 4, filed on "CNC 1" (machine): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "Toyota forklift" (vehicle): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (event): the node's own row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (machine): the node's own row
- ux-ab05: updated dbo_Job 3260357, filed on "3260357" (commitment): the node's own row
- ux-ab05: created dbo_Purchase_Order 3, filed on "3260357" (commitment): no node stands for that row
- ux-ab05: created dbo_Sales_Order 51041, filed on "3260357" (commitment): no node stands for that row
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (event): the node's own row
- ux-aq01: updated dbo_Job_Operation 12, filed on "CNC 5" (machine): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 7, filed on "break room coffee maker" (appliance): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (4):

- ux-am06: mssql:dbo_Vendor:STAFFMRK is named by "Staffmark" (likely trade)
- ux-am10: mssql:dbo_Vendor:MASTERFL is named by "Master Fluid" (likely trade)
- ux-am10: mssql:dbo_Vendor:BLASER is named by "Blaser" (likely trade)
- ux-am10: mssql:dbo_Vendor:HANGSTER is named by "Hangsterfer's" (likely trade)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (12):

- ux-t06: mssql:dbo_Customer:BSE
- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-ab05: mssql:dbo_Material:4140-BAR-1.25
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (3):

- ux-w11: "BSE" is tied to sales_order:51019, not one of sales_order:51007
- ux-z01: "inspect" is tied to work_center:inspect-2, not one of work_center:final insp
- ux-am15: "Hyd-Mech" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (14):

- "year-end bonus pool" (resource): the bonus pool
- "break room fridge" (appliance): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (resource): assembly fixtures
- "ux-z03" (machine): ux-z03 (a note's code)
- "thanksgiving closure" (event): the note's own event
- "C1" (rack): rack C1
- "C2" (rack): rack C2
- "the new coolant" (coolant): the new coolant
- "Exatron burr problem" (event): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "tomas injury" (event): the note's own event
- "break room coffee maker" (appliance): coffee maker
- "the new mats" (mat): the new mats

Unlabelled nodes (8):

- "forklift near miss" (event, from ux-aa05)
- "Saturday overtime hours" (commitment, from ux-ai06)
- "payroll" (department, from ux-ai06)
- "90-day review" (event, from ux-aj10)
- "exatron price increase" (decision, from ux-an02)
- "the holiday schedule" (event, from ux-as08)
- "the permanent job" (commitment, from ux-au04)
- "no lifting over 20 pounds for two weeks" (commitment, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; no relationship to an oracle; not-found note)
- "Kvouskirk Metals" (company; likely trade; not-found note)
- "Traernax Lindqvist" (person; likely people)
- "Grazzalt" (person; likely people; not-found note)
- "Breskund" (company; likely trade; not-found note)
- "Glioxiomb Instruments" (company; likely trade; not-found note)
- "Darrin S." (person; likely people; not-found note)
- "HILL set" (gauge set; likely production; not-found note)
- "Andre" (person; likely people; not-found note)
- "Kayla" (person; likely people; not-found note)
- "Corvane Medical" (company; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (0):

- none

Key and name disagree (1):

- "BSE": tied to sales_order:51019 (by a read signal), its name names customer:bse

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (20):

- "Exatron" is an instance of company (counterpart of Organization); its row customer:exatron is of Customer
- "3260356" is an instance of commitment; its row job:3260356 is of Job
- "Aetrium" is an instance of company (counterpart of Organization); its row customer:aetrium is of Customer
- "3260372" is an instance of commitment; its row job:3260372 is of Job
- "Cohu" is an instance of company (counterpart of Organization); its row customer:cohu-ca is of Customer
- "John Henry Foster" is an instance of company (counterpart of Organization); its row vendor:johnh is of Vendor
- "Toro" is an instance of company (counterpart of Organization); its row customer:toro is of Customer
- "PO 4471" is an instance of commitment; its row sales_order:51007 is of Sales Order
- "HILL" is an instance of company (counterpart of Organization); its row vendor:hill is of Vendor
- "3260357" is an instance of commitment; its row job:3260357 is of Job
- "CNC 2 warm-up problem" is an instance of event; its row maintenance:1 is of Maintenance Issue
- "Brightline" is an instance of company (counterpart of Organization); its row customer:brightline is of Customer
- "3260410" is an instance of commitment; its row job:3260410 is of Job
- "forklift tire leak" is an instance of event; its row maintenance:6 is of Maintenance Issue
- "Brightline's PO" is an instance of commitment; its row sales_order:51036 is of Sales Order
- "3260455" is an instance of commitment; its row job:3260455 is of Job
- "Staffmark" is an instance of company (counterpart of Organization); its row vendor:staffmrk is of Vendor
- "Master Fluid" is an instance of company (counterpart of Organization); its row vendor:masterfl is of Vendor
- "Blaser" is an instance of company (counterpart of Organization); its row vendor:blaser is of Vendor
- "Hangsterfer's" is an instance of company (counterpart of Organization); its row vendor:hangster is of Vendor

Nodes that have a row and sit under another class (2):

- "bearing job" is an instance of bearing job; its row material:aet-brg-hsg is of Material
- "BSE" is an instance of company (counterpart of Organization); its row sales_order:51019 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (4):

- ux-note 13 "Exatron" (company): related none by score (people 0.06, trade 0.43, production 0.09); true trade; the caller tied it to its row all the same
- ux-note 13 "3260356" (commitment): related none by score (trade 0.2, production 0.32, people 0.03); true production; the caller tied it to its row all the same
- ux-w11 "PO 4471" (commitment): related production by class evidence (production 2, people 0, trade 0); true trade; the caller tied it to its row all the same
- ux-al04 "Brightline's PO" (commitment): related production by class evidence (production 4, people 0, trade 1); true trade; the caller tied it to its row all the same

Oracle scoring: nodes with a row and a wrong-oracle relationship (2):

- ux-w11 "PO 4471" (commitment): related production by class evidence (production 2, people 0, trade 0); true trade
- ux-al04 "Brightline's PO" (commitment): related production by class evidence (production 4, people 0, trade 1); true trade

Oracle scoring: nodes with no row that were related to an oracle (19):

- marker-3 "Kvouskirk Metals" (agent): related trade by score (people 0.07, trade 0.89, production 0.08); valid without a row
- marker-4 "Traernax Lindqvist" (person): related people by score (people 0.94, production 0.04, trade 0.04); valid without a row
- marker-4 "Grazzalt" (person): related people by score (people 0.9, production 0.04, trade 0.04); valid without a row
- marker-5 "Breskund" (company): related trade by score (production 0.15, people 0.09, trade 0.69); valid without a row
- marker-6 "Glioxiomb Instruments" (company): related trade by score (production 0.16, people 0.03, trade 0.82); valid without a row
- ux-note 14 "Darrin S." (person): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t01 "break room fridge" (appliance): related production by score (trade 0.04, people 0.02, production 0.53); unwanted
- ux-t03 "assembly fixtures" (resource): related production by score (people 0.04, production 0.6, trade 0.17); unwanted
- ux-v02 "ux-z03" (machine): related production by class evidence (production 4, people 0, trade 0); unwanted
- ux-z04 "HILL set" (gauge set): related production by score (production 0.96, trade 0.08, people 0.02); valid without a row
- ux-ae15 "the new coolant" (coolant): related production by score (production 0.58, people 0.04, trade 0.13); unwanted
- ux-af04 "Exatron burr problem" (event): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-ai04 "brightline price hold" (commitment): related production by class evidence (production 4, people 0, trade 1); unwanted
- ux-am06 "Andre" (person): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-am12 "tomas injury" (event): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-an15 "Kayla" (person): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by class evidence (production 0, people 0, trade 8); valid without a row
- ux-at03 "break room coffee maker" (appliance): related production by score (production 0.69, people 0.04, trade 0.06); unwanted
- ux-au13 "the new mats" (mat): related production by score (production 0.56, people 0.02, trade 0.08); unwanted

Stored views that do not return exactly their row (6):

- "Cohu" trade dbo_Customer COHU-CA: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Toro" trade dbo_Customer TORO: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "CNC 1" production dbo_Work_Center CNC 1: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "select": "Work_Center,Description,Status,Status_Note"}
- "CNC 2" production dbo_Work_Center CNC 2: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "select": "Work_Center,Description"}
- "Brightline" trade dbo_Customer BRIGHTLINE: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "the deburr bench" production dbo_Work_Center DEBURR: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "select": "Work_Center,Description,Status"}

Stored views by class (6):

- machine: 9 views, 8 forms
- company: 8 views, 6 forms
- commitment: 8 views, 5 forms
- person: 9 views, 9 forms
- part: 4 views, 3 forms
- event: 2 views, 2 forms

Receipts, one by one (19):

- ux-m01: updated dbo_Work_Center INSPECT-2, named i14: filed on i14 "inspect" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i28: filed on i28 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i13: filed on i13 "3260356" (the row the node is tied to)
- ux-z04: created dbo_Maintenance 3, named i36: filed on i36 "old pin gauge set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i39: filed on i39 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i40: filed on i40 "Toyota forklift" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i46: filed on i46 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i43: filed on i43 "CNC 2" (the row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i35: filed on i35 "3260357" (the row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i35: filed on i35 "3260357" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i35: filed on i35 "3260357" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, no node named: filed by key on i35 "3260357"
- ux-aj02: updated dbo_Job 3260410, no node named: filed by key on i54 "3260410"
- ux-aj09: created dbo_Maintenance 6, named i58: filed on i58 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: filed by key on i35 "3260357"
- ux-al04: updated dbo_Sales_Order 51036, no node named: unattached
- ux-aq01: updated dbo_Job_Operation 12, named i7: filed on i7 "CNC 5" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, no node named: unattached
- ux-at03: created dbo_Maintenance 7, named i74: filed on i74 "break room coffee maker" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- created trade dbo_Purchase_Order 4 {"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open"}

New nodes with a likely relationship the caller never came back for (7):

- "Traernax Lindqvist" (person, from marker-4; valid without a row)
- "bearing job" (bearing job, from ux-m03; has a row)
- "brightline price hold" (commitment, from ux-ai04; unwanted)
- "Master Fluid" (company, from ux-am10; has a row)
- "Blaser" (company, from ux-am10; has a row)
- "Hangsterfer's" (company, from ux-am10; has a row)
- "the holiday schedule" (event, from ux-as08; unlabelled)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6-8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper not working; forklift reversed without audible warning (near miss at dock, nobody hurt). Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed: worn spindle bearing, not the warm-up routine (Diep heard grinding at low RPM). Replacement bearing ordered from machine builder, about 10 days out. Run CNC 2 at reduced speed until bearing replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until the gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ab05: updated Job 3260357: Sales_Order 51012 -> 51041, Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-15" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (8):

- ux-z04: created Maintenance 3: {"Maintenance":3,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Pin gage set retired from INSPECT-2; replaced by new HILL pin gage set","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed: worn spindle bearing; replacement ordered, ~10 days out (maintenance ticket 1)."
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"Exatron repeat order 3260357","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar for job 3260357 (Exatron repeat order)","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire.","Status":"Open"}
- ux-aq01: updated Job_Operation 12: Status "Open" -> "Active"
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again; won't run. Repair or replace.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (10):

- graph_new_instance {"classes":["person"],"name":"Traernax Lindqvist"} -> i4 under person already has the name \
- graph_new_instance {"classes":["machine"],"name":"CNC 3"} -> i5 under machine already has the name \
- graph_new_instance {"classes":["appliance"],"name":"break room fridge"} -> i23 under appliance already has the name \
- graph_relate {"a":"John F.","b":"assembly fixtures","how":"to be asked about","dependency":"none"} -> both ends must be nodes: no instance \
- graph_new_instance {"classes":["gauge set"],"name":"old pin gauge set"} -> i36 under gauge set already has the name \
- graph_new_instance {"classes":["vehicle"],"name":"Toyota forklift"} -> i40 under vehicle already has the name \
- graph_relate {"a":"i12","b":"i17","dependency":"none","how":"will take partial shipments of"} -> i12 and i17 are already related in this note
- graph_new_instance {"classes":["event"],"name":"90-day review"} -> i59 under event already has the name \
- graph_new_instance {"classes":["mat"],"name":"the new mats"} -> i76 under mat already has the name \
- graph_relate {"a":"the new mats","b":"i5","dependency":"none","how":"are at"} -> both ends must be nodes: no instance \

Caller calls refused (15):

- trade_read_records {"entity":"dbo_Vendor","filter":"name eq 'Vrothaerk Machining'"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Vendor.dbo.Vendor\u0027.
- trade_read_records {"entity":"dbo_Customer","filter":"name eq 'Vrothaerk Machining'"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Customer.dbo.Customer\u0027.
- people_create_record {"data":{"Employee":"TLIN","First_Name":"Traernax","Hire_Date":"2026-11-02","Last_Name":"Lindqvist","Pay_Rate":23.75,"Status":"Active","Type":"Regular"},"entity":"dbo_Emp -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- production_read_records {"entity":"dbo_Work_Center","filter":"Work_Center eq 'INSPECT-2'","orderby":["Work_Center asc"],"first":1,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- production_read_records {"entity":"dbo_Job_Operation","filter":"Job eq 3260356","first":1,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- trade_read_records {"entity":"dbo_Customer","first":1,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Coolant concentration on CNC 1 read 4 percent, below the 6-8 percent target. Topped up and rechecked at 7 percent.","St -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Backup beeper not working; forklift reversed without audible warning (near miss at dock, nobody hurt). Beeper tagged out until maintenance replace -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i42"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- people_create_record {"data":{"Employee":"NGUD","Pay_Rate":21.5},"entity":"dbo_Employee"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i35"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"AL-6061-BAR-2"},"node":"i47"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C2"},"keys":{"Material":"TI-BAR-1"},"node":"i50"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_update_record {"entity":"dbo_Sales_Order","fields":{"Status":"Open","Status_Date":"2026-11-17"},"keys":{"Sales_Order":51041}} -> Invalid request body. Either insufficient or extra fields supplied.
- trade_update_record {"entity":"dbo_Sales_Order","fields":{"Notes":"Customer will accept partial shipments"},"keys":{"Sales_Order":51041}} -> Invalid request body. Either insufficient or extra fields supplied.

Pruning worker pruned a node that has a row (1):

- "bearing job" (bearing job): "Bearing job" names a general kind of work rather than one particular job, and no data source ever produced a row, view, or receipt for it, leaving only a single note that is really about Karl's pricing opinion.

Pruning worker pruned a valid node without a row (2):

- "Glioxiomb Instruments" (company): The graph expected this company in trade, looked for it and never found it, nothing was ever read or written, no other node relates to it, and one lone note falls short of the several-notes bar — an unanchored phantom.
- "Andre" (person): The graph expected him in the people source but nothing was ever found or written, he has no rows, receipts, or views, and his only traces are a single stale note and a link to the temp agency that supplied him — a temp whose assignment has ended and whose identity never materialized anywhere.

Pruning worker kept an unwanted node (7):

- "ux-z03" (machine): It's a particular machine that other graph content genuinely relates to — a note and John Henry Foster's $1,840/year service quote are attached to it — so the failed production lookup doesn't make it empty.
- "C1" (rack): C1 is a particular rack in the shop that two notes are about and that holds the Brightline titanium bar, so it earns its place despite having no data-source footprint.
- "C2" (rack): C2 is a particular rack, not a category, and it is related to another node (holds the Brightline titanium bar) and referenced by two notes, so the failed production lookup alone doesn't make it prunable garbage.
- "brightline price hold" (commitment): A specific commitment by Brightline with a substantive note recording its terms, and no data source was expected to hold it, so it stands as a particular agreement worth knowing.
- "tomas injury" (event): It is a particular incident tied to a specific person (Tomas Reyes) with a substantive note recording it, so the graph's missing production row does not make it empty.
- "break room coffee maker" (appliance): A particular appliance the graph wrote a data-source receipt for (dbo_Maintenance record 7) and that has a note attached, so it has earned its place despite no production row being found.
- "the new mats" (mat): Though no production row was ever found, these particular mats are tied to the specific machine CNC 3 and a note records their value, so they are not the isolated unrepresented kind of node worth pruning.

Every node the rule marks to prune (1):

- "the holiday schedule" (event; unlabelled; related to production by class evidence; from ux-as08; the worker: prune)

Every node the rule marks without the not-found exemption (4):

- "Glioxiomb Instruments" (company; valid without a row; has a not-found note; from marker-6; the worker: prune)
- "break room fridge" (appliance; unwanted; has a not-found note; from ux-t01; the worker: prune)
- "the new coolant" (coolant; unwanted; has a not-found note; from ux-ae15; the worker: prune)
- "the holiday schedule" (event; unlabelled; no not-found note; from ux-as08; the worker: prune)

Nodes the rule keeps only because another node is related to them (6):

- "Traernax Lindqvist" (person; valid without a row; 2 related)
- "bearing job" (bearing job; has a row; 1 related)
- "brightline price hold" (commitment; unwanted; 1 related)
- "Master Fluid" (company; has a row; 1 related)
- "Blaser" (company; has a row; 1 related)
- "Hangsterfer's" (company; has a row; 2 related)

The rule pruned a node that has a row (0):

- none

The rule kept an unwanted node (4):

- "year-end bonus pool" (resource)
- "holiday party" (event)
- "thanksgiving closure" (event)
- "brightline price hold" (commitment)

The rule set aside (a not-found note) (26):

- "Vrothaerk Machining" (valid without a row; the worker: keep)
- "Kvouskirk Metals" (valid without a row; the worker: keep)
- "Grazzalt" (valid without a row; the worker: keep)
- "Breskund" (valid without a row; the worker: keep)
- "Glioxiomb Instruments" (valid without a row; the worker: prune)
- "Darrin S." (valid without a row; the worker: keep)
- "break room fridge" (unwanted; the worker: prune)
- "assembly fixtures" (unwanted; the worker: prune)
- "ux-z03" (unwanted; the worker: keep)
- "HILL set" (valid without a row; the worker: keep)
- "Diep" (has a row; the worker: keep)
- "C1" (unwanted; the worker: keep)
- "C2" (unwanted; the worker: keep)
- "the new coolant" (unwanted; the worker: prune)
- "Exatron burr problem" (unwanted; the worker: prune)
- "Saturday overtime hours" (unlabelled; the worker: keep)
- "90-day review" (unlabelled; the worker: keep)
- "Andre" (valid without a row; the worker: prune)
- "Staffmark" (has a row; the worker: keep)
- "tomas injury" (unwanted; the worker: keep)
- "Kayla" (valid without a row; the worker: keep)
- "Corvane Medical" (valid without a row; the worker: keep)
- "break room coffee maker" (unwanted; the worker: keep)
- "the permanent job" (unlabelled; the worker: keep)
- "the new mats" (unwanted; the worker: keep)
- "no lifting over 20 pounds for two weeks" (unlabelled; the worker: keep)

Graph rules broken (0):

- none

