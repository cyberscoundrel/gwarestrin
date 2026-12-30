# The second round: the full runs and the pruning pass

Hand rulings behind the labels and the "names the row" counts: 67 (57 from the lazy probe, 10 written for this probe before any run). A link itself is counted by resolved key alone.

| | R2-1, all 68 | R2-1, the first 22 inside it | R2-2, all 68 | R2-2, the first 22 inside it |
|---|--:|--:|--:|--:|
| Records; run finished | 68; yes | 22; yes | 68; yes | 22; yes |
| Expected links made (by resolved key) | 71 of 82 | 27 of 31 | 72 of 82 | 27 of 31 |
| of them resting on a relationship a signal made, not the scoring (an addition) | 0 | 0 | 0 | 0 |
| of them resting on a key that came from a write receipt | 2 | 2 | 2 | 2 |
| Expected links with the right oracle relationship, the node naming the row, and no resolved key | 1 | 1 | 0 | 0 |
| Expected links whose node names the row but has no relationship to the right oracle | 0 | 0 | 0 | 0 |
| Expected links whose node names more than one row | 0 | 0 | 0 | 0 |
| Expected links missing altogether | 10 | 3 | 10 | 4 |
| Links to a wrong row | 3 | 1 | 3 | 2 |
| Links the key forbids | 0 | 0 | 0 | 0 |
| Nodes made; merged on identity; at the end | 73; 0; 73 | 32; 0; 37 | 72; 1; 71 | 32; 1; 37 |
| At the end: with a resolved key / likely only / no relationship to an oracle | 44 / 19 / 10 | 24 / 9 / 4 | 46 / 15 / 10 | 27 / 7 / 3 |
| By label: has a row / valid without one / unwanted / names more than one row / unlabelled | 45 / 11 / 13 / 0 / 4 | 25 / 7 / 4 / 0 / 1 | 46 / 10 / 10 / 0 / 5 | 27 / 7 / 3 / 0 / 0 |
| Two nodes for one row (by key or by name) | 0 | 0 | 0 | 0 |
| Two nodes with one resolved key | 0 | 0 | 0 | 0 |
| Resolved keys that are no row; key and name disagree; key shares no word with the name | 1; 1; 1 | 1; 1; 1 | 0; 2; 0 | 0; 2; 0 |
| Deepest-class violations rejected; proposed subclasses (not admitted) | 0; 1 | 0; 1 | 0; 1 | 0; 1 |
| Nodes that have a row: at their outermost class / at a class above it / under another class | 43 / 0 / 2 | 23 / 0 / 2 | 43 / 1 / 2 | 25 / 0 / 2 |
| Keys from a read signal; from a write receipt | 39; 9 | 21; 6 | 38; 10 | 22; 6 |
| Oracle scoring: new nodes; scorings skipped (node matched an existing instance) | 73; 50 | 32; 18 | 72; 56 | 32; 18 |
| New nodes decided by class evidence (no call) / by the decision model | 48 / 25 | 13 / 19 | 44 / 28 | 14 / 18 |
| Oracle relationships by maker: class evidence / the decision model / a signal (an addition) | 48 / 15 / 4 | 13 / 15 / 3 | 44 / 17 / 3 | 14 / 15 / 1 |
| New nodes with no row that got related: valid without a row / unwanted | 10 of 11 / 8 of 13 | 5 of 6 / 2 of 4 | 9 of 10 / 5 of 10 | 5 of 6 / 1 of 3 |
| Decision-model scoring calls a note | 1.1 | 2.6 | 1.2 | 2.5 |
| New nodes that have a row: the right oracle related / not related | 45 / 0 of 45 | 21 / 0 of 21 | 46 / 1 of 47 | 23 / 0 of 23 |
| of those, tied to their row by the caller afterwards: the related / the not related | 44 of 45 / 0 of 0 | 20 of 21 / 0 of 0 | 46 of 46 / 1 of 1 | 23 of 23 / 0 of 0 |
| Wrong-oracle relationships made on those nodes | 0 | 0 | 0 | 0 |
| New nodes with no row (valid or unwanted): none related / some related | 6 / 18 of 24 | 3 / 7 of 10 | 6 / 14 of 20 | 3 / 6 of 9 |
| New nodes whose label is unknown (unlabelled or ambiguous name) | 4 | 1 | 5 | 0 |
| Stored views; return exactly the row their key names when run again | 55; 47 | 31; 28 | 57; 46 | 35; 31 |
| Stored views that do not: not a call as stored (of which the text filters on the key) / more rows, the keyed row among them / no row with the key / other | 0 (0) / 7 / 1 / 0 | 0 (0) / 2 / 1 / 0 | 0 (0) / 11 / 0 / 0 | 0 (0) / 4 / 0 / 0 |
| Stored views with no filter (whole-table reads); with a filter and still not exactly their row | 7; 1 | 2; 1 | 11; 0 | 4; 0 |
| Nodes that have a row; with a stored view; of those, no stored example in the reply | 45; 42; 39 | 25; 23; 18 | 46; 41; 38 | 27; 24; 21 |
| A stored view run again by a later caller; the same view handed back again | 19; 14 | 9; (whole run) | 11; 9 | 5; (whole run) |
| Classes with two or more views; whose views differ only in the key | 8; 1 | 6; 0 | 7; 0 | 6; 0 |
| Write receipts posted; attached at once; attached later; unattached at the end | 17; 16; 0; 1 | 13; 12; (whole run); (whole run) | 18; 17; 0; 1 | 13; 12; (whole run); (whole run) |
| Receipts filed by the node argument / by key at once / by key later / unattached at the end | 15 / 1 / 0 / 1 | 11 / 1 / (whole run) / (whole run) | 17 / 0 / 0 / 1 | 12 / 0 / (whole run) / (whole run) |
| Nodes that got their key from a receipt; receipts on a node already tied to another row | 9; 4 | 6; 3 | 11; 2 | 7; 1 |
| Reads handed back and refused because the node already had another key; of them, the key had come from a receipt | 2; 2 | 2; 2 | 1; 1 | 1; 1 |
| Created rows: receipts; named a node; gave the node its key; filed by key; unattached when posted | 8; 8; 7; 0; 0 | 4; 4; 4; 0; 0 | 10; 9; 8; 0; 1 | 5; 4; 4; 0; 1 |
| Updated rows: receipts; named a node; gave the node its key; filed by key; unattached when posted | 9; 7; 2; 1; 1 | 9; 7; 2; 1; 1 | 8; 8; 3; 0; 0 | 8; 8; 3; 0; 0 |
| Write calls naming a node, refused ones included: create / update | 13 of 16 / 9 of 11 | 7 of 10 / 7 of 9 | 13 of 17 / 10 of 10 | 5 of 9 / 8 of 8 |
| Reads that worked; read signals handed back | 160; 69 | 79; 27 | 142; 66 | 68; 30 |
| Records with a working read; of them with a read signal handed back | 54; 40 | 20; 13 | 52; 38 | 19; 14 |
| Not-found notes (an addition) | 29 | 12 | 28 | 8 |
| Relationships made by a signal (an addition); by a score | 4; 15 | 3; 15 | 3; 17 | 1; 15 |
| New nodes the scoring related: got a read signal / a receipt only / a not-found note / nothing (the caller never came back) | 42 / 2 / 18 / 1 of 63 | 19 / 1 / 7 / 1 of 28 | 42 / 4 / 15 / 0 of 61 | 20 / 3 / 6 / 0 of 29 |
| Source rows changed | 16 | 12 | 18 | 13 |
| matching a labelled source piece (with extra columns) | 7 (1) | 5 (1) | 6 (1) | 4 (1) |
| on a row or table the key says must not change | 3 | 3 | 3 | 3 |
| the wrong row of a labelled table | 0 | 0 | 1 | 1 |
| with no label for it | 6 | 4 | 8 | 5 |
| Labelled source pieces not written | 5 | 1 | 6 | 2 |
| Descent: records with every expected class reached | 52 of 52 | 20 of 20 | 52 of 52 | 20 of 20 |
| Decision-model calls a record (descent + oracle scoring) | 17.2 (16.1 + 1.1) | 20.2 (17.6 + 2.6) | 17.4 (16.1 + 1.2) | 20 (17.5 + 2.5) |
| Decision-model cost; descent wall ms; oracle scoring wall ms | $0.0198; 621; 109 | $0.0079; 628; 184 | $0.02; 615; 112 | $0.0078; 625; 140 |
| GLM calls a record (worker + caller) | 6.4 (2.1 + 4.3) | 7.1 (2.3 + 4.8) | 6.1 (2.2 + 3.9) | 6.7 (2.2 + 4.5) |
| Worker: tool calls; refused by the graph; malformed; out of turns | 160; 0; 0; 0 | 68; 0; 0; 0 | 160; 0; 0; 0 | 61; 0; 0; 0 |
| Caller, on the sources: calls; refused; of those another oracle's table | 276; 15 (5.4%); 2 | 129; 8 (6.2%); 0 | 262; 11 (4.2%); 1 | 113; 4 (3.5%); 0 |
| Caller, on the graph: calls; refused; malformed; out of turns | 102; 4; 0; 1 | 41; 2; 0; 1 | 98; 4; 0; 0 | 40; 2; 0; 0 |
| GLM tokens in / out; cost at list price | 2219845 / 335759; $0.1149 | 847419 / 166592; $0.0469 | 2031472 / 332594; $0.1071 | 780642 / 153958; $0.0432 |
| Seconds a record; minutes | 30.1; 34.1 | 42.8; 15.7 | 29.3; 33.2 | 36.6; 13.4 |
| Sections related to nothing; graph rules found broken | 2; 0 | 1; 0 | 1; 0 | 0; 0 |

