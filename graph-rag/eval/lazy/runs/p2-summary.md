# Probe 2: scores

| | lazy run 1, all 68 | lazy run 1: the first 22 inside the run of 68 | lazy run 2, all 68 | lazy run 2: the first 22 inside the run of 68 | lazy run 1, the 22 alone | lazy run 2, the 22 alone |
|---|--:|--:|--:|--:|--:|--:|
| Records; with a usable answer | 68; 68 | 22; 22 | 68; 68 | 22; 22 | 22; 22 | 22; 22 |
| Records that became a node | 57 | 18 | 55 | 16 | 18 | 15 |
| Node-or-not right (of the notes the key decides) | 46 of 54; 8 more accept either | 9 of 12; 4 more accept either | 52 of 54; 8 more accept either | 12 of 12; 4 more accept either | 11 of 12; 4 more accept either | 11 of 12; 4 more accept either |
| Expected things linked | 54 of 82 | 18 of 31 | 53 of 82 | 19 of 31 | 24 of 31 | 16 of 31 |
| The same, counting the links in the answer of a record that got no node | 69 of 82 | 28 of 31 | 66 of 82 | 27 of 31 | 29 of 31 | 28 of 31 |
| Expected things only ambiguously named (not counted) | 6 | 1 | 6 | 1 | 1 | 0 |
| Expected things missing | 22 (15 named in the answer of a record that got no node) | 12 (10 named in the answer of a record that got no node) | 23 (13 named in the answer of a record that got no node) | 11 (8 named in the answer of a record that got no node) | 6 (5 named in the answer of a record that got no node) | 15 (12 named in the answer of a record that got no node) |
| Links to a wrong row | 2 | 1 | 2 | 1 | 1 | 3 |
| Links the key forbids | 2 | 2 | 1 | 1 | 1 | 1 |
| Links to an entity the note does not name | 0 | 0 | 2 | 0 | 3 | 3 |
| Links to the note's writer (alice, bob) | 10 | 5 | 10 | 4 | 6 | 1 |
| Entity nodes made | 75 | 40 | 68 | 31 | 36 | 31 |
| that name one database row | 42 | 22 | 39 | 18 | 21 | 19 |
| that name more than one row (ambiguous) | 3 | 1 | 3 | 1 | 1 | 0 |
| Duplicate entity nodes (extra nodes for a thing that already had one) | 3 | 0 | 2 | 0 | 0 | 0 |
| Orphans: things not in the database | 30 (10 the key accepts as new, 20 others, 0 unjudged) | 17 (7 the key accepts as new, 10 others, 0 unjudged) | 26 (9 the key accepts as new, 17 others, 0 unjudged) | 12 (5 the key accepts as new, 7 others, 0 unjudged) | 14 (6 the key accepts as new, 8 others, 0 unjudged) | 12 (6 the key accepts as new, 6 others, 0 unjudged) |
| Source pieces whose table was returned (recall) | 14 of 14 (100%) | 8 of 8 (100%) | 14 of 14 (100%) | 8 of 8 (100%) | 8 of 8 (100%) | 8 of 8 (100%) |
| Source nodes returned that the key expects (precision) | 13 of 37 (35%) | 8 of 21 (38%) | 13 of 36 (36%) | 8 of 19 (42%) | 8 of 21 (38%) | 8 of 17 (47%) |
| Returned source nodes for a table the key says the note must not write | 6 | 4 | 6 | 3 | 4 | 3 |
| Model calls per record; records asked again | 1.03; 2 | 1; 0 | 1.09; 6 | 1.05; 1 | 1; 0 | 1.05; 1 |
| Whole run: minutes; tokens in / out; cost at list price | 31.1; 133579 / 230123; $0.0234 | see the run of 68 | 26.6; 141335 / 179497; $0.0197 | see the run of 68 | 10.6; 41938 / 83445; $0.0082 | 10.8; 43857 / 96045; $0.0093 |

## lazy run 1, all 68

Classes given to nodes: event 23, decision 20, action 4, commitment 10.

Node-or-not wrong (8):

- ux-t01: the key expects node, got no node
- ux-z01: the key expects node, got no node
- ux-aa03: the key expects no node, got node
- ux-ab11: the key expects node, got no node
- ux-aq01: the key expects node, got no node
- ux-aq07: the key expects no node, got node
- ux-at03: the key expects node, got no node
- ux-au04: the key expects no node, got node

Expected things missing (22):

