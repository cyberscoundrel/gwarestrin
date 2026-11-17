### p3-all114-2 (embedded text: full; 114 nodes, 12 real)

| measure | result |
|---|---|
| note | a diagnostic, not one of the two methods: no embedding search; the one call chose from all the nodes, each shown by its name and Holds paragraph. The (a) rows are left out, and the (b) rows below are this diagnostic |
| (b) every expected node chosen | 58 of 60 (97%) (exactly the expected set and nothing else: 45) |
| (b) one-table questions: node chosen | 48 of 48 (100%) |
| (b) two-table questions: both chosen | 10 of 12 (83%) (one of the two: 2) |
| (b) answerable questions where it chose none | 0 |
| (b) answerable questions where it chose a decoy | 5 |
| (b) false returns on the 15 | 1 of 15 (7%) |
| (b) model calls, asked again, seconds | 75, 0, 90 |

Misses of (b):

- Q49 "What are we running for Brightline right now, and when is it due?" expects Job + Customer; chose Job, Material
- Q51 "Was Lucas on the clock on November 3?" expects Time_Punch + Employee; chose Time_Punch

False returns of (b):

- N03 "Why are quotes stalling lately, is it one person or the process?": chose Customer_RFQ, Employee
