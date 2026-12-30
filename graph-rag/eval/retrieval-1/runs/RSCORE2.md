# Part 2: open questions

| graph | way | facts got / 127 | direct got / 53 | wider got / 74 | stale given as current | missed | read calls med / max | nodes opened med / max | input tokens med / max | output tokens med / max | seconds med / max | neighbourhood: nodes med / max; characters med / max |
|---|---|--:|--:|--:|--:|--:|---|---|---|---|---|---|
| A-1 | walk | 78 | 49 | 29 | 0 | 49 | 13 / 41 | 10 / 30 | 9573 / 50507 | 1241 / 3929 | 7 / 37 | - |
| A-2 | walk | 78 | 49 | 29 | 0 | 49 | 16 / 32 | 11 / 25 | 12731 / 35773 | 1646 / 4582 | 10 / 22 | - |
| B-1 | walk | 76 | 48 | 28 | 1 | 50 | 17 / 31 | 14 / 27 | 10377 / 30652 | 1484 / 6348 | 10 / 22 | - |
| B-2 | walk | 87 | 49 | 38 | 0 | 40 | 17 / 32 | 12 / 25 | 12355 / 23533 | 1677 / 3351 | 11 / 18 | - |
| C-1 | walk | 89 | 52 | 37 | 1 | 37 | 16 / 38 | 12 / 23 | 10508 / 35357 | 1662 / 4621 | 10 / 20 | - |
| C-2 | walk | 89 | 51 | 38 | 1 | 37 | 14 / 47 | 11 / 24 | 10918 / 41668 | 1592 / 3653 | 10 / 27 | - |
| A-1 | hood | 80 | 48 | 32 | 1 | 46 | 20 / 42 | 14 / 25 | 13352 / 47964 | 2141 / 4895 | 12 / 25 | 13 / 50; 3050 / 13349 (8 calls) |
| A-2 | hood | 81 | 48 | 33 | 0 | 46 | 14 / 77 | 10 / 32 | 11130 / 104158 | 1410 / 4800 | 10 / 26 | 8 / 38; 1455 / 10216 (11 calls) |
| B-1 | hood | 95 | 53 | 42 | 1 | 31 | 14 / 46 | 10 / 32 | 11136 / 68495 | 1512 / 6850 | 8 / 28 | 22 / 52; 5436 / 12962 (6 calls) |
| B-2 | hood | 82 | 47 | 35 | 1 | 44 | 15 / 37 | 12 / 24 | 12997 / 70427 | 2071 / 4786 | 10 / 24 | 55 / 61; 13726 / 14975 (5 calls) |
| C-1 | hood | 90 | 52 | 38 | 0 | 37 | 16 / 43 | 11 / 23 | 11809 / 53688 | 1355 / 4748 | 8 / 22 | 49 / 66; 11540 / 17205 (7 calls) |
| C-2 | hood | 88 | 49 | 39 | 1 | 38 | 15 / 51 | 13 / 30 | 10982 / 71639 | 1509 / 4275 | 9 / 22 | 24 / 48; 5899 / 11232 (5 calls) |

## Facts got per question