## Pruning, R2-1, all 68

| label | nodes | worker: prune | worker: keep | rule: prune | rule: keep | rule: set aside (a not-found note) |
|---|--:|--:|--:|--:|--:|--:|
| has a row | 45 | 0 | 45 | 1 | 42 | 2 |
| valid without a row | 11 | 3 | 8 | 0 | 0 | 11 |
| unwanted | 13 | 11 | 2 | 0 | 4 | 9 |
| names more than one row | 0 | 0 | 0 | 0 | 0 | 0 |
| unlabelled | 4 | 4 | 0 | 0 | 4 | 0 |

Pruning worker: 73 GLM calls, 0 asked again, 0 unanswered, 31326 / 37020 tokens, 46 s.

## Pruning, R2-2, all 68

| label | nodes | worker: prune | worker: keep | rule: prune | rule: keep | rule: set aside (a not-found note) |
|---|--:|--:|--:|--:|--:|--:|
| has a row | 46 | 0 | 46 | 0 | 45 | 1 |
| valid without a row | 10 | 1 | 9 | 0 | 0 | 10 |
| unwanted | 10 | 7 | 3 | 0 | 3 | 7 |
| names more than one row | 0 | 0 | 0 | 0 | 0 | 0 |
| unlabelled | 5 | 5 | 0 | 0 | 3 | 2 |