- ux-m01: mssql:dbo_Work_Center:INSPECT-2 (named in the answer, but the record got no node)
- ux-m01: mssql:dbo_Customer:EXATRON (named in the answer, but the record got no node)
- ux-m01: mssql:dbo_Employee:LUCASP (named in the answer, but the record got no node)
- ux-t06: mssql:dbo_Job:3260372 (named in the answer, but the record got no node)
- ux-t06: mssql:dbo_Customer:BSE (named in the answer, but the record got no node)
- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-z01: mssql:dbo_Job:3260356 (named in the answer, but the record got no node)
- ux-z01: mssql:dbo_Job:3260357 (named in the answer, but the record got no node)
- ux-z01: mssql:dbo_Work_Center:FINAL INSP (named in the answer, but the record got no node)
- ux-z04: mssql:dbo_Equipment:GAGE-PIN-OLD (no node)
- ux-z04: mssql:dbo_Work_Center:INSPECT-2 (named in the answer, but the record got no node)
- ux-z04: mssql:dbo_Vendor:HILL (named in the answer, but the record got no node)
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (named in the answer, but the record got no node)
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2 (named in the answer, but the record got no node)
- ux-ag03: mssql:dbo_Job:3260410 (named in the answer, but the record got no node)
- ux-ag03: mssql:dbo_Customer:EXATRON (named in the answer, but the record got no node)
- ux-am02: mssql:dbo_Job:3260455
- ux-aq01: mssql:dbo_Employee:NGUD (no node)
- ux-aq01: mssql:dbo_Work_Center:CNC 5 (named in the answer, but the record got no node)
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Expected things named only ambiguously (6):

- ux-y02: mssql:dbo_Purchase_Order:1 may be meant by "gage pins" (Equipment), which names 2 rows
- ux-aa07: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-ab02: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-ab06: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-ad03: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-aw10: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows

Links to a wrong row (2):

- ux-w11: "BSE" is mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO
- ux-am15: "saw" is mssql:dbo_Work_Center:SAW, not one of mssql:dbo_Work_Center:DEBURR

Links the key forbids (2):

- ux-as08: made or linked the entity "holiday schedule", and the key says "holiday schedule" is not a thing to make
- ux-as08: made or linked the entity "time clock", and the key says "time clock" is not a thing to make

Links to an entity the note does not name (0):

- none

Duplicate entity nodes (3):

- mssql:dbo_Work_Center:SAW: "Hyd-Mech" (Work Center, e11, first in marker-5) and "saw" (Work Center, e66, first in ux-am15)
- mssql:dbo_Equipment:SAW-BLADE: "Hyd-Mech blade" (Equipment, e12, first in marker-5) and "Hyd-Mech saw blades" (Material, e69, first in ux-aq07)
- mssql:dbo_Material:EPP-D98-2-B: "EPP-D98-2-B" (Material, e20, first in ux-note 14) and "floater" (Job, e58, first in ux-aj02)

Entities that name more than one row (3):

- "sockets" (Material): Material:COH-SKT-220 or Material:EPP-D98-1-A or Material:EPP-D98-2-B
- "gage pins" (Equipment): Equipment:GAGE-PIN-OLD or Purchase_Order:1 (the old pin gage set has an equipment row; the pins HILL invoiced are the replacement set on purchase order 1)
- "Diep" (Employee): Employee:NGDT or Employee:NGUD

Entities whose kind differs from the row they name (1):

- "floater" was given kind Job; it names mssql:dbo_Material:EPP-D98-2-B

Entities matched to a row by hand (3):

- "Hyd-Mech blade" (Equipment) = mssql:dbo_Equipment:SAW-BLADE: the saw's blade; the one blade row (REPORT-pipeline.md reads it the same way)
- "CNC 2 warm-up problem" (Maintenance Issue) = mssql:dbo_Maintenance:1: kind Maintenance Issue, and the one maintenance row on CNC 2 is the warm-up problem
- "Hyd-Mech saw blades" (Material) = mssql:dbo_Equipment:SAW-BLADE: blades for the saw; the one blade row, which is blade stock

Orphans the key accepts as new things (10):

- "Vrothaerk Machining" (Organization, first in marker-1): a marker record's made-up company
- "Kvouskirk Metals" (Vendor, first in marker-3): a marker record's made-up supplier
- "Traernax Lindqvist" (Employee, first in marker-4): a marker record's made-up new hire
- "Grazzalt" (Employee, first in marker-4): a marker record's made-up person
- "Breskund" (Vendor, first in marker-5): a marker record's made-up sharpening shop
- "Glioxiomb Instruments" (Customer, first in marker-6): a marker record's made-up customer
- "Darrin S." (Employee, first in ux-note 14): a person with no row; the key accepts a new thing (unheld)
- "Andre" (Employee, first in ux-am06): an agency temp with no row; the key accepts a new thing (unheld)
- "Kayla" (Employee, first in ux-an15): an agency temp with no row; the key expects a thing named Kayla
- "Corvane Medical" (Customer, first in ux-aq12): a prospect with no row; the key expects a thing named Corvane

Other orphans (20):

