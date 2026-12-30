# Part A: descent, offline

Chosen for the end-to-end runs, on the first 22 records only: **lookahead-text at 0.05** (8 settings tied on first-22 coverage before the tie-breaks). First 22: every expected class reached for 20 of 20 records, 14 classes reached and 17.5 calls a note. Held-out 46: 31 of 32, 11.46 classes, 15.57 calls.

## A: the hand tree (19 classes), the decision model

19 classes, 3 levels deep, 0 scored on the name alone (no description). 1700 scores (0 failed), 25 a note. Median call 164 ms; cost per call $0.0000162; 0 needed more than one call; how the score was read: {"jev":1700}. Scores at or below 0.05: 567; at or above 0.95: 137; in between: 996.

| variant | threshold | first 22: every expected class reached | held-out 46: every expected class reached | held-out: expected classes reached, one by one | classes reached a note (first 22 / held-out) | table-backed classes reached (held-out) | scoring calls a note (first 22 / held-out) |
|---|--:|--:|--:|--:|--:|--:|--:|
| prune | 0.02 | 20 of 20 | 32 of 32 | 47 of 47 | 18.95 / 18.91 | 11.91 | 19 / 19 |
| prune | 0.05 | 20 of 20 | 31 of 32 | 46 of 47 | 14.14 / 11.98 | 5.76 | 18.09 / 16.76 |
| prune | 0.1 | 18 of 20 | 28 of 32 | 43 of 47 | 12.14 / 8.93 | 3.52 | 17.45 / 14.83 |
| prune | 0.25 | 18 of 20 | 27 of 32 | 40 of 47 | 9.73 / 6.65 | 2.11 | 16.45 / 13.33 |
| prune | 0.5 | 12 of 20 | 24 of 32 | 37 of 47 | 6.77 / 4.78 | 1.3 | 13.5 / 11.5 |
| prune | 0.75 | 10 of 20 | 19 of 32 | 31 of 47 | 4.73 / 2.76 | 0.8 | 11.27 / 8.59 |
| prune | 0.9 | 7 of 20 | 14 of 32 | 24 of 47 | 3.18 / 1.76 | 0.61 | 9.32 / 6.91 |
| lookahead-text | 0.02 | 20 of 20 | 32 of 32 | 47 of 47 | 18.95 / 18.91 | 11.91 | 19 / 19 |
| lookahead-text **(chosen)** | 0.05 | 20 of 20 | 31 of 32 | 46 of 47 | 14 / 11.46 | 5.65 | 17.5 / 15.57 |
| lookahead-text | 0.1 | 18 of 20 | 28 of 32 | 43 of 47 | 11.64 / 8.67 | 3.57 | 16.45 / 14 |
| lookahead-text | 0.25 | 18 of 20 | 27 of 32 | 40 of 47 | 9.18 / 6.28 | 2.15 | 14.95 / 12.11 |
| lookahead-text | 0.5 | 13 of 20 | 24 of 32 | 37 of 47 | 6.91 / 4.76 | 1.39 | 13.5 / 11.02 |
| lookahead-text | 0.75 | 11 of 20 | 20 of 32 | 33 of 47 | 5 / 2.91 | 0.91 | 11.64 / 8.35 |
| lookahead-text | 0.9 | 7 of 20 | 13 of 32 | 23 of 47 | 3.09 / 1.57 | 0.61 | 8.82 / 6.37 |
| lookahead-child | 0.02 | 20 of 20 | 32 of 32 | 47 of 47 | 18.95 / 18.91 | 11.91 | 19 / 19 |
| lookahead-child | 0.05 | 20 of 20 | 31 of 32 | 46 of 47 | 14.68 / 12.65 | 6.37 | 19 / 18.83 |
| lookahead-child | 0.1 | 18 of 20 | 29 of 32 | 44 of 47 | 12.68 / 9.72 | 4.15 | 18.86 / 18.41 |
| lookahead-child | 0.25 | 18 of 20 | 27 of 32 | 41 of 47 | 10.14 / 7.26 | 2.39 | 18.64 / 18.09 |
| lookahead-child | 0.5 | 13 of 20 | 24 of 32 | 37 of 47 | 7.27 / 5.22 | 1.39 | 18.05 / 17.72 |
| lookahead-child | 0.75 | 11 of 20 | 21 of 32 | 34 of 47 | 5.36 / 3.43 | 0.96 | 17.86 / 17.24 |
| lookahead-child | 0.9 | 7 of 20 | 17 of 32 | 28 of 47 | 3.91 / 2.35 | 0.74 | 17.55 / 17.11 |
| all | 0.02 | 20 of 20 | 32 of 32 | 47 of 47 | 18.95 / 18.91 | 11.91 | 19 / 19 |
| all | 0.05 | 20 of 20 | 31 of 32 | 46 of 47 | 14.41 / 12.39 | 6.17 | 19 / 19 |
| all | 0.1 | 18 of 20 | 29 of 32 | 44 of 47 | 12.41 / 9.5 | 4.02 | 19 / 19 |
| all | 0.25 | 18 of 20 | 27 of 32 | 41 of 47 | 9.95 / 7.11 | 2.41 | 19 / 19 |
| all | 0.5 | 13 of 20 | 24 of 32 | 37 of 47 | 7.09 / 5.04 | 1.39 | 19 / 19 |
| all | 0.75 | 11 of 20 | 21 of 32 | 34 of 47 | 5.14 / 3.2 | 1 | 19 / 19 |
| all | 0.9 | 7 of 20 | 18 of 32 | 29 of 47 | 3.64 / 2.11 | 0.78 | 19 / 19 |