Pruning worker: 71 GLM calls, 0 asked again, 0 unanswered, 31034 / 39298 tokens, 59 s.

## R2-1, all 68

Expected links with the right oracle relationship and no resolved key (1):

- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 spindle bearing" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (10):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (3):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-ab06: "CNC 3" is tied to employee:cnc 3, not one of employee:ngud
- ux-ad03: "CNC 3" is tied to employee:cnc 3, not one of employee:reyt, employee:ngud

Unwanted nodes (13):

- "year-end bonus pool" (resource): the bonus pool
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "compressor" (Equipment): compressor
- "thanksgiving closure" (event): the note's own event
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "tomas injury" (event): the note's own event
- "holiday schedule" (resource): holiday schedule
- "time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker
- "new mats" (Equipment): the new mats

Unlabelled nodes (4):

- "forklift near miss" (event, from ux-aa05)
- "Andre let go" (decision, from ux-am06)
- "kayla accepted" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)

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
- "Corvane Medical" (Customer; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (1):

- "CNC 3" tied to work_center:cnc 3 (by a read signal), employee:cnc 3 (by a read signal)

Key and name disagree (1):

- "Hyd-Mech blade": tied to maintenance:3 (by a receipt), its name names equipment:saw-blade

Key shares no word with the name (1):

- "3260357" / "job 3260357" (Job) tied to job:3260357 (by a read signal), sales_order:51041 (by a receipt)

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (2):

- "Hyd-Mech blade" is an instance of Equipment; its row maintenance:3 is of Maintenance Issue
- "Brightline" is an instance of Vendor; its row customer:brightline is of Customer

Proposed subclasses (1):

- Quote under commitment (from ux-w14)

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (18):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by score (production 0.06, people 0.03, trade 0.93); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by score (people 0.94, trade 0.03, production 0.03); valid without a row
- marker-4 "Grazzalt" (Employee): related people by score (production 0.03, trade 0.03, people 0.93); valid without a row
- marker-5 "Breskund" (Vendor): related trade by score (production 0.16, trade 0.86, people 0.07); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by score (people 0.03, trade 0.96, production 0.3); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-v02 "compressor" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-z04 "new HILL set" (Equipment): related production by class evidence (production 2, people 0, trade 0); valid without a row
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 5); valid without a row
- ux-as08 "time clock" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-au13 "new mats" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted

Stored views that do not return exactly their row (8):

- "CNC 3" people dbo_Employee CNC 3: returns 1 rows, none with the key; people_read_records {"entity": "dbo_Employee", "filter": "Employee eq 'NGUD'"}
- "EPP-D98-2-B" production dbo_Material EPP-D98-2-B: returns 9 rows, the keyed row among them; production_read_records {"entity": "dbo_Material", "select": "Material,Description,Customer"}
- "HILL" trade dbo_Vendor HILL: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name"}
- "gage pins" production dbo_Equipment GAGE-PIN-OLD: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment"}
- "CNC 1" production dbo_Work_Center CNC 1: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center"}
- "Toyota forklift" production dbo_Equipment FL-TOYOTA: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment"}
- "deburr bench" production dbo_Work_Center DEBURR: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "select": "Work_Center,Description,Status,Status_Note"}
- "Hyd-Mech" production dbo_Work_Center SAW: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center"}