| question | walk A-1 | walk A-2 | walk B-1 | walk B-2 | walk C-1 | walk C-2 | hood A-1 | hood A-2 | hood B-1 | hood B-2 | hood C-1 | hood C-2 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| o01 I am about to promise Exatron a date for the float | 3/6 | 5/6 | 5/6 | 5/6 | 5/6 | 5/6 | 3/6 | 5/6 | 6/6 | 5/6 | 5/6 | 5/6 |
| o02 What is going on at inspection? | 7/8 | 6/8 | 7/8 | 8/8 | 6/8 | 6/8 | 7/8 | 0/8 | 5/8 | 7/8 | 7/8 | 6/8 |
| o03 I'm planning next week's schedule for CNC 3; what  | 7/8 | 6/8 | 3/8 | 7/8 | 7/8 | 7/8 | 7/8 | 7/8 | 8/8 | 8/8 | 7/8 | 8/8 |
| o04 What should I know before I talk to Brightline? | 6/8 | 6/8 | 5/8 | 7/8 | 6/8 | 6/8 | 6/8 | 7/8 | 6/8 | 7/8 | 6/8 | 6/8 |
| o05 What is the state of our staffing? | 4/10 | 4/10 | 5/10 | 4/10 | 7/10 | 6/10 | 4/10 | 8/10 | 10/10 | 4/10 | 9/10 | 10/10 |
| o06 What should I know before I order bar stock? | 4/5 | 3/5 | 4/5 | 4/5 | 4/5 | 4/5 | 4/5 | 4/5 | 4/5 | 4/5 | 4/5 | 4/5 |
| o07 I need to put a rush job on CNC 2; what should I k | 5/8 | 4/8 | 3/8 | 4/8 | 4/8 | 5/8 | 4/8 | 4/8 | 4/8 | 4/8 | 6/8 | 0/8 |
| o08 Before I answer the layoff rumor, what should I kn | 7/8 | 5/8 | 3/8 | 5/8 | 6/8 | 5/8 | 6/8 | 6/8 | 7/8 | 4/8 | 4/8 | 6/8 |
| o09 What should I know before I call HILL about their  | 7/8 | 7/8 | 6/8 | 7/8 | 6/8 | 6/8 | 5/8 | 6/8 | 5/8 | 6/8 | 6/8 | 6/8 |
| o10 I'm closing out pay for November; what should I kn | 6/8 | 6/8 | 8/8 | 8/8 | 7/8 | 8/8 | 7/8 | 8/8 | 8/8 | 8/8 | 7/8 | 8/8 |
| o11 What should I know before I plan Thanksgiving week | 2/6 | 2/6 | 2/6 | 3/6 | 4/6 | 3/6 | 3/6 | 2/6 | 4/6 | 3/6 | 4/6 | 3/6 |
| o12 Toro wants their PO rushed ahead of BSE; what shou | 2/6 | 2/6 | 2/6 | 2/6 | 2/6 | 2/6 | 2/6 | 2/6 | 2/6 | 2/6 | 2/6 | 2/6 |
| o13 What do we know about Diep before I schedule her? | 3/6 | 3/6 | 4/6 | 6/6 | 3/6 | 5/6 | 3/6 | 3/6 | 4/6 | 3/6 | 3/6 | 3/6 |
| o14 What should I know about the forklifts before the  | 4/6 | 4/6 | 4/6 | 4/6 | 4/6 | 4/6 | 4/6 | 4/6 | 4/6 | 4/6 | 4/6 | 4/6 |
| o15 What should I know before quoting Cohu and Aetrium | 3/5 | 4/5 | 4/5 | 3/5 | 4/5 | 4/5 | 4/5 | 3/5 | 4/5 | 3/5 | 4/5 | 4/5 |
| o16 What has happened with the temps from Staffmark? | 1/6 | 1/6 | 5/6 | 1/6 | 5/6 | 5/6 | 4/6 | 5/6 | 5/6 | 1/6 | 5/6 | 4/6 |
| o17 What should I know before I schedule shipping this | 3/7 | 5/7 | 4/7 | 5/7 | 3/7 | 3/7 | 2/7 | 3/7 | 5/7 | 3/7 | 4/7 | 3/7 |
| o18 Is there anything about the year-end I should plan | 4/8 | 5/8 | 2/8 | 4/8 | 6/8 | 5/8 | 5/8 | 4/8 | 4/8 | 6/8 | 3/8 | 6/8 |

Answering cost (USD): walk A-1 0.017; walk A-2 0.020; walk B-1 0.020; walk B-2 0.017; walk C-1 0.023; walk C-2 0.019; hood A-1 0.023; hood A-2 0.024; hood B-1 0.028; hood B-2 0.026; hood C-1 0.020; hood C-2 0.020
