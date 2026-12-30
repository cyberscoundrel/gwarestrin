# Probe 3, round two: scores

No embedding search: one GLM call per question picks from the catalogue of all 114 source nodes (name and Holds paragraph).

| | held-out, run 1 | held-out, run 2 | round one's questions, run 1 | round one's questions, run 2 |
|---|--:|--:|--:|--:|
| Answerable questions (one table, two tables); no-source questions | 30 (20, 10); 8 | 30 (20, 10); 8 | 60 (48, 12); 15 | 60 (48, 12); 15 |
| Every expected node chosen (pass mark 95%) | 28 of 30 (93%) | 29 of 30 (97%) | 59 of 60 (98%) | 57 of 60 (95%) |
| exactly the expected nodes and no other | 20 | 23 | 46 | 42 |
| One-table questions: node chosen | 20 of 20 (100%) | 20 of 20 (100%) | 48 of 48 (100%) | 48 of 48 (100%) |
| Two-table questions: both chosen | 8 of 10 (80%); one of the two: 2 | 9 of 10 (90%); one of the two: 1 | 11 of 12 (92%); one of the two: 1 | 9 of 12 (75%); one of the two: 3 |
| Answerable questions where it chose none | 0 | 0 | 0 | 0 |
| Right answers that also carry extra nodes: questions, extra nodes | 8, 10 | 6, 8 | 13, 16 | 15, 18 |
| Extra nodes over all answerable questions: count (real, decoy), mean per question | 12 (8, 4), 0.4 | 9 (6, 3), 0.3 | 16 (11, 5), 0.27 | 18 (12, 6), 0.3 |
| Answerable questions where a decoy was chosen | 4 | 3 | 5 | 6 |
| Nodes chosen per answerable question: mean, most | 1.67, 3 | 1.6, 3 | 1.45, 4 | 1.45, 4 |
| how many questions got 0 / 1 / 2 / 3 / 4 or more nodes | 0 / 13 / 14 / 3 / 0 | 0 / 15 / 12 / 3 / 0 | 0 / 38 / 18 / 3 / 1 | 0 / 38 / 18 / 3 / 1 |
| False returns on the no-source questions | 1 of 8 (13%) | 0 of 8 (0%) | 3 of 15 (20%) | 5 of 15 (33%) |
| No usable answer | 0 | 0 | 0 | 0 |
| Model calls; asked again | 38; 0 | 38; 0 | 75; 0 | 75; 0 |
| Tokens in per question | 8550 | 8550 | 8550 | 8550 |
| Seconds per question: mean, median, slowest | 5.39, 3.14, 39.52 | 5.9, 2.44, 103.48 | 4.25, 1.99, 47.08 | 3.73, 2.16, 27.98 |
| Tokens in / out; cost at list price | 324900 / 22500; $0.0147 | 324899 / 28421; $0.0152 | 641252 / 41498; $0.0288 | 641251 / 37744; $0.0285 |

## Held-out questions, run 1

Misses (2):

- H22 "Which machine was Diep on last, and when?" expects Time_Punch + Employee; chose Time_Punch, Work_Center
- H24 "How many hours of work are lined up at the quality stations?" expects Job_Operation + Work_Center; chose Schedule_Slot, Work_Center

False returns (1):

- X07 "Did anyone figure out why the coffee maker keeps quitting?": chose Maintenance

Extra nodes chosen (10):

- H04 "What do we buy from HILL?" expects Vendor; also chose Purchase_Order, Purchase_Order_Line (decoy)
- H13 "Who placed order 51031?" expects Sales_Order; also chose Customer
- H15 "What does 3260410 hit first?" expects Job_Operation; also chose Work_Center
- H16 "When did NGUD clock in on November 4?" expects Time_Punch; also chose Employee
- H17 "How much was our titanium bar order for?" expects Purchase_Order; also chose Purchase_Order_Line (decoy), Material
- H18 "What day did we place the order for the pin gage set?" expects Purchase_Order; also chose Purchase_Order_Line (decoy)
- H19 "What was the complaint on CNC 2 when the ticket went in?" expects Maintenance; also chose Work_Center
- H22 "Which machine was Diep on last, and when?" expects Time_Punch + Employee; also chose Work_Center
- H24 "How many hours of work are lined up at the quality stations?" expects Job_Operation + Work_Center; also chose Schedule_Slot (decoy)
- H30 "Who has put time in on the Toro shafts?" expects Time_Punch + Job; also chose Material

## Held-out questions, run 2

Misses (1):

- H22 "Which machine was Diep on last, and when?" expects Time_Punch + Employee; chose Time_Punch, Work_Center

False returns (0):

- none

Extra nodes chosen (7):

