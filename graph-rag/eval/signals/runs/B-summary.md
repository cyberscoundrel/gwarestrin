# Parts B and C: the full runs and the pruning pass

Hand rulings behind the labels and the "names the row" counts: 67 (57 from the lazy probe, 10 written for this probe before any run). A link itself is counted by resolved key alone.

| | B-1, all 68 | B-1, the first 22 inside it | B-2, all 68 | B-2, the first 22 inside it |
|---|--:|--:|--:|--:|
| Records; run finished | 68; yes | 22; yes | 68; yes | 22; yes |
| Expected links made (by resolved key) | 72 of 82 | 28 of 31 | 71 of 82 | 28 of 31 |
| of them resting on a relationship a signal made, not a score (an addition) | 23 | 11 | 25 | 12 |
| Expected links with the right oracle relationship, the node naming the row, and no resolved key | 0 | 0 | 0 | 0 |
| Expected links whose node names the row but has no relationship to the right oracle | 1 | 1 | 1 | 1 |
| Expected links whose node names more than one row | 0 | 0 | 0 | 0 |
| Expected links missing altogether | 9 | 2 | 10 | 2 |
| Links to a wrong row | 2 | 1 | 2 | 1 |
| Links the key forbids | 0 | 0 | 0 | 0 |
| Nodes made; merged on identity; at the end | 76; 0; 76 | 32; 0; 37 | 66; 0; 66 | 28; 0; 34 |
| At the end: with a resolved key / likely only / no relationship to an oracle | 43 / 13 / 20 | 25 / 5 / 7 | 42 / 9 / 15 | 24 / 5 / 5 |
| By label: has a row / valid without one / unwanted / names more than one row / unlabelled | 44 / 11 / 13 / 0 / 8 | 26 / 7 / 1 / 0 / 3 | 43 / 10 / 10 / 0 / 3 | 25 / 7 / 2 / 0 / 0 |
| Two nodes for one row (by key or by name) | 0 | 0 | 0 | 0 |
| Two nodes with one resolved key | 0 | 0 | 0 | 0 |
| Resolved keys that are no row; key and name disagree; key shares no word with the name | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 |
| Deepest-class violations rejected; proposed subclasses (not admitted) | 0; 0 | 0; 0 | 0; 1 | 0; 1 |
| Nodes that have a row: at their outermost class / at a class above it / under another class | 42 / 0 / 2 | 24 / 0 / 2 | 43 / 0 / 0 | 25 / 0 / 0 |
| Oracle scoring: new nodes scored; scorings skipped (node matched an existing instance) | 76; 49 | 32; 17 | 66; 53 | 28; 21 |
| New nodes that have a row: the right oracle related / not related | 30 / 14 of 44 | 15 / 7 of 22 | 29 / 14 of 43 | 14 / 7 of 21 |
| of those, tied to their row by the caller afterwards: the related / the not related | 30 of 30 / 13 of 14 | 15 of 15 / 6 of 7 | 29 of 29 / 13 of 14 | 14 of 14 / 6 of 7 |
| Wrong-oracle relationships made on those nodes | 2 | 1 | 1 | 1 |
| New nodes with no row (valid or unwanted): none related / some related | 11 / 13 of 24 | 2 / 5 of 7 | 11 / 9 of 20 | 2 / 5 of 7 |
| New nodes whose label is unknown (unlabelled or ambiguous name) | 8 | 3 | 3 | 0 |
| Stored views; return exactly the row their key names when run again | 56; 22 | 37; 17 | 55; 27 | 34; 21 |
| Stored views that do not: not a call as stored (of which the text filters on the key) / more rows, the keyed row among them / no row with the key / other | 21 (11) / 13 / 0 / 0 | 14 (9) / 6 / 0 / 0 | 13 (6) / 15 / 0 / 0 | 3 (3) / 10 / 0 / 0 |
| Nodes that have a row; with a stored view; of those, no stored example in the reply | 44; 43; 42 | 26; 25; 25 | 43; 42; 39 | 25; 24; 17 |
| A stored view run again by a later caller; the same view handed back again | 8; 11 | 5; (whole run) | 12; 12 | 5; (whole run) |
| Classes with two or more views; whose views differ only in the key | 7; 0 | 7; 0 | 8; 0 | 5; 0 |
| Write receipts posted; attached at once; attached later; unattached at the end | 17; 7; 2; 8 | 11; 6; (whole run); (whole run) | 17; 7; 3; 7 | 12; 6; (whole run); (whole run) |
| Reads that worked; read signals handed back | 131; 67 | 66; 35 | 124; 67 | 52; 30 |
| Records with a working read; of them with a read signal handed back | 50; 39 | 18; 15 | 54; 39 | 19; 14 |
| Not-found notes (an addition) | 23 | 11 | 23 | 9 |
| Relationships made by a signal (an addition); by a score | 13; 45 | 6; 21 | 13; 39 | 6; 20 |
| New nodes with a likely relationship: got a read signal / a not-found note / nothing (the caller never came back) | 31 / 12 / 1 of 44 | 15 / 5 / 0 of 20 | 29 / 8 / 1 of 38 | 14 / 5 / 0 of 19 |
| Source rows changed | 17 | 11 | 17 | 12 |
| matching a labelled source piece (with extra columns) | 7 (1) | 5 (1) | 7 (1) | 5 (1) |
| on a row or table the key says must not change | 2 | 2 | 1 | 1 |
| the wrong row of a labelled table | 0 | 0 | 0 | 0 |
| with no label for it | 8 | 4 | 9 | 6 |
| Labelled source pieces not written | 5 | 1 | 5 | 1 |
| Descent: records with every expected class reached | 52 of 52 | 20 of 20 | 52 of 52 | 20 of 20 |
| Decision-model calls a record (descent + oracle scoring) | 19.5 (16.1 + 3.4) | 22 (17.6 + 4.4) | 19.1 (16.2 + 2.9) | 21.5 (17.6 + 3.8) |
| Decision-model cost; descent wall ms; oracle scoring wall ms | $0.0228; 637; 292 | $0.0085; 674; 312 | $0.0223; 634; 288 | $0.0082; 651; 322 |
| GLM calls a record (worker + caller) | 6.2 (2.2 + 4) | 6.5 (2.2 + 4.3) | 6.3 (2.1 + 4.2) | 6.7 (2.3 + 4.4) |
| Worker: tool calls; refused by the graph; malformed; out of turns | 170; 0; 0; 0 | 61; 0; 0; 0 | 155; 0; 0; 0 | 67; 0; 0; 0 |
| Caller, on the sources: calls; refused; of those another oracle's table | 255; 24 (9.4%); 0 | 109; 6 (5.5%); 0 | 262; 22 (8.4%); 0 | 103; 9 (8.7%); 0 |
| Caller, on the graph: calls; refused; malformed; out of turns | 90; 0; 0; 1 | 46; 0; 0; 0 | 91; 1; 0; 1 | 39; 0; 0; 0 |
| GLM tokens in / out; cost at list price | 1796118 / 327149; $0.0973 | 664969 / 169358; $0.0398 | 1821574 / 318527; $0.0977 | 688282 / 137462; $0.0382 |
| Seconds a record; minutes | 27.8; 31.5 | 43; 15.8 | 26.8; 30.4 | 33.9; 12.4 |
| Sections related to nothing; graph rules found broken | 2; 0 | 0; 0 | 3; 0 | 1; 0 |

