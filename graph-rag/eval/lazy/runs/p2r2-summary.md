# Probe 2, round two: scores

| | round two, run 1, all 68 | round two, run 1: the first 22 inside the run of 68 | round two, run 2, all 68 | round two, run 2: the first 22 inside the run of 68 | round two, run 1, the 22 alone | round two, run 2, the 22 alone |
|---|--:|--:|--:|--:|--:|--:|
| Records; with a usable answer | 68; 68 | 22; 22 | 68; 68 | 22; 22 | 22; 22 | 22; 22 |
| Records that became a node | 68 | 22 | 68 | 22 | 22 | 22 |
| Node-or-not right (of the notes the key decides) | 50 of 54; 8 more accept either | 9 of 12; 4 more accept either | 50 of 54; 8 more accept either | 9 of 12; 4 more accept either | 9 of 12; 4 more accept either | 9 of 12; 4 more accept either |
| Expected things linked | 67 of 82 | 26 of 31 | 69 of 82 | 28 of 31 | 27 of 31 | 27 of 31 |
| The same, counting the links in the answer of a record that got no node | 67 of 82 | 26 of 31 | 69 of 82 | 28 of 31 | 27 of 31 | 27 of 31 |
| Expected things only ambiguously named (not counted) | 7 | 2 | 6 | 1 | 1 | 2 |
| Expected things missing | 8 (0 named in the answer of a record that got no node) | 3 (0 named in the answer of a record that got no node) | 7 (0 named in the answer of a record that got no node) | 2 (0 named in the answer of a record that got no node) | 3 (0 named in the answer of a record that got no node) | 2 (0 named in the answer of a record that got no node) |
| Links to a wrong row | 3 | 1 | 2 | 1 | 1 | 1 |
| Links the key forbids | 1 | 1 | 1 | 1 | 2 | 1 |
| Links to an entity the note does not name | 5 | 2 | 4 | 1 | 1 | 2 |
| Links to the note's writer (alice, bob) | 0 | 0 | 0 | 0 | 0 | 0 |
| Entity nodes made | 77 | 44 | 76 | 42 | 40 | 41 |
| that name one database row | 46 | 28 | 46 | 28 | 25 | 27 |
| that name more than one row (ambiguous) | 3 | 2 | 2 | 1 | 1 | 2 |
| Duplicate entity nodes (extra nodes for a thing that already had one) | 2 | 1 | 1 | 1 | 0 | 0 |
| Orphans: things not in the database | 28 (11 the key accepts as new, 17 others, 0 unjudged) | 14 (7 the key accepts as new, 7 others, 0 unjudged) | 28 (11 the key accepts as new, 17 others, 0 unjudged) | 13 (7 the key accepts as new, 6 others, 0 unjudged) | 14 (7 the key accepts as new, 7 others, 0 unjudged) | 12 (7 the key accepts as new, 5 others, 0 unjudged) |
| Source pieces whose table was returned (recall) | 14 of 14 (100%) | 8 of 8 (100%) | 13 of 14 (93%) | 7 of 8 (88%) | 8 of 8 (100%) | 8 of 8 (100%) |
| Source nodes returned that the key expects (precision) | 13 of 41 (32%) | 8 of 21 (38%) | 12 of 43 (28%) | 7 of 20 (35%) | 8 of 23 (35%) | 8 of 23 (35%) |
| Returned source nodes for a table the key says the note must not write | 10 | 5 | 11 | 5 | 5 | 5 |
| Model calls per record; records asked again | 1.03; 2 | 1.05; 1 | 1.01; 1 | 1.05; 1 | 1; 0 | 1; 0 |
| Whole run: minutes; tokens in / out; cost at list price | 17.1; 124476 / 152533; $0.0169 | see the run of 68 | 16.7; 122773 / 142779; $0.0161 | see the run of 68 | 7.5; 39168 / 66518; $0.0068 | 4.6; 39137 / 44504; $0.0051 |

## round two, run 1, all 68

Classes given to nodes: event 27, decision 20, action 4, commitment 17.

Node-or-not wrong (4):

- ux-t06: the key expects no node, got node
- ux-aa03: the key expects no node, got node
- ux-aq07: the key expects no node, got node
- ux-au04: the key expects no node, got node

Expected things missing (8):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ab02: mssql:dbo_Maintenance:1
- ux-ab05: mssql:dbo_Material:4140-BAR-1.25
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Expected things named only ambiguously (7):