## A2: run C-2's tree (32 classes), the decision model

32 classes, 4 levels deep, 6 scored on the name alone (no description). 2788 scores (0 failed), 41 a note. Median call 165 ms; cost per call $0.0000172; 0 needed more than one call; how the score was read: {"jev":2788}. Scores at or below 0.05: 1276; at or above 0.95: 65; in between: 1447.

| variant | threshold | first 22: every expected class reached | held-out 46: every expected class reached | held-out: expected classes reached, one by one | classes reached a note (first 22 / held-out) | table-backed classes reached (held-out) | scoring calls a note (first 22 / held-out) |
|---|--:|--:|--:|--:|--:|--:|--:|
| prune | 0.02 | 20 of 20 | 32 of 32 | 47 of 47 | 31 / 31.22 | 11.98 | 32 / 32 |
| prune | 0.05 | 19 of 20 | 31 of 32 | 46 of 47 | 17.86 / 14.87 | 4.7 | 30.14 / 28.35 |
| prune | 0.1 | 17 of 20 | 28 of 32 | 42 of 47 | 14.27 / 10.7 | 2.93 | 28.14 / 24.74 |
| prune | 0.25 | 12 of 20 | 23 of 32 | 37 of 47 | 9 / 6.04 | 1.67 | 20.5 / 16.54 |
| prune | 0.5 | 6 of 20 | 9 of 32 | 20 of 47 | 4.09 / 2.33 | 0.61 | 13 / 9.59 |
| prune | 0.75 | 0 of 20 | 0 of 32 | 4 of 47 | 0.27 / 0.37 | 0.09 | 4.82 / 5.11 |
| prune | 0.9 | 0 of 20 | 0 of 32 | 1 of 47 | 0 / 0.13 | 0.02 | 4 / 4.52 |
| lookahead-text | 0.02 | 20 of 20 | 32 of 32 | 47 of 47 | 31 / 31.22 | 11.98 | 32 / 32 |
| lookahead-text | 0.05 | 19 of 20 | 31 of 32 | 46 of 47 | 17.36 / 14.39 | 4.67 | 27 / 24.54 |
| lookahead-text | 0.1 | 17 of 20 | 27 of 32 | 42 of 47 | 14.36 / 10.3 | 2.8 | 25.32 / 21.07 |
| lookahead-text | 0.25 | 16 of 20 | 26 of 32 | 39 of 47 | 10.73 / 6.63 | 1.65 | 22.36 / 16.09 |
| lookahead-text | 0.5 | 14 of 20 | 22 of 32 | 35 of 47 | 7.77 / 4.02 | 1.22 | 18.82 / 12.39 |
| lookahead-text | 0.75 | 6 of 20 | 15 of 32 | 24 of 47 | 4.09 / 2.04 | 0.61 | 14.14 / 8.13 |
| lookahead-text | 0.9 | 2 of 20 | 4 of 32 | 7 of 47 | 1.68 / 0.8 | 0.17 | 9.55 / 6.15 |
| lookahead-child | 0.02 | 20 of 20 | 32 of 32 | 47 of 47 | 31 / 31.22 | 11.98 | 32 / 32 |
| lookahead-child | 0.05 | 19 of 20 | 31 of 32 | 46 of 47 | 19.18 / 16.59 | 5.22 | 31.95 / 31.85 |
| lookahead-child | 0.1 | 18 of 20 | 29 of 32 | 44 of 47 | 16.36 / 12.59 | 3.17 | 31.91 / 31.35 |
| lookahead-child | 0.25 | 17 of 20 | 26 of 32 | 40 of 47 | 12.95 / 9.04 | 1.91 | 31.32 / 30.41 |
| lookahead-child | 0.5 | 14 of 20 | 23 of 32 | 36 of 47 | 9.23 / 6.04 | 1.37 | 30.09 / 29.02 |
| lookahead-child | 0.75 | 8 of 20 | 16 of 32 | 25 of 47 | 5.82 / 2.83 | 0.65 | 28.32 / 26.5 |
| lookahead-child | 0.9 | 5 of 20 | 6 of 32 | 10 of 47 | 3.18 / 1.2 | 0.26 | 25.95 / 25 |
| all | 0.02 | 20 of 20 | 32 of 32 | 47 of 47 | 31 / 31.22 | 11.98 | 32 / 32 |
| all | 0.05 | 19 of 20 | 31 of 32 | 46 of 47 | 18.73 / 16.04 | 5.04 | 32 / 32 |
| all | 0.1 | 18 of 20 | 29 of 32 | 44 of 47 | 15.68 / 12.09 | 3.13 | 32 / 32 |
| all | 0.25 | 17 of 20 | 26 of 32 | 40 of 47 | 11.68 / 8.2 | 1.98 | 32 / 32 |
| all | 0.5 | 14 of 20 | 23 of 32 | 36 of 47 | 7.41 / 4.76 | 1.39 | 32 / 32 |
| all | 0.75 | 8 of 20 | 17 of 32 | 26 of 47 | 3.86 / 2.02 | 0.67 | 32 / 32 |
| all | 0.9 | 5 of 20 | 6 of 32 | 10 of 47 | 2.23 / 0.89 | 0.26 | 32 / 32 |

