# Part E: a class review over a batch, on the trees round three grew

## roots-1

The run's own oracle scoring on these nodes: right oracle for 41 of 44 nodes with a row, 0 wrong-oracle relationships.

| | before | signals, repeat 1 | signals, repeat 2 | plain, repeat 1 | plain, repeat 2 | rule, repeat 1 |
|---|--:|--:|--:|--:|--:|--:|
| Classes; with one instance or none, of those not fixed; deepest level | 22; 6 of 16; 2 | 20; 3 of 14; 3 | 22; 5 of 16; 3 | 22; 6 of 16; 2 | 22; 6 of 16; 2 | 17; 0 of 11; 3 |
| Hand classes with a counterpart | 6 of 13 | 9 of 13 | 8 of 13 | 6 of 13 | 6 of 13 | 8 of 13 |
| Hand classes with two or more | 2 | 2 | 0 | 2 | 2 | 0 |
| Classes with no counterpart | 8 | 1 | 8 | 8 | 8 | 3 |
| Nodes with a row: at the counterpart of their row's class / under a subclass of it / above it / at another class | 23 of 42 / 0 / 18 / 1 | 41 of 42 / 0 / 0 / 1 | 39 of 42 / 0 / 2 / 1 | 23 of 42 / 0 / 18 / 1 | 23 of 42 / 0 / 18 / 1 | 35 of 42 / 0 / 6 / 1 |
| Oracle scoring replayed: right oracle for nodes with a row; wrong-oracle relationships | 42 of 44; 0 | 42 of 44; 0 | 42 of 44; 0 | 42 of 44; 0 | 42 of 44; 0 | 42 of 44; 0 |
| Replay decided by class evidence / the stored score / left as the run had it | 44 / 42 / 0 | 36 / 42 / 8 | 38 / 40 / 8 | 44 / 42 / 0 | 44 / 42 / 0 | 44 / 40 / 2 |
| Operations proposed; applied; refused by code | | 6; 6; 0 | 5; 5; 0 | 0; 0; 0 | 0; 0; 0 | 8; 8; 0 |
| Applied: split / merge into one of them / merge into the parent / merge under a new parent / move | | 2 / 0 / 1 / 2 / 1 | 2 / 1 / 1 / 0 / 1 | 0 / 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 / 0 | 1 / 2 / 5 / 0 / 0 |
| Instances whose class changed | | 29 | 25 | 0 | 0 | 20 |
| Hand classes that lost their instances; that lost their counterpart | | 0; 0 | 0; 1 | 0; 0 | 0; 0 | 0; 0 |
| Calls; asked again; usable answer; tokens in / out; cost; seconds | | 2; 1; yes; 6300 / 31152; $0.009777; 143 | 1; 0; yes; 3133 / 14728; $0.003738; 86 | 2; 1; NO; 4758 / 32768; $0.010295; 137 | 2; 1; NO; 4758 / 32768; $0.01516; 150 | 0; 0; yes; 0 / 0; $0; 0 |

The tree before (roots-1):

```
agent 0
    company 17   (counterpart of Organization, by name)
    Person 13   (counterpart of Employee, by rows)
commitment 13
event 5
    decision 2
    action 4
    Work shift 2   (no counterpart)
resource 0
    Machine 8   (counterpart of Work Center, by name)
    Saw blade 2   (counterpart of Maintenance Issue, by rows)
    Part 2   (counterpart of Material, by name)
    Appliance 2   (no counterpart)
    Assembly fixture 1   (no counterpart)
    Gage pin 2   (counterpart of Equipment, by rows)
    Vehicle 1   (counterpart of Equipment, by rows)
    Backup alarm 1   (no counterpart)
    Raw material 3   (counterpart of Material, by name)
    Storage rack 3   (no counterpart)
    Time clock 1   (no counterpart)
    Schedule 1   (no counterpart)
    Anti-fatigue mat 1   (no counterpart)
```

### roots-1, signals, repeat 1

Why, in the reviewer's words: The company class mixes customer and vendor rows from different tables, so it is split, and the commitment jobs from dbo_Job get their own kind. Part and Raw material hold rows of the same table, and Gage pin and Vehicle share dbo_Equipment, so each pair is merged under one kind. The remaining single-member resource classes are merged into resource, since a class with only one member is not a kind the shop meets again.

The tree after:

```
agent 0
    company 6   (counterpart of Organization, by name)
        Customer 7   (made by the review; a hand class)
        Vendor 5   (made by the review; a hand class)
    Person 13   (counterpart of Employee, by rows)
commitment 6
    Production job 6   (made by the review; counterpart of Job, by name)
event 5
    decision 2
    action 4
    Work shift 2   (no counterpart)
resource 10
    Machine 8   (counterpart of Work Center, by name)
    Saw blade 2   (counterpart of Maintenance Issue, by rows)
    Material 0   (made by the review; a hand class)
        Part 2   (counterpart of Material, by name)
        Raw material 3   (counterpart of Material, by name)
    Equipment 0   (made by the review; a hand class)
        Gage pin 2   (counterpart of Equipment, by rows)
        Vehicle 1   (counterpart of Equipment, by rows)
```

Operations, in order (6):

- applied: {"op":"split","class":"company","into":[{"name":"Customer","description":"A company the shop sells work to.","instances":["i14","i21","i28","i29","i31","i33","i60"]},{"name":"Vendor","description":"A company the shop buys goods or labor from.","instances":["i34","i67","i68","i69","i70"]}]}
- applied: {"op":"split","class":"commitment","into":[{"name":"Production job","description":"A shop job with a job number that work is run against.","instances":["i15","i27","i32","i36","i59","i65"]}]}
- applied: {"op":"move","instances":["i2"],"to":"company"}
- applied: {"op":"merge","classes":["Part","Raw material"],"under_new":{"name":"Material","description":"Material items the shop keeps on hand, parts it makes and stock it buys."}}
- applied: {"op":"merge","classes":["Gage pin","Vehicle"],"under_new":{"name":"Equipment","description":"A tool or piece of equipment the shop owns and uses."}}
- applied: {"op":"merge","classes":["Assembly fixture","Backup alarm","Time clock","Schedule","Anti-fatigue mat","Appliance","Storage rack"],"into":"resource"}

Classes with no counterpart (1):

- Work shift under event (2): A scheduled work shift at the shop.

Hand classes with no counterpart (4):

- Job Operation
- Sales Order
- Purchase Order
- Time Punch

Hand classes with two or more counterparts (2):

- Equipment: Gage pin (by rows), Vehicle (by rows), Equipment (by the same class)
- Material: Part (by name), Raw material (by name), Material (by the same class)

Nodes with a row at another class (1):

- "Hyd-Mech blade" is in Saw blade (counterpart of Maintenance Issue); its row equipment:saw-blade is of Equipment

Replay: nodes with a row whose oracle was not related (2):

- ux-note 13 "Exatron" (Customer): related none by the stored score; true trade
- ux-note 13 "3260356" (Production job): related none by the stored score; true production

Replay: nodes with a row and a wrong-oracle relationship (0):

- none

