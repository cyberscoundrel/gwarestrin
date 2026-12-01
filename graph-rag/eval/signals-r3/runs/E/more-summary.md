# Part E: a class review over a batch, on the trees round three grew

## roots-1

The run's own oracle scoring on these nodes: right oracle for 41 of 44 nodes with a row, 0 wrong-oracle relationships.

| | before | plain, repeat 1 | plain, repeat 2 |
|---|--:|--:|--:|
| Classes; with one instance or none, of those not fixed; deepest level | 22; 6 of 16; 2 | 24; 6 of 18; 2 | 16; 0 of 10; 2 |
| Hand classes with a counterpart | 6 of 13 | 7 of 13 | 6 of 13 |
| Hand classes with two or more | 2 | 2 | 1 |
| Classes with no counterpart | 8 | 9 | 3 |
| Nodes with a row: at the counterpart of their row's class / under a subclass of it / above it / at another class | 23 of 42 / 0 / 18 / 1 | 23 of 42 / 0 / 12 / 7 | 22 of 42 / 0 / 19 / 1 |
| Oracle scoring replayed: right oracle for nodes with a row; wrong-oracle relationships | 42 of 44; 0 | 42 of 44; 0 | 42 of 44; 0 |
| Replay decided by class evidence / the stored score / left as the run had it | 44 / 42 / 0 | 38 / 42 / 6 | 46 / 39 / 1 |
| Operations proposed; applied; refused by code | | 3; 3; 0 | 3; 3; 0 |
| Applied: split / merge into one of them / merge into the parent / merge under a new parent / move | | 2 / 0 / 0 / 0 / 1 | 0 / 0 / 1 / 0 / 2 |
| Instances whose class changed | | 9 | 8 |
| Hand classes that lost their instances; that lost their counterpart | | 0; 0 | 0; 0 |
| Calls; asked again; usable answer; tokens in / out; cost; seconds | | 1; 0; yes; 2362 / 20147; $0.006328; 145 | 1; 0; yes; 2362 / 22993; $0.005672; 124 |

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

### roots-1, plain, repeat 1

Why, in the reviewer's words: Trirniox is a customer company misfiled as a commitment, so it moves under company. The numbered jobs and the PO under commitment are one recurring kind, so they get a Customer order class. The near miss and the back strain are both safety happenings that will recur, so they get an Incident class under event.

The tree after:

```
agent 0
    company 18   (counterpart of Organization, by name)
    Person 13   (counterpart of Employee, by rows)
commitment 6
    Customer order 6   (made by the review; counterpart of Sales Order, by name)
event 3
    decision 2
    action 4
    Work shift 2   (no counterpart)
    Incident 2   (made by the review; no counterpart)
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

Operations, in order (3):

- applied: {"op":"move","instances":["i2"],"to":"company"}
- applied: {"op":"split","class":"commitment","into":[{"name":"Customer order","description":"A customer's order or job the shop must fill and deliver, tracked by a job or PO number.","instances":["i15","i27","i32","i36","i59","i65"]}]}
- applied: {"op":"split","class":"event","into":[{"name":"Incident","description":"A safety incident at the shop: an injury or a near miss.","instances":["i44","i71"]}]}

Classes with no counterpart (9):

- Work shift under event (2): A scheduled work shift at the shop.
- Appliance under resource (2): Break-room and kitchen equipment the shop controls, such as fridges and microwaves, which no one runs work on.
- Assembly fixture under resource (1): A fixture the shop controls for holding or assembling parts during a run.
- Backup alarm under resource (1): A warning beeper fitted to a vehicle that sounds while it moves.
- Storage rack under resource (3): A rack the shop stores material on.
- Time clock under resource (1): A clock employees punch to record their work hours.
- Schedule under resource (1): A posted schedule listing dates the shop goes by, such as the holiday schedule.
- Anti-fatigue mat under resource (1): A mat the shop keeps on the floor at a machine station for workers to stand on during a run.
- Incident under event (2): A safety incident at the shop: an injury or a near miss.

Hand classes with no counterpart (6):

- Customer
- Vendor
- Job
- Job Operation
- Purchase Order
- Time Punch

Hand classes with two or more counterparts (2):

- Equipment: Gage pin (by rows), Vehicle (by rows)
- Material: Part (by name), Raw material (by name)

Nodes with a row at another class (7):

- "Hyd-Mech blade" is in Saw blade (counterpart of Maintenance Issue); its row equipment:saw-blade is of Equipment
- "3260356" is in Customer order (counterpart of Sales Order); its row job:3260356 is of Job
- "3260372" is in Customer order (counterpart of Sales Order); its row job:3260372 is of Job
- "PO 4471" is in Customer order (counterpart of Sales Order); its row job:4471 is of Job
- "3260357" is in Customer order (counterpart of Sales Order); its row job:3260357 is of Job
- "3260410" is in Customer order (counterpart of Sales Order); its row job:3260410 is of Job
- "job 3260455" is in Customer order (counterpart of Sales Order); its row job:3260455 is of Job

Replay: nodes with a row whose oracle was not related (2):

- ux-note 13 "Exatron" (company): related none by the stored score; true trade
- ux-note 13 "3260356" (Customer order): related none by the stored score; true production

Replay: nodes with a row and a wrong-oracle relationship (0):

- none

Hand classes that lost their instances (0):

- none

Hand classes that lost their counterpart (0):

- none

### roots-1, plain, repeat 2

Why, in the reviewer's words: Trirniox is plainly a company like the others in agent, not an order, and the layoff plan is a management decision rather than an obligation between agents. Six classes under resource each hold a single member created for one note, so they merge into resource. Everything else already holds the right kinds.

The tree after:

```
agent 0
    company 18   (counterpart of Organization, by name)
    Person 13   (counterpart of Employee, by rows)