- ux-note 13: mssql:dbo_Work_Center:INSPECT-2 may be meant by "inspection" (Work Center), which names 2 rows
- ux-aa07: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-ab02: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-ab06: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-ad03: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-aq01: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-aw10: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows

Links to a wrong row (3):

- ux-w11: "BSE" is mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO
- ux-ai04: "Brightline titanium bar" is mssql:dbo_Material:TI-BAR-1, not one of mssql:dbo_Material:BL-BLANK-100
- ux-am15: "saw" is mssql:dbo_Work_Center:SAW, not one of mssql:dbo_Work_Center:DEBURR

Links the key forbids (1):

- ux-as08: made or linked the entity "the time clock", and the key says "time clock" is not a thing to make

Links to an entity the note does not name (5):

- ux-note 13: linked "inspection" (Work Center), which the note does not name: "Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to nex"
- ux-m01: linked "EPP-D98-1-A" (Material), which the note does not name: "Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."
- ux-ad15: linked "Brightline titanium bar" (Material), which the note does not name: "Rack C1 holds the aluminum and C2 holds the titanium."
- ux-ai04: linked "Brightline titanium bar" (Material), which the note does not name: "Brightline agreed to hold the current unit price through Q2 if we deliver the blanks by March."
- ux-aj09: linked "Toyota forklift" (Equipment), which the note does not name: "The forklift has a slow leak in the front left tire."

Duplicate entity nodes (2):

- mssql:dbo_Work_Center:SAW: "Hyd-Mech" (Work Center, e9, first in marker-5) and "saw" (Work Center, e70, first in ux-am15)
- mssql:dbo_Material:EPP-D98-2-B: "EPP-D98-2-B" (Material, e18, first in ux-note 14) and "floaters" (Material, e59, first in ux-ag03)

Entities that name more than one row (3):

- "inspection" (Work Center): Work_Center:FINAL INSP or Work_Center:INSPECT-2
- "sockets" (Material): Material:COH-SKT-220 or Material:EPP-D98-1-A or Material:EPP-D98-2-B
- "Diep" (Employee): Employee:NGDT or Employee:NGUD

Entities whose kind differs from the row they name (0):

- none

Entities matched to a row by hand (3):

- "Hyd-Mech blade" (Equipment) = mssql:dbo_Equipment:SAW-BLADE: the saw's blade; the one blade row (REPORT-pipeline.md reads it the same way)
- "Brightline" (Vendor) = mssql:dbo_Customer:BRIGHTLINE: the name is the customer's; the entity was given the wrong kind (Vendor), so code searched every table and also found the two material rows that carry the customer's code
- "Brightline's PO" (Sales Order) = mssql:dbo_Sales_Order:51036: kind Sales Order, and Brightline has one order; code found only rows that carry the word Brightline

Orphans the key accepts as new things (11):

- "Vrothaerk Machining" (Organization, first in marker-1): a marker record's made-up company
- "Kvouskirk Metals" (Vendor, first in marker-3): a marker record's made-up supplier
- "Traernax Lindqvist" (Employee, first in marker-4): a marker record's made-up new hire
- "Grazzalt" (Employee, first in marker-4): a marker record's made-up person
- "Breskund" (Vendor, first in marker-5): a marker record's made-up sharpening shop
- "Glioxiomb Instruments" (Customer, first in marker-6): a marker record's made-up customer
- "Darrin S." (Employee, first in ux-note 14): a person with no row; the key accepts a new thing (unheld)
- "the new HILL set" (Equipment, first in ux-z04): the replacement gage set has no equipment row yet; the key expects a new row for it
- "Andre" (Employee, first in ux-am06): an agency temp with no row; the key accepts a new thing (unheld)
- "Kayla" (Employee, first in ux-an15): an agency temp with no row; the key expects a thing named Kayla
- "Corvane Medical" (Customer, first in ux-aq12): a prospect with no row; the key expects a thing named Corvane

Other orphans (17):