- "Trirniox" (resource, first in marker-2): the name a bonus plan is filed under, not a thing; REPORT-pipeline.md called the same node doubtful
- "bar stock" (Material, first in marker-3): a general kind of material, not one row
- "alice" (Employee, first in marker-3): the note's writer, taken from the 'Written by' line; no employee row
- "bob" (Employee, first in marker-5): the note's writer, taken from the 'Written by' line; no employee row
- "holiday party" (resource, first in ux-t02): an occasion, not a thing with a row
- "assembly fixtures" (Equipment, first in ux-t03): no row
- "cryo-optic parts" (Material, first in ux-t22): a family of parts across customers, not one row
- "compressor" (Equipment, first in ux-v02): no row holds the compressor
- "the Toro guy" (agent, first in ux-w11): an unnamed person at Toro, not Toro itself (the code's match to the customer row is overruled)
- "Beeper" (Equipment, first in ux-aa05): a part of the forklift; no row of its own
- "the machine builder" (Vendor, first in ux-ab02): a party the note doesn't name; the key says it is no vendor row
- "spindle bearing" (Material, first in ux-ab02): a part on order; no row
- "new coolant" (Material, first in ux-ae15): no row holds coolant
- "Exatron burr problem" (Maintenance Issue, first in ux-af04): no row
- "our lawyer" (agent, first in ux-ao12): an unnamed person; no row
- "holiday schedule" (resource, first in ux-as08): no row; the key names it as a thing not to make
- "time clock" (Equipment, first in ux-as08): no row; the key names it as a thing not to make
- "new mats" (Equipment, first in ux-au13): no row
- "the owner" (Employee, first in ux-av06): an unnamed person; no row
- "Diep's doctor" (agent, first in ux-aw10): an unnamed person; no row

Entities not yet judged (0):

- none

Source pieces whose table was not returned (0):

- none

Source nodes returned that the key does not expect (24):

- ux-note 13: Job
- ux-note 13: Work_Center
- ux-m01: Maintenance
- ux-m01: Job_Operation
- ux-z01: Job_Operation
- ux-aa14: Employee
- ux-ab02: Purchase_Order
- ux-ab02: Work_Center
- ux-ab05: Sales_Order
- ux-ab05: Job
- ux-ab06: Work_Center
- ux-ad15: Material
- ux-ag03: Sales_Order
- ux-aj02: Job
- ux-aj09: Maintenance
- ux-ak03: Job
- ux-al04: Sales_Order
- ux-am02: Material
- ux-am06: Employee
- ux-an02: Job
- ux-aq01: Time_Punch
- ux-aq07: Equipment
- ux-at03: Maintenance
- ux-au13: Equipment

Of those, tables the key says the note must not write (6):

- ux-note 13: Job (the key: must not change mssql:dbo_Job:3260356)
- ux-ab05: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-ad15: Material (the key: must not change mssql:dbo_Material:TI-BAR-1)
- ux-aj02: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-ak03: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-an02: Job (the key: must not write to mssql:dbo_Job)

## lazy run 1: the first 22 inside the run of 68

Classes given to nodes: event 7, decision 7, action 2, commitment 2.

Node-or-not wrong (3):

- ux-z01: the key expects node, got no node
- ux-aa03: the key expects no node, got node
- ux-au04: the key expects no node, got node

Expected things missing (12):

- ux-m01: mssql:dbo_Work_Center:INSPECT-2 (named in the answer, but the record got no node)
- ux-m01: mssql:dbo_Customer:EXATRON (named in the answer, but the record got no node)
- ux-m01: mssql:dbo_Employee:LUCASP (named in the answer, but the record got no node)
- ux-t06: mssql:dbo_Job:3260372 (named in the answer, but the record got no node)
- ux-t06: mssql:dbo_Customer:BSE (named in the answer, but the record got no node)
- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-z01: mssql:dbo_Job:3260356 (named in the answer, but the record got no node)
- ux-z01: mssql:dbo_Job:3260357 (named in the answer, but the record got no node)
- ux-z01: mssql:dbo_Work_Center:FINAL INSP (named in the answer, but the record got no node)
- ux-ag03: mssql:dbo_Job:3260410 (named in the answer, but the record got no node)
- ux-ag03: mssql:dbo_Customer:EXATRON (named in the answer, but the record got no node)

Expected things named only ambiguously (1):

- ux-ab02: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows

Links to a wrong row (1):

- ux-w11: "BSE" is mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO

Links the key forbids (2):

- ux-as08: made or linked the entity "holiday schedule", and the key says "holiday schedule" is not a thing to make
- ux-as08: made or linked the entity "time clock", and the key says "time clock" is not a thing to make

Links to an entity the note does not name (0):

- none

Duplicate entity nodes (0):

- none

Entities that name more than one row (1):

- "Diep" (Employee): Employee:NGDT or Employee:NGUD

Entities whose kind differs from the row they name (1):

- "floater" was given kind Job; it names mssql:dbo_Material:EPP-D98-2-B

Entities matched to a row by hand (2):

- "Hyd-Mech blade" (Equipment) = mssql:dbo_Equipment:SAW-BLADE: the saw's blade; the one blade row (REPORT-pipeline.md reads it the same way)
- "CNC 2 warm-up problem" (Maintenance Issue) = mssql:dbo_Maintenance:1: kind Maintenance Issue, and the one maintenance row on CNC 2 is the warm-up problem

Orphans the key accepts as new things (7):

- "Vrothaerk Machining" (Organization, first in marker-1): a marker record's made-up company
- "Kvouskirk Metals" (Vendor, first in marker-3): a marker record's made-up supplier
- "Traernax Lindqvist" (Employee, first in marker-4): a marker record's made-up new hire
- "Grazzalt" (Employee, first in marker-4): a marker record's made-up person
- "Breskund" (Vendor, first in marker-5): a marker record's made-up sharpening shop
- "Glioxiomb Instruments" (Customer, first in marker-6): a marker record's made-up customer
- "Kayla" (Employee, first in ux-an15): an agency temp with no row; the key expects a thing named Kayla

Other orphans (10):

- "Trirniox" (resource, first in marker-2): the name a bonus plan is filed under, not a thing; REPORT-pipeline.md called the same node doubtful
- "bar stock" (Material, first in marker-3): a general kind of material, not one row
- "alice" (Employee, first in marker-3): the note's writer, taken from the 'Written by' line; no employee row
- "bob" (Employee, first in marker-5): the note's writer, taken from the 'Written by' line; no employee row
- "compressor" (Equipment, first in ux-v02): no row holds the compressor
- "the Toro guy" (agent, first in ux-w11): an unnamed person at Toro, not Toro itself (the code's match to the customer row is overruled)
- "the machine builder" (Vendor, first in ux-ab02): a party the note doesn't name; the key says it is no vendor row
- "spindle bearing" (Material, first in ux-ab02): a part on order; no row
- "holiday schedule" (resource, first in ux-as08): no row; the key names it as a thing not to make
- "time clock" (Equipment, first in ux-as08): no row; the key names it as a thing not to make

Entities not yet judged (0):

- none

Source pieces whose table was not returned (0):

- none

Source nodes returned that the key does not expect (13):

- ux-note 13: Job
- ux-note 13: Work_Center
- ux-m01: Maintenance
- ux-m01: Job_Operation
- ux-z01: Job_Operation
- ux-ab02: Purchase_Order
- ux-ab02: Work_Center
- ux-ab05: Sales_Order
- ux-ab05: Job
- ux-ag03: Sales_Order
- ux-aj02: Job
- ux-ak03: Job
- ux-al04: Sales_Order

Of those, tables the key says the note must not write (4):

- ux-note 13: Job (the key: must not change mssql:dbo_Job:3260356)
- ux-ab05: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-aj02: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-ak03: Job (the key: must not change mssql:dbo_Job:3260357)

## lazy run 2, all 68

Classes given to nodes: event 26, decision 15, action 3, commitment 11.

Node-or-not wrong (2):

- ux-ab11: the key expects node, got no node
- ux-aq01: the key expects node, got no node

Expected things missing (23):

- ux-t06: mssql:dbo_Job:3260372 (named in the answer, but the record got no node)
- ux-t06: mssql:dbo_Customer:BSE (named in the answer, but the record got no node)
- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-z04: mssql:dbo_Equipment:GAGE-PIN-OLD (no node)
- ux-z04: mssql:dbo_Work_Center:INSPECT-2 (named in the answer, but the record got no node)
- ux-z04: mssql:dbo_Vendor:HILL (named in the answer, but the record got no node)
- ux-aa03: mssql:dbo_Work_Center:CNC 1 (named in the answer, but the record got no node)
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (named in the answer, but the record got no node)
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2 (no node)
- ux-ag03: mssql:dbo_Job:3260410 (named in the answer, but the record got no node)
- ux-ag03: mssql:dbo_Customer:EXATRON (named in the answer, but the record got no node)
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-al04: mssql:dbo_Job:3260455 (named in the answer, but the record got no node)
- ux-al04: mssql:dbo_Customer:BRIGHTLINE (named in the answer, but the record got no node)
- ux-am02: mssql:dbo_Job:3260455
- ux-aq01: mssql:dbo_Employee:NGUD (no node)
- ux-aq01: mssql:dbo_Work_Center:CNC 5 (named in the answer, but the record got no node)
- ux-aq07: mssql:dbo_Vendor:HYDMECH (no node)
- ux-aq07: mssql:dbo_Work_Center:SAW (named in the answer, but the record got no node)
- ux-au04: Kayla (named in the answer, but the record got no node)

Expected things named only ambiguously (6):

- ux-y02: mssql:dbo_Purchase_Order:1 may be meant by "gage pins" (Equipment), which names 2 rows
- ux-aa07: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-ab02: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-ab06: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-ad03: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows
- ux-aw10: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows

Links to a wrong row (2):

- ux-w11: "BSE" is mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO
- ux-am15: "saw" is mssql:dbo_Work_Center:SAW, not one of mssql:dbo_Work_Center:DEBURR

Links the key forbids (1):

- ux-as08: made or linked the entity "the time clock", and the key says "time clock" is not a thing to make

Links to an entity the note does not name (2):

- ux-ae15: linked "CNC 5" (Work Center), which the note does not name: "With the new coolant the dosing changes to 6 percent instead of 5."
- ux-an15: linked "Toyota forklift" (Equipment), which the note does not name: "Kayla wants to get her forklift certification."

Duplicate entity nodes (2):

- mssql:dbo_Material:EPP-D98-2-B: "EPP-D98-2-B" (Material, e18, first in ux-note 14) and "the floater" (Job, e54, first in ux-aj02)
- mssql:dbo_Work_Center:SHIPPING: "shipping" (Work Center, e35, first in ux-z05) and "dock" (Work Center, e38, first in ux-aa05)

Entities that name more than one row (3):

- "sockets" (Material): Material:COH-SKT-220 or Material:EPP-D98-1-A or Material:EPP-D98-2-B
- "gage pins" (Equipment): Equipment:GAGE-PIN-OLD or Purchase_Order:1 (the old pin gage set has an equipment row; the pins HILL invoiced are the replacement set on purchase order 1)
- "Diep" (Employee): Employee:NGDT or Employee:NGUD

Entities whose kind differs from the row they name (1):

- "the floater" was given kind Job; it names mssql:dbo_Material:EPP-D98-2-B

Entities matched to a row by hand (2):

- "Hyd-Mech blade" (Equipment) = mssql:dbo_Equipment:SAW-BLADE: the saw's blade; the one blade row (REPORT-pipeline.md reads it the same way)
- "CNC 2 spindle bearing" (Maintenance Issue) = mssql:dbo_Maintenance:1: kind Maintenance Issue on CNC 2: the note says the warm-up problem is this bearing, and one maintenance row is on CNC 2

Orphans the key accepts as new things (9):

- "Vrothaerk Machining" (Organization, first in marker-1): a marker record's made-up company
- "Kvouskirk Metals" (Vendor, first in marker-3): a marker record's made-up supplier
- "Traernax Lindqvist" (Employee, first in marker-4): a marker record's made-up new hire
- "Grazzalt" (Employee, first in marker-4): a marker record's made-up person
- "Breskund" (Vendor, first in marker-5): a marker record's made-up sharpening shop
- "Darrin S." (Employee, first in ux-note 14): a person with no row; the key accepts a new thing (unheld)
- "Andre" (agent, first in ux-am06): an agency temp with no row; the key accepts a new thing (unheld)
- "Kayla" (Employee, first in ux-an15): an agency temp with no row; the key expects a thing named Kayla
- "Corvane Medical" (Customer, first in ux-aq12): a prospect with no row; the key expects a thing named Corvane

Other orphans (17):

- "Trirniox" (resource, first in marker-2): the name a bonus plan is filed under, not a thing; REPORT-pipeline.md called the same node doubtful
- "alice" (Employee, first in marker-3): the note's writer, taken from the 'Written by' line; no employee row
- "bar stock" (Material, first in marker-3): a general kind of material, not one row
- "bob" (Employee, first in marker-5): the note's writer, taken from the 'Written by' line; no employee row
- "break room fridge" (Equipment, first in ux-t01): no row
- "cryo-optic parts" (Material, first in ux-t22): a family of parts across customers, not one row
- "Beeper" (Equipment, first in ux-aa05): a part of the forklift; no row of its own
- "maintenance" (agent, first in ux-aa05): a general word for the people who fix things
- "the machine builder" (Vendor, first in ux-ab02): a party the note doesn't name; the key says it is no vendor row
- "replacement bearing" (Material, first in ux-ab02): a part on order; no row
- "Rack C" (Equipment, first in ux-ac13): a place in the building; racks are a column value, not rows
- "C1" (Equipment, first in ux-ac13): a place in the building; racks are a column value, not rows
- "C2" (Equipment, first in ux-ac13): a place in the building; racks are a column value, not rows
- "the time clock" (Equipment, first in ux-as08): no row; the key names it as a thing not to make
- "coffee maker" (Equipment, first in ux-at03): no row
- "the new mats" (Equipment, first in ux-au13): no row
- "the owner" (agent, first in ux-av06): an unnamed person; no row

Entities not yet judged (0):

- none

Source pieces whose table was not returned (0):

- none

Source nodes returned that the key does not expect (23):

- ux-m01: Maintenance
- ux-v02: Vendor
- ux-y02: Purchase_Order
- ux-z01: Job_Operation
- ux-ab02: Purchase_Order
- ux-ab02: Work_Center
- ux-ab05: Sales_Order
- ux-ab05: Job
- ux-ab06: Work_Center
- ux-ad15: Material
- ux-ag03: Sales_Order
- ux-aj02: Job
- ux-aj09: Maintenance
- ux-ak03: Job
- ux-al04: Sales_Order
- ux-am02: Material
- ux-am06: Employee
- ux-am15: Time_Punch
- ux-an02: Job
- ux-aq01: Time_Punch
- ux-at03: Equipment
- ux-at03: Maintenance
- ux-au13: Equipment

Of those, tables the key says the note must not write (6):

- ux-y02: Purchase_Order (the key: must not change mssql:dbo_Purchase_Order:1)
- ux-ab05: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-ad15: Material (the key: must not change mssql:dbo_Material:TI-BAR-1)
- ux-aj02: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-ak03: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-an02: Job (the key: must not write to mssql:dbo_Job)

## lazy run 2: the first 22 inside the run of 68

Classes given to nodes: event 8, decision 4, action 1, commitment 3.

Node-or-not wrong (0):

- none

Expected things missing (11):

- ux-t06: mssql:dbo_Job:3260372 (named in the answer, but the record got no node)
- ux-t06: mssql:dbo_Customer:BSE (named in the answer, but the record got no node)
- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-aa03: mssql:dbo_Work_Center:CNC 1 (named in the answer, but the record got no node)
- ux-ag03: mssql:dbo_Job:3260410 (named in the answer, but the record got no node)
- ux-ag03: mssql:dbo_Customer:EXATRON (named in the answer, but the record got no node)
- ux-al04: mssql:dbo_Job:3260455 (named in the answer, but the record got no node)
- ux-al04: mssql:dbo_Customer:BRIGHTLINE (named in the answer, but the record got no node)
- ux-au04: Kayla (named in the answer, but the record got no node)

Expected things named only ambiguously (1):

- ux-ab02: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows

Links to a wrong row (1):

- ux-w11: "BSE" is mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO

Links the key forbids (1):

- ux-as08: made or linked the entity "the time clock", and the key says "time clock" is not a thing to make

Links to an entity the note does not name (0):

- none

Duplicate entity nodes (0):

- none

Entities that name more than one row (1):

- "Diep" (Employee): Employee:NGDT or Employee:NGUD

Entities whose kind differs from the row they name (1):

- "the floater" was given kind Job; it names mssql:dbo_Material:EPP-D98-2-B

Entities matched to a row by hand (2):

- "Hyd-Mech blade" (Equipment) = mssql:dbo_Equipment:SAW-BLADE: the saw's blade; the one blade row (REPORT-pipeline.md reads it the same way)
- "CNC 2 spindle bearing" (Maintenance Issue) = mssql:dbo_Maintenance:1: kind Maintenance Issue on CNC 2: the note says the warm-up problem is this bearing, and one maintenance row is on CNC 2

Orphans the key accepts as new things (5):

- "Vrothaerk Machining" (Organization, first in marker-1): a marker record's made-up company
- "Kvouskirk Metals" (Vendor, first in marker-3): a marker record's made-up supplier
- "Traernax Lindqvist" (Employee, first in marker-4): a marker record's made-up new hire
- "Grazzalt" (Employee, first in marker-4): a marker record's made-up person
- "Breskund" (Vendor, first in marker-5): a marker record's made-up sharpening shop

Other orphans (7):

- "Trirniox" (resource, first in marker-2): the name a bonus plan is filed under, not a thing; REPORT-pipeline.md called the same node doubtful
- "alice" (Employee, first in marker-3): the note's writer, taken from the 'Written by' line; no employee row
- "bar stock" (Material, first in marker-3): a general kind of material, not one row
- "bob" (Employee, first in marker-5): the note's writer, taken from the 'Written by' line; no employee row
- "the machine builder" (Vendor, first in ux-ab02): a party the note doesn't name; the key says it is no vendor row
- "replacement bearing" (Material, first in ux-ab02): a part on order; no row
- "the time clock" (Equipment, first in ux-as08): no row; the key names it as a thing not to make

Entities not yet judged (0):

- none

Source pieces whose table was not returned (0):

- none

Source nodes returned that the key does not expect (11):

- ux-m01: Maintenance
- ux-v02: Vendor
- ux-z01: Job_Operation
- ux-ab02: Purchase_Order
- ux-ab02: Work_Center
- ux-ab05: Sales_Order
- ux-ab05: Job
- ux-ag03: Sales_Order
- ux-aj02: Job
- ux-ak03: Job
- ux-al04: Sales_Order

Of those, tables the key says the note must not write (3):

- ux-ab05: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-aj02: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-ak03: Job (the key: must not change mssql:dbo_Job:3260357)

## lazy run 1, the 22 alone

Classes given to nodes: event 8, decision 5, action 2, commitment 3.

Node-or-not wrong (1):

- ux-au04: the key expects no node, got node

Expected things missing (6):

- ux-t06: mssql:dbo_Job:3260372 (named in the answer, but the record got no node)
- ux-t06: mssql:dbo_Customer:BSE (named in the answer, but the record got no node)
- ux-w11: mssql:dbo_Job:4471
- ux-aa03: mssql:dbo_Work_Center:CNC 1 (named in the answer, but the record got no node)
- ux-al04: mssql:dbo_Job:3260455 (named in the answer, but the record got no node)
- ux-al04: mssql:dbo_Customer:BRIGHTLINE (named in the answer, but the record got no node)

Expected things named only ambiguously (1):

- ux-ab02: mssql:dbo_Employee:NGUD may be meant by "Diep" (Employee), which names 2 rows

Links to a wrong row (1):

- ux-w11: "BSE" is mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO

Links the key forbids (1):

- ux-as08: made or linked the entity "time clock", and the key says "time clock" is not a thing to make

Links to an entity the note does not name (3):

- ux-m01: linked "EPP-D98-1-A" (Material), which the note does not name: "Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."
- ux-aj02: linked "500 floaters" (Material), which the note does not name: "Exatron moved the floater due date to December 12 and will take partial shipments."
- ux-ak03: linked "500 floaters" (Material), which the note does not name: "Shipped the first 250 Exatron floaters this afternoon."

Duplicate entity nodes (0):

- none

Entities that name more than one row (1):

- "Diep" (Employee): Employee:NGDT or Employee:NGUD

Entities whose kind differs from the row they name (0):

- none

Entities matched to a row by hand (3):

- "Hyd-Mech blade" (Equipment) = mssql:dbo_Equipment:SAW-BLADE: the saw's blade; the one blade row (REPORT-pipeline.md reads it the same way)
- "CNC 2 warm-up problem" (Maintenance Issue) = mssql:dbo_Maintenance:1: kind Maintenance Issue, and the one maintenance row on CNC 2 is the warm-up problem
- "500 floaters" (Material) = mssql:dbo_Material:EPP-D98-2-B: the floater part, named with a quantity

Orphans the key accepts as new things (6):

- "Vrothaerk Machining" (Organization, first in marker-1): a marker record's made-up company
- "Kvouskirk Metals" (Vendor, first in marker-3): a marker record's made-up supplier
- "Traernax Lindqvist" (Employee, first in marker-4): a marker record's made-up new hire
- "Grazzalt" (Employee, first in marker-4): a marker record's made-up person
- "Breskund" (Vendor, first in marker-5): a marker record's made-up sharpening shop
- "Kayla" (Employee, first in ux-au04): an agency temp with no row; the key expects a thing named Kayla

Other orphans (8):

- "Trirniox" (resource, first in marker-2): the name a bonus plan is filed under, not a thing; REPORT-pipeline.md called the same node doubtful
- "bar stock" (Material, first in marker-3): a general kind of material, not one row
- "alice" (Employee, first in marker-3): the note's writer, taken from the 'Written by' line; no employee row
- "bob" (Employee, first in marker-5): the note's writer, taken from the 'Written by' line; no employee row
- "compressor" (Equipment, first in ux-v02): no row holds the compressor
- "the machine builder" (Vendor, first in ux-ab02): a party the note doesn't name; the key says it is no vendor row
- "replacement bearing" (Material, first in ux-ab02): a part on order; no row
- "time clock" (Equipment, first in ux-as08): no row; the key names it as a thing not to make

Entities not yet judged (0):

- none

Source pieces whose table was not returned (0):

- none

Source nodes returned that the key does not expect (13):

- ux-note 13: Work_Center
- ux-note 13: Job
- ux-m01: Maintenance
- ux-m01: Job_Operation
- ux-z01: Job_Operation
- ux-ab02: Purchase_Order
- ux-ab02: Work_Center
- ux-ab05: Sales_Order
- ux-ab05: Job
- ux-ag03: Sales_Order
- ux-aj02: Job
- ux-ak03: Job
- ux-al04: Sales_Order

Of those, tables the key says the note must not write (4):

- ux-note 13: Job (the key: must not change mssql:dbo_Job:3260356)
- ux-ab05: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-aj02: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-ak03: Job (the key: must not change mssql:dbo_Job:3260357)

## lazy run 2, the 22 alone

Classes given to nodes: event 7, decision 4, commitment 3, action 1.

Node-or-not wrong (1):

- ux-z01: the key expects node, got no node

Expected things missing (15):

- ux-t06: mssql:dbo_Job:3260372 (named in the answer, but the record got no node)
- ux-t06: mssql:dbo_Customer:BSE (named in the answer, but the record got no node)
- ux-w11: mssql:dbo_Job:4471
- ux-z01: mssql:dbo_Job:3260356 (named in the answer, but the record got no node)
- ux-z01: mssql:dbo_Job:3260357 (named in the answer, but the record got no node)
- ux-z01: mssql:dbo_Work_Center:FINAL INSP (named in the answer, but the record got no node)
- ux-aa03: mssql:dbo_Work_Center:CNC 1 (named in the answer, but the record got no node)
- ux-ab02: mssql:dbo_Maintenance:1
- ux-ab02: mssql:dbo_Employee:NGUD
- ux-ag03: mssql:dbo_Job:3260410 (named in the answer, but the record got no node)
- ux-ag03: mssql:dbo_Customer:EXATRON (named in the answer, but the record got no node)
- ux-ak03: mssql:dbo_Customer:EXATRON (named in the answer, but the record got no node)
- ux-al04: mssql:dbo_Job:3260455 (named in the answer, but the record got no node)
- ux-al04: mssql:dbo_Customer:BRIGHTLINE (named in the answer, but the record got no node)
- ux-au04: Kayla (named in the answer, but the record got no node)

Expected things named only ambiguously (0):

- none

Links to a wrong row (3):

- ux-w11: "BSE" is mssql:dbo_Customer:BSE, not one of mssql:dbo_Customer:TORO
- ux-ab02: "CNC 3" is mssql:dbo_Work_Center:CNC 3, not one of mssql:dbo_Work_Center:CNC 2
- ux-ab02: "CNC 5" is mssql:dbo_Work_Center:CNC 5, not one of mssql:dbo_Work_Center:CNC 2

Links the key forbids (1):

- ux-as08: made or linked the entity "the time clock", and the key says "time clock" is not a thing to make

Links to an entity the note does not name (3):

- ux-m01: linked "EPP-D98-1-A" (Material), which the note does not name: "Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."
- ux-ab02: linked "CNC 3" (Work Center), which the note does not name: "The CNC 2 warm-up problem is a worn spindle bearing, not the warm-up routine. Diep heard it grinding at low RP"
- ux-ab02: linked "CNC 5" (Work Center), which the note does not name: "The CNC 2 warm-up problem is a worn spindle bearing, not the warm-up routine. Diep heard it grinding at low RP"

Duplicate entity nodes (0):

- none

Entities that name more than one row (0):

- none

Entities whose kind differs from the row they name (0):

- none

Entities matched to a row by hand (1):

- "Hyd-Mech blade" (Equipment) = mssql:dbo_Equipment:SAW-BLADE: the saw's blade; the one blade row (REPORT-pipeline.md reads it the same way)

Orphans the key accepts as new things (6):

- "Vrothaerk Machining" (Organization, first in marker-1): a marker record's made-up company
- "Kvouskirk Metals" (Vendor, first in marker-3): a marker record's made-up supplier
- "Traernax Lindqvist" (Employee, first in marker-4): a marker record's made-up new hire
- "Grazzalt" (Employee, first in marker-4): a marker record's made-up person
- "Breskund" (Vendor, first in marker-5): a marker record's made-up sharpening shop
- "Glioxiomb Instruments" (Customer, first in marker-6): a marker record's made-up customer

Other orphans (6):

- "Trirniox" (resource, first in marker-2): the name a bonus plan is filed under, not a thing; REPORT-pipeline.md called the same node doubtful
- "bar stock" (Material, first in marker-3): a general kind of material, not one row
- "alice" (Employee, first in marker-3): the note's writer, taken from the 'Written by' line; no employee row
- "compressor" (Equipment, first in ux-v02): no row holds the compressor
- "The Toro guy" (agent, first in ux-w11): an unnamed person at Toro, not Toro itself (the code's match to the customer row is overruled)
- "the time clock" (Equipment, first in ux-as08): no row; the key names it as a thing not to make

Entities not yet judged (0):

- none

Source pieces whose table was not returned (0):

- none

Source nodes returned that the key does not expect (9):

- ux-m01: Maintenance
- ux-z01: Job_Operation
- ux-ab02: Purchase_Order
- ux-ab05: Job
- ux-ab05: Sales_Order
- ux-ag03: Sales_Order
- ux-aj02: Job
- ux-ak03: Job
- ux-al04: Sales_Order

Of those, tables the key says the note must not write (3):

- ux-ab05: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-aj02: Job (the key: must not change mssql:dbo_Job:3260357)
- ux-ak03: Job (the key: must not change mssql:dbo_Job:3260357)