commitment 11
event 5
    decision 3
    action 4
    Work shift 2   (no counterpart)
resource 6
    Machine 8   (counterpart of Work Center, by name)
    Saw blade 2   (counterpart of Maintenance Issue, by rows)
    Part 2   (counterpart of Material, by name)
    Appliance 2   (no counterpart)
    Gage pin 2   (counterpart of Equipment, by rows)
    Raw material 3   (counterpart of Material, by name)
    Storage rack 3   (no counterpart)
```

Operations, in order (3):

- applied: {"op":"move","instances":["i2"],"to":"company"}
- applied: {"op":"move","instances":["i79"],"to":"decision"}
- applied: {"op":"merge","classes":["Assembly fixture","Vehicle","Backup alarm","Time clock","Schedule","Anti-fatigue mat"],"into":"resource"}

Classes with no counterpart (3):

- Work shift under event (2): A scheduled work shift at the shop.
- Appliance under resource (2): Break-room and kitchen equipment the shop controls, such as fridges and microwaves, which no one runs work on.
- Storage rack under resource (3): A rack the shop stores material on.

Hand classes with no counterpart (7):

- Customer
- Vendor
- Job
- Job Operation
- Sales Order
- Purchase Order
- Time Punch

Hand classes with two or more counterparts (1):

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

## roots-2

The run's own oracle scoring on these nodes: right oracle for 40 of 44 nodes with a row, 2 wrong-oracle relationships.

| | before | signals, repeat 2 |
|---|--:|--:|
| Classes; with one instance or none, of those not fixed; deepest level | 20; 7 of 14; 2 | 25; 8 of 19; 3 |
| Hand classes with a counterpart | 5 of 13 | 8 of 13 |
| Hand classes with two or more | 2 | 3 |
| Classes with no counterpart | 6 | 5 |
| Nodes with a row: at the counterpart of their row's class / under a subclass of it / above it / at another class | 22 of 44 / 0 / 20 / 2 | 29 of 44 / 0 / 11 / 4 |
| Oracle scoring replayed: right oracle for nodes with a row; wrong-oracle relationships | 40 of 44; 2 | 41 of 44; 1 |
| Replay decided by class evidence / the stored score / left as the run had it | 45 / 32 / 0 | 38 / 31 / 8 |
| Operations proposed; applied; refused by code | | 7; 7; 0 |
| Applied: split / merge into one of them / merge into the parent / merge under a new parent / move | | 3 / 1 / 0 / 2 / 1 |
| Instances whose class changed | | 16 |
| Hand classes that lost their instances; that lost their counterpart | | 0; 0 |
| Calls; asked again; usable answer; tokens in / out; cost; seconds | | 1; 0; yes; 2904 / 6414; $0.001346; 27 |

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

### roots-2, signals, repeat 2

Why, in the reviewer's words: Commitment mixed jobs and purchase orders from different tables, so it is split, and bearing job folds into job. Event held unplanned incidents alongside social and calendar happenings, so incidents get their own class. Machine held the inspection step and deburr bench, which are stations not machines; the equipment-table classes (saw blade, gauge set, vehicle) are one kind cut into slivers and merge, and part and bar stock are both material-table rows and merge likewise.

The tree after:

```
agent 0
    person 13   (counterpart of Employee, by rows)
    company 17   (counterpart of Organization, by name)
    department 1   (no counterpart)