Hand classes that lost their instances (0):

- none

Hand classes that lost their counterpart (0):

- none

### roots-1, signals, repeat 2

Why, in the reviewer's words: Trirniox is an organization misfiled under commitment, so it moves to company. Part and Raw material draw from the same dbo_Material table (one kind, merged), as do Vehicle and Gage pin from dbo_Equipment (merged, since no equipment class exists they sit under resource). Company mixes customer and vendor tables, so those kinds are carved out, and the recurring dbo_Job kind gets its own Job class under commitment; single instances like the beeper, clock, schedule, mats and fixtures stay put because making them kinds of their parent or parts of other things would be wrong.

The tree after:

```
agent 0
    company 6   (counterpart of Organization, by name)
        Customer 7   (made by the review; a hand class)
        Vendor 5   (made by the review; a hand class)
    Person 13   (counterpart of Employee, by rows)
commitment 6
    Job 6   (made by the review; a hand class)
event 5
    decision 2
    action 4
    Work shift 2   (no counterpart)
resource 3
    Machine 8   (counterpart of Work Center, by name)
    Saw blade 2   (counterpart of Maintenance Issue, by rows)
    Part 5   (counterpart of Material, by name)
    Appliance 2   (no counterpart)
    Assembly fixture 1   (no counterpart)
    Backup alarm 1   (no counterpart)
    Storage rack 3   (no counterpart)
    Time clock 1   (no counterpart)
    Schedule 1   (no counterpart)
    Anti-fatigue mat 1   (no counterpart)
```

Operations, in order (5):

- applied: {"op":"move","instances":["i2"],"to":"company"}
- applied: {"op":"merge","classes":["Part","Raw material"],"into":"Part"}
- applied: {"op":"merge","classes":["Vehicle","Gage pin"],"into":"resource"}
- applied: {"op":"split","class":"company","into":[{"name":"Customer","description":"A company the shop sells work or parts to.","instances":["i14","i21","i28","i29","i31","i33","i60"]},{"name":"Vendor","description":"A company the shop buys goods or services from.","instances":["i34","i67","i68","i69","i70"]}]}
- applied: {"op":"split","class":"commitment","into":[{"name":"Job","description":"A production job with a job number that the shop runs to fill an order.","instances":["i15","i27","i32","i36","i59","i65"]}]}

Classes with no counterpart (8):

- Work shift under event (2): A scheduled work shift at the shop.
- Appliance under resource (2): Break-room and kitchen equipment the shop controls, such as fridges and microwaves, which no one runs work on.
- Assembly fixture under resource (1): A fixture the shop controls for holding or assembling parts during a run.
- Backup alarm under resource (1): A warning beeper fitted to a vehicle that sounds while it moves.
- Storage rack under resource (3): A rack the shop stores material on.
- Time clock under resource (1): A clock employees punch to record their work hours.
- Schedule under resource (1): A posted schedule listing dates the shop goes by, such as the holiday schedule.
- Anti-fatigue mat under resource (1): A mat the shop keeps on the floor at a machine station for workers to stand on during a run.

Hand classes with no counterpart (5):

- Job Operation
- Sales Order
- Purchase Order
- Time Punch
- Equipment

Hand classes with two or more counterparts (0):

- none

Nodes with a row at another class (1):

- "Hyd-Mech blade" is in Saw blade (counterpart of Maintenance Issue); its row equipment:saw-blade is of Equipment

Replay: nodes with a row whose oracle was not related (2):

- ux-note 13 "Exatron" (Customer): related none by the stored score; true trade
- ux-note 13 "3260356" (Job): related none by the stored score; true production

Replay: nodes with a row and a wrong-oracle relationship (0):

- none

Hand classes that lost their instances (0):

- none

Hand classes that lost their counterpart (1):

- Equipment

### roots-1, plain, repeat 1

Why, in the reviewer's words: (none)

The tree after:

```
agent 0
    company 17   (counterpart of Organization, by name)
    Person 13   (counterpart of Employee, by rows)
commitment 13
event 5
    decision 2
    action 4
    Work shift 2   (no counterpart)
resource 0
    Machine 8   (counterpart of Work Center, by name)
    Saw blade 2   (counterpart of Maintenance Issue, by rows)
    Part 2   (counterpart of Material, by name)
    Appliance 2   (no counterpart)
    Assembly fixture 1   (no counterpart)
    Gage pin 2   (counterpart of Equipment, by rows)
    Vehicle 1   (counterpart of Equipment, by rows)
    Backup alarm 1   (no counterpart)
    Raw material 3   (counterpart of Material, by name)
    Storage rack 3   (no counterpart)
    Time clock 1   (no counterpart)
    Schedule 1   (no counterpart)
    Anti-fatigue mat 1   (no counterpart)
```

Operations, in order (0):

- none

Classes with no counterpart (8):

- Work shift under event (2): A scheduled work shift at the shop.
- Appliance under resource (2): Break-room and kitchen equipment the shop controls, such as fridges and microwaves, which no one runs work on.
- Assembly fixture under resource (1): A fixture the shop controls for holding or assembling parts during a run.
- Backup alarm under resource (1): A warning beeper fitted to a vehicle that sounds while it moves.
- Storage rack under resource (3): A rack the shop stores material on.
- Time clock under resource (1): A clock employees punch to record their work hours.
- Schedule under resource (1): A posted schedule listing dates the shop goes by, such as the holiday schedule.
- Anti-fatigue mat under resource (1): A mat the shop keeps on the floor at a machine station for workers to stand on during a run.

Hand classes with no counterpart (7):

- Customer
- Vendor
- Job
- Job Operation
- Sales Order
- Purchase Order
- Time Punch

Hand classes with two or more counterparts (2):

- Equipment: Gage pin (by rows), Vehicle (by rows)
- Material: Part (by name), Raw material (by name)

Nodes with a row at another class (1):

- "Hyd-Mech blade" is in Saw blade (counterpart of Maintenance Issue); its row equipment:saw-blade is of Equipment

Replay: nodes with a row whose oracle was not related (2):

- ux-note 13 "Exatron" (company): related none by the stored score; true trade
- ux-note 13 "3260356" (commitment): related none by the stored score; true production

Replay: nodes with a row and a wrong-oracle relationship (0):

- none

Hand classes that lost their instances (0):

- none

Hand classes that lost their counterpart (0):

- none

### roots-1, plain, repeat 2

Why, in the reviewer's words: (none)

The tree after:

```
agent 0
    company 17   (counterpart of Organization, by name)
    Person 13   (counterpart of Employee, by rows)
commitment 13
event 5
    decision 2
    action 4
    Work shift 2   (no counterpart)
resource 0
    Machine 8   (counterpart of Work Center, by name)
    Saw blade 2   (counterpart of Maintenance Issue, by rows)
    Part 2   (counterpart of Material, by name)
    Appliance 2   (no counterpart)
    Assembly fixture 1   (no counterpart)
    Gage pin 2   (counterpart of Equipment, by rows)
    Vehicle 1   (counterpart of Equipment, by rows)
    Backup alarm 1   (no counterpart)
    Raw material 3   (counterpart of Material, by name)
    Storage rack 3   (no counterpart)
    Time clock 1   (no counterpart)
    Schedule 1   (no counterpart)
    Anti-fatigue mat 1   (no counterpart)
```

