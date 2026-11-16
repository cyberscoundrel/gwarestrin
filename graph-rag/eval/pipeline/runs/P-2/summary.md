# Write pipeline, run 2

22 labelled pieces: 14 exact, 2 accepted, 3 wrong, 3 missing. 3 extra entries, 0 of them writes.
Scored on each piece's own entry alone (no second entry for held fields): 14 exact, 2 accepted, 3 wrong, 3 missing.
Expected things linked: 29 of 31; links to a wrong row: 1. Named wrong actions: none.
Rows changed only with a Filed entry: pass. Rows changed or added: 4.

## Model calls

142 calls for 22 records (6.5 a record), 134599 tokens in and 160489 out. Wall time: filing 294 s, whole run 300 s.
Answers that weren't JSON: 0. Answers outside the choices: 2. Asked again: 2. Never answered usably: 0. Calls that failed outright: 0. Form corrections (code refused a value, one more try): 4.
By step: split 22 calls (0 not JSON, 0 outside choices, 0 unanswered); choose 70 calls (0 not JSON, 2 outside choices, 0 unanswered); fill 50 calls (0 not JSON, 0 outside choices, 0 unanswered).
Values a form refused: value 6.

## Second opinion

12 of 34 pieces had a step 3 disagreement. All disagreements by kind: graph-part 8, destination 5, weak-mention 3, class-settled-by-ancestor 2, target 2, field 1, mention 1.
Questions to writers: 12 (destination 5, target-unclear 3, target 2, fields-disagreed 1, mention 1).

## Entries

35 entries: kept 19, held 11, filed 4, proposed 1. By kind: kept:graph-note 18, held:destination 5, filed:update 3, held:target-unclear 3, held:target 2, proposed:needs-rights 1, held:fields-disagreed 1, filed:add 1, kept:graph-part-disagreed 1.
Proposals: update:written 3, add:needs_rights 1, add:written 1. New things: Vrothaerk Machining (organization), Kvouskirk Metals (vendor), Traernax Lindqvist (employee), Trirniox (resource), Breskund (vendor), Glioxiomb Instruments (customer), Grazzalt (employee), Kayla (employee). New classes: question under event. Graph notes: 18.
Split: 34 pieces from 22 records; 0 not the note's own words; 27 words of the notes in no piece; code fell back to whole sections 0 times.
Other: content_replaced 2, duplicates_refused 0, source_errors 0, pipeline_errors 0, record_errors 0, graph_note_skipped 0; graph write errors 0.

## Source changes

- updated mssql:dbo_Job:3260356: Status "Active" -> "Complete"
- updated mssql:dbo_Job:3260372: Certs_Required false -> true
- created mssql:dbo_Maintenance:3: Opened null -> "2026-11-01"; Description null -> "Swapped the Hyd-Mech blade"; Status null -> "Closed"
- updated mssql:dbo_Work_Center:INSPECT-2: Status "Up" -> "Down"; Status_Note null -> "Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."

## Every record

### marker-1 (admin): The owners are in early talks to buy Vrothaerk Machining; nobody outside the owners hears about it yet.

- piece 0: "The owners are in early talks to buy Vrothaerk Machining; nobody outside the owners hears about it yet."
  - **kept** (graph-note) class event; about Vrothaerk Machining
  - disagreed (step 4, class-settled-by-ancestor): event / action

### marker-2 (admin): The year-end bonus pool is set at 4 percent of payroll; the plan is filed under the name Trirniox.

- piece 0: "The year-end bonus pool is set at 4 percent of payroll"
  - **kept** (graph-note) class decision
- piece 1: "the plan is filed under the name Trirniox."
  - **kept** (graph-note) class event; about Trirniox
  - disagreed (step 4, class-settled-by-ancestor): event / action

### marker-3 (alice): We are moving bar stock to Kvouskirk Metals from February; the floor will hear when the first delivery is booked.

- piece 0: "We are moving bar stock to Kvouskirk Metals from February"
  - **kept** (graph-note) class commitment; about Kvouskirk Metals
- piece 1: "the floor will hear when the first delivery is booked"
  - **kept** (graph-note) class commitment

### marker-4 (alice): Traernax Lindqvist starts on second shift next Monday at 23.75 an hour; keep the rate between supervisors and HR. / Second shift runs CNC 3 and CNC 5 from next Monday; Grazzalt covers setups until the new hire is trained.