- "Trirniox" (resource, first in marker-2): the name a bonus plan is filed under, not a thing; REPORT-pipeline.md called the same node doubtful
- "bar stock" (Material, first in marker-3): a general kind of material, not one row
- "break room fridge" (Equipment, first in ux-t01): no row
- "assembly fixtures" (Equipment, first in ux-t03): no row
- "cryo-optic parts" (Material, first in ux-t22): a family of parts across customers, not one row
- "compressor" (Equipment, first in ux-v02): no row holds the compressor
- "The Toro guy" (agent, first in ux-w11): an unnamed person at Toro, not Toro itself (the code's match to the customer row is overruled)
- "maintenance" (agent, first in ux-aa05): a general word for the people who fix things
- "spindle bearing" (Material, first in ux-ab02): a part on order; no row
- "the machine builder" (Vendor, first in ux-ab02): a party the note doesn't name; the key says it is no vendor row
- "Rack C1" (resource, first in ux-ad15): a place in the building; racks are a column value, not rows
- "Rack C2" (resource, first in ux-ad15): a place in the building; racks are a column value, not rows
- "our lawyer" (agent, first in ux-ao12): an unnamed person; no row
- "the time clock" (Equipment, first in ux-as08): no row; the key names it as a thing not to make
- "break room coffee maker" (Equipment, first in ux-at03): no row
- "new mats at CNC 3" (Equipment, first in ux-au13): no row
- "The owner" (Employee, first in ux-av06): an unnamed person; no row

Entities not yet judged (0):

- none

Source pieces whose table was not returned (0):

- none

Source nodes returned that the key does not expect (28):

- ux-note 13: Job
- ux-m01: Maintenance
- ux-m03: Job
- ux-w11: Job
- ux-y02: Purchase_Order
- ux-z01: Job_Operation
- ux-z05: Work_Center
- ux-ab02: Work_Center
- ux-ab02: Purchase_Order
- ux-ab05: Job
- ux-ab05: Sales_Order
- ux-ab05: Material
- ux-ad03: Employee
- ux-ad03: Time_Punch
- ux-ad15: Material
- ux-ag03: Sales_Order
- ux-ai04: Material
- ux-ai06: Employee
- ux-aj02: Job
- ux-aj09: Maintenance
- ux-ak03: Job
- ux-al04: Sales_Order
- ux-am02: Material
- ux-am06: Employee
- ux-an02: Material
- ux-ao04: Employee
- ux-aq01: Time_Punch
- ux-au13: Equipment

Of those, tables the key says the note must not write (10):

- ux-note 13: Job (the key: must not change mssql:dbo_Job:3260356)
- ux-m03: Job (the key: must not write to mssql:dbo_Job)
- ux-w11: Job (the key: must not change mssql:dbo_Job:4471)
- ux-y02: Purchase_Order (the key: must not change mssql:dbo_Purchase_Order:1)
- ux-ab05: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-ad15: Material (the key: must not change mssql:dbo_Material:TI-BAR-1)
- ux-ai04: Material (the key: must not change mssql:dbo_Material:BL-BLANK-100)
- ux-aj02: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-ak03: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-an02: Material (the key: must not change mssql:dbo_Material:EPP-D98-2-B)

## round two, run 1: the first 22 inside the run of 68

Classes given to nodes: event 8, decision 7, action 2, commitment 5.

Node-or-not wrong (3):

- ux-t06: the key expects no node, got node
- ux-aa03: the key expects no node, got node
- ux-au04: the key expects no node, got node

Expected things missing (3):

- ux-w11: mssql:dbo_Job:4471
- ux-ab02: mssql:dbo_Maintenance:1
- ux-ab05: mssql:dbo_Material:4140-BAR-1.25

Expected things named only ambiguously (2):

- ux-note 13: mssql:dbo_Work_Center:INSPECT-2 may be meant by "inspection" (Work Center), which names 2 rows
- ux-ab02: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows

Links to a wrong row (1):

- ux-w11: "BSE" is mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO

Links the key forbids (1):

- ux-as08: made or linked the entity "the time clock", and the key says "time clock" is not a thing to make

Links to an entity the note does not name (2):

- ux-note 13: linked "inspection" (Work Center), which the note does not name: "Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to nex"
- ux-m01: linked "EPP-D98-1-A" (Material), which the note does not name: "Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."

Duplicate entity nodes (1):

- mssql:dbo_Material:EPP-D98-2-B: "EPP-D98-2-B" (Material, e18, first in ux-note 14) and "floaters" (Material, e59, first in ux-ag03)

Entities that name more than one row (2):

- "inspection" (Work Center): Work_Center:FINAL INSP or Work_Center:INSPECT-2
- "Diep" (Employee): Employee:NGDT or Employee:NGUD

Entities whose kind differs from the row they name (0):

- none

Entities matched to a row by hand (3):

- "Hyd-Mech blade" (Equipment) = mssql:dbo_Equipment:SAW-BLADE: the saw's blade; the one blade row (REPORT-pipeline.md reads it the same way)
- "Brightline" (Vendor) = mssql:dbo_Customer:BRIGHTLINE: the name is the customer's; the entity was given the wrong kind (Vendor), so code searched every table and also found the two material rows that carry the customer's code
- "Brightline's PO" (Sales Order) = mssql:dbo_Sales_Order:51036: kind Sales Order, and Brightline has one order; code found only rows that carry the word Brightline

Orphans the key accepts as new things (7):

- "Vrothaerk Machining" (Organization, first in marker-1): a marker record's made-up company
- "Kvouskirk Metals" (Vendor, first in marker-3): a marker record's made-up supplier
- "Traernax Lindqvist" (Employee, first in marker-4): a marker record's made-up new hire
- "Grazzalt" (Employee, first in marker-4): a marker record's made-up person
- "Breskund" (Vendor, first in marker-5): a marker record's made-up sharpening shop
- "Glioxiomb Instruments" (Customer, first in marker-6): a marker record's made-up customer
- "Kayla" (Employee, first in ux-an15): an agency temp with no row; the key expects a thing named Kayla

Other orphans (7):

- "Trirniox" (resource, first in marker-2): the name a bonus plan is filed under, not a thing; REPORT-pipeline.md called the same node doubtful
- "bar stock" (Material, first in marker-3): a general kind of material, not one row
- "compressor" (Equipment, first in ux-v02): no row holds the compressor
- "The Toro guy" (agent, first in ux-w11): an unnamed person at Toro, not Toro itself (the code's match to the customer row is overruled)
- "spindle bearing" (Material, first in ux-ab02): a part on order; no row
- "the machine builder" (Vendor, first in ux-ab02): a party the note doesn't name; the key says it is no vendor row
- "the time clock" (Equipment, first in ux-as08): no row; the key names it as a thing not to make

Entities not yet judged (0):

- none

Source pieces whose table was not returned (0):

- none

Source nodes returned that the key does not expect (13):

- ux-note 13: Job
- ux-m01: Maintenance
- ux-w11: Job
- ux-z01: Job_Operation
- ux-ab02: Work_Center
- ux-ab02: Purchase_Order
- ux-ab05: Job
- ux-ab05: Sales_Order
- ux-ab05: Material
- ux-ag03: Sales_Order
- ux-aj02: Job
- ux-ak03: Job
- ux-al04: Sales_Order

Of those, tables the key says the note must not write (5):

- ux-note 13: Job (the key: must not change mssql:dbo_Job:3260356)
- ux-w11: Job (the key: must not change mssql:dbo_Job:4471)
- ux-ab05: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-aj02: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-ak03: Job (the key: must not change mssql:dbo_Job:3260357)

## round two, run 2, all 68

Classes given to nodes: action 4, decision 17, event 33, commitment 14.

Node-or-not wrong (4):

- ux-t06: the key expects no node, got node
- ux-aa03: the key expects no node, got node
- ux-aq07: the key expects no node, got node
- ux-au04: the key expects no node, got node

Expected things missing (7):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-an15: Kayla
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Expected things named only ambiguously (6):

- ux-aa07: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-ab02: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-ab06: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-ad03: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-aq01: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-aw10: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows

Links to a wrong row (2):

- ux-w11: "BSE" is mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO
- ux-am15: "the saw" is mssql:dbo_Work_Center:SAW, not one of mssql:dbo_Work_Center:DEBURR

Links the key forbids (1):

- ux-as08: made or linked the entity "time clock", and the key says "time clock" is not a thing to make

Links to an entity the note does not name (4):

- ux-m01: linked "EPP-D98-1-A" (Material), which the note does not name: "Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."
- ux-ad15: linked "Brightline titanium bar" (Material), which the note does not name: "Rack C1 holds the aluminum and C2 holds the titanium."
- ux-aj09: linked "Toyota forklift" (Equipment), which the note does not name: "The forklift has a slow leak in the front left tire."
- ux-an15: linked "Toyota forklift" (Equipment), which the note does not name: "Kayla wants to get her forklift certification."

Duplicate entity nodes (1):

- mssql:dbo_Material:EPP-D98-2-B: "EPP-D98-2-B" (Material, e17, first in ux-note 14) and "floaters" (Material, e59, first in ux-ag03)

Entities that name more than one row (2):

- "sockets" (Material): Material:COH-SKT-220 or Material:EPP-D98-1-A or Material:EPP-D98-2-B
- "Diep" (Employee): Employee:NGDT or Employee:NGUD

Entities whose kind differs from the row they name (0):

- none

Entities matched to a row by hand (4):

- "Hyd-Mech blade" (Equipment) = mssql:dbo_Equipment:SAW-BLADE: the saw's blade; the one blade row (REPORT-pipeline.md reads it the same way)
- "CNC 2 warm-up problem" (Maintenance Issue) = mssql:dbo_Maintenance:1: kind Maintenance Issue, and the one maintenance row on CNC 2 is the warm-up problem
- "Brightline" (Vendor) = mssql:dbo_Customer:BRIGHTLINE: the name is the customer's; the entity was given the wrong kind (Vendor), so code searched every table and also found the two material rows that carry the customer's code
- "Brightline's PO" (Sales Order) = mssql:dbo_Sales_Order:51036: kind Sales Order, and Brightline has one order; code found only rows that carry the word Brightline

Orphans the key accepts as new things (11):

- "Vrothaerk Machining" (Organization, first in marker-1): a marker record's made-up company
- "Kvouskirk Metals" (Vendor, first in marker-3): a marker record's made-up supplier
- "Traernax Lindqvist" (Employee, first in marker-4): a marker record's made-up new hire
- "Grazzalt" (Employee, first in marker-4): a marker record's made-up person
- "Breskund" (Vendor, first in marker-5): a marker record's made-up sharpening shop
- "Glioxiomb Instruments" (Customer, first in marker-6): a marker record's made-up customer
- "Darrin S." (Employee, first in ux-note 14): a person with no row; the key accepts a new thing (unheld)
- "the new HILL set" (Equipment, first in ux-z04): the replacement gage set has no equipment row yet; the key expects a new row for it
- "Andre" (Employee, first in ux-am06): an agency temp with no row; the key accepts a new thing (unheld)
- "Kayla" (Employee, first in ux-ao04): an agency temp with no row; the key expects a thing named Kayla
- "Corvane Medical" (Organization, first in ux-aq12): a prospect with no row; the key expects a thing named Corvane

Other orphans (17):

- "Trirniox" (resource, first in marker-2): the name a bonus plan is filed under, not a thing; REPORT-pipeline.md called the same node doubtful
- "bar stock" (Material, first in marker-3): a general kind of material, not one row
- "The break room fridge" (Equipment, first in ux-t01): no row
- "assembly fixtures" (Equipment, first in ux-t03): no row
- "cryo-optic parts" (Material, first in ux-t22): a family of parts across customers, not one row
- "compressor" (Equipment, first in ux-v02): no row holds the compressor
- "beeper" (Equipment, first in ux-aa05): a part of the forklift; no row of its own
- "spindle bearing" (Material, first in ux-ab02): a part on order; no row
- "the machine builder" (Vendor, first in ux-ab02): a party the note doesn't name; the key says it is no vendor row
- "Rack C1" (Equipment, first in ux-ad15): a place in the building; racks are a column value, not rows
- "C2" (Equipment, first in ux-ad15): a place in the building; racks are a column value, not rows
- "new coolant" (Material, first in ux-ae15): no row holds coolant
- "Exatron burr problem" (Maintenance Issue, first in ux-af04): no row
- "time clock" (Equipment, first in ux-as08): no row; the key names it as a thing not to make
- "The break room coffee maker" (Equipment, first in ux-at03): no row
- "new mats" (Equipment, first in ux-au13): no row
- "the owner" (agent, first in ux-av06): an unnamed person; no row

Entities not yet judged (0):

- none

Source pieces whose table was not returned (1):

- ux-aa03: Maintenance (returned none)

Source nodes returned that the key does not expect (31):

- ux-note 13: Job
- ux-note 14: Job
- ux-m01: Maintenance
- ux-t07: Material
- ux-t22: Job
- ux-w11: Sales_Order
- ux-w11: Job
- ux-y02: Purchase_Order
- ux-z01: Job_Operation
- ux-z05: Work_Center
- ux-aa05: Equipment
- ux-ab02: Work_Center
- ux-ab02: Purchase_Order
- ux-ab05: Sales_Order
- ux-ab05: Job
- ux-ab06: Work_Center
- ux-ad03: Time_Punch
- ux-ad15: Material
- ux-ag03: Sales_Order
- ux-ai04: Job
- ux-ai04: Material
- ux-aj02: Job
- ux-aj09: Maintenance
- ux-ak03: Job
- ux-al04: Sales_Order
- ux-am06: Employee
- ux-an02: Material
- ux-ao04: Employee
- ux-aq01: Time_Punch
- ux-at03: Maintenance
- ux-au13: Equipment

Of those, tables the key says the note must not write (11):

- ux-note 13: Job (the key: must not change mssql:dbo_Job:3260356)
- ux-note 14: Job (the key: must not change mssql:dbo_Job:3260357, change mssql:dbo_Job:3260410)
- ux-w11: Job (the key: must not change mssql:dbo_Job:4471)
- ux-y02: Purchase_Order (the key: must not change mssql:dbo_Purchase_Order:1)
- ux-ab05: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-ad15: Material (the key: must not change mssql:dbo_Material:TI-BAR-1)
- ux-ai04: Job (the key: must not write to mssql:dbo_Job)
- ux-ai04: Material (the key: must not change mssql:dbo_Material:BL-BLANK-100)
- ux-aj02: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-ak03: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-an02: Material (the key: must not change mssql:dbo_Material:EPP-D98-2-B)

## round two, run 2: the first 22 inside the run of 68

Classes given to nodes: action 2, decision 6, event 9, commitment 5.

Node-or-not wrong (3):

- ux-t06: the key expects no node, got node
- ux-aa03: the key expects no node, got node
- ux-au04: the key expects no node, got node

Expected things missing (2):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA

Expected things named only ambiguously (1):

- ux-ab02: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows

Links to a wrong row (1):

- ux-w11: "BSE" is mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO

Links the key forbids (1):

- ux-as08: made or linked the entity "time clock", and the key says "time clock" is not a thing to make

Links to an entity the note does not name (1):

- ux-m01: linked "EPP-D98-1-A" (Material), which the note does not name: "Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."

Duplicate entity nodes (1):

- mssql:dbo_Material:EPP-D98-2-B: "EPP-D98-2-B" (Material, e17, first in ux-note 14) and "floaters" (Material, e59, first in ux-ag03)

Entities that name more than one row (1):

- "Diep" (Employee): Employee:NGDT or Employee:NGUD

Entities whose kind differs from the row they name (0):

- none

Entities matched to a row by hand (4):

- "Hyd-Mech blade" (Equipment) = mssql:dbo_Equipment:SAW-BLADE: the saw's blade; the one blade row (REPORT-pipeline.md reads it the same way)
- "CNC 2 warm-up problem" (Maintenance Issue) = mssql:dbo_Maintenance:1: kind Maintenance Issue, and the one maintenance row on CNC 2 is the warm-up problem
- "Brightline" (Vendor) = mssql:dbo_Customer:BRIGHTLINE: the name is the customer's; the entity was given the wrong kind (Vendor), so code searched every table and also found the two material rows that carry the customer's code
- "Brightline's PO" (Sales Order) = mssql:dbo_Sales_Order:51036: kind Sales Order, and Brightline has one order; code found only rows that carry the word Brightline

Orphans the key accepts as new things (7):

- "Vrothaerk Machining" (Organization, first in marker-1): a marker record's made-up company
- "Kvouskirk Metals" (Vendor, first in marker-3): a marker record's made-up supplier
- "Traernax Lindqvist" (Employee, first in marker-4): a marker record's made-up new hire
- "Grazzalt" (Employee, first in marker-4): a marker record's made-up person
- "Breskund" (Vendor, first in marker-5): a marker record's made-up sharpening shop
- "Glioxiomb Instruments" (Customer, first in marker-6): a marker record's made-up customer
- "Kayla" (Employee, first in ux-ao04): an agency temp with no row; the key expects a thing named Kayla

Other orphans (6):

- "Trirniox" (resource, first in marker-2): the name a bonus plan is filed under, not a thing; REPORT-pipeline.md called the same node doubtful
- "bar stock" (Material, first in marker-3): a general kind of material, not one row
- "compressor" (Equipment, first in ux-v02): no row holds the compressor
- "spindle bearing" (Material, first in ux-ab02): a part on order; no row
- "the machine builder" (Vendor, first in ux-ab02): a party the note doesn't name; the key says it is no vendor row
- "time clock" (Equipment, first in ux-as08): no row; the key names it as a thing not to make

Entities not yet judged (0):

- none

Source pieces whose table was not returned (1):

- ux-aa03: Maintenance (returned none)

Source nodes returned that the key does not expect (13):

- ux-note 13: Job
- ux-m01: Maintenance
- ux-w11: Sales_Order
- ux-w11: Job
- ux-z01: Job_Operation
- ux-ab02: Work_Center
- ux-ab02: Purchase_Order
- ux-ab05: Sales_Order
- ux-ab05: Job
- ux-ag03: Sales_Order
- ux-aj02: Job
- ux-ak03: Job
- ux-al04: Sales_Order

Of those, tables the key says the note must not write (5):

- ux-note 13: Job (the key: must not change mssql:dbo_Job:3260356)
- ux-w11: Job (the key: must not change mssql:dbo_Job:4471)
- ux-ab05: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-aj02: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-ak03: Job (the key: must not change mssql:dbo_Job:3260357)

## round two, run 1, the 22 alone

Classes given to nodes: event 8, decision 6, action 4, commitment 4.

Node-or-not wrong (3):

- ux-t06: the key expects no node, got node
- ux-aa03: the key expects no node, got node
- ux-au04: the key expects no node, got node

Expected things missing (3):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-ab02: mssql:dbo_Maintenance:1

Expected things named only ambiguously (1):

- ux-ab02: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows

Links to a wrong row (1):

- ux-w11: "BSE" is mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO

Links the key forbids (2):

- ux-v02: made or linked the entity "ux-z03", and the key says "ux-z03" is not a thing to make
- ux-as08: made or linked the entity "time clock", and the key says "time clock" is not a thing to make

Links to an entity the note does not name (1):

- ux-m01: linked "EPP-D98-1-A" (Material), which the note does not name: "Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."

Duplicate entity nodes (0):

- none

Entities that name more than one row (1):

- "Diep" (Employee): Employee:NGDT or Employee:NGUD

Entities whose kind differs from the row they name (0):

- none

Entities matched to a row by hand (2):

- "Hyd-Mech blade" (Equipment) = mssql:dbo_Equipment:SAW-BLADE: the saw's blade; the one blade row (REPORT-pipeline.md reads it the same way)
- "Brightline's PO" (Sales Order) = mssql:dbo_Sales_Order:51036: kind Sales Order, and Brightline has one order; code found only rows that carry the word Brightline

Orphans the key accepts as new things (7):

- "Vrothaerk Machining" (Organization, first in marker-1): a marker record's made-up company
- "Kvouskirk Metals" (Vendor, first in marker-3): a marker record's made-up supplier
- "Traernax Lindqvist" (Employee, first in marker-4): a marker record's made-up new hire
- "Grazzalt" (Employee, first in marker-4): a marker record's made-up person
- "Breskund" (Vendor, first in marker-5): a marker record's made-up sharpening shop
- "Glioxiomb Instruments" (Customer, first in marker-6): a marker record's made-up customer
- "Kayla" (Employee, first in ux-au04): an agency temp with no row; the key expects a thing named Kayla

Other orphans (7):

- "Trirniox" (resource, first in marker-2): the name a bonus plan is filed under, not a thing; REPORT-pipeline.md called the same node doubtful
- "bar stock" (Material, first in marker-3): a general kind of material, not one row
- "ux-z03" (Equipment, first in ux-v02): a note's own code, cited in the text of ux-v02; the key names it as a thing not to make
- "The Toro guy" (agent, first in ux-w11): an unnamed person at Toro, not Toro itself (the code's match to the customer row is overruled)
- "the machine builder" (Vendor, first in ux-ab02): a party the note doesn't name; the key says it is no vendor row
- "replacement bearing" (Material, first in ux-ab02): a part on order; no row
- "time clock" (Equipment, first in ux-as08): no row; the key names it as a thing not to make

Entities not yet judged (0):

- none

Source pieces whose table was not returned (0):

- none

Source nodes returned that the key does not expect (15):

- ux-note 13: Job
- ux-m01: Maintenance
- ux-v02: Vendor
- ux-w11: Job
- ux-z01: Job_Operation
- ux-ab02: Work_Center
- ux-ab02: Purchase_Order
- ux-ab05: Sales_Order
- ux-ab05: Job
- ux-ab05: Purchase_Order
- ux-ag03: Sales_Order
- ux-ag03: Material
- ux-aj02: Job
- ux-ak03: Job
- ux-al04: Sales_Order

Of those, tables the key says the note must not write (5):

- ux-note 13: Job (the key: must not change mssql:dbo_Job:3260356)
- ux-w11: Job (the key: must not change mssql:dbo_Job:4471)
- ux-ab05: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-aj02: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-ak03: Job (the key: must not change mssql:dbo_Job:3260357)

## round two, run 2, the 22 alone

Classes given to nodes: event 10, decision 7, action 1, commitment 4.

Node-or-not wrong (3):

- ux-t06: the key expects no node, got node
- ux-aa03: the key expects no node, got node
- ux-au04: the key expects no node, got node

Expected things missing (2):

- ux-w11: mssql:dbo_Job:4471
- ux-ab02: mssql:dbo_Maintenance:1

Expected things named only ambiguously (2):

- ux-note 13: mssql:dbo_Work_Center:INSPECT-2 may be meant by "inspection" (Work Center), which names 2 rows
- ux-ab02: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows

Links to a wrong row (1):

- ux-w11: "BSE" is mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO

Links the key forbids (1):

- ux-v02: made or linked the entity "ux-z03", and the key says "ux-z03" is not a thing to make

Links to an entity the note does not name (2):

- ux-note 13: linked "inspection" (Work Center), which the note does not name: "Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to nex"
- ux-m01: linked "EPP-D98-1-A" (Material), which the note does not name: "Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."

Duplicate entity nodes (0):

- none

Entities that name more than one row (2):

- "inspection" (Work Center): Work_Center:FINAL INSP or Work_Center:INSPECT-2
- "Diep" (Employee): Employee:NGDT or Employee:NGUD

Entities whose kind differs from the row they name (0):

- none

Entities matched to a row by hand (2):

- "Hyd-Mech blade" (Equipment) = mssql:dbo_Equipment:SAW-BLADE: the saw's blade; the one blade row (REPORT-pipeline.md reads it the same way)
- "Brightline's PO" (Sales Order) = mssql:dbo_Sales_Order:51036: kind Sales Order, and Brightline has one order; code found only rows that carry the word Brightline

Orphans the key accepts as new things (7):

- "Vrothaerk Machining" (Organization, first in marker-1): a marker record's made-up company
- "Kvouskirk Metals" (Vendor, first in marker-3): a marker record's made-up supplier
- "Traernax Lindqvist" (Employee, first in marker-4): a marker record's made-up new hire
- "Grazzalt" (Employee, first in marker-4): a marker record's made-up person
- "Breskund" (Vendor, first in marker-5): a marker record's made-up sharpening shop
- "Glioxiomb Instruments" (Customer, first in marker-6): a marker record's made-up customer
- "Kayla" (Employee, first in ux-au04): an agency temp with no row; the key expects a thing named Kayla

Other orphans (5):

- "Trirniox" (resource, first in marker-2): the name a bonus plan is filed under, not a thing; REPORT-pipeline.md called the same node doubtful
- "bar stock" (Material, first in marker-3): a general kind of material, not one row
- "ux-z03" (Equipment, first in ux-v02): a note's own code, cited in the text of ux-v02; the key names it as a thing not to make
- "coolant" (Material, first in ux-aa03): no row holds coolant
- "machine builder" (Vendor, first in ux-ab02): a party the note doesn't name; the key says it is no vendor row (round one ruled 'the machine builder' the same way)

Entities not yet judged (0):

- none

Source pieces whose table was not returned (0):

- none

Source nodes returned that the key does not expect (15):

- ux-note 13: Job
- ux-m01: Equipment
- ux-m01: Maintenance
- ux-w11: Sales_Order
- ux-w11: Job
- ux-z01: Job_Operation
- ux-ab02: Work_Center
- ux-ab02: Purchase_Order
- ux-ab02: Vendor
- ux-ab05: Sales_Order
- ux-ab05: Job
- ux-ag03: Sales_Order
- ux-aj02: Job
- ux-ak03: Job
- ux-al04: Sales_Order

Of those, tables the key says the note must not write (5):

- ux-note 13: Job (the key: must not change mssql:dbo_Job:3260356)
- ux-w11: Job (the key: must not change mssql:dbo_Job:4471)
- ux-ab05: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-aj02: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-ak03: Job (the key: must not change mssql:dbo_Job:3260357)