Operations, in order (0):

- none

Classes with no counterpart (8):

- Work shift under event (2): A scheduled work shift at the shop.
- Appliance under resource (2): Break-room and kitchen equipment the shop controls, such as fridges and microwaves, which no one runs work on.
- Assembly fixture under resource (1): A fixture the shop controls for holding or assembling parts during a run.
- Backup alarm under resource (1): A warning beeper fitted to a vehicle that sounds while it moves.
- Storage rack under resource (3): A rack the shop stores material on.
- Time clock under resource (1): A clock employees punch to record their work hours.
- Schedule under resource (1): A posted schedule listing dates the shop goes by, such as the holiday schedule.
- Anti-fatigue mat under resource (1): A mat the shop keeps on the floor at a machine station for workers to stand on during a run.

Hand classes with no counterpart (7):

- Customer
- Vendor
- Job
- Job Operation
- Sales Order
- Purchase Order
- Time Punch

Hand classes with two or more counterparts (2):

- Equipment: Gage pin (by rows), Vehicle (by rows)
- Material: Part (by name), Raw material (by name)

Nodes with a row at another class (1):

- "Hyd-Mech blade" is in Saw blade (counterpart of Maintenance Issue); its row equipment:saw-blade is of Equipment

Replay: nodes with a row whose oracle was not related (2):

- ux-note 13 "Exatron" (company): related none by the stored score; true trade
- ux-note 13 "3260356" (commitment): related none by the stored score; true production

Replay: nodes with a row and a wrong-oracle relationship (0):

- none

Hand classes that lost their instances (0):

- none

Hand classes that lost their counterpart (0):

- none

### roots-1, rule, repeat 1

Why, in the reviewer's words: the fixed rule

The tree after:

```
agent 0
    company 5   (counterpart of Organization, by name)
        Customer 7   (made by the review; a hand class)
        Vendor 5   (made by the review; a hand class)
    Person 13   (counterpart of Employee, by rows)
commitment 13
event 5
    decision 2
    action 4
    Work shift 2   (no counterpart)
resource 5
    Machine 8   (counterpart of Work Center, by name)
    Saw blade 2   (counterpart of Maintenance Issue, by rows)
    Appliance 2   (no counterpart)
    Gage pin 3   (counterpart of Equipment, by rows)
    Raw material 5   (counterpart of Material, by name)
    Storage rack 3   (no counterpart)
```

Operations, in order (8):

- applied: {"op":"merge","classes":["Part","Raw material"],"into":"Raw material"}
- applied: {"op":"merge","classes":["Gage pin","Vehicle"],"into":"Gage pin"}
- applied: {"op":"merge","classes":["Assembly fixture"],"into":"resource"}
- applied: {"op":"merge","classes":["Backup alarm"],"into":"resource"}
- applied: {"op":"merge","classes":["Time clock"],"into":"resource"}
- applied: {"op":"merge","classes":["Schedule"],"into":"resource"}
- applied: {"op":"merge","classes":["Anti-fatigue mat"],"into":"resource"}
- applied: {"op":"split","class":"company","into":[{"name":"Customer","description":"Rows of the table dbo_Customer.","instances":["i14","i21","i28","i29","i31","i33","i60"]},{"name":"Vendor","description":"Rows of the table dbo_Vendor.","instances":["i34","i67","i68","i69","i70"]}]}

Classes with no counterpart (3):

- Work shift under event (2): A scheduled work shift at the shop.
- Appliance under resource (2): Break-room and kitchen equipment the shop controls, such as fridges and microwaves, which no one runs work on.
- Storage rack under resource (3): A rack the shop stores material on.

Hand classes with no counterpart (5):

- Job
- Job Operation
- Sales Order
- Purchase Order
- Time Punch

Hand classes with two or more counterparts (0):

- none

Nodes with a row at another class (1):

- "Hyd-Mech blade" is in Saw blade (counterpart of Maintenance Issue); its row equipment:saw-blade is of Equipment

Replay: nodes with a row whose oracle was not related (2):

- ux-note 13 "Exatron" (Customer): related none by the stored score; true trade
- ux-note 13 "3260356" (commitment): related none by the stored score; true production

Replay: nodes with a row and a wrong-oracle relationship (0):

- none

Hand classes that lost their instances (0):

- none

Hand classes that lost their counterpart (0):

- none

## roots-2

The run's own oracle scoring on these nodes: right oracle for 40 of 44 nodes with a row, 2 wrong-oracle relationships.

| | before | signals, repeat 1 | signals, repeat 2 | plain, repeat 1 | plain, repeat 2 | rule, repeat 1 |
|---|--:|--:|--:|--:|--:|--:|
| Classes; with one instance or none, of those not fixed; deepest level | 20; 7 of 14; 2 | 22; 6 of 16; 3 | 20; 7 of 14; 2 | 19; 6 of 13; 2 | 20; 6 of 14; 2 | 17; 0 of 11; 3 |
| Hand classes with a counterpart | 5 of 13 | 8 of 13 | 5 of 13 | 5 of 13 | 6 of 13 | 9 of 13 |
| Hand classes with two or more | 2 | 1 | 2 | 2 | 2 | 0 |
| Classes with no counterpart | 6 | 5 | 6 | 5 | 5 | 2 |
| Nodes with a row: at the counterpart of their row's class / under a subclass of it / above it / at another class | 22 of 44 / 0 / 20 / 2 | 31 of 44 / 0 / 11 / 2 | 22 of 44 / 0 / 20 / 2 | 22 of 44 / 0 / 20 / 2 | 27 of 44 / 0 / 13 / 4 | 36 of 44 / 0 / 6 / 2 |
| Oracle scoring replayed: right oracle for nodes with a row; wrong-oracle relationships | 40 of 44; 2 | 41 of 44; 1 | 40 of 44; 2 | 40 of 44; 2 | 40 of 44; 2 | 41 of 44; 1 |
| Replay decided by class evidence / the stored score / left as the run had it | 45 / 32 / 0 | 38 / 30 / 9 | 45 / 32 / 0 | 46 / 30 / 1 | 42 / 31 / 4 | 42 / 28 / 7 |
| Operations proposed; applied; refused by code | | 5; 5; 0 | 0; 0; 0 | 3; 3; 0 | 3; 2; 1 | 8; 8; 0 |
| Applied: split / merge into one of them / merge into the parent / merge under a new parent / move | | 2 / 2 / 0 / 1 / 0 | 0 / 0 / 0 / 0 / 0 | 0 / 0 / 1 / 0 / 2 | 1 / 1 / 0 / 0 / 0 | 2 / 2 / 4 / 0 / 0 |
| Instances whose class changed | | 11 | 0 | 3 | 8 | 21 |
| Hand classes that lost their instances; that lost their counterpart | | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Calls; asked again; usable answer; tokens in / out; cost; seconds | | 2; 1; yes; 5842 / 23026; $0.007597; 137 | 2; 1; NO; 5842 / 32768; $0.010244; 147 | 2; 1; yes; 4390 / 32360; $0.008069; 202 | 1; 0; yes; 2178 / 14564; $0.002771; 75 | 0; 0; yes; 0 / 0; $0; 0 |

