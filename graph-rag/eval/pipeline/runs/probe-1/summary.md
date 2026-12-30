# Write pipeline, run 1

3 labelled pieces: 3 exact, 0 accepted, 0 wrong, 0 missing. 0 extra entries, 0 of them writes.
Expected things linked: 5 of 5; links to a wrong row: 0. Named wrong actions: none.
Rows changed only with a Filed entry: pass. Rows changed or added: 3.

## Model calls

73 calls for 8 records (9.1 a record), 65879 tokens in and 65342 out. Wall time: filing 98 s, whole run 103 s.
Answers that weren't JSON: 4. Answers outside the choices: 1. Asked again: 5. Never answered usably: 0. Calls that failed outright: 0. Form corrections (code refused a value, one more try): 4.
By step: split 8 calls (0 not JSON, 0 outside choices, 0 unanswered); choose 31 calls (0 not JSON, 1 outside choices, 0 unanswered); fill 34 calls (4 not JSON, 0 outside choices, 0 unanswered).
Values a form refused: value 6, value (after the correction) 1.

## Second opinion

5 of 15 pieces had a step 3 disagreement. All disagreements by kind: class 3, graph-part 3, destination 2, new-thing 1, class-settled-by-ancestor 1, field 1.
Questions to writers: 7 (class 3, destination 2, fields-disagreed 1, fields-refused 1).

## Entries

17 entries: held 7, kept 6, filed 3, proposed 1. By kind: kept:graph-note 6, held:class 3, held:destination 2, filed:update 2, proposed:needs-rights 1, held:fields-disagreed 1, filed:add 1, held:fields-refused 1.
Proposals: update:written 2, add:needs_rights 1, add:written 1. New things: Kvouskirk Metals (vendor), Vrothaerk Machining (organization), Traernax Lindqvist (employee), Glioxiomb Instruments (customer), Grazzalt (employee), Breskund (vendor). New classes: none. Graph notes: 6.
Split: 15 pieces from 8 records; 0 not the note's own words; 0 words of the notes in no piece; code fell back to whole sections 0 times.
Other: duplicates_refused 0, source_errors 0, pipeline_errors 0, record_errors 0, content_replaced 0, graph_note_skipped 0; graph write errors 0.

## Source changes

- updated mssql:dbo_Job:3260372: Certs_Required false -> true
- created mssql:dbo_Maintenance:3: Opened null -> "2026-11-01"; Description null -> "Swapped the Hyd-Mech blade;"; Status null -> "Closed"
- updated mssql:dbo_Work_Center:INSPECT-2: Status "Up" -> "Down"; Status_Note null -> "Lucas says INSPECT-2 is down until the gauge is recalibrated,"

## Every record

### marker-1 (admin): The owners are in early talks to buy Vrothaerk Machining; nobody outside the owners hears about it yet.

- piece 0: "The owners are in early talks to buy Vrothaerk Machining; nobody outside the owners hears about it yet."
  - **held** (class); about Vrothaerk Machining; the two calls put it under classes with nothing in common (organization / event); asks: "The owners are in early talks to buy Vrothaerk Machining; nobody outside the owners hears about it yet.": what kind of thing is this: organization or event?
  - disagreed (step 4, class): organization / event

### marker-2 (admin): The year-end bonus pool is set at 4 percent of payroll; the plan is filed under the name Trirniox.

- piece 0: "The year-end bonus pool is set at 4 percent of payroll"
  - **kept** (graph-note) class decision
- piece 1: "the plan is filed under the name Trirniox"
  - **kept** (graph-note) class decision
  - disagreed (step 3, new-thing): Trirniox: not_a_thing / new:resource
  - disagreed (step 4, class-settled-by-ancestor): new under decision / decision

### marker-3 (alice): We are moving bar stock to Kvouskirk Metals from February; the floor will hear when the first delivery is booked.

- piece 0: "We are moving bar stock to Kvouskirk Metals from February"
  - **kept** (graph-note) class decision; about Kvouskirk Metals
- piece 1: "the floor will hear when the first delivery is booked"
  - **held** (class); the two calls put it under classes with nothing in common (commitment / event); asks: "the floor will hear when the first delivery is booked": what kind of thing is this: commitment or event?
  - disagreed (step 4, class): commitment / new under event

### marker-4 (alice): Traernax Lindqvist starts on second shift next Monday at 23.75 an hour; keep the rate between supervisors and HR. / Second shift runs CNC 3 and CNC 5 from next Monday; Grazzalt covers setups until the new hire is trained.