## comparison: the hand tree, GLM 5.3 Flash rating 0 to 10

19 classes, 3 levels deep, 0 scored on the name alone (no description). 1700 scores (0 failed), 25 a note. Median call 490 ms; cost per call $0.0000087; 0 needed more than one call; how the score was read: {"rating":1700}. Scores at or below 0: 798; at or above 10: 104; in between: 798.

| variant | threshold | first 22: every expected class reached | held-out 46: every expected class reached | held-out: expected classes reached, one by one | classes reached a note (first 22 / held-out) | table-backed classes reached (held-out) | scoring calls a note (first 22 / held-out) |
|---|--:|--:|--:|--:|--:|--:|--:|
| prune | 1 | 18 of 20 | 29 of 32 | 43 of 47 | 11 / 7.57 | 2.93 | 16.68 / 13.54 |
| prune | 2 | 17 of 20 | 28 of 32 | 42 of 47 | 9.95 / 6.63 | 2.46 | 15.86 / 12.63 |
| prune | 3 | 17 of 20 | 26 of 32 | 40 of 47 | 8.73 / 5.63 | 2.07 | 15.05 / 11.8 |
| prune | 4 | 17 of 20 | 26 of 32 | 40 of 47 | 8.14 / 5.22 | 1.89 | 14.45 / 11.24 |
| prune | 5 | 17 of 20 | 25 of 32 | 39 of 47 | 7.91 / 4.83 | 1.76 | 14.32 / 10.59 |
| prune | 6 | 15 of 20 | 25 of 32 | 39 of 47 | 7.18 / 4.46 | 1.59 | 13.23 / 10.26 |
| prune | 7 | 13 of 20 | 24 of 32 | 37 of 47 | 6.36 / 3.83 | 1.37 | 12.82 / 9.54 |
| prune | 8 | 10 of 20 | 19 of 32 | 32 of 47 | 4.41 / 2.43 | 0.85 | 10.45 / 7.98 |
| prune | 9 | 5 of 20 | 12 of 32 | 21 of 47 | 1.77 / 1.43 | 0.52 | 6.86 / 6.28 |
| lookahead-text | 1 | 19 of 20 | 29 of 32 | 44 of 47 | 10.68 / 7.63 | 2.87 | 15.59 / 13.48 |
| lookahead-text | 2 | 18 of 20 | 28 of 32 | 43 of 47 | 9.73 / 6.85 | 2.39 | 14.82 / 12.85 |
| lookahead-text | 3 | 17 of 20 | 28 of 32 | 43 of 47 | 8.82 / 6.09 | 2.09 | 14.32 / 12.28 |
| lookahead-text | 4 | 17 of 20 | 28 of 32 | 43 of 47 | 8.36 / 5.63 | 1.89 | 14.32 / 11.85 |
| lookahead-text | 5 | 17 of 20 | 27 of 32 | 42 of 47 | 7.95 / 5.48 | 1.85 | 13.86 / 11.61 |
| lookahead-text | 6 | 17 of 20 | 26 of 32 | 40 of 47 | 7.68 / 5.11 | 1.67 | 13.77 / 11.26 |
| lookahead-text | 7 | 16 of 20 | 26 of 32 | 40 of 47 | 6.86 / 4.35 | 1.46 | 13.27 / 10.35 |
| lookahead-text | 8 | 7 of 20 | 19 of 32 | 30 of 47 | 4.41 / 3.04 | 0.87 | 11 / 9.13 |
| lookahead-text | 9 | 3 of 20 | 10 of 32 | 19 of 47 | 2 / 1.24 | 0.43 | 7.41 / 6 |
| lookahead-child | 1 | 19 of 20 | 31 of 32 | 46 of 47 | 11.95 / 9.17 | 3.83 | 18.82 / 18.35 |
| lookahead-child | 2 | 18 of 20 | 30 of 32 | 45 of 47 | 11.09 / 8.37 | 3.3 | 18.73 / 18.17 |
| lookahead-child | 3 | 18 of 20 | 29 of 32 | 44 of 47 | 9.95 / 7.33 | 2.7 | 18.68 / 18.11 |
| lookahead-child | 4 | 18 of 20 | 29 of 32 | 44 of 47 | 9.27 / 6.46 | 2.28 | 18.55 / 17.85 |
| lookahead-child | 5 | 18 of 20 | 29 of 32 | 44 of 47 | 8.86 / 6.3 | 2.24 | 18.5 / 17.78 |
| lookahead-child | 6 | 17 of 20 | 29 of 32 | 44 of 47 | 8.32 / 6.09 | 2.11 | 18.41 / 17.78 |
| lookahead-child | 7 | 17 of 20 | 27 of 32 | 42 of 47 | 7.64 / 5.33 | 1.8 | 18.41 / 17.63 |
| lookahead-child | 8 | 11 of 20 | 24 of 32 | 38 of 47 | 6.05 / 3.85 | 1.13 | 18.18 / 17.33 |
| lookahead-child | 9 | 6 of 20 | 17 of 32 | 29 of 47 | 3.09 / 2.57 | 0.78 | 17.5 / 17.13 |
| all | 1 | 19 of 20 | 32 of 32 | 47 of 47 | 11.55 / 8.61 | 3.74 | 19 / 19 |
| all | 2 | 18 of 20 | 31 of 32 | 46 of 47 | 10.64 / 7.74 | 3.2 | 19 / 19 |
| all | 3 | 18 of 20 | 29 of 32 | 44 of 47 | 9.45 / 6.65 | 2.65 | 19 / 19 |
| all | 4 | 18 of 20 | 29 of 32 | 44 of 47 | 8.82 / 6 | 2.3 | 19 / 19 |
| all | 5 | 18 of 20 | 29 of 32 | 44 of 47 | 8.5 / 5.74 | 2.26 | 19 / 19 |
| all | 6 | 17 of 20 | 29 of 32 | 44 of 47 | 7.91 / 5.43 | 2.11 | 19 / 19 |
| all | 7 | 17 of 20 | 28 of 32 | 43 of 47 | 7.14 / 4.76 | 1.85 | 19 / 19 |
| all | 8 | 11 of 20 | 25 of 32 | 39 of 47 | 5.32 / 3.33 | 1.22 | 19 / 19 |
| all | 9 | 6 of 20 | 18 of 32 | 30 of 47 | 2.55 / 2.07 | 0.8 | 19 / 19 |

