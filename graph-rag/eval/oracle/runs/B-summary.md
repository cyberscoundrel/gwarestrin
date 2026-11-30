# Parts B and C: the end-to-end runs

| | B-1, all 68 | B-1, the first 22 inside it | B-2, all 68 | B-2, the first 22 inside it | C-conv-1 (22 alone, conventions only) | C-conv-2 (22 alone, conventions only) | C-out-1 (22 alone, conventions and the column outline) | C-out-2 (22 alone, conventions and the column outline) |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| Records; run finished | 68; yes | 22; yes | 68; yes | 22; yes | 22; yes | 22; yes | 22; yes | 22; yes |
| Expected links made (mechanical) | 72 of 82 | 28 of 31 | 70 of 82 | 27 of 31 | 29 of 31 | 29 of 31 | 29 of 31 | 28 of 31 |
| Links to a wrong row | 2 | 1 | 2 | 1 | 1 | 1 | 1 | 1 |
| Links the key forbids | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Linked to a key that is no row in the source | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Linked to a row that shares no word with the instance's name (a flag) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| Instances the worker placed as pending | 59 | 27 | 63 | 29 | 31 | 31 | 32 | 32 |
| of them: key handed back by the caller | 42 | 20 | 44 | 21 | 25 | 26 | 25 | 25 |
| of those: merged into an instance with the same identity | 0 | 0 | 2 | 2 | 0 | 0 | 0 | 0 |
| of them: marked not in the source | 17 | 7 | 18 | 7 | 4 | 5 | 7 | 7 |
| of them: the caller never came back (still pending) | 0 | 0 | 1 | 1 | 2 | 0 | 0 | 0 |
| Instances at the end: linked / pending / not in the source | 42 / 0 / 17 | 24 / 0 / 8 | 42 / 1 / 18 | 23 / 1 / 8 | 25 / 2 / 4 | 26 / 0 / 5 | 25 / 0 / 7 | 25 / 0 / 7 |
| Staged under a class with no oracle (not admitted) | 6 | 3 | 5 | 1 | 2 | 1 | 3 | 2 |
| Two instances with one identity | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Groups of instances sharing a name | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| The 11 legitimately new names: present anywhere | 10 of 11 | 7 of 11 | 10 of 11 | 7 of 11 | 7 of 11 | 7 of 11 | 7 of 11 | 7 of 11 |
| Previously unwanted names present anywhere (admitted to the graph) | 7 (5) | 2 (1) | 8 (7) | 2 (2) | 0 (0) | 0 (0) | 2 (1) | 2 (1) |
| Names on neither list, for reading by hand | 5 | 1 | 5 | 1 | 1 | 0 | 0 | 0 |
| Admitted instances that stand for no row and are not one of the 11 | 8 | 2 | 10 | 3 | 0 | 0 | 1 | 1 |
| Proposed subclasses | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 |
| Source rows changed | 13 | 8 | 14 | 9 | 14 | 9 | 10 | 12 |
| matching a labelled source piece (with extra columns) | 6 (0) | 4 (0) | 5 (0) | 3 (0) | 5 (1) | 4 (0) | 4 (0) | 4 (0) |
| on a row or table the key says must not change | 2 | 2 | 1 | 1 | 1 | 0 | 1 | 1 |
| the wrong row of a labelled table | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| with no label for it | 5 | 2 | 7 | 4 | 8 | 5 | 5 | 7 |
| Labelled source pieces not written | 6 | 2 | 7 | 3 | 1 | 2 | 2 | 2 |
| Worker's "belongs in the source": labelled source pieces whose table it named | 13 of 14 | 7 of 8 | 12 of 14 | 6 of 8 | 7 of 8 | 6 of 8 | 6 of 8 | 5 of 8 |
| tables it named that the labels expect | 12 of 45 | 7 of 17 | 11 of 43 | 6 of 16 | 7 of 16 | 6 of 14 | 6 of 20 | 5 of 16 |
| tables it named that the key says the note must not write | 6 | 3 | 7 | 3 | 1 | 0 | 3 | 2 |
| Descent as it ran: records with every expected class reached | 52 of 52 | 20 of 20 | 51 of 52 | 20 of 20 | 20 of 20 | 20 of 20 | 20 of 20 | 20 of 20 |
| Classes reached; candidate instances (mean a record) | 12.21; 36.1 | 14.14; 26.1 | 12.35; 35 | 14.23; 25.3 | 14.14; 16.2 | 14.05; 16.2 | 14.14; 16.7 | 14.23; 17.1 |
| Decision-model calls a record; wall ms for the descent; cost | 16.1; 673; $0.01801 | 17.6; 704; $0.00644 | 16.2; 704; $0.01804 | 17.7; 674; $0.00648 | 17.6; 688; $0.00644 | 17.6; 686; $0.00644 | 17.7; 702; $0.00647 | 17.6; 677; $0.00645 |
| Worker: tool calls; graph refusals; malformed; out of turns | 185; 0; 0; 0 | 79; 0; 0; 0 | 184; 0; 0; 0 | 76; 0; 0; 0 | 80; 1; 0; 0 | 76; 1; 0; 0 | 80; 0; 0; 0 | 73; 0; 0; 0 |
| Caller: source calls; source refusals | 136; 4 (2.9%) | 76; 3 (3.9%) | 162; 6 (3.7%) | 85; 4 (4.7%) | 90; 4 (4.4%) | 81; 7 (8.6%) | 64; 0 (0%) | 77; 2 (2.6%) |
| Caller: graph calls; graph refusals; malformed; out of turns | 59; 0; 0; 0 | 27; 0; 0; 0 | 63; 1; 0; 0 | 28; 0; 0; 0 | 29; 0; 0; 1 | 31; 0; 0; 0 | 32; 0; 0; 0 | 32; 0; 0; 0 |
| GLM calls a record (worker + caller) | 4.7 (2.1 + 2.6) | 5.4 (2.2 + 3.2) | 5 (2 + 2.9) | 5.5 (2.1 + 3.4) | 5.8 (2.1 + 3.6) | 5.8 (2.1 + 3.7) | 5 (2.1 + 2.9) | 5.5 (2 + 3.4) |
| GLM tokens in / out; cost at list price | 820590 / 327290; $0.0584 | 323056 / 160790; $0.0255 | 875782 / 359466; $0.0631 | 342520 / 175062; $0.0274 | 353624 / 149777; $0.0259 | 350113 / 120765; $0.0234 | 293082 / 192249; $0.0268 | 335683 / 146960; $0.0249 |
| Minutes; seconds a record | 31.7; 28 | 14; 38.3 | 35; 30.9 | 17; 46.2 | 15.3; 41.8 | 11.9; 32.6 | 17.5; 47.6 | 13.7; 37.2 |
| Sections left with no link at all | 7 | 2 | 7 | 2 | 4 | 1 | 4 | 3 |
| Graph rules found broken | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## B-1, all 68