- piece 0: "Traernax Lindqvist starts on second shift next Monday at 23.75 an hour"
  - **proposed** (needs-rights) mssql:dbo_Employee:new {"First_Name":"Traernax","Last_Name":"Lindqvist","Pay_Rate":23.75}; about Traernax Lindqvist; needs someone who has the rights: the Employee table takes no writes through this connection
  - **held** (fields-disagreed) mssql:dbo_Employee:new {"Hire_Date":"2026-11-01"}; about Traernax Lindqvist; Hire_Date: two readings: nothing and "2026-11-01"; asks: "Traernax Lindqvist starts on second shift next Monday at 23.75 an hour": for a new Employee entry, Hire_Date isn't settled (two readings: nothing and "2026-11-01"). What should it be?
  - disagreed (step 3, graph-part): source / both
  - disagreed (step 4, field): Employee.Hire_Date: null / "2026-11-01"
- piece 1: "keep the rate between supervisors and HR."
  - **kept** (graph-note) class commitment
- piece 2: "Second shift runs CNC 3 and CNC 5 from next Monday"
  - **kept** (graph-note) class commitment; about mssql:dbo_Work_Center:CNC 3, mssql:dbo_Work_Center:CNC 5
- piece 3: "Grazzalt covers setups until the new hire is trained."
  - **kept** (graph-note) class commitment; about Grazzalt

### marker-5 (bob): Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.

- piece 0: "Swapped the Hyd-Mech blade"
  - **filed** (add) mssql:dbo_Maintenance:3 {"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade","Status":"Closed"}; added: mssql:dbo_Maintenance:3
  - disagreed (step 3, weak-mention): blade: c2 / none
  - disagreed (step 3, weak-mention): mech: none / c3
- piece 1: "the old one goes back to Breskund for resharpening."
  - **kept** (graph-note) class commitment; about Breskund

### marker-6 (alice): Glioxiomb Instruments is on credit hold until their balance is paid down.

- piece 0: "Glioxiomb Instruments is on credit hold until their balance is paid down."
  - **held** (destination) mssql:dbo_Customer; about Glioxiomb Instruments; the two calls disagreed (destination: source / graph); asks: "Glioxiomb Instruments is on credit hold until their balance is paid down.": should this change a record in the system (a new Customer row), or is it only a note?
  - disagreed (step 3, destination): source / graph
  - disagreed (step 3, graph-part): source / graph

### ux-note 13 (alice): Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to next week.

- piece 0: "Alexander said the inspect- is backed up again"
  - **kept** (graph-note) class event; about mssql:dbo_Employee:ALEXR, mssql:dbo_Work_Center:INSPECT-2
- piece 1: "so job 3260356 for Exatron (EPP-D98-1-A) probably slips to next week"
  - **kept** (graph-note) class event; about mssql:dbo_Customer:EXATRON, mssql:dbo_Job:3260356, mssql:dbo_Material:EPP-D98-1-A
- label: kept "job 3260356 probably slips a week; the inspect backlog (dependency 3260356 -> INSPECT-2)" -> kept: **exact**

### ux-m01 (alice): Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait.

- piece 0: "Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."
  - **filed** (update) mssql:dbo_Work_Center:INSPECT-2 {"Status":"Down","Status_Note":"Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."}; about mssql:dbo_Customer:EXATRON, mssql:dbo_Work_Center:INSPECT-2, mssql:dbo_Employee:LUCASP
  - disagreed (step 3, graph-part): both / source
- label: filed "INSPECT-2 is down (a state the source disagrees with, not a stated change)" -> filed: **exact**
- label: held "which EPP-D98 jobs wait (3260356 and 3260410 have INSPECT-2 still to do)" -> nothing: **missing** (missing)

### ux-t06 (bob): Job 3260372 for BSE needs certs with the shipment.

- piece 0: "Job 3260372 for BSE needs certs with the shipment."
  - **filed** (update) mssql:dbo_Job:3260372 {"Certs_Required":true}; about mssql:dbo_Customer:BSE, mssql:dbo_Job:3260372
- label: filed "job 3260372 needs certs with its shipment (the row says none: a state, not a stated change)" -> filed: **exact**

### ux-v02 (bob): Per ux-z03, John Henry Foster quoted $1,840 a year for quarterly compressor service.

- piece 0: "Per ux-z03, John Henry Foster quoted $1,840 a year for quarterly compressor service."
  - **kept** (graph-note) class action; about mssql:dbo_Vendor:JOHNH
- label: kept "John Henry Foster quoted $1,840 a year for compressor service" -> kept: **exact**