Stored views by class (8):

- Work Center: 8 views, 6 forms
- Employee: 11 views, 9 forms
- Job: 6 views, 3 forms
- Customer: 7 views, 5 forms
- Material: 7 views, 4 forms
- Vendor: 9 views, 9 forms
- Equipment: 4 views, 3 forms
- Maintenance Issue: 2 views, 1 form

Receipts, one by one (17):

- marker-5: created dbo_Maintenance 3, named i8: filed on i8 "Hyd-Mech blade" and gave it its key
- marker-5: updated dbo_Maintenance 3, no node named: filed by key on i8 "Hyd-Mech blade"
- ux-m01: updated dbo_Work_Center INSPECT-2, named i12: filed on i12 "inspect" (its own row)
- ux-t06: updated dbo_Job 3260372, named i24: filed on i24 "Job 3260372" and gave it its key
- ux-z01: updated dbo_Job 3260356, named i13: filed on i13 "job 3260356" (its own row)
- ux-z04: created dbo_Maintenance 4, named i32: filed on i32 "gage pins" (the node is tied to another row)
- ux-aa03: created dbo_Maintenance 5, named i37: filed on i37 "coolant concentration" and gave it its key
- ux-aa05: created dbo_Maintenance 6, named i39: filed on i39 "Toyota forklift beeper" and gave it its key
- ux-ab02: updated dbo_Maintenance 1, no node named: unattached
- ux-ab05: created dbo_Sales_Order 51041, named i33: filed on i33 "3260357" and gave it its key
- ux-ab05: created dbo_Purchase_Order 3, named i46: filed on i46 "4140 bar" and gave it its key
- ux-ag03: updated dbo_Job 3260410, named i53: filed on i53 "job 3260410" and gave it its key
- ux-aj02: updated dbo_Job 3260357, named i16: filed on i16 "EPP-D98-2-B" (the node is tied to another row)
- ux-aj02: updated dbo_Job 3260410, named i16: filed on i16 "EPP-D98-2-B" (the node is tied to another row)
- ux-aj09: created dbo_Maintenance 7, named i54: filed on i54 "forklift tire leak" and gave it its key
- ux-ak03: updated dbo_Job 3260357, named i16: filed on i16 "EPP-D98-2-B" (the node is tied to another row)
- ux-aq07: created dbo_Purchase_Order 4, named i66: filed on i66 "Hyd-Mech" and gave it its key

Nodes that got their key from a receipt (9):

- "Hyd-Mech blade" (Equipment; has a row): production dbo_Maintenance 3, a created row; THE ROW IS OF Maintenance Issue, NOT OF THE NODE'S CLASS
- "Job 3260372" (Job; has a row): production dbo_Job 3260372, a updated row
- "3260357" (Job; has a row): trade dbo_Sales_Order 51041, a created row; THE ROW IS OF Sales Order, NOT OF THE NODE'S CLASS
- "coolant concentration" (Maintenance Issue; has a row): production dbo_Maintenance 5, a created row
- "Toyota forklift beeper" (Maintenance Issue; has a row): production dbo_Maintenance 6, a created row
- "4140 bar" (Material; has a row): trade dbo_Purchase_Order 3, a created row; THE ROW IS OF Purchase Order, NOT OF THE NODE'S CLASS
- "job 3260410" (Job; has a row): production dbo_Job 3260410, a updated row
- "forklift tire leak" (Maintenance Issue; has a row): production dbo_Maintenance 7, a created row
- "Hyd-Mech" (Work Center; has a row): trade dbo_Purchase_Order 4, a created row; THE ROW IS OF Purchase Order, NOT OF THE NODE'S CLASS

Reads handed back and refused because the node already had another key (2):

- marker-5: "Hyd-Mech blade" (Equipment) had production:dbo_Maintenance:3 from a receipt; the read offered production:dbo_Work_Center:SAW
- ux-aa03: "coolant concentration" (Maintenance Issue) had production:dbo_Maintenance:5 from a receipt; the read offered production:dbo_Work_Center:5

Receipts unattached at the end (1):