## comparison: the hand tree, GLM 5.3 Flash P(yes)

19 classes, 3 levels deep, 0 scored on the name alone (no description). 1700 scores (0 failed), 25 a note. Median call 585 ms; cost per call $0.0000106; 465 needed more than one call; how the score was read: {"logprob":1655,"word":45}. Scores at or below 0.05: 989; at or above 0.95: 638; in between: 73.

| variant | threshold | first 22: every expected class reached | held-out 46: every expected class reached | held-out: expected classes reached, one by one | classes reached a note (first 22 / held-out) | table-backed classes reached (held-out) | scoring calls a note (first 22 / held-out) |
|---|--:|--:|--:|--:|--:|--:|--:|
| prune | 0.02 | 16 of 20 | 27 of 32 | 41 of 47 | 7.91 / 6.04 | 2.24 | 14.05 / 12.09 |
| prune | 0.05 | 16 of 20 | 27 of 32 | 41 of 47 | 7.82 / 5.72 | 2.02 | 14 / 11.8 |
| prune | 0.1 | 16 of 20 | 27 of 32 | 41 of 47 | 7.73 / 5.59 | 1.98 | 13.86 / 11.67 |
| prune | 0.25 | 16 of 20 | 27 of 32 | 41 of 47 | 7.5 / 5.52 | 1.96 | 13.86 / 11.54 |
| prune | 0.5 | 16 of 20 | 27 of 32 | 41 of 47 | 7.45 / 5.41 | 1.89 | 13.86 / 11.46 |
| prune | 0.75 | 16 of 20 | 27 of 32 | 41 of 47 | 7.41 / 5.41 | 1.89 | 13.86 / 11.46 |
| prune | 0.9 | 15 of 20 | 27 of 32 | 41 of 47 | 6.91 / 5.28 | 1.83 | 13.14 / 11.3 |
| lookahead-text | 0.02 | 17 of 20 | 29 of 32 | 43 of 47 | 8.45 / 6.41 | 2.3 | 14.59 / 12.41 |
| lookahead-text | 0.05 | 17 of 20 | 29 of 32 | 43 of 47 | 8.36 / 6.11 | 2.09 | 14.5 / 12.17 |
| lookahead-text | 0.1 | 17 of 20 | 29 of 32 | 43 of 47 | 8.32 / 6 | 2.07 | 14.5 / 12 |
| lookahead-text | 0.25 | 17 of 20 | 29 of 32 | 43 of 47 | 8.05 / 5.93 | 2.02 | 14.36 / 11.93 |
| lookahead-text | 0.5 | 17 of 20 | 29 of 32 | 43 of 47 | 8 / 5.87 | 1.98 | 14.36 / 11.87 |
| lookahead-text | 0.75 | 17 of 20 | 29 of 32 | 43 of 47 | 7.95 / 5.87 | 1.98 | 14.36 / 11.87 |
| lookahead-text | 0.9 | 17 of 20 | 29 of 32 | 43 of 47 | 7.91 / 5.54 | 1.89 | 14.27 / 11.46 |
| lookahead-child | 0.02 | 18 of 20 | 29 of 32 | 44 of 47 | 9.09 / 7.65 | 2.74 | 18.45 / 18.15 |
| lookahead-child | 0.05 | 18 of 20 | 29 of 32 | 44 of 47 | 8.86 / 7 | 2.37 | 18.41 / 18.07 |
| lookahead-child | 0.1 | 18 of 20 | 29 of 32 | 44 of 47 | 8.77 / 6.76 | 2.26 | 18.41 / 18.02 |
| lookahead-child | 0.25 | 18 of 20 | 29 of 32 | 44 of 47 | 8.55 / 6.67 | 2.22 | 18.41 / 17.98 |
| lookahead-child | 0.5 | 18 of 20 | 29 of 32 | 44 of 47 | 8.5 / 6.57 | 2.15 | 18.41 / 17.89 |
| lookahead-child | 0.75 | 18 of 20 | 29 of 32 | 44 of 47 | 8.45 / 6.43 | 2.13 | 18.41 / 17.87 |
| lookahead-child | 0.9 | 18 of 20 | 29 of 32 | 44 of 47 | 8.45 / 6.35 | 2.09 | 18.41 / 17.85 |
| all | 0.02 | 18 of 20 | 29 of 32 | 44 of 47 | 8.64 / 7.04 | 2.8 | 19 / 19 |
| all | 0.05 | 18 of 20 | 29 of 32 | 44 of 47 | 8.45 / 6.54 | 2.43 | 19 / 19 |
| all | 0.1 | 18 of 20 | 29 of 32 | 44 of 47 | 8.36 / 6.35 | 2.33 | 19 / 19 |
| all | 0.25 | 18 of 20 | 29 of 32 | 44 of 47 | 8.14 / 6.24 | 2.26 | 19 / 19 |
| all | 0.5 | 18 of 20 | 29 of 32 | 44 of 47 | 8.09 / 6.13 | 2.2 | 19 / 19 |
| all | 0.75 | 18 of 20 | 29 of 32 | 44 of 47 | 8.05 / 6.07 | 2.17 | 19 / 19 |
| all | 0.9 | 18 of 20 | 29 of 32 | 44 of 47 | 7.86 / 5.96 | 2.13 | 19 / 19 |

