# Discovery-8: new measures

## nocap-1

Class links (14): marker-3 → vendor; marker-3 → material; marker-6 → customer; ux-note 14 → material; ux-t07 → part; ux-t22 → part; ux-t22 → customer; ux-t22 → job step; ux-ac13 → material; ux-af04 → employee; ux-ai06 → employee; ux-ai06 → work done; ux-aq10 → employee; ux-aq12 → order
Refused by change 2: none
Dropped by change 2: none
Class relationships:
- marker-3: Kvouskirk Metals will supply bar stock from February <material> [dependency: <material> on Kvouskirk Metals]
- ux-note 14: Darrin S. is checking <material>
- ux-t03: [this note] asks about the assembly fixtures before the next <production job>
- ux-t03: [this note] asks about the assembly fixtures, a kind of <equipment>
- ux-t07: <part> is sold to (its sockets, at thin margins) Cohu
- ux-t22: [this note] suspects scheduling is off for <job step>
- ux-t22: [this note] reports complaints about late <part>
- ux-ac13: C1 is the rack for titanium <material>
- ux-ac13: C2 is the rack for aluminum <material>
- ux-an15: Kayla wants to get her certification on <equipment>
- ux-aq10: layoff plan would lay off two people from <employee>
- ux-aq12: Corvane Medical may place a first <order>
Add-class: ux-ao04 Kayla +temporary worker moved down from person; ux-au04 Kayla +employee added
Instances with two classes: Kayla [temporary worker + employee]
Moved down on creation: marker-3 Kvouskirk Metals: company → vendor; ux-t06 3260372: production job → certified job; ux-al04 job 3260455: production job → certified job; ux-am06 Andre: person → temporary worker

## nocap-2

Class links (11): marker-3 → vendor; marker-3 → material; ux-m03 → production job; ux-t03 → resource; ux-t22 → customer; ux-t22 → part; ux-t22 → job step; ux-z04 → equipment; ux-ac13 → material; ux-ai06 → employee; ux-ai06 → work done
Refused by change 2: none
Dropped by change 2: none
Class relationships:
- marker-2: year-end bonus pool is set at 4 percent of the payroll of <employee> [dependency: year-end bonus pool on <employee>]
- marker-3: Kvouskirk Metals supplies bar stock to the shop from February <material>
- ux-t03: John Fraley is the one to ask about the assembly fixtures, a <resource>
- ux-t22: [this note] reports late-part complaints from several <customer>
- ux-t22: [this note] suspects a shop-wide scheduling problem with the inspection <job step>
- ux-ac13: C1 is for titanium <material>
- ux-ac13: C2 is for aluminum <material>
- ux-ai06: Saturday overtime at time and a half sets the pay for <work done>
Add-class: ux-ao04 Kayla +temporary worker moved down from person; ux-au04 Kayla +employee added
Instances with two classes: Kayla [temporary worker + employee]
Moved down on creation: marker-3 Kvouskirk Metals: company → vendor; marker-6 Glioxiomb Instruments: company,agent → customer; ux-note 14 Darrin S.: person → employee; ux-t06 job 3260372: production job → certified job; ux-z01 3260357: commitment → production job

## combo-1

Note links: 30. Strong pairs found: 12 of 13; weak pairs found: 6 of 18; outside the key: 12. Notes that searched earlier notes: 68; read one: 16; linked one: 23.