commitment 4
    job 6   (made by the review; counterpart of Job, by name)
    purchase order 2   (made by the review; counterpart of Purchase Order, by name)
event 4
    decision 1
    action 0
    incident 5   (made by the review; counterpart of Maintenance Issue, by rows)
resource 1
    machine 6   (counterpart of Work Center, by name)
        work station 2   (made by the review; counterpart of Work Center, by name)
    appliance 2   (no counterpart)
    rack 2   (no counterpart)
    coolant 1   (no counterpart)
    mat 1   (no counterpart)
    equipment 1   (made by the review; counterpart of Equipment, by name)
        saw blade 1   (counterpart of Equipment, by rows)
        gauge set 2   (counterpart of Equipment, by rows)
        vehicle 1   (counterpart of Equipment, by rows)
    material 0   (made by the review; counterpart of Material, by name)
        part 3   (counterpart of Material, by name)
        bar stock 1   (counterpart of Material, by name)
```

Operations, in order (7):

- applied: {"op":"split","class":"commitment","into":[{"name":"job","description":"A production job the shop runs, identified by a job number.","instances":["i13","i28","i35","i54","i61"]},{"name":"purchase order","description":"A customer purchase order committing the shop to deliver parts by a date.","instances":["i33","i60"]}]}
- applied: {"op":"merge","classes":["bearing job","job"],"into":"job"}
- applied: {"op":"split","class":"event","into":[{"name":"incident","description":"An unplanned problem or safety event at the shop, such as a near miss, a machine problem or an injury.","instances":["i41","i46","i53","i58","i68"]}]}
- applied: {"op":"split","class":"machine","into":[{"name":"work station","description":"A production work center that is a bench or an inspection step rather than a machine.","instances":["i14","i69"]}]}
- applied: {"op":"merge","classes":["saw blade","gauge set","vehicle"],"under_new":{"name":"equipment","description":"Shop equipment tracked in the equipment list, such as saw blades, measuring tools and vehicles."}}
- applied: {"op":"move","instances":["i26"],"to":"equipment"}
- applied: {"op":"merge","classes":["part","bar stock"],"under_new":{"name":"material","description":"Stock and parts the shop buys and works on, tracked in the material list."}}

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
- Sales Order
- Time Punch

Hand classes with two or more counterparts (3):

- Equipment: saw blade (by rows), gauge set (by rows), vehicle (by rows), equipment (by name)
- Material: part (by name), bar stock (by name), material (by name)
- Work Center: machine (by name), work station (by name)

Nodes with a row at another class (4):

- "bearing job" is in job (counterpart of Job); its row material:aet-brg-hsg is of Material
- "BSE" is in company (counterpart of Organization); its row sales_order:51019 is of Sales Order
- "PO 4471" is in purchase order (counterpart of Purchase Order); its row sales_order:51007 is of Sales Order
- "Brightline's PO" is in purchase order (counterpart of Purchase Order); its row sales_order:51036 is of Sales Order

Replay: nodes with a row whose oracle was not related (3):

- ux-note 13 "Exatron" (company): related none by the stored score; true trade
- ux-note 13 "3260356" (job): related none by the stored score; true production
- ux-w11 "PO 4471" (purchase order): related production as the run had it; true trade

Replay: nodes with a row and a wrong-oracle relationship (1):

- ux-w11 "PO 4471" (purchase order): related production as the run had it; true trade

Hand classes that lost their instances (0):

- none

Hand classes that lost their counterpart (0):

- none

## Calls

3 model calls, 0 asked again, 0 with no usable answer; 7628 / 49554 tokens; $0.0133.