## The chosen setting's misses

First 22:

- none

Held-out 46:

- ux-aq07: Vendor

## The chosen variant and threshold on each arm

| arm | first 22 | held-out 46 | held-out, one by one | classes reached (held-out) | calls a note (held-out) | call time a note, summed (held-out) | cost a note (held-out) |
|---|--:|--:|--:|--:|--:|--:|--:|
| A: the hand tree (19 classes), the decision model | 20 of 20 | 31 of 32 | 46 of 47 | 11.46 | 15.57 | 2597 ms | $0.000253 |
| A2: run C-2's tree (32 classes), the decision model | 19 of 20 | 31 of 32 | 46 of 47 | 14.39 | 24.54 | 4114 ms | $0.000434 |
| comparison: the hand tree, GLM 5.3 Flash P(yes) | 17 of 20 | 29 of 32 | 43 of 47 | 6.11 | 12.17 | 10934 ms | $0.000137 |

## Compact: the held-out 46 records at three thresholds

Each cell: records with every expected class reached (of those with a key); classes reached a note; scoring calls a note.

| A: the hand tree (19 classes), the decision model | at 0.05 | at 0.25 | at 0.5 |
|---|--:|--:|--:|
| prune | 31 of 32; 11.98; 16.76 | 27 of 32; 6.65; 13.33 | 24 of 32; 4.78; 11.5 |
| lookahead-text | 31 of 32; 11.46; 15.57 | 27 of 32; 6.28; 12.11 | 24 of 32; 4.76; 11.02 |
| lookahead-child | 31 of 32; 12.65; 18.83 | 27 of 32; 7.26; 18.09 | 24 of 32; 5.22; 17.72 |
| all | 31 of 32; 12.39; 19 | 27 of 32; 7.11; 19 | 24 of 32; 5.04; 19 |