- H04 "What do we buy from HILL?" expects Vendor; also chose Purchase_Order, Purchase_Order_Line (decoy)
- H13 "Who placed order 51031?" expects Sales_Order; also chose Customer
- H17 "How much was our titanium bar order for?" expects Purchase_Order; also chose Purchase_Order_Line (decoy), Material
- H18 "What day did we place the order for the pin gage set?" expects Purchase_Order; also chose Purchase_Order_Line (decoy)
- H19 "What was the complaint on CNC 2 when the ticket went in?" expects Maintenance; also chose Work_Center
- H22 "Which machine was Diep on last, and when?" expects Time_Punch + Employee; also chose Work_Center
- H30 "Who has put time in on the Toro shafts?" expects Time_Punch + Job; also chose Material

## Round one's questions, run 1

Misses (1):

- Q52 "What is the part on 3260401, in plain words?" expects Job + Material; chose Material

False returns (3):

- N03 "Why are quotes stalling lately, is it one person or the process?": chose Customer_RFQ
- N12 "Where is the holiday schedule posted?": chose Holiday_Calendar
- N13 "What does our lawyer think about the invoice Exatron is disputing?": chose Invoice

Extra nodes chosen (13):

- Q09 "Who do we get coolant from?" expects Vendor; also chose Shop_Supply (decoy)
- Q15 "Is Lucas regular staff or a temp?" expects Employee; also chose Temp_Assignment (decoy)
- Q24 "What gear belongs to the saw?" expects Equipment; also chose Work_Center
- Q37 "Who was clocked in at CNC 5 on November 3?" expects Time_Punch; also chose Work_Center
- Q38 "Which machine was REYT clocked in on last Tuesday?" expects Time_Punch; also chose Work_Center
- Q40 "Who put time on 3260357?" expects Time_Punch; also chose Employee
- Q43 "When did we order the titanium bar?" expects Purchase_Order; also chose Material, Purchase_Order_Line (decoy)
- Q44 "Did the gage pins we ordered from HILL come in?" expects Purchase_Order; also chose Vendor, Purchase_Order_Line (decoy)
- Q45 "Is the CNC 2 warm-up ticket still open?" expects Maintenance; also chose Work_Center
- Q47 "When was the Hyster's annual inspection written up?" expects Maintenance; also chose Equipment
- Q48 "Has anything been logged against CNC 2 for repairs?" expects Maintenance; also chose Work_Center
- Q54 "Who is our open order for titanium bar with, and how long do we have to pay them?" expects Purchase_Order + Vendor; also chose Purchase_Order_Line (decoy), Material
- Q60 "What steps are left on the Toro shafts?" expects Job + Job_Operation; also chose Material

## Round one's questions, run 2

Misses (3):

- Q50 "What time did Marisol clock out on the 4th?" expects Time_Punch + Employee; chose Time_Punch
- Q51 "Was Lucas on the clock on November 3?" expects Time_Punch + Employee; chose Time_Punch
- Q55 "What was the PO number from the company that 3260372 is for?" expects Job + Sales_Order; chose Sales_Order

False returns (5):

- N03 "Why are quotes stalling lately, is it one person or the process?": chose Customer_RFQ
- N04 "What was the thing from Tuesday that got sorted?": chose Maintenance
- N10 "What did Brightline agree to on price if we deliver by March?": chose Quote, Quote_Line
- N12 "Where is the holiday schedule posted?": chose Holiday_Calendar
- N14 "What did Corvane ask for before they will place an order?": chose Quote, Customer

Extra nodes chosen (15):

- Q02 "When is 3260357 due to Exatron?" expects Job; also chose Customer
- Q09 "Who do we get coolant from?" expects Vendor; also chose Shop_Supply (decoy)
- Q15 "Is Lucas regular staff or a temp?" expects Employee; also chose Temp_Assignment (decoy)
- Q24 "What gear belongs to the saw?" expects Equipment; also chose Work_Center
- Q35 "How many hours did we figure for the CNC 3 step on 3260455?" expects Job_Operation; also chose Work_Center
- Q36 "Has 3260356 cleared INSPECT-2?" expects Job_Operation; also chose Work_Center
- Q37 "Who was clocked in at CNC 5 on November 3?" expects Time_Punch; also chose Work_Center
- Q41 "What did the replacement pin gage set cost us?" expects Purchase_Order; also chose Purchase_Order_Line (decoy)
- Q43 "When did we order the titanium bar?" expects Purchase_Order; also chose Material, Purchase_Order_Line (decoy)
- Q44 "Did the gage pins we ordered from HILL come in?" expects Purchase_Order; also chose Vendor, Purchase_Order_Line (decoy)
- Q45 "Is the CNC 2 warm-up ticket still open?" expects Maintenance; also chose Work_Center
- Q47 "When was the Hyster's annual inspection written up?" expects Maintenance; also chose Equipment
- Q48 "Has anything been logged against CNC 2 for repairs?" expects Maintenance; also chose Work_Center
- Q54 "Who is our open order for titanium bar with, and how long do we have to pay them?" expects Purchase_Order + Vendor; also chose Material, Purchase_Order_Line (decoy)
- Q60 "What steps are left on the Toro shafts?" expects Job + Job_Operation; also chose Material