The tree before (roots-2):

```
agent 0
    person 13   (counterpart of Employee, by rows)
    company 17   (counterpart of Organization, by name)
    department 1   (no counterpart)
commitment 11
    bearing job 1   (no counterpart)
event 9
    decision 1
    action 0
resource 2
    machine 8   (counterpart of Work Center, by name)
    saw blade 1   (counterpart of Equipment, by rows)
    part 3   (counterpart of Material, by name)
    appliance 2   (no counterpart)
    gauge set 2   (counterpart of Equipment, by rows)
    vehicle 1   (counterpart of Equipment, by rows)
    rack 2   (no counterpart)
    bar stock 1   (counterpart of Material, by name)
    coolant 1   (no counterpart)
    mat 1   (no counterpart)
```

### roots-2, signals, repeat 1

Why, in the reviewer's words: Bar stock and part hold the same dbo_Material kind, and saw blade, gauge set and vehicle are slivers of the one dbo_Equipment kind, so each set merges. Commitment mixes dbo_Job and dbo_Sales_Order rows, so job and customer order are split out and the one-member bearing job joins job. The recurring dbo_Maintenance rows get their own maintenance class under event; everything else is already sound.

The tree after:

```
agent 0
    person 13   (counterpart of Employee, by rows)
    company 17   (counterpart of Organization, by name)
    department 1   (no counterpart)
commitment 4
    job 6   (made by the review; counterpart of Job, by name)
    customer order 2   (made by the review; counterpart of Sales Order, by name)
event 7
    decision 1
    action 0
    maintenance 2   (made by the review; counterpart of Maintenance Issue, by name)
resource 2
    machine 8   (counterpart of Work Center, by name)
    part 4   (counterpart of Material, by name)
    appliance 2   (no counterpart)
    rack 2   (no counterpart)
    coolant 1   (no counterpart)
    mat 1   (no counterpart)
    equipment 0   (made by the review; counterpart of Equipment, by name)
        saw blade 1   (counterpart of Equipment, by rows)
        gauge set 2   (counterpart of Equipment, by rows)
        vehicle 1   (counterpart of Equipment, by rows)
```

Operations, in order (5):

- applied: {"op":"merge","classes":["bar stock","part"],"into":"part"}
- applied: {"op":"merge","classes":["saw blade","gauge set","vehicle"],"under_new":{"name":"equipment","description":"Shop equipment kept as tracked assets, such as the saw blade, the pin gauge sets and the forklift."}}
- applied: {"op":"split","class":"commitment","into":[{"name":"job","description":"A production job the shop runs, identified by a job number.","instances":["i13","i28","i35","i54","i61"]},{"name":"customer order","description":"A customer's order the shop is to fill.","instances":["i33","i60"]}]}
- applied: {"op":"merge","classes":["bearing job","job"],"into":"job"}
- applied: {"op":"split","class":"event","into":[{"name":"maintenance","description":"A maintenance problem or fix on a machine, recorded in the maintenance log.","instances":["i46","i58"]}]}

Classes with no counterpart (5):

- appliance under resource (2): Household-style appliances the shop keeps, such as a break room fridge.
- rack under resource (2): Racks the shop stores stock and parts on, labeled by what they hold.
- coolant under resource (1): Cutting coolant mixed into a machine's sump, dosed by percent concentration.
- department under agent (1): A named functional unit of a company, such as payroll or human resources.
- mat under resource (1): A mat laid on the floor at a machine or workstation, such as an anti-fatigue mat.

Hand classes with no counterpart (5):

- Customer
- Vendor
- Job Operation
- Purchase Order
- Time Punch

Hand classes with two or more counterparts (1):

- Equipment: saw blade (by rows), gauge set (by rows), vehicle (by rows), equipment (by name)

Nodes with a row at another class (2):

- "bearing job" is in job (counterpart of Job); its row material:aet-brg-hsg is of Material
- "BSE" is in company (counterpart of Organization); its row sales_order:51019 is of Sales Order

Replay: nodes with a row whose oracle was not related (3):

- ux-note 13 "Exatron" (company): related none by the stored score; true trade
- ux-note 13 "3260356" (job): related none by the stored score; true production
- ux-w11 "PO 4471" (customer order): related production as the run had it; true trade

Replay: nodes with a row and a wrong-oracle relationship (1):

- ux-w11 "PO 4471" (customer order): related production as the run had it; true trade

Hand classes that lost their instances (0):

- none

Hand classes that lost their counterpart (0):

- none

### roots-2, signals, repeat 2

Why, in the reviewer's words: (none)

The tree after:

```
agent 0
    person 13   (counterpart of Employee, by rows)
    company 17   (counterpart of Organization, by name)
    department 1   (no counterpart)
commitment 11
    bearing job 1   (no counterpart)
event 9
    decision 1
    action 0
resource 2
    machine 8   (counterpart of Work Center, by name)
    saw blade 1   (counterpart of Equipment, by rows)
    part 3   (counterpart of Material, by name)
    appliance 2   (no counterpart)
    gauge set 2   (counterpart of Equipment, by rows)
    vehicle 1   (counterpart of Equipment, by rows)
    rack 2   (no counterpart)
    bar stock 1   (counterpart of Material, by name)
    coolant 1   (no counterpart)
    mat 1   (no counterpart)
```

Operations, in order (0):

- none

Classes with no counterpart (6):

- bearing job under commitment (1): A job the shop runs on bearings.
- appliance under resource (2): Household-style appliances the shop keeps, such as a break room fridge.
- rack under resource (2): Racks the shop stores stock and parts on, labeled by what they hold.
- coolant under resource (1): Cutting coolant mixed into a machine's sump, dosed by percent concentration.
- department under agent (1): A named functional unit of a company, such as payroll or human resources.
- mat under resource (1): A mat laid on the floor at a machine or workstation, such as an anti-fatigue mat.

Hand classes with no counterpart (8):

- Customer
- Vendor
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch

Hand classes with two or more counterparts (2):

- Equipment: saw blade (by rows), gauge set (by rows), vehicle (by rows)
- Material: part (by name), bar stock (by name)

Nodes with a row at another class (2):

- "bearing job" is in bearing job; its row material:aet-brg-hsg is of Material
- "BSE" is in company (counterpart of Organization); its row sales_order:51019 is of Sales Order

Replay: nodes with a row whose oracle was not related (4):

- ux-note 13 "Exatron" (company): related none by the stored score; true trade
- ux-note 13 "3260356" (commitment): related none by the stored score; true production
- ux-w11 "PO 4471" (commitment): related production by class evidence (production 2, people 0, trade 0); true trade
- ux-al04 "Brightline's PO" (commitment): related production by class evidence (production 4, people 0, trade 1); true trade

Replay: nodes with a row and a wrong-oracle relationship (2):