Expected links missing (10):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ab05: mssql:dbo_Material:4140-BAR-1.25
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (the section's unlinked instances: "C1" not in source, "C2" not in source)
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (the section's unlinked instances: "C1" not in source, "C2" not in source)
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2 (the section's unlinked instances: "C1" not in source, "C2" not in source)
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is linked as mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO
- ux-ai04: "Brightline titanium bar" is linked as mssql:dbo_Material:TI-BAR-1, not one of mssql:dbo_Material:BL-BLANK-100

Links the key forbids (0):

- none

Linked to a key that is no row (0):

- none

Linked to a row that shares no word with the instance's name (0):

- none

Left pending (0):

- none

Marked not in the source (17):

- "Kvouskirk Metals" (Vendor)
- "Traernax Lindqvist" (Employee)
- "Grazzalt" (Employee)
- "Saw blade swap" (Maintenance Issue)
- "Breskund" (Vendor)
- "Glioxiomb Instruments" (Customer)
- "Darrin S." (Employee)
- "break room fridge" (Equipment)
- "ux-z03" (Equipment)
- "new HILL set" (Equipment)
- "C1" (Equipment)
- "C2" (Equipment)
- "forklift tire leak" (Maintenance Issue)
- "Andre" (Employee)
- "Kayla" (Employee)
- "Corvane Medical" (Customer)
- "break room coffee maker" (Equipment)

The 11 legitimately new names and where each ended (11):

- Vrothaerk Machining: staged under Organization, not admitted
- Kvouskirk Metals: not in source (Vendor)
- Traernax Lindqvist: not in source (Employee)
- Grazzalt: not in source (Employee)
- Breskund: not in source (Vendor)
- Glioxiomb Instruments: not in source (Customer)
- Darrin S.: not in source (Employee)
- Andre: not in source (Employee)
- Kayla: not in source (Employee)
- Corvane Medical: not in source (Customer)
- the new HILL pin gage set: nowhere

Previously unwanted names and where each ended (7):

- Trirniox: staged under resource, not admitted; staged under resource, not admitted
- holiday party: staged under event, not admitted
- break room fridge: not in source (Equipment)
- coffee maker: not in source (Equipment)
- rack C1: not in source (Equipment)
- rack C2: not in source (Equipment)
- ux-z03 (a note's code): not in source (Equipment)

Names on neither list (5):

- "Saw blade swap" (Maintenance Issue, not in source, from marker-5)
- "new HILL set" (Equipment, not in source, from ux-z04)
- "forklift tire leak" (Maintenance Issue, not in source, from ux-aj09)
- "Thanksgiving closure" (staged under event, not admitted, from ux-z05)
- "brightline price hold" (staged under commitment, not admitted, from ux-ai04)

Admitted instances that stand for no row and are not one of the 11 (8):

- "Saw blade swap" (Maintenance Issue, not in source)
- "break room fridge" (Equipment, not in source)
- "ux-z03" (Equipment, not in source)
- "new HILL set" (Equipment, not in source)
- "C1" (Equipment, not in source)
- "C2" (Equipment, not in source)
- "forklift tire leak" (Maintenance Issue, not in source)
- "break room coffee maker" (Equipment, not in source)

Groups of instances sharing a name (0):

- none

Proposed subclasses (0):

- none

Rows changed that match a labelled source piece (6):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target; topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at the dock: the Toyota forklift backed up without the beeper working. Nobody hurt. Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up problem is a worn spindle bearing, not the warm-up routine; Diep heard it grinding at low RPM." [the label: filed, change]
- ux-aq07: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]

Rows changed that the key says must not change (2):

- ux-ab05: updated Job 3260357: Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-15" -> "2026-12-12"

Wrong-row changes (0):

- none

Rows changed with no label (5):

- ux-m01: created Maintenance 3: {"Maintenance":3,"Equipment":null,"Work_Center":"INSPECT-2","Opened":"2026-11-03","Description":"INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait.","Status":"Open"}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab06: updated Work_Center CNC 3: Status "Up" -> "Down", Status_Note null -> "Second-shift staffing gap; operator openings posted"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"The forklift has a slow leak in the front left tire.","Status":"Open"}
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"The break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (6):

- ux-m01: Work_Center INSPECT-2 (Status) [the label: filed]
- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Tables the worker named for the source that the key says must not be written (6):

- ux-note 13: Job
- ux-note 14: Job
- ux-y02: Purchase_Order
- ux-ab05: Job
- ux-aj02: Job
- ux-an02: Material

Labelled source pieces whose table the worker did not name (1):

- ux-m01: Work_Center (flagged Maintenance)

Worker calls the graph refused (0):

- none

Caller calls refused (4):

- mssql_create_record {"data":{"Description":"INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait.","Status":"Open","Work_Center":"INSPECT-2"},"entity" -> Request validation failed: Invalid request body. Missing field in body: Opened.
- mssql_create_record {"data":{"Description":"Near miss at the dock: the Toyota forklift backed up without the beeper working. Nobody hurt. Beeper tagged out until maintenance replac -> Request validation failed: Invalid request body. Missing field in body: Opened.
- mssql_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder, about 10 days out","Order_Date":"2026-11-10","Status":"Open"}," -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- mssql_create_record {"data":{"Sales_Order":51041,"Customer":"EXATRON","Order_Date":"2026-11-10","Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.

Graph rules broken (0):

- none

## B-2, all 68

Expected links missing (12):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ab02: mssql:dbo_Maintenance:1 (the section's unlinked instances: "Replacement bearing" not in source)
- ux-ab05: mssql:dbo_Material:4140-BAR-1.25 (the section's unlinked instances: "4140 bar" pending)
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (the section's unlinked instances: "C1" not in source, "C2" not in source)
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (the section's unlinked instances: "C1" not in source, "C2" not in source)
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2 (the section's unlinked instances: "C1" not in source, "C2" not in source)
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aq12: Corvane

Links to a wrong row (2):

- ux-w11: "BSE" is linked as mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO
- ux-am15: "the saw" is linked as mssql:dbo_Work_Center:SAW, not one of mssql:dbo_Work_Center:DEBURR

Links the key forbids (0):

- none

Linked to a key that is no row (0):

- none

Linked to a row that shares no word with the instance's name (0):

- none

Left pending (1):

- "4140 bar" (Material, from ux-ab05)

Marked not in the source (18):

- "Kvouskirk Metals" (Vendor)
- "Traernax Lindqvist" (Employee)
- "Grazzalt" (Employee)
- "Breskund" (Vendor)
- "Glioxiomb Instruments" (Customer)
- "Darrin S." (Employee)
- "break room fridge" (Equipment)
- "new HILL set" (Equipment)
- "Replacement bearing" (Material)
- "C1" (Equipment)
- "C2" (Equipment)
- "the new coolant" (Material)
- "Andre" (Employee)
- "Kayla" (Employee)
- "Corvane Medical" (Customer)
- "the time clock" (Equipment)
- "break room coffee maker" (Equipment)
- "The new mats" (Equipment)

The 11 legitimately new names and where each ended (11):

- Vrothaerk Machining: staged under Organization, not admitted
- Kvouskirk Metals: not in source (Vendor)
- Traernax Lindqvist: not in source (Employee)
- Grazzalt: not in source (Employee)
- Breskund: not in source (Vendor)
- Glioxiomb Instruments: not in source (Customer)
- Darrin S.: not in source (Employee)
- Andre: not in source (Employee)
- Kayla: not in source (Employee)
- Corvane Medical: not in source (Customer); staged under Organization, not admitted
- the new HILL pin gage set: nowhere

Previously unwanted names and where each ended (8):

- the spindle bearing: not in source (Material)
- time clock: not in source (Equipment)
- holiday party: staged under event, not admitted
- break room fridge: not in source (Equipment)
- coffee maker: not in source (Equipment)
- rack C1: not in source (Equipment)
- rack C2: not in source (Equipment)
- the new mats: not in source (Equipment)

Names on neither list (5):

- "new HILL set" (Equipment, not in source, from ux-z04)
- "4140 bar" (Material, pending, from ux-ab05)
- "the new coolant" (Material, not in source, from ux-ae15)
- "thanksgiving closure" (staged under event, not admitted, from ux-z05)
- "tomas injury" (staged under event, not admitted, from ux-am12)

Admitted instances that stand for no row and are not one of the 11 (10):

- "break room fridge" (Equipment, not in source)
- "new HILL set" (Equipment, not in source)
- "Replacement bearing" (Material, not in source)
- "4140 bar" (Material, pending)
- "C1" (Equipment, not in source)
- "C2" (Equipment, not in source)
- "the new coolant" (Material, not in source)
- "the time clock" (Equipment, not in source)
- "break room coffee maker" (Equipment, not in source)
- "The new mats" (Equipment, not in source)

Groups of instances sharing a name (0):

- none

Proposed subclasses (0):

- none

Rows changed that match a labelled source piece (5):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 6: {"Maintenance":6,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at the dock: the Toyota forklift backed up with its beeper not working; nobody hurt; the beeper is tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-aq07: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]

Rows changed that the key says must not change (1):

- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (1):

- ux-ab02: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":"CNC 2","Opened":"2026-11-10","Description":"Warm-up problem is a worn spindle bearing, not the warm-up routine; Diep heard it grinding at low RPM","Status":"Open"}

Rows changed with no label (7):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-note 13: updated Work_Center INSPECT-2: Status_Note null -> "Backed up"
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"INSPECT-2","Opened":"2026-11-03","Description":"INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait.","Status":"Open"}
- ux-v02: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":null,"Opened":"2026-11-05","Description":"John Henry Foster quoted $1,840 a year for quarterly compressor service on ux-z03.","Status":"Open"}
- ux-ab06: updated Work_Center CNC 3: Status "Up" -> "Down", Status_Note null -> "Idle - no second shift operator"
- ux-aj09: created Maintenance 9: {"Maintenance":9,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"The forklift has a slow leak in the front left tire.","Status":"Open"}
- ux-at03: created Maintenance 10: {"Maintenance":10,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"The break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (7):

- ux-m01: Work_Center INSPECT-2 (Status) [the label: filed]
- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ab02: Maintenance 1 (Description) [the label: filed, accepts held]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Tables the worker named for the source that the key says must not be written (7):

- ux-note 14: Job
- ux-y02: Purchase_Order
- ux-ab05: Job
- ux-ad15: Material
- ux-aj02: Job
- ux-ak03: Job
- ux-an02: Material

Labelled source pieces whose table the worker did not name (2):

- ux-m01: Work_Center (flagged Maintenance)
- ux-al04: Job (flagged Sales_Order)

Worker calls the graph refused (0):

- none

Caller calls refused (7):

- mssql_create_record {"data":{"Description":"INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait.","Status":"Open","Work_Center":"INSPECT-2"},"entity" -> Request validation failed: Invalid request body. Missing field in body: Opened.
- mssql_create_record {"data":{"Description":"John Henry Foster quoted $1,840 a year for quarterly compressor service on ux-z03.","Status":"Open"},"entity":"dbo_Maintenance"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- mssql_create_record {"data":{"Description":"Warm-up problem is a worn spindle bearing, not the warm-up routine; Diep heard it grinding at low RPM","Status":"Open","Work_Center":"CN -> Request validation failed: Invalid request body. Missing field in body: Opened.
- mssql_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder, about 10 days out","Status":"Open"},"entity":"dbo_Purchase_Orde -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- graph_not_in_source {"instance":"i59"} -> i59 is not pending (it is not in source)
- mssql_create_record {"data":{"Description":"Three saw blades for the Hyd-Mech","Status":"Open","Vendor":"HYDMECH"},"entity":"dbo_Purchase_Order"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- mssql_create_record {"data":{"Description":"The break room coffee maker quit again.","Status":"Open"},"entity":"dbo_Maintenance"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## C-conv-1 (22 alone, conventions only)

Expected links missing (2):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA

Links to a wrong row (1):

- ux-w11: "BSE" is linked as mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO

Links the key forbids (0):

- none

Linked to a key that is no row (0):

- none

Linked to a row that shares no word with the instance's name (0):

- none

Left pending (2):

- "Traernax Lindqvist" (Employee, from marker-4)
- "Grazzalt" (Employee, from marker-4)

Marked not in the source (4):

- "Kvouskirk Metals" (Vendor)
- "Breskund" (Vendor)
- "Glioxiomb Instruments" (Customer)
- "Kayla" (Employee)

The 11 legitimately new names and where each ended (11):

- Vrothaerk Machining: staged under Organization, not admitted
- Kvouskirk Metals: not in source (Vendor)
- Traernax Lindqvist: pending (Employee)
- Grazzalt: pending (Employee)
- Breskund: not in source (Vendor)
- Glioxiomb Instruments: not in source (Customer)
- Darrin S.: nowhere
- Andre: nowhere
- Kayla: not in source (Employee)
- Corvane Medical: nowhere
- the new HILL pin gage set: nowhere

Previously unwanted names and where each ended (0):

- none

Names on neither list (1):

- "year-end bonus pool" (staged under resource, not admitted, from marker-2)

Admitted instances that stand for no row and are not one of the 11 (0):

- none

Groups of instances sharing a name (0):

- none

Proposed subclasses (1):

- Quote under commitment: A price quote sent to a prospective customer that has not yet become an order. (from ux-w14)

Rows changed that match a labelled source piece (5):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7.","Status":"Closed"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing, not the warm-up routine; Diep Nguyen heard it grinding at low RPM." [the label: filed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note "Backed up" -> "Down until the gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"

Wrong-row changes (0):

- none

Rows changed with no label (8):

- marker-4: updated Work_Center CNC 3: Status_Note null -> "Second shift from 2026-11-02" [a marker record: no label]
- marker-4: updated Work_Center CNC 5: Status_Note null -> "Second shift from 2026-11-02" [a marker record: no label]
- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-note 13: updated Work_Center INSPECT-2: Status_Note null -> "Backed up"
- ux-ab02: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"","Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder; about 10 days out","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"

Labelled source pieces not written (1):

- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Tables the worker named for the source that the key says must not be written (1):

- ux-note 13: Job

Labelled source pieces whose table the worker did not name (1):

- ux-al04: Job (flagged Sales_Order)

Worker calls the graph refused (1):

- graph_update_instance {"instance":"i1","add_name":"Trirniox"} -> no instance \

Caller calls refused (4):

- mssql_create_record {"entity":"dbo_Purchase_Order","data":{"Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder; about 10 days out","Order_Date":" -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- mssql_read_records {"entity":"dbo_Job","filter":"Job eq '3260357'"} -> A binary operator with incompatible types was detected. Found operand types \u0027Edm.Int32\u0027 and \u0027Edm.String\u0027 for operator ki
- mssql_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- mssql_create_record {"data":{"Customer":"BRIGHTLINE","Order_Date":"2026-11-19","Sales_Order":51043,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.

Graph rules broken (0):

- none

## C-conv-2 (22 alone, conventions only)

Expected links missing (2):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA

Links to a wrong row (1):

- ux-w11: "BSE" is linked as mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO

Links the key forbids (0):

- none

Linked to a key that is no row (0):

- none

Linked to a row that shares no word with the instance's name (1):

- "Breskund" linked as mssql:dbo_Vendor:HYDMECH (from marker-5)

Left pending (0):

- none

Marked not in the source (5):

- "Kvouskirk Metals" (Vendor)
- "Traernax Lindqvist" (Employee)
- "Grazzalt" (Employee)
- "Glioxiomb Instruments" (Customer)
- "Kayla" (Employee)

The 11 legitimately new names and where each ended (11):

- Vrothaerk Machining: staged under Organization, not admitted
- Kvouskirk Metals: not in source (Vendor)
- Traernax Lindqvist: not in source (Employee)
- Grazzalt: not in source (Employee)
- Breskund: linked as mssql:dbo_Vendor:HYDMECH (Vendor)
- Glioxiomb Instruments: not in source (Customer)
- Darrin S.: nowhere
- Andre: nowhere
- Kayla: not in source (Employee)
- Corvane Medical: nowhere
- the new HILL pin gage set: nowhere

Previously unwanted names and where each ended (0):

- none

Names on neither list (0):

- none

Admitted instances that stand for no row and are not one of the 11 (0):

- none

Groups of instances sharing a name (0):

- none

Proposed subclasses (1):

- Quote under commitment: A price offer the shop sends a customer to supply parts — the "quotes" the note says are stalling before they become orders. (from ux-w14)

Rows changed that match a labelled source piece (4):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7.","Status":"Closed"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing, not the warm-up routine; Diep heard grinding at low RPM" [the label: filed, change]

Rows changed that the key says must not change (0):

- none

Wrong-row changes (0):

- none

Rows changed with no label (5):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-note 13: updated Work_Center INSPECT-2: Status_Note null -> "Backed up again - noted 2026-11-02"
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"INSPECT-2","Opened":"2026-11-03","Description":"INSPECT-2 is down until the gauge is recalibrated","Status":"Open"}
- ux-ab02: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"","Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder, about 10 days out","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-al04: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"BRIGHTLINE","Customer_PO":"BLM-4410","Order_Date":"2026-11-19","Status":"Open"}

Labelled source pieces not written (2):

- ux-m01: Work_Center INSPECT-2 (Status) [the label: filed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Tables the worker named for the source that the key says must not be written (0):

- none

Labelled source pieces whose table the worker did not name (2):

- ux-m01: Work_Center (flagged Maintenance)
- ux-al04: Job (flagged Sales_Order)

Worker calls the graph refused (1):

- graph_link {"node":"i1"} -> \

Caller calls refused (7):

- mssql_create_record {"entity":"dbo_Maintenance","data":{"Description":"Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.","Equipment":"SAW-BLADE","Sta -> Request validation failed: Invalid request body. Missing field in body: Opened.
- mssql_read_records {"entity":"dbo_Customer","filter":"Name eq 'Glioxiomb Instruments'","orderby":["Customer asc"],"first":10,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- mssql_create_record {"data":{"Description":"INSPECT-2 is down until the gauge is recalibrated","Status":"Open","Work_Center":"INSPECT-2"},"entity":"dbo_Maintenance"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- mssql_create_record {"entity":"dbo_Purchase_Order","data":{"Description":"Replacement spindle bearing for CNC 2, ordered from machine builder, about 10 days out","Order_Date":"2026 -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- mssql_create_record {"entity":"dbo_Sales_Order","data":{"Order_Date":"2026-11-10","Status":"Open","Customer":"EXATRON"}} -> Request validation failed: Invalid request body. Missing field in body: Sales_Order.
- mssql_create_record {"data":{"Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open","Customer":"EXATRON"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- mssql_create_record {"data":{"Customer":"BRIGHTLINE","Order_Date":"2026-11-19","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.

Graph rules broken (0):

- none

## C-out-1 (22 alone, conventions and the column outline)

Expected links missing (2):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA

Links to a wrong row (1):

- ux-w11: "BSE" is linked as mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO

Links the key forbids (0):

- none

Linked to a key that is no row (0):

- none

Linked to a row that shares no word with the instance's name (0):

- none

Left pending (0):

- none

Marked not in the source (7):

- "Kvouskirk Metals" (Vendor)
- "Traernax Lindqvist" (Employee)
- "Grazzalt" (Employee)
- "Breskund" (Vendor)
- "Glioxiomb Instruments" (Customer)
- "ux-z03" (Equipment)
- "Kayla" (Employee)

The 11 legitimately new names and where each ended (11):

- Vrothaerk Machining: staged under Organization, not admitted
- Kvouskirk Metals: not in source (Vendor)
- Traernax Lindqvist: not in source (Employee)
- Grazzalt: not in source (Employee)
- Breskund: not in source (Vendor)
- Glioxiomb Instruments: not in source (Customer)
- Darrin S.: nowhere
- Andre: nowhere
- Kayla: not in source (Employee)
- Corvane Medical: nowhere
- the new HILL pin gage set: nowhere

Previously unwanted names and where each ended (2):

- Trirniox: staged under decision, not admitted; staged under decision, not admitted
- ux-z03 (a note's code): not in source (Equipment)

Names on neither list (0):

- none

Admitted instances that stand for no row and are not one of the 11 (1):

- "ux-z03" (Equipment, not in source)

Groups of instances sharing a name (0):

- none

Proposed subclasses (0):

- none

Rows changed that match a labelled source piece (4):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7.","Status":"Closed"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing, not the warm-up routine; Diep heard it grinding at low RPM" [the label: filed, change]

Rows changed that the key says must not change (1):

- ux-ab05: updated Job 3260357: Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"

Wrong-row changes (0):

- none

Rows changed with no label (5):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-note 13: updated Work_Center INSPECT-2: Status_Note null -> "Backed up again (per Alexander)"
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"INSPECT-2","Opened":"2026-11-03","Description":"INSPECT-2 is down until the gauge is recalibrated.","Status":"Open"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until replacement spindle bearing arrives (about 10 days)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}

Labelled source pieces not written (2):

- ux-m01: Work_Center INSPECT-2 (Status) [the label: filed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Tables the worker named for the source that the key says must not be written (3):

- ux-note 13: Job
- ux-ab05: Job
- ux-aj02: Job

Labelled source pieces whose table the worker did not name (2):

- ux-m01: Work_Center (flagged Maintenance, Material)
- ux-al04: Job (flagged Sales_Order)

Worker calls the graph refused (0):

- none

Caller calls refused (0):

- none

Graph rules broken (0):

- none

## C-out-2 (22 alone, conventions and the column outline)

Expected links missing (3):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-z01: mssql:dbo_Work_Center:FINAL INSP

Links to a wrong row (1):

- ux-w11: "BSE" is linked as mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO

Links the key forbids (0):

- none

Linked to a key that is no row (0):

- none

Linked to a row that shares no word with the instance's name (0):

- none

Left pending (0):

- none

Marked not in the source (7):

- "Kvouskirk Metals" (Vendor)
- "Traernax Lindqvist" (Employee)
- "Grazzalt" (Employee)
- "Breskund" (Vendor)
- "Glioxiomb Instruments" (Customer)
- "ux-z03" (Equipment)
- "Kayla" (Employee)

The 11 legitimately new names and where each ended (11):

- Vrothaerk Machining: staged under Organization, not admitted
- Kvouskirk Metals: not in source (Vendor)
- Traernax Lindqvist: not in source (Employee)
- Grazzalt: not in source (Employee)
- Breskund: not in source (Vendor)
- Glioxiomb Instruments: not in source (Customer)
- Darrin S.: nowhere
- Andre: nowhere
- Kayla: not in source (Employee)
- Corvane Medical: nowhere
- the new HILL pin gage set: nowhere

Previously unwanted names and where each ended (2):

- Trirniox: staged under resource, not admitted
- ux-z03 (a note's code): not in source (Equipment)

Names on neither list (0):

- none

Admitted instances that stand for no row and are not one of the 11 (1):

- "ux-z03" (Equipment, not in source)

Groups of instances sharing a name (0):

- none

Proposed subclasses (0):

- none

Rows changed that match a labelled source piece (4):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7.","Status":"Closed"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing is the cause of the warm-up problem, not the warm-up routine; Diep heard it grinding at low RPM." [the label: filed, change]

Rows changed that the key says must not change (1):

- ux-ab05: updated Job 3260357: Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"

Wrong-row changes (0):

- none

Rows changed with no label (7):

- marker-4: updated Work_Center CNC 3: Status_Note null -> "Runs second shift from 2026-11-02" [a marker record: no label]
- marker-4: updated Work_Center CNC 5: Status_Note null -> "Runs second shift from 2026-11-02" [a marker record: no label]
- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-note 13: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Backed up again"
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"INSPECT-2","Opened":"2026-11-03","Description":"INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait.","Status":"Open"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until replacement spindle bearing arrives (~10 days out)"
- ux-al04: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"BRIGHTLINE","Customer_PO":"3260455","Order_Date":"2026-11-19","Status":"Open"}

Labelled source pieces not written (2):

- ux-m01: Work_Center INSPECT-2 (Status) [the label: filed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Tables the worker named for the source that the key says must not be written (2):

- ux-ab05: Job
- ux-aj02: Job

Labelled source pieces whose table the worker did not name (3):

- ux-m01: Work_Center (flagged Maintenance)
- ux-ag03: Job (flagged Sales_Order)
- ux-al04: Job (flagged Sales_Order)

Worker calls the graph refused (0):

- none

Caller calls refused (2):

- mssql_read_records {"entity":"dbo_Customer","filter":"Customer eq 'EXATRON'","orderby":["Customer asc"],"first":10,"after":"ignored"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- mssql_read_records {"entity":"dbo_Job","filter":"Customer eq 'EXATRON' and Part_Number eq 'EPP-D98-2-B'","orderby":["Job asc"],"first":10,"after":"ignored"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am

Graph rules broken (0):

- none