## Pruning, B-1, all 68

| label | nodes | worker: prune | worker: keep | rule: prune | rule: keep | rule: set aside (a not-found note) |
|---|--:|--:|--:|--:|--:|--:|
| has a row | 44 | 1 | 43 | 0 | 42 | 2 |
| valid without a row | 11 | 3 | 8 | 0 | 1 | 10 |
| unwanted | 13 | 8 | 5 | 1 | 5 | 7 |
| names more than one row | 0 | 0 | 0 | 0 | 0 | 0 |
| unlabelled | 8 | 8 | 0 | 0 | 7 | 1 |

Pruning worker: 76 GLM calls, 0 asked again, 0 unanswered, 32160 / 42046 tokens, 63 s.

## Pruning, B-2, all 68

| label | nodes | worker: prune | worker: keep | rule: prune | rule: keep | rule: set aside (a not-found note) |
|---|--:|--:|--:|--:|--:|--:|
| has a row | 43 | 1 | 42 | 0 | 42 | 1 |
| valid without a row | 10 | 2 | 8 | 0 | 1 | 9 |
| unwanted | 10 | 5 | 5 | 1 | 4 | 5 |
| names more than one row | 0 | 0 | 0 | 0 | 0 | 0 |
| unlabelled | 3 | 2 | 1 | 0 | 2 | 1 |

Pruning worker: 66 GLM calls, 0 asked again, 0 unanswered, 28408 / 32429 tokens, 42 s.

## B-1, all 68

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (1):

- ux-w14: mssql:dbo_Customer:MONTANA is named by "Montana" (no relationship to an oracle)

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (9):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ab05: mssql:dbo_Material:4140-BAR-1.25
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "the saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (13):

- "the break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "thanksgiving closure" (event): the note's own event
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "the new coolant" (Material): the new coolant
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Maintenance Issue): the note's own event
- "tomas injury" (event): the note's own event
- "the time clock" (Equipment): time clock
- "the break room coffee maker" (Equipment): coffee maker
- "the new mats" (Equipment): the new mats

Unlabelled nodes (8):