- ux-w11 "PO 4471" (commitment): related production by class evidence (production 2, people 0, trade 0); true trade
- ux-al04 "Brightline's PO" (commitment): related production by class evidence (production 4, people 0, trade 1); true trade

Hand classes that lost their instances (0):

- none

Hand classes that lost their counterpart (0):

- none

### roots-2, plain, repeat 1

Why, in the reviewer's words: The class 'bearing job' is really just one particular job, so it merges into commitment alongside the other orders. 'The holiday schedule' is a plan, not something that happened at a time, so it belongs under resource. Assembly fixtures are production equipment, so they belong under machine rather than loose at the resource root.

The tree after:

```
agent 0
    person 13   (counterpart of Employee, by rows)
    company 17   (counterpart of Organization, by name)
    department 1   (no counterpart)
commitment 12
event 8
    decision 1
    action 0
resource 2
    machine 9   (counterpart of Work Center, by name)
    saw blade 1   (counterpart of Equipment, by rows)
    part 3   (counterpart of Material, by name)
    appliance 2   (no counterpart)
    gauge set 2   (counterpart of Equipment, by rows)
    vehicle 1   (counterpart of Equipment, by rows)
    rack 2   (no counterpart)
    bar stock 1   (counterpart of Material, by name)
    coolant 1   (no counterpart)
    mat 1   (no counterpart)
```

Operations, in order (3):

- applied: {"op":"merge","classes":["bearing job"],"into":"commitment"}
- applied: {"op":"move","instances":["i73"],"to":"resource"}
- applied: {"op":"move","instances":["i26"],"to":"machine"}

Classes with no counterpart (5):

- appliance under resource (2): Household-style appliances the shop keeps, such as a break room fridge.
- rack under resource (2): Racks the shop stores stock and parts on, labeled by what they hold.
- coolant under resource (1): Cutting coolant mixed into a machine's sump, dosed by percent concentration.
- department under agent (1): A named functional unit of a company, such as payroll or human resources.
- mat under resource (1): A mat laid on the floor at a machine or workstation, such as an anti-fatigue mat.

Hand classes with no counterpart (8):

- Customer
- Vendor
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch

Hand classes with two or more counterparts (2):

- Equipment: saw blade (by rows), gauge set (by rows), vehicle (by rows)
- Material: part (by name), bar stock (by name)

Nodes with a row at another class (2):

- "bearing job" is in commitment; its row material:aet-brg-hsg is of Material
- "BSE" is in company (counterpart of Organization); its row sales_order:51019 is of Sales Order

Replay: nodes with a row whose oracle was not related (4):

- ux-note 13 "Exatron" (company): related none by the stored score; true trade
- ux-note 13 "3260356" (commitment): related none by the stored score; true production
- ux-w11 "PO 4471" (commitment): related production by class evidence (production 2, people 0, trade 0); true trade
- ux-al04 "Brightline's PO" (commitment): related production by class evidence (production 4, people 0, trade 1); true trade

Replay: nodes with a row and a wrong-oracle relationship (2):

- ux-w11 "PO 4471" (commitment): related production by class evidence (production 2, people 0, trade 0); true trade
- ux-al04 "Brightline's PO" (commitment): related production by class evidence (production 4, people 0, trade 1); true trade

Hand classes that lost their instances (0):

- none

Hand classes that lost their counterpart (0):

- none

### roots-2, plain, repeat 2

Why, in the reviewer's words: The inspection step is a routing step, not a machine, so it gets its own class beside the machines. Commitment was too coarse: the numbered jobs and POs are plainly orders, so they get their own class. The one-member 'bearing job' class was a sliver, and its instance is simply one more order.

The tree after:

```
agent 0
    person 13   (counterpart of Employee, by rows)
    company 17   (counterpart of Organization, by name)
    department 1   (no counterpart)
commitment 4
    order 8   (made by the review; counterpart of Job, by rows)
event 9
    decision 1
    action 0
resource 2
    machine 8   (counterpart of Work Center, by name)
    saw blade 1   (counterpart of Equipment, by rows)
    part 3   (counterpart of Material, by name)
    appliance 2   (no counterpart)
    gauge set 2   (counterpart of Equipment, by rows)
    vehicle 1   (counterpart of Equipment, by rows)
    rack 2   (no counterpart)
    bar stock 1   (counterpart of Material, by name)
    coolant 1   (no counterpart)
    mat 1   (no counterpart)
```

Operations, in order (3):

- REFUSED (i14 is not an instance of resource): {"op":"split","class":"resource","into":[{"name":"process step","description":"A defined step in the shop's routing that work flows through, such as an inspection step.","instances":["i14"]}]}
- applied: {"op":"split","class":"commitment","into":[{"name":"order","description":"A customer purchase order or numbered shop job the shop is obliged to run.","instances":["i13","i28","i33","i35","i54","i60","i61"]}]}
- applied: {"op":"merge","classes":["bearing job","order"],"into":"order"}

Classes with no counterpart (5):

- appliance under resource (2): Household-style appliances the shop keeps, such as a break room fridge.
- rack under resource (2): Racks the shop stores stock and parts on, labeled by what they hold.
- coolant under resource (1): Cutting coolant mixed into a machine's sump, dosed by percent concentration.
- department under agent (1): A named functional unit of a company, such as payroll or human resources.
- mat under resource (1): A mat laid on the floor at a machine or workstation, such as an anti-fatigue mat.

Hand classes with no counterpart (7):

- Customer
- Vendor
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch

Hand classes with two or more counterparts (2):

- Equipment: saw blade (by rows), gauge set (by rows), vehicle (by rows)
- Material: part (by name), bar stock (by name)

Nodes with a row at another class (4):

- "bearing job" is in order (counterpart of Job); its row material:aet-brg-hsg is of Material
- "BSE" is in company (counterpart of Organization); its row sales_order:51019 is of Sales Order
- "PO 4471" is in order (counterpart of Job); its row sales_order:51007 is of Sales Order
- "Brightline's PO" is in order (counterpart of Job); its row sales_order:51036 is of Sales Order

Replay: nodes with a row whose oracle was not related (4):

- ux-note 13 "Exatron" (company): related none by the stored score; true trade
- ux-note 13 "3260356" (order): related none by the stored score; true production
- ux-w11 "PO 4471" (order): related production by class evidence (production 2, people 0, trade 0); true trade
- ux-al04 "Brightline's PO" (order): related production by class evidence (production 4, people 0, trade 1); true trade

Replay: nodes with a row and a wrong-oracle relationship (2):

- ux-w11 "PO 4471" (order): related production by class evidence (production 2, people 0, trade 0); true trade
- ux-al04 "Brightline's PO" (order): related production by class evidence (production 4, people 0, trade 1); true trade

Hand classes that lost their instances (0):

- none

Hand classes that lost their counterpart (0):

- none

### roots-2, rule, repeat 1

Why, in the reviewer's words: the fixed rule

The tree after:

```
agent 1
    person 13   (counterpart of Employee, by rows)
    company 10   (counterpart of Organization, by name)
        Customer 5   (made by the review; a hand class)
        Vendor 2   (made by the review; a hand class)
commitment 5
    Job 5   (made by the review; a hand class)
    Sales Order 2   (made by the review; a hand class)
event 9
    decision 1
    action 0
resource 4
    machine 8   (counterpart of Work Center, by name)
    part 4   (counterpart of Material, by name)
    appliance 2   (no counterpart)
    gauge set 4   (counterpart of Equipment, by rows)
    rack 2   (no counterpart)
```

Operations, in order (8):

- applied: {"op":"merge","classes":["saw blade","gauge set","vehicle"],"into":"gauge set"}
- applied: {"op":"merge","classes":["part","bar stock"],"into":"part"}
- applied: {"op":"merge","classes":["bearing job"],"into":"commitment"}
- applied: {"op":"merge","classes":["coolant"],"into":"resource"}
- applied: {"op":"merge","classes":["department"],"into":"agent"}
- applied: {"op":"merge","classes":["mat"],"into":"resource"}
- applied: {"op":"split","class":"commitment","into":[{"name":"Job","description":"Rows of the table dbo_Job.","instances":["i13","i28","i35","i54","i61"]},{"name":"Sales Order","description":"Rows of the table dbo_Sales_Order.","instances":["i33","i60"]}]}
- applied: {"op":"split","class":"company","into":[{"name":"Customer","description":"Rows of the table dbo_Customer.","instances":["i12","i20","i29","i32","i49"]},{"name":"Vendor","description":"Rows of the table dbo_Vendor.","instances":["i30","i34"]}]}

Classes with no counterpart (2):

- appliance under resource (2): Household-style appliances the shop keeps, such as a break room fridge.
- rack under resource (2): Racks the shop stores stock and parts on, labeled by what they hold.

Hand classes with no counterpart (4):

- Job Operation
- Purchase Order
- Maintenance Issue
- Time Punch

Hand classes with two or more counterparts (0):

- none

Nodes with a row at another class (2):

- "bearing job" is in commitment; its row material:aet-brg-hsg is of Material
- "BSE" is in company (counterpart of Organization); its row sales_order:51019 is of Sales Order

Replay: nodes with a row whose oracle was not related (3):

- ux-note 13 "Exatron" (Customer): related none by the stored score; true trade
- ux-note 13 "3260356" (Job): related none by the stored score; true production
- ux-w11 "PO 4471" (Sales Order): related production as the run had it; true trade

Replay: nodes with a row and a wrong-oracle relationship (1):

- ux-w11 "PO 4471" (Sales Order): related production as the run had it; true trade

Hand classes that lost their instances (0):

- none

Hand classes that lost their counterpart (0):

- none

## hand-1

The run's own oracle scoring on these nodes: right oracle for 45 of 45 nodes with a row, 0 wrong-oracle relationships.

| | before | signals, repeat 1 |
|---|--:|--:|
| Classes; with one instance or none, of those not fixed; deepest level | 22; 6 of 16; 3 | 21; 4 of 15; 3 |
| Hand classes with a counterpart | 13 of 13 | 13 of 13 |
| Hand classes with two or more | 0 | 0 |
| Classes with no counterpart | 3 | 2 |
| Nodes with a row: at the counterpart of their row's class / under a subclass of it / above it / at another class | 45 of 45 / 0 / 0 / 0 | 45 of 45 / 0 / 0 / 0 |
| Oracle scoring replayed: right oracle for nodes with a row; wrong-oracle relationships | 45 of 45; 0 | 45 of 45; 0 |
| Replay decided by class evidence / the stored score / left as the run had it | 49 / 44 / 0 | 49 / 44 / 0 |
| Operations proposed; applied; refused by code | | 2; 2; 0 |
| Applied: split / merge into one of them / merge into the parent / merge under a new parent / move | | 1 / 0 / 1 / 0 / 0 |
| Instances whose class changed | | 4 |
| Hand classes that lost their instances; that lost their counterpart | | 0; 0 |
| Calls; asked again; usable answer; tokens in / out; cost; seconds | | 1; 0; yes; 3210 / 8093; $0.001859; 33 |

The tree before (hand-1):

```
agent 0
    Organization 1   (a hand class)
        Customer 8   (a hand class)
        Vendor 8   (a hand class)
    Employee 13   (a hand class)
commitment 3
    Job 5   (a hand class)
        Job Operation 0   (a hand class)
    Sales Order 2   (a hand class)
    Purchase Order 0   (a hand class)
    Job Opening 2   (no counterpart)
event 10
    decision 6
    action 1
    Maintenance Issue 4   (a hand class)
    Time Punch 0   (a hand class)
resource 0
    Equipment 13   (a hand class)
    Material 7   (a hand class)
    Work Center 8   (a hand class)
    Fund 1   (no counterpart)
    Schedule 1   (no counterpart)
```

### hand-1, signals, repeat 1

Why, in the reviewer's words: The near miss and the injury are one recurring kind of happening, so they get a Safety Incident class under event; the other one-off happenings stay at the event root. Fund and Schedule are each a one-member, one-note sliver carved out of resource, so they are merged back into their parent and their instances remain resources. Everything else (customers, vendors, employees, jobs, materials, work centers, maintenance issues) is already sound: each class holds one kind, matching its source table or a kind the shop will meet again.

The tree after:

```
agent 0
    Organization 1   (a hand class)
        Customer 8   (a hand class)
        Vendor 8   (a hand class)
    Employee 13   (a hand class)
commitment 3
    Job 5   (a hand class)
        Job Operation 0   (a hand class)
    Sales Order 2   (a hand class)
    Purchase Order 0   (a hand class)
    Job Opening 2   (no counterpart)
event 8
    decision 6
    action 1
    Maintenance Issue 4   (a hand class)
    Time Punch 0   (a hand class)
    Safety Incident 2   (made by the review; no counterpart)
resource 2
    Equipment 13   (a hand class)
    Material 7   (a hand class)
    Work Center 8   (a hand class)
```

Operations, in order (2):

- applied: {"op":"split","class":"event","into":[{"name":"Safety Incident","description":"A workplace safety happening: a near miss or an injury.","instances":["i41","i78"]}]}
- applied: {"op":"merge","classes":["Fund","Schedule"],"into":"resource"}

Classes with no counterpart (2):

- Job Opening under commitment (2): An open hiring position the shop has posted: a need to recruit someone for a role.
- Safety Incident under event (2): A workplace safety happening: a near miss or an injury.

Hand classes with no counterpart (0):

- none

Hand classes with two or more counterparts (0):

- none

Nodes with a row at another class (0):

- none

Replay: nodes with a row whose oracle was not related (0):

- none

Replay: nodes with a row and a wrong-oracle relationship (0):

- none

Hand classes that lost their instances (0):

- none

Hand classes that lost their counterpart (0):

- none

## hand-2

The run's own oracle scoring on these nodes: right oracle for 46 of 47 nodes with a row, 0 wrong-oracle relationships.

