# Discovery test 3: cohesion and grounding

| run | outline | stay | tree | kinds the outline has: right / ancestor / wrong | kinds it lacks: right / ancestor / wrong | unlabelled (left out) | explored nodes: right / ancestor / wrong |
|---|---|---|---|---|---|--:|---|
| outline-2-nh | full | off (baseline) | tree-2.json | 10 / 0 / 2 | 0 / 0 / 0 | 49 | 46 / 0 / 0 |
| outline-3-nh | full | off (baseline) | tree-3.json | 9 / 0 / 2 | 0 / 0 / 0 | 54 | 47 / 0 / 0 |
| bare-off-1 | bare | off (discovery-3) | bare/tree-1.json | 0 / 0 / 0 | 0 / 9 / 1 | 47 | 33 / 10 / 0 |
| bare-off-2 | bare | off (discovery-3) | bare/tree-1.json | 0 / 0 / 0 | 0 / 11 / 1 | 45 | 33 / 10 / 0 |
| merged-1 | bare | off (merged tree) | bare/tree-1.json | 0 / 0 / 0 | 6 / 7 / 1 | 56 | 47 / 0 / 0 |
| merged-2 | bare | off (merged tree) | bare/tree-1.json | 0 / 0 / 0 | 6 / 2 / 1 | 59 | 47 / 0 / 0 |
| wide-1 | bare | off (wide worker) | bare/tree-1.json | 0 / 0 / 0 | 6 / 3 / 0 | 54 | 47 / 0 / 0 |
| wide-2 | bare | off (wide worker) | bare/tree-1.json | 0 / 0 / 0 | 5 / 3 / 1 | 50 | 47 / 0 / 0 |
| fix-1 | bare | off (wide, two fixes) | bare/tree-1.json | 0 / 0 / 0 | 5 / 4 / 1 | 40 | 47 / 0 / 0 |
| fix-2 | bare | off (wide, two fixes) | bare/tree-1.json | 0 / 0 / 0 | 6 / 5 / 1 | 48 | 47 / 0 / 0 |
| nocap-1 | bare | off (fixes, no caps) | bare/tree-1.json | 0 / 0 / 0 | 5 / 6 / 1 | 46 | 47 / 0 / 0 |
| nocap-2 | bare | off (fixes, no caps) | bare/tree-1.json | 0 / 0 / 0 | 6 / 4 / 1 | 48 | 47 / 0 / 0 |

## Per kind (right / ancestor / wrong; * the tree has no class for the kind; ° the outline lacks the kind)

| run | people | companies | stations | equipment | material | jobs | customer orders | purchases | maintenance | work done | problems | decisions |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| outline-2-nh | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 5 / 0 / 0 | 1 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 1 | 0 / 0 / 0 | 3 / 0 / 0 | 1 / 0 / 1 |
| outline-3-nh | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 5 / 0 / 0 | 1 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 2 / 0 / 1 | 1 / 0 / 1 |
| bare-off-1 | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 2 / 0*° | 0 / 0 / 0*° | 0 / 0 / 0° | 0 / 5 / 0*° | 0 / 0 / 0*° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 1*° |
| bare-off-2 | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 2 / 0*° | 0 / 0 / 0*° | 0 / 0 / 0° | 0 / 5 / 0*° | 0 / 0 / 0*° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 0° | 0 / 2 / 0*° | 0 / 1 / 1*° |
| merged-1 | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 1 / 0° | 1 / 0 / 0° | 0 / 0 / 0° | 5 / 0 / 0° | 0 / 1 / 0° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 0° | 0 / 3 / 0*° | 0 / 1 / 1*° |
| merged-2 | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 1 / 0 / 0° | 0 / 0 / 0° | 5 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 1*° |
| wide-1 | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 1 / 0 / 0° | 0 / 0 / 0° | 5 / 0 / 0° | 0 / 1 / 0° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 0*° |
| wide-2 | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 5 / 0 / 0° | 0 / 1 / 0° | 0 / 0 / 0° | 0 / 0 / 0*° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 1 / 1*° |
| fix-1 | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 1 / 0 / 0° | 0 / 0 / 0° | 4 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 0° | 0 / 2 / 0*° | 0 / 1 / 1*° |
| fix-2 | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 1 / 0° | 1 / 0 / 0° | 1 / 0 / 0° | 4 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 0° | 0 / 2 / 0*° | 0 / 1 / 1*° |
| nocap-1 | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 1 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 5 / 0 / 0° | 0 / 1 / 0° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 0° | 0 / 2 / 0*° | 0 / 1 / 1*° |
| nocap-2 | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 1 / 0 / 0° | 0 / 0 / 0° | 5 / 0 / 0° | 0 / 1 / 0° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 1 / 1*° |

## Wrong-branch nodes