Every note link (from → to, how; key):
- ux-m01 → ux-note 13 (follows up); STRONG | "inspect-2 down: Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait." → "inspect backed up, 3260356 slips: Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to"
- ux-m01 → ux-note 14 (same matter); OUTSIDE | "inspect-2 down: Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait." → "Exatron wants EPP-D98-2-B earlier: Called Exatron about EPP-D98-2-B ('COPPERHEAD SOCKET FLOATER') - they want the next batch earlier."
- ux-t22 → ux-m01 (same matter); OUTSIDE | "late cryo parts: Several customers complained about late cryo-optic parts this quarter; something in how we schedule the inspection step may" → "inspect-2 down: Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."
- ux-t22 → ux-note 13 (same matter); OUTSIDE | "late cryo parts: Several customers complained about late cryo-optic parts this quarter; something in how we schedule the inspection step may" → "inspect backed up, 3260356 slips: Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to"
- ux-w05 → ux-note 13 (follows up); OUTSIDE | "lucas overtime: Lucas is on overtime Saturday to clear the Exatron backlog." → "inspect backed up, 3260356 slips: Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to"
- ux-w05 → ux-m01 (follows up); OUTSIDE | "lucas overtime: Lucas is on overtime Saturday to clear the Exatron backlog." → "inspect-2 down: Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."
- ux-z01 → ux-note 13 (corrects); STRONG | "exatron correction: Correction: only Exatron job 3260356 shipped Thursday." → "inspect backed up, 3260356 slips: Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to"
- ux-z01 → ux-m01 (same matter); OUTSIDE | "exatron correction: Correction: only Exatron job 3260356 shipped Thursday." → "inspect-2 down: Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."
- ux-z04 → ux-m01 (follows up: the old gauge is retired, new HILL set in use); STRONG | "inspect-2 new pins: The old pin gauge set on INSPECT-2 is retired; the new HILL set is in use from today." → "inspect-2 down: Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."
- ux-z04 → ux-y02 (same matter: HILL gage pins); weak | "inspect-2 new pins: The old pin gauge set on INSPECT-2 is retired; the new HILL set is in use from today." → "hill pins invoice: HILL invoiced the gage pins at the old price, accounting is asking about it."
- ux-aa07 → marker-4 (same matter); OUTSIDE | "diep pay rate: Diep's starting rate is set at 21.50 an hour with a review at 90 days." → "Staffing for second shift: Traernax Lindqvist starts on second shift next Monday at 23.75 an hour; keep the rate between supervisors and HR."
- ux-ab05 → ux-z01 (follows up: repeat order placed after job 3260356 shipped); weak | "exatron repeat order: Exatron placed the repeat order for job 3260357, 1,200 pieces, due mid December." → "exatron correction: Correction: only Exatron job 3260356 shipped Thursday."
- ux-ab06 → marker-4 (same matter: second-shift staffing and training for CNC 3); STRONG | "second shift hiring: Posted two second-shift CNC operator openings to cover the gap that left CNC 3 idle." → "Staffing for second shift: Traernax Lindqvist starts on second shift next Monday at 23.75 an hour; keep the rate between supervisors and HR."
- ux-ad03 → ux-ab06 (follows up); OUTSIDE | "tomas first week: Tomas Reyes finished his first week on CNC 3." → "second shift hiring: Posted two second-shift CNC operator openings to cover the gap that left CNC 3 idle."
- ux-ad15 → ux-ac13 (corrects); STRONG | "rack c contents: Rack C1 holds the aluminum and C2 holds the titanium." → "rack c split: Rack C is now two racks, C1 for titanium and C2 for aluminum."
- ux-ae15 → ux-aa03 (same matter); weak | "coolant dosing: With the new coolant the dosing changes to 6 percent instead of 5." → "coolant concentration: Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target."
- ux-ag03 → ux-note 14 (same matter); OUTSIDE | "exatron reorder: Exatron sent a new order for 500 floaters, job 3260410." → "Exatron wants EPP-D98-2-B earlier: Called Exatron about EPP-D98-2-B ('COPPERHEAD SOCKET FLOATER') - they want the next batch earlier."
- ux-aj02 → ux-ag03 (follows up); OUTSIDE | "floater due date moved: Exatron moved the floater due date to December 12 and will take partial shipments." → "exatron reorder: Exatron sent a new order for 500 floaters, job 3260410."
- ux-ak03 → ux-aj02 (reports first partial shipment); STRONG | "first floaters shipped: Shipped the first 250 Exatron floaters this afternoon." → "floater due date moved: Exatron moved the floater due date to December 12 and will take partial shipments."
- ux-ak03 → ux-ag03 (reports first 250 of 500 shipped); weak | "first floaters shipped: Shipped the first 250 Exatron floaters this afternoon." → "exatron reorder: Exatron sent a new order for 500 floaters, job 3260410."
- ux-al04 → ux-ai04 (follows up — the PO came in at the 41 price the hold agreed); STRONG | "brightline po received: Brightline's PO came in for 2,000 blanks at the 41 price, job 3260455." → "brightline price hold: Brightline agreed to hold the current unit price through Q2 if we deliver the blanks by March."
- ux-am02 → ux-al04 (same matter); STRONG | "brightline margin: Brightline blanks run at about a 22 percent margin at 41 a piece." → "brightline po received: Brightline's PO came in for 2,000 blanks at the 41 price, job 3260455."
- ux-am02 → ux-ai04 (same matter); weak | "brightline margin: Brightline blanks run at about a 22 percent margin at 41 a piece." → "brightline price hold: Brightline agreed to hold the current unit price through Q2 if we deliver the blanks by March."
- ux-am10 → ux-ae15 (same matter: the new coolant these quotes are for); weak | "coolant quotes in: Two coolant quotes came in: Master Fluid and Blaser, both cheaper than Hangsterfer's." → "coolant dosing: With the new coolant the dosing changes to 6 percent instead of 5."
- ux-am15 → ux-am12 (follows up); STRONG | "light duty tomas: Tomas is on the deburr bench this week instead of the saw." → "tomas injury: Tomas strained his back lifting a bundle; he's on light duty for two weeks."
- ux-aq07 → marker-5 (same matter); OUTSIDE | "saw blades ordered: Ordered three saw blades for the Hyd-Mech." → "Saw blade swap: Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening."
- ux-aq10 → ux-af04 (answers the layoff rumor with the owners' contingent plan); STRONG | "layoff plan: If the Exatron volume drops we'd lay off two people in March; this stays with the owners." → "layoff rumor: Some people are asking whether there will be layoffs after the Exatron burr problem."
- ux-ar02 → ux-aq12 (follows up); STRONG | "corvane wants samples: Corvane Medical wants 20 sample parts before they place an order." → "new customer meeting: We're meeting Corvane Medical about a possible order next week."
- ux-au04 → ux-ao04 (follows up); STRONG | "kayla accepted: Kayla accepted the permanent job; she starts as permanent December 1." → "kayla extended: Kayla's temp assignment is extended through January."
- ux-av06 → marker-1 (same matter); OUTSIDE | "owner retiring: The owner plans to retire in two years and sell the shop; nobody hears this yet." → "Skanduzz acquisition talks: The owners are in early talks to buy Vrothaerk Machining; nobody outside the owners hears about it yet."

Strong pairs missed: ux-ab05 | ux-aj02

Class links (10): marker-3 → material (words: "bar stock"); ux-m03 → production job (words: "bearing job"); ux-t03 → equipment (words: "assembly fixtures"); ux-t22 → part (words: "cryo-optic parts"); ux-t22 → job step (words: "inspection step"); ux-t22 → customer; ux-ai06 → employee (words: "overtime pay rate"); ux-ai06 → work done (words: "the Saturday overtime hours"); ux-ak06 → department (words: "payroll"); ux-ar02 → part (words: "sample parts")
Refused by change 2: ux-ac13 material ("titanium and aluminum bar") [by TI-BAR-1]; ux-af04 event ("layoffs") [by the Exatron burr problem]; ux-an15 commitment ("forklift certification") [by her forklift certification]
Dropped by change 2: none
Class relationships:
- marker-3: Kvouskirk Metals supplies the shop's bar stock from February as <material>
- ux-t22: [this note] blames late cryo-optic parts on the scheduling of the <job step>
- ux-ac13: C1 is for titanium <material>
- ux-ac13: C2 is for aluminum <material>
- ux-ai06: [this note] sets the Monday-noon deadline for the hours of <work done>
- ux-aj09: forklift tire leak is a problem on <equipment>
- ux-aq10: layoff plan would lay off two <employee>
- ux-ar02: Corvane Medical wants 20 sample parts of <part>
Add-class: ux-ao04 Kayla +temporary worker added; ux-ar02 Corvane Medical +customer moved down from company
Instances with two classes: Kayla [employee + temporary worker]
Moved down on creation: ux-t06 3260372: production job → certified job; ux-al04 3260455: production job → certified job

## combo-2

Note links: 24. Strong pairs found: 11 of 13; weak pairs found: 5 of 18; outside the key: 8. Notes that searched earlier notes: 65; read one: 16; linked one: 19.

Every note link (from → to, how; key):
- ux-m01 → ux-note 13 (same matter: inspection down, Exatron EPP-D98 work slips); STRONG | "inspect-2 down: Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait." → "inspect backed up, 3260356 slips: Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to"
- ux-m01 → ux-note 14 (bears on: batch Exatron wants earlier is now held up); OUTSIDE | "inspect-2 down: Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait." → "Exatron wants EPP-D98-2-B earlier: Called Exatron about EPP-D98-2-B ('COPPERHEAD SOCKET FLOATER') - they want the next batch earlier."
- ux-w05 → ux-note 13 (follows up); OUTSIDE | "lucas overtime: Lucas is on overtime Saturday to clear the Exatron backlog." → "inspect backed up, 3260356 slips: Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to"
- ux-w05 → ux-m01 (same matter); OUTSIDE | "lucas overtime: Lucas is on overtime Saturday to clear the Exatron backlog." → "inspect-2 down: Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."
- ux-z01 → ux-note 13 (corrects); STRONG | "exatron correction: Correction: only Exatron job 3260356 shipped Thursday." → "inspect backed up, 3260356 slips: Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to"
- ux-z04 → ux-m01 (follows up); STRONG | "inspect-2 new pins: The old pin gauge set on INSPECT-2 is retired; the new HILL set is in use from today." → "inspect-2 down: Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."
- ux-z04 → ux-y02 (same matter); weak | "inspect-2 new pins: The old pin gauge set on INSPECT-2 is retired; the new HILL set is in use from today." → "hill pins invoice: HILL invoiced the gage pins at the old price, accounting is asking about it."
- ux-ab06 → marker-4 (follows up); STRONG | "second shift hiring: Posted two second-shift CNC operator openings to cover the gap that left CNC 3 idle." → "Staffing for second shift: Traernax Lindqvist starts on second shift next Monday at 23.75 an hour; keep the rate between supervisors and HR."
- ux-ad15 → ux-ac13 (corrects the rack contents it gives); STRONG | "rack c contents: Rack C1 holds the aluminum and C2 holds the titanium." → "rack c split: Rack C is now two racks, C1 for titanium and C2 for aluminum."
- ux-ag03 → ux-note 14 (follows up); OUTSIDE | "exatron reorder: Exatron sent a new order for 500 floaters, job 3260410." → "Exatron wants EPP-D98-2-B earlier: Called Exatron about EPP-D98-2-B ('COPPERHEAD SOCKET FLOATER') - they want the next batch earlier."
- ux-ai06 → ux-w05 (gives the pay rate for); weak | "overtime pay rate: Saturday overtime is paid at time and a half; payroll needs the hours by Monday noon." → "lucas overtime: Lucas is on overtime Saturday to clear the Exatron backlog."
- ux-aj02 → ux-m01 (follows up (response to the held-up floater batch)); OUTSIDE | "floater due date moved: Exatron moved the floater due date to December 12 and will take partial shipments." → "inspect-2 down: Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."
- ux-aj02 → ux-note 14 (answers); OUTSIDE | "floater due date moved: Exatron moved the floater due date to December 12 and will take partial shipments." → "Exatron wants EPP-D98-2-B earlier: Called Exatron about EPP-D98-2-B ('COPPERHEAD SOCKET FLOATER') - they want the next batch earlier."
- ux-aj10 → ux-ad03 (follows up); weak | "tomas review passed: Tomas passed his 90-day review early." → "tomas first week: Tomas Reyes finished his first week on CNC 3."
- ux-ak03 → ux-ag03 (first shipment under the 500-floater order it announced); weak | "first floaters shipped: Shipped the first 250 Exatron floaters this afternoon." → "exatron reorder: Exatron sent a new order for 500 floaters, job 3260410."
- ux-ak03 → ux-aj02 (the first partial shipment it allowed); STRONG | "first floaters shipped: Shipped the first 250 Exatron floaters this afternoon." → "floater due date moved: Exatron moved the floater due date to December 12 and will take partial shipments."
- ux-al04 → ux-ai04 (follows up); STRONG | "brightline po received: Brightline's PO came in for 2,000 blanks at the 41 price, job 3260455." → "brightline price hold: Brightline agreed to hold the current unit price through Q2 if we deliver the blanks by March."
- ux-am02 → ux-ai04 (same matter: the margin on the blanks at the held 41 price); weak | "brightline margin: Brightline blanks run at about a 22 percent margin at 41 a piece." → "brightline price hold: Brightline agreed to hold the current unit price through Q2 if we deliver the blanks by March."
- ux-am15 → ux-am12 (follows up); STRONG | "light duty tomas: Tomas is on the deburr bench this week instead of the saw." → "tomas injury: Tomas strained his back lifting a bundle; he's on light duty for two weeks."
- ux-aq07 → marker-5 (same matter); OUTSIDE | "saw blades ordered: Ordered three saw blades for the Hyd-Mech." → "Saw blade swap: Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening."
- ux-aq10 → ux-af04 (follows up: contingency layoff plan now exists); STRONG | "layoff plan: If the Exatron volume drops we'd lay off two people in March; this stays with the owners." → "layoff rumor: Some people are asking whether there will be layoffs after the Exatron burr problem."
- ux-ar02 → ux-aq12 (follows up); STRONG | "corvane wants samples: Corvane Medical wants 20 sample parts before they place an order." → "new customer meeting: We're meeting Corvane Medical about a possible order next week."
- ux-au04 → ux-ao04 (follows up); STRONG | "kayla accepted: Kayla accepted the permanent job; she starts as permanent December 1." → "kayla extended: Kayla's temp assignment is extended through January."
- ux-aw10 → ux-am12 (same matter); OUTSIDE | "diep lifting limit: Diep's doctor note says no lifting over 20 pounds for two weeks." → "tomas injury: Tomas strained his back lifting a bundle; he's on light duty for two weeks."

Strong pairs missed: ux-ab05 | ux-aj02; ux-al04 | ux-am02

Class links (14): ux-m03 → production job (words: "bearing job"); ux-t01 → action (words: "cleaning out the break room fridge every Friday at 3pm"); ux-t03 → equipment (words: "assembly fixtures"); ux-t22 → part (words: "cryo-optic parts"); ux-t22 → job step (words: "the inspection step"); ux-t22 → customer (words: "several customers complaining of late delivery"); ux-w05 → work done (words: "overtime"); ux-w14 → commitment (words: "quote"); ux-aa03 → problem (words: "coolant concentration"); ux-aa13 → problem (words: "setup errors"); ux-ai06 → work done (words: "Saturday overtime"); ux-an15 → equipment (words: "forklift certification"); ux-aq07 → equipment (words: "saw blades"); ux-au13 → equipment (words: "mats")
Refused by change 2: ux-t07 part ("socket") [by COH-SKT-220]; ux-ac13 material ("titanium") [by TI-BAR-1]; ux-ac13 material ("aluminum") [by TI-BAR-1]
Dropped by change 2: none
Class relationships:
- marker-3: <material> is supplied by Kvouskirk Metals [dependency: <material> on Kvouskirk Metals]
- ux-m03: Aetrium is quoted below cost on bearing <production job>
- ux-m03: Karl Moberg thinks money is lost on every bearing <production job>
- ux-t03: John Fraley is asked about the assembly fixtures <equipment>
- ux-t22: [this note] reports late deliveries of cryo-optic parts <part>
- ux-t22: [this note] puts late cryo-optic parts down to inspection scheduling <job step>
- ux-aa13: CNC 2 had fewer setup errors on <problem>
- ux-ai06: payroll needs the hours of <work done> [dependency: payroll on <work done>]
- ux-an15: Kayla wants forklift certification to operate <equipment>
- ux-aq12: Corvane Medical may place an <order>
- ux-au13: CNC 3 is helped by new mats <equipment>
Add-class: ux-ao04 Kayla +temporary worker moved down from person
Instances with two classes: replacement bearing [purchase order + resource]; three saw blades [purchase order + resource]
Moved down on creation: none