| | before | signals, repeat 1 |
|---|--:|--:|
| Classes; with one instance or none, of those not fixed; deepest level | 22; 4 of 16; 3 | 22; 3 of 16; 3 |
| Hand classes with a counterpart | 13 of 13 | 13 of 13 |
| Hand classes with two or more | 0 | 0 |
| Classes with no counterpart | 3 | 3 |
| Nodes with a row: at the counterpart of their row's class / under a subclass of it / above it / at another class | 43 of 47 / 0 / 0 / 4 | 44 of 47 / 0 / 0 / 3 |
| Oracle scoring replayed: right oracle for nodes with a row; wrong-oracle relationships | 46 of 47; 0 | 46 of 47; 0 |
| Replay decided by class evidence / the stored score / left as the run had it | 49 / 34 / 0 | 49 / 33 / 1 |
| Operations proposed; applied; refused by code | | 3; 3; 0 |
| Applied: split / merge into one of them / merge into the parent / merge under a new parent / move | | 0 / 0 / 0 / 0 / 3 |
| Instances whose class changed | | 3 |
| Hand classes that lost their instances; that lost their counterpart | | 0; 0 |
| Calls; asked again; usable answer; tokens in / out; cost; seconds | | 1; 0; yes; 2966 / 2967; $0.000816; 13 |

The tree before (hand-2):

```
agent 0
    Organization 2   (a hand class)
        Customer 6   (a hand class)
        Vendor 9   (a hand class)
    Employee 13   (a hand class)
commitment 2
    Job 5   (a hand class)
        Job Operation 0   (a hand class)
    Sales Order 1   (a hand class)
    Purchase Order 3   (a hand class)
    Job opening 2   (no counterpart)
event 4
    decision 2
    action 0
    Maintenance Issue 3   (a hand class)
    Time Punch 0   (a hand class)
    Quality problem 1   (no counterpart)
resource 0
    Equipment 11   (a hand class)
    Material 8   (a hand class)
    Work Center 9   (a hand class)
    document 2   (no counterpart)
```

### hand-2, signals, repeat 1

Why, in the reviewer's words: Brightline's row was read from dbo_Customer, so it is a customer rather than a vendor, and 'Brightline's PO' was read from dbo_Sales_Order, so it is really a sales order, not a purchase order. The Hyd-Mech blade is a consumable supply like the saw blades already in Material, not a piece of equipment. Everything else already sits in a class matching its kind and table.

The tree after:

```
agent 0
    Organization 2   (a hand class)
        Customer 7   (a hand class)
        Vendor 8   (a hand class)
    Employee 13   (a hand class)
commitment 2
    Job 5   (a hand class)
        Job Operation 0   (a hand class)
    Sales Order 2   (a hand class)
    Purchase Order 2   (a hand class)
    Job opening 2   (no counterpart)
event 4
    decision 2
    action 0
    Maintenance Issue 3   (a hand class)
    Time Punch 0   (a hand class)
    Quality problem 1   (no counterpart)
resource 0
    Equipment 10   (a hand class)
    Material 9   (a hand class)
    Work Center 9   (a hand class)
    document 2   (no counterpart)
```

Operations, in order (3):

- applied: {"op":"move","instances":["i52"],"to":"Customer"}
- applied: {"op":"move","instances":["i60"],"to":"Sales Order"}
- applied: {"op":"move","instances":["i7"],"to":"Material"}

Classes with no counterpart (3):

- Job opening under commitment (2): A position the shop has posted to hire a worker for.
- Quality problem under event (1): A quality problem on parts, such as burrs, rather than maintenance on a machine.
- document under resource (2): A written notice or paper the shop keeps or posts, such as a schedule.

Hand classes with no counterpart (0):

- none

Hand classes with two or more counterparts (0):

- none

Nodes with a row at another class (3):

- "Hyd-Mech blade" is in Material; its row equipment:saw-blade is of Equipment
- "Thanksgiving closure" is in event; its row work_center:shipping is of Work Center
- "saw blades" is in Material; its row equipment:saw-blade is of Equipment

Replay: nodes with a row whose oracle was not related (1):

- ux-z05 "Thanksgiving closure" (event): related none by the stored score; true production

Replay: nodes with a row and a wrong-oracle relationship (0):

- none

Hand classes that lost their instances (0):

- none

Hand classes that lost their counterpart (0):

- none

## roots-1 after 34 notes

The run's own oracle scoring on these nodes: right oracle for 29 of 31 nodes with a row, 0 wrong-oracle relationships.

| | before | signals, repeat 1 |
|---|--:|--:|
| Classes; with one instance or none, of those not fixed; deepest level | 18; 5 of 12; 2 | 18; 3 of 12; 3 |
| Hand classes with a counterpart | 6 of 13 | 9 of 13 |
| Hand classes with two or more | 2 | 0 |
| Classes with no counterpart | 4 | 3 |
| Nodes with a row: at the counterpart of their row's class / under a subclass of it / above it / at another class | 19 of 31 / 0 / 11 / 1 | 30 of 31 / 0 / 0 / 1 |
| Oracle scoring replayed: right oracle for nodes with a row; wrong-oracle relationships | 29 of 31; 0 | 29 of 31; 0 |
| Replay decided by class evidence / the stored score / left as the run had it | 21 / 30 / 0 | 23 / 27 / 1 |
| Operations proposed; applied; refused by code | | 5; 5; 0 |
| Applied: split / merge into one of them / merge into the parent / merge under a new parent / move | | 3 / 0 / 2 / 0 / 0 |
| Instances whose class changed | | 18 |
| Hand classes that lost their instances; that lost their counterpart | | 0; 0 |
| Calls; asked again; usable answer; tokens in / out; cost; seconds | | 2; 1; yes; 4630 / 29516; $0.009631; 139 |

The tree before (roots-1 after 34 notes):

```
agent 0
    company 11   (counterpart of Organization, by name)
    Person 10   (counterpart of Employee, by rows)
commitment 5
event 3
    decision 0
    action 3
    Work shift 2   (no counterpart)
resource 0
    Machine 6   (counterpart of Work Center, by name)
    Saw blade 2   (counterpart of Maintenance Issue, by rows)
    Part 2   (counterpart of Material, by name)
    Appliance 1   (no counterpart)
    Assembly fixture 1   (no counterpart)
    Gage pin 2   (counterpart of Equipment, by rows)
    Vehicle 1   (counterpart of Equipment, by rows)
    Backup alarm 1   (no counterpart)
    Raw material 1   (counterpart of Material, by name)
```

### roots-1 after 34 notes, signals, repeat 1

Why, in the reviewer's words: Company holds rows from two tables, so it splits into Customer and Vendor, with unplaced companies staying in company. Part with Raw material, and Gage pin with Vehicle, draw from the same tables (dbo_Material, dbo_Equipment), so each pair is one kind merged back and re-split as Material and Equipment; the beeper, being a part of the forklift rather than its own kind, joins Equipment. The recurring dbo_Job rows get a Job class under commitment, leaving one-off commitments like Trirniox at the root.

The tree after:

```
agent 0
    company 4   (counterpart of Organization, by name)
        Customer 6   (made by the review; a hand class)
        Vendor 1   (made by the review; a hand class)
    Person 10   (counterpart of Employee, by rows)
commitment 1
    Job 4   (made by the review; a hand class)
event 3
    decision 0
    action 3
    Work shift 2   (no counterpart)
resource 0
    Machine 6   (counterpart of Work Center, by name)
    Saw blade 2   (counterpart of Maintenance Issue, by rows)
    Appliance 1   (no counterpart)
    Assembly fixture 1   (no counterpart)
    Material 3   (made by the review; a hand class)
    Equipment 4   (made by the review; a hand class)
```

Operations, in order (5):

- applied: {"op":"merge","classes":["Part","Raw material"],"into":"resource"}
- applied: {"op":"merge","classes":["Gage pin","Vehicle","Backup alarm"],"into":"resource"}
- applied: {"op":"split","class":"resource","into":[{"name":"Material","description":"Material the shop keeps on hand and works with, such as parts it makes and raw bar stock.","instances":["i17","i18","i50"]},{"name":"Equipment","description":"Equipment the shop owns and tracks, such as the forklift, its beeper and the pin gauge sets.","instances":["i35","i38","i42","i43"]}]}
- applied: {"op":"split","class":"company","into":[{"name":"Customer","description":"A company the shop sells to and runs work for.","instances":["i14","i21","i28","i29","i31","i33"]},{"name":"Vendor","description":"A company the shop buys goods and services from.","instances":["i34"]}]}
- applied: {"op":"split","class":"commitment","into":[{"name":"Job","description":"A production job the shop runs, tracked in the job records.","instances":["i15","i27","i32","i36"]}]}

Classes with no counterpart (3):

- Work shift under event (2): A scheduled work shift at the shop.
- Appliance under resource (1): Break-room and kitchen equipment the shop controls, such as fridges and microwaves, which no one runs work on.
- Assembly fixture under resource (1): A fixture the shop controls for holding or assembling parts during a run.

Hand classes with no counterpart (4):

- Job Operation
- Sales Order
- Purchase Order
- Time Punch

Hand classes with two or more counterparts (0):

- none

Nodes with a row at another class (1):

- "Hyd-Mech blade" is in Saw blade (counterpart of Maintenance Issue); its row equipment:saw-blade is of Equipment

Replay: nodes with a row whose oracle was not related (2):

- ux-note 13 "Exatron" (Customer): related none by the stored score; true trade
- ux-note 13 "3260356" (Job): related none by the stored score; true production

Replay: nodes with a row and a wrong-oracle relationship (0):

- none

Hand classes that lost their instances (0):

- none

Hand classes that lost their counterpart (0):

- none

## roots-2 after 34 notes

The run's own oracle scoring on these nodes: right oracle for 28 of 31 nodes with a row, 1 wrong-oracle relationships.

| | before | signals, repeat 1 |
|---|--:|--:|
| Classes; with one instance or none, of those not fixed; deepest level | 15; 4 of 9; 2 | 13; 1 of 7; 3 |
| Hand classes with a counterpart | 5 of 13 | 6 of 13 |
| Hand classes with two or more | 1 | 0 |
| Classes with no counterpart | 2 | 1 |
| Nodes with a row: at the counterpart of their row's class / under a subclass of it / above it / at another class | 18 of 31 / 0 / 11 / 2 | 21 of 31 / 0 / 8 / 2 |
| Oracle scoring replayed: right oracle for nodes with a row; wrong-oracle relationships | 28 of 31; 1 | 28 of 31; 1 |
| Replay decided by class evidence / the stored score / left as the run had it | 22 / 24 / 0 | 26 / 19 / 1 |
| Operations proposed; applied; refused by code | | 4; 4; 0 |
| Applied: split / merge into one of them / merge into the parent / merge under a new parent / move | | 1 / 1 / 1 / 0 / 1 |
| Instances whose class changed | | 13 |
| Hand classes that lost their instances; that lost their counterpart | | 0; 1 |
| Calls; asked again; usable answer; tokens in / out; cost; seconds | | 1; 0; yes; 2129 / 14592; $0.00364; 100 |

The tree before (roots-2 after 34 notes):

```
agent 0
    person 10   (counterpart of Employee, by rows)
    company 11   (counterpart of Organization, by name)
commitment 4
    bearing job 1   (no counterpart)
event 4
    decision 0
    action 0
resource 2
    machine 7   (counterpart of Work Center, by name)
    saw blade 1   (counterpart of Equipment, by rows)
    part 2   (counterpart of Material, by name)
    appliance 1   (no counterpart)
    gauge set 2   (counterpart of Equipment, by rows)
    vehicle 1   (counterpart of Equipment, by rows)
```

### roots-2 after 34 notes, signals, repeat 1

Why, in the reviewer's words: The shop itself is an organization, not a business partner, and companies were read from customer, vendor and sales-order tables, so company splits into customer and vendor. Bearing job is a class cut for one unexamined note, so it merges into commitment. The saw blade, gauge set and forklift were all read from the same equipment table, so they are one kind and their sliver classes merge into resource.

The tree after:

```
agent 1
    person 10   (counterpart of Employee, by rows)
    company 3   (counterpart of Organization, by name)
        customer 5   (made by the review; counterpart of Customer, by name)
        vendor 2   (made by the review; counterpart of Vendor, by name)
commitment 5
event 4
    decision 0
    action 0
resource 6
    machine 7   (counterpart of Work Center, by name)
    part 2   (counterpart of Material, by name)
    appliance 1   (no counterpart)
```

Operations, in order (4):

- applied: {"op":"move","instances":["i1"],"to":"agent"}
- applied: {"op":"split","class":"company","into":[{"name":"customer","description":"A company the shop sells to.","instances":["i12","i20","i27","i29","i32"]},{"name":"vendor","description":"A company the shop buys materials and supplies from.","instances":["i30","i34"]}]}
- applied: {"op":"merge","classes":["bearing job","commitment"],"into":"commitment"}
- applied: {"op":"merge","classes":["saw blade","gauge set","vehicle"],"into":"resource"}

Classes with no counterpart (1):

- appliance under resource (1): Household-style appliances the shop keeps, such as a break room fridge.

Hand classes with no counterpart (7):

- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment

Hand classes with two or more counterparts (0):

- none

Nodes with a row at another class (2):

- "bearing job" is in commitment; its row material:aet-brg-hsg is of Material
- "BSE" is in customer (counterpart of Customer); its row sales_order:51019 is of Sales Order

Replay: nodes with a row whose oracle was not related (3):

- ux-note 13 "Exatron" (customer): related none by the stored score; true trade
- ux-note 13 "3260356" (commitment): related none by the stored score; true production
- ux-w11 "PO 4471" (commitment): related production by class evidence (production 2, people 0, trade 0); true trade

Replay: nodes with a row and a wrong-oracle relationship (1):

- ux-w11 "PO 4471" (commitment): related production by class evidence (production 2, people 0, trade 0); true trade

Hand classes that lost their instances (0):

- none

Hand classes that lost their counterpart (1):

- Equipment

## Calls

19 model calls, 7 asked again, 3 with no usable answer; 50136 / 269302 tokens; $0.0836.