| A2: run C-2's tree (32 classes), the decision model | at 0.05 | at 0.25 | at 0.5 |
|---|--:|--:|--:|
| prune | 31 of 32; 14.87; 28.35 | 23 of 32; 6.04; 16.54 | 9 of 32; 2.33; 9.59 |
| lookahead-text | 31 of 32; 14.39; 24.54 | 26 of 32; 6.63; 16.09 | 22 of 32; 4.02; 12.39 |
| lookahead-child | 31 of 32; 16.59; 31.85 | 26 of 32; 9.04; 30.41 | 23 of 32; 6.04; 29.02 |
| all | 31 of 32; 16.04; 32 | 26 of 32; 8.2; 32 | 23 of 32; 4.76; 32 |

| comparison: the hand tree, GLM 5.3 Flash rating 0 to 10 | at 1 | at 5 | at 8 |
|---|--:|--:|--:|
| prune | 29 of 32; 7.57; 13.54 | 25 of 32; 4.83; 10.59 | 19 of 32; 2.43; 7.98 |
| lookahead-text | 29 of 32; 7.63; 13.48 | 27 of 32; 5.48; 11.61 | 19 of 32; 3.04; 9.13 |
| lookahead-child | 31 of 32; 9.17; 18.35 | 29 of 32; 6.3; 17.78 | 24 of 32; 3.85; 17.33 |
| all | 32 of 32; 8.61; 19 | 29 of 32; 5.74; 19 | 25 of 32; 3.33; 19 |