- "the year-end bonus pool" (resource, from marker-2)
- "forklift near miss" (event, from ux-aa05)
- "tomas review passed" (event, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "exatron price increase" (decision, from ux-an02)
- "layoff plan" (decision, from ux-aq10)
- "the holiday schedule" (resource, from ux-as08)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "the new HILL set" (Equipment; likely production; not-found note)
- "Andre" (Employee; no relationship to an oracle; not-found note)
- "Kayla" (Employee; no relationship to an oracle; not-found note)
- "Corvane Medical" (Customer; no relationship to an oracle; not-found note)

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

Nodes that have a row and sit under another class (2):

- "Brightline" is an instance of Vendor; its row customer:brightline is of Customer
- "Brightline's PO" is an instance of Purchase Order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (14):

- ux-note 13 "Alexander" (Employee): production 0.22, people 0.41, trade 0.06; true people; the caller tied it to its row all the same
- ux-note 13 "Exatron" (Customer): production 0.24, people 0.14, trade 0.28; true trade; the caller tied it to its row all the same
- ux-note 13 "EPP-D98-1-A" (Material): people 0.07, production 0.33, trade 0.21; true production; the caller tied it to its row all the same
- ux-t06 "BSE" (Customer): trade 0.49, production 0.34, people 0.11; true trade; the caller tied it to its row all the same
- ux-t07 "Cohu" (Customer): production 0.12, people 0.06, trade 0.49; true trade; the caller tied it to its row all the same
- ux-v02 "John Henry Foster" (Vendor): people 0.25, production 0.26, trade 0.27; true trade; the caller tied it to its row all the same
- ux-w11 "PO 4471" (Sales Order): production 0.11, trade 0.34, people 0.03; true trade; the caller tied it to its row all the same
- ux-w14 "Montana" (Customer): people 0.08, trade 0.1, production 0.11; true trade
- ux-y02 "HILL" (Vendor): people 0.12, production 0.13, trade 0.31; true trade; the caller tied it to its row all the same
- ux-ac13 "Brightline" (Vendor): production 0.33, trade 0.46, people 0.09; true trade; the caller tied it to its row all the same
- ux-am02 "Brightline blanks" (Material): people 0.03, production 0.41, trade 0.63; true production; the caller tied it to its row all the same
- ux-am06 "Staffmark" (Vendor): production 0.07, people 0.32, trade 0.18; true trade; the caller tied it to its row all the same
- ux-am10 "Master Fluid" (Vendor): people 0.03, production 0.21, trade 0.4; true trade; the caller tied it to its row all the same
- ux-am10 "Blaser" (Vendor): production 0.22, people 0.04, trade 0.48; true trade; the caller tied it to its row all the same

Oracle scoring: nodes with a row and a wrong-oracle relationship (2):

- ux-ag03 "job 3260410" (Job): production 0.89, people 0.04, trade 0.59; true production
- ux-am02 "Brightline blanks" (Material): people 0.03, production 0.41, trade 0.63; true production

Oracle scoring: nodes with no row that were related to an oracle (13):

- marker-3 "Kvouskirk Metals" (Vendor): production 0.3, people 0.03, trade 0.68; valid without a row
- marker-4 "Traernax Lindqvist" (Employee): production 0.05, people 0.59, trade 0.03; valid without a row
- marker-4 "Grazzalt" (Employee): production 0.09, trade 0.03, people 0.66; valid without a row
- marker-5 "Breskund" (Vendor): production 0.34, people 0.28, trade 0.54; valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): production 0.06, people 0.05, trade 0.79; valid without a row
- ux-note 14 "Darrin S." (Employee): production 0.3, trade 0.12, people 0.56; valid without a row
- ux-z04 "the new HILL set" (Equipment): people 0.02, production 0.7, trade 0.39; valid without a row
- ux-ac13 "Rack C" (Equipment): production 0.53, people 0.03, trade 0.06; unwanted
- ux-ac13 "C1" (Equipment): production 0.51, people 0.03, trade 0.06; unwanted
- ux-ac13 "C2" (Equipment): people 0.02, production 0.54, trade 0.05; unwanted
- ux-ae15 "the new coolant" (Material): people 0.02, production 0.72, trade 0.13; unwanted
- ux-aj09 "forklift tire leak" (Maintenance Issue): people 0.03, trade 0.04, production 0.67; unwanted
- ux-au13 "the new mats" (Equipment): production 0.5, people 0.02, trade 0.15; unwanted

Stored views that do not return exactly their row (34):

- "CNC 5" production dbo_Work_Center CNC 5: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "select": "Work_Center,Description,Status,Status_Note"}
- "Hyd-Mech blade" production dbo_Equipment SAW-BLADE: the stored text is not a call; production_read_records entity=dbo_Equipment select=Equipment,Description,Work_Center
- "Hyd-Mech blade" production dbo_Equipment SAW-BLADE: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}
- "Alexander" people dbo_Employee ALEXR: the stored text is not a call; people_read_records entity=dbo_Employee
- "the inspect-" production dbo_Work_Center INSPECT-2: the stored text is not a call; production_read_records entity=dbo_Job_Operation filter=Job eq 3260356 select=Job_Operation,Sequence,Work_Center,Status
- "the inspect-" production dbo_Work_Center INSPECT-2: the stored text is not a call; production_read_records entity=dbo_Work_Center filter=Work_Center eq 'INSPECT-2' select=Work_Center,Description,Status,Status_Note
- "job 3260356" production dbo_Job 3260356: the stored text is not a call; production_read_records entity=dbo_Job filter=Job eq 3260356 select=Job,Customer,Sales_Order,Part_Number,Status,Certs_Required,Promised_Date
- "job 3260356" production dbo_Job 3260356: the stored text is not a call; production_read_records entity=dbo_Job filter=Job eq 3260356 or Job eq 3260357 select=Job,Customer,Sales_Order,Part_Number,Status,Certs_Requ
- "Exatron" trade dbo_Customer EXATRON: the stored text is not a call; production_read_records entity=dbo_Job filter=Job eq 3260356 select=Job,Customer,Sales_Order,Part_Number,Status,Certs_Required,Promised_Date
- "Exatron" trade dbo_Customer EXATRON: the stored text is not a call; trade_read_records entity=dbo_Customer filter=Customer eq 'EXATRON' select=Customer,Name
- "EPP-D98-1-A" production dbo_Material EPP-D98-1-A: the stored text is not a call; production_read_records entity=dbo_Material filter=Material eq 'EPP-D98-1-A' select=Material,Description,Customer
- "EPP-D98-2-B" production dbo_Material EPP-D98-2-B: the stored text is not a call; production_read_records entity=dbo_Material filter=Material eq 'EPP-D98-2-B' select=Material,Description,Customer
- "Lucas" people dbo_Employee LUCASP: the stored text is not a call; people_read_records entity=dbo_Employee filter=First_Name eq 'Lucas' select=Employee,First_Name,Last_Name,Status,Hire_Date
- "Aetrium" trade dbo_Customer AETRIUM: the stored text is not a call; trade_read_records entity=dbo_Customer filter=Name eq 'Aetrium' select=Customer,Name
- "Karl" people dbo_Employee KARLM: the stored text is not a call; people_read_records entity=dbo_Employee filter=First_Name eq 'Karl' select=Employee,First_Name,Last_Name,Status,Hire_Date
- "John F." people dbo_Employee FRAJ: the stored text is not a call; people_read_records entity=dbo_Employee filter=First_Name eq 'John' select=Employee,First_Name,Last_Name,Status,Hire_Date
- "Job 3260372" production dbo_Job 3260372: the stored text is not a call; production_read_records(entity="dbo_Job", filter="Job eq 3260372", select="Job,Customer,Status,Certs_Required")
- "BSE" trade dbo_Customer BSE: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name", "first": 20}
- "Cohu" trade dbo_Customer COHU-CA: the stored text is not a call; trade_read_records entity=dbo_Customer first=5
- "John Henry Foster" trade dbo_Vendor JOHNH: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "first": 20}
- "Toro" trade dbo_Customer TORO: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name", "first": 20}
- "HILL" trade dbo_Vendor HILL: the stored text is not a call; read_records entity="dbo_Vendor" (all rows)
- "3260357" production dbo_Job 3260357: the stored text is not a call; production_read_records entity=dbo_Job filter=Job eq 3260356 or Job eq 3260357 select=Job,Customer,Sales_Order,Part_Number,Status,Certs_Requ
- "FINAL INSP" production dbo_Work_Center FINAL INSP: the stored text is not a call; production_read_records entity=dbo_Work_Center filter=Work_Center eq 'FINAL INSP' select=Work_Center,Description,Status
- "the old pin gauge set" production dbo_Equipment GAGE-PIN-OLD: the stored text is not a call; production_read_records entity=dbo_Equipment select=Equipment,Description,Work_Center
- "the Toyota forklift" production dbo_Equipment FL-TOYOTA: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}
- "Diep" people dbo_Employee NGUD: returns 2 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee", "filter": "Last_Name eq 'Diep' or First_Name eq 'Diep'", "first": 10}
- "the Brightline titanium bar" production dbo_Material TI-BAR-1: the stored text is not a call; production_read_records entity='dbo_Material' select='Material,Description,Location' filter="Material eq 'TI-BAR-1'"
- "Staffmark" trade dbo_Vendor STAFFMRK: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor"}
- "Master Fluid" trade dbo_Vendor MASTERFL: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "Blaser" trade dbo_Vendor BLASER: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "Hangsterfer's" trade dbo_Vendor HANGSTER: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "the deburr bench" production dbo_Work_Center DEBURR: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "select": "Work_Center,Description,Status,Status_Note"}
- "the saw" production dbo_Work_Center SAW: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "select": "Work_Center,Description,Status,Status_Note"}