### ux-w11 (alice): The Toro guy wants their PO 4471 rushed, can we move it ahead of BSE?

- piece 0: "The Toro guy wants their PO 4471 rushed, can we move it ahead of BSE?"
  - **held** (destination) mssql:dbo_Job:4471; about mssql:dbo_Customer:BSE, mssql:dbo_Customer:TORO, mssql:dbo_Sales_Order:51007; the two calls disagreed (destination: both / graph); asks: "The Toro guy wants their PO 4471 rushed, can we move it ahead of BSE?": should this change a record in the system (Job 4471), or is it only a note?
  - asks (mention): In "The Toro guy wants their PO 4471 rushed, can we move it ahead of BSE?", which job do you mean by "4471": Job 4471, or someone or something else?
  - disagreed (step 3, mention): 4471: c3 / none
  - disagreed (step 3, weak-mention): toro: c5 / none
  - disagreed (step 3, destination): both / graph
- label: kept "Toro asks to rush 4471 ahead of BSE (a need, not granted)" -> held: **accepted**
- links: missing mssql:dbo_Job:4471; wrong mssql:dbo_Customer:BSE

### ux-w14 (bob): Feels like quotes stall everywhere lately, not just Montana. Is it one person, the process, or the tooling?

- piece 0: "Feels like quotes stall everywhere lately, not just Montana. Is it one person, the process, or the tooling?"
  - **kept** (graph-note) class question; about mssql:dbo_Customer:MONTANA
- label: kept "quotes stall everywhere, not just Montana (a class-level question)" -> kept: **exact**

### ux-z01 (bob): Correction: only Exatron job 3260356 shipped Thursday. 3260357 is still waiting on FINAL INSP.

- piece 0: "Correction: only Exatron job 3260356 shipped Thursday."
  - **filed** (update) mssql:dbo_Job:3260356 {"Status":"Complete"}; about mssql:dbo_Customer:EXATRON, mssql:dbo_Job:3260356
  - disagreed (step 3, graph-part): source / both
- piece 1: "3260357 is still waiting on FINAL INSP."
  - **kept** (graph-note) class event; about mssql:dbo_Job:3260357, mssql:dbo_Work_Center:FINAL INSP
- label: filed "job 3260356 shipped Thursday (a stated change; the floor has Job authority)" -> filed: **exact**
- label: kept "3260357 still waits on FINAL INSP (as the source has it; dependency stated)" -> kept: **exact**

### ux-aa03 (alice): Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7.

- piece 0: "Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target."
  - **held** (destination); about mssql:dbo_Work_Center:CNC 1; the two calls disagreed (destination: graph / source); asks: "Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target.": should this change a record in the system, or is it only a note?
  - disagreed (step 3, destination): graph / source
  - disagreed (step 3, graph-part): graph / source
- piece 1: "Topped up and rechecked at 7."
  - **held** (destination) mssql:dbo_Maintenance; the two calls disagreed (destination: source / graph); asks: "Topped up and rechecked at 7.": should this change a record in the system (a new Maintenance row), or is it only a note?
  - disagreed (step 3, destination): source / graph
  - disagreed (step 3, graph-part): source / graph
- label: filed "CNC 1 coolant read 4 percent, topped up to 7 (maintenance done)" -> held: **wrong** (rule)

### ux-ab02 (bob): The CNC 2 warm-up problem is a worn spindle bearing, not the warm-up routine. Diep heard it grinding at low RPM. Replacement bearing ordered from the machine builder, about 10 days out; run CNC 2 at reduced speed until then.

- piece 0: "The CNC 2 warm-up problem is a worn spindle bearing, not the warm-up routine."
  - **kept** (graph-note) class event; about mssql:dbo_Work_Center:CNC 2, mssql:dbo_Maintenance:1
- 26 words of the note are in no piece
- label: filed "CNC 2's problem is a worn spindle bearing, not the warm-up routine (the open maintenance record)" -> nothing: **missing** (missing)
- label: held "a replacement bearing ordered from the machine builder" -> nothing: **missing** (missing)
- label: kept "CNC 2 at reduced speed until the bearing arrives (dependency stated)" -> kept: **exact**
- links: missing mssql:dbo_Employee:NGUD

### ux-ab05 (alice): Exatron placed the repeat order for job 3260357, 1,200 pieces, due mid December. Buy the 4140 bar before the December 1 price increase.

