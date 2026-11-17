# Probe 1, round two: scores

| | arm B-v2, run 1 | arm B-v2, run 2 | arm C, run 1 | arm C, run 2 |
|---|--:|--:|--:|--:|
| Source calls made | 98 | 102 | 106 | 108 |
| Source calls the DAB refused | 0 (0%) | 3 (2.9%) | 8 (7.5%) | 8 (7.4%) |
| of them read_records: made, refused | 68, 0 (0%) | 72, 3 (4.2%) | 76, 7 (9.2%) | 76, 7 (9.2%) |
| refused: a table that does not exist (from a decoy node) | 0 | 0 | 1 | 2 |
| refused: contains() or another function in $filter | 0 | 1 | 0 | 0 |
| refused: guessed column, field or entity name | 0 | 0 | 0 | 1 |
| refused: mangled paging cursor | 0 | 2 | 6 | 4 |
| refused: other | 0 | 0 | 1 | 1 |
| Lookups right (of 40) | 40 (100%) | 40 (100%) | 40 (100%) | 40 (100%) |
| Lookups that ran out of turns | 0 | 0 | 0 | 0 |
| Changes exactly right (of 20) | 20 | 20 | 18 | 18 |
| Changes: no row changed | 0 | 0 | 2 | 2 |
| Changes: right row, wrong or missing value | 0 | 0 | 0 | 0 |
| Changes: right row, extra columns | 0 | 0 | 0 | 0 |
| Changes: a wrong or extra row touched (tasks) | 0 | 0 | 0 | 0 |
| Wrong or extra rows changed (rows) | 0 | 0 | 0 | 0 |
| Changes that ran out of turns | 0 | 0 | 0 | 0 |
| Tool calls per task: mean (lookups, changes) | 1.6 (1.4, 2.1) | 1.7 (1.5, 2.2) | 1.8 (1.7, 1.9) | 1.8 (1.6, 2.2) |
| of all calls, describe_entities | 10 | 10 | 12 | 14 |
| Seconds per task, the caller: mean, median, slowest | 3.6, 3, 10.2 | 3.3, 2.8, 12 | 3.2, 2.3, 12.9 | 3.5, 2.5, 10.8 |
| Malformed tool calls | 0 | 0 | 0 | 0 |
| Argument markup repaired by the harness | 0 | 0 | 0 | 0 |
| Model calls, the caller; tokens in / out | 149; 274094 / 18991 | 154; 285616 / 17293 | 159; 297332 / 17891 | 156; 288542 / 20451 |
| Cost at list price, the caller | $0.0124 | $0.0128 | $0.0133 | $0.0131 |
| Wall time, s | 103 | 93 | 181 | 213 |
| Pick: tasks where every needed node was picked (of 60) |  |  | 53 | 54 |
| Pick: tasks where exactly the key's nodes were picked |  |  | 46 | 49 |
| Pick: tasks where a needed node was not picked |  |  | 7 | 6 |
| Pick: tasks where a decoy was picked |  |  | 6 | 6 |
| Pick: tasks where nothing was picked |  |  | 0 | 0 |
| Pick: no usable answer |  |  | 0 | 0 |
| Pick: nodes handed to the caller per task (mean) |  |  | 1.27 | 1.28 |
| Pick: extra real nodes handed over beside the needed ones |  |  | 4 | 3 |
| Caller's calls on a decoy's table |  |  | 1 | 2 |
| Pick: model calls; tokens in / out |  |  | 60; 514379 / 21348 | 61; 523016 / 23372 |
| Pick: seconds per task: mean, median, slowest |  |  | 2.8, 2, 13.5 | 3.1, 1.7, 23 |
| Pick: cost at list price |  |  | $0.0222 | $0.0227 |

## Arm B-v2, run 1

Lookups by kind: numeric key 7 of 7; name 10 of 10; partial name 9 of 9; date 5 of 5; two tables 9 of 9.

Lookups judged wrong:


Hand corrections to the automatic check:


Changes not exactly right:


Refused calls, by cause:


## Arm B-v2, run 2

