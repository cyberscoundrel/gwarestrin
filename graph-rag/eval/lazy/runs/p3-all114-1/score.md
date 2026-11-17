### p3-all114-1 (embedded text: full; 114 nodes, 12 real)

| measure | result |
|---|---|
| note | a diagnostic, not one of the two methods: no embedding search; the one call chose from all the nodes, each shown by its name and Holds paragraph. The (a) rows are left out, and the (b) rows below are this diagnostic |
| (b) every expected node chosen | 58 of 60 (97%) (exactly the expected set and nothing else: 48) |
| (b) one-table questions: node chosen | 47 of 48 (98%) |
| (b) two-table questions: both chosen | 11 of 12 (92%) (one of the two: 1) |
| (b) answerable questions where it chose none | 1 |
| (b) answerable questions where it chose a decoy | 4 |
| (b) false returns on the 15 | 2 of 15 (13%) |
| (b) model calls, asked again, seconds | 76, 1, 151 |

Misses of (b):

- Q27 "Whose part is BL-BLANK-100?" expects Material; chose none
- Q51 "Was Lucas on the clock on November 3?" expects Time_Punch + Employee; chose Time_Punch

False returns of (b):

- N03 "Why are quotes stalling lately, is it one person or the process?": chose Customer_RFQ
- N04 "What was the thing from Tuesday that got sorted?": chose Maintenance