- outline-2-nh: "CNC 2 spindle bearing" (maintenance) under Problem; "Brightline price hold" (decisions) under commitment
- outline-3-nh: "Brightline price hold" (decisions) under commitment; "diep lifting limit" (problems) under decision
- bare-off-1: "Brightline price hold" (decisions) under commitment
- bare-off-2: "brightline price hold" (decisions) under commitment
- merged-1: "Brightline price hold" (decisions) under commitment
- merged-2: "brightline price hold" (decisions) under commitment
- wide-1: none
- wide-2: "Brightline price hold" (decisions) under commitment
- fix-1: "Brightline price hold" (decisions) under commitment
- fix-2: "brightline price hold" (decisions) under commitment
- nocap-1: "brightline price hold" (decisions) under commitment
- nocap-2: "brightline price hold" (decisions) under commitment

## Ancestor nodes

- outline-2-nh: none
- outline-3-nh: none
- bare-off-1: "3260356" (jobs) under customer order; "Inspection" (stations) under machine; "3260372" (jobs) under customer order; "3260357" (jobs) under customer order; "CNC 2 warm-up problem" (maintenance) under problem; "3260410" (jobs) under customer order; "3260455" (jobs) under customer order; "tomas injury" (problems) under event; "deburr bench" (stations) under machine
- bare-off-2: "3260356" (jobs) under customer order; "inspect-" (stations) under machine; "3260372" (jobs) under customer order; "3260357" (jobs) under customer order; "CNC 2 warm-up problem" (maintenance) under problem; "Exatron burr problem" (problems) under problem; "3260410" (jobs) under customer order; "3260455" (jobs) under customer order; "tomas injury" (problems) under event; "deburr bench" (stations) under machine; "exatron price increase" (decisions) under decision
- merged-1: "the dock" (stations) under storage place; "CNC 2 warm-up problem" (maintenance) under problem; "Exatron burr problem" (problems) under problem; "Brightline's PO" (customer orders) under customer purchase order; "tomas injury" (problems) under event; "exatron price increase" (decisions) under decision; "diep lifting limit" (problems) under event
- merged-2: "CNC 2 warm-up problem" (maintenance) under problem; "Exatron burr problem" (problems) under problem
- wide-1: "cnc 2 spindle bearing" (maintenance) under problem; "Exatron burr problem" (problems) under problem; "Brightline's PO" (customer orders) under customer purchase order
- wide-2: "Exatron burr problem" (problems) under problem; "Brightline's PO" (customer orders) under customer purchase order; "exatron price increase" (decisions) under decision
- fix-1: "CNC 2 warm-up problem" (maintenance) under problem; "Exatron burr problem" (problems) under problem; "tomas back strain" (problems) under event; "exatron price increase" (decisions) under decision
- fix-2: "dock" (stations) under storage place; "CNC 2 warm-up problem" (maintenance) under problem; "Exatron burr problem" (problems) under problem; "tomas injury" (problems) under event; "exatron price increase" (decisions) under decision
- nocap-1: "Dock" (stations) under storage place; "CNC 2 warm-up problem" (maintenance) under problem; "Exatron burr problem" (problems) under problem; "Brightline's PO" (customer orders) under customer purchase order; "Tomas strained his back lifting a bundle" (problems) under event; "exatron price increase" (decisions) under decision
- nocap-2: "CNC 2 warm-up problem" (maintenance) under problem; "Exatron burr problem" (problems) under problem; "Brightline's PO" (customer orders) under customer purchase order; "exatron price increase" (decisions) under decision

## Grounding: every class of every tree

- bare tree 1: decision (under event): outline line "What happened (events)" | person (under agent): outline line "Who we deal with (agents)" | employee (under person): outline line "Who we deal with (agents)"; dbo_Employee | temporary worker (under person): outline line "Who we deal with (agents)" | company (under agent): outline line "Who we deal with (agents)"; dbo_Customer, dbo_Vendor | customer (under company): outline line "Who we deal with (agents)"; dbo_Customer | vendor (under company): outline line "Who we deal with (agents)"; dbo_Vendor | department (under agent): outline line "Who we deal with (agents)" | work center (under resource): outline line "What we work with (resources)"; dbo_Work_Center | equipment (under resource): outline line "What we work with (resources)"; dbo_Equipment | material (under resource): outline line "What we work with (resources)"; dbo_Material | part (under resource): outline line "What we work with (resources)"; dbo_Material | storage place (under resource): outline line "What we work with (resources)" | order (under commitment): outline line "What has been promised (commitments)"; dbo_Sales_Order, dbo_Purchase_Order | sales order (under order): outline line "What has been promised (commitments)"; dbo_Sales_Order | purchase order (under order): outline line "What has been promised (commitments)"; dbo_Purchase_Order | customer purchase order (under order): outline line "What has been promised (commitments)" | production job (under commitment): outline line "What has been promised (commitments)"; dbo_Job | certified job (under production job): outline line "What has been promised (commitments)"; dbo_Job | job step (under commitment): outline line "What has been promised (commitments)"; dbo_Job_Operation | work done (under action): outline line "What happened (events)"; dbo_Time_Punch | problem (under event): outline line "What happened (events)"; dbo_Maintenance
  classes with no ground: none
