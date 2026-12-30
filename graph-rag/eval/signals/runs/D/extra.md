# Part D: readings added after the freeze (no new score, no changed label)

## 1. Fixed 0.5, no evidence by code: cases exactly right, by whether class evidence existed at the time

| question text | held out, no evidence yet | held out, evidence existed | all cases, no evidence yet | all cases, evidence existed |
|---|--:|--:|--:|--:|
| plain | 14 of 17 | 13 of 28 | 24 of 36 | 36 of 60 |
| context | 17 of 17 | 19 of 28 | 30 of 36 | 40 of 60 |
| kind | 15 of 17 | 22 of 28 | 32 of 36 | 46 of 60 |
| context-ev | 16 of 17 | 22 of 28 | 28 of 36 | 45 of 60 |
| kind-ev | 17 of 17 | 28 of 28 | 36 of 36 | 59 of 60 |

## 2. Scores of cases due an oracle, held out: median for the right oracle, median for the best wrong one, and how many have the right oracle on top

| question text | right oracle | best wrong oracle | right oracle has the top score |
|---|--:|--:|--:|
| plain | 0.75 | 0.21 | 29 of 36 |
| context | 0.66 | 0.16 | 34 of 36 |
| kind | 0.88 | 0.15 | 35 of 36 |
| context-ev | 0.67 | 0.13 | 36 of 36 |
| kind-ev | 0.95 | 0.06 | 36 of 36 |

Cases due none, held out (9): median top score by text: plain 0.28, context 0.14, kind 0.05, context-ev 0.16, kind-ev 0.1.

## 3. A plain table of class to oracle, no model and no signal

Held out: 45 of 45 exactly right (sure cases only: 38 of 38). All cases: 94 of 96. By label type, all cases: has a row 58 of 58; kind belongs, no row yet 22 of 23; graph only 14 of 15.

Cases it gets wrong:

- c30 tune "ux-z03" (Equipment; graph only): due none, the table gives production
- c73 tune "Corvane Medical" (Organization; kind belongs, no row yet; unsure): due trade, the table gives none

## 4. Added cases that stand for a row a part A case also stands for (under another name)

- d2 tune "job 3260356" and c12 tune "3260356": dbo_Job 3260356
- d3 held out "Job 3260372" and c26 held out "3260372": dbo_Job 3260372
- d7 tune "the CNC 2 warm-up problem" and c45 tune "cnc 2 spindle bearing": dbo_Maintenance 1
- d10 held out "job 3260410" and c52 held out "3260410": dbo_Job 3260410
- d15 held out "job 3260455" and c59 held out "3260455": dbo_Job 3260455