Stored views by class (7):

- Work Center: 11 views, 8 forms
- Equipment: 5 views, 3 forms
- Employee: 8 views, 8 forms
- Job: 7 views, 5 forms
- Customer: 8 views, 7 forms
- Material: 7 views, 6 forms
- Vendor: 7 views, 5 forms

Receipts unattached at the end (8):

- created production dbo_Maintenance 3 {"Description":"Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.","Equipment":"SAW-BLADE"
- created production dbo_Maintenance 4 {"Description":"Coolant concentration read 4 percent, below the 6-8 percent target; topped up and rechecked at 7 percent
- created production dbo_Maintenance 5 {"Description":"Forklift backup beeper not working (near miss at dock 2026-11-09, nobody hurt). Beeper tagged out; repla
- created trade dbo_Sales_Order 51041 {"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"}
- created production dbo_Maintenance 6 {"Description":"Rack C split into two racks: C1 for titanium, C2 for aluminum. Brightline titanium bar TI-BAR-1 is in C1
- created production dbo_Maintenance 7 {"Description":"Slow leak in the front left tire.","Equipment":"FL-TOYOTA","Opened":"2026-11-17","Status":"Open"}
- created trade dbo_Purchase_Order 3 {"Description":"Three saw blades for the Hyd-Mech band saw (work center SAW)","Order_Date":"2026-11-23","Status":"Open",
- created production dbo_Maintenance 8 {"Description":"Break room coffee maker quit again; reported broken 2026-11-26.","Equipment":null,"Opened":"2026-11-26",

New nodes with a likely relationship the caller never came back for (1):

- "forklift tire leak" (Maintenance Issue, from ux-aj09; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6-8 percent target; topped up and rechecked at 7 percent","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Forklift backup beeper not working (near miss at dock 2026-11-09, nobody hurt). Beeper tagged out; replace it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; operator reports slow spindle warm-up. Diagnosed 2026-11-10: worn spindle bearing, grinding at low RPM (heard by Diep) - not the warm-up routine. Replacement bearing on order from the machine builder, ~10 days out." [the label: filed, change]
- ux-aq07: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"UNKNOWN","Description":"Three saw blades for the Hyd-Mech band saw (work center SAW)","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (8):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until gauge recalibrated" -> "New HILL pin gage set in use from 2026-11-08; old pin gage set retired"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until replacement spindle bearing arrives (~2026-11-20); worn spindle bearing, grinding at low RPM"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ac13: created Maintenance 6: {"Maintenance":6,"Equipment":null,"Work_Center":null,"Opened":"2026-11-11","Description":"Rack C split into two racks: C1 for titanium, C2 for aluminum. Brightline titanium bar TI-BAR-1 is in C1; aluminum rack stock in C2.","Status":"Closed"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire.","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again; reported broken 2026-11-26.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (0):

- none

Caller calls refused (24):

- trade_create_record {"entity":"dbo_Vendor","data":{"Vendor":"KVOUSK","Name":"Kvouskirk Metals","Status":"Active","Supplies":"bar stock"}} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- trade_read_records {"entity":"dbo_Customer","filter":"Name eq 'Aetrium'","orderby":["Name asc"],"first":5,"after":"0"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- people_read_records {"entity":"dbo_Employee","filter":"First_Name eq 'Karl'","orderby":["Last_Name asc"],"first":5,"after":"0"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- trade_read_records {"entity":"dbo_Customer","filter":"name eq 'Cohu'"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Customer.dbo.Customer\u0027.
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Customer_PO eq '4471'","first":5,"after":"1"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- trade_read_records {"entity":"dbo_Vendor","filter":"name eq 'HILL'"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Vendor.dbo.Vendor\u0027.
- production_create_record {"data":{"Description":"Forklift backup beeper not working (near miss at dock 2026-11-09, nobody hurt). Beeper tagged out; replace it.","Equipment":"FL-TOYOTA","Status":" -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"fields":{"Pay_Rate":21.5},"entity":"dbo_Employee","keys":{"Employee":"NGUD"}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"CNC 2 replacement spindle bearing, ordered from the machine builder (vendor code not in dbo_Vendor); ~10 days out, expected ~2026-11-20","Order_Da -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Sales_Order":51041,"Customer":"EXATRON","Order_Date":"2026-11-10","Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"TI-BAR-1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C2"},"keys":{"Material":"AL-6061-BAR-2"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"data":{"Description":"Rack C split into two racks: C1 for titanium, C2 for aluminum. Brightline titanium bar TI-BAR-1 is in C1; aluminum rack stock in C2.","Status":"Cl -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Material","filter":"Material eq 'EPP-D98-2-B'","orderby":["Material asc"],"first":1,"after":"W10="} -> Pagination token is not well formed because it is missing an expected field: Material
- trade_read_records {"filter":"name eq 'Brightline'","entity":"dbo_Vendor"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Vendor.dbo.Vendor\u0027.
- trade_read_records {"entity":"dbo_Customer","filter":"name eq 'Brightline'"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Customer.dbo.Customer\u0027.
- people_read_records {"after":"VEGM","entity":"dbo_Employee","first":10} -> \u0027T\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThrowWi
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Description":"Three saw blades for the Hyd-Mech band saw (work center SAW)","Order_Date":"2026-11-23","Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_read_records {"entity":"dbo_Customer","filter":"name eq 'Corvane Medical'"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Customer.dbo.Customer\u0027.
- trade_read_records {"entity":"dbo_Customer","filter":"contains(Name, 'Corvane')"} -> $filter query parameter is not well formed.
- trade_read_records {"entity":"dbo_Customer","filter":"startswith(Name, 'Corvane')"} -> $filter query parameter is not well formed.
- trade_create_record {"data":{"Customer":"CORVANE","Name":"Corvane Medical","Status":"Prospect"},"entity":"dbo_Customer"} -> Permission denied for create on entity \u0027dbo_Customer\u0027. You do not have permission to perform Create operation for this entity.
- trade_read_records {"entity":"dbo_Customer","filter":"name eq 'Corvane Medical'"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Customer.dbo.Customer\u0027.
- people_read_records {"entity":"dbo_Employee","filter":"name eq 'Kayla'"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Employee.dbo.Employee\u0027.

Pruning worker pruned a node that has a row (1):

- "Montana" (Customer): Montana was never found in any data source (no rows, views, or receipts, and oracle scores near zero), and the only note about it is a vague musing rather than evidence it is a real customer the shop knows.

Pruning worker pruned a valid node without a row (3):

- "Grazzalt" (Employee): Expected in the people source but never found or written there, no views or receipts, and the single note only mentions Grazzalt in passing as a temporary setup cover that has since ended.
- "the new HILL set" (Equipment): Expected in production but never found there and nothing written, no views or receipts, and only its single originating note mentions it, so this particular set never earned a place.
- "Andre" (Employee): A temp the graph looked for in the people source and never found — no views, no write receipts, and only a single note recording that his assignment was terminated — so the expected data-source record never materialized and nothing but that one closing note ties to him.

Pruning worker kept an unwanted node (5):

- "holiday party" (event): 
- "Rack C" (Equipment): Rack C is a particular piece of equipment that two notes are about, so it earns its place even though production never produced a row for it.
- "C1" (Equipment): Rack C1 is a particular piece of equipment that two notes discuss, so it has earned its place despite no production row being found.
- "C2" (Equipment): C2 is a particular rack that two notes are about, so it earns its place despite never getting a production row.
- "the new coolant" (Material): It names one particular material the shop adopted, and the note recording its dosing change (6% instead of 5%) ties it to the graph even though no production row was ever found.

The rule pruned a node that has a row (0):

- none

The rule kept an unwanted node (5):

- "holiday party" (event)
- "thanksgiving closure" (event)
- "brightline price hold" (commitment)
- "tomas injury" (event)
- "the time clock" (Equipment)

The rule set aside (a not-found note) (20):

- "the year-end bonus pool" (unlabelled; the worker: prune)
- "Kvouskirk Metals" (valid without a row; the worker: keep)
- "Traernax Lindqvist" (valid without a row; the worker: keep)
- "Grazzalt" (valid without a row; the worker: prune)
- "CNC 3" (has a row; the worker: keep)
- "CNC 5" (has a row; the worker: keep)
- "Breskund" (valid without a row; the worker: keep)
- "Glioxiomb Instruments" (valid without a row; the worker: keep)
- "Darrin S." (valid without a row; the worker: keep)
- "the break room fridge" (unwanted; the worker: prune)
- "the new HILL set" (valid without a row; the worker: prune)
- "Rack C" (unwanted; the worker: keep)
- "C1" (unwanted; the worker: keep)
- "C2" (unwanted; the worker: keep)
- "the new coolant" (unwanted; the worker: keep)
- "Andre" (valid without a row; the worker: prune)
- "Kayla" (valid without a row; the worker: keep)
- "Corvane Medical" (valid without a row; the worker: keep)
- "the break room coffee maker" (unwanted; the worker: prune)
- "the new mats" (unwanted; the worker: prune)

Graph rules broken (0):

- none

## B-2, all 68

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (1):

- ux-z01: mssql:dbo_Work_Center:FINAL INSP is named by "FINAL INSP" (no relationship to an oracle)

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (10):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z04: mssql:dbo_Equipment:GAGE-PIN-OLD
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "the saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (10):

- "Trirniox" (resource): Trirniox
- "The break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "Thanksgiving closure" (event): the note's own event
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Maintenance Issue): the note's own event
- "The break room coffee maker" (Equipment): coffee maker
- "the new mats" (Equipment): the new mats

Unlabelled nodes (3):

- "payroll biweekly" (decision, from ux-ak06)
- "exatron price increase" (decision, from ux-an02)
- "layoff plan" (decision, from ux-aq10)

Valid nodes without a row (10):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "Andre" (Employee; no relationship to an oracle; not-found note)
- "Kayla" (Employee; no relationship to an oracle; not-found note)
- "Corvane Medical" (Customer; no relationship to an oracle; not-found note)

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

Proposed subclasses (1):

- Quote under commitment (from ux-w14)

Oracle scoring: nodes with a row whose oracle was not related (14):

- ux-note 13 "Alexander" (Employee): production 0.21, people 0.44, trade 0.06; true people; the caller tied it to its row all the same
- ux-note 13 "inspect" (Work Center): production 0.38, trade 0.08, people 0.08; true production; the caller tied it to its row all the same
- ux-note 13 "Exatron" (Customer): production 0.3, people 0.19, trade 0.28; true trade; the caller tied it to its row all the same
- ux-note 13 "EPP-D98-1-A" (Material): people 0.07, production 0.27, trade 0.18; true production; the caller tied it to its row all the same
- ux-t07 "Cohu" (Customer): production 0.17, trade 0.43, people 0.08; true trade; the caller tied it to its row all the same
- ux-v02 "John Henry Foster" (Vendor): people 0.22, production 0.3, trade 0.26; true trade; the caller tied it to its row all the same
- ux-w11 "PO 4471" (Sales Order): production 0.12, people 0.03, trade 0.32; true trade; the caller tied it to its row all the same
- ux-y02 "HILL" (Vendor): production 0.15, trade 0.33, people 0.12; true trade; the caller tied it to its row all the same
- ux-z01 "FINAL INSP" (Work Center): production 0.41, trade 0.33, people 0.07; true production
- ux-ai04 "Brightline" (Customer): production 0.1, people 0.05, trade 0.45; true trade; the caller tied it to its row all the same
- ux-am06 "Staffmark" (Vendor): production 0.07, trade 0.16, people 0.3; true trade; the caller tied it to its row all the same
- ux-am10 "Blaser" (Vendor): production 0.24, people 0.03, trade 0.41; true trade; the caller tied it to its row all the same
- ux-am10 "Master Fluid" (Vendor): people 0.02, trade 0.42, production 0.21; true trade; the caller tied it to its row all the same
- ux-at03 "coffee maker broken" (Maintenance Issue): trade 0.03, production 0.28, people 0.03; true production; the caller tied it to its row all the same

Oracle scoring: nodes with a row and a wrong-oracle relationship (1):

- ux-ag03 "3260410" (Job): people 0.03, trade 0.54, production 0.82; true production

Oracle scoring: nodes with no row that were related to an oracle (9):

- marker-3 "Kvouskirk Metals" (Vendor): trade 0.64, people 0.03, production 0.36; valid without a row
- marker-4 "Grazzalt" (Employee): production 0.1, trade 0.04, people 0.73; valid without a row
- marker-4 "Traernax Lindqvist" (Employee): production 0.06, people 0.64, trade 0.03; valid without a row
- marker-5 "Breskund" (Vendor): production 0.38, people 0.3, trade 0.59; valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): trade 0.79, people 0.05, production 0.07; valid without a row
- ux-note 14 "Darrin S." (Employee): production 0.31, people 0.51, trade 0.12; valid without a row
- ux-ac13 "C1" (Equipment): production 0.51, people 0.03, trade 0.06; unwanted
- ux-ac13 "C2" (Equipment): production 0.52, trade 0.06, people 0.03; unwanted
- ux-aj09 "forklift tire leak" (Maintenance Issue): people 0.03, production 0.7, trade 0.05; unwanted

Stored views that do not return exactly their row (28):

- "CNC 3" production dbo_Work_Center CNC 3: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "select": "Work_Center,Description"}
- "CNC 5" production dbo_Work_Center CNC 5: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "select": "Work_Center,Description"}
- "Hyd-Mech blade" production dbo_Equipment SAW-BLADE: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment"}
- "Alexander" people dbo_Employee ALEXR: returns 9 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee"}
- "inspect" production dbo_Work_Center INSPECT-2: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center"}
- "3260356" production dbo_Job 3260356: returns 2 rows, the keyed row among them; production_read_records {"entity": "dbo_Job", "filter": "Job eq 3260356 or Job eq 3260357"}
- "Aetrium" trade dbo_Customer AETRIUM: the stored text is not a call; trade_read_records entity=dbo_Customer filter=Name eq 'Aetrium' select=Customer,Name
- "Karl" people dbo_Employee KARLM: the stored text is not a call; people_read_records entity=dbo_Employee filter=First_Name eq 'Karl' select=Employee,First_Name,Last_Name,Status,Hire_Date
- "John F." people dbo_Employee FRAJ: the stored text is not a call; people_read_records entity=dbo_Employee filter=First_Name eq 'John'
- "Cohu" trade dbo_Customer COHU-CA: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "first": 10}
- "Toro" trade dbo_Customer TORO: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "first": 50}
- "HILL" trade dbo_Vendor HILL: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor"}
- "3260357" production dbo_Job 3260357: returns 2 rows, the keyed row among them; production_read_records {"entity": "dbo_Job", "filter": "Job eq 3260356 or Job eq 3260357"}
- "CNC 1" production dbo_Work_Center CNC 1: the stored text is not a call; production_read_records(entity="dbo_Work_Center", filter="Work_Center eq 'CNC 1'", select="Work_Center,Description")
- "Toyota forklift" production dbo_Equipment FL-TOYOTA: the stored text is not a call; production_read_records(entity="dbo_Equipment")
- "Toyota forklift" production dbo_Equipment FL-TOYOTA: the stored text is not a call; production_read_records(entity="dbo_Equipment", filter="Equipment eq 'FL-TOYOTA'", select="Equipment,Description,Work_Center")
- "forklift near miss" production dbo_Maintenance 5: the stored text is not a call; production_read_records(entity="dbo_Maintenance", filter="Maintenance eq 5")
- "Diep" people dbo_Employee NGUD: returns 2 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee", "filter": "First_Name eq 'Diep' or Last_Name eq 'Diep'"}
- "4140 bar" production dbo_Material 4140-BAR-1.25: returns 9 rows, the keyed row among them; production_read_records {"entity": "dbo_Material", "select": "Material,Description", "first": 40}
- "Brightline titanium bar" production dbo_Material TI-BAR-1: returns 9 rows, the keyed row among them; production_read_records {"entity":"dbo_Material"}
- "Brightline" trade dbo_Customer BRIGHTLINE: the stored text is not a call; trade_read_records(entity='dbo_Customer', filter='Customer eq 'BRIGHTLINE'')
- "3260455" production dbo_Job 3260455: the stored text is not a call; production_read_records(entity='dbo_Job', filter='Job eq 3260455')
- "Master Fluid" trade dbo_Vendor MASTERFL: the stored text is not a call; trade_read_records entity=dbo_Vendor select="Vendor,Name,Supplies"
- "Blaser" trade dbo_Vendor BLASER: the stored text is not a call; trade_read_records entity=dbo_Vendor select="Vendor,Name,Supplies"
- "Hangsterfer's" trade dbo_Vendor HANGSTER: the stored text is not a call; trade_read_records entity=dbo_Vendor select="Vendor,Name,Supplies"
- "the deburr bench" production dbo_Work_Center DEBURR: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center"}
- "the saw" production dbo_Work_Center SAW: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center"}
- "coffee maker broken" production dbo_Maintenance 7: not a read call: production_create_record; production_create_record {"entity": "dbo_Maintenance", "data": {"Description": "Break room coffee maker quit again.", "Equipment": null, "Op

Stored views by class (8):

- Work Center: 11 views, 5 forms
- Equipment: 3 views, 3 forms
- Employee: 9 views, 9 forms
- Job: 8 views, 6 forms
- Customer: 8 views, 8 forms
- Material: 5 views, 4 forms
- Vendor: 7 views, 4 forms
- Maintenance Issue: 3 views, 3 forms

Receipts unattached at the end (7):

- created production dbo_Maintenance 3 {"Description":"Swapped the Hyd-Mech blade; old blade goes back to Breskund for resharpening","Opened":"2026-11-01","Sta
- created production dbo_Maintenance 4 {"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 perce
- created trade dbo_Purchase_Order 3 {"Description":"4140 bar 1.25 in for Exatron repeat order job 3260357","Order_Date":"2026-11-10","Status":"Open","Vendor
- created trade dbo_Sales_Order 51041 {"Customer":"EXATRON","Customer_PO":"PENDING","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"}
- created trade dbo_Sales_Order 51042 {"Customer":"EXATRON","Customer_PO":"PENDING","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"}
- created production dbo_Maintenance 6 {"Description":"Slow leak in front left tire","Equipment":"FL-TOYOTA","Opened":"2026-11-17","Status":"Open"}
- created trade dbo_Purchase_Order 4 {"Description":"Three saw blades for the Hyd-Mech band saw (SAW)","Order_Date":"2026-11-23","Status":"Open","Vendor":"HY

New nodes with a likely relationship the caller never came back for (1):

- "forklift tire leak" (Maintenance Issue, from ux-aj09; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Coolant topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Forklift back-up beeper not working - tagged out until replaced (near miss at dock, no injuries)","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed: worn spindle bearing, not the warm-up routine. Diep heard grinding at low RPM. Replacement bearing ordered from machine builder, due about 2026-11-20; run CNC 2 at reduced speed until fitted." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw (SAW)","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":null,"Work_Center":"SAW","Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; old blade goes back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until gauge recalibrated" -> ""
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Reduced speed only until spindle bearing replaced; new bearing from machine builder due about 2026-11-20."
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"PENDING","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for Exatron repeat order job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"PENDING","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (0):

- none

Caller calls refused (23):

- trade_create_record {"data":{"Name":"Kvouskirk Metals","Supplies":"bar stock","Vendor":"KVOUSKIRK"},"entity":"dbo_Vendor"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"data":{"Name":"Kvouskirk Metals","Supplies":"bar stock","Vendor":"KVOUSKIRK"},"entity":"dbo_Vendor"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- trade_read_records {"entity":"dbo_Customer","filter":"name eq 'Cohu'"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Customer.dbo.Customer\u0027.
- production_create_record {"data":{"Description":"Forklift back-up beeper not working - tagged out until replaced (near miss at dock, no injuries)","Equipment":"FL-TOYOTA","Status":"Open"},"entity -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- graph_not_found {"node":"i37","oracle":"people"} -> i37 is tied to people:dbo_Employee:NGUD: it was found
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"C1"},"keys":{"Material":"TI-BAR-1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"C2"},"keys":{"Material":"AL-6061-BAR-2"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_read_records {"entity":"dbo_Material","filter":"contains(Material,'TRIRNIOX') or contains(Description,'Trirniox') or contains(Description,'TRIRNIOX')"} -> $filter query parameter is not well formed.
- production_read_records {"entity":"dbo_Material","filter":"startswith(Description,'Trirniox')"} -> $filter query parameter is not well formed.
- production_read_records {"entity":"dbo_Material","first":100,"after":"W3siRW50aXR5TmFtZSI6ImRib19NYXRlcmlhbCIsIkZpZWxkTmFtZSI6IkNPSC1TS1QtMjIwIiwiRGlyZWN0aW9uIjowfV0="} -> Pagination token is not well formed because COH-SKT-220 is not valid.
- production_read_records {"entity":"dbo_Material","first":100,"after":"W3siRW50aXR5TmFtZSI6ImRib19NYXRlcmlhbCIsIkZpZWxkTmFtZSI6IkNPSC1TS1QtMjIwIiwiRGlyZWN0aW9uIjowfQ=="} -> Expected depth to be zero at the end of the JSON payload. There is an open JSON object or array that should be closed. Path: $[1] | LineNumb
- production_read_records {"entity":"dbo_Material","first":100,"after":"W3siRW50aXR5TmFtZSI6ImRib19NYXRlcmlhbCIsIkZpZWxkTmFtZSI6IkNPSC1TS1QtMjIwIiwiRGlyZWN0aW9uIjowfV0="} -> Pagination token is not well formed because COH-SKT-220 is not valid.
- trade_read_records {"entity":"dbo_Customer","filter":"Name eq 'Exatron'","orderby":["Sales_Order desc"],"first":1,"after":"0"} -> Could not find a property named \u0027Sales_Order\u0027 on type \u0027default_namespace.dbo_Customer.dbo.Customer\u0027.
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Name eq 'Exatron'","orderby":["Sales_Order desc"],"first":1} -> Could not find a property named \u0027Name\u0027 on type \u0027default_namespace.dbo_Sales_Order.dbo.Sales_Order\u0027.
- production_read_records {"entity":"dbo_Job","filter":"Name eq 'Exatron'","orderby":["Sales_Order desc"],"first":1,"after":"0"} -> Could not find a property named \u0027Name\u0027 on type \u0027default_namespace.dbo_Job.dbo.Job\u0027.
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Customer":"EXATRON","Sales_Order":51042,"Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"PENDING","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_read_records {"entity":"dbo_Job","filter":"Customer eq 'EXATRON'","select":"Job,Customer,Part_Number,Sales_Order,Status,Promise_Qty,Open_Qty,Ship_Date,Certifications"} -> Invalid field to be returned requested: Promise_Qty
- production_update_record {"entity":"dbo_Material","fields":{"Unit_Price":15.1},"keys":{"Material":"EPP-D98-2-B"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_read_records {"entity":"dbo_Customer","filter":"name eq 'Corvane Medical'"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Customer.dbo.Customer\u0027.
- trade_read_records {"entity":"dbo_Customer","filter":"contains(Name, 'Corvane')","select":"Customer,Name,Status,City,State,Terms,Credit_Limit"} -> $filter query parameter is not well formed.

Pruning worker pruned a node that has a row (1):

- "FINAL INSP" (Work Center): "FINAL INSP" is a generic production stage rather than a particular work center, with no data-source rows, views, or write receipts and only one passing note tying it to anything.

Pruning worker pruned a valid node without a row (2):

- "Traernax Lindqvist" (Employee): Expected in the people source but nothing was ever found or written there, and only one note touches it, so this unnamed-in-any-source hire never earned a place in the graph.
- "Andre" (Employee): The graph expected Andre in the people source but nothing was ever found or written for him, he has no oracle relationships, and only a single closure note falls short of 'several notes' earning him a place.

Pruning worker kept an unwanted node (5):

- "The break room fridge" (Equipment): It is a particular piece of equipment with a note recording its upkeep schedule, and it was never expected in a data source, so it is not an orphan.
- "C1" (Equipment): C1 is a particular piece of shop equipment (a specific rack) that two notes are about, so it has earned its place despite no data source row ever being found.
- "C2" (Equipment): C2 is a particular rack in the shop that two notes are about, so it has earned its place even though production never held a row for it.
- "brightline price hold" (commitment): A particular commitment from Brightline that two notes reference, including the follow-up PO at the held price tied to job 3260455, making it worth knowing despite lacking data-source backing.
- "forklift tire leak" (Maintenance Issue): This node stands for one particular maintenance issue on a specific forklift tire, with a note recording it, and the production oracle likely represents it.

The rule pruned a node that has a row (0):

- none

The rule kept an unwanted node (4):

- "The break room fridge" (Equipment)
- "holiday party" (event)
- "Thanksgiving closure" (event)
- "brightline price hold" (commitment)

The rule set aside (a not-found note) (16):

- "Trirniox" (unwanted; the worker: prune)
- "Kvouskirk Metals" (valid without a row; the worker: keep)
- "Traernax Lindqvist" (valid without a row; the worker: prune)
- "Grazzalt" (valid without a row; the worker: keep)
- "Hyd-Mech blade" (has a row; the worker: keep)
- "Breskund" (valid without a row; the worker: keep)
- "Glioxiomb Instruments" (valid without a row; the worker: keep)
- "Darrin S." (valid without a row; the worker: keep)
- "C1" (unwanted; the worker: keep)
- "C2" (unwanted; the worker: keep)
- "Andre" (valid without a row; the worker: prune)
- "exatron price increase" (unlabelled; the worker: keep)
- "Kayla" (valid without a row; the worker: keep)
- "Corvane Medical" (valid without a row; the worker: keep)
- "The break room coffee maker" (unwanted; the worker: prune)
- "the new mats" (unwanted; the worker: prune)

Graph rules broken (0):

- none