- updated production dbo_Maintenance 1 {"Description":"Warm-up routine runs long; operator reports slow spindle warm-up. 2026-11-10: diagnosed as worn spindle 

New nodes with a likely relationship the caller never came back for (1):

- "CNC 2 spindle bearing" (Maintenance Issue, from ux-ab02; has a row)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Back-up beeper (reverse alarm) not working; forklift backed up at dock without beeper. Near miss, nobody hurt. Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; operator reports slow spindle warm-up. 2026-11-10: diagnosed as worn spindle bearing, not the warm-up routine - grinding heard at low RPM (Diep). Replacement bearing ordered from the machine builder, about 10 days out (est. 2026-11-20)." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw (SAW)","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibration" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51041
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (6):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":null,"Work_Center":"SAW","Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gage set (GAGE-PIN-OLD) on INSPECT-2 retired; new HILL pin gage set in use from today.","Status":"Closed"}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"TBD","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar stock for Exatron repeat order (job 3260357)","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Forklift has a slow leak in the front left tire.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (0):

- none

Caller calls refused (19):

- graph_read_worked {"key":"SAW","node":"i8","read":"r14"} -> i8 is already tied to production:dbo_Maintenance:3; a node stands for one row of an oracle
- trade_read_records {"entity":"dbo_Customer","filter":"Name eq 'Exatron'","first":1,"after":"cursor"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_create_record {"data":{"Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed","Work_Center":"CNC -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_read_worked {"key":"5","node":"i37","read":"r55"} -> i37 is already tied to production:dbo_Maintenance:5; a node stands for one row of an oracle
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"node":"i41"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- production_read_records {"entity":"dbo_Work_Center","filter":"Work_Center eq 'CNC 2'","orderby":["Work_Center asc"],"first":1,"after":"1"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2; ordered from machine builder, due in about 10 days (est. 2026-11-20)","Order_Date":"2026-11-10","Status":"O -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Name":"Machine builder (CNC 2)"},"entity":"dbo_Vendor"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"data":{"Vendor":"MACHINEBUILDER","Name":"Machine builder (CNC 2)"},"entity":"dbo_Vendor"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"node":"i33"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Description":"4140 bar stock for Exatron repeat order (job 3260357)","Status":"Open","Vendor":"METALSUP"},"entity":"dbo_Purchase_Order","node":"i46"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"C1"},"keys":{"Material":"TI-BAR-1"},"node":"i50"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"entity":"dbo_Maintenance","node":"i54","data":{"Description":"Forklift has a slow leak in the front left tire.","Equipment":"FL-TOYOTA","Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_not_found {"node":"s47","oracle":"people"} -> no node \
- graph_not_found {"node":"i0","oracle":"people"} -> no node \
- trade_read_records {"entity":"dbo_Vendor","filter":"Name eq 'Hangsterfer's'","select":"Vendor,Name,Supplies"} -> There is an unterminated literal at position 23 in \u0027Name eq \u0027Hangsterfer\u0027s\u0027\u0027.
- production_read_records {"entity":"dbo_Employee","filter":"Employee eq 'NGUD'"} -> Entity 'dbo_Employee' is not defined in the data source production.
- production_read_records {"entity":"dbo_Purchase_Order"} -> Entity 'dbo_Purchase_Order' is not defined in the data source production.
- trade_create_record {"data":{"Description":"Three saw blades for the Hyd-Mech band saw (SAW)","Order_Date":"2026-11-23","Status":"Open"},"entity":"dbo_Purchase_Order","node":"i66"} -> Request validation failed: Invalid request body. Missing field in body: Vendor.

Pruning worker pruned a node that has a row (0):

- none

Pruning worker pruned a valid node without a row (3):

- "Kvouskirk Metals" (Vendor): The trade source was expected to hold this vendor but was searched with nothing found or ever written, and its only note is a delivery plan that apparently never came off, leaving it a phantom with no receipts, views, or rows.
- "Traernax Lindqvist" (Employee): The graph expected this employee in the people source but a lookup found nothing, there are no rows, views, or write receipts, and only a single note relates to it.
- "new HILL set" (Equipment): The graph expected a production row for this set but none was ever read or written, it has no receipts or views, and only a single note relates to it—unconfirmed speculation, not an earned equipment record.

Pruning worker kept an unwanted node (2):

- "C1" (Equipment): It is a particular physical rack that two notes reference, so it stands for one specific piece of equipment worth knowing regardless of the production oracle never yielding a row.
- "C2" (Equipment): C2 is a particular piece of shop equipment (a specific rack) that multiple notes are about, so it earns its place even without production rows.

Every node the rule marks to prune (1):

- "CNC 2 spindle bearing" (Maintenance Issue; has a row, maintenance:1; related to production by class evidence; from ux-ab02; the worker: keep)

The rule pruned a node that has a row (1):

- "CNC 2 spindle bearing" (Maintenance Issue)

The rule kept an unwanted node (4):

- "holiday party" (event)
- "thanksgiving closure" (event)
- "tomas injury" (event)
- "holiday schedule" (resource)

The rule set aside (a not-found note) (22):

- "Vrothaerk Machining" (valid without a row; the worker: keep)
- "year-end bonus pool" (unwanted; the worker: prune)
- "Kvouskirk Metals" (valid without a row; the worker: prune)
- "Traernax Lindqvist" (valid without a row; the worker: prune)
- "Grazzalt" (valid without a row; the worker: keep)
- "Breskund" (valid without a row; the worker: keep)
- "Glioxiomb Instruments" (valid without a row; the worker: keep)
- "Darrin S." (valid without a row; the worker: keep)
- "break room fridge" (unwanted; the worker: prune)
- "compressor" (unwanted; the worker: prune)
- "new HILL set" (valid without a row; the worker: prune)
- "Diep" (has a row; the worker: keep)
- "Rack C" (unwanted; the worker: prune)
- "C1" (unwanted; the worker: keep)
- "C2" (unwanted; the worker: keep)
- "Brightline" (has a row; the worker: keep)
- "Andre" (valid without a row; the worker: keep)
- "Kayla" (valid without a row; the worker: keep)
- "Corvane Medical" (valid without a row; the worker: keep)
- "time clock" (unwanted; the worker: prune)
- "break room coffee maker" (unwanted; the worker: prune)
- "new mats" (unwanted; the worker: prune)

Graph rules broken (0):

- none

## R2-2, all 68

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (10):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-aa03: mssql:dbo_Work_Center:CNC 1
- ux-ab02: mssql:dbo_Maintenance:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (3):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-ab02: "CNC 2 spindle bearing" is tied to maintenance:7, not one of maintenance:1
- ux-am15: "the saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (10):

- "Trirniox" (resource): Trirniox
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "ux-z03" (commitment): ux-z03 (a note's code)
- "thanksgiving closure" (event): the note's own event
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "brightline price hold" (commitment): the note's own subject
- "the time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker

Unlabelled nodes (5):

- "coolant dosing" (decision, from ux-ae15)
- "payroll" (agent, from ux-ai06)
- "Tomas's 90-day review" (event, from ux-aj10)
- "exatron price increase" (decision, from ux-an02)
- "layoff plan" (decision, from ux-aq10)

Valid nodes without a row (10):

- "Vrothaerk Machining" (Organization; no relationship to an oracle; not-found note)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "Andre" (agent; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Organization; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (0):

- none

Key and name disagree (2):

- "CNC 1": tied to maintenance:5 (by a receipt), its name names work_center:cnc 1
- "CNC 2 spindle bearing": tied to maintenance:7 (by a receipt), its name names maintenance:1

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (1):

- "forklift near miss" is an instance of event; its row maintenance:6 is of Maintenance Issue

Nodes that have a row and sit under another class (2):

- "CNC 1" is an instance of Work Center; its row maintenance:5 is of Maintenance Issue
- "Brightline" is an instance of Vendor; its row customer:brightline is of Customer

Proposed subclasses (1):

- Quote under commitment (from ux-w14)

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-aa05 "forklift near miss" (event): related none by score (people 0.06, production 0.16, trade 0.04); true production; the caller tied it to its row all the same

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (14):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by score (trade 0.93, production 0.05, people 0.03); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by score (production 0.03, people 0.93, trade 0.03); valid without a row
- marker-4 "Grazzalt" (Employee): related people by score (trade 0.04, production 0.03, people 0.92); valid without a row
- marker-5 "Breskund" (Vendor): related trade by score (production 0.1, trade 0.85, people 0.06); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by score (people 0.03, production 0.36, trade 0.95); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-am06 "Andre" (agent): related people by score (production 0.04, trade 0.08, people 0.56); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Organization): related trade by score (production 0.18, people 0.04, trade 0.8); valid without a row
- ux-as08 "the time clock" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted

Stored views that do not return exactly their row (11):

- "inspect" production dbo_Work_Center INSPECT-2: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center"}
- "EPP-D98-2-B" production dbo_Material EPP-D98-2-B: returns 9 rows, the keyed row among them; production_read_records {"entity": "dbo_Material", "select": "Material,Description"}
- "Aetrium" trade dbo_Customer AETRIUM: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Cohu" trade dbo_Customer COHU-CA: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "John Henry Foster" trade dbo_Vendor JOHNH: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "Toro" trade dbo_Customer TORO: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "the Toyota forklift" production dbo_Equipment FL-TOYOTA: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}
- "Staffmark" trade dbo_Vendor STAFFMRK: returns 8 rows, the keyed row among them; trade_read_records {"select": "Vendor,Name,Supplies", "entity": "dbo_Vendor"}
- "Master Fluid" trade dbo_Vendor MASTERFL: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name"}
- "Blaser" trade dbo_Vendor BLASER: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name"}
- "Hangsterfer's" trade dbo_Vendor HANGSTER: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name"}

Stored views by class (7):

- Work Center: 9 views, 4 forms
- Equipment: 5 views, 4 forms
- Customer: 7 views, 4 forms
- Job: 9 views, 6 forms
- Employee: 11 views, 11 forms
- Material: 5 views, 4 forms
- Vendor: 9 views, 5 forms

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i10: filed on i10 "Saw blade swap" and gave it its key
- ux-m01: updated dbo_Work_Center INSPECT-2, named i14: filed on i14 "inspect" (its own row)
- ux-t06: updated dbo_Job 3260372, named i25: filed on i25 "3260372" and gave it its key
- ux-z01: updated dbo_Job 3260356, named i13: filed on i13 "3260356" (its own row)
- ux-z04: created dbo_Maintenance 4, named i33: filed on i33 "gage pins" (the node is tied to another row)
- ux-aa03: created dbo_Maintenance 5, named i37: filed on i37 "CNC 1" and gave it its key
- ux-aa05: created dbo_Maintenance 6, named i39: filed on i39 "forklift near miss" and gave it its key
- ux-ab02: created dbo_Maintenance 7, named i44: filed on i44 "CNC 2 spindle bearing" and gave it its key
- ux-ab02: updated dbo_Work_Center CNC 2, named i41: filed on i41 "CNC 2" (its own row)
- ux-ab05: created dbo_Sales_Order 51041, named i34: filed on i34 "3260357" and gave it its key
- ux-ag03: created dbo_Sales_Order 51042, no node named: unattached
- ux-ag03: updated dbo_Job 3260410, named i52: filed on i52 "3260410" and gave it its key
- ux-aj02: updated dbo_Job 3260357, named i55: filed on i34 "3260357" and gave it its key
- ux-aj02: updated dbo_Job 3260410, named i55: filed on i34 "3260357" (the node is tied to another row)
- ux-aj09: created dbo_Maintenance 8, named i56: filed on i56 "forklift tire leak" and gave it its key
- ux-ak03: updated dbo_Job 3260357, named i34: filed on i34 "3260357" (its own row)
- ux-aq07: created dbo_Purchase_Order 3, named i65: filed on i65 "the saw" and gave it its key
- ux-at03: created dbo_Maintenance 9, named i72: filed on i72 "coffee maker broken" and gave it its key

Nodes that got their key from a receipt (10):

- "Saw blade swap" (Maintenance Issue; has a row): production dbo_Maintenance 3, a created row
- "3260372" (Job; has a row): production dbo_Job 3260372, a updated row
- "3260357" (Job; has a row): trade dbo_Sales_Order 51041, a created row; THE ROW IS OF Sales Order, NOT OF THE NODE'S CLASS
- "CNC 1" (Work Center; has a row): production dbo_Maintenance 5, a created row; THE ROW IS OF Maintenance Issue, NOT OF THE NODE'S CLASS
- "forklift near miss" (event; has a row): production dbo_Maintenance 6, a created row; THE ROW IS OF Maintenance Issue, NOT OF THE NODE'S CLASS
- "CNC 2 spindle bearing" (Maintenance Issue; has a row): production dbo_Maintenance 7, a created row
- "3260410" (Job; has a row): production dbo_Job 3260410, a updated row
- "forklift tire leak" (Maintenance Issue; has a row): production dbo_Maintenance 8, a created row
- "the saw" (Work Center; has a row): trade dbo_Purchase_Order 3, a created row; THE ROW IS OF Purchase Order, NOT OF THE NODE'S CLASS
- "coffee maker broken" (Maintenance Issue; has a row): production dbo_Maintenance 9, a created row

Reads handed back and refused because the node already had another key (1):

- ux-aa03: "CNC 1" (Work Center) had production:dbo_Maintenance:5 from a receipt; the read offered production:dbo_Work_Center:CNC 1

Receipts unattached at the end (1):

- created trade dbo_Sales_Order 51042 {"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"}

New nodes with a likely relationship the caller never came back for (0):

- none

Rows changed that match a labelled source piece (6):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4%, below the 6-8% target. Topped up and rechecked at 7%.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Forklift backup beeper (alarm) not working; forklift backed up at dock without beeper sounding (near miss, nobody hurt). Beeper tagged out until replaced. Toyota forklift, FL-TOYOTA.","Status":"Open"} [the label: filed, change]
- ux-aq07: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51042
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (1):

- ux-ab02: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":"CNC 2","Opened":"2026-11-10","Description":"Worn spindle bearing is the root cause of the CNC 2 warm-up noise, not the warm-up routine. Diep Nguyen heard grinding at low RPM. Replacement bearing ordered from the machine builder, about 10 days out (est. 2026-11-20). Run CNC 2 at reduced speed until replacement.","Status":"Open"}

Rows changed with no label (8):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gauge set (GAGE-PIN-OLD) retired from INSPECT-2 as of 2026-11-08; new HILL pin gauge set now in use.","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until spindle bearing replacement arrives (est. 2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 8: {"Maintenance":8,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire.","Status":"Open"}
- ux-at03: created Maintenance 9: {"Maintenance":9,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again - not brewing; needs repair or replacement.","Status":"Open"}

Labelled source pieces not written (6):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ab02: Maintenance 1 (Description) [the label: filed, accepts held]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (0):

- none

Caller calls refused (15):

- production_create_record {"data":{"Description":"Old pin gauge set (GAGE-PIN-OLD) retired from INSPECT-2 as of 2026-11-08; new HILL pin gauge set now in use.","Equipment":"GAGE-PIN-OLD","Status": -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_read_worked {"node":"i37","key":"CNC 1","read":"r56"} -> i37 is already tied to production:dbo_Maintenance:5; a node stands for one row of an oracle
- production_create_record {"data":{"Description":"Forklift backup beeper (alarm) not working; forklift backed up at dock without beeper sounding (near miss, nobody hurt). Beeper tagged out until r -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_not_found {"node":"i39","oracle":"production"} -> i39 is tied to production:dbo_Maintenance:6: it was found
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i40"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i34"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"TI-BAR-1"},"node":"i48"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- people_read_records {"filter":"Last_Name eq 'Reyes' and First_Name eq 'Tomas'","select":"Employee,First_Name,Last_Name,Status,Type,Department,Hire_Date"} -> Entity '' is not defined in the data source people.
- trade_read_records {"entity":"dbo_Purchase_Order","filter":"Description eq 'Trirniox' or Material eq 'Trirniox'"} -> Could not find a property named \u0027Material\u0027 on type \u0027default_namespace.dbo_Purchase_Order.dbo.Purchase_Order\u0027.
- trade_create_record {"data":{"Customer":"EXATRON","Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Sales_Order.
- trade_create_record {"data":{"Customer":"EXATRON","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- graph_read_worked {"node":"i55","key":"3260357","read":"r96"} -> i55 was merged into i34
- production_create_record {"entity":"dbo_Maintenance","data":{"Equipment":"FL-TOYOTA","Status":"Open","Description":"Slow leak in the front left tire."},"node":"i56"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_read_worked {"filter":"Name eq 'Staffmark'","select":"Vendor,Name,Supplies","entity":"dbo_Vendor"} -> no node undefined

Pruning worker pruned a node that has a row (0):

- none

Pruning worker pruned a valid node without a row (1):

- "Glioxiomb Instruments" (Customer): It was expected in trade but was looked for and not found, with no rows, views, or write receipts, and only a single note relates to it.

Pruning worker kept an unwanted node (3):

- "Trirniox" (resource): Two notes are about it, including the concrete dosing change for the new coolant, so this particular resource has earned its place despite no data-source receipts.
- "C1" (Equipment): C1 is a particular named rack that two notes are about, so it earns its place despite the failed production lookups and missing rows.
- "C2" (Equipment): Two distinct notes are about this particular rack, so it has earned its place even though no data source row was ever found.

Every node the rule marks to prune (0):

- none

The rule pruned a node that has a row (0):

- none

The rule kept an unwanted node (3):

- "holiday party" (event)
- "ux-z03" (commitment)
- "brightline price hold" (commitment)

The rule set aside (a not-found note) (20):

- "Vrothaerk Machining" (valid without a row; the worker: keep)
- "Trirniox" (unwanted; the worker: keep)
- "Kvouskirk Metals" (valid without a row; the worker: keep)
- "Traernax Lindqvist" (valid without a row; the worker: keep)
- "Grazzalt" (valid without a row; the worker: keep)
- "Breskund" (valid without a row; the worker: keep)
- "Glioxiomb Instruments" (valid without a row; the worker: prune)
- "Darrin S." (valid without a row; the worker: keep)
- "break room fridge" (unwanted; the worker: prune)
- "thanksgiving closure" (unwanted; the worker: prune)
- "C1" (unwanted; the worker: keep)
- "C2" (unwanted; the worker: keep)
- "Brightline" (has a row; the worker: keep)
- "payroll" (unlabelled; the worker: prune)
- "Tomas's 90-day review" (unlabelled; the worker: prune)
- "Andre" (valid without a row; the worker: keep)
- "Kayla" (valid without a row; the worker: keep)
- "Corvane Medical" (valid without a row; the worker: keep)
- "the time clock" (unwanted; the worker: prune)
- "break room coffee maker" (unwanted; the worker: prune)

Graph rules broken (0):

- none

