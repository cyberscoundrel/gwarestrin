# Discovery test 3: cohesion and grounding

| run | outline | stay | tree | kinds the outline has: right / ancestor / wrong | kinds it lacks: right / ancestor / wrong | unlabelled (left out) | explored nodes: right / ancestor / wrong |
|---|---|---|---|---|---|--:|---|
| outline-2-nh | full | off (baseline) | tree-2.json | 10 / 0 / 2 | 0 / 0 / 0 | 49 | 46 / 0 / 0 |
| outline-3-nh | full | off (baseline) | tree-3.json | 9 / 0 / 2 | 0 / 0 / 0 | 54 | 47 / 0 / 0 |
| bare-off-1 | bare | off (discovery-3) | bare/tree-1.json | 0 / 0 / 0 | 0 / 9 / 1 | 47 | 33 / 10 / 0 |
| bare-off-2 | bare | off (discovery-3) | bare/tree-1.json | 0 / 0 / 0 | 0 / 11 / 1 | 45 | 33 / 10 / 0 |
| merged-1 | bare | off (merged tree) | bare/tree-1.json | 0 / 0 / 0 | 6 / 7 / 1 | 56 | 47 / 0 / 0 |
| merged-2 | bare | off (merged tree) | bare/tree-1.json | 0 / 0 / 0 | 6 / 2 / 1 | 59 | 47 / 0 / 0 |
| one-run-1 | bare | off (one-agent tree) | bare/tree-1.json | 0 / 0 / 0 | 7 / 2 / 1 | 47 | 47 / 0 / 0 |
| one-run-2 | bare | off (one-agent tree) | bare/tree-1.json | 0 / 0 / 0 | 6 / 1 / 1 | 47 | 47 / 0 / 0 |

## Per kind (right / ancestor / wrong; * the tree has no class for the kind; ° the outline lacks the kind)

| run | people | companies | stations | equipment | material | jobs | customer orders | purchases | maintenance | work done | problems | decisions |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| outline-2-nh | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 5 / 0 / 0 | 1 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 1 | 0 / 0 / 0 | 3 / 0 / 0 | 1 / 0 / 1 |
| outline-3-nh | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 5 / 0 / 0 | 1 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 2 / 0 / 1 | 1 / 0 / 1 |
| bare-off-1 | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 2 / 0*° | 0 / 0 / 0*° | 0 / 0 / 0° | 0 / 5 / 0*° | 0 / 0 / 0*° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 1*° |
| bare-off-2 | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 2 / 0*° | 0 / 0 / 0*° | 0 / 0 / 0° | 0 / 5 / 0*° | 0 / 0 / 0*° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 0° | 0 / 2 / 0*° | 0 / 1 / 1*° |
| merged-1 | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 1 / 0° | 1 / 0 / 0° | 0 / 0 / 0° | 5 / 0 / 0° | 0 / 1 / 0° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 0° | 0 / 3 / 0*° | 0 / 1 / 1*° |
| merged-2 | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 1 / 0 / 0° | 0 / 0 / 0° | 5 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 1*° |
| one-run-1 | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 1 / 0 / 0° | 0 / 0 / 0° | 5 / 0 / 0° | 1 / 0 / 0° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 1*° |
| one-run-2 | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0° | 5 / 0 / 0° | 1 / 0 / 0° | 0 / 0 / 0° | 0 / 0 / 0*° | 0 / 0 / 0° | 0 / 1 / 0*° | 0 / 0 / 1*° |

## Wrong-branch nodes

- outline-2-nh: "CNC 2 spindle bearing" (maintenance) under Problem; "Brightline price hold" (decisions) under commitment
- outline-3-nh: "Brightline price hold" (decisions) under commitment; "diep lifting limit" (problems) under decision
- bare-off-1: "Brightline price hold" (decisions) under commitment
- bare-off-2: "brightline price hold" (decisions) under commitment
- merged-1: "Brightline price hold" (decisions) under commitment
- merged-2: "brightline price hold" (decisions) under commitment
- one-run-1: "brightline price hold" (decisions) under commitment
- one-run-2: "brightline price hold" (decisions) under commitment

## Ancestor nodes

- outline-2-nh: none
- outline-3-nh: none
- bare-off-1: "3260356" (jobs) under customer order; "Inspection" (stations) under machine; "3260372" (jobs) under customer order; "3260357" (jobs) under customer order; "CNC 2 warm-up problem" (maintenance) under problem; "3260410" (jobs) under customer order; "3260455" (jobs) under customer order; "tomas injury" (problems) under event; "deburr bench" (stations) under machine
- bare-off-2: "3260356" (jobs) under customer order; "inspect-" (stations) under machine; "3260372" (jobs) under customer order; "3260357" (jobs) under customer order; "CNC 2 warm-up problem" (maintenance) under problem; "Exatron burr problem" (problems) under problem; "3260410" (jobs) under customer order; "3260455" (jobs) under customer order; "tomas injury" (problems) under event; "deburr bench" (stations) under machine; "exatron price increase" (decisions) under decision
- merged-1: "the dock" (stations) under storage place; "CNC 2 warm-up problem" (maintenance) under problem; "Exatron burr problem" (problems) under problem; "Brightline's PO" (customer orders) under customer purchase order; "tomas injury" (problems) under event; "exatron price increase" (decisions) under decision; "diep lifting limit" (problems) under event
- merged-2: "CNC 2 warm-up problem" (maintenance) under problem; "Exatron burr problem" (problems) under problem
- one-run-1: "CNC 2 warm-up problem" (maintenance) under Problem; "Exatron burr problem" (problems) under Problem
- one-run-2: "Exatron burr problem" (problems) under Problem

## Grounding: every class of every tree

- bare tree 1: Person (under agent): NO GROUND; dbo_Employee | Company (under agent): NO GROUND | Customer (under Company): NO GROUND; dbo_Customer | Vendor (under Company): NO GROUND; dbo_Vendor | Work center (under resource): NO GROUND; dbo_Work_Center | Equipment (under resource): NO GROUND; dbo_Equipment | Material (under resource): NO GROUND | Raw stock (under Material): NO GROUND; dbo_Material | Finished part (under Material): NO GROUND; dbo_Material | Job (under commitment): NO GROUND; dbo_Job | Sales order (under commitment): NO GROUND; dbo_Sales_Order | Purchase order (under commitment): NO GROUND; dbo_Purchase_Order | Job operation (under action): NO GROUND; dbo_Job_Operation | Time punch (under action): NO GROUND; dbo_Time_Punch | Problem (under event): NO GROUND; dbo_Maintenance
  classes with no ground: Person (tables dbo_Employee), Company, Customer (tables dbo_Customer), Vendor (tables dbo_Vendor), Work center (tables dbo_Work_Center), Equipment (tables dbo_Equipment), Material, Raw stock (tables dbo_Material), Finished part (tables dbo_Material), Job (tables dbo_Job), Sales order (tables dbo_Sales_Order), Purchase order (tables dbo_Purchase_Order), Job operation (tables dbo_Job_Operation), Time punch (tables dbo_Time_Punch), Problem (tables dbo_Maintenance)