- piece 0: "Traernax Lindqvist starts on second shift next Monday at 23.75 an hour"
  - **proposed** (needs-rights) mssql:dbo_Employee:new {"First_Name":"Traernax","Last_Name":"Lindqvist","Pay_Rate":23.75}; about Traernax Lindqvist; needs someone who has the rights: the Employee table takes no writes through this connection
  - **held** (fields-disagreed) mssql:dbo_Employee:new {"Hire_Date":"2026-11-01"}; about Traernax Lindqvist; Hire_Date: two readings: nothing and "2026-11-01"; asks: "Traernax Lindqvist starts on second shift next Monday at 23.75 an hour": for a new Employee entry, Hire_Date isn't settled (two readings: nothing and "2026-11-01"). What should it be?
  - disagreed (step 3, graph-part): both / source
  - disagreed (step 4, field): Employee.Hire_Date: null / "2026-11-01"
- piece 1: "keep the rate between supervisors and HR"
  - **kept** (graph-note) class commitment
- piece 2: "Second shift runs CNC 3 and CNC 5 from next Monday"
  - **kept** (graph-note) class work_center; about mssql:dbo_Work_Center:CNC 3, mssql:dbo_Work_Center:CNC 5
- piece 3: "Grazzalt covers setups until the new hire is trained"
  - **kept** (graph-note) class commitment; about Grazzalt

### marker-5 (bob): Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.

- piece 0: "Swapped the Hyd-Mech blade;"
  - **filed** (add) mssql:dbo_Maintenance:3 {"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade;","Status":"Closed"}; about mssql:dbo_Equipment:SAW-BLADE, mssql:dbo_Work_Center:SAW; added: mssql:dbo_Maintenance:3
  - **held** (fields-refused) mssql:dbo_Maintenance:new {"Equipment":"Hyd-Mech blade"}; about mssql:dbo_Equipment:SAW-BLADE, mssql:dbo_Work_Center:SAW; Equipment: Equipment takes a key of Equipment found for this piece (SAW-BLADE), not "Hyd-Mech blade"; asks: "Swapped the Hyd-Mech blade;": for a new Maintenance entry, Equipment isn't settled (Equipment takes a key of Equipment found for this piece (SAW-BLADE), not "Hyd-Mech blade"). What should it be?
- piece 1: "the old one goes back to Breskund for resharpening."
  - **held** (destination) mssql:dbo_Maintenance:3; about Breskund; the two calls disagreed (destination: source / graph); asks: "the old one goes back to Breskund for resharpening.": should this change a record in the system (Maintenance 3), or is it only a note?
  - disagreed (step 3, destination): source / graph
  - disagreed (step 3, graph-part): source / graph

### marker-6 (alice): Glioxiomb Instruments is on credit hold until their balance is paid down.

- piece 0: "Glioxiomb Instruments is on credit hold until their balance is paid down."
  - **held** (destination) mssql:dbo_Customer; about Glioxiomb Instruments; the two calls disagreed (destination: graph / both); asks: "Glioxiomb Instruments is on credit hold until their balance is paid down.": should this change a record in the system (a new Customer row), or is it only a note?
  - disagreed (step 3, destination): graph / both

### ux-m01 (alice): Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait.

- piece 0: "Lucas says INSPECT-2 is down until the gauge is recalibrated,"
  - **filed** (update) mssql:dbo_Work_Center:INSPECT-2 {"Status":"Down","Status_Note":"Lucas says INSPECT-2 is down until the gauge is recalibrated,"}; about mssql:dbo_Work_Center:INSPECT-2, mssql:dbo_Employee:LUCASP
- piece 1: "so Exatron's EPP-D98 parts wait."
  - **held** (class); about mssql:dbo_Customer:EXATRON; the two calls put it under classes with nothing in common (material / customer); asks: "so Exatron's EPP-D98 parts wait.": what kind of thing is this: material or customer?
  - disagreed (step 4, class): material / customer
- label: filed "INSPECT-2 is down (a state the source disagrees with, not a stated change)" -> filed: **exact**
- label: held "which EPP-D98 jobs wait (3260356 and 3260410 have INSPECT-2 still to do)" -> held: **exact**

### ux-t06 (bob): Job 3260372 for BSE needs certs with the shipment.

- piece 0: "Job 3260372 for BSE needs certs with the shipment."
  - **filed** (update) mssql:dbo_Job:3260372 {"Certs_Required":true}; about mssql:dbo_Customer:BSE, mssql:dbo_Job:3260372
  - disagreed (step 3, graph-part): source / both
- label: filed "job 3260372 needs certs with its shipment (the row says none: a state, not a stated change)" -> filed: **exact**