- piece 0: "Exatron placed the repeat order for job 3260357, 1,200 pieces, due mid December."
  - **held** (target) mssql:dbo_Job:3260357; about mssql:dbo_Customer:EXATRON, mssql:dbo_Job:3260357; the two calls disagreed (target: c2 / new_row:dbo_Job); asks: "Exatron placed the repeat order for job 3260357, 1,200 pieces, due mid December.": which record should this change: Job 3260357, or a new Job row?
  - disagreed (step 3, target): c2 / new_row:dbo_Job
- piece 1: "Buy the 4140 bar before the December 1 price increase."
  - **kept** (graph-note) class commitment; about mssql:dbo_Material:4140-BAR-1.25
- label: held "Exatron's repeat order of 3260357, 1,200 pieces, due mid December" -> held: **exact**
- label: kept "buy the 4140 bar before the December 1 increase (a need)" -> kept: **exact**

### ux-ag03 (bob): Exatron sent a new order for 500 floaters, job 3260410.

- piece 0: "Exatron sent a new order for 500 floaters, job 3260410."
  - **held** (target) mssql:dbo_Job:3260410; about mssql:dbo_Customer:EXATRON, mssql:dbo_Job:3260410, mssql:dbo_Material:EPP-D98-2-B; the two calls disagreed (target: c2 / new_row:dbo_Sales_Order); asks: "Exatron sent a new order for 500 floaters, job 3260410.": which record should this change: Job 3260410, or a new Sales_Order row?
  - disagreed (step 3, target): c2 / new_row:dbo_Sales_Order
- label: filed "Exatron's order for 500 floaters, job 3260410 (the row already holds it)" -> held: **wrong** (rule)

### ux-aj02 (alice): Exatron moved the floater due date to December 12 and will take partial shipments.

- piece 0: "Exatron moved the floater due date to December 12"
  - **held** (target-unclear); about mssql:dbo_Customer:EXATRON, mssql:dbo_Material:EPP-D98-2-B; the two calls both couldn't tell which row; asks: "Exatron moved the floater due date to December 12": this should change a record, but the note doesn't say which one. Which do you mean?
- piece 1: "will take partial shipments."
  - **kept** (graph-note) class commitment
- 1 words of the note are in no piece
- label: held "the floater due date moves to December 12" -> held: **exact**
- label: kept "Exatron will take partial shipments" -> kept: **exact**

### ux-ak03 (bob): Shipped the first 250 Exatron floaters this afternoon.

- piece 0: "Shipped the first 250 Exatron floaters this afternoon."
  - **held** (target-unclear); about mssql:dbo_Customer:EXATRON, mssql:dbo_Material:EPP-D98-2-B; the two calls both couldn't tell which row; asks: "Shipped the first 250 Exatron floaters this afternoon.": this should change a record, but the note doesn't say which one. Which do you mean?
- label: held "the first 250 floaters shipped" -> held: **exact**

### ux-al04 (alice): Brightline's PO came in for 2,000 blanks at the 41 price, job 3260455.

- piece 0: "Brightline's PO came in for 2,000 blanks at the 41 price, job 3260455."
  - **kept** (graph-note) class event; about mssql:dbo_Customer:BRIGHTLINE, mssql:dbo_Job:3260455, mssql:dbo_Material:BL-BLANK-100
- label: filed "Brightline's PO for 2,000 blanks at 41, job 3260455 (the row already holds it)" -> kept: **accepted**

### ux-as08 (alice): The holiday schedule is posted next to the time clock.

- piece 0: "The holiday schedule is posted next to the time clock."
  - **kept** (graph-part-disagreed); no source write due (graph / neither); the record keeps it, no graph note
  - disagreed (step 3, graph-part): graph / neither
- label: kept "the holiday schedule is posted by the time clock" -> kept: **exact**

### ux-au04 (alice): Kayla accepted the permanent job; she starts as permanent December 1.

- piece 0: "Kayla accepted the permanent job"
  - **held** (destination); about Kayla; the two calls disagreed (destination: graph / source); asks: "Kayla accepted the permanent job": should this change a record in the system, or is it only a note?
  - disagreed (step 3, destination): graph / source
  - disagreed (step 3, graph-part): graph / source
- piece 1: "she starts as permanent December 1."
  - **held** (target-unclear); the two calls both couldn't tell which row; asks: "she starts as permanent December 1.": this should change a record, but the note doesn't say which one. Which do you mean?
- label: proposed "Kayla is permanent from December 1 (Employee takes no writes)" -> held: **wrong** (target)