| comparison: the hand tree, GLM 5.3 Flash P(yes) | at 0.05 | at 0.25 | at 0.5 |
|---|--:|--:|--:|
| prune | 27 of 32; 5.72; 11.8 | 27 of 32; 5.52; 11.54 | 27 of 32; 5.41; 11.46 |
| lookahead-text | 29 of 32; 6.11; 12.17 | 29 of 32; 5.93; 11.93 | 29 of 32; 5.87; 11.87 |
| lookahead-child | 29 of 32; 7; 18.07 | 29 of 32; 6.67; 17.98 | 29 of 32; 6.57; 17.89 |
| all | 29 of 32; 6.54; 19 | 29 of 32; 6.24; 19 | 29 of 32; 6.13; 19 |

## What each arm's scoring cost

| arm | scores | median call | cost a call | all scores | wall seconds (side by side) |
|---|--:|--:|--:|--:|--:|
| A: the hand tree (19 classes), the decision model | 1700 | 164 ms | $0.0000162 | $0.0276 | 24 |
| A2: run C-2's tree (32 classes), the decision model | 2788 | 165 ms | $0.0000172 | $0.0479 | 39 |
| comparison: the hand tree, GLM 5.3 Flash rating 0 to 10 | 1700 | 490 ms | $0.0000087 | $0.0147 | 65 |
| comparison: the hand tree, GLM 5.3 Flash P(yes) | 1700 | 585 ms | $0.0000106 | $0.0181 | 95 |