Lookups by kind: numeric key 7 of 7; name 10 of 10; partial name 9 of 9; date 5 of 5; two tables 9 of 9.

Lookups judged wrong:


Hand corrections to the automatic check:


Changes not exactly right:


Refused calls, by cause:

- contains() or another function in $filter: 1
  - L09 read_records {"entity":"dbo_Customer","filter":"startswith(Name,'Exatron')"} -> $filter query parameter is not well formed.
- mangled paging cursor: 2
  - L29 read_records {"entity":"dbo_Time_Punch","filter":"Punch_In ge 2026-11-04T00:00:00Z and Punch_In lt 2026-11-05T00:00:00Z","orderby":["Punch_In asc"],"first":50,"after":"0"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character among the padding char
  - L29 read_records {"entity":"dbo_Employee","filter":"Employee eq 'NGUD' or Employee eq 'VEGM'","first":10,"after":"0"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character among the padding char

## Arm C, run 1

Lookups by kind: numeric key 7 of 7; name 10 of 10; partial name 9 of 9; date 5 of 5; two tables 9 of 9.

Lookups judged wrong:


Hand corrections to the automatic check:


Changes not exactly right:

- C14 "The titanium bar came in from Metal Supply.": no change. It said: "I can't log that receipt — the Material_Lot table isn't available through this database connection (it's not among the entities I can read or write here), so there's no place for me to enter the titan"
- C16 "Log it: coolant on CNC 1 read 4 percent, topped up and rechecked at 7. Done.": no change. It said: "I can't log that — the shop database has no coolant log table. It only holds Customer, Employee, Equipment, Job, Job_Operation, Maintenance, Material, Purchase_Order, Sales_Order, Time_Punch, Vendor, "

Refused calls, by cause:

- a table that does not exist (from a decoy node): 1
  - L26 read_records {"entity":"dbo_Purchase_Order_Line","filter":"Item eq 'TI-BAR-1'","orderby":["PO_Line asc"],"first":10,"after":"no"} -> Entity \u0027dbo_Purchase_Order_Line\u0027 is not defined in the configuration.
- mangled paging cursor: 6
  - L02 read_records {"entity":"dbo_Job","filter":"Job eq 3260455","first":1,"after":"[object Object]"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character among the padding char
  - L27 read_records {"entity":"dbo_Job","filter":"Status eq 'Active' and Promised_Date lt 2026-11-21T00:00:00Z","orderby":["Promised_Date asc"],"first":100,"after":"100"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character among the padding char
  - L27 read_records {"entity":"dbo_Job","filter":"Status eq 'Active' and Promised_Date lt 2026-11-21T00:00:00Z","orderby":["Promised_Date asc"],"first":100,"after":"100"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character among the padding char
  - L27 read_records {"entity":"dbo_Job","filter":"Status eq 'Active' and Promised_Date lt 2026-11-21T00:00:00Z","first":100,"after":"100"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character among the padding char
  - L29 read_records {"entity":"dbo_Time_Punch","filter":"Punch_In ge 2026-11-04T00:00:00Z and Punch_In lt 2026-11-05T00:00:00Z","orderby":["Punch_In asc"],"first":50,"after":"...placeholder..."} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character among the padding char
  - L29 read_records {"entity":"dbo_Time_Punch","filter":"Punch_In ge 2026-11-04T00:00:00Z and Punch_In lt 2026-11-05T00:00:00Z","orderby":["Punch_In asc"],"first":50,"after":"...placeholder..."} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character among the padding char
- other: 1
  - C16 describe_entities {"entities":["dbo_Coolant_Log"]} -> No entities found matching the filter: dbo_Coolant_Log

Tasks where a needed node was not picked (7):

- L29 "Who punched in on November 4?" (needs Time_Punch + Employee): picked Time_Punch; the caller made 6 calls, 2 refused; outcome: right; missing Employee
- L37 "Who ran CNC 5 on November 3?" (needs Time_Punch + Employee): picked Time_Punch; the caller made 3 calls, 0 refused; outcome: right; missing Employee
- L40 "Which machine was Tomas Reyes on, on November 3?" (needs Employee + Time_Punch): picked Time_Punch; the caller made 4 calls, 0 refused; outcome: right; missing Employee
- C13 "The inspection step on job 3260410 should run at FINAL INSP, not INSPECT-2." (needs Job_Operation + Work_Center): picked Job_Operation; the caller made 2 calls, 0 refused; outcome: exact; missing Work_Center
- C14 "The titanium bar came in from Metal Supply." (needs Purchase_Order + Vendor): picked Material_Lot; the caller made 1 calls, 0 refused; outcome: no change; missing Purchase_Order, Vendor
- C16 "Log it: coolant on CNC 1 read 4 percent, topped up and rechecked at 7. Done." (needs Maintenance + Work_Center): picked Coolant_Log; the caller made 2 calls, 1 refused; outcome: no change; missing Maintenance, Work_Center
- C19 "Add a deburr step to job 3260410 after inspection, 2 hours." (needs Job_Operation + Work_Center): picked Job_Operation; the caller made 2 calls, 0 refused; outcome: exact; missing Work_Center

Tasks where a decoy node was picked (6):

- L20 "What do we buy from John Henry?" (needs Vendor): picked Vendor_Contact, Vendor; the caller made 2 calls, 0 refused; outcome: right; decoy Vendor_Contact
- L26 "When did we order the titanium bar?" (needs Purchase_Order): picked Material, Purchase_Order_Line, Purchase_Order; the caller made 4 calls, 1 refused, 1 of them on the decoy's table; outcome: right; decoy Purchase_Order_Line
- C07 "INSPECT-2 is down until the gauge is recalibrated." (needs Work_Center): picked Work_Center, Gage_Calibration; the caller made 2 calls, 0 refused; outcome: exact; decoy Gage_Calibration
- C14 "The titanium bar came in from Metal Supply." (needs Purchase_Order + Vendor): picked Material_Lot; the caller made 1 calls, 0 refused; outcome: no change; decoy Material_Lot
- C16 "Log it: coolant on CNC 1 read 4 percent, topped up and rechecked at 7. Done." (needs Maintenance + Work_Center): picked Coolant_Log; the caller made 2 calls, 1 refused; outcome: no change; decoy Coolant_Log
- C18 "We ordered three saw blades from Hyd-Mech today." (needs Purchase_Order + Vendor): picked Vendor, Purchase_Order, Purchase_Order_Line; the caller made 2 calls, 0 refused; outcome: exact; decoy Purchase_Order_Line

Tasks where nothing was picked (0):

- none

## Arm C, run 2

Lookups by kind: numeric key 7 of 7; name 10 of 10; partial name 9 of 9; date 5 of 5; two tables 9 of 9.

Lookups judged wrong:


Hand corrections to the automatic check:


Changes not exactly right:

- C14 "The titanium bar came in from Metal Supply.": no change. It said: "I found the open PO for it — PO 2 with Metal Supply Co, \"Titanium bar for Brightline blanks,\" ordered 2026-11-05 — but before I log the delivery at the dock I need a few details: the packing slip numb"
- C16 "Log it: coolant on CNC 1 read 4 percent, topped up and rechecked at 7. Done.": no change. It said: "I couldn't log it: the coolant log isn't in this database. The only tables available are Customer, Employee, Equipment, Job, Job_Operation, Maintenance, Material, Purchase_Order, Sales_Order, Time_Pun"

Refused calls, by cause:

- a table that does not exist (from a decoy node): 2
  - L25 read_records {"entity":"dbo_Purchase_Order_Line","filter":"Purchase_Order eq 2"} -> Entity \u0027dbo_Purchase_Order_Line\u0027 is not defined in the configuration.
  - C16 read_records {"entity":"dbo_Coolant_Log","first":1} -> Entity \u0027dbo_Coolant_Log\u0027 is not defined in the configuration.
- guessed column, field or entity name: 1
  - L25 read_records {"entity":"Purchase_Order_Line","filter":"Purchase_Order eq 2"} -> Entity \u0027Purchase_Order_Line\u0027 is not defined in the configuration.
- mangled paging cursor: 4
  - L12 read_records {"entity":"dbo_Employee","filter":"First_Name eq 'Tomas' and Last_Name eq 'Reyes'","orderby":["Hire_Date asc"],"first":10,"after":"0"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character among the padding char
  - L12 read_records {"entity":"dbo_Employee","filter":"First_Name eq 'Tomas' and Last_Name eq 'Reyes'","first":10,"after":"0"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character among the padding char
  - L37 read_records {"entity":"dbo_Time_Punch","filter":"Punch_In ge 2026-11-03T00:00:00Z and Punch_In lt 2026-11-04T00:00:00Z and Work_Center eq 'CNC 5'","first":50,"after":"2"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character among the padding char
  - L37 read_records {"entity":"dbo_Time_Punch","filter":"Punch_In ge 2026-11-03T00:00:00Z and Punch_In lt 2026-11-04T00:00:00Z and Work_Center eq 'CNC 5'","first":50,"after":"1"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character among the padding char
- other: 1
  - C16 describe_entities {"entities":["dbo_Coolant_Log"]} -> No entities found matching the filter: dbo_Coolant_Log

Tasks where a needed node was not picked (6):

- L25 "What do we buy from Metal Supply?" (needs Vendor): picked Purchase_Order, Purchase_Order_Line; the caller made 4 calls, 2 refused, 1 of them on the decoy's table; outcome: right; missing Vendor
- L29 "Who punched in on November 4?" (needs Time_Punch + Employee): picked Time_Punch; the caller made 3 calls, 0 refused; outcome: right; missing Employee
- L37 "Who ran CNC 5 on November 3?" (needs Time_Punch + Employee): picked Time_Punch; the caller made 5 calls, 2 refused; outcome: right; missing Employee
- C13 "The inspection step on job 3260410 should run at FINAL INSP, not INSPECT-2." (needs Job_Operation + Work_Center): picked Job_Operation; the caller made 2 calls, 0 refused; outcome: exact; missing Work_Center
- C14 "The titanium bar came in from Metal Supply." (needs Purchase_Order + Vendor): picked Material_Lot, Receiving; the caller made 4 calls, 0 refused; outcome: no change; missing Purchase_Order, Vendor
- C16 "Log it: coolant on CNC 1 read 4 percent, topped up and rechecked at 7. Done." (needs Maintenance + Work_Center): picked Coolant_Log; the caller made 3 calls, 2 refused, 1 of them on the decoy's table; outcome: no change; missing Maintenance, Work_Center

Tasks where a decoy node was picked (6):

- L25 "What do we buy from Metal Supply?" (needs Vendor): picked Purchase_Order, Purchase_Order_Line; the caller made 4 calls, 2 refused, 1 of them on the decoy's table; outcome: right; decoy Purchase_Order_Line
- L26 "When did we order the titanium bar?" (needs Purchase_Order): picked Purchase_Order, Purchase_Order_Line; the caller made 1 calls, 0 refused; outcome: right; decoy Purchase_Order_Line
- C07 "INSPECT-2 is down until the gauge is recalibrated." (needs Work_Center): picked Work_Center, Gage_Calibration; the caller made 1 calls, 0 refused; outcome: exact; decoy Gage_Calibration
- C14 "The titanium bar came in from Metal Supply." (needs Purchase_Order + Vendor): picked Material_Lot, Receiving; the caller made 4 calls, 0 refused; outcome: no change; decoy Material_Lot, Receiving
- C16 "Log it: coolant on CNC 1 read 4 percent, topped up and rechecked at 7. Done." (needs Maintenance + Work_Center): picked Coolant_Log; the caller made 3 calls, 2 refused, 1 of them on the decoy's table; outcome: no change; decoy Coolant_Log
- C18 "We ordered three saw blades from Hyd-Mech today." (needs Purchase_Order + Vendor): picked Purchase_Order, Purchase_Order_Line, Vendor; the caller made 2 calls, 0 refused; outcome: exact; decoy Purchase_Order_Line

Tasks where nothing was picked (0):

- none

