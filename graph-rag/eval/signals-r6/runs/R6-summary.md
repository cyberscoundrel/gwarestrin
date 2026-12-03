# The sixth round: a seeded graph, the search under load

## Round six's measures

| | plain-1 | plain-2 | jev-1 | jev-2 | full-1 | full-2 | guard-off-1 (round five, unseeded) | guard-off-2 (round five, unseeded) |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| Arm; nodes seeded | plain; 410 | plain; 410 | jev; 410 | jev; 410 | full; 410 | full; 410 | (round five); 0 | (round five); 0 |
| **1.** Expected links made, of 82 (the five name-only ones counted) | 67 | 71 | 70 | 66 | 74 | 69 | 69 | 69 |
| Links to a wrong row (of them to a seeded node) | 8 (8) | 8 (8) | 2 (2) | 7 (7) | 1 (1) | 8 (8) | 2 (0) | 3 (0) |
| Links to a seeded node the key does not expect for the note (of them in a table the note expects) | 29 (8) | 27 (8) | 23 (2) | 27 (7) | 23 (1) | 29 (8) | 0 (0) | 0 (0) |
| Duplicates (a worker's node for a row an older node stands for; of them of a seeded node) | 3 (3) | 1 (1) | 2 (2) | 1 (1) | 1 (1) | 1 (1) | 0 (0) | 0 (0) |
| Nodes the worker made; unwanted (by ruling); unlabelled | 54; 14; 23 | 61; 15; 31 | 45; 12; 19 | 49; 15; 18 | 39; 14; 11 | 41; 13; 15 | 93; 17; 21 | 96; 19; 22 |
| **2.** Expected links to an existing node, (a) in context (an example; for full and round four, the candidate list): links; linked / a new node instead / neither | 11; 11 / 0 / 0 | 12; 12 / 0 / 0 | 15; 15 / 0 / 0 | 11; 11 / 0 / 0 | 77; 69 / 0 / 8 | 77; 64 / 0 / 13 | 28; 26 / 0 / 2 | 29; 26 / 0 / 3 |
| **2.** Expected links to an existing node, (b) returned by a search or a list: links; linked / a new node instead / neither | 64; 50 / 1 / 13 | 63; 52 / 1 / 10 | 61; 48 / 1 / 12 | 63; 49 / 1 / 13 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 6; 3 / 0 / 3 | 5; 5 / 0 / 0 |
| **2.** Expected links to an existing node, (c) never shown: links; linked / a new node instead / neither | 2; 0 / 0 / 2 | 2; 1 / 0 / 1 | 1; 1 / 0 / 0 | 3; 0 / 0 / 3 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 |
| Searches that gathered the right node (its first 30 by code) | 80 | 86 | 91 | 84 | - | - | 0 | 0 |
| plain order: first / top 3 / top 10 / left out of the 10 | 59 / 77 / 80 / 0 | 60 / 80 / 86 / 0 | 67 / 84 / 91 / 0 | 62 / 76 / 84 / 0 | - | - | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 |
| jev order: first / top 3 / top 10 / left out of the 10 | 65 / 78 / 80 / 0 | 69 / 86 / 86 / 0 | 70 / 90 / 91 / 0 | 65 / 83 / 84 / 0 | - | - | - | - |
| **3.** graph_search_instances a note: median; largest; notes with none; in all | 2; 8; 1; 193 | 3; 7; 0; 207 | 3; 12; 1; 209 | 3; 9; 2; 195 | - | - | 2; 5; 3; 149 | 2; 7; 4; 156 |
| **3.** graph_list_instances a note: median; largest; notes with none; in all | 0; 3; 56; 21 | 0; 3; 59; 18 | 0; 4; 53; 28 | 0; 3; 56; 19 | - | - | 0; 4; 45; 32 | 0; 3; 50; 26 |
| **3.** graph_get_instance a note: median; largest; notes with none; in all | 0; 4; 53; 28 | 0; 3; 52; 27 | 0; 5; 47; 48 | 0; 3; 47; 37 | - | - | 0; 2; 59; 13 | 0; 3; 66; 4 |
| Notes with none of the three calls | 1 | 0 | 1 | 2 | - | - | 2 | 4 |
| New nodes made with no search for that name before it | 0 of 54 | 3 of 61 | 1 of 45 | 0 of 49 | - | - | 4 of 93 | 6 of 96 |
| **4.** Pool a note: median; largest | 417; 452 | 420; 463 | 421; 447 | 418; 451 | 418; 442 | 420; 442 | 47; 92 | 50; 94 |
| Pool, median by thirds | 418 / 340 / 369 | 420 / 428 / 376 | 418 / 423 / 438 | 418 / 425 / 367 | 418 / 423 / 354 | 418 / 422 / 431 | 23 / 46 / 76 | 23 / 48 / 82 |
| Example instances shown a note: median; largest | 10; 10 | 10; 10 | 10; 10 | 10; 10 | (every candidate shown) | (every candidate shown) | 22; 38 | 22; 39 |
| Worker's first message, characters, median by thirds | 3706 / 3777 / 3840 | 3747 / 3883 / 3893 | 3840 / 3756 / 3826 | 3879 / 3621 / 3892 | 54173 / 55858 / 50378 | 54071 / 55821 / 59121 | 5096 / 6501 / 7317 | 4895 / 6013 / 7084 |
| Worker turns a note: median; largest | 4; 11 | 4; 9 | 4; 11 | 4; 9 | 2; 4 | 2; 5 | 4; 7 | 4; 8 |
| Worker turns, median by thirds | 4 / 4 / 4 | 4 / 5 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 2 / 2 / 2 | 2 / 2 / 3 | 4 / 4 / 4 | 4 / 4 / 4 |
| Worker input tokens a note, summed over its requests: median; largest | 12638; 47161 | 12995; 38240 | 12423; 50685 | 13066; 33641 | 38618; 77823 | 37546; 101838 | 16146; 27105 | 14177; 32871 |
| the same, median by thirds | 10525 / 13633 / 13312 | 11986 / 16112 / 12995 | 12423 / 13521 / 11571 | 11861 / 13528 / 13066 | 36752 / 38224 / 40831 | 36451 / 37348 / 40811 | 13462 / 16820 / 17498 | 13508 / 14322 / 17596 |
| Largest single worker request a note, input tokens: median; largest | 3372; 6541 | 3392; 5889 | 3396; 6052 | 3292; 5894 | 18302; 20636 | 18325; 20473 | 3946; 5497 | 3730; 5370 |
| the same, median by thirds | 3243 / 3724 / 3232 | 3231 / 3570 / 3241 | 3358 / 3838 / 3163 | 3193 / 3539 / 3281 | 18302 / 18868 / 17113 | 18232 / 18734 / 19840 | 3523 / 3813 / 4281 | 3504 / 3856 / 4280 |
| Seconds a note, descent: mean (median) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 21.5 (14.2) | 32.1 (18.7) | 26.1 (17.3) | 24.1 (13.6) | 18.4 (9.2) | 16.1 (12.3) | 29.9 (18.2) | 24.9 (18.7) |
| Seconds a note, flagging: mean (median) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.2 (0.3) | 0.2 (0.3) |
| Seconds a note, caller: mean (median) | 23.1 (15.3) | 30.2 (17.6) | 20.1 (12.3) | 22.9 (12.4) | 23.9 (13.9) | 23.8 (12.8) | 27.2 (15.5) | 20.6 (14.8) |
| Seconds a note, whole note: mean (median) | 45.5 (32) | 63.2 (51.7) | 47.1 (35) | 47.8 (34.1) | 43.1 (28.1) | 40.8 (26) | 58 (39) | 46.5 (37.4) |
| Seconds a note, Jev ranking (inside the worker's): mean (median) | 0.5 (0.4) | 0.5 (0.5) | 0.5 (0.5) | 0.5 (0.4) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Seconds a note, the worker without the ranking: mean (median) | 21.1 (13.9) | 31.6 (18.4) | 25.7 (16.8) | 23.6 (13) | 18.4 (9.2) | 16.1 (12.3) | 29.9 (18.2) | 24.9 (18.7) |
| Jev ranking calls a note; searches whose ranking failed | 7.1; 0 | 8.2; 0 | 8.3; 0 | 7.1; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker requests that failed (for length or otherwise) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **5.** New nodes with a row: right oracle / a wrong one only / none | 6 / 0 / 0 of 6 | 4 / 0 / 0 of 4 | 3 / 0 / 0 of 3 | 5 / 0 / 0 of 5 | 2 / 0 / 0 of 2 | 2 / 0 / 0 of 2 | 43 / 1 / 0 of 44 | 42 / 1 / 0 of 43 |
| **6.** Worker calls refused by code; malformed; out of turns | 2; 0; 0 | 8; 0; 0 | 1; 0; 0 | 2; 0; 0 | 0; 0; 0 | 4; 0; 0 | 3; 0; 0 | 7; 0; 0 |
| Notes where the worker made no call | 0 | 0 | 0 | 0 | 2 | 2 | 0 | 0 |
| Spend: Jev reported (of it the ranking); GLM at list price | $0.0305 ($0.0105); $0.1505 | $0.0326 ($0.0122); $0.1641 | $0.0323 ($0.0124); $0.1452 | $0.0308 ($0.0106); $0.144 | $0.0192 ($0); $0.2156 | $0.0195 ($0); $0.2079 | $0.0222 ($0); $0.1624 | $0.0222 ($0); $0.1373 |

## Round four's measures, counted the same way

| | plain-1 | plain-2 | jev-1 | jev-2 | full-1 | full-2 | guard-off-1 (round five, unseeded) | guard-off-2 (round five, unseeded) |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| Tree; evidence rule applied | hand; one | hand; one | hand; one | hand; one | hand; one | hand; one | hand; one | hand; one |
| Expected links made, of 82 | 67 | 71 | 70 | 66 | 74 | 69 | 69 | 69 |
| of them the name-only expectations met, of the five | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 |
| Links to a wrong row; two nodes for one row | 8; 0 | 8; 0 | 2; 0 | 7; 0 | 1; 0 | 8; 0 | 2; 0 | 3; 0 |
| Nodes made; unwanted; unlabelled | 54; 14; 23 | 61; 15; 31 | 45; 12; 19 | 49; 15; 18 | 39; 14; 11 | 41; 13; 15 | 93; 17; 21 | 96; 19; 22 |
| New nodes with a row: flagged to the right oracle / to a wrong one only / to none | 6 / 0 / 0 of 6 | 4 / 0 / 0 of 4 | 3 / 0 / 0 of 3 | 5 / 0 / 0 of 5 | 2 / 0 / 0 of 2 | 2 / 0 / 0 of 2 | 43 / 1 / 0 of 44 | 42 / 1 / 0 of 43 |
| the same, decided by class evidence | 5 / 0 / 0 | 4 / 0 / 0 | 3 / 0 / 0 | 5 / 0 / 0 | 2 / 0 / 0 | 2 / 0 / 0 | 26 / 1 / 0 | 27 / 1 / 0 |
| the same, decided by the score | 1 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 17 / 0 / 0 | 15 / 0 / 0 |
| Wrong-oracle relationships on those nodes; right with a wrong one too | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 1; 0 | 1; 0 |
| Jev scoring calls a note the applied setting needed; made in all (the rest are for the other setting) | 1.2; 1.2 | 1.5; 1.5 | 1; 1 | 1.3; 1.3 | 0.7; 0.7 | 0.9; 0.9 | 2.4; 2.4 | 2.5; 2.5 |
| Paired: new nodes; class evidence pointing to more than one oracle; where the two settings differ | 54; 0; 0 | 61; 0; 0 | 45; 0; 0 | 49; 0; 0 | 39; 0; 0 | 41; 0; 0 | 93; 4; 0 | 96; 6; 0 |
| Paired, nodes with a row: exactly right under r3 / under one | 6 / 6 of 6 | 4 / 4 of 4 | 3 / 3 of 3 | 5 / 5 of 5 | 2 / 2 of 2 | 2 / 2 of 2 | 43 / 43 of 44 | 42 / 42 of 43 |
| Paired, nodes with a row where they differ: only r3 right / only one right / neither | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 |
| Nodes with a row under an accepted class | 412 of 413 | 413 of 413 | 411 of 411 | 414 of 414 | 411 of 411 | 410 of 410 | 42 of 44 | 41 of 43 |
| Nodes sitting at a root: all nodes; nodes with a row | 10 of 461; 0 of 413 | 17 of 470; 0 of 413 | 15 of 453; 0 of 411 | 18 of 458; 0 of 414 | 8 of 448; 0 of 411 | 12 of 449; 0 of 410 | 18 of 93; 0 of 44 | 11 of 96; 0 of 43 |
| Classes a node; nodes with more than one class | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 |
| Candidate classes shown a note: median; largest | 13; 18 | 13; 18 | 13; 18 | 13; 18 | 13; 18 | 12; 18 | 13; 18 | 13; 18 |
| Candidate instances shown a note: median; largest | 417; 452 | 420; 463 | 421; 447 | 418; 451 | 418; 442 | 420; 442 | 47; 92 | 50; 94 |
| Candidate instances, median in the first / middle / last third of the notes | 418 / 340 / 369 | 420 / 428 / 376 | 418 / 423 / 438 | 418 / 425 / 367 | 418 / 423 / 354 | 418 / 422 / 431 | 23 / 46 / 76 | 23 / 48 / 82 |
| Worker input tokens a note: median; largest; mean | 12638; 47161; 14165 | 12995; 38240; 14143 | 12423; 50685; 14148 | 13066; 33641; 13825 | 38618; 77823; 38616 | 37546; 101838; 39720 | 16146; 27105; 16010 | 14177; 32871; 15227 |
| Worker input tokens, median in the first / middle / last third | 10525 / 13633 / 13312 | 11986 / 16112 / 12995 | 12423 / 13521 / 11571 | 11861 / 13528 / 13066 | 36752 / 38224 / 40831 | 36451 / 37348 / 40811 | 13462 / 16820 / 17498 | 13508 / 14322 / 17596 |
| Seconds a note, descent: mean (median) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 21.5 (14.2) | 32.1 (18.7) | 26.1 (17.3) | 24.1 (13.6) | 18.4 (9.2) | 16.1 (12.3) | 29.9 (18.2) | 24.9 (18.7) |
| Seconds a note, flagging: mean (median) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.2 (0.3) | 0.2 (0.3) |
| Seconds a note, caller: mean (median) | 23.1 (15.3) | 30.2 (17.6) | 20.1 (12.3) | 22.9 (12.4) | 23.9 (13.9) | 23.8 (12.8) | 27.2 (15.5) | 20.6 (14.8) |
| Seconds a note, whole note: mean (median) | 45.5 (32) | 63.2 (51.7) | 47.1 (35) | 47.8 (34.1) | 43.1 (28.1) | 40.8 (26) | 58 (39) | 46.5 (37.4) |
| Worker calls the code refused; malformed; out of turns | 2; 0; 0 | 8; 0; 0 | 1; 0; 0 | 2; 0; 0 | 0; 0; 0 | 4; 0; 0 | 3; 0; 0 | 7; 0; 0 |
| Notes where the worker made no call | 0 | 0 | 0 | 0 | 2 | 2 | 0 | 0 |
| Caller calls refused: on the sources; on the graph | 19; 3 | 12; 2 | 11; 1 | 14; 2 | 21; 1 | 8; 1 | 19; 3 | 5; 0 |
| Receipts posted; keys set by a receipt; unattached at the end | 17; 0; 2 | 19; 0; 2 | 17; 0; 1 | 19; 0; 1 | 19; 0; 4 | 18; 0; 2 | 22; 0; 2 | 14; 0; 1 |
| Relationships between instances stated | 80 | 89 | 71 | 78 | 66 | 63 | 76 | 82 |

## Every measure of the earlier rounds, counted the same way

Hand rulings behind the labels and the "names the row" counts: 67 (57 from the lazy probe, 10 written for this probe before any run). A link itself is counted by resolved key alone.

| | plain-1 | plain-2 | jev-1 | jev-2 | full-1 | full-2 | guard-off-1 (round five, unseeded) | guard-off-2 (round five, unseeded) |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| Records; run finished | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes |
| Expected links made (by resolved key) | 67 of 82 | 71 of 82 | 70 of 82 | 66 of 82 | 74 of 82 | 69 of 82 | 69 of 82 | 69 of 82 |
| the first 22 notes | 28 of 31 | 28 of 31 | 28 of 31 | 28 of 31 | 30 of 31 | 29 of 31 | 28 of 31 | 27 of 31 |
| of them resting on a relationship a signal made, not the scoring (an addition) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| of them resting on a key that came from a write receipt | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Expected links with the right oracle relationship, the node naming the row, and no resolved key | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| Expected links whose node names the row but has no relationship to the right oracle | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Expected links whose node names more than one row | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Expected links missing altogether | 15 | 11 | 12 | 16 | 8 | 13 | 13 | 12 |
| Links to a wrong row | 8 | 8 | 2 | 7 | 1 | 8 | 2 | 3 |
| Links the key forbids | 4 | 3 | 1 | 4 | 0 | 4 | 0 | 0 |
| Nodes made; merged on identity; at the end | 54; 3; 461 | 61; 1; 470 | 45; 2; 453 | 49; 1; 458 | 39; 1; 448 | 41; 2; 449 | 93; 0; 93 | 96; 0; 96 |
| At the end: with a resolved key / likely only / no relationship to an oracle | 413 / 21 / 27 | 413 / 24 / 33 | 411 / 19 / 23 | 414 / 15 / 29 | 411 / 21 / 16 | 410 / 20 / 19 | 43 / 24 / 26 | 42 / 26 / 28 |
| By label: has a row / valid without one / unwanted / names more than one row / unlabelled | 3 / 11 / 14 / 0 / 23 | 3 / 11 / 15 / 0 / 31 | 1 / 11 / 12 / 0 / 19 | 4 / 11 / 15 / 0 / 18 | 1 / 11 / 14 / 1 / 11 | 1 / 11 / 13 / 0 / 15 | 44 / 11 / 17 / 0 / 21 | 43 / 11 / 19 / 1 / 22 |
| Two nodes for one row (by key or by name) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Two nodes with one resolved key | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Resolved keys that are no row; key and name disagree; key shares no word with the name | 0; 32; 0 | 0; 32; 0 | 0; 32; 0 | 0; 32; 0 | 0; 32; 0 | 0; 32; 0 | 1; 0; 0 | 0; 0; 0 |
| Deepest-class violations rejected; nodes with more than one class | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Nodes that have a row: at the class of their row (or its grown counterpart) / under a grown subclass of it / at a class above it / under another class | 412 / 0 / 0 / 1 | 413 / 0 / 0 / 0 | 411 / 0 / 0 / 0 | 414 / 0 / 0 / 0 | 411 / 0 / 0 / 0 | 410 / 0 / 0 / 0 | 42 / 0 / 0 / 2 | 41 / 0 / 0 / 2 |
| Relationships between instances stated; refused; notes that state one; distinct pairs | 80; 2; 48; 77 | 89; 5; 52; 88 | 71; 1; 44; 69 | 78; 2; 49; 78 | 66; 0; 43; 63 | 63; 4; 46; 59 | 76; 3; 49; 75 | 82; 7; 53; 81 |
| Distinct phrases; dependencies | 68; 15 | 77; 13 | 62; 11 | 64; 14 | 59; 12 | 55; 14 | 63; 19 | 69; 16 |
| Both ends have a resolved key: agrees with the source (of those, through a third table) / contradicts it / its column is empty / a third table could hold it and has no such row / the source cannot hold it | 19 (3) / 2 / 1 / 7 / 6 of 35 | 16 (1) / 1 / 1 / 6 / 4 of 28 | 22 (5) / 3 / 0 / 8 / 6 of 39 | 22 (4) / 0 / 1 / 7 / 8 of 38 | 22 (4) / 1 / 0 / 8 / 5 of 36 | 23 (3) / 1 / 0 / 9 / 5 of 38 | 14 (3) / 2 / 1 / 7 / 4 of 28 | 20 (4) / 2 / 0 / 5 / 4 of 31 |
| Relationships not judged (an end has no resolved key); with an unwanted node at an end | 45; 13 | 61; 14 | 32; 10 | 40; 10 | 30; 12 | 25; 8 | 48; 13 | 51; 17 |
| Sideways hop: instances brought in; notes with one; used by the worker; notes where one was used | 289; 27; 0; 0 | 336; 26; 0; 0 | 229; 22; 0; 0 | 316; 25; 0; 0 | 250; 26; 0; 0 | 252; 24; 0; 0 | 286; 23; 0; 0 | 294; 25; 0; 0 |
| Subclass requests; admitted / use an existing class / refused by the agent / refused by code (of those, the name was already a class) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) |
| Instances moved down on admission | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Classes at the start; at the end; deepest level | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 |
| Grown classes with one instance or none; all classes with one instance or none | 0 of 0; 3 | 0 of 0; 2 | 0 of 0; 4 | 0 of 0; 2 | 0 of 0; 4 | 0 of 0; 3 | 0 of 0; 7 | 0 of 0; 6 |
| Hand classes with a grown counterpart; grown classes with no counterpart; hand classes with two or more | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 |
| Descent: classes reached a note (mean) | 12.2 | 12.2 | 12.4 | 12.3 | 12.3 | 12.3 | 12.4 | 12.3 |
| Keys from a read signal; from a write receipt | 3; 0 | 3; 0 | 1; 0 | 4; 0 | 1; 0 | 1; 0 | 44; 0 | 42; 0 |
| Oracle scoring: new nodes; scorings skipped (node matched an existing instance) | 54; 96 | 61; 99 | 45; 91 | 49; 94 | 39; 98 | 41; 98 | 93; 50 | 96; 49 |
| New nodes decided by class evidence (no call) / by the decision model | 26 / 28 | 28 / 33 | 22 / 23 | 20 / 29 | 23 / 16 | 21 / 20 | 39 / 54 | 39 / 57 |
| Oracle relationships by maker: class evidence / the decision model / a signal (an addition) | 26 / 1 / 0 | 28 / 0 / 0 | 22 / 0 / 0 | 20 / 0 / 0 | 23 / 0 / 0 | 21 / 1 / 1 | 39 / 28 / 2 | 39 / 29 / 1 |
| New nodes with no row that got related: valid without a row / unwanted | 10 of 11 / 9 of 14 | 10 of 11 / 9 of 15 | 10 of 11 / 6 of 12 | 10 of 11 / 4 of 15 | 10 of 11 / 9 of 14 | 10 of 11 / 8 of 13 | 10 of 11 / 10 of 17 | 10 of 11 / 13 of 19 |
| Decision-model scoring calls a note | 1.2 | 1.5 | 1 | 1.3 | 0.7 | 0.9 | 2.4 | 2.5 |
| New nodes that have a row: the right oracle related / not related | 6 / 0 of 6 | 4 / 0 of 4 | 3 / 0 of 3 | 5 / 0 of 5 | 2 / 0 of 2 | 2 / 0 of 2 | 43 / 1 of 44 | 42 / 1 of 43 |
| of those, tied to their row by the caller afterwards: the related / the not related | 6 of 6 / 0 of 0 | 4 of 4 / 0 of 0 | 3 of 3 / 0 of 0 | 5 of 5 / 0 of 0 | 2 of 2 / 0 of 0 | 2 of 2 / 0 of 0 | 42 of 43 / 1 of 1 | 41 of 42 / 1 of 1 |
| Wrong-oracle relationships made on those nodes | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| New nodes with no row (valid or unwanted): none related / some related | 6 / 19 of 25 | 7 / 19 of 26 | 7 / 16 of 23 | 12 / 14 of 26 | 6 / 19 of 25 | 6 / 18 of 24 | 8 / 20 of 28 | 7 / 23 of 30 |
| New nodes whose label is unknown (unlabelled or ambiguous name) | 23 | 31 | 19 | 18 | 12 | 15 | 21 | 23 |
| Stored views; return exactly the row their key names when run again | 54; 51 | 57; 52 | 40; 38 | 49; 49 | 44; 44 | 48; 47 | 54; 47 | 46; 38 |
| Stored views that do not: not a call as stored (of which the text filters on the key) / more rows, the keyed row among them / no row with the key / other | 0 (0) / 3 / 0 / 0 | 0 (0) / 5 / 0 / 0 | 0 (0) / 2 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 1 / 0 / 0 | 0 (0) / 6 / 1 / 0 | 0 (0) / 8 / 0 / 0 |
| Stored views with no filter (whole-table reads); with a filter and still not exactly their row | 0; 3 | 1; 5 | 2; 0 | 0; 0 | 0; 0 | 1; 0 | 6; 1 | 8; 0 |
| Nodes that have a row; with a stored view; of those, no stored example in the reply | 413; 44; 40 | 413; 44; 42 | 411; 35; 34 | 414; 40; 38 | 411; 39; 36 | 410; 43; 40 | 44; 43; 41 | 43; 42; 39 |
| A stored view run again by a later caller; the same view handed back again | 8; 4 | 11; 10 | 7; 4 | 10; 9 | 17; 13 | 9; 6 | 8; 1 | 9; 6 |
| Classes with two or more views; whose views differ only in the key | 9; 1 | 8; 1 | 9; 1 | 9; 0 | 9; 1 | 8; 0 | 8; 0 | 9; 0 |
| Write receipts posted; attached at once; attached later; unattached at the end | 17; 15; 0; 2 | 19; 17; 0; 2 | 17; 16; 0; 1 | 19; 18; 0; 1 | 19; 15; 0; 4 | 18; 16; 0; 2 | 22; 20; 0; 2 | 14; 13; 0; 1 |
| Receipts filed by the node argument / by key at once / by key later / unattached at the end | 12 / 3 / 0 / 2 | 14 / 3 / 0 / 2 | 16 / 0 / 0 / 1 | 16 / 2 / 0 / 1 | 12 / 3 / 0 / 4 | 16 / 0 / 0 / 2 | 20 / 0 / 0 / 2 | 13 / 0 / 0 / 1 |
| Receipts filed on a named node: a row of the node's own class (of those, the node is tied to that row) / a row of another class | 10 (5) / 2 | 11 (4) / 3 | 8 (4) / 8 | 10 (4) / 6 | 6 (5) / 6 | 9 (5) / 7 | 13 (4) / 7 | 8 (3) / 5 |
| A row of another class: no node stands for the row / its node is related to the named node / its node is not related | 1 / 0 / 1 | 1 / 0 / 2 | 5 / 0 / 3 | 3 / 1 / 2 | 6 / 0 / 0 | 3 / 1 / 3 | 4 / 0 / 3 | 3 / 0 / 2 |
| Reads handed back and refused because the node already had another key | 1 | 2 | 1 | 0 | 0 | 1 | 0 | 0 |
| Created rows: receipts; named a node; filed by key; unattached when posted | 8; 8; 0; 2 | 9; 7; 0; 2 | 9; 8; 0; 1 | 9; 8; 0; 1 | 11; 7; 0; 4 | 9; 7; 0; 2 | 13; 12; 0; 1 | 7; 6; 0; 1 |
| Updated rows: receipts; named a node; filed by key; unattached when posted | 9; 6; 3; 0 | 10; 7; 3; 0 | 8; 8; 0; 0 | 10; 8; 2; 0 | 8; 5; 3; 0 | 9; 9; 0; 0 | 9; 8; 0; 1 | 7; 7; 0; 0 |
| Write calls naming a node, refused ones included: create / update | 15 of 19 / 7 of 12 | 11 of 15 / 7 of 11 | 14 of 15 / 8 of 8 | 13 of 15 / 10 of 15 | 13 of 20 / 6 of 11 | 11 of 16 / 9 of 9 | 22 of 26 / 9 of 12 | 9 of 10 / 8 of 8 |
| Reads that worked; read signals handed back | 126; 58 | 151; 67 | 114; 44 | 124; 58 | 145; 57 | 123; 54 | 143; 55 | 115; 52 |
| Records with a working read; of them with a read signal handed back | 51; 35 | 54; 40 | 46; 32 | 47; 32 | 53; 35 | 47; 32 | 50; 36 | 48; 32 |
| Not-found notes (an addition) | 30 | 26 | 21 | 23 | 23 | 23 | 28 | 31 |
| Relationships made by a signal (an addition); by a score | 0; 1 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 1; 1 | 2; 28 | 1; 29 |
| New nodes the scoring related: got a read signal / a receipt only / a not-found note / nothing (the caller never came back) | 47 / 3 / 19 / 368 of 437 | 45 / 5 / 21 / 367 of 438 | 37 / 1 / 17 / 377 of 432 | 41 / 1 / 14 / 374 of 430 | 40 / 5 / 17 / 371 of 433 | 45 / 3 / 17 / 367 of 432 | 43 / 6 / 16 / 2 of 67 | 42 / 3 / 21 / 2 of 68 |
| Source rows changed | 17 | 19 | 17 | 19 | 19 | 18 | 21 | 14 |
| matching a labelled source piece (with extra columns) | 6 (1) | 7 (1) | 7 (1) | 7 (1) | 7 (1) | 7 (1) | 7 (2) | 7 (1) |
| on a row or table the key says must not change | 2 | 3 | 3 | 3 | 2 | 2 | 2 | 1 |
| the wrong row of a labelled table | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| with no label for it | 9 | 9 | 7 | 9 | 10 | 9 | 12 | 6 |
| Labelled source pieces not written | 6 | 5 | 5 | 5 | 5 | 5 | 5 | 5 |
| Descent: records with every expected class reached | 52 of 52 | 51 of 52 | 52 of 52 | 51 of 52 | 52 of 52 | 51 of 52 | 52 of 52 | 51 of 52 |
| Decision-model calls a record (descent + oracle scoring) | 17.3 (16.1 + 1.2) | 17.6 (16.1 + 1.5) | 17.3 (16.3 + 1) | 17.5 (16.2 + 1.3) | 16.9 (16.2 + 0.7) | 17.1 (16.2 + 0.9) | 18.7 (16.4 + 2.4) | 18.7 (16.1 + 2.5) |
| Decision-model cost; descent wall ms; oracle scoring wall ms | $0.02; 702; 205 | $0.0204; 722; 210 | $0.0199; 692; 192 | $0.0202; 705; 194 | $0.0192; 706; 151 | $0.0195; 700; 184 | $0.0222; 696; 243 | $0.0222; 733; 238 |
| GLM calls a record (worker + admitting agent + caller) | 8.3 (4.4 + 0 + 3.9) | 8.5 (4.4 + 0 + 4.1) | 8.1 (4.3 + 0 + 3.8) | 8.1 (4.3 + 0 + 3.8) | 6.5 (2.4 + 0 + 4.1) | 6 (2.5 + 0 + 3.6) | 8.3 (4.3 + 0 + 4) | 7.6 (4.2 + 0 + 3.4) |
| Admitting agent: calls; asked again; no usable answer; tokens in / out | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 |
| Worker tokens in / out; caller tokens in / out | 963196 / 250584; 1802321 / 262090 | 961749 / 333408; 1925735 / 290178 | 962053 / 278227; 1681096 / 229128 | 940104 / 254518; 1703061 / 237231 | 2625866 / 204858; 1875110 / 253909 | 2700953 / 177412; 1644272 / 262907 | 1088677 / 343888; 1733699 / 291741 | 1035448 / 287048; 1398948 / 224996 |
| Worker: tool calls; refused by the graph; malformed; out of turns | 521; 2; 0; 0 | 553; 8; 0; 0 | 529; 1; 0; 0 | 528; 2; 0; 0 | 253; 0; 0; 0 | 244; 4; 0; 0 | 494; 3; 0; 0 | 481; 7; 0; 0 |
| Caller, on the sources: calls; refused; of those another oracle's table | 226; 19 (8.4%); 0 | 276; 12 (4.3%); 0 | 217; 11 (5.1%); 0 | 230; 14 (6.1%); 0 | 270; 21 (7.8%); 0 | 227; 8 (3.5%); 0 | 264; 19 (7.2%); 0 | 197; 5 (2.5%); 0 |
| Caller, on the graph: calls; refused; malformed; out of turns | 91; 3; 0; 1 | 95; 2; 0; 1 | 66; 1; 0; 1 | 83; 2; 0; 1 | 81; 1; 0; 2 | 78; 1; 0; 1 | 86; 3; 0; 2 | 83; 0; 0; 0 |
| GLM tokens in / out; cost at list price | 2765517 / 512674; $0.1505 | 2887484 / 623586; $0.1641 | 2643149 / 507355; $0.1452 | 2643165 / 491749; $0.144 | 4500976 / 458767; $0.2156 | 4345225 / 440319; $0.2079 | 2822376 / 635629; $0.1624 | 2434396 / 512044; $0.1373 |
| Seconds a record; minutes | 45.5; 51.6 | 63.2; 71.6 | 47.1; 53.3 | 47.8; 54.2 | 43.1; 48.9 | 40.8; 46.2 | 58; 65.7 | 46.5; 52.7 |
| Sections related to nothing; graph rules found broken | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 2; 0 | 2; 0 | 1; 0 | 1; 0 |

## plain-1

New nodes made with no search for that name before it (0):

- none

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (14):

- ux-w11: mssql:dbo_Job:4471 (existing i72 "job 4471 for TORO, part TORO-SHAFT-7"): not linked; searches: "Toro", "4471", "BSE"
- ux-y02: mssql:dbo_Purchase_Order:1 (existing i267 "Pin gage set, replacement for INSPECT-2"): not linked; searches: "HILL", "gage pins"
- ux-aa07: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "Diep", "pay rate", "pay rate", "rate"
- ux-ab02: mssql:dbo_Maintenance:1 (existing i362 "worn spindle bearing"): a new node made instead; searches: "CNC 2", "Diep", "spindle bearing", "bearing", "machine builder"
- ux-ab02: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "CNC 2", "Diep", "spindle bearing", "bearing", "machine builder"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked; searches: "rack", "C1", "C2", "Brightline", "titanium bar"
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (existing i327 "Brightline titanium bar"): not linked; searches: "aluminum", "titanium", "rack"
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked; searches: "aluminum", "titanium", "rack"
- ux-ak03: mssql:dbo_Customer:EXATRON (existing i110 "Exatron"): not linked; searches: "Exatron", "floater", "first floaters shipped"
- ux-am02: mssql:dbo_Job:3260455 (existing i108 "job 3260455 for BRIGHTLINE, part BL-BLANK-100"): not linked; searches: "Brightline", "blanks"
- ux-am02: mssql:dbo_Customer:BRIGHTLINE (existing i22 "Brightline Medical"): not linked; searches: "Brightline", "blanks"
- ux-aq01: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "Diep", "CNC 5"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i253 "Hyd-Mech"): not linked; searches: "Hyd-Mech", "saw blade", "saw blades ordered"
- ux-aw10: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "Diep", "doctor note", "lifting limit"

Expected links to an existing node, (c), not linked (2):

- ux-ab06: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "CNC 3", "second shift operator opening", "hiring", "new hire training"
- ux-ad03: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "Tomas Reyes", "CNC 3"

Duplicates (3):

- "cnc 2 spindle bearing" i431 (maintenance:1) after i362 (seeded), merged into it by a key
- "floater due date moved" i441 (job:3260357) after i337 (seeded), merged into it by a key
- "Brightline PO" i446 (sales_order:51036) after i27 (seeded), merged into it by a key

Links to a seeded node the key does not expect (29):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW" (work_center:saw)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m01: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z05: "SHIPPING" (work_center:shipping)
- ux-aa07: "NGDT" (employee:ngdt)
- ux-ab02: "NGDT" (employee:ngdt)
- ux-ab06: "NGDT" (employee:ngdt)
- ux-ac13: "BRIGHTLINE" (customer:brightline)
- ux-ad03: "NGDT" (employee:ngdt)
- ux-af04: "EXATRON" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "3260357" (job:3260357)
- ux-aj09: "FL-TOYOTA" (equipment:fl-toyota)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-al04: "51036" (sales_order:51036)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq01: "NGDT" (employee:ngdt)
- ux-aq10: "EXATRON" (customer:exatron)
- ux-aw10: "NGDT" (employee:ngdt)

The right node's rank in both orders, every search that gathered it (80):

- ux-note 13 mssql:dbo_Job:3260356: search "3260356" in Job (4 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in Work Center (1 matches): plain rank 1, jev rank 1 (p 0.7); linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in Customer (1 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in Employee (1 matches): plain rank 1, jev rank 1 (p 0.87); linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B COPPERHEAD SOCKET FLOATER" in Material (4 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "gauge" (3 matches): plain rank 2, jev rank 1 (p 0.9); linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "gage" (3 matches): plain rank 2, jev rank 1 (p 0.95); linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "INSPECT-2" (14 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank 1 (p 0.93); linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" in Customer (1 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" in Employee (1 matches): plain rank 1, jev rank 1 (p 0.91); linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." (2 matches): plain rank 1, jev rank 1 (p 0.89); linked
- ux-t06 mssql:dbo_Job:3260372: search "3260372" (3 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-t06 mssql:dbo_Job:3260372: search "BSE" (3 matches): plain rank 3, jev rank 1 (p 0.97); linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (3 matches): plain rank 1, jev rank 2 (p 0.86); linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank 1 (p 0.88); linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank 1 (p 0.96); linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in Employee (1 matches): plain rank 1, jev rank 1 (p 0.91); linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" (6 matches): plain rank 1, jev rank 1 (p 0.91); linked
- ux-w11 mssql:dbo_Job:4471: search "4471" in commitment (5 matches): plain rank 1, jev rank 1 (p 0.98)
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" in Customer (1 matches): plain rank 1, jev rank 1 (p 0.92); linked
- ux-w11 mssql:dbo_Sales_Order:51007: search "4471" in commitment (5 matches): plain rank 2, jev rank 2 (p 0.96); linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank 1 (p 0.37); linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank 1 (p 0.92); linked
- ux-y02 mssql:dbo_Purchase_Order:1: search "gage pins" (3 matches): plain rank 3, jev rank 2 (p 0.58)
- ux-z01 mssql:dbo_Job:3260356: search "3260356" in Job (4 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-z01 mssql:dbo_Job:3260357: search "3260357" in Job (4 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" in Work Center (1 matches): plain rank 1, jev rank 1 (p 0.81); linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage set" in Equipment (4 matches): plain rank 1, jev rank 1 (p 0.74); linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "HILL set" (5 matches): plain rank 3, jev rank 4 (p 0.1); linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL set" (5 matches): plain rank 1, jev rank 1 (p 0.92); linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (16 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank 1 (p 0.96); linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota" (1 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 2, jev rank 2 (p 0.93)
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Work Center (11 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol" (1 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank 1 (p 0.92); linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (37 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-ab02 mssql:dbo_Maintenance:1: search "spindle bearing" (2 matches): plain rank 2, jev rank 1 (p 0.41)
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 2, jev rank 1 (p 0.88)
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (4 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" (5 matches): plain rank 1, jev rank 1 (p 0.68); linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (27 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (2 matches): plain rank 2, jev rank 1 (p 0.89); linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (5 matches): plain rank 1, jev rank 1 (p 0.86); linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (5 matches): plain rank 5, jev rank 5 (p 0.02)
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (28 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (2 matches): plain rank 2, jev rank 2 (p 0.3)
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank 1 (p 0.34)
- ux-ag03 mssql:dbo_Job:3260410: search "3260410" (3 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (5 matches): plain rank 1, jev rank 1 (p 0.92); linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (3 matches): plain rank 1, jev rank 1 (p 0.72); linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" in agent (1 matches): plain rank 1, jev rank 1 (p 0.93); linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (7 matches): plain rank 1, jev rank 3 (p 0.76)
- ux-al04 mssql:dbo_Job:3260455: search "Brightline" (6 matches): plain rank 6, jev rank 1 (p 0.97); linked
- ux-al04 mssql:dbo_Job:3260455: search "3260455" (3 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-al04 mssql:dbo_Job:3260455: search "blanks" (3 matches): plain rank 3, jev rank 1 (p 0.97); linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (6 matches): plain rank 1, jev rank 2 (p 0.95); linked
- ux-am02 mssql:dbo_Job:3260455: search "Brightline" (6 matches): plain rank 6, jev rank 1 (p 0.69)
- ux-am02 mssql:dbo_Job:3260455: search "blanks" (3 matches): plain rank 3, jev rank 1 (p 0.71)
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (6 matches): plain rank 1, jev rank 2 (p 0.56)
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank 1 (p 0.87); linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank 1 (p 0.96); linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" in Employee (1 matches): plain rank 1, jev rank 1 (p 0.93); linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr" (2 matches): plain rank 1, jev rank 1 (p 0.95); linked
- ux-an02 mssql:dbo_Customer:EXATRON: search "Exatron price increase" (9 matches): plain rank 1, jev rank 1 (p 0.93); linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron invoice" (9 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in Employee (2 matches): plain rank 2, jev rank 2 (p 0.94)
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in Work Center (10 matches): plain rank 1, jev rank 1 (p 0.96); linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (3 matches): plain rank 1, jev rank 2 (p 0.93)
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (3 matches): plain rank 3, jev rank 1 (p 0.96); linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (4 matches): plain rank 2, jev rank 2 (p 0.76); linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blades ordered" (4 matches): plain rank 2, jev rank 2 (p 0.7); linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Work Center (10 matches): plain rank 1, jev rank 1 (p 0.96); linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 2, jev rank 2 (p 0.96)

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 2

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (1):

- "ordered three saw blades for the Hyd-Mech" is under action; its row purchase_order:4 wants Purchase Order

Notes where the worker made no call (0):

- none

Nodes by class: agent 0, commitment 4, event 5, resource 1, decision 14, action 3, Organization 1, Customer 44, Vendor 45, Employee 59, Job 48, Job Operation 35, Sales Order 41, Purchase Order 32, Maintenance Issue 11, Time Punch 10, Equipment 32, Material 54, Work Center 22.

The class tree plain-1 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - Organization: 1
        - Customer: 44
        - Vendor: 45
    - Employee: 59
- commitment: 4
    - Job: 48
        - Job Operation: 35
    - Sales Order: 41
    - Purchase Order: 32
- event: 5
    - decision: 14
    - action: 3
    - Maintenance Issue: 11
    - Time Punch: 10
- resource: 1
    - Equipment: 32
    - Material: 54
    - Work Center: 22

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (0):

- none

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (80):

- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-4: "Grazzalt" [covers setups until] "Traernax Lindqvist" -> not judged
- marker-5: "SAW-BLADE" [goes back to for resharpening] "Breskund" -> not judged
- marker-5: "SAW-BLADE" [is the blade swapped on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-note 13: "3260356" [is for] "EXATRON" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is for part] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2" (through Job_Operation 5) -> agrees
- ux-note 14: "EXATRON" [wants a batch of earlier] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "inspect-2 down" [is a fault on] "INSPECT-2" (Maintenance.Work_Center of 4 is empty) -> the column is empty
- ux-m01: "INSPECT-2" [is down until recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "KARLM" [thinks the shop loses money on every bearing job for] "AETRIUM" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t03: "assembly fixtures" [is to be discussed with] "FRAJ" -> not judged
- ux-t06: "3260372" [is for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-v02: "compressor quote" [is quoted by] "JOHNH"; "compressor quote" depends on "JOHNH" -> not judged
- ux-v02: "compressor quote" [is a quote for service on] "ux-z03" -> not judged
- ux-w05: "LUCASP" [is working overtime to clear] "Exatron backlog"; "LUCASP" depends on "Exatron backlog" -> not judged
- ux-w05: "Exatron backlog" [is the backlog of] "EXATRON" -> not judged
- ux-w11: "51007" [is requested rushed ahead of BSE's work] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z04: "GAGE-PIN-OLD" [is the retired pin gauge set on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "new HILL set" [is in use on] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [replaces] "GAGE-PIN-OLD" -> not judged
- ux-z04: "new HILL set" [is supplied by] "HILL" -> not judged
- ux-z05: "thanksgiving closure" [moves shipping pickups at] "SHIPPING" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift beeper fault" [is a fault on] "FL-TOYOTA" (Maintenance.Equipment of 5 is FL-TOYOTA) -> agrees
- ux-aa05: "forklift near miss" [happened because of] "forklift beeper fault" -> not judged
- ux-aa07: "Diep's starting rate" [sets the starting rate of] "NGDT" -> not judged
- ux-aa14: "LOWB" [covers shipping sign-off for] "VEGM" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "maintenance 1" [is a fault on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "maintenance 1" [was heard by] "NGDT" (no column and no table joins maintenance and employee) -> the source cannot hold it
- ux-ab05: "EXATRON" [placed the repeat order for] "3260357" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab05: "3260357" [needs] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25) -> contradicts
- ux-ab06: "two second-shift CNC operator openings" [covers the idle gap of] "CNC 3" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [will have new hires trained by] "NGDT" -> not judged
- ux-ac13: "C1" [is the rack holding] "TI-BAR-1" -> not judged
- ux-ad03: "Tomas can run setups on his own from next Monday" [grants that] "REYT" -> not judged
- ux-ad03: "Tomas can run setups on his own from next Monday" [is decided by] "NGDT" -> not judged
- ux-ad03: "REYT" [finished first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "C1" [is a rack section of] "Rack C" -> not judged
- ux-ad15: "C2" [is a rack section of] "Rack C" -> not judged
- ux-af04: "layoff rumor" [follows the burr problem at] "EXATRON" -> not judged
- ux-ag03: "3260410" [is a new order from] "EXATRON" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is a new order for 500 floaters of part] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "Brightline price hold" [holds the unit price for] "BRIGHTLINE"; "BRIGHTLINE" depends on "Brightline price hold" -> not judged
- ux-ai04: "Brightline price hold" [is conditional on delivering the blanks] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-aj02: "3260357" [waits on a delivery from] "EXATRON"; "3260357" depends on "EXATRON" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-aj02: "3260357" [is a partial shipment of] "EPP-D98-2-B" (Job.Part_Number of 3260357 is EPP-D98-2-B) -> agrees
- ux-aj09: "slow leak in the front left tire" [is a fault on] "FL-TOYOTA" -> not judged
- ux-aj10: "tomas review passed" [is a review passed by] "REYT" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [shipped 250 of] "EPP-D98-2-B" -> not judged
- ux-al04: "51036" [is a PO from] "BRIGHTLINE" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "51036" [is for 2,000 blanks of] "BL-BLANK-100" (through Job 3260455) -> agrees
- ux-al04: "51036" [is at the price held by] "Brightline price hold" -> not judged
- ux-al04: "51036" [is for] "3260455"; "51036" depends on "3260455" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-am02: "BL-BLANK-100" [are sold at the price held by] "Brightline price hold" -> not judged
- ux-am06: "Andre" [is a temp supplied by] "STAFFMRK" -> not judged
- ux-am06: "ending Andre's assignment Friday" [ends the assignment of] "Andre"; "ending Andre's assignment Friday" depends on "Andre" -> not judged
- ux-am10: "MASTERFL" [quoted cheaper coolant than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "BLASER" [quoted cheaper coolant than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "strained back" [strained the back of] "REYT" -> not judged
- ux-am15: "REYT" [is assigned to the deburr bench this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "REYT" [is off the saw this week instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the floater price for] "EXATRON" -> not judged
- ux-an02: "exatron price increase" [raises the floater price of] "EPP-D98-2-B" -> not judged
- ux-ao04: "Kayla's temp assignment is extended through January" [extends the temp assignment of] "Kayla" -> not judged
- ux-aq01: "NGDT" [is running this afternoon] "CNC 5" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-aq07: "ordered three saw blades for the Hyd-Mech" [ordered three saw blades for] "SAW" (no column and no table joins purchase_order and work_center) -> the source cannot hold it
- ux-aq10: "layoff plan" [is a plan in case volume drops at] "EXATRON" -> not judged
- ux-ar02: "Corvane Medical" [will place an order only after receiving] "20 sample parts"; "20 sample parts" depends on "Corvane Medical" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a fault on] "break room coffee maker" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is a decision by] "Kayla" -> not judged
- ux-au13: "new mats at CNC 3" [helps work at] "CNC 3" -> not judged
- ux-aw10: "diep lifting limit" [restricts the lifting of] "NGDT"; "diep lifting limit" depends on "NGDT" -> not judged

Phrases used (68):

- is a fault on (5)
- waits on (4)
- is for (3)
- covers setups on (2)
- is a rack section of (2)
- quoted cheaper coolant than (2)
- covers setups until (1)
- goes back to for resharpening (1)
- is the blade swapped on (1)
- is for part (1)
- wants a batch of earlier (1)
- is checking material for (1)
- is down until recalibration of (1)
- thinks the shop loses money on every bearing job for (1)
- is to be discussed with (1)
- is quoted by (1)
- is a quote for service on (1)
- is working overtime to clear (1)
- is the backlog of (1)
- is requested rushed ahead of bse's work (1)
- invoiced (1)
- is the retired pin gauge set on (1)
- is in use on (1)
- replaces (1)
- is supplied by (1)
- moves shipping pickups at (1)
- is a near miss on (1)
- happened because of (1)
- sets the starting rate of (1)
- covers shipping sign-off for (1)
- was heard by (1)
- placed the repeat order for (1)
- needs (1)
- covers the idle gap of (1)
- will have new hires trained by (1)
- is the rack holding (1)
- grants that (1)
- is decided by (1)
- finished first week on (1)
- follows the burr problem at (1)
- is a new order from (1)
- is a new order for 500 floaters of part (1)
- holds the unit price for (1)
- is conditional on delivering the blanks (1)
- waits on a delivery from (1)
- is a partial shipment of (1)
- is a review passed by (1)
- shipped 250 of (1)
- is a po from (1)
- is for 2,000 blanks of (1)
- is at the price held by (1)
- are sold at the price held by (1)
- is a temp supplied by (1)
- ends the assignment of (1)
- strained the back of (1)
- is assigned to the deburr bench this week (1)
- is off the saw this week instead of (1)
- raises the floater price for (1)
- raises the floater price of (1)
- extends the temp assignment of (1)
- is running this afternoon (1)
- ordered three saw blades for (1)
- is a plan in case volume drops at (1)
- will place an order only after receiving (1)
- is posted next to (1)
- is a decision by (1)
- helps work at (1)
- restricts the lifting of (1)

Dependencies (15):

- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down until recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-v02: "compressor quote" [is quoted by] "JOHNH"; "compressor quote" depends on "JOHNH"
- ux-w05: "LUCASP" [is working overtime to clear] "Exatron backlog"; "LUCASP" depends on "Exatron backlog"
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab05: "3260357" [needs] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25"
- ux-ai04: "Brightline price hold" [holds the unit price for] "BRIGHTLINE"; "BRIGHTLINE" depends on "Brightline price hold"
- ux-ai04: "Brightline price hold" [is conditional on delivering the blanks] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-aj02: "3260357" [waits on a delivery from] "EXATRON"; "3260357" depends on "EXATRON"
- ux-al04: "51036" [is for] "3260455"; "51036" depends on "3260455"
- ux-am06: "ending Andre's assignment Friday" [ends the assignment of] "Andre"; "ending Andre's assignment Friday" depends on "Andre"
- ux-ar02: "Corvane Medical" [will place an order only after receiving] "20 sample parts"; "20 sample parts" depends on "Corvane Medical"
- ux-aw10: "diep lifting limit" [restricts the lifting of] "NGDT"; "diep lifting limit" depends on "NGDT"

Relationships that contradict the source (2):

- ux-w11: "51007" [is requested rushed ahead of BSE's work] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)
- ux-ab05: "3260357" [needs] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25)

Relationships the source cannot hold (6):

- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "KARLM" [thinks the shop loses money on every bearing job for] "AETRIUM" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)
- ux-ab02: "maintenance 1" [was heard by] "NGDT" (no column and no table joins maintenance and employee)
- ux-aq07: "ordered three saw blades for the Hyd-Mech" [ordered three saw blades for] "SAW" (no column and no table joins purchase_order and work_center)

Relationships where the source's column is empty (1):

- ux-m01: "inspect-2 down" [is a fault on] "INSPECT-2" (Maintenance.Work_Center of 4 is empty)

Relationships a third table could hold, with no such row (7):

- ux-aa14: "LOWB" [covers shipping sign-off for] "VEGM" (no Time_Punch row points at both)
- ux-ad03: "REYT" [finished first week on] "CNC 3" (no Time_Punch row points at both)
- ux-am10: "MASTERFL" [quoted cheaper coolant than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am10: "BLASER" [quoted cheaper coolant than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am15: "REYT" [is assigned to the deburr bench this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "REYT" [is off the saw this week instead of] "SAW" (no Time_Punch row points at both)
- ux-aq01: "NGDT" [is running this afternoon] "CNC 5" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (13):

- ux-t03: "assembly fixtures" [is to be discussed with] "FRAJ"
- ux-v02: "compressor quote" [is a quote for service on] "ux-z03"
- ux-z05: "thanksgiving closure" [moves shipping pickups at] "SHIPPING"
- ux-ac13: "C1" [is the rack holding] "TI-BAR-1"
- ux-ad15: "C1" [is a rack section of] "Rack C"
- ux-ad15: "C2" [is a rack section of] "Rack C"
- ux-ai04: "Brightline price hold" [holds the unit price for] "BRIGHTLINE"; "BRIGHTLINE" depends on "Brightline price hold"
- ux-ai04: "Brightline price hold" [is conditional on delivering the blanks] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-al04: "51036" [is at the price held by] "Brightline price hold"
- ux-am02: "BL-BLANK-100" [are sold at the price held by] "Brightline price hold"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a fault on] "break room coffee maker"
- ux-au13: "new mats at CNC 3" [helps work at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (12):

- marker-5: created dbo_Maintenance 3, filed on "SAW-BLADE" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Work Center): the node's own row
- ux-m01: created dbo_Maintenance 4, filed on "inspect-2 down" (Maintenance Issue): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-z04: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Work Center): the node's own row
- ux-aa05: created dbo_Maintenance 5, filed on "forklift beeper fault" (Maintenance Issue): the node's own row
- ux-ab05: updated dbo_Job 3260357, filed on "3260357" (Job): the node's own row
- ux-aj02: updated dbo_Job 3260357, filed on "3260357" (Job): the node's own row
- ux-aj09: created dbo_Maintenance 6, filed on "slow leak in the front left tire" (Maintenance Issue): no node stands for that row
- ux-aq07: created dbo_Purchase_Order 4, filed on "ordered three saw blades for the Hyd-Mech" (action): the node's own row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 7, filed on "coffee maker broken" (Maintenance Issue): no node stands for that row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (15):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-aa07: mssql:dbo_Employee:NGUD
- ux-ab02: mssql:dbo_Employee:NGUD
- ux-ab06: mssql:dbo_Employee:NGUD
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad03: mssql:dbo_Employee:NGUD
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ak03: mssql:dbo_Customer:EXATRON
- ux-am02: mssql:dbo_Job:3260455
- ux-am02: mssql:dbo_Customer:BRIGHTLINE
- ux-aq01: mssql:dbo_Employee:NGUD
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aw10: mssql:dbo_Employee:NGUD

Links to a wrong row (8):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-aa07: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-ab02: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-ab06: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-ad03: "NGDT" is tied to employee:ngdt, not one of employee:reyt, employee:ngud
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr
- ux-aq01: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-aw10: "NGDT" is tied to employee:ngdt, not one of employee:ngud

Unwanted nodes (14):

- "year-end bonus pool" (resource): the bonus pool
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (Equipment): assembly fixtures
- "ux-z03" (Equipment): ux-z03 (a note's code)
- "thanksgiving closure" (event): the note's own event
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "Brightline price hold" (commitment): the note's own subject
- "holiday schedule" (decision): holiday schedule
- "time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker
- "new mats at CNC 3" (Equipment): the new mats

Unlabelled nodes (23):

- "compressor quote" (commitment, from ux-v02)
- "Exatron backlog" (commitment, from ux-w05)
- "forklift near miss" (event, from ux-aa05)
- "Diep's starting rate" (decision, from ux-aa07)
- "two second-shift CNC operator openings" (action, from ux-ab06)
- "Tomas can run setups on his own from next Monday" (decision, from ux-ad03)
- "coolant dosing changes to 6 percent instead of 5" (decision, from ux-ae15)
- "layoff rumor" (event, from ux-af04)
- "overtime pay rate" (decision, from ux-ai06)
- "slow leak in the front left tire" (Maintenance Issue, from ux-aj09)
- "tomas review passed" (decision, from ux-aj10)
- "first 250 Exatron floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "ending Andre's assignment Friday" (decision, from ux-am06)
- "strained back" (event, from ux-am12)
- "exatron price increase" (decision, from ux-an02)
- "Kayla's temp assignment is extended through January" (decision, from ux-ao04)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker broken" (Maintenance Issue, from ux-at03)
- "Kayla accepted the permanent job" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "diep lifting limit" (decision, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "new HILL set" (Equipment; likely production; not-found note)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Customer; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (0):

- none

Key and name disagree (32):

- "operation 115": tied to job_operation:115 (by a seed), its name names job:3261417
- "operation 114": tied to job_operation:114 (by a seed), its name names job:3261396
- "operation 104": tied to job_operation:104 (by a seed), its name names job:3261105
- "operation 105": tied to job_operation:105 (by a seed), its name names job:3261132
- "operation 5": tied to job_operation:5 (by a seed), its name names job:3260356
- "operation 7": tied to job_operation:7 (by a seed), its name names job:3260357
- "operation 117": tied to job_operation:117 (by a seed), its name names job:3261453
- "operation 4": tied to job_operation:4 (by a seed), its name names job:3260356
- "operation 8": tied to job_operation:8 (by a seed), its name names job:3260357
- "operation 6": tied to job_operation:6 (by a seed), its name names job:3260356
- "operation 103": tied to job_operation:103 (by a seed), its name names job:3261095
- "operation 107": tied to job_operation:107 (by a seed), its name names job:3261217
- "operation 106": tied to job_operation:106 (by a seed), its name names job:3261168
- "operation 101": tied to job_operation:101 (by a seed), its name names job:3261021
- "operation 113": tied to job_operation:113 (by a seed), its name names job:3261378
- "operation 118": tied to job_operation:118 (by a seed), its name names job:3261476
- "operation 12": tied to job_operation:12 (by a seed), its name names job:3260410
- "operation 11": tied to job_operation:11 (by a seed), its name names job:3260372
- "operation 111": tied to job_operation:111 (by a seed), its name names job:3261356
- "operation 15": tied to job_operation:15 (by a seed), its name names job:3260455
- "operation 112": tied to job_operation:112 (by a seed), its name names job:3261364
- "operation 10": tied to job_operation:10 (by a seed), its name names job:3260372
- "operation 108": tied to job_operation:108 (by a seed), its name names job:3261232
- "operation 9": tied to job_operation:9 (by a seed), its name names job:3260357
- "operation 119": tied to job_operation:119 (by a seed), its name names job:3261495
- "operation 110": tied to job_operation:110 (by a seed), its name names job:3261292
- "operation 109": tied to job_operation:109 (by a seed), its name names job:3261267
- "operation 116": tied to job_operation:116 (by a seed), its name names job:3261434
- "operation 13": tied to job_operation:13 (by a seed), its name names job:3260410
- "operation 102": tied to job_operation:102 (by a seed), its name names job:3261045
- "operation 120": tied to job_operation:120 (by a seed), its name names job:3261502
- "operation 14": tied to job_operation:14 (by a seed), its name names job:3260455

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (1):

- "ordered three saw blades for the Hyd-Mech" is an instance of action; its row purchase_order:4 is of Purchase Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (19):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-4 "Grazzalt" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-5 "Breskund" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-t03 "assembly fixtures" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-v02 "ux-z03" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-z04 "new HILL set" (Equipment): related production by class evidence (production 22, people 0, trade 0); valid without a row
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-as08 "time clock" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-au13 "new mats at CNC 3" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted

Stored views that do not return exactly their row (3):

- "HANGSTER" trade dbo_Vendor HANGSTER: returns 3 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "filter": "Vendor eq 'MASTERFL' or Vendor eq 'BLASER' or Vendor eq 'HANGSTER'", "select": "Vendo
- "BLASER" trade dbo_Vendor BLASER: returns 3 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "filter": "Vendor eq 'MASTERFL' or Vendor eq 'BLASER' or Vendor eq 'HANGSTER'", "select": "Vendo
- "MASTERFL" trade dbo_Vendor MASTERFL: returns 3 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "filter": "Vendor eq 'MASTERFL' or Vendor eq 'BLASER' or Vendor eq 'HANGSTER'", "select": "Vendo

Stored views by class (9):

- Vendor: 6 views, 5 forms
- Customer: 8 views, 6 forms
- Sales Order: 2 views, 1 form
- Material: 5 views, 3 forms
- Work Center: 12 views, 5 forms
- Equipment: 4 views, 4 forms
- Job: 6 views, 3 forms
- Employee: 7 views, 5 forms
- Maintenance Issue: 3 views, 3 forms

Receipts, one by one (17):

- marker-5: created dbo_Maintenance 3, named i84: filed on i84 "SAW-BLADE" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i172: filed on i172 "INSPECT-2" (the row the node is tied to)
- ux-m01: created dbo_Maintenance 4, named i419: filed on i419 "inspect-2 down" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i140: filed on i140 "3260372" (the row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i286: filed on i286 "3260356" (the row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, named i172: filed on i172 "INSPECT-2" (the row the node is tied to)
- ux-z04: updated dbo_Maintenance 4, no node named: filed by key on i419 "inspect-2 down"
- ux-aa05: created dbo_Maintenance 5, named i429: filed on i429 "forklift beeper fault" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, no node named: filed by key on i362 "maintenance 1"
- ux-ab05: updated dbo_Job 3260357, named i337: filed on i337 "3260357" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 52251, named s32: unattached
- ux-ab05: created dbo_Purchase_Order 3, named s32: unattached
- ux-aj02: updated dbo_Job 3260357, named i441: filed on i441 "floater due date moved" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i442: filed on i442 "slow leak in the front left tire" (not a row the node is tied to)
- ux-an02: updated dbo_Sales_Order 51012, no node named: filed by key on i67 "51012"
- ux-aq07: created dbo_Purchase_Order 4, named i453: filed on i453 "ordered three saw blades for the Hyd-Mech" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 7, named i460: filed on i460 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (1):

- ux-aa07: "NGDT" (Employee) had people:dbo_Employee:NGDT; the read offered people:dbo_Employee:NGUD

Receipts unattached at the end (2):

- created trade dbo_Sales_Order 52251 {"Customer":"EXATRON","Customer_PO":"n/a","Order_Date":"2026-11-10","Sales_Order":52251,"Status":"Open"}
- created trade dbo_Purchase_Order 3 {"Description":"4140 bar 1.25 in (4140-BAR-1.25) for job 3260357","Order_Date":"2026-11-10","Status":"Open","Vendor":"ME

New nodes with a likely relationship the caller never came back for (368):

- "FOXLEY" (Vendor, from undefined; has a row)
- "PO 130" (Purchase Order, from undefined; has a row)
- "52047" (Sales Order, from undefined; has a row)
- "51031" (Sales Order, from undefined; has a row)
- "KELBOURN" (Customer, from undefined; has a row)
- "DELMORA" (Customer, from undefined; has a row)
- "PELLSTON" (Customer, from undefined; has a row)
- "PO 125" (Purchase Order, from undefined; has a row)
- "CU-110-PLT" (Material, from undefined; has a row)
- "PO 128" (Purchase Order, from undefined; has a row)
- "punch 3" (Time Punch, from undefined; has a row)
- "operation 115" (Job Operation, from undefined; has a row)
- "3261639" (Job, from undefined; has a row)
- "52234" (Sales Order, from undefined; has a row)
- "MARLOW" (Vendor, from undefined; has a row)
- "LUDGATE" (Vendor, from undefined; has a row)
- "COH-SKT-220" (Material, from undefined; has a row)
- "PO 121" (Purchase Order, from undefined; has a row)
- "3261378" (Job, from undefined; has a row)
- "ULMARA" (Customer, from undefined; has a row)
- "52165" (Sales Order, from undefined; has a row)
- "TORO-SHAFT-7" (Material, from undefined; has a row)
- "SURF-PLATE" (Equipment, from undefined; has a row)
- "punch 103" (Time Punch, from undefined; has a row)
- "QUI-BRA-537" (Material, from undefined; has a row)
- "AETRIUM" (Customer, from undefined; has a row)
- "KEL-HAN-553" (Material, from undefined; has a row)
- "TANAQ" (Employee, from undefined; has a row)
- "3261592" (Job, from undefined; has a row)
- "KESTREL" (Customer, from undefined; has a row)
- "FAL-SEN-442" (Material, from undefined; has a row)
- "52098" (Sales Order, from undefined; has a row)
- "maintenance 105" (Maintenance Issue, from undefined; has a row)
- "51019" (Sales Order, from undefined; has a row)
- "PAL-JACK" (Equipment, from undefined; has a row)
- "AET-BRG-HSG" (Material, from undefined; has a row)
- "METALSUP" (Vendor, from undefined; has a row)
- "TOOL-O1-FLT" (Material, from undefined; has a row)
- "LINDU" (Employee, from undefined; has a row)
- "operation 114" (Job Operation, from undefined; has a row)
- "EMBERLY" (Vendor, from undefined; has a row)
- "punch 4" (Time Punch, from undefined; has a row)
- "BRANDELL" (Customer, from undefined; has a row)
- "MORTW" (Employee, from undefined; has a row)
- "NOR-HAN-592" (Material, from undefined; has a row)
- "WELD-A" (Work Center, from undefined; has a row)
- "52175" (Sales Order, from undefined; has a row)
- "STANWICK" (Customer, from undefined; has a row)
- "COHU-CA" (Customer, from undefined; has a row)
- "VOSSW" (Employee, from undefined; has a row)
- "MARCD" (Employee, from undefined; has a row)
- "52062" (Sales Order, from undefined; has a row)
- "JARROW" (Customer, from undefined; has a row)
- "operation 104" (Job Operation, from undefined; has a row)
- "JAR-PRO-745" (Material, from undefined; has a row)
- "GOSFORD" (Vendor, from undefined; has a row)
- "ENGINE-HOIST" (Equipment, from undefined; has a row)
- "THORP" (Employee, from undefined; has a row)
- "LARKFIEL" (Customer, from undefined; has a row)
- "BERGT" (Employee, from undefined; has a row)
- "BRACKLEY" (Vendor, from undefined; has a row)
- "operation 1" (Job Operation, from undefined; has a row)
- "3261580" (Job, from undefined; has a row)
- "4471" (Job, from undefined; has a row)
- "SS-316-ROD" (Material, from undefined; has a row)
- "GUNDF" (Employee, from undefined; has a row)
- "3261453" (Job, from undefined; has a row)
- "ZIELM" (Employee, from undefined; has a row)
- "maintenance 103" (Maintenance Issue, from undefined; has a row)
- "KARLM" (Employee, from undefined; has a row)
- "WASH" (Work Center, from undefined; has a row)
- "52039" (Sales Order, from undefined; has a row)
- "operation 105" (Job Operation, from undefined; has a row)
- "3261132" (Job, from undefined; has a row)
- "RADLEY" (Vendor, from undefined; has a row)
- "PO 116" (Purchase Order, from undefined; has a row)
- "COYLL" (Employee, from undefined; has a row)
- "PO 107" (Purchase Order, from undefined; has a row)
- "QUARRING" (Vendor, from undefined; has a row)
- "EVR-IMP-504" (Material, from undefined; has a row)
- "punch 102" (Time Punch, from undefined; has a row)
- "PEL-GEA-594" (Material, from undefined; has a row)
- "3261045" (Job, from undefined; has a row)
- "CARROW" (Vendor, from undefined; has a row)
- "operation 5" (Job Operation, from undefined; has a row)
- "BR-360-HEX" (Material, from undefined; has a row)
- "ALTAVEX" (Customer, from undefined; has a row)
- "VICKERY" (Vendor, from undefined; has a row)
- "3261154" (Job, from undefined; has a row)
- "PO 118" (Purchase Order, from undefined; has a row)
- "maintenance 101" (Maintenance Issue, from undefined; has a row)
- "PLAT-SCALE" (Equipment, from undefined; has a row)
- "maintenance 102" (Maintenance Issue, from undefined; has a row)
- "operation 7" (Job Operation, from undefined; has a row)
- "AL-6061-BAR-2" (Material, from undefined; has a row)
- "JESSOP" (Vendor, from undefined; has a row)
- "YELLAND" (Vendor, from undefined; has a row)
- "DENHOLM" (Vendor, from undefined; has a row)
- "3261071" (Job, from undefined; has a row)
- "CNC 26" (Work Center, from undefined; has a row)
- "operation 117" (Job Operation, from undefined; has a row)
- "ZEN-GEA-491" (Material, from undefined; has a row)
- "3261292" (Job, from undefined; has a row)
- "VALEN" (Employee, from undefined; has a row)
- "YAMAA" (Employee, from undefined; has a row)
- "SEFTON" (Vendor, from undefined; has a row)
- "GAR-HAN-491" (Material, from undefined; has a row)
- "PO 127" (Purchase Order, from undefined; has a row)
- "ASHBD" (Employee, from undefined; has a row)
- "UNDEX" (Employee, from undefined; has a row)
- "3261232" (Job, from undefined; has a row)
- "52220" (Sales Order, from undefined; has a row)
- "HOLVANE" (Customer, from undefined; has a row)
- "ULM-PRO-460" (Material, from undefined; has a row)
- "3261502" (Job, from undefined; has a row)
- "PO 106" (Purchase Order, from undefined; has a row)
- "3261539" (Job, from undefined; has a row)
- "51040" (Sales Order, from undefined; has a row)
- "IDDESLEY" (Vendor, from undefined; has a row)
- "NORVELL" (Customer, from undefined; has a row)
- "OAK-MOT-775" (Material, from undefined; has a row)
- "3261322" (Job, from undefined; has a row)
- "ISTRATA" (Customer, from undefined; has a row)
- "DRILL-A" (Work Center, from undefined; has a row)
- "LAR-VAL-791" (Material, from undefined; has a row)
- "3261510" (Job, from undefined; has a row)
- "52119" (Sales Order, from undefined; has a row)
- "BRAMC" (Employee, from undefined; has a row)
- "VAR-LEN-649" (Material, from undefined; has a row)
- "NETHERBY" (Vendor, from undefined; has a row)
- "LASER" (Work Center, from undefined; has a row)
- "ASH-CLA-844" (Material, from undefined; has a row)
- "YAR-SEN-658" (Material, from undefined; has a row)
- "52017" (Sales Order, from undefined; has a row)
- "3261249" (Job, from undefined; has a row)
- "punch 105" (Time Punch, from undefined; has a row)
- "operation 4" (Job Operation, from undefined; has a row)
- "52123" (Sales Order, from undefined; has a row)
- "ELKHORN" (Customer, from undefined; has a row)
- "3261659" (Job, from undefined; has a row)
- "FUENP" (Employee, from undefined; has a row)
- "ARDENT" (Vendor, from undefined; has a row)
- "IST-NOZ-790" (Material, from undefined; has a row)
- "operation 8" (Job Operation, from undefined; has a row)
- "3261168" (Job, from undefined; has a row)
- "CNC 27" (Work Center, from undefined; has a row)
- "operation 6" (Job Operation, from undefined; has a row)
- "IVESDALE" (Customer, from undefined; has a row)
- "3261417" (Job, from undefined; has a row)
- "OSTRY" (Employee, from undefined; has a row)
- "HADLEY" (Vendor, from undefined; has a row)
- "operation 103" (Job Operation, from undefined; has a row)
- "ALT-COU-382" (Material, from undefined; has a row)
- "FAIRY" (Employee, from undefined; has a row)
- "CASTC" (Employee, from undefined; has a row)
- "52126" (Sales Order, from undefined; has a row)
- "3260401" (Job, from undefined; has a row)
- "STA-BRA-845" (Material, from undefined; has a row)
- "ESPOK" (Employee, from undefined; has a row)
- "7075-PLT" (Material, from undefined; has a row)
- "LABEL-PRN" (Equipment, from undefined; has a row)
- "operation 107" (Job Operation, from undefined; has a row)
- "WHITLOW" (Vendor, from undefined; has a row)
- "TORQUE-WR" (Equipment, from undefined; has a row)
- "IVE-PRO-736" (Material, from undefined; has a row)
- "HALVA" (Employee, from undefined; has a row)
- "operation 106" (Job Operation, from undefined; has a row)
- "SCISSOR-LIFT" (Equipment, from undefined; has a row)
- "HOL-CLA-567" (Material, from undefined; has a row)
- "52077" (Sales Order, from undefined; has a row)
- "COMPARATOR" (Equipment, from undefined; has a row)
- "52202" (Sales Order, from undefined; has a row)
- "PO 109" (Purchase Order, from undefined; has a row)
- "3261105" (Job, from undefined; has a row)
- "3261356" (Job, from undefined; has a row)
- "punch 2" (Time Punch, from undefined; has a row)
- "PED-GRIND" (Equipment, from undefined; has a row)
- "ARBOR-PRESS" (Equipment, from undefined; has a row)
- "PO 110" (Purchase Order, from undefined; has a row)
- "punch 104" (Time Punch, from undefined; has a row)
- "PEEK-ROD" (Material, from undefined; has a row)
- "BORE-MIC" (Equipment, from undefined; has a row)
- "PRESETTER" (Equipment, from undefined; has a row)
- "52224" (Sales Order, from undefined; has a row)
- "CAL-SPA-414" (Material, from undefined; has a row)
- "GLE-HAN-830" (Material, from undefined; has a row)
- "PO 112" (Purchase Order, from undefined; has a row)
- "WEXLO" (Employee, from undefined; has a row)
- "DEL-LEN-597" (Material, from undefined; has a row)
- "PO 108" (Purchase Order, from undefined; has a row)
- "BRA-PRO-406" (Material, from undefined; has a row)
- "3261396" (Job, from undefined; has a row)
- "52240" (Sales Order, from undefined; has a row)
- "HONE" (Work Center, from undefined; has a row)
- "THORLEY" (Vendor, from undefined; has a row)
- "operation 101" (Job Operation, from undefined; has a row)
- "SALIV" (Employee, from undefined; has a row)
- "DELRIN-ROD" (Material, from undefined; has a row)
- "PO 104" (Purchase Order, from undefined; has a row)
- "operation 113" (Job Operation, from undefined; has a row)
- "CNC 28" (Work Center, from undefined; has a row)
- "EDM-A" (Work Center, from undefined; has a row)
- "GARNELL" (Customer, from undefined; has a row)
- "FINAL INSP" (Work Center, from undefined; has a row)
- "WES-CLA-430" (Material, from undefined; has a row)
- "US-CLEANER" (Equipment, from undefined; has a row)
- "3261618" (Job, from undefined; has a row)
- "BIR-VAL-676" (Material, from undefined; has a row)
- "3261315" (Job, from undefined; has a row)
- "KOWAL" (Employee, from undefined; has a row)
- "VARDEN" (Customer, from undefined; has a row)
- "52007" (Sales Order, from undefined; has a row)
- "ABERE" (Employee, from undefined; has a row)
- "PENROSE" (Vendor, from undefined; has a row)
- "PO 123" (Purchase Order, from undefined; has a row)
- "MORETON" (Vendor, from undefined; has a row)
- "52154" (Sales Order, from undefined; has a row)
- "operation 118" (Job Operation, from undefined; has a row)
- "3261021" (Job, from undefined; has a row)
- "RASME" (Employee, from undefined; has a row)
- "VISE-SET" (Equipment, from undefined; has a row)
- "3261558" (Job, from undefined; has a row)
- "CNC 24" (Work Center, from undefined; has a row)
- "punch 101" (Time Punch, from undefined; has a row)
- "52250" (Sales Order, from undefined; has a row)
- "operation 12" (Job Operation, from undefined; has a row)
- "HYDMECH" (Vendor, from undefined; has a row)
- "CNC 29" (Work Center, from undefined; has a row)
- "EASTCOTE" (Vendor, from undefined; has a row)
- "3261193" (Job, from undefined; has a row)
- "maintenance 2" (Maintenance Issue, from undefined; has a row)
- "3261267" (Job, from undefined; has a row)
- "52031" (Sales Order, from undefined; has a row)
- "TEL-HAN-723" (Material, from undefined; has a row)
- "PO 114" (Purchase Order, from undefined; has a row)
- "DRAYCOTT" (Vendor, from undefined; has a row)
- "KENYON" (Vendor, from undefined; has a row)
- "52148" (Sales Order, from undefined; has a row)
- "PO 1" (Purchase Order, from undefined; has a row)
- "CARDJ" (Employee, from undefined; has a row)
- "DAHLC" (Employee, from undefined; has a row)
- "operation 11" (Job Operation, from undefined; has a row)
- "operation 111" (Job Operation, from undefined; has a row)
- "PO 122" (Purchase Order, from undefined; has a row)
- "PO 111" (Purchase Order, from undefined; has a row)
- "HARTWELL" (Vendor, from undefined; has a row)
- "3261476" (Job, from undefined; has a row)
- "3261495" (Job, from undefined; has a row)
- "PETRX" (Employee, from undefined; has a row)
- "PO 101" (Purchase Order, from undefined; has a row)
- "SANDF" (Employee, from undefined; has a row)
- "WHITC" (Employee, from undefined; has a row)
- "52129" (Sales Order, from undefined; has a row)
- "52181" (Sales Order, from undefined; has a row)
- "GRIND-A" (Work Center, from undefined; has a row)
- "ASHGROVE" (Customer, from undefined; has a row)
- "MEROVIA" (Customer, from undefined; has a row)
- "HAR-IMP-742" (Material, from undefined; has a row)
- "operation 15" (Job Operation, from undefined; has a row)
- "3261095" (Job, from undefined; has a row)
- "ROSMERE" (Customer, from undefined; has a row)
- "52024" (Sales Order, from undefined; has a row)
- "PO 120" (Purchase Order, from undefined; has a row)
- "OAKHURST" (Customer, from undefined; has a row)
- "FALCREST" (Customer, from undefined; has a row)
- "3261217" (Job, from undefined; has a row)
- "PO 129" (Purchase Order, from undefined; has a row)
- "3260390" (Job, from undefined; has a row)
- "PACHB" (Employee, from undefined; has a row)
- "BRANE" (Employee, from undefined; has a row)
- "3261519" (Job, from undefined; has a row)
- "QUILG" (Employee, from undefined; has a row)
- "IVERT" (Employee, from undefined; has a row)
- "LOWTHER" (Vendor, from undefined; has a row)
- "IBARE" (Employee, from undefined; has a row)
- "PO 103" (Purchase Order, from undefined; has a row)
- "operation 112" (Job Operation, from undefined; has a row)
- "NYLON-ROD" (Material, from undefined; has a row)
- "ROS-LEN-348" (Material, from undefined; has a row)
- "ZENTRIX" (Customer, from undefined; has a row)
- "GRANTON" (Vendor, from undefined; has a row)
- "GLENFORD" (Customer, from undefined; has a row)
- "ELK-CLA-763" (Material, from undefined; has a row)
- "THREAD-RINGS" (Equipment, from undefined; has a row)
- "FL-HYSTER" (Equipment, from undefined; has a row)
- "UPWOOD" (Vendor, from undefined; has a row)
- "INVERLY" (Vendor, from undefined; has a row)
- "OKAFO" (Employee, from undefined; has a row)
- "operation 10" (Job Operation, from undefined; has a row)
- "operation 108" (Job Operation, from undefined; has a row)
- "CRESSWEL" (Vendor, from undefined; has a row)
- "BIRCHMON" (Customer, from undefined; has a row)
- "EVRANT" (Customer, from undefined; has a row)
- "3261666" (Job, from undefined; has a row)
- "PO 124" (Purchase Order, from undefined; has a row)
- "FENWICK" (Customer, from undefined; has a row)
- "ROURM" (Employee, from undefined; has a row)
- "MER-NOZ-442" (Material, from undefined; has a row)
- "AINSDALE" (Vendor, from undefined; has a row)
- "HARGG" (Employee, from undefined; has a row)
- "NGUD" (Employee, from undefined; has a row)
- "TELLURAN" (Customer, from undefined; has a row)
- "HT-STAND" (Equipment, from undefined; has a row)
- "ENGSJ" (Employee, from undefined; has a row)
- "WESTBROO" (Customer, from undefined; has a row)
- "OTTOWAY" (Vendor, from undefined; has a row)
- "ALEXR" (Employee, from undefined; has a row)
- "PO 2" (Purchase Order, from undefined; has a row)
- "operation 9" (Job Operation, from undefined; has a row)
- "BELLCOUR" (Vendor, from undefined; has a row)
- "52227" (Sales Order, from undefined; has a row)
- "DORSD" (Employee, from undefined; has a row)
- "operation 119" (Job Operation, from undefined; has a row)
- "52068" (Sales Order, from undefined; has a row)
- "DUNMORE" (Customer, from undefined; has a row)
- "LOMARCK" (Customer, from undefined; has a row)
- "operation 110" (Job Operation, from undefined; has a row)
- "operation 109" (Job Operation, from undefined; has a row)
- "operation 116" (Job Operation, from undefined; has a row)
- "YARDLEY" (Customer, from undefined; has a row)
- "operation 13" (Job Operation, from undefined; has a row)
- "FARLEIGH" (Vendor, from undefined; has a row)
- "3261626" (Job, from undefined; has a row)
- "PO 119" (Purchase Order, from undefined; has a row)
- "punch 5" (Time Punch, from undefined; has a row)
- "52138" (Sales Order, from undefined; has a row)
- "PO 113" (Purchase Order, from undefined; has a row)
- "PO 126" (Purchase Order, from undefined; has a row)
- "CS-1018-PLT" (Material, from undefined; has a row)
- "52108" (Sales Order, from undefined; has a row)
- "HARLOW" (Customer, from undefined; has a row)
- "52212" (Sales Order, from undefined; has a row)
- "DUN-SEN-543" (Material, from undefined; has a row)
- "CNC 4" (Work Center, from undefined; has a row)
- "CALDERON" (Customer, from undefined; has a row)
- "NILSN" (Employee, from undefined; has a row)
- "52087" (Sales Order, from undefined; has a row)
- "52056" (Sales Order, from undefined; has a row)
- "operation 102" (Job Operation, from undefined; has a row)
- "KINCH" (Employee, from undefined; has a row)
- "CHIP-VAC" (Equipment, from undefined; has a row)
- "operation 120" (Job Operation, from undefined; has a row)
- "SS-303-ROD" (Material, from undefined; has a row)
- "operation 2" (Job Operation, from undefined; has a row)
- "52199" (Sales Order, from undefined; has a row)
- "3261124" (Job, from undefined; has a row)
- "JABLD" (Employee, from undefined; has a row)
- "52141" (Sales Order, from undefined; has a row)
- "FEN-MAN-728" (Material, from undefined; has a row)
- "3261434" (Job, from undefined; has a row)
- "PO 117" (Purchase Order, from undefined; has a row)
- "PO 102" (Purchase Order, from undefined; has a row)
- "operation 14" (Job Operation, from undefined; has a row)
- "LOM-COU-587" (Material, from undefined; has a row)
- "HARDNESS" (Equipment, from undefined; has a row)
- "PO 105" (Purchase Order, from undefined; has a row)
- "52158" (Sales Order, from undefined; has a row)
- "punch 1" (Time Punch, from undefined; has a row)
- "QUINTARA" (Customer, from undefined; has a row)
- "maintenance 104" (Maintenance Issue, from undefined; has a row)
- "NAKAB" (Employee, from undefined; has a row)
- "3261364" (Job, from undefined; has a row)
- "KES-IMP-762" (Material, from undefined; has a row)
- "52190" (Sales Order, from undefined; has a row)
- "3261692" (Job, from undefined; has a row)
- "3261347" (Job, from undefined; has a row)
- "PO 115" (Purchase Order, from undefined; has a row)
- "operation 3" (Job Operation, from undefined; has a row)

Rows changed that match a labelled source piece (6):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper not working - forklift backed up at dock with no beeper (near miss, nobody hurt); unit tagged out until maintenance replaces it","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; operator reports slow spindle warm-up. Diagnosed 2026-11-10 by Diep Nguyen: worn spindle bearing (grinding at low RPM), not the warm-up routine. Replacement bearing ordered from the machine builder, about 10 days out; run CNC 2 at reduced speed until replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"three saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until pin gage set (GAGE-PIN-OLD) is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-ab05: updated Job 3260357: Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-15" -> "2026-12-12"

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech band saw blade; the old blade goes back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-03","Description":"Pin gage set needs recalibration; INSPECT-2 down until gauge is recalibrated","Status":"Open"}
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until pin gage set (GAGE-PIN-OLD) is recalibrated" -> "New HILL pin gage set in use from 2026-11-08; old set GAGE-PIN-OLD retired"
- ux-z04: updated Maintenance 4: Description "Pin gage set needs recalibration; INSPECT-2 down until gauge is recalibrated" -> "Pin gage set GAGE-PIN-OLD retired rather than recalibrated; new HILL pin gage set in use on INSPECT-2 as of 2026-11-08", Status "Open" -> "Closed"
- ux-ab05: created Sales_Order 52251: {"Sales_Order":52251,"Customer":"EXATRON","Customer_PO":"n/a","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in (4140-BAR-1.25) for job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire","Status":"Open"}
- ux-an02: updated Sales_Order 51012: Status "Open" -> "Closed"
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (6):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa03: a new Maintenance row (Work_Center, Opened, Description, Status) [the label: filed]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (2):

- graph_relate {"dependency":"a depends on b","a":"i441","b":"i239","how":"waits on"} -> i441 and i239 are already related in this note
- graph_relate {"a":"i455","b":"i456","dependency":"a depends on b","how":"wants"} -> i455 and i456 are already related in this note

Caller calls refused (22):

- trade_create_record {"data":{"Name":"Kvouskirk Metals","Status":"Active","Supplies":"bar stock","Vendor":"KVOUSKIRK"},"entity":"dbo_Vendor","node":"i413"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Equipment":"SAW-BLADE","Description":"Swapped the Hyd-Mech band saw blade; the old blade goes back to Breskund for resharpening.","Status":"Closed"},"node":"i84 -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_read_records {"entity":"dbo_Employee","filter":"First_Name eq 'Darrin' and Last_Name startswith('S')","select":"Employee,First_Name,Last_Name"} -> Syntax error at position 47 in \u0027First_Name eq \u0027Darrin\u0027 and Last_Name startswith(\u0027S\u0027)\u0027.
- production_create_record {"node":"i419","data":{"Equipment":"GAGE-PIN-OLD","Description":"Pin gage set needs recalibration; INSPECT-2 down until gauge is recalibrated","Status":"Open"},"entity":" -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_read_worked {"node":"i227","read":"trade_read_records dbo_Customer filter=Customer eq 'MONTANA'","key":"MONTANA"} -> no read has the reference \
- production_create_record {"entity":"dbo_Maintenance","data":{"Equipment":"FL-TOYOTA","Status":"Open","Description":"Backup beeper not working - forklift backed up at dock with no beeper (near mis -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGDT"},"node":"i430"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- graph_read_worked {"key":"NGUD","node":"i218","read":"r54"} -> i218 is already tied to people:dbo_Employee:NGDT; a node stands for one row of an oracle
- trade_create_record {"data":{"Amount":null,"Description":"Replacement spindle bearing for CNC 2 (machine builder, ~10 day lead time)","Order_Date":"2026-11-10","Status":"Open","Vendor":null} -> Request validation failed: Invalid value for field Vendor in request body.
- trade_create_record {"data":{"Amount":null,"Description":"Replacement spindle bearing for CNC 2 (machine builder, ~10 day lead time)","Order_Date":"2026-11-10","Status":"Open"},"entity":"dbo -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":52251,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Description":"4140 bar 1.25 in (4140-BAR-1.25) for job 3260357","Status":"Open","Vendor":"METALSUP"},"entity":"dbo_Purchase_Order"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- graph_read_worked {"key":"52251","node":"s32","read":"r70"} -> no node \
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"AL-6061-BAR-2"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C2"},"keys":{"Material":"TI-BAR-1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"entity":"dbo_Maintenance","data":{"Equipment":"FL-TOYOTA","Description":"Slow leak in the front left tire","Status":"Open"},"node":"i442"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Material","first":20,"after":"W3siRW50aXR5TmFtZSI6ImRib19TYWxlc19PcmRlciIsIkZpZWxkTmFtZSI6IlNhbGVzX09yZGVyIiwiRmllbGRWYWx1ZSI6NTIwMzEsIkRpcmVjdGlvbiI6MH1d" -> Pagination token is not well formed because Sales_Order is not valid.
- production_read_records {"entity":"dbo_Job_Operation","first":20,"after":"W3siRW50aXR5TmFtZSI6ImRib19TYWxlc19PcmRlciIsIkZpZWxkTmFtZSI6IlNhbGVzX09yZGVyIiwiRmllbGRWYWx1ZSI6NTIwMzEsIkRpcmVjdGlvbiI6 -> Pagination token is not well formed because Sales_Order is not valid.
- production_read_records {"entity":"dbo_Material","first":100,"after":"W3siRW50aXR5TmFtZSI6ImRib19Kb2IiLCJGaWVsZE5hbWUiOiJKb2IiLCJGaWVsZFZhbHVlIjo0NDcxLCJEaXJlY3Rpb24iOjB9XQ"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_read_records {"entity":"dbo_Material","first":100,"after":"W3siRW50aXR5TmFtZSI6ImRib19Kb2IiLCJGaWVsZE5hbWUiOiJKb2IiLCJGaWVsZFZhbHVlIjo0NDcxLCJEaXJlY3Rpb24iOjB9XQ=="} -> Pagination token is not well formed because Job is not valid.
- trade_create_record {"data":{"Description":"three saw blades for the Hyd-Mech band saw","Status":"Open","Vendor":"HYDMECH"},"entity":"dbo_Purchase_Order","node":"i453"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Break room coffee maker quit again","Status":"Open"},"node":"i460"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## plain-2

New nodes made with no search for that name before it (3):

- ux-m01: "inspect-2 down" (searched for "Lucas", "EPP-D98", "gauge gage recalibrated")
- ux-ad03: "Diep says he can run setups on his own from next Monday" (searched for "Tomas Reyes")
- ux-am15: "light duty tomas" (searched for "deburr bench", "saw")

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (11):

- ux-w11: mssql:dbo_Job:4471 (existing i72 "job 4471 for TORO, part TORO-SHAFT-7"): not linked; searches: "Toro", "4471", "BSE"
- ux-y02: mssql:dbo_Purchase_Order:1 (existing i267 "Pin gage set, replacement for INSPECT-2"): not linked; searches: "HILL", "gage pins"
- ux-ab02: mssql:dbo_Work_Center:CNC 2 (existing i351 "Vertical machining center"): not linked; searches: "CNC 2", "Diep", "spindle bearing", "warm-up", "replacement bearing", "machine builder"
- ux-ab02: mssql:dbo_Maintenance:1 (existing i362 "cnc 2 spindle bearing"): a new node made instead; searches: "CNC 2", "Diep", "spindle bearing", "warm-up", "replacement bearing", "machine builder"
- ux-ab02: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "CNC 2", "Diep", "spindle bearing", "warm-up", "replacement bearing", "machine builder"
- ux-ac13: mssql:dbo_Material:TI-BAR-1 (existing i327 "The Brightline titanium bar"): not linked; searches: "rack", "titanium", "bar", "Brightline", "aluminum", "Rack C"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked; searches: "rack", "titanium", "bar", "Brightline", "aluminum", "Rack C"
- ux-am02: mssql:dbo_Job:3260455 (existing i108 "job 3260455 for BRIGHTLINE, part BL-BLANK-100"): not linked; searches: "Brightline", "blanks"
- ux-aq01: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "Diep", "CNC 5"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i253 "Hyd-Mech"): not linked; searches: "Hyd-Mech", "saw blade", "saw blades ordered"
- ux-aw10: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "Diep"

Expected links to an existing node, (c), not linked (1):

- ux-ad03: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "Tomas Reyes"

Duplicates (1):

- "cnc 2 spindle bearing" i434 (maintenance:1) after i362 (seeded), merged into it by a key

Links to a seeded node the key does not expect (27):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- marker-5: "SAW" (work_center:saw)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "EXATRON" (customer:exatron)
- ux-aa07: "NGDT" (employee:ngdt)
- ux-aa14: "SHIPPING" (work_center:shipping)
- ux-ab06: "NGDT" (employee:ngdt)
- ux-ad03: "NGDT" (employee:ngdt)
- ux-ad15: "BL-BLANK-100" (material:bl-blank-100)
- ux-af04: "EXATRON" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq01: "NGDT" (employee:ngdt)
- ux-aq07: "SAW-BLADE" (equipment:saw-blade)
- ux-aq10: "EXATRON" (customer:exatron)
- ux-aw10: "NGDT" (employee:ngdt)

The right node's rank in both orders, every search that gathered it (86):

- ux-note 13 mssql:dbo_Job:3260356: search "3260356" in Job (4 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in Work Center (1 matches): plain rank 1, jev rank 1 (p 0.71); linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in Organization (1 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in Employee (1 matches): plain rank 1, jev rank 1 (p 0.88); linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (16 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "COPPERHEAD SOCKET FLOATER" (3 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "gauge gage recalibrated" (3 matches): plain rank 2, jev rank 1 (p 0.97); linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank 1 (p 0.93); linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (2 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank 1 (p 0.89); linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F" (2 matches): plain rank 1, jev rank 1 (p 0.87); linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" in Employee (1 matches): plain rank 1, jev rank 1 (p 0.84); linked
- ux-t06 mssql:dbo_Job:3260372: search "3260372" in Job (3 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-t06 mssql:dbo_Job:3260372: search "BSE" (3 matches): plain rank 3, jev rank 1 (p 0.98); linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (3 matches): plain rank 1, jev rank 2 (p 0.83); linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" in Customer (1 matches): plain rank 1, jev rank 1 (p 0.89); linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank 1 (p 0.96); linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank 1 (p 0.93); linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" (6 matches): plain rank 1, jev rank 1 (p 0.92); linked
- ux-w11 mssql:dbo_Job:4471: search "4471" (5 matches): plain rank 1, jev rank 1 (p 0.98)
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" in Customer (1 matches): plain rank 1, jev rank 1 (p 0.9); linked
- ux-w11 mssql:dbo_Sales_Order:51007: search "4471" (5 matches): plain rank 2, jev rank 2 (p 0.96); linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank 1 (p 0.35); linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank 1 (p 0.93); linked
- ux-y02 mssql:dbo_Purchase_Order:1: search "gage pins" (3 matches): plain rank 3, jev rank 2 (p 0.53)
- ux-z01 mssql:dbo_Job:3260356: search "Exatron" (7 matches): plain rank 4, jev rank 2 (p 0.9); linked
- ux-z01 mssql:dbo_Job:3260356: search "3260356" in Job (4 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-z01 mssql:dbo_Job:3260357: search "Exatron" (7 matches): plain rank 6, jev rank 1 (p 0.98); linked
- ux-z01 mssql:dbo_Job:3260357: search "3260357" in Job (4 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" in Work Center (1 matches): plain rank 1, jev rank 1 (p 0.72); linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "gage" (2 matches): plain rank 1, jev rank 2 (p 0.82); linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin set" (4 matches): plain rank 1, jev rank 1 (p 0.74); linked
- ux-z04 mssql:dbo_Work_Center:INSPECT-2: search "gage" (2 matches): plain rank 2, jev rank 1 (p 0.96); linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (16 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" (2 matches): plain rank 1, jev rank 1 (p 0.96); linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" in Equipment (2 matches): plain rank 1, jev rank 1 (p 0.95); linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 2, jev rank 2 (p 0.92); linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (17 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (10 matches): plain rank 9, jev rank 1 (p 0.98); linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in Employee (1 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in Employee (1 matches): plain rank 1, jev rank 1 (p 0.9); linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (38 matches): plain rank 1, jev rank 1 (p 0.98)
- ux-ab02 mssql:dbo_Maintenance:1: search "spindle bearing" (2 matches): plain rank 2, jev rank 1 (p 0.29)
- ux-ab02 mssql:dbo_Maintenance:1: search "warm-up" (2 matches): plain rank 1, jev rank 1 (p 0.47)
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 2, jev rank 2 (p 0.9)
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (4 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank 1 (p 0.76); linked
- ux-ab06 mssql:dbo_Employee:NGUD: search "Diep" in Employee (2 matches): plain rank 2, jev rank 1 (p 0.96); linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Work Center (10 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "second-shift CNC operator openings" (27 matches): plain rank 3, jev rank 1 (p 0.78); linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium" (2 matches): plain rank 2, jev rank 1 (p 0.85)
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "bar" (4 matches): plain rank 2, jev rank 1 (p 0.84)
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (2 matches): plain rank 2, jev rank 1 (p 0.86)
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "bar" (4 matches): plain rank 4, jev rank 2 (p 0.04)
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank 1 (p 0.1)
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" in Material (2 matches): plain rank 2, jev rank 2 (p 0.28); linked
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" in Material (1 matches): plain rank 1, jev rank 1 (p 0.37); linked
- ux-ag03 mssql:dbo_Job:3260410: search "3260410" (3 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (5 matches): plain rank 1, jev rank 1 (p 0.92); linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (3 matches): plain rank 1, jev rank 2 (p 0.67); linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank 1 (p 0.94); linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (8 matches): plain rank 1, jev rank 1 (p 0.75); linked
- ux-al04 mssql:dbo_Job:3260455: search "Brightline" (5 matches): plain rank 5, jev rank 1 (p 0.97); linked
- ux-al04 mssql:dbo_Job:3260455: search "3260455" (3 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (5 matches): plain rank 1, jev rank 2 (p 0.94); linked
- ux-am02 mssql:dbo_Job:3260455: search "Brightline" (5 matches): plain rank 5, jev rank 1 (p 0.65)
- ux-am02 mssql:dbo_Job:3260455: search "blanks" (3 matches): plain rank 3, jev rank 1 (p 0.67)
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (5 matches): plain rank 1, jev rank 3 (p 0.54); linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank 1 (p 0.87); linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "temp worker from Staffmark" (43 matches): plain rank 1, jev rank 1 (p 0.58); linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" in Vendor (1 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" in Vendor (1 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" in Vendor (1 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank 1 (p 0.9); linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" in Work Center (2 matches): plain rank 1, jev rank 1 (p 0.9); linked
- ux-an02 mssql:dbo_Customer:EXATRON: search "Exatron" (9 matches): plain rank 1, jev rank 1 (p 0.95); linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron" (10 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (5 matches): plain rank 2, jev rank 2 (p 0.94)
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (32 matches): plain rank 1, jev rank 1 (p 0.96); linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (3 matches): plain rank 1, jev rank 2 (p 0.9)
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (3 matches): plain rank 3, jev rank 1 (p 0.96); linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (4 matches): plain rank 2, jev rank 2 (p 0.77); linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blades ordered" (4 matches): plain rank 2, jev rank 2 (p 0.72); linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (16 matches): plain rank 1, jev rank 1 (p 0.95); linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" in Employee (2 matches): plain rank 2, jev rank 2 (p 0.96)

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (3):

- graph_relate: 5
- graph_new_instance: 2
- graph_update_instance: 1

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (0):

- none

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 5, event 9, resource 2, decision 11, action 4, Organization 1, Customer 44, Vendor 45, Employee 59, Job 48, Job Operation 35, Sales Order 41, Purchase Order 34, Maintenance Issue 13, Time Punch 10, Equipment 32, Material 54, Work Center 22.

The class tree plain-2 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - Organization: 1
        - Customer: 44
        - Vendor: 45
    - Employee: 59
- commitment: 5
    - Job: 48
        - Job Operation: 35
    - Sales Order: 41
    - Purchase Order: 34
- event: 9
    - decision: 11
    - action: 4
    - Maintenance Issue: 13
    - Time Punch: 10
- resource: 2
    - Equipment: 32
    - Material: 54
    - Work Center: 22

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (0):

- none

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (89):

- marker-1: "Skanduzz acquisition talks" [is early talks to buy] "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-4: "Grazzalt" [covers setups until trained] "Traernax Lindqvist" -> not judged
- marker-5: "SAW-BLADE" [is a blade on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-5: "SAW-BLADE" [is sent to for resharpening] "Breskund" -> not judged
- ux-note 13: "inspect- backed up again" [is a backup at] "INSPECT-2" -> not judged
- ux-note 13: "3260356" [slips because of] "inspect- backed up again"; "3260356" depends on "inspect- backed up again" -> not judged
- ux-note 13: "3260356" [is a job for] "EXATRON" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "inspect-2 down" [is a downtime of] "INSPECT-2" -> not judged
- ux-m01: "inspect-2 down" [blocks parts for] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "inspect-2 down" -> not judged
- ux-m01: "inspect-2 down" [delays a customer] "EXATRON" -> not judged
- ux-m03: "KARLM" [thinks the shop loses money on every bearing job for] "AETRIUM" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-t07: "COH-SKT-220" [is a socket supplied to] "COHU-CA" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "ux-z03" [is a quote from] "JOHNH" -> not judged
- ux-v02: "ux-z03" [is a quote for quarterly service on] "compressor" -> not judged
- ux-w05: "Lucas is on overtime Saturday to clear the Exatron backlog" [is overtime worked by] "LUCASP"; "Lucas is on overtime Saturday to clear the Exatron backlog" depends on "LUCASP" -> not judged
- ux-w05: "Lucas is on overtime Saturday to clear the Exatron backlog" [is to clear the backlog for] "EXATRON" -> not judged
- ux-w11: "51007" [is a customer PO from] "TORO" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "51007" [is to be rushed ahead of the work for] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is still waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z04: "new HILL set" [replaces] "GAGE-PIN-OLD" -> not judged
- ux-z04: "new HILL set" [is supplied by] "HILL"; "new HILL set" depends on "HILL" -> not judged
- ux-z04: "new HILL set" [is in use on] "INSPECT-2" -> not judged
- ux-z04: "GAGE-PIN-OLD" [was in use on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z05: "thanksgiving closure" [moves shipping pickups at] "SHIPPING" -> not judged
- ux-aa03: "coolant concentration" [is a coolant check on] "CNC 1" (Maintenance.Work_Center of 5 is CNC 1) -> agrees
- ux-aa05: "forklift near miss" [is a fault on] "FL-TOYOTA" -> not judged
- ux-aa07: "Diep's starting rate is set at 21.50 an hour with a review at 90 days" [sets the starting rate of] "NGDT" -> not judged
- ux-aa07: "Diep's starting rate is set at 21.50 an hour with a review at 90 days" [sets the starting rate of] "NGUD" -> not judged
- ux-aa13: "October scrap rate came in at 2.1 percent" [improves the scrap rate on] "CNC 2" -> not judged
- ux-aa14: "LOWB" [covers shipping sign-off for] "VEGM" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "maintenance 1" [is a fault on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "maintenance 1" [is fixed by] "replacement bearing for CNC 2" -> not judged
- ux-ab02: "run CNC 2 at reduced speed until the replacement bearing arrives" [sets the run speed of] "CNC 2" -> not judged
- ux-ab02: "run CNC 2 at reduced speed until the replacement bearing arrives" [works around] "maintenance 1" -> not judged
- ux-ab05: "3260357" [is a repeat order for] "EXATRON" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab06: "two second-shift CNC operator openings" [is posted to cover the idle time on] "CNC 3" -> not judged
- ux-ab06: "Diep will train whoever starts first" [is training for the first hire from] "two second-shift CNC operator openings"; "Diep will train whoever starts first" depends on "two second-shift CNC operator openings" -> not judged
- ux-ab06: "Diep will train whoever starts first" [is a training by] "NGDT"; "Diep will train whoever starts first" depends on "NGDT" -> not judged
- ux-ab06: "Diep will train whoever starts first" [is a training by] "NGUD"; "Diep will train whoever starts first" depends on "NGUD" -> not judged
- ux-ac13: "Rack C1" [is a half of Rack C] "Rack C" -> not judged
- ux-ac13: "Rack C2" [is a half of Rack C] "Rack C" -> not judged
- ux-ac13: "Rack C1" [holds] "TI-BAR-1" -> not judged
- ux-ad03: "Tomas Reyes finished his first week on CNC 3" [is a first week on] "CNC 3" -> not judged
- ux-ad03: "Diep says he can run setups on his own from next Monday" [is a decision by] "NGDT" -> not judged
- ux-ad03: "Diep says he can run setups on his own from next Monday" [allows running setups on his own for] "REYT"; "Diep says he can run setups on his own from next Monday" depends on "REYT" -> not judged
- ux-ad15: "Rack C1" [holds the aluminum (AL-6061-BAR-2)] "AL-6061-BAR-2" -> not judged
- ux-ad15: "Rack C2" [holds the titanium (TI-BAR-1)] "TI-BAR-1" -> not judged
- ux-ad15: "Rack C2" [holds the titanium (BL-BLANK-100)] "BL-BLANK-100" -> not judged
- ux-ae15: "coolant dosing changes to 6 percent instead of 5" [changes the dosing for] "coolant concentration" -> not judged
- ux-af04: "Exatron burr problem" [is a burr problem on work for] "EXATRON" -> not judged
- ux-af04: "There are no plans for layoffs" [is a no-layoff decision after] "Exatron burr problem" -> not judged
- ux-ag03: "3260410" [is a new order from] "EXATRON" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is a new order for 500 of] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "BRIGHTLINE" [agreed to hold the current unit price on the blanks] "BL-BLANK-100"; "BRIGHTLINE" depends on "BL-BLANK-100" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-ai06: "Saturday overtime is paid at time and a half" [depends on hours reported to] "payroll" -> not judged
- ux-ai06: "Lucas is on overtime Saturday to clear the Exatron backlog" [is worked under] "Saturday overtime is paid at time and a half" -> not judged
- ux-aj02: "floater due date moved" [is a decision by] "EXATRON" -> not judged
- ux-aj02: "floater due date moved" [changes the due date for] "EPP-D98-2-B" -> not judged
- ux-aj09: "forklift tire leak" [is a fault on] "FL-TOYOTA" (Maintenance.Equipment of 7 is empty) -> the column is empty
- ux-aj10: "Tomas passed his 90-day review early" [is a review passed by] "REYT" -> not judged
- ux-ak03: "first floaters shipped" [ships 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment to] "EXATRON" -> not judged
- ux-al04: "51036" [is the PO for] "3260455"; "3260455" depends on "51036" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-al04: "51036" [is a customer PO from] "BRIGHTLINE" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-am02: "BL-BLANK-100" [are blanks for] "BRIGHTLINE" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is supplied by] "STAFFMRK" -> not judged
- ux-am06: "ending Andre's assignment" [ends the assignment of] "Andre" -> not judged
- ux-am10: "MASTERFL" [is cheaper than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "BLASER" [is cheaper than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "REYT" [strained] "strained back" -> not judged
- ux-am15: "REYT" [is on this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "REYT" [is off instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "raising Exatron's floater price to 15.10 from January" [raises the floater price of] "EPP-D98-2-B" -> not judged
- ux-ao04: "Kayla's temp assignment" [is a temp assignment for] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute over an invoice to] "EXATRON" -> not judged
- ux-aq01: "NGDT" [is running this afternoon] "CNC 5" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-aq07: "three saw blades for the Hyd-Mech" [is an order of saw blades for] "SAW" (no column and no table joins purchase_order and work_center) -> the source cannot hold it
- ux-aq07: "three saw blades for the Hyd-Mech" [is an order for] "SAW-BLADE" (no column and no table joins purchase_order and equipment) -> the source cannot hold it
- ux-aq10: "layoff plan" [is a layoff plan tied to the volume of] "EXATRON"; "layoff plan" depends on "EXATRON" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a fault on] "break room coffee maker" -> not judged
- ux-au04: "the permanent job" [is the permanent job accepted by] "Kayla" -> not judged
- ux-au04: "Kayla's temp assignment" [ends when] "the permanent job"; "the permanent job" depends on "Kayla's temp assignment" -> not judged
- ux-au13: "the new mats" [helps work at] "CNC 3" -> not judged

Phrases used (77):

- is a fault on (4)
- covers setups on (2)
- is a job for (2)
- is a customer po from (2)
- is supplied by (2)
- sets the starting rate of (2)
- is a training by (2)
- is a half of rack c (2)
- is a decision by (2)
- is cheaper than (2)
- is early talks to buy (1)
- covers setups until trained (1)
- is a blade on (1)
- is sent to for resharpening (1)
- is a backup at (1)
- slips because of (1)
- is checking material for (1)
- is a downtime of (1)
- blocks parts for (1)
- delays a customer (1)
- thinks the shop loses money on every bearing job for (1)
- is a socket supplied to (1)
- is a quote from (1)
- is a quote for quarterly service on (1)
- is overtime worked by (1)
- is to clear the backlog for (1)
- is to be rushed ahead of the work for (1)
- invoiced (1)
- is still waiting on (1)
- replaces (1)
- is in use on (1)
- was in use on (1)
- moves shipping pickups at (1)
- is a coolant check on (1)
- improves the scrap rate on (1)
- covers shipping sign-off for (1)
- is fixed by (1)
- sets the run speed of (1)
- works around (1)
- is a repeat order for (1)
- is posted to cover the idle time on (1)
- is training for the first hire from (1)
- holds (1)
- is a first week on (1)
- allows running setups on his own for (1)
- holds the aluminum (al-6061-bar-2) (1)
- holds the titanium (ti-bar-1) (1)
- holds the titanium (bl-blank-100) (1)
- changes the dosing for (1)
- is a burr problem on work for (1)
- is a no-layoff decision after (1)
- is a new order from (1)
- is a new order for 500 of (1)
- agreed to hold the current unit price on the blanks (1)
- depends on hours reported to (1)
- is worked under (1)
- changes the due date for (1)
- is a review passed by (1)
- ships 250 of (1)
- is a shipment to (1)
- is the po for (1)
- are blanks for (1)
- ends the assignment of (1)
- strained (1)
- is on this week (1)
- is off instead of (1)
- raises the floater price of (1)
- is a temp assignment for (1)
- is a dispute over an invoice to (1)
- is running this afternoon (1)
- is an order of saw blades for (1)
- is an order for (1)
- is a layoff plan tied to the volume of (1)
- is posted next to (1)
- is the permanent job accepted by (1)
- ends when (1)
- helps work at (1)

Dependencies (13):

- ux-note 13: "3260356" [slips because of] "inspect- backed up again"; "3260356" depends on "inspect- backed up again"
- ux-m01: "inspect-2 down" [blocks parts for] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "inspect-2 down"
- ux-w05: "Lucas is on overtime Saturday to clear the Exatron backlog" [is overtime worked by] "LUCASP"; "Lucas is on overtime Saturday to clear the Exatron backlog" depends on "LUCASP"
- ux-z01: "3260357" [is still waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-z04: "new HILL set" [is supplied by] "HILL"; "new HILL set" depends on "HILL"
- ux-ab06: "Diep will train whoever starts first" [is training for the first hire from] "two second-shift CNC operator openings"; "Diep will train whoever starts first" depends on "two second-shift CNC operator openings"
- ux-ab06: "Diep will train whoever starts first" [is a training by] "NGDT"; "Diep will train whoever starts first" depends on "NGDT"
- ux-ab06: "Diep will train whoever starts first" [is a training by] "NGUD"; "Diep will train whoever starts first" depends on "NGUD"
- ux-ad03: "Diep says he can run setups on his own from next Monday" [allows running setups on his own for] "REYT"; "Diep says he can run setups on his own from next Monday" depends on "REYT"
- ux-ai04: "BRIGHTLINE" [agreed to hold the current unit price on the blanks] "BL-BLANK-100"; "BRIGHTLINE" depends on "BL-BLANK-100"
- ux-al04: "51036" [is the PO for] "3260455"; "3260455" depends on "51036"
- ux-aq10: "layoff plan" [is a layoff plan tied to the volume of] "EXATRON"; "layoff plan" depends on "EXATRON"
- ux-au04: "Kayla's temp assignment" [ends when] "the permanent job"; "the permanent job" depends on "Kayla's temp assignment"

Relationships that contradict the source (1):

- ux-w11: "51007" [is to be rushed ahead of the work for] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)

Relationships the source cannot hold (4):

- ux-m03: "KARLM" [thinks the shop loses money on every bearing job for] "AETRIUM" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)
- ux-aq07: "three saw blades for the Hyd-Mech" [is an order of saw blades for] "SAW" (no column and no table joins purchase_order and work_center)
- ux-aq07: "three saw blades for the Hyd-Mech" [is an order for] "SAW-BLADE" (no column and no table joins purchase_order and equipment)

Relationships where the source's column is empty (1):

- ux-aj09: "forklift tire leak" [is a fault on] "FL-TOYOTA" (Maintenance.Equipment of 7 is empty)

Relationships a third table could hold, with no such row (6):

- ux-aa14: "LOWB" [covers shipping sign-off for] "VEGM" (no Time_Punch row points at both)
- ux-am10: "MASTERFL" [is cheaper than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am10: "BLASER" [is cheaper than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am15: "REYT" [is on this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "REYT" [is off instead of] "SAW" (no Time_Punch row points at both)
- ux-aq01: "NGDT" [is running this afternoon] "CNC 5" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (14):

- ux-v02: "ux-z03" [is a quote from] "JOHNH"
- ux-v02: "ux-z03" [is a quote for quarterly service on] "compressor"
- ux-z05: "thanksgiving closure" [moves shipping pickups at] "SHIPPING"
- ux-ac13: "Rack C1" [is a half of Rack C] "Rack C"
- ux-ac13: "Rack C2" [is a half of Rack C] "Rack C"
- ux-ac13: "Rack C1" [holds] "TI-BAR-1"
- ux-ad15: "Rack C1" [holds the aluminum (AL-6061-BAR-2)] "AL-6061-BAR-2"
- ux-ad15: "Rack C2" [holds the titanium (TI-BAR-1)] "TI-BAR-1"
- ux-ad15: "Rack C2" [holds the titanium (BL-BLANK-100)] "BL-BLANK-100"
- ux-af04: "Exatron burr problem" [is a burr problem on work for] "EXATRON"
- ux-af04: "There are no plans for layoffs" [is a no-layoff decision after] "Exatron burr problem"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a fault on] "break room coffee maker"
- ux-au13: "the new mats" [helps work at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (14):

- marker-5: created dbo_Maintenance 3, filed on "SAW-BLADE" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Work Center): the node's own row
- ux-m01: created dbo_Maintenance 4, filed on "inspect-2 down" (Maintenance Issue): no node stands for that row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (Maintenance Issue): the node's own row
- ux-aa05: created dbo_Maintenance 6, filed on "forklift near miss" (Maintenance Issue): no node stands for that row
- ux-ab02: updated dbo_Maintenance 1, filed on "maintenance 1" (Maintenance Issue): the node's own row
- ux-ag03: updated dbo_Job 3260410, filed on "3260410" (Job): the node's own row
- ux-aj02: updated dbo_Job 3260357, filed on "floater due date moved" (decision): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "floater due date moved" (decision): the row's node is "3260410", not related to it [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Maintenance Issue): the node's own row
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades for the Hyd-Mech" (Purchase Order): the node's own row
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (Maintenance Issue): no node stands for that row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (11):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ab02: mssql:dbo_Work_Center:CNC 2
- ux-ab02: mssql:dbo_Employee:NGUD
- ux-ac13: mssql:dbo_Material:TI-BAR-1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad03: mssql:dbo_Employee:NGUD
- ux-am02: mssql:dbo_Job:3260455
- ux-aq01: mssql:dbo_Employee:NGUD
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aw10: mssql:dbo_Employee:NGUD

Links to a wrong row (8):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-aa07: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-ab06: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-ad03: "NGDT" is tied to employee:ngdt, not one of employee:reyt, employee:ngud
- ux-ad15: "BL-BLANK-100" is tied to material:bl-blank-100, not one of material:ti-bar-1, material:al-6061-bar-2
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr
- ux-aq01: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-aw10: "NGDT" is tied to employee:ngdt, not one of employee:ngud

Unwanted nodes (15):

- "year-end bonus pool" (resource): the bonus pool
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (Equipment): assembly fixtures
- "ux-z03" (commitment): ux-z03 (a note's code)
- "compressor" (Equipment): compressor
- "thanksgiving closure" (event): the note's own event
- "Rack C" (Equipment): rack C
- "Rack C1" (Equipment): rack C1
- "Rack C2" (Equipment): rack C2
- "Exatron burr problem" (event): the Exatron burr problem
- "holiday schedule" (resource): holiday schedule
- "time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker
- "the new mats" (Equipment): the new mats

Unlabelled nodes (31):

- "Skanduzz acquisition talks" (event, from marker-1)
- "inspect- backed up again" (Maintenance Issue, from ux-note 13)
- "inspect-2 down" (Maintenance Issue, from ux-m01)
- "Lucas is on overtime Saturday to clear the Exatron backlog" (action, from ux-w05)
- "forklift near miss" (Maintenance Issue, from ux-aa05)
- "Diep's starting rate is set at 21.50 an hour with a review at 90 days" (decision, from ux-aa07)
- "October scrap rate came in at 2.1 percent" (event, from ux-aa13)
- "replacement bearing for CNC 2" (Purchase Order, from ux-ab02)
- "run CNC 2 at reduced speed until the replacement bearing arrives" (decision, from ux-ab02)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "Diep will train whoever starts first" (commitment, from ux-ab06)
- "meeting notes" (event, from ux-ab11)
- "Tomas Reyes finished his first week on CNC 3" (action, from ux-ad03)
- "Diep says he can run setups on his own from next Monday" (decision, from ux-ad03)
- "coolant dosing changes to 6 percent instead of 5" (decision, from ux-ae15)
- "There are no plans for layoffs" (decision, from ux-af04)
- "payroll" (agent, from ux-ai06)
- "Saturday overtime is paid at time and a half" (decision, from ux-ai06)
- "floater due date moved" (decision, from ux-aj02)
- "Tomas passed his 90-day review early" (action, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "ending Andre's assignment" (decision, from ux-am06)
- "strained back" (event, from ux-am12)
- "light duty tomas" (event, from ux-am15)
- "raising Exatron's floater price to 15.10 from January" (decision, from ux-an02)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "layoff plan" (decision, from ux-aq10)
- "coffee maker broken" (Maintenance Issue, from ux-at03)
- "the permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "new HILL set" (Equipment; likely production; not-found note)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Customer; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (0):

- none

Key and name disagree (32):

- "operation 115": tied to job_operation:115 (by a seed), its name names job:3261417
- "operation 114": tied to job_operation:114 (by a seed), its name names job:3261396
- "operation 104": tied to job_operation:104 (by a seed), its name names job:3261105
- "operation 105": tied to job_operation:105 (by a seed), its name names job:3261132
- "operation 5": tied to job_operation:5 (by a seed), its name names job:3260356
- "operation 7": tied to job_operation:7 (by a seed), its name names job:3260357
- "operation 117": tied to job_operation:117 (by a seed), its name names job:3261453
- "operation 4": tied to job_operation:4 (by a seed), its name names job:3260356
- "operation 8": tied to job_operation:8 (by a seed), its name names job:3260357
- "operation 6": tied to job_operation:6 (by a seed), its name names job:3260356
- "operation 103": tied to job_operation:103 (by a seed), its name names job:3261095
- "operation 107": tied to job_operation:107 (by a seed), its name names job:3261217
- "operation 106": tied to job_operation:106 (by a seed), its name names job:3261168
- "operation 101": tied to job_operation:101 (by a seed), its name names job:3261021
- "operation 113": tied to job_operation:113 (by a seed), its name names job:3261378
- "operation 118": tied to job_operation:118 (by a seed), its name names job:3261476
- "operation 12": tied to job_operation:12 (by a seed), its name names job:3260410
- "operation 11": tied to job_operation:11 (by a seed), its name names job:3260372
- "operation 111": tied to job_operation:111 (by a seed), its name names job:3261356
- "operation 15": tied to job_operation:15 (by a seed), its name names job:3260455
- "operation 112": tied to job_operation:112 (by a seed), its name names job:3261364
- "operation 10": tied to job_operation:10 (by a seed), its name names job:3260372
- "operation 108": tied to job_operation:108 (by a seed), its name names job:3261232
- "operation 9": tied to job_operation:9 (by a seed), its name names job:3260357
- "operation 119": tied to job_operation:119 (by a seed), its name names job:3261495
- "operation 110": tied to job_operation:110 (by a seed), its name names job:3261292
- "operation 109": tied to job_operation:109 (by a seed), its name names job:3261267
- "operation 116": tied to job_operation:116 (by a seed), its name names job:3261434
- "operation 13": tied to job_operation:13 (by a seed), its name names job:3260410
- "operation 102": tied to job_operation:102 (by a seed), its name names job:3261045
- "operation 120": tied to job_operation:120 (by a seed), its name names job:3261502
- "operation 14": tied to job_operation:14 (by a seed), its name names job:3260455

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (0):

- none

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (19):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-4 "Grazzalt" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-5 "Breskund" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-t03 "assembly fixtures" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-v02 "compressor" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-z04 "new HILL set" (Equipment): related production by class evidence (production 22, people 0, trade 0); valid without a row
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ac13 "Rack C1" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ac13 "Rack C2" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-as08 "time clock" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-au13 "the new mats" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted

Stored views that do not return exactly their row (5):

- "HANGSTER" trade dbo_Vendor HANGSTER: returns 3 rows, the keyed row among them; trade_read_records {"select": "Vendor,Name,Supplies", "entity": "dbo_Vendor", "filter": "Vendor eq 'MASTERFL' or Vendor eq 'BLASER' or Vendo
- "BLASER" trade dbo_Vendor BLASER: returns 3 rows, the keyed row among them; trade_read_records {"select": "Vendor,Name,Supplies", "entity": "dbo_Vendor", "filter": "Vendor eq 'MASTERFL' or Vendor eq 'BLASER' or Vendo
- "LOWB" people dbo_Employee LOWB: returns 2 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee", "filter": "Employee eq 'VEGM' or Employee eq 'LOWB'"}
- "VEGM" people dbo_Employee VEGM: returns 2 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee", "filter": "Employee eq 'VEGM' or Employee eq 'LOWB'"}
- "MASTERFL" trade dbo_Vendor MASTERFL: returns 3 rows, the keyed row among them; trade_read_records {"select": "Vendor,Name,Supplies", "entity": "dbo_Vendor", "filter": "Vendor eq 'MASTERFL' or Vendor eq 'BLASER' or Vendo

Stored views by class (8):

- Vendor: 7 views, 5 forms
- Material: 11 views, 5 forms
- Customer: 6 views, 4 forms
- Work Center: 8 views, 3 forms
- Equipment: 4 views, 2 forms
- Job: 6 views, 4 forms
- Employee: 10 views, 7 forms
- Maintenance Issue: 3 views, 1 form

Receipts, one by one (19):

- marker-5: created dbo_Maintenance 3, named i84: filed on i84 "SAW-BLADE" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i172: filed on i172 "INSPECT-2" (the row the node is tied to)
- ux-m01: created dbo_Maintenance 4, named i421: filed on i421 "inspect-2 down" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i140: filed on i140 "3260372" (the row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i286: filed on i286 "3260356" (the row the node is tied to)
- ux-z01: updated dbo_Job_Operation 5, no node named: filed by key on i94 "operation 5"
- ux-z01: updated dbo_Job_Operation 6, no node named: filed by key on i165 "operation 6"
- ux-aa03: created dbo_Maintenance 5, named i430: filed on i430 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i431: filed on i431 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i434: filed on i434 "cnc 2 spindle bearing" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, no node named: unattached
- ux-ab05: created dbo_Sales_Order 52251, no node named: unattached
- ux-ag03: updated dbo_Job 3260410, named i283: filed on i283 "3260410" (the row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i450: filed on i450 "floater due date moved" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i450: filed on i450 "floater due date moved" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i451: filed on i451 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: filed by key on i337 "3260357"
- ux-aq07: created dbo_Purchase_Order 4, named i462: filed on i462 "three saw blades for the Hyd-Mech" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i468: filed on i468 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (2):

- ux-al04: "BRIGHTLINE" (Customer) had trade:dbo_Customer:BRIGHTLINE; the read offered trade:dbo_Sales_Order:BRIGHTLINE
- ux-al04: "BRIGHTLINE" (Customer) had trade:dbo_Customer:BRIGHTLINE; the read offered trade:dbo_Sales_Order:BRIGHTLINE

Receipts unattached at the end (2):

- created trade dbo_Purchase_Order 3 {"Order_Date":"2026-11-10","Description":"4140 bar 1.25 in, for repeat order for job 3260357","Status":"Open","Vendor":"
- created trade dbo_Sales_Order 52251 {"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":52251,"Status":"Open","Customer_PO":""}

New nodes with a likely relationship the caller never came back for (367):

- "FOXLEY" (Vendor, from undefined; has a row)
- "PO 130" (Purchase Order, from undefined; has a row)
- "52047" (Sales Order, from undefined; has a row)
- "51031" (Sales Order, from undefined; has a row)
- "KELBOURN" (Customer, from undefined; has a row)
- "DELMORA" (Customer, from undefined; has a row)
- "PELLSTON" (Customer, from undefined; has a row)
- "PO 125" (Purchase Order, from undefined; has a row)
- "CU-110-PLT" (Material, from undefined; has a row)
- "PO 128" (Purchase Order, from undefined; has a row)
- "punch 3" (Time Punch, from undefined; has a row)
- "operation 115" (Job Operation, from undefined; has a row)
- "3261639" (Job, from undefined; has a row)
- "52234" (Sales Order, from undefined; has a row)
- "MARLOW" (Vendor, from undefined; has a row)
- "LUDGATE" (Vendor, from undefined; has a row)
- "PO 121" (Purchase Order, from undefined; has a row)
- "3261378" (Job, from undefined; has a row)
- "ULMARA" (Customer, from undefined; has a row)
- "52165" (Sales Order, from undefined; has a row)
- "TORO-SHAFT-7" (Material, from undefined; has a row)
- "SURF-PLATE" (Equipment, from undefined; has a row)
- "punch 103" (Time Punch, from undefined; has a row)
- "51036" (Sales Order, from undefined; has a row)
- "QUI-BRA-537" (Material, from undefined; has a row)
- "AETRIUM" (Customer, from undefined; has a row)
- "KEL-HAN-553" (Material, from undefined; has a row)
- "TANAQ" (Employee, from undefined; has a row)
- "3261592" (Job, from undefined; has a row)
- "KESTREL" (Customer, from undefined; has a row)
- "FAL-SEN-442" (Material, from undefined; has a row)
- "52098" (Sales Order, from undefined; has a row)
- "maintenance 105" (Maintenance Issue, from undefined; has a row)
- "51019" (Sales Order, from undefined; has a row)
- "PAL-JACK" (Equipment, from undefined; has a row)
- "AET-BRG-HSG" (Material, from undefined; has a row)
- "METALSUP" (Vendor, from undefined; has a row)
- "TOOL-O1-FLT" (Material, from undefined; has a row)
- "LINDU" (Employee, from undefined; has a row)
- "EPP-D98-1-A" (Material, from undefined; has a row)
- "operation 114" (Job Operation, from undefined; has a row)
- "EMBERLY" (Vendor, from undefined; has a row)
- "punch 4" (Time Punch, from undefined; has a row)
- "BRANDELL" (Customer, from undefined; has a row)
- "MORTW" (Employee, from undefined; has a row)
- "NOR-HAN-592" (Material, from undefined; has a row)
- "WELD-A" (Work Center, from undefined; has a row)
- "52175" (Sales Order, from undefined; has a row)
- "STANWICK" (Customer, from undefined; has a row)
- "VOSSW" (Employee, from undefined; has a row)
- "MARCD" (Employee, from undefined; has a row)
- "52062" (Sales Order, from undefined; has a row)
- "JARROW" (Customer, from undefined; has a row)
- "operation 104" (Job Operation, from undefined; has a row)
- "JAR-PRO-745" (Material, from undefined; has a row)
- "GOSFORD" (Vendor, from undefined; has a row)
- "ENGINE-HOIST" (Equipment, from undefined; has a row)
- "THORP" (Employee, from undefined; has a row)
- "LARKFIEL" (Customer, from undefined; has a row)
- "BERGT" (Employee, from undefined; has a row)
- "51012" (Sales Order, from undefined; has a row)
- "BRACKLEY" (Vendor, from undefined; has a row)
- "operation 1" (Job Operation, from undefined; has a row)
- "3261580" (Job, from undefined; has a row)
- "4471" (Job, from undefined; has a row)
- "SS-316-ROD" (Material, from undefined; has a row)
- "GUNDF" (Employee, from undefined; has a row)
- "3261453" (Job, from undefined; has a row)
- "ZIELM" (Employee, from undefined; has a row)
- "maintenance 103" (Maintenance Issue, from undefined; has a row)
- "KARLM" (Employee, from undefined; has a row)
- "WASH" (Work Center, from undefined; has a row)
- "52039" (Sales Order, from undefined; has a row)
- "operation 105" (Job Operation, from undefined; has a row)
- "3261132" (Job, from undefined; has a row)
- "RADLEY" (Vendor, from undefined; has a row)
- "PO 116" (Purchase Order, from undefined; has a row)
- "COYLL" (Employee, from undefined; has a row)
- "PO 107" (Purchase Order, from undefined; has a row)
- "QUARRING" (Vendor, from undefined; has a row)
- "EVR-IMP-504" (Material, from undefined; has a row)
- "punch 102" (Time Punch, from undefined; has a row)
- "PEL-GEA-594" (Material, from undefined; has a row)
- "3261045" (Job, from undefined; has a row)
- "CARROW" (Vendor, from undefined; has a row)
- "BR-360-HEX" (Material, from undefined; has a row)
- "ALTAVEX" (Customer, from undefined; has a row)
- "VICKERY" (Vendor, from undefined; has a row)
- "3261154" (Job, from undefined; has a row)
- "PO 118" (Purchase Order, from undefined; has a row)
- "maintenance 101" (Maintenance Issue, from undefined; has a row)
- "PLAT-SCALE" (Equipment, from undefined; has a row)
- "maintenance 102" (Maintenance Issue, from undefined; has a row)
- "operation 7" (Job Operation, from undefined; has a row)
- "JESSOP" (Vendor, from undefined; has a row)
- "YELLAND" (Vendor, from undefined; has a row)
- "DENHOLM" (Vendor, from undefined; has a row)
- "3261071" (Job, from undefined; has a row)
- "CNC 26" (Work Center, from undefined; has a row)
- "operation 117" (Job Operation, from undefined; has a row)
- "ZEN-GEA-491" (Material, from undefined; has a row)
- "BSE" (Customer, from undefined; has a row)
- "3261292" (Job, from undefined; has a row)
- "VALEN" (Employee, from undefined; has a row)
- "YAMAA" (Employee, from undefined; has a row)
- "SEFTON" (Vendor, from undefined; has a row)
- "GAR-HAN-491" (Material, from undefined; has a row)
- "PO 127" (Purchase Order, from undefined; has a row)
- "ASHBD" (Employee, from undefined; has a row)
- "UNDEX" (Employee, from undefined; has a row)
- "3261232" (Job, from undefined; has a row)
- "52220" (Sales Order, from undefined; has a row)
- "HOLVANE" (Customer, from undefined; has a row)
- "ULM-PRO-460" (Material, from undefined; has a row)
- "3261502" (Job, from undefined; has a row)
- "PO 106" (Purchase Order, from undefined; has a row)
- "3261539" (Job, from undefined; has a row)
- "51040" (Sales Order, from undefined; has a row)
- "IDDESLEY" (Vendor, from undefined; has a row)
- "NORVELL" (Customer, from undefined; has a row)
- "OAK-MOT-775" (Material, from undefined; has a row)
- "3261322" (Job, from undefined; has a row)
- "ISTRATA" (Customer, from undefined; has a row)
- "DRILL-A" (Work Center, from undefined; has a row)
- "LAR-VAL-791" (Material, from undefined; has a row)
- "3261510" (Job, from undefined; has a row)
- "52119" (Sales Order, from undefined; has a row)
- "BRAMC" (Employee, from undefined; has a row)
- "VAR-LEN-649" (Material, from undefined; has a row)
- "NETHERBY" (Vendor, from undefined; has a row)
- "LASER" (Work Center, from undefined; has a row)
- "ASH-CLA-844" (Material, from undefined; has a row)
- "YAR-SEN-658" (Material, from undefined; has a row)
- "52017" (Sales Order, from undefined; has a row)
- "3261249" (Job, from undefined; has a row)
- "punch 105" (Time Punch, from undefined; has a row)
- "operation 4" (Job Operation, from undefined; has a row)
- "52123" (Sales Order, from undefined; has a row)
- "ELKHORN" (Customer, from undefined; has a row)
- "3261659" (Job, from undefined; has a row)
- "FUENP" (Employee, from undefined; has a row)
- "ARDENT" (Vendor, from undefined; has a row)
- "IST-NOZ-790" (Material, from undefined; has a row)
- "operation 8" (Job Operation, from undefined; has a row)
- "3261168" (Job, from undefined; has a row)
- "CNC 27" (Work Center, from undefined; has a row)
- "IVESDALE" (Customer, from undefined; has a row)
- "3261417" (Job, from undefined; has a row)
- "OSTRY" (Employee, from undefined; has a row)
- "HADLEY" (Vendor, from undefined; has a row)
- "operation 103" (Job Operation, from undefined; has a row)
- "ALT-COU-382" (Material, from undefined; has a row)
- "FAIRY" (Employee, from undefined; has a row)
- "CASTC" (Employee, from undefined; has a row)
- "52126" (Sales Order, from undefined; has a row)
- "3260401" (Job, from undefined; has a row)
- "STA-BRA-845" (Material, from undefined; has a row)
- "ESPOK" (Employee, from undefined; has a row)
- "7075-PLT" (Material, from undefined; has a row)
- "LABEL-PRN" (Equipment, from undefined; has a row)
- "operation 107" (Job Operation, from undefined; has a row)
- "WHITLOW" (Vendor, from undefined; has a row)
- "TORQUE-WR" (Equipment, from undefined; has a row)
- "IVE-PRO-736" (Material, from undefined; has a row)
- "HALVA" (Employee, from undefined; has a row)
- "operation 106" (Job Operation, from undefined; has a row)
- "SCISSOR-LIFT" (Equipment, from undefined; has a row)
- "HOL-CLA-567" (Material, from undefined; has a row)
- "52077" (Sales Order, from undefined; has a row)
- "COMPARATOR" (Equipment, from undefined; has a row)
- "52202" (Sales Order, from undefined; has a row)
- "PO 109" (Purchase Order, from undefined; has a row)
- "3261105" (Job, from undefined; has a row)
- "3261356" (Job, from undefined; has a row)
- "punch 2" (Time Punch, from undefined; has a row)
- "PED-GRIND" (Equipment, from undefined; has a row)
- "ARBOR-PRESS" (Equipment, from undefined; has a row)
- "PO 110" (Purchase Order, from undefined; has a row)
- "punch 104" (Time Punch, from undefined; has a row)
- "PEEK-ROD" (Material, from undefined; has a row)
- "BORE-MIC" (Equipment, from undefined; has a row)
- "PRESETTER" (Equipment, from undefined; has a row)
- "52224" (Sales Order, from undefined; has a row)
- "CAL-SPA-414" (Material, from undefined; has a row)
- "GLE-HAN-830" (Material, from undefined; has a row)
- "PO 112" (Purchase Order, from undefined; has a row)
- "WEXLO" (Employee, from undefined; has a row)
- "DEL-LEN-597" (Material, from undefined; has a row)
- "PO 108" (Purchase Order, from undefined; has a row)
- "BRA-PRO-406" (Material, from undefined; has a row)
- "3261396" (Job, from undefined; has a row)
- "52240" (Sales Order, from undefined; has a row)
- "HONE" (Work Center, from undefined; has a row)
- "THORLEY" (Vendor, from undefined; has a row)
- "operation 101" (Job Operation, from undefined; has a row)
- "SALIV" (Employee, from undefined; has a row)
- "DELRIN-ROD" (Material, from undefined; has a row)
- "PO 104" (Purchase Order, from undefined; has a row)
- "operation 113" (Job Operation, from undefined; has a row)
- "CNC 28" (Work Center, from undefined; has a row)
- "EDM-A" (Work Center, from undefined; has a row)
- "GARNELL" (Customer, from undefined; has a row)
- "FINAL INSP" (Work Center, from undefined; has a row)
- "WES-CLA-430" (Material, from undefined; has a row)
- "US-CLEANER" (Equipment, from undefined; has a row)
- "3261618" (Job, from undefined; has a row)
- "BIR-VAL-676" (Material, from undefined; has a row)
- "3261315" (Job, from undefined; has a row)
- "KOWAL" (Employee, from undefined; has a row)
- "VARDEN" (Customer, from undefined; has a row)
- "52007" (Sales Order, from undefined; has a row)
- "ABERE" (Employee, from undefined; has a row)
- "PENROSE" (Vendor, from undefined; has a row)
- "PO 123" (Purchase Order, from undefined; has a row)
- "MORETON" (Vendor, from undefined; has a row)
- "52154" (Sales Order, from undefined; has a row)
- "operation 118" (Job Operation, from undefined; has a row)
- "3261021" (Job, from undefined; has a row)
- "RASME" (Employee, from undefined; has a row)
- "VISE-SET" (Equipment, from undefined; has a row)
- "3261558" (Job, from undefined; has a row)
- "CNC 24" (Work Center, from undefined; has a row)
- "punch 101" (Time Punch, from undefined; has a row)
- "52250" (Sales Order, from undefined; has a row)
- "operation 12" (Job Operation, from undefined; has a row)
- "HYDMECH" (Vendor, from undefined; has a row)
- "CNC 29" (Work Center, from undefined; has a row)
- "EASTCOTE" (Vendor, from undefined; has a row)
- "3261193" (Job, from undefined; has a row)
- "maintenance 2" (Maintenance Issue, from undefined; has a row)
- "3261267" (Job, from undefined; has a row)
- "52031" (Sales Order, from undefined; has a row)
- "TEL-HAN-723" (Material, from undefined; has a row)
- "PO 114" (Purchase Order, from undefined; has a row)
- "DRAYCOTT" (Vendor, from undefined; has a row)
- "KENYON" (Vendor, from undefined; has a row)
- "52148" (Sales Order, from undefined; has a row)
- "PO 1" (Purchase Order, from undefined; has a row)
- "CARDJ" (Employee, from undefined; has a row)
- "DAHLC" (Employee, from undefined; has a row)
- "operation 11" (Job Operation, from undefined; has a row)
- "operation 111" (Job Operation, from undefined; has a row)
- "PO 122" (Purchase Order, from undefined; has a row)
- "PO 111" (Purchase Order, from undefined; has a row)
- "HARTWELL" (Vendor, from undefined; has a row)
- "3261476" (Job, from undefined; has a row)
- "3261495" (Job, from undefined; has a row)
- "PETRX" (Employee, from undefined; has a row)
- "PO 101" (Purchase Order, from undefined; has a row)
- "SANDF" (Employee, from undefined; has a row)
- "WHITC" (Employee, from undefined; has a row)
- "52129" (Sales Order, from undefined; has a row)
- "52181" (Sales Order, from undefined; has a row)
- "GRIND-A" (Work Center, from undefined; has a row)
- "ASHGROVE" (Customer, from undefined; has a row)
- "MEROVIA" (Customer, from undefined; has a row)
- "HAR-IMP-742" (Material, from undefined; has a row)
- "operation 15" (Job Operation, from undefined; has a row)
- "3261095" (Job, from undefined; has a row)
- "ROSMERE" (Customer, from undefined; has a row)
- "52024" (Sales Order, from undefined; has a row)
- "PO 120" (Purchase Order, from undefined; has a row)
- "OAKHURST" (Customer, from undefined; has a row)
- "FALCREST" (Customer, from undefined; has a row)
- "3261217" (Job, from undefined; has a row)
- "PO 129" (Purchase Order, from undefined; has a row)
- "3260390" (Job, from undefined; has a row)
- "PACHB" (Employee, from undefined; has a row)
- "TORO" (Customer, from undefined; has a row)
- "BRANE" (Employee, from undefined; has a row)
- "3261519" (Job, from undefined; has a row)
- "QUILG" (Employee, from undefined; has a row)
- "IVERT" (Employee, from undefined; has a row)
- "LOWTHER" (Vendor, from undefined; has a row)
- "IBARE" (Employee, from undefined; has a row)
- "PO 103" (Purchase Order, from undefined; has a row)
- "operation 112" (Job Operation, from undefined; has a row)
- "NYLON-ROD" (Material, from undefined; has a row)
- "ROS-LEN-348" (Material, from undefined; has a row)
- "ZENTRIX" (Customer, from undefined; has a row)
- "GRANTON" (Vendor, from undefined; has a row)
- "GLENFORD" (Customer, from undefined; has a row)
- "ELK-CLA-763" (Material, from undefined; has a row)
- "THREAD-RINGS" (Equipment, from undefined; has a row)
- "FL-HYSTER" (Equipment, from undefined; has a row)
- "UPWOOD" (Vendor, from undefined; has a row)
- "INVERLY" (Vendor, from undefined; has a row)
- "OKAFO" (Employee, from undefined; has a row)
- "operation 10" (Job Operation, from undefined; has a row)
- "operation 108" (Job Operation, from undefined; has a row)
- "CRESSWEL" (Vendor, from undefined; has a row)
- "BIRCHMON" (Customer, from undefined; has a row)
- "EVRANT" (Customer, from undefined; has a row)
- "3261666" (Job, from undefined; has a row)
- "PO 124" (Purchase Order, from undefined; has a row)
- "FENWICK" (Customer, from undefined; has a row)
- "ROURM" (Employee, from undefined; has a row)
- "MER-NOZ-442" (Material, from undefined; has a row)
- "AINSDALE" (Vendor, from undefined; has a row)
- "HARGG" (Employee, from undefined; has a row)
- "TELLURAN" (Customer, from undefined; has a row)
- "HT-STAND" (Equipment, from undefined; has a row)
- "ENGSJ" (Employee, from undefined; has a row)
- "WESTBROO" (Customer, from undefined; has a row)
- "OTTOWAY" (Vendor, from undefined; has a row)
- "ALEXR" (Employee, from undefined; has a row)
- "PO 2" (Purchase Order, from undefined; has a row)
- "operation 9" (Job Operation, from undefined; has a row)
- "BELLCOUR" (Vendor, from undefined; has a row)
- "52227" (Sales Order, from undefined; has a row)
- "DORSD" (Employee, from undefined; has a row)
- "operation 119" (Job Operation, from undefined; has a row)
- "52068" (Sales Order, from undefined; has a row)
- "DUNMORE" (Customer, from undefined; has a row)
- "LOMARCK" (Customer, from undefined; has a row)
- "operation 110" (Job Operation, from undefined; has a row)
- "operation 109" (Job Operation, from undefined; has a row)
- "operation 116" (Job Operation, from undefined; has a row)
- "YARDLEY" (Customer, from undefined; has a row)
- "operation 13" (Job Operation, from undefined; has a row)
- "FARLEIGH" (Vendor, from undefined; has a row)
- "3261626" (Job, from undefined; has a row)
- "PO 119" (Purchase Order, from undefined; has a row)
- "punch 5" (Time Punch, from undefined; has a row)
- "52138" (Sales Order, from undefined; has a row)
- "PO 113" (Purchase Order, from undefined; has a row)
- "PO 126" (Purchase Order, from undefined; has a row)
- "CS-1018-PLT" (Material, from undefined; has a row)
- "52108" (Sales Order, from undefined; has a row)
- "HARLOW" (Customer, from undefined; has a row)
- "52212" (Sales Order, from undefined; has a row)
- "DUN-SEN-543" (Material, from undefined; has a row)
- "CNC 4" (Work Center, from undefined; has a row)
- "CALDERON" (Customer, from undefined; has a row)
- "NILSN" (Employee, from undefined; has a row)
- "52087" (Sales Order, from undefined; has a row)
- "52056" (Sales Order, from undefined; has a row)
- "operation 102" (Job Operation, from undefined; has a row)
- "KINCH" (Employee, from undefined; has a row)
- "CHIP-VAC" (Equipment, from undefined; has a row)
- "operation 120" (Job Operation, from undefined; has a row)
- "SS-303-ROD" (Material, from undefined; has a row)
- "operation 2" (Job Operation, from undefined; has a row)
- "52199" (Sales Order, from undefined; has a row)
- "3261124" (Job, from undefined; has a row)
- "JABLD" (Employee, from undefined; has a row)
- "52141" (Sales Order, from undefined; has a row)
- "FEN-MAN-728" (Material, from undefined; has a row)
- "3261434" (Job, from undefined; has a row)
- "PO 117" (Purchase Order, from undefined; has a row)
- "PO 102" (Purchase Order, from undefined; has a row)
- "operation 14" (Job Operation, from undefined; has a row)
- "LOM-COU-587" (Material, from undefined; has a row)
- "HARDNESS" (Equipment, from undefined; has a row)
- "PO 105" (Purchase Order, from undefined; has a row)
- "52158" (Sales Order, from undefined; has a row)
- "punch 1" (Time Punch, from undefined; has a row)
- "QUINTARA" (Customer, from undefined; has a row)
- "maintenance 104" (Maintenance Issue, from undefined; has a row)
- "NAKAB" (Employee, from undefined; has a row)
- "3261364" (Job, from undefined; has a row)
- "KES-IMP-762" (Material, from undefined; has a row)
- "52190" (Sales Order, from undefined; has a row)
- "3261692" (Job, from undefined; has a row)
- "3261347" (Job, from undefined; has a row)
- "PO 115" (Purchase Order, from undefined; has a row)
- "operation 3" (Job Operation, from undefined; has a row)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6-8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at the dock: forklift backed up with backup beeper not working. No injuries. Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Root cause found: worn spindle bearing, not the warm-up routine. Diep heard the spindle grinding at low RPM. Replacement bearing ordered from the machine builder, about 10 days out; run CNC 2 at reduced speed until it arrives." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 52251
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Band saw blade swapped; old blade going back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"INSPECT-2","Opened":"2026-11-03","Description":"INSPECT-2 down until gauge is recalibrated","Status":"Open"}
- ux-z01: updated Job_Operation 5: Status "Active" -> "Complete"
- ux-z01: updated Job_Operation 6: Status "Open" -> "Complete"
- ux-ab05: created Sales_Order 52251: {"Sales_Order":52251,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in, for repeat order for job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-17","Description":"Forklift has a slow leak in the front left tire.","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (8):

- graph_relate {"a":"i432","b":"i218","how":"schedules the 90-day review of","dependency":"none"} -> i432 and i218 are already related in this note
- graph_relate {"a":"i432","b":"i338","how":"schedules the 90-day review of","dependency":"none"} -> i432 and i338 are already related in this note
- graph_relate {"how":"allows setups on his own for","a":"i444","dependency":"i121 depends on i444","b":"i121"} -> \
- graph_relate {"a":"i445","b":"i430","dependency":"none","how":"changes the dosing for"} -> both ends must be nodes: no instance \
- graph_new_instance {"name":"Saturday overtime is paid at time and a half; payroll needs the hours by Monday noon","classes":["decision"]} -> give \
- graph_new_instance {"classes":["decision"],"name":"Exatron moved the floater due date to December 12 and will take partial shipments"} -> give \
- graph_update_instance {"add_name":"payroll biweekly","description":"The shop's payroll"} -> no instance undefined
- graph_relate {"a":"i456","b":"i121","how":"injured","dependency":"none"} -> i456 and i121 are already related in this note

Caller calls refused (14):

- people_create_record {"data":{"First_Name":"Traernax","Hire_Date":"2026-11-02","Last_Name":"Lindqvist","Pay_Rate":23.75,"Status":"Active"},"entity":"dbo_Employee","node":"i415"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"INSPECT-2 down until gauge is recalibrated","Status":"Open","Work_Center":"INSPECT-2"},"entity":"dbo_Maintenance","node":"i421"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_read_records {"entity":"dbo_Customer","filter":"Customer eq 'COHU-CA'","orderby":["Customer asc"],"first":1,"after":"unused"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_read_records {"entity":"dbo_Material","filter":"Material eq 'COH-SKT-220'","orderby":["Material asc"],"first":1,"after":"unused"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, from the machine builder; about 10 days out, ETA 2026-11-20","Order_Date":"2026-11-10","Status":"Open"},"en -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- production_read_records {"entity":"dbo_Job","filter":"Job eq 3260357","orderby":[],"first":0} -> Invalid number of items requested, first argument must be either -1 or a positive number within the max page size limit of 100000. Actual va
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":52251,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Description":"4140 bar 1.25 in, for repeat order for job 3260357","Status":"Open","Vendor":"METALSUP"},"entity":"dbo_Purchase_Order"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- trade_read_records {"entity":"dbo_Customer","filter":"Customer eq 'BRIGHTLINE'","orderby":["Customer asc"],"first":1,"after":"unused"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_read_records {"entity":"dbo_Material","filter":"Material eq 'BL-BLANK-100'","orderby":["Material asc"],"first":1,"after":"unused"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- graph_read_worked {"key":"BRIGHTLINE","node":"i22","read":"r110"} -> i22 is already tied to trade:dbo_Customer:BRIGHTLINE; a node stands for one row of an oracle
- graph_read_worked {"key":"BRIGHTLINE","node":"i22","read":"r111"} -> i22 is already tied to trade:dbo_Customer:BRIGHTLINE; a node stands for one row of an oracle
- production_create_record {"data":{"Description":"Break room coffee maker quit again","Status":"Open"},"entity":"dbo_Maintenance","node":"i468"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## jev-1

New nodes made with no search for that name before it (1):

- ux-ai06: "time and a half" (searched for "overtime", "payroll", "Saturday overtime")

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (13):

- ux-t06: mssql:dbo_Customer:BSE (existing i115 "BSE"): not linked; searches: "3260372", "BSE"
- ux-w11: mssql:dbo_Job:4471 (existing i72 "job 4471 for TORO, part TORO-SHAFT-7"): not linked; searches: "Toro", "4471", "BSE"
- ux-y02: mssql:dbo_Purchase_Order:1 (existing i267 "Pin gage set, replacement for INSPECT-2"): not linked; searches: "HILL", "gage pins"
- ux-ab02: mssql:dbo_Maintenance:1 (existing i362 "worn spindle bearing"): a new node made instead; searches: "CNC 2", "Diep", "spindle bearing", "warm-up"
- ux-ab02: mssql:dbo_Employee:NGUD (existing i338 "Diep"): not linked; searches: "CNC 2", "Diep", "spindle bearing", "warm-up"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked; searches: "rack", "Brightline", "titanium bar", "aluminum", "C1", "C2"
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (existing i327 "Brightline titanium bar"): not linked; searches: "aluminum", "titanium", "rack C1", "rack C2"
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked; searches: "aluminum", "titanium", "rack C1", "rack C2"
- ux-ai04: mssql:dbo_Material:BL-BLANK-100 (existing i216 "Titanium blank"): not linked; searches: "Brightline", "blanks", "blank", "price hold", "price"
- ux-am02: mssql:dbo_Job:3260455 (existing i108 "job 3260455 for BRIGHTLINE, part BL-BLANK-100"): not linked; searches: "Brightline", "blank"
- ux-am06: mssql:dbo_Vendor:STAFFMRK (existing i137 "Staffmark"): not linked; searches: "Andre", "Staffmark", "let go"
- ux-am15: mssql:dbo_Work_Center:DEBURR (existing i71 "Deburr bench"): not linked; searches: "deburr bench", "saw"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i253 "Hyd-Mech"): not linked; searches: "Hyd-Mech", "saw blades", "saw"

Expected links to an existing node, (c), not linked (0):

- none

Duplicates (2):

- "worn spindle bearing" i426 (maintenance:1) after i362 (seeded), merged into it by a key
- "Brightline's PO" i440 (sales_order:51036) after i27 (seeded), merged into it by a key

Links to a seeded node the key does not expect (23):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW" (work_center:saw)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "EXATRON" (customer:exatron)
- ux-z05: "SHIPPING" (work_center:shipping)
- ux-aa05: "SHIPPING" (work_center:shipping)
- ux-aa07: "NGDT" (employee:ngdt)
- ux-af04: "EXATRON" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-al04: "51036" (sales_order:51036)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq07: "SAW-BLADE" (equipment:saw-blade)
- ux-aq10: "EXATRON" (customer:exatron)

The right node's rank in both orders, every search that gathered it (91):

- ux-note 13 mssql:dbo_Job:3260356: search "3260356" (4 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-note 13 mssql:dbo_Job:3260356: search "Exatron" (6 matches): plain rank 5, jev rank 2 (p 0.98); linked
- ux-note 13 mssql:dbo_Job:3260356: search "EPP-D98-1-A" (13 matches): plain rank 2, jev rank 1 (p 0.98); linked
- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" (5 matches): plain rank 1, jev rank 2 (p 0.71); linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (6 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank 1 (p 0.88); linked
- ux-note 14 mssql:dbo_Customer:EXATRON: search "Exatron" in Customer (1 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" in Material (3 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "COPPERHEAD SOCKET FLOATER" (3 matches): plain rank 1, jev rank 1 (p 0.96); linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" in Employee (1 matches): plain rank 1, jev rank 1 (p 0.92); linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" in Organization (1 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" in Employee (1 matches): plain rank 1, jev rank 1 (p 0.92); linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank 1 (p 0.82); linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "F fixtures John F" (2 matches): plain rank 1, jev rank 1 (p 0.85); linked
- ux-t06 mssql:dbo_Job:3260372: search "3260372" (3 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-t06 mssql:dbo_Job:3260372: search "BSE" (3 matches): plain rank 3, jev rank 1 (p 0.98); linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (3 matches): plain rank 1, jev rank 2 (p 0.85)
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (3 matches): plain rank 1, jev rank 1 (p 0.89); linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank 1 (p 0.96); linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank 1 (p 0.92); linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" (6 matches): plain rank 1, jev rank 1 (p 0.95); linked
- ux-w11 mssql:dbo_Job:4471: search "Toro" (4 matches): plain rank 4, jev rank 1 (p 0.96)
- ux-w11 mssql:dbo_Job:4471: search "4471" (5 matches): plain rank 1, jev rank 1 (p 0.98)
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (4 matches): plain rank 1, jev rank 3 (p 0.92); linked
- ux-w11 mssql:dbo_Sales_Order:51007: search "Toro" (4 matches): plain rank 3, jev rank 2 (p 0.94); linked
- ux-w11 mssql:dbo_Sales_Order:51007: search "4471" (5 matches): plain rank 2, jev rank 2 (p 0.96); linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank 1 (p 0.43); linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank 1 (p 0.91); linked
- ux-y02 mssql:dbo_Purchase_Order:1: search "gage pins" (3 matches): plain rank 3, jev rank 2 (p 0.45)
- ux-z01 mssql:dbo_Job:3260357: search "3260357" (4 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (4 matches): plain rank 1, jev rank 2 (p 0.8); linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" in Equipment (1 matches): plain rank 1, jev rank 1 (p 0.79); linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "gage" (2 matches): plain rank 1, jev rank 2 (p 0.77); linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "new pin gauge set" (5 matches): plain rank 1, jev rank 2 (p 0.21); linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin" (1 matches): plain rank 1, jev rank 1 (p 0.76); linked
- ux-z04 mssql:dbo_Work_Center:INSPECT-2: search "gage" (2 matches): plain rank 2, jev rank 1 (p 0.95); linked
- ux-z04 mssql:dbo_Work_Center:INSPECT-2: search "new pin gauge set" (5 matches): plain rank 5, jev rank 1 (p 0.92); linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (16 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" (2 matches): plain rank 1, jev rank 1 (p 0.95); linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank 1 (p 0.96); linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 2, jev rank 2 (p 0.93); linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (16 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (10 matches): plain rank 9, jev rank 1 (p 0.98); linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in Employee (1 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in Employee (1 matches): plain rank 1, jev rank 1 (p 0.93); linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Work Center (11 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-ab02 mssql:dbo_Maintenance:1: search "spindle bearing" (2 matches): plain rank 2, jev rank 1 (p 0.42)
- ux-ab02 mssql:dbo_Maintenance:1: search "warm-up" (1 matches): plain rank 1, jev rank 1 (p 0.42)
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in Employee (2 matches): plain rank 2, jev rank 1 (p 0.91)
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (4 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" in Material (3 matches): plain rank 1, jev rank 1 (p 0.66); linked
- ux-ab06 mssql:dbo_Employee:NGUD: search "Diep" in Employee (2 matches): plain rank 2, jev rank 2 (p 0.94); linked
- ux-ab06 mssql:dbo_Employee:NGUD: search "Nguyen" (2 matches): plain rank 2, jev rank 1 (p 0.89); linked
- ux-ab06 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 2, jev rank 1 (p 0.95); linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Work Center (10 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC operator" (25 matches): plain rank 1, jev rank 1 (p 0.93); linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (2 matches): plain rank 2, jev rank 1 (p 0.85); linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (5 matches): plain rank 1, jev rank 1 (p 0.89); linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (5 matches): plain rank 5, jev rank 5 (p 0.02)
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank 1 (p 0.14)
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (26 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-ad03 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank 2 (p 0.93); linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (2 matches): plain rank 2, jev rank 2 (p 0.29)
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank 1 (p 0.35)
- ux-ag03 mssql:dbo_Job:3260410: search "3260410" (3 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (5 matches): plain rank 1, jev rank 1 (p 0.93); linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (3 matches): plain rank 1, jev rank 1 (p 0.7)
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blank" (3 matches): plain rank 1, jev rank 2 (p 0.65)
- ux-aj02 mssql:dbo_Customer:EXATRON: search "floater due date partial shipments Exatron" (8 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank 1 (p 0.95); linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "EXATRON" (7 matches): plain rank 1, jev rank 1 (p 0.72); linked
- ux-al04 mssql:dbo_Job:3260455: search "Brightline" (6 matches): plain rank 6, jev rank 1 (p 0.97); linked
- ux-al04 mssql:dbo_Job:3260455: search "3260455" in Job (3 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-al04 mssql:dbo_Job:3260455: search "blank" (3 matches): plain rank 3, jev rank 1 (p 0.97); linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (6 matches): plain rank 1, jev rank 2 (p 0.96); linked
- ux-am02 mssql:dbo_Job:3260455: search "Brightline" (6 matches): plain rank 6, jev rank 1 (p 0.69)
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (6 matches): plain rank 1, jev rank 2 (p 0.51); linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank 1 (p 0.87)
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank 1 (p 0.93); linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" in Work Center (2 matches): plain rank 1, jev rank 1 (p 0.93)
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank 1 (p 0.94); linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (26 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (3 matches): plain rank 1, jev rank 2 (p 0.94)
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (3 matches): plain rank 3, jev rank 1 (p 0.95); linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blades" (4 matches): plain rank 2, jev rank 2 (p 0.68); linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw" (4 matches): plain rank 1, jev rank 2 (p 0.8); linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "mat CNC 3" (11 matches): plain rank 1, jev rank 1 (p 0.92); linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 1

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (0):

- none

Notes where the worker made no call (0):

- none

Nodes by class: agent 0, commitment 5, event 9, resource 1, decision 6, action 1, Organization 1, Customer 44, Vendor 45, Employee 59, Job 48, Job Operation 35, Sales Order 41, Purchase Order 32, Maintenance Issue 9, Time Punch 10, Equipment 28, Material 55, Work Center 24.

The class tree jev-1 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - Organization: 1
        - Customer: 44
        - Vendor: 45
    - Employee: 59
- commitment: 5
    - Job: 48
        - Job Operation: 35
    - Sales Order: 41
    - Purchase Order: 32
- event: 9
    - decision: 6
    - action: 1
    - Maintenance Issue: 9
    - Time Punch: 10
- resource: 1
    - Equipment: 28
    - Material: 55
    - Work Center: 24

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (0):

- none

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (71):

- marker-2: "year-end bonus pool" [is filed under the name] "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [covers setups until trained] "Traernax Lindqvist" -> not judged
- marker-4: "CNC 3" [runs second shift alongside] "CNC 5" (no Equipment row points at both) -> the source could hold it through another table and holds no such row
- marker-5: "SAW-BLADE" [is the blade on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-5: "SAW-BLADE" [goes back to for resharpening] "Breskund"; "SAW-BLADE" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "EXATRON" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is for the part] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "3260356" [is backed up at] "INSPECT-2"; "3260356" depends on "INSPECT-2" (through Job_Operation 5) -> agrees
- ux-note 13: "ALEXR" [reported the backup on] "INSPECT-2" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-note 14: "EXATRON" [wants the next batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "LUCASP" [reported the downtime on] "INSPECT-2" (through Time_Punch 3) -> agrees
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [is a part for] "EXATRON" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m01: "EPP-D98-1-A" [is a part for] "EXATRON" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m03: "KARLM" [thinks the shop loses money on every job for] "AETRIUM" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t03: "assembly fixtures" [is a question for] "FRAJ" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-v02: "quarterly compressor service" [is quoted by] "JOHNH"; "quarterly compressor service" depends on "JOHNH" -> not judged
- ux-w05: "LUCASP" [is on overtime clearing the backlog of] "EXATRON" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "51007" [is a customer PO for] "TORO" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "51007" [is to be rushed ahead of the work for] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is waiting on final inspection at] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z04: "GAGE-PIN-OLD" [was on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "the new HILL set" [replaces] "GAGE-PIN-OLD" -> not judged
- ux-z04: "the new HILL set" [is a set from] "HILL" -> not judged
- ux-z05: "thanksgiving closure" [closes the plant except that pickups still run at] "SHIPPING" -> not judged
- ux-aa05: "forklift near miss" [is a near miss at] "SHIPPING" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "FL-TOYOTA" -> not judged
- ux-aa14: "LOWB" [covers shipping sign-off for] "VEGM" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "maintenance 1" [is a problem on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "NGUD" [reported] "maintenance 1" (no column and no table joins employee and maintenance) -> the source cannot hold it
- ux-ab05: "3260357" [is a repeat order placed by] "EXATRON" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab05: "3260357" [runs the 4140 bar from] "4140-BAR-1.25" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25) -> contradicts
- ux-ab05: "4140-BAR-1.25" [must be bought before the December 1 price increase on] "December 1 price increase"; "4140-BAR-1.25" depends on "December 1 price increase" -> not judged
- ux-ac13: "TI-BAR-1" [is stored on] "C1" -> not judged
- ux-ad03: "NGUD" [judged ready to run setups alone] "REYT" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-af04: "the Exatron burr problem" [is a problem on the work for] "EXATRON" -> not judged
- ux-ag03: "3260410" [is a job for] "EXATRON" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is an order for 500 of the part] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "Brightline price hold" [is a promise by] "BRIGHTLINE"; "BRIGHTLINE" depends on "Brightline price hold" -> not judged
- ux-ai04: "Brightline price hold" [holds if we deliver the blanks from] "3260455"; "Brightline price hold" depends on "3260455" -> not judged
- ux-aj02: "floater due date moved" [is a decision by] "EXATRON" -> not judged
- ux-aj02: "floater due date moved" [moved the due date for] "EPP-D98-2-B" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA" (Maintenance.Equipment of 6 is FL-HYSTER, not FL-TOYOTA) -> contradicts
- ux-aj10: "Tomas 90-day review" [is the 90-day review of] "REYT" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment of] "EPP-D98-2-B"; "first floaters shipped" depends on "EPP-D98-2-B" -> not judged
- ux-al04: "51036" [is a PO from] "BRIGHTLINE" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "51036" [is an order for 2,000 blanks of] "BL-BLANK-100" (through Job 3260455) -> agrees
- ux-al04: "3260455" [is a job for] "BRIGHTLINE" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-al04: "Brightline price hold" [holds at the 41 price until] "51036" -> not judged
- ux-am02: "BL-BLANK-100" [is a part for] "BRIGHTLINE" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre let go" [ends the assignment of] "Andre" -> not judged
- ux-am06: "Andre" [is a temp worker from] "STAFFMRK" -> not judged
- ux-am10: "MASTERFL" [is cheaper than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "BLASER" [is cheaper than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is an injury to] "REYT" -> not judged
- ux-am15: "REYT" [is on this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "REYT" [is off this week, instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [is a price increase for] "EXATRON" -> not judged
- ux-an02: "exatron price increase" [raises the price of the floaters of] "EPP-D98-2-B" -> not judged
- ux-an15: "Kayla forklift certification" [is a certification goal for] "Kayla" -> not judged
- ux-ao04: "Kayla temp assignment extension" [extends the temp assignment of] "Kayla" -> not judged
- ux-aq01: "NGUD" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "SAW-BLADE" [are saw blades for] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-aq10: "layoff plan" [triggers layoffs if the volume drops for] "EXATRON"; "layoff plan" depends on "EXATRON" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker quit again" [is a problem on] "break room coffee maker" -> not judged
- ux-au13: "the new mats at CNC 3" [helps at] "CNC 3" -> not judged

Phrases used (62):

- is a job for (4)
- is a part for (3)
- is a problem on (3)
- waits on (2)
- is cheaper than (2)
- is filed under the name (1)
- covers setups until trained (1)
- runs second shift alongside (1)
- is the blade on (1)
- goes back to for resharpening (1)
- is for the part (1)
- is backed up at (1)
- reported the backup on (1)
- wants the next batch of (1)
- is checking material for (1)
- reported the downtime on (1)
- thinks the shop loses money on every job for (1)
- is a question for (1)
- is quoted by (1)
- is on overtime clearing the backlog of (1)
- is a customer po for (1)
- is to be rushed ahead of the work for (1)
- invoiced at the old price (1)
- is waiting on final inspection at (1)
- was on (1)
- replaces (1)
- is a set from (1)
- closes the plant except that pickups still run at (1)
- is a near miss at (1)
- is a near miss on (1)
- covers shipping sign-off for (1)
- reported (1)
- is a repeat order placed by (1)
- runs the 4140 bar from (1)
- must be bought before the december 1 price increase on (1)
- is stored on (1)
- judged ready to run setups alone (1)
- is a problem on the work for (1)
- is an order for 500 of the part (1)
- is a promise by (1)
- holds if we deliver the blanks from (1)
- is a decision by (1)
- moved the due date for (1)
- is the 90-day review of (1)
- is a shipment of (1)
- is a po from (1)
- is an order for 2,000 blanks of (1)
- holds at the 41 price until (1)
- ends the assignment of (1)
- is a temp worker from (1)
- is an injury to (1)
- is on this week (1)
- is off this week, instead of (1)
- is a price increase for (1)
- raises the price of the floaters of (1)
- is a certification goal for (1)
- extends the temp assignment of (1)
- is running (1)
- are saw blades for (1)
- triggers layoffs if the volume drops for (1)
- is posted next to (1)
- helps at (1)

Dependencies (11):

- marker-5: "SAW-BLADE" [goes back to for resharpening] "Breskund"; "SAW-BLADE" depends on "Breskund"
- ux-note 13: "3260356" [is backed up at] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-v02: "quarterly compressor service" [is quoted by] "JOHNH"; "quarterly compressor service" depends on "JOHNH"
- ux-z01: "3260357" [is waiting on final inspection at] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab05: "4140-BAR-1.25" [must be bought before the December 1 price increase on] "December 1 price increase"; "4140-BAR-1.25" depends on "December 1 price increase"
- ux-ai04: "Brightline price hold" [is a promise by] "BRIGHTLINE"; "BRIGHTLINE" depends on "Brightline price hold"
- ux-ai04: "Brightline price hold" [holds if we deliver the blanks from] "3260455"; "Brightline price hold" depends on "3260455"
- ux-ak03: "first floaters shipped" [is a shipment of] "EPP-D98-2-B"; "first floaters shipped" depends on "EPP-D98-2-B"
- ux-aq10: "layoff plan" [triggers layoffs if the volume drops for] "EXATRON"; "layoff plan" depends on "EXATRON"

Relationships that contradict the source (3):

- ux-w11: "51007" [is to be rushed ahead of the work for] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)
- ux-ab05: "3260357" [runs the 4140 bar from] "4140-BAR-1.25" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25)
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA" (Maintenance.Equipment of 6 is FL-HYSTER, not FL-TOYOTA)

Relationships the source cannot hold (6):

- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "KARLM" [thinks the shop loses money on every job for] "AETRIUM" (no column and no table joins employee and customer)
- ux-w05: "LUCASP" [is on overtime clearing the backlog of] "EXATRON" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)
- ux-ab02: "NGUD" [reported] "maintenance 1" (no column and no table joins employee and maintenance)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (8):

- marker-4: "CNC 3" [runs second shift alongside] "CNC 5" (no Equipment row points at both)
- ux-note 13: "ALEXR" [reported the backup on] "INSPECT-2" (no Time_Punch row points at both)
- ux-aa14: "LOWB" [covers shipping sign-off for] "VEGM" (no Time_Punch row points at both)
- ux-ad03: "NGUD" [judged ready to run setups alone] "REYT" (no Time_Punch row points at both)
- ux-am10: "MASTERFL" [is cheaper than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am10: "BLASER" [is cheaper than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am15: "REYT" [is on this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "REYT" [is off this week, instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (10):

- marker-2: "year-end bonus pool" [is filed under the name] "Vrothaerk Machining"
- ux-t03: "assembly fixtures" [is a question for] "FRAJ"
- ux-z05: "thanksgiving closure" [closes the plant except that pickups still run at] "SHIPPING"
- ux-ac13: "TI-BAR-1" [is stored on] "C1"
- ux-ai04: "Brightline price hold" [is a promise by] "BRIGHTLINE"; "BRIGHTLINE" depends on "Brightline price hold"
- ux-ai04: "Brightline price hold" [holds if we deliver the blanks from] "3260455"; "Brightline price hold" depends on "3260455"
- ux-al04: "Brightline price hold" [holds at the 41 price until] "51036"
- ux-am12: "tomas injury" [is an injury to] "REYT"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker quit again" [is a problem on] "break room coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (16):

- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Work Center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-z04: created dbo_Maintenance 3, filed on "GAGE-PIN-OLD" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 4, filed on "CNC 1" (Work Center): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "forklift near miss" (event): no node stands for that row
- ux-ab02: updated dbo_Maintenance 1, filed on "maintenance 1" (Maintenance Issue): the node's own row
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140-BAR-1.25" (Material): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 52251, filed on "3260357" (Job): no node stands for that row [ANOTHER CLASS]
- ux-ag03: created dbo_Sales_Order 52252, filed on "3260410" (Job): no node stands for that row [ANOTHER CLASS]
- ux-ag03: updated dbo_Job 3260410, filed on "3260410" (Job): the node's own row
- ux-aj02: updated dbo_Job 3260357, filed on "floater due date moved" (decision): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "floater due date moved" (decision): the row's node is "3260410", not related to it [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (Maintenance Issue): the node's own row
- ux-ak03: updated dbo_Job 3260357, filed on "first floaters shipped" (action): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 7, filed on "coffee maker quit again" (Maintenance Issue): no node stands for that row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (12):

- ux-t06: mssql:dbo_Customer:BSE
- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ab02: mssql:dbo_Employee:NGUD
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-am06: mssql:dbo_Vendor:STAFFMRK
- ux-am15: mssql:dbo_Work_Center:DEBURR
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-aa07: "NGDT" is tied to employee:ngdt, not one of employee:ngud

Unwanted nodes (12):

- "year-end bonus pool" (decision): the bonus pool
- "holiday party" (event): holiday party
- "assembly fixtures" (Equipment): assembly fixtures
- "thanksgiving closure" (event): the note's own event
- "C1" (Work Center): rack C1
- "C2" (Work Center): rack C2
- "the new coolant" (Material): the new coolant
- "Brightline price hold" (commitment): the note's own subject
- "tomas injury" (event): the note's own event
- "holiday schedule" (resource): holiday schedule
- "time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker

Unlabelled nodes (19):

- "fridge" (Equipment, from ux-t01)
- "quarterly compressor service" (commitment, from ux-v02)
- "forklift near miss" (event, from ux-aa05)
- "December 1 price increase" (event, from ux-ab05)
- "the Thursday meeting" (event, from ux-ab11)
- "the Exatron burr problem" (event, from ux-af04)
- "time and a half" (commitment, from ux-ai06)
- "floater due date moved" (decision, from ux-aj02)
- "Tomas 90-day review" (event, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "Andre let go" (decision, from ux-am06)
- "exatron price increase" (decision, from ux-an02)
- "Kayla forklift certification" (commitment, from ux-an15)
- "Kayla temp assignment extension" (event, from ux-ao04)
- "layoff plan" (commitment, from ux-aq10)
- "coffee maker quit again" (Maintenance Issue, from ux-at03)
- "the new mats at CNC 3" (Equipment, from ux-au13)
- "owner retiring" (decision, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "the new HILL set" (Equipment; likely production)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Customer; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (0):

- none

Key and name disagree (32):

- "operation 115": tied to job_operation:115 (by a seed), its name names job:3261417
- "operation 114": tied to job_operation:114 (by a seed), its name names job:3261396
- "operation 104": tied to job_operation:104 (by a seed), its name names job:3261105
- "operation 105": tied to job_operation:105 (by a seed), its name names job:3261132
- "operation 5": tied to job_operation:5 (by a seed), its name names job:3260356
- "operation 7": tied to job_operation:7 (by a seed), its name names job:3260357
- "operation 117": tied to job_operation:117 (by a seed), its name names job:3261453
- "operation 4": tied to job_operation:4 (by a seed), its name names job:3260356
- "operation 8": tied to job_operation:8 (by a seed), its name names job:3260357
- "operation 6": tied to job_operation:6 (by a seed), its name names job:3260356
- "operation 103": tied to job_operation:103 (by a seed), its name names job:3261095
- "operation 107": tied to job_operation:107 (by a seed), its name names job:3261217
- "operation 106": tied to job_operation:106 (by a seed), its name names job:3261168
- "operation 101": tied to job_operation:101 (by a seed), its name names job:3261021
- "operation 113": tied to job_operation:113 (by a seed), its name names job:3261378
- "operation 118": tied to job_operation:118 (by a seed), its name names job:3261476
- "operation 12": tied to job_operation:12 (by a seed), its name names job:3260410
- "operation 11": tied to job_operation:11 (by a seed), its name names job:3260372
- "operation 111": tied to job_operation:111 (by a seed), its name names job:3261356
- "operation 15": tied to job_operation:15 (by a seed), its name names job:3260455
- "operation 112": tied to job_operation:112 (by a seed), its name names job:3261364
- "operation 10": tied to job_operation:10 (by a seed), its name names job:3260372
- "operation 108": tied to job_operation:108 (by a seed), its name names job:3261232
- "operation 9": tied to job_operation:9 (by a seed), its name names job:3260357
- "operation 119": tied to job_operation:119 (by a seed), its name names job:3261495
- "operation 110": tied to job_operation:110 (by a seed), its name names job:3261292
- "operation 109": tied to job_operation:109 (by a seed), its name names job:3261267
- "operation 116": tied to job_operation:116 (by a seed), its name names job:3261434
- "operation 13": tied to job_operation:13 (by a seed), its name names job:3260410
- "operation 102": tied to job_operation:102 (by a seed), its name names job:3261045
- "operation 120": tied to job_operation:120 (by a seed), its name names job:3261502
- "operation 14": tied to job_operation:14 (by a seed), its name names job:3260455

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (0):

- none

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (16):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-4 "Grazzalt" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-5 "Breskund" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-t03 "assembly fixtures" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-z04 "the new HILL set" (Equipment): related production by class evidence (production 22, people 0, trade 0); valid without a row
- ux-ac13 "C1" (Work Center): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ac13 "C2" (Work Center): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ae15 "the new coolant" (Material): related production by class evidence (production 54, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-as08 "time clock" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted

Stored views that do not return exactly their row (2):

- "51007" trade dbo_Sales_Order 51007: returns 3 rows, the keyed row among them; trade_read_records {"entity": "dbo_Sales_Order", "first": 3}
- "GAGE-PIN-OLD" production dbo_Equipment GAGE-PIN-OLD: returns 22 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}

Stored views by class (9):

- Customer: 4 views, 2 forms
- Sales Order: 2 views, 2 forms
- Equipment: 4 views, 3 forms
- Job: 5 views, 2 forms
- Employee: 7 views, 3 forms
- Work Center: 9 views, 4 forms
- Material: 5 views, 3 forms
- Vendor: 2 views, 1 form
- Maintenance Issue: 2 views, 2 forms

Receipts, one by one (17):

- ux-m01: updated dbo_Work_Center INSPECT-2, named i172: filed on i172 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i140: filed on i140 "3260372" (the row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i286: filed on i286 "3260356" (the row the node is tied to)
- ux-z04: created dbo_Maintenance 3, named i329: filed on i329 "GAGE-PIN-OLD" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i118: filed on i118 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i425: filed on i425 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i426: filed on i426 "worn spindle bearing" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i187: filed on i187 "4140-BAR-1.25" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 52251, named i337: filed on i337 "3260357" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 52252, named i283: filed on i283 "3260410" (not a row the node is tied to)
- ux-ag03: updated dbo_Job 3260410, named i283: filed on i283 "3260410" (the row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i435: filed on i435 "floater due date moved" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i435: filed on i435 "floater due date moved" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i436: filed on i436 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i438: filed on i438 "first floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, no node named: unattached
- ux-at03: created dbo_Maintenance 7, named i453: filed on i453 "coffee maker quit again" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (1):

- ux-ag03: "EXATRON" (Customer) had trade:dbo_Customer:EXATRON; the read offered trade:dbo_Sales_Order:EXATRON

Receipts unattached at the end (1):

- created trade dbo_Purchase_Order 4 {"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open"

New nodes with a likely relationship the caller never came back for (377):

- "FOXLEY" (Vendor, from undefined; has a row)
- "PO 130" (Purchase Order, from undefined; has a row)
- "HANGSTER" (Vendor, from undefined; has a row)
- "52047" (Sales Order, from undefined; has a row)
- "51031" (Sales Order, from undefined; has a row)
- "KELBOURN" (Customer, from undefined; has a row)
- "DELMORA" (Customer, from undefined; has a row)
- "PELLSTON" (Customer, from undefined; has a row)
- "PO 125" (Purchase Order, from undefined; has a row)
- "CU-110-PLT" (Material, from undefined; has a row)
- "PO 128" (Purchase Order, from undefined; has a row)
- "punch 3" (Time Punch, from undefined; has a row)
- "operation 115" (Job Operation, from undefined; has a row)
- "3261639" (Job, from undefined; has a row)
- "52234" (Sales Order, from undefined; has a row)
- "MARLOW" (Vendor, from undefined; has a row)
- "LUDGATE" (Vendor, from undefined; has a row)
- "COH-SKT-220" (Material, from undefined; has a row)
- "PO 121" (Purchase Order, from undefined; has a row)
- "3261378" (Job, from undefined; has a row)
- "ULMARA" (Customer, from undefined; has a row)
- "52165" (Sales Order, from undefined; has a row)
- "TORO-SHAFT-7" (Material, from undefined; has a row)
- "SURF-PLATE" (Equipment, from undefined; has a row)
- "punch 103" (Time Punch, from undefined; has a row)
- "QUI-BRA-537" (Material, from undefined; has a row)
- "AETRIUM" (Customer, from undefined; has a row)
- "KEL-HAN-553" (Material, from undefined; has a row)
- "TANAQ" (Employee, from undefined; has a row)
- "3261592" (Job, from undefined; has a row)
- "KESTREL" (Customer, from undefined; has a row)
- "FAL-SEN-442" (Material, from undefined; has a row)
- "52098" (Sales Order, from undefined; has a row)
- "maintenance 105" (Maintenance Issue, from undefined; has a row)
- "51019" (Sales Order, from undefined; has a row)
- "PAL-JACK" (Equipment, from undefined; has a row)
- "AET-BRG-HSG" (Material, from undefined; has a row)
- "METALSUP" (Vendor, from undefined; has a row)
- "TOOL-O1-FLT" (Material, from undefined; has a row)
- "LINDU" (Employee, from undefined; has a row)
- "EPP-D98-1-A" (Material, from undefined; has a row)
- "operation 114" (Job Operation, from undefined; has a row)
- "EMBERLY" (Vendor, from undefined; has a row)
- "punch 4" (Time Punch, from undefined; has a row)
- "BRANDELL" (Customer, from undefined; has a row)
- "MORTW" (Employee, from undefined; has a row)
- "NOR-HAN-592" (Material, from undefined; has a row)
- "WELD-A" (Work Center, from undefined; has a row)
- "BLASER" (Vendor, from undefined; has a row)
- "52175" (Sales Order, from undefined; has a row)
- "STANWICK" (Customer, from undefined; has a row)
- "VOSSW" (Employee, from undefined; has a row)
- "MARCD" (Employee, from undefined; has a row)
- "52062" (Sales Order, from undefined; has a row)
- "JARROW" (Customer, from undefined; has a row)
- "operation 104" (Job Operation, from undefined; has a row)
- "JAR-PRO-745" (Material, from undefined; has a row)
- "GOSFORD" (Vendor, from undefined; has a row)
- "ENGINE-HOIST" (Equipment, from undefined; has a row)
- "THORP" (Employee, from undefined; has a row)
- "LARKFIEL" (Customer, from undefined; has a row)
- "BERGT" (Employee, from undefined; has a row)
- "51012" (Sales Order, from undefined; has a row)
- "BRACKLEY" (Vendor, from undefined; has a row)
- "operation 1" (Job Operation, from undefined; has a row)
- "3261580" (Job, from undefined; has a row)
- "DEBURR" (Work Center, from undefined; has a row)
- "4471" (Job, from undefined; has a row)
- "SS-316-ROD" (Material, from undefined; has a row)
- "GUNDF" (Employee, from undefined; has a row)
- "3261453" (Job, from undefined; has a row)
- "ZIELM" (Employee, from undefined; has a row)
- "maintenance 103" (Maintenance Issue, from undefined; has a row)
- "KARLM" (Employee, from undefined; has a row)
- "WASH" (Work Center, from undefined; has a row)
- "52039" (Sales Order, from undefined; has a row)
- "operation 105" (Job Operation, from undefined; has a row)
- "3261132" (Job, from undefined; has a row)
- "RADLEY" (Vendor, from undefined; has a row)
- "PO 116" (Purchase Order, from undefined; has a row)
- "COYLL" (Employee, from undefined; has a row)
- "PO 107" (Purchase Order, from undefined; has a row)
- "QUARRING" (Vendor, from undefined; has a row)
- "EVR-IMP-504" (Material, from undefined; has a row)
- "punch 102" (Time Punch, from undefined; has a row)
- "PEL-GEA-594" (Material, from undefined; has a row)
- "3261045" (Job, from undefined; has a row)
- "CARROW" (Vendor, from undefined; has a row)
- "operation 5" (Job Operation, from undefined; has a row)
- "BR-360-HEX" (Material, from undefined; has a row)
- "ALTAVEX" (Customer, from undefined; has a row)
- "VICKERY" (Vendor, from undefined; has a row)
- "3261154" (Job, from undefined; has a row)
- "PO 118" (Purchase Order, from undefined; has a row)
- "maintenance 101" (Maintenance Issue, from undefined; has a row)
- "PLAT-SCALE" (Equipment, from undefined; has a row)
- "maintenance 102" (Maintenance Issue, from undefined; has a row)
- "operation 7" (Job Operation, from undefined; has a row)
- "AL-6061-BAR-2" (Material, from undefined; has a row)
- "JESSOP" (Vendor, from undefined; has a row)
- "YELLAND" (Vendor, from undefined; has a row)
- "DENHOLM" (Vendor, from undefined; has a row)
- "3261071" (Job, from undefined; has a row)
- "CNC 26" (Work Center, from undefined; has a row)
- "operation 117" (Job Operation, from undefined; has a row)
- "ZEN-GEA-491" (Material, from undefined; has a row)
- "BSE" (Customer, from undefined; has a row)
- "3261292" (Job, from undefined; has a row)
- "VALEN" (Employee, from undefined; has a row)
- "YAMAA" (Employee, from undefined; has a row)
- "SEFTON" (Vendor, from undefined; has a row)
- "GAR-HAN-491" (Material, from undefined; has a row)
- "PO 127" (Purchase Order, from undefined; has a row)
- "ASHBD" (Employee, from undefined; has a row)
- "UNDEX" (Employee, from undefined; has a row)
- "3261232" (Job, from undefined; has a row)
- "52220" (Sales Order, from undefined; has a row)
- "HOLVANE" (Customer, from undefined; has a row)
- "ULM-PRO-460" (Material, from undefined; has a row)
- "3261502" (Job, from undefined; has a row)
- "PO 106" (Purchase Order, from undefined; has a row)
- "3261539" (Job, from undefined; has a row)
- "51040" (Sales Order, from undefined; has a row)
- "IDDESLEY" (Vendor, from undefined; has a row)
- "NORVELL" (Customer, from undefined; has a row)
- "OAK-MOT-775" (Material, from undefined; has a row)
- "STAFFMRK" (Vendor, from undefined; has a row)
- "3261322" (Job, from undefined; has a row)
- "ISTRATA" (Customer, from undefined; has a row)
- "DRILL-A" (Work Center, from undefined; has a row)
- "LAR-VAL-791" (Material, from undefined; has a row)
- "3261510" (Job, from undefined; has a row)
- "52119" (Sales Order, from undefined; has a row)
- "BRAMC" (Employee, from undefined; has a row)
- "VAR-LEN-649" (Material, from undefined; has a row)
- "NETHERBY" (Vendor, from undefined; has a row)
- "LASER" (Work Center, from undefined; has a row)
- "ASH-CLA-844" (Material, from undefined; has a row)
- "YAR-SEN-658" (Material, from undefined; has a row)
- "52017" (Sales Order, from undefined; has a row)
- "3261249" (Job, from undefined; has a row)
- "punch 105" (Time Punch, from undefined; has a row)
- "operation 4" (Job Operation, from undefined; has a row)
- "52123" (Sales Order, from undefined; has a row)
- "ELKHORN" (Customer, from undefined; has a row)
- "3261659" (Job, from undefined; has a row)
- "FUENP" (Employee, from undefined; has a row)
- "ARDENT" (Vendor, from undefined; has a row)
- "IST-NOZ-790" (Material, from undefined; has a row)
- "operation 8" (Job Operation, from undefined; has a row)
- "3261168" (Job, from undefined; has a row)
- "CNC 27" (Work Center, from undefined; has a row)
- "operation 6" (Job Operation, from undefined; has a row)
- "IVESDALE" (Customer, from undefined; has a row)
- "3261417" (Job, from undefined; has a row)
- "OSTRY" (Employee, from undefined; has a row)
- "HADLEY" (Vendor, from undefined; has a row)
- "operation 103" (Job Operation, from undefined; has a row)
- "ALT-COU-382" (Material, from undefined; has a row)
- "FAIRY" (Employee, from undefined; has a row)
- "CASTC" (Employee, from undefined; has a row)
- "52126" (Sales Order, from undefined; has a row)
- "3260401" (Job, from undefined; has a row)
- "STA-BRA-845" (Material, from undefined; has a row)
- "ESPOK" (Employee, from undefined; has a row)
- "7075-PLT" (Material, from undefined; has a row)
- "LABEL-PRN" (Equipment, from undefined; has a row)
- "operation 107" (Job Operation, from undefined; has a row)
- "WHITLOW" (Vendor, from undefined; has a row)
- "TORQUE-WR" (Equipment, from undefined; has a row)
- "IVE-PRO-736" (Material, from undefined; has a row)
- "HALVA" (Employee, from undefined; has a row)
- "operation 106" (Job Operation, from undefined; has a row)
- "SCISSOR-LIFT" (Equipment, from undefined; has a row)
- "HOL-CLA-567" (Material, from undefined; has a row)
- "52077" (Sales Order, from undefined; has a row)
- "COMPARATOR" (Equipment, from undefined; has a row)
- "52202" (Sales Order, from undefined; has a row)
- "PO 109" (Purchase Order, from undefined; has a row)
- "3261105" (Job, from undefined; has a row)
- "3261356" (Job, from undefined; has a row)
- "punch 2" (Time Punch, from undefined; has a row)
- "PED-GRIND" (Equipment, from undefined; has a row)
- "ARBOR-PRESS" (Equipment, from undefined; has a row)
- "PO 110" (Purchase Order, from undefined; has a row)
- "punch 104" (Time Punch, from undefined; has a row)
- "PEEK-ROD" (Material, from undefined; has a row)
- "BORE-MIC" (Equipment, from undefined; has a row)
- "PRESETTER" (Equipment, from undefined; has a row)
- "52224" (Sales Order, from undefined; has a row)
- "CAL-SPA-414" (Material, from undefined; has a row)
- "GLE-HAN-830" (Material, from undefined; has a row)
- "PO 112" (Purchase Order, from undefined; has a row)
- "WEXLO" (Employee, from undefined; has a row)
- "DEL-LEN-597" (Material, from undefined; has a row)
- "PO 108" (Purchase Order, from undefined; has a row)
- "BRA-PRO-406" (Material, from undefined; has a row)
- "3261396" (Job, from undefined; has a row)
- "52240" (Sales Order, from undefined; has a row)
- "HONE" (Work Center, from undefined; has a row)
- "THORLEY" (Vendor, from undefined; has a row)
- "operation 101" (Job Operation, from undefined; has a row)
- "SALIV" (Employee, from undefined; has a row)
- "DELRIN-ROD" (Material, from undefined; has a row)
- "PO 104" (Purchase Order, from undefined; has a row)
- "operation 113" (Job Operation, from undefined; has a row)
- "CNC 28" (Work Center, from undefined; has a row)
- "EDM-A" (Work Center, from undefined; has a row)
- "MONTANA" (Customer, from undefined; has a row)
- "GARNELL" (Customer, from undefined; has a row)
- "WES-CLA-430" (Material, from undefined; has a row)
- "US-CLEANER" (Equipment, from undefined; has a row)
- "3261618" (Job, from undefined; has a row)
- "BIR-VAL-676" (Material, from undefined; has a row)
- "3261315" (Job, from undefined; has a row)
- "KOWAL" (Employee, from undefined; has a row)
- "VARDEN" (Customer, from undefined; has a row)
- "52007" (Sales Order, from undefined; has a row)
- "ABERE" (Employee, from undefined; has a row)
- "PENROSE" (Vendor, from undefined; has a row)
- "PO 123" (Purchase Order, from undefined; has a row)
- "MORETON" (Vendor, from undefined; has a row)
- "52154" (Sales Order, from undefined; has a row)
- "operation 118" (Job Operation, from undefined; has a row)
- "3261021" (Job, from undefined; has a row)
- "RASME" (Employee, from undefined; has a row)
- "VISE-SET" (Equipment, from undefined; has a row)
- "3261558" (Job, from undefined; has a row)
- "CNC 24" (Work Center, from undefined; has a row)
- "punch 101" (Time Punch, from undefined; has a row)
- "52250" (Sales Order, from undefined; has a row)
- "operation 12" (Job Operation, from undefined; has a row)
- "HYDMECH" (Vendor, from undefined; has a row)
- "CNC 29" (Work Center, from undefined; has a row)
- "EASTCOTE" (Vendor, from undefined; has a row)
- "3261193" (Job, from undefined; has a row)
- "maintenance 2" (Maintenance Issue, from undefined; has a row)
- "3261267" (Job, from undefined; has a row)
- "FRAJ" (Employee, from undefined; has a row)
- "52031" (Sales Order, from undefined; has a row)
- "TEL-HAN-723" (Material, from undefined; has a row)
- "PO 114" (Purchase Order, from undefined; has a row)
- "DRAYCOTT" (Vendor, from undefined; has a row)
- "KENYON" (Vendor, from undefined; has a row)
- "52148" (Sales Order, from undefined; has a row)
- "PO 1" (Purchase Order, from undefined; has a row)
- "CARDJ" (Employee, from undefined; has a row)
- "DAHLC" (Employee, from undefined; has a row)
- "operation 11" (Job Operation, from undefined; has a row)
- "operation 111" (Job Operation, from undefined; has a row)
- "PO 122" (Purchase Order, from undefined; has a row)
- "PO 111" (Purchase Order, from undefined; has a row)
- "HARTWELL" (Vendor, from undefined; has a row)
- "3261476" (Job, from undefined; has a row)
- "3261495" (Job, from undefined; has a row)
- "PETRX" (Employee, from undefined; has a row)
- "PO 101" (Purchase Order, from undefined; has a row)
- "SANDF" (Employee, from undefined; has a row)
- "WHITC" (Employee, from undefined; has a row)
- "52129" (Sales Order, from undefined; has a row)
- "52181" (Sales Order, from undefined; has a row)
- "GRIND-A" (Work Center, from undefined; has a row)
- "ASHGROVE" (Customer, from undefined; has a row)
- "MEROVIA" (Customer, from undefined; has a row)
- "HAR-IMP-742" (Material, from undefined; has a row)
- "operation 15" (Job Operation, from undefined; has a row)
- "3261095" (Job, from undefined; has a row)
- "ROSMERE" (Customer, from undefined; has a row)
- "52024" (Sales Order, from undefined; has a row)
- "PO 120" (Purchase Order, from undefined; has a row)
- "OAKHURST" (Customer, from undefined; has a row)
- "FALCREST" (Customer, from undefined; has a row)
- "3261217" (Job, from undefined; has a row)
- "PO 129" (Purchase Order, from undefined; has a row)
- "3260390" (Job, from undefined; has a row)
- "PACHB" (Employee, from undefined; has a row)
- "TORO" (Customer, from undefined; has a row)
- "BRANE" (Employee, from undefined; has a row)
- "3261519" (Job, from undefined; has a row)
- "QUILG" (Employee, from undefined; has a row)
- "IVERT" (Employee, from undefined; has a row)
- "LOWTHER" (Vendor, from undefined; has a row)
- "IBARE" (Employee, from undefined; has a row)
- "PO 103" (Purchase Order, from undefined; has a row)
- "operation 112" (Job Operation, from undefined; has a row)
- "NYLON-ROD" (Material, from undefined; has a row)
- "ROS-LEN-348" (Material, from undefined; has a row)
- "ZENTRIX" (Customer, from undefined; has a row)
- "GRANTON" (Vendor, from undefined; has a row)
- "GLENFORD" (Customer, from undefined; has a row)
- "ELK-CLA-763" (Material, from undefined; has a row)
- "THREAD-RINGS" (Equipment, from undefined; has a row)
- "FL-HYSTER" (Equipment, from undefined; has a row)
- "UPWOOD" (Vendor, from undefined; has a row)
- "INVERLY" (Vendor, from undefined; has a row)
- "OKAFO" (Employee, from undefined; has a row)
- "operation 10" (Job Operation, from undefined; has a row)
- "operation 108" (Job Operation, from undefined; has a row)
- "CRESSWEL" (Vendor, from undefined; has a row)
- "BIRCHMON" (Customer, from undefined; has a row)
- "EVRANT" (Customer, from undefined; has a row)
- "3261666" (Job, from undefined; has a row)
- "PO 124" (Purchase Order, from undefined; has a row)
- "FENWICK" (Customer, from undefined; has a row)
- "ROURM" (Employee, from undefined; has a row)
- "MER-NOZ-442" (Material, from undefined; has a row)
- "AINSDALE" (Vendor, from undefined; has a row)
- "HARGG" (Employee, from undefined; has a row)
- "TELLURAN" (Customer, from undefined; has a row)
- "HT-STAND" (Equipment, from undefined; has a row)
- "ENGSJ" (Employee, from undefined; has a row)
- "WESTBROO" (Customer, from undefined; has a row)
- "OTTOWAY" (Vendor, from undefined; has a row)
- "ALEXR" (Employee, from undefined; has a row)
- "PO 2" (Purchase Order, from undefined; has a row)
- "operation 9" (Job Operation, from undefined; has a row)
- "BELLCOUR" (Vendor, from undefined; has a row)
- "52227" (Sales Order, from undefined; has a row)
- "DORSD" (Employee, from undefined; has a row)
- "operation 119" (Job Operation, from undefined; has a row)
- "52068" (Sales Order, from undefined; has a row)
- "DUNMORE" (Customer, from undefined; has a row)
- "LOMARCK" (Customer, from undefined; has a row)
- "operation 110" (Job Operation, from undefined; has a row)
- "operation 109" (Job Operation, from undefined; has a row)
- "operation 116" (Job Operation, from undefined; has a row)
- "YARDLEY" (Customer, from undefined; has a row)
- "operation 13" (Job Operation, from undefined; has a row)
- "FARLEIGH" (Vendor, from undefined; has a row)
- "3261626" (Job, from undefined; has a row)
- "PO 119" (Purchase Order, from undefined; has a row)
- "punch 5" (Time Punch, from undefined; has a row)
- "52138" (Sales Order, from undefined; has a row)
- "PO 113" (Purchase Order, from undefined; has a row)
- "PO 126" (Purchase Order, from undefined; has a row)
- "CS-1018-PLT" (Material, from undefined; has a row)
- "52108" (Sales Order, from undefined; has a row)
- "HARLOW" (Customer, from undefined; has a row)
- "52212" (Sales Order, from undefined; has a row)
- "DUN-SEN-543" (Material, from undefined; has a row)
- "CNC 4" (Work Center, from undefined; has a row)
- "CALDERON" (Customer, from undefined; has a row)
- "NILSN" (Employee, from undefined; has a row)
- "52087" (Sales Order, from undefined; has a row)
- "52056" (Sales Order, from undefined; has a row)
- "operation 102" (Job Operation, from undefined; has a row)
- "KINCH" (Employee, from undefined; has a row)
- "CHIP-VAC" (Equipment, from undefined; has a row)
- "operation 120" (Job Operation, from undefined; has a row)
- "SS-303-ROD" (Material, from undefined; has a row)
- "operation 2" (Job Operation, from undefined; has a row)
- "52199" (Sales Order, from undefined; has a row)
- "3261124" (Job, from undefined; has a row)
- "JABLD" (Employee, from undefined; has a row)
- "52141" (Sales Order, from undefined; has a row)
- "FEN-MAN-728" (Material, from undefined; has a row)
- "3261434" (Job, from undefined; has a row)
- "PO 117" (Purchase Order, from undefined; has a row)
- "PO 102" (Purchase Order, from undefined; has a row)
- "operation 14" (Job Operation, from undefined; has a row)
- "LOM-COU-587" (Material, from undefined; has a row)
- "HARDNESS" (Equipment, from undefined; has a row)
- "PO 105" (Purchase Order, from undefined; has a row)
- "52158" (Sales Order, from undefined; has a row)
- "punch 1" (Time Punch, from undefined; has a row)
- "QUINTARA" (Customer, from undefined; has a row)
- "maintenance 104" (Maintenance Issue, from undefined; has a row)
- "NAKAB" (Employee, from undefined; has a row)
- "3261364" (Job, from undefined; has a row)
- "KES-IMP-762" (Material, from undefined; has a row)
- "52190" (Sales Order, from undefined; has a row)
- "3261692" (Job, from undefined; has a row)
- "3261347" (Job, from undefined; has a row)
- "PO 115" (Purchase Order, from undefined; has a row)
- "MASTERFL" (Vendor, from undefined; has a row)
- "operation 3" (Job Operation, from undefined; has a row)
- "the new HILL set" (Equipment, from ux-z04; valid without a row)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at dock: Toyota forklift backed up with backup beeper inoperative. Beeper tagged out until replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing, not the warm-up routine; Diep heard grinding at low RPM. Replacement bearing ordered from the machine builder, about 10 days out (est. 2026-11-20); run CNC 2 at reduced speed until then." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 52252
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (7):

- ux-z04: created Maintenance 3: {"Maintenance":3,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gauge set retired from INSPECT-2; new HILL pin gage set in use from 2026-11-08.","Status":"Closed"}
- ux-ab05: created Sales_Order 52251: {"Sales_Order":52251,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar for Exatron repeat order","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ag03: created Sales_Order 52252: {"Sales_Order":52252,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-HYSTER","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (1):

- graph_relate {"a":"break room coffee maker quit again","b":"i452","how":"is a problem on","dependency":"none"} -> both ends must be nodes: no instance \

Caller calls refused (12):

- production_create_record {"data":{"Description":"Old pin gauge set retired from INSPECT-2; new HILL pin gage set in use from 2026-11-08.","Equipment":"GAGE-PIN-OLD","Status":"Closed","Work_Center -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Equipment","filter":"startswith(Description,'Forklift')","first":10,"after":"W3siRW50aXR5TmFtZSI6ImRib19FcXVpcG1lbnQiLCJGaWVsZE5hbWUiOiJFcXVpcG1lbnQiLCJGaW -> $filter query parameter is not well formed.
- production_read_records {"entity":"dbo_Equipment","first":15,"after":"W3siRW50aXR5TmFtZSI6imRib19FcXVpcG1lbnQiLCJGaWVsZE5hbWUiOiJFcXVpcG1lbnQiLCJGaWVsZFZhbHVlIjoiRU5HSU5FLUhPSVNUIiwiRGlyZWN0aW9u -> \u00270xEF\u0027 is an invalid start of a value. Path: $[0].EntityName | LineNumber: 0 | BytePositionInLine: 15.\n   at System.Text.Json.Thr
- trade_create_record {"data":{"Description":"Spindle bearing for CNC 2 (vertical machining center), replacement ordered from the machine builder","Order_Date":"2026-11-10","Status":"Open"},"n -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"node":"i426","entity":"dbo_Purchase_Order","data":{"Description":"Spindle bearing for CNC 2 (vertical machining center), ordered from the machine builder, about 10 days -> Request validation failed: Invalid value for field Vendor in request body.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":52251,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i337"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":52252,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i283"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- graph_read_worked {"key":"EXATRON","node":"i110","read":"r70"} -> i110 is already tied to trade:dbo_Customer:EXATRON; a node stands for one row of an oracle
- people_read_records {"entity":"dbo_Employee","filter":"name eq 'Kayla'"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Employee.dbo.Employee\u0027.
- people_read_records {"entity":"dbo_Employee","filter":"contains(Last_Name,'Kayla')"} -> $filter query parameter is not well formed.
- people_read_records {"entity":"dbo_Employee","filter":"contains(First_Name,'ayla')"} -> $filter query parameter is not well formed.
- production_create_record {"data":{"Description":"Break room coffee maker quit again","Equipment":null,"Status":"Open","Work_Center":null},"entity":"dbo_Maintenance","node":"i453"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## jev-2

New nodes made with no search for that name before it (0):

- none

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (14):

- ux-w11: mssql:dbo_Job:4471 (existing i72 "job 4471 for TORO, part TORO-SHAFT-7"): not linked; searches: "Toro", "4471", "BSE"
- ux-y02: mssql:dbo_Purchase_Order:1 (existing i267 "Pin gage set, replacement for INSPECT-2"): not linked; searches: "HILL", "gage pins"
- ux-z01: mssql:dbo_Work_Center:FINAL INSP (existing i229 "Final inspection"): not linked; searches: "3260356", "3260357", "FINAL INSP", "Exatron"
- ux-aa07: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "Diep"
- ux-ab02: mssql:dbo_Maintenance:1 (existing i362 "worn spindle bearing on CNC 2"): a new node made instead; searches: "CNC 2", "Diep", "warm-up", "bearing", "machine builder", "spindle"
- ux-ab02: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "CNC 2", "Diep", "warm-up", "bearing", "machine builder", "spindle"
- ux-ac13: mssql:dbo_Material:TI-BAR-1 (existing i327 "Titanium bar 1 in (Brightline)"): not linked; searches: "rack C", "Brightline titanium bar", "C1", "C2"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked; searches: "rack C", "Brightline titanium bar", "C1", "C2"
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (existing i327 "Titanium bar 1 in (Brightline)"): not linked; searches: "Rack C1", "Rack C2", "aluminum", "titanium"
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked; searches: "Rack C1", "Rack C2", "aluminum", "titanium"
- ux-am02: mssql:dbo_Job:3260455 (existing i108 "job 3260455"): not linked; searches: "Brightline", "blanks"
- ux-am12: mssql:dbo_Employee:REYT (existing i121 "Tomas"): not linked; searches: "Tomas", "light duty", "strained back", "injury"
- ux-aq01: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "Diep", "CNC 5"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i253 "Hyd-Mech"): not linked; searches: "Hyd-Mech", "saw blades", "band saw"

Expected links to an existing node, (c), not linked (3):

- ux-ab06: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "CNC 3", "second shift hiring"
- ux-ad03: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "Tomas Reyes", "CNC 3", "run setups on his own"
- ux-aw10: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: none

Duplicates (1):

- "cnc 2 spindle bearing" i429 (maintenance:1) after i362 (seeded), merged into it by a key

Links to a seeded node the key does not expect (27):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW" (work_center:saw)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z05: "SHIPPING" (work_center:shipping)
- ux-aa07: "NGDT" (employee:ngdt)
- ux-ab02: "NGDT" (employee:ngdt)
- ux-ab06: "NGDT" (employee:ngdt)
- ux-af04: "EXATRON" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj09: "FL-TOYOTA" (equipment:fl-toyota)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "51036" (sales_order:51036)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq01: "NGDT" (employee:ngdt)
- ux-aq07: "SAW-BLADE" (equipment:saw-blade)
- ux-aq10: "EXATRON" (customer:exatron)
- ux-aw10: "NGDT" (employee:ngdt)

The right node's rank in both orders, every search that gathered it (84):

- ux-note 13 mssql:dbo_Job:3260356: search "3260356" (4 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-note 13 mssql:dbo_Job:3260356: search "Exatron" (6 matches): plain rank 5, jev rank 2 (p 0.98); linked
- ux-note 13 mssql:dbo_Job:3260356: search "EPP-D98-1-A" (13 matches): plain rank 2, jev rank 1 (p 0.98); linked
- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" (5 matches): plain rank 1, jev rank 2 (p 0.65); linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (6 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank 1 (p 0.86); linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (16 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "COPPERHEAD SOCKET FLOATER" (3 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank 1 (p 0.92); linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (2 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank 1 (p 0.93); linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." in Employee (1 matches): plain rank 1, jev rank 1 (p 0.9); linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" in agent (2 matches): plain rank 1, jev rank 1 (p 0.81); linked
- ux-t06 mssql:dbo_Job:3260372: search "3260372" in Job (3 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in Customer (1 matches): plain rank 1, jev rank 1 (p 0.86); linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in Organization (1 matches): plain rank 1, jev rank 1 (p 0.84); linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank 1 (p 0.89); linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank 1 (p 0.96); linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank 1 (p 0.93); linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" (6 matches): plain rank 1, jev rank 1 (p 0.93); linked
- ux-w11 mssql:dbo_Job:4471: search "Toro" (4 matches): plain rank 4, jev rank 1 (p 0.96)
- ux-w11 mssql:dbo_Job:4471: search "4471" (5 matches): plain rank 1, jev rank 1 (p 0.98)
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (4 matches): plain rank 1, jev rank 3 (p 0.91); linked
- ux-w11 mssql:dbo_Sales_Order:51007: search "Toro" (4 matches): plain rank 3, jev rank 2 (p 0.93); linked
- ux-w11 mssql:dbo_Sales_Order:51007: search "4471" (5 matches): plain rank 2, jev rank 2 (p 0.96); linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank 1 (p 0.38); linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank 1 (p 0.91); linked
- ux-y02 mssql:dbo_Purchase_Order:1: search "gage pins" (3 matches): plain rank 3, jev rank 2 (p 0.56)
- ux-z01 mssql:dbo_Job:3260356: search "3260356" (4 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-z01 mssql:dbo_Job:3260356: search "Exatron" (6 matches): plain rank 4, jev rank 2 (p 0.93); linked
- ux-z01 mssql:dbo_Job:3260357: search "3260357" (4 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-z01 mssql:dbo_Job:3260357: search "Exatron" (6 matches): plain rank 6, jev rank 1 (p 0.98); linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (4 matches): plain rank 1, jev rank 2 (p 0.86)
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "HILL set" in Equipment (4 matches): plain rank 2, jev rank 3 (p 0.14); linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage set" in Equipment (4 matches): plain rank 1, jev rank 1 (p 0.73); linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (16 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" (2 matches): plain rank 1, jev rank 1 (p 0.93); linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank 1 (p 0.95); linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 2, jev rank 2 (p 0.94)
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (16 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in Employee (1 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in Employee (1 matches): plain rank 1, jev rank 1 (p 0.89); linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Work Center (11 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-ab02 mssql:dbo_Maintenance:1: search "warm-up" in Maintenance Issue (1 matches): plain rank 1, jev rank 1 (p 0.37)
- ux-ab02 mssql:dbo_Maintenance:1: search "spindle" (1 matches): plain rank 1, jev rank 1 (p 0.56)
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in Employee (2 matches): plain rank 2, jev rank 2 (p 0.9)
- ux-ab05 mssql:dbo_Customer:EXATRON: search "repeat order Exatron" (6 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-ab05 mssql:dbo_Job:3260357: search "job 3260357" (4 matches): plain rank 1, jev rank 1 (p 0.99); linked
- ux-ab05 mssql:dbo_Job:3260357: search "repeat order Exatron" (6 matches): plain rank 5, jev rank 2 (p 0.97); linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" (5 matches): plain rank 1, jev rank 1 (p 0.66); linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (27 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline titanium bar" (6 matches): plain rank 2, jev rank 1 (p 0.93)
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "Brightline titanium bar" (6 matches): plain rank 6, jev rank 6 (p 0.02)
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (28 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (2 matches): plain rank 2, jev rank 2 (p 0.3)
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank 1 (p 0.35)
- ux-ag03 mssql:dbo_Job:3260410: search "3260410" in commitment (3 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (5 matches): plain rank 1, jev rank 1 (p 0.93); linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (3 matches): plain rank 1, jev rank 2 (p 0.66); linked
- ux-aj02 mssql:dbo_Customer:EXATRON: search "Exatron floater" (8 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank 1 (p 0.94); linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (7 matches): plain rank 1, jev rank 1 (p 0.86); linked
- ux-al04 mssql:dbo_Job:3260455: search "Brightline" (6 matches): plain rank 6, jev rank 1 (p 0.97); linked
- ux-al04 mssql:dbo_Job:3260455: search "3260455" (3 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-al04 mssql:dbo_Job:3260455: search "blanks" (3 matches): plain rank 3, jev rank 1 (p 0.97); linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (6 matches): plain rank 1, jev rank 2 (p 0.95); linked
- ux-am02 mssql:dbo_Job:3260455: search "Brightline" (6 matches): plain rank 6, jev rank 1 (p 0.71)
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (6 matches): plain rank 1, jev rank 2 (p 0.57); linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank 1 (p 0.86); linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank 1 (p 0.98); linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank 1 (p 0.96); linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank 1 (p 0.9)
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" in agent (1 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr" in Work Center (1 matches): plain rank 1, jev rank 1 (p 0.92); linked
- ux-an02 mssql:dbo_Customer:EXATRON: search "Exatron floater" (10 matches): plain rank 2, jev rank 1 (p 0.92); linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in agent (2 matches): plain rank 2, jev rank 2 (p 0.94)
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in Work Center (10 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 2, jev rank 2 (p 0.93)
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (2 matches): plain rank 1, jev rank 1 (p 0.97); linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blades" (4 matches): plain rank 2, jev rank 1 (p 0.74); linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (4 matches): plain rank 1, jev rank 1 (p 0.91); linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (13 matches): plain rank 1, jev rank 1 (p 0.96); linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 2

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (0):

- none

Notes where the worker made no call (0):

- none

Nodes by class: agent 0, commitment 5, event 9, resource 4, decision 8, action 2, Organization 1, Customer 44, Vendor 45, Employee 59, Job 48, Job Operation 35, Sales Order 42, Purchase Order 33, Maintenance Issue 10, Time Punch 10, Equipment 27, Material 54, Work Center 22.

The class tree jev-2 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - Organization: 1
        - Customer: 44
        - Vendor: 45
    - Employee: 59
- commitment: 5
    - Job: 48
        - Job Operation: 35
    - Sales Order: 42
    - Purchase Order: 33
- event: 9
    - decision: 8
    - action: 2
    - Maintenance Issue: 10
    - Time Punch: 10
- resource: 4
    - Equipment: 27
    - Material: 54
    - Work Center: 22

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (0):

- none

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (78):

- marker-3: "Kvouskirk Metals" [will supply bar stock to the shop from February] "4140-BAR-1.25"; "4140-BAR-1.25" depends on "Kvouskirk Metals" -> not judged
- marker-4: "Traernax Lindqvist" [starts on second shift running] "CNC 3" -> not judged
- marker-4: "Traernax Lindqvist" [starts on second shift running] "CNC 5" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "SAW-BLADE" [goes back to] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "EXATRON" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [runs part] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2" (through Job_Operation 5) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "LUCASP" [reports the downtime on] "INSPECT-2" (through Time_Punch 3) -> agrees
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-1-A" [is a part for] "EXATRON" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "EPP-D98-2-B" [is a part for] "EXATRON" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m03: "KARLM" [thinks the shop loses money on jobs for] "AETRIUM" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t03: "FRAJ" [is to be asked about] "assembly fixtures" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-t07: "COH-SKT-220" [is a part for] "COHU-CA" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "ux-z03" [is quoted by] "JOHNH" -> not judged
- ux-w05: "LUCASP" [is working overtime Saturday to clear the backlog of] "EXATRON" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "51007" [is a PO for] "TORO" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-y02: "HILL" [invoiced the gage pins at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z04: "new HILL set" [is in use at] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [is supplied by] "HILL"; "new HILL set" depends on "HILL" -> not judged
- ux-z05: "thanksgiving closure" [moves the pickups of] "SHIPPING"; "thanksgiving closure" depends on "SHIPPING" -> not judged
- ux-aa03: "coolant concentration" [is a reading on] "CNC 1" (Maintenance.Work_Center of 6 is empty) -> the column is empty
- ux-aa05: "forklift near miss" [is a near miss on] "FL-TOYOTA" -> not judged
- ux-aa05: "Beeper tagged out" [is a problem on] "FL-TOYOTA" (Maintenance.Equipment of 5 is FL-TOYOTA) -> agrees
- ux-aa05: "forklift near miss" [was caused by] "Beeper tagged out" -> not judged
- ux-aa07: "Diep's starting rate set at 21.50" [sets the starting rate of] "NGDT" -> not judged
- ux-aa14: "LOWB" [covers shipping sign-off for] "VEGM" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "maintenance 1" [is a problem on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "maintenance 1" [was reported by] "NGDT" (no column and no table joins maintenance and employee) -> the source cannot hold it
- ux-ab05: "EXATRON" [placed the repeat order for] "3260357" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab06: "two second-shift CNC operator openings" [is hiring to cover the gap that left] "CNC 3" -> not judged
- ux-ac13: "C1" [holds] "TI-BAR-1" -> not judged
- ux-ad03: "REYT" [ran his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "NGDT" [made the decision that] "Tomas cleared to run setups on his own" -> not judged
- ux-af04: "Exatron burr problem" [is a problem on work for] "EXATRON" -> not judged
- ux-ag03: "3260410" [is a new order sent by] "EXATRON" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is an order for 500 of part] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "brightline price hold" [is Brightline's agreed hold of the unit price for] "BRIGHTLINE" -> not judged
- ux-ai04: "brightline price hold" [holds only if the shop delivers by March] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-aj02: "floater due date moved" [is a decision about the due date of] "EPP-D98-2-B" -> not judged
- ux-aj02: "floater due date moved" [was made by] "EXATRON" -> not judged
- ux-aj09: "slow leak in the front left tire" [is a problem on] "FL-TOYOTA" (Maintenance.Equipment of 7 is FL-TOYOTA) -> agrees
- ux-aj10: "tomas review passed" [is the passed review of] "REYT" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [is a shipment of] "EPP-D98-2-B"; "first 250 Exatron floaters shipped" depends on "EPP-D98-2-B" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [is a shipment to] "EXATRON" -> not judged
- ux-al04: "51036" [is a PO for] "BRIGHTLINE" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "51036" [is a PO for 2,000 of] "BL-BLANK-100" (through Job 3260455) -> agrees
- ux-al04: "51036" [is the customer PO for] "3260455"; "3260455" depends on "51036" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-al04: "3260455" [is a job for] "BRIGHTLINE" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-al04: "3260455" [is a job for] "BL-BLANK-100" (Job.Part_Number of 3260455 is BL-BLANK-100) -> agrees
- ux-al04: "51036" [is priced at the unit price in] "brightline price hold" -> not judged
- ux-am06: "Andre" [is a temp worker supplied by] "STAFFMRK"; "Andre" depends on "STAFFMRK" -> not judged
- ux-am10: "MASTERFL" [is cheaper than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "BLASER" [is cheaper than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is an injury to] "REYT" -> not judged
- ux-am15: "REYT" [is on the deburr bench this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "REYT" [is off the saw this week, on the deburr bench instead] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [has not been announced to] "EXATRON" -> not judged
- ux-an15: "Kayla" [wants certification on] "FL-TOYOTA" -> not judged
- ux-ao04: "Kayla temp assignment" [is a temp assignment for] "Kayla"; "Kayla temp assignment" depends on "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute with] "EXATRON" -> not judged
- ux-aq01: "NGDT" [is running] "CNC 5" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-aq07: "saw blades ordered" [is an order for] "SAW-BLADE" (no column and no table joins purchase_order and equipment) -> the source cannot hold it
- ux-aq07: "saw blades ordered" [is an order for] "SAW" (no column and no table joins purchase_order and work_center) -> the source cannot hold it
- ux-aq07: "SAW-BLADE" [are blades for] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-aq10: "layoff plan" [is a layoff plan if volume drops from] "EXATRON" -> not judged
- ux-aq12: "meeting with Corvane Medical" [is a meeting with] "Corvane Medical" -> not judged
- ux-ar02: "20 sample parts for Corvane Medical" [is a sample run for] "Corvane Medical"; "Corvane Medical" depends on "20 sample parts for Corvane Medical" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is a decision by] "Kayla" -> not judged
- ux-au04: "the permanent job" [is the permanent job accepted by] "Kayla"; "the permanent job" depends on "Kayla" -> not judged
- ux-au13: "the new mats" [help work at] "CNC 3" -> not judged

Phrases used (64):

- is a job for (4)
- waits on (3)
- is a part for (3)
- is a problem on (3)
- starts on second shift running (2)
- covers setups on (2)
- is a po for (2)
- is cheaper than (2)
- is an order for (2)
- will supply bar stock to the shop from february (1)
- goes back to (1)
- runs part (1)
- is checking material for (1)
- reports the downtime on (1)
- thinks the shop loses money on jobs for (1)
- is to be asked about (1)
- is quoted by (1)
- is working overtime saturday to clear the backlog of (1)
- invoiced the gage pins at the old price (1)
- is waiting on (1)
- is in use at (1)
- is supplied by (1)
- moves the pickups of (1)
- is a reading on (1)
- is a near miss on (1)
- was caused by (1)
- sets the starting rate of (1)
- covers shipping sign-off for (1)
- was reported by (1)
- placed the repeat order for (1)
- is hiring to cover the gap that left (1)
- holds (1)
- ran his first week on (1)
- made the decision that (1)
- is a problem on work for (1)
- is a new order sent by (1)
- is an order for 500 of part (1)
- is brightline's agreed hold of the unit price for (1)
- holds only if the shop delivers by march (1)
- is a decision about the due date of (1)
- was made by (1)
- is the passed review of (1)
- is a shipment of (1)
- is a shipment to (1)
- is a po for 2,000 of (1)
- is the customer po for (1)
- is priced at the unit price in (1)
- is a temp worker supplied by (1)
- is an injury to (1)
- is on the deburr bench this week (1)
- is off the saw this week, on the deburr bench instead (1)
- raises the price of (1)
- has not been announced to (1)
- wants certification on (1)
- is a temp assignment for (1)
- is a dispute with (1)
- is running (1)
- are blades for (1)
- is a layoff plan if volume drops from (1)
- is a meeting with (1)
- is a sample run for (1)
- is a decision by (1)
- is the permanent job accepted by (1)
- help work at (1)

Dependencies (14):

- marker-3: "Kvouskirk Metals" [will supply bar stock to the shop from February] "4140-BAR-1.25"; "4140-BAR-1.25" depends on "Kvouskirk Metals"
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-z04: "new HILL set" [is supplied by] "HILL"; "new HILL set" depends on "HILL"
- ux-z05: "thanksgiving closure" [moves the pickups of] "SHIPPING"; "thanksgiving closure" depends on "SHIPPING"
- ux-ai04: "brightline price hold" [holds only if the shop delivers by March] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-ak03: "first 250 Exatron floaters shipped" [is a shipment of] "EPP-D98-2-B"; "first 250 Exatron floaters shipped" depends on "EPP-D98-2-B"
- ux-al04: "51036" [is the customer PO for] "3260455"; "3260455" depends on "51036"
- ux-am06: "Andre" [is a temp worker supplied by] "STAFFMRK"; "Andre" depends on "STAFFMRK"
- ux-ao04: "Kayla temp assignment" [is a temp assignment for] "Kayla"; "Kayla temp assignment" depends on "Kayla"
- ux-ar02: "20 sample parts for Corvane Medical" [is a sample run for] "Corvane Medical"; "Corvane Medical" depends on "20 sample parts for Corvane Medical"
- ux-au04: "the permanent job" [is the permanent job accepted by] "Kayla"; "the permanent job" depends on "Kayla"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (8):

- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "KARLM" [thinks the shop loses money on jobs for] "AETRIUM" (no column and no table joins employee and customer)
- ux-w05: "LUCASP" [is working overtime Saturday to clear the backlog of] "EXATRON" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the gage pins at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)
- ux-ab02: "maintenance 1" [was reported by] "NGDT" (no column and no table joins maintenance and employee)
- ux-aq07: "saw blades ordered" [is an order for] "SAW-BLADE" (no column and no table joins purchase_order and equipment)
- ux-aq07: "saw blades ordered" [is an order for] "SAW" (no column and no table joins purchase_order and work_center)

Relationships where the source's column is empty (1):

- ux-aa03: "coolant concentration" [is a reading on] "CNC 1" (Maintenance.Work_Center of 6 is empty)

Relationships a third table could hold, with no such row (7):

- ux-aa14: "LOWB" [covers shipping sign-off for] "VEGM" (no Time_Punch row points at both)
- ux-ad03: "REYT" [ran his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-am10: "MASTERFL" [is cheaper than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am10: "BLASER" [is cheaper than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am15: "REYT" [is on the deburr bench this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "REYT" [is off the saw this week, on the deburr bench instead] "SAW" (no Time_Punch row points at both)
- ux-aq01: "NGDT" [is running] "CNC 5" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (10):

- ux-t03: "FRAJ" [is to be asked about] "assembly fixtures"
- ux-v02: "ux-z03" [is quoted by] "JOHNH"
- ux-z05: "thanksgiving closure" [moves the pickups of] "SHIPPING"; "thanksgiving closure" depends on "SHIPPING"
- ux-ac13: "C1" [holds] "TI-BAR-1"
- ux-af04: "Exatron burr problem" [is a problem on work for] "EXATRON"
- ux-ai04: "brightline price hold" [is Brightline's agreed hold of the unit price for] "BRIGHTLINE"
- ux-ai04: "brightline price hold" [holds only if the shop delivers by March] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-al04: "51036" [is priced at the unit price in] "brightline price hold"
- ux-am12: "tomas injury" [is an injury to] "REYT"
- ux-au13: "the new mats" [help work at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (16):

- marker-5: created dbo_Maintenance 3, filed on "SAW" (Work Center): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Work Center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-aa03: created dbo_Maintenance 4, filed on "coolant concentration" (Maintenance Issue): no node stands for that row
- ux-aa05: created dbo_Maintenance 5, filed on "Beeper tagged out" (Maintenance Issue): the node's own row
- ux-ab02: updated dbo_Maintenance 1, filed on "maintenance 1" (Maintenance Issue): the node's own row
- ux-ab05: updated dbo_Job 3260357, filed on "3260357" (Job): the node's own row
- ux-ab05: created dbo_Sales_Order 52251, filed on "EXATRON" (Customer): no node stands for that row [ANOTHER CLASS]
- ux-ae15: created dbo_Maintenance 6, filed on "coolant concentration" (Maintenance Issue): the node's own row
- ux-aj02: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (Material): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "EPP-D98-2-B" (Material): the row's node is "3260410", related to it [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 7, filed on "slow leak in the front left tire" (Maintenance Issue): the node's own row
- ux-ak03: updated dbo_Job 3260357, filed on "first 250 Exatron floaters shipped" (action): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "saw blades ordered" (Purchase Order): the node's own row
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker" (Equipment): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (16):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-aa07: mssql:dbo_Employee:NGUD
- ux-ab02: mssql:dbo_Employee:NGUD
- ux-ab06: mssql:dbo_Employee:NGUD
- ux-ac13: mssql:dbo_Material:TI-BAR-1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad03: mssql:dbo_Employee:NGUD
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-am12: mssql:dbo_Employee:REYT
- ux-aq01: mssql:dbo_Employee:NGUD
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aw10: mssql:dbo_Employee:NGUD

Links to a wrong row (7):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-aa07: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-ab02: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-ab06: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr
- ux-aq01: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-aw10: "NGDT" is tied to employee:ngdt, not one of employee:ngud

Unwanted nodes (15):

- "year-end bonus pool" (resource): the bonus pool
- "fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (Equipment): assembly fixtures
- "ux-z03" (commitment): ux-z03 (a note's code)
- "thanksgiving closure" (event): the note's own event
- "Rack C" (resource): rack C
- "C1" (resource): rack C1
- "C2" (resource): rack C2
- "Exatron burr problem" (event): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "tomas injury" (event): the note's own event
- "holiday schedule" (event): holiday schedule
- "coffee maker" (Equipment): coffee maker
- "the new mats" (Equipment): the new mats

Unlabelled nodes (18):

- "forklift near miss" (event, from ux-aa05)
- "Diep's starting rate set at 21.50" (decision, from ux-aa07)
- "two second-shift CNC operator openings" (action, from ux-ab06)
- "Tomas cleared to run setups on his own" (decision, from ux-ad03)
- "overtime pay rate" (commitment, from ux-ai06)
- "floater due date moved" (decision, from ux-aj02)
- "tomas review passed" (event, from ux-aj10)
- "first 250 Exatron floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "exatron price increase" (decision, from ux-an02)
- "Kayla temp assignment" (commitment, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "layoff plan" (decision, from ux-aq10)
- "meeting with Corvane Medical" (event, from ux-aq12)
- "20 sample parts for Corvane Medical" (Sales Order, from ux-ar02)
- "Kayla accepted the permanent job" (decision, from ux-au04)
- "the permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "new HILL set" (Equipment; likely production; not-found note)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Customer; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (0):

- none

Key and name disagree (32):

- "operation 115": tied to job_operation:115 (by a seed), its name names job:3261417
- "operation 114": tied to job_operation:114 (by a seed), its name names job:3261396
- "operation 104": tied to job_operation:104 (by a seed), its name names job:3261105
- "operation 105": tied to job_operation:105 (by a seed), its name names job:3261132
- "operation 5": tied to job_operation:5 (by a seed), its name names job:3260356
- "operation 7": tied to job_operation:7 (by a seed), its name names job:3260357
- "operation 117": tied to job_operation:117 (by a seed), its name names job:3261453
- "operation 4": tied to job_operation:4 (by a seed), its name names job:3260356
- "operation 8": tied to job_operation:8 (by a seed), its name names job:3260357
- "operation 6": tied to job_operation:6 (by a seed), its name names job:3260356
- "operation 103": tied to job_operation:103 (by a seed), its name names job:3261095
- "operation 107": tied to job_operation:107 (by a seed), its name names job:3261217
- "operation 106": tied to job_operation:106 (by a seed), its name names job:3261168
- "operation 101": tied to job_operation:101 (by a seed), its name names job:3261021
- "operation 113": tied to job_operation:113 (by a seed), its name names job:3261378
- "operation 118": tied to job_operation:118 (by a seed), its name names job:3261476
- "operation 12": tied to job_operation:12 (by a seed), its name names job:3260410
- "operation 11": tied to job_operation:11 (by a seed), its name names job:3260372
- "operation 111": tied to job_operation:111 (by a seed), its name names job:3261356
- "operation 15": tied to job_operation:15 (by a seed), its name names job:3260455
- "operation 112": tied to job_operation:112 (by a seed), its name names job:3261364
- "operation 10": tied to job_operation:10 (by a seed), its name names job:3260372
- "operation 108": tied to job_operation:108 (by a seed), its name names job:3261232
- "operation 9": tied to job_operation:9 (by a seed), its name names job:3260357
- "operation 119": tied to job_operation:119 (by a seed), its name names job:3261495
- "operation 110": tied to job_operation:110 (by a seed), its name names job:3261292
- "operation 109": tied to job_operation:109 (by a seed), its name names job:3261267
- "operation 116": tied to job_operation:116 (by a seed), its name names job:3261434
- "operation 13": tied to job_operation:13 (by a seed), its name names job:3260410
- "operation 102": tied to job_operation:102 (by a seed), its name names job:3261045
- "operation 120": tied to job_operation:120 (by a seed), its name names job:3261502
- "operation 14": tied to job_operation:14 (by a seed), its name names job:3260455

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (0):

- none

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (14):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-4 "Grazzalt" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-5 "Breskund" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-t01 "fridge" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-t03 "assembly fixtures" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-z04 "new HILL set" (Equipment): related production by class evidence (production 22, people 0, trade 0); valid without a row
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-at03 "coffee maker" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-au13 "the new mats" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (9):

- Customer: 10 views, 4 forms
- Sales Order: 2 views, 2 forms
- Employee: 8 views, 3 forms
- Equipment: 4 views, 2 forms
- Job: 6 views, 3 forms
- Vendor: 3 views, 2 forms
- Work Center: 6 views, 2 forms
- Material: 5 views, 3 forms
- Maintenance Issue: 4 views, 3 forms

Receipts, one by one (19):

- marker-5: created dbo_Maintenance 3, named i213: filed on i213 "SAW" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i172: filed on i172 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i140: filed on i140 "3260372" (the row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i286: filed on i286 "3260356" (the row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, no node named: filed by key on i172 "INSPECT-2"
- ux-aa03: created dbo_Maintenance 4, named i425: filed on i425 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i427: filed on i427 "Beeper tagged out" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i429: filed on i429 "cnc 2 spindle bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, no node named: filed by key on i351 "CNC 2"
- ux-ab05: updated dbo_Job 3260357, named i337: filed on i337 "3260357" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 52251, named i110: filed on i110 "EXATRON" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, no node named: unattached
- ux-ae15: created dbo_Maintenance 6, named i425: filed on i425 "coolant concentration" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i239: filed on i239 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i239: filed on i239 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i439: filed on i439 "slow leak in the front left tire" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i441: filed on i441 "first 250 Exatron floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i449: filed on i449 "saw blades ordered" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i455: filed on i455 "coffee maker" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- created trade dbo_Purchase_Order 3 {"Description":"4140 bar 1.25 in for job 3260357 repeat order","Order_Date":"2026-11-10","Status":"Open","Vendor":"METAL

New nodes with a likely relationship the caller never came back for (374):

- "FOXLEY" (Vendor, from undefined; has a row)
- "PO 130" (Purchase Order, from undefined; has a row)
- "HANGSTER" (Vendor, from undefined; has a row)
- "52047" (Sales Order, from undefined; has a row)
- "51031" (Sales Order, from undefined; has a row)
- "KELBOURN" (Customer, from undefined; has a row)
- "DELMORA" (Customer, from undefined; has a row)
- "PELLSTON" (Customer, from undefined; has a row)
- "PO 125" (Purchase Order, from undefined; has a row)
- "CU-110-PLT" (Material, from undefined; has a row)
- "PO 128" (Purchase Order, from undefined; has a row)
- "punch 3" (Time Punch, from undefined; has a row)
- "operation 115" (Job Operation, from undefined; has a row)
- "3261639" (Job, from undefined; has a row)
- "52234" (Sales Order, from undefined; has a row)
- "MARLOW" (Vendor, from undefined; has a row)
- "LUDGATE" (Vendor, from undefined; has a row)
- "COH-SKT-220" (Material, from undefined; has a row)
- "PO 121" (Purchase Order, from undefined; has a row)
- "3261378" (Job, from undefined; has a row)
- "ULMARA" (Customer, from undefined; has a row)
- "52165" (Sales Order, from undefined; has a row)
- "TORO-SHAFT-7" (Material, from undefined; has a row)
- "SURF-PLATE" (Equipment, from undefined; has a row)
- "punch 103" (Time Punch, from undefined; has a row)
- "QUI-BRA-537" (Material, from undefined; has a row)
- "KEL-HAN-553" (Material, from undefined; has a row)
- "TANAQ" (Employee, from undefined; has a row)
- "3261592" (Job, from undefined; has a row)
- "KESTREL" (Customer, from undefined; has a row)
- "FAL-SEN-442" (Material, from undefined; has a row)
- "52098" (Sales Order, from undefined; has a row)
- "maintenance 105" (Maintenance Issue, from undefined; has a row)
- "51019" (Sales Order, from undefined; has a row)
- "PAL-JACK" (Equipment, from undefined; has a row)
- "AET-BRG-HSG" (Material, from undefined; has a row)
- "METALSUP" (Vendor, from undefined; has a row)
- "TOOL-O1-FLT" (Material, from undefined; has a row)
- "LINDU" (Employee, from undefined; has a row)
- "EPP-D98-1-A" (Material, from undefined; has a row)
- "operation 114" (Job Operation, from undefined; has a row)
- "EMBERLY" (Vendor, from undefined; has a row)
- "punch 4" (Time Punch, from undefined; has a row)
- "BRANDELL" (Customer, from undefined; has a row)
- "MORTW" (Employee, from undefined; has a row)
- "NOR-HAN-592" (Material, from undefined; has a row)
- "WELD-A" (Work Center, from undefined; has a row)
- "BLASER" (Vendor, from undefined; has a row)
- "52175" (Sales Order, from undefined; has a row)
- "STANWICK" (Customer, from undefined; has a row)
- "COHU-CA" (Customer, from undefined; has a row)
- "VOSSW" (Employee, from undefined; has a row)
- "MARCD" (Employee, from undefined; has a row)
- "52062" (Sales Order, from undefined; has a row)
- "JARROW" (Customer, from undefined; has a row)
- "operation 104" (Job Operation, from undefined; has a row)
- "JAR-PRO-745" (Material, from undefined; has a row)
- "GOSFORD" (Vendor, from undefined; has a row)
- "ENGINE-HOIST" (Equipment, from undefined; has a row)
- "THORP" (Employee, from undefined; has a row)
- "LARKFIEL" (Customer, from undefined; has a row)
- "BERGT" (Employee, from undefined; has a row)
- "51012" (Sales Order, from undefined; has a row)
- "BRACKLEY" (Vendor, from undefined; has a row)
- "operation 1" (Job Operation, from undefined; has a row)
- "3261580" (Job, from undefined; has a row)
- "DEBURR" (Work Center, from undefined; has a row)
- "4471" (Job, from undefined; has a row)
- "SS-316-ROD" (Material, from undefined; has a row)
- "GUNDF" (Employee, from undefined; has a row)
- "3261453" (Job, from undefined; has a row)
- "ZIELM" (Employee, from undefined; has a row)
- "maintenance 103" (Maintenance Issue, from undefined; has a row)
- "WASH" (Work Center, from undefined; has a row)
- "52039" (Sales Order, from undefined; has a row)
- "operation 105" (Job Operation, from undefined; has a row)
- "3261132" (Job, from undefined; has a row)
- "RADLEY" (Vendor, from undefined; has a row)
- "PO 116" (Purchase Order, from undefined; has a row)
- "COYLL" (Employee, from undefined; has a row)
- "PO 107" (Purchase Order, from undefined; has a row)
- "QUARRING" (Vendor, from undefined; has a row)
- "EVR-IMP-504" (Material, from undefined; has a row)
- "punch 102" (Time Punch, from undefined; has a row)
- "PEL-GEA-594" (Material, from undefined; has a row)
- "3261045" (Job, from undefined; has a row)
- "CARROW" (Vendor, from undefined; has a row)
- "operation 5" (Job Operation, from undefined; has a row)
- "BR-360-HEX" (Material, from undefined; has a row)
- "ALTAVEX" (Customer, from undefined; has a row)
- "VICKERY" (Vendor, from undefined; has a row)
- "3261154" (Job, from undefined; has a row)
- "PO 118" (Purchase Order, from undefined; has a row)
- "maintenance 101" (Maintenance Issue, from undefined; has a row)
- "PLAT-SCALE" (Equipment, from undefined; has a row)
- "maintenance 102" (Maintenance Issue, from undefined; has a row)
- "operation 7" (Job Operation, from undefined; has a row)
- "AL-6061-BAR-2" (Material, from undefined; has a row)
- "JESSOP" (Vendor, from undefined; has a row)
- "YELLAND" (Vendor, from undefined; has a row)
- "DENHOLM" (Vendor, from undefined; has a row)
- "3261071" (Job, from undefined; has a row)
- "CNC 26" (Work Center, from undefined; has a row)
- "operation 117" (Job Operation, from undefined; has a row)
- "ZEN-GEA-491" (Material, from undefined; has a row)
- "3261292" (Job, from undefined; has a row)
- "VALEN" (Employee, from undefined; has a row)
- "CNC 1" (Work Center, from undefined; has a row)
- "YAMAA" (Employee, from undefined; has a row)
- "SEFTON" (Vendor, from undefined; has a row)
- "GAR-HAN-491" (Material, from undefined; has a row)
- "PO 127" (Purchase Order, from undefined; has a row)
- "ASHBD" (Employee, from undefined; has a row)
- "UNDEX" (Employee, from undefined; has a row)
- "3261232" (Job, from undefined; has a row)
- "52220" (Sales Order, from undefined; has a row)
- "HOLVANE" (Customer, from undefined; has a row)
- "ULM-PRO-460" (Material, from undefined; has a row)
- "3261502" (Job, from undefined; has a row)
- "PO 106" (Purchase Order, from undefined; has a row)
- "3261539" (Job, from undefined; has a row)
- "51040" (Sales Order, from undefined; has a row)
- "IDDESLEY" (Vendor, from undefined; has a row)
- "NORVELL" (Customer, from undefined; has a row)
- "OAK-MOT-775" (Material, from undefined; has a row)
- "3261322" (Job, from undefined; has a row)
- "ISTRATA" (Customer, from undefined; has a row)
- "DRILL-A" (Work Center, from undefined; has a row)
- "LAR-VAL-791" (Material, from undefined; has a row)
- "3261510" (Job, from undefined; has a row)
- "52119" (Sales Order, from undefined; has a row)
- "BRAMC" (Employee, from undefined; has a row)
- "VAR-LEN-649" (Material, from undefined; has a row)
- "NETHERBY" (Vendor, from undefined; has a row)
- "LASER" (Work Center, from undefined; has a row)
- "ASH-CLA-844" (Material, from undefined; has a row)
- "YAR-SEN-658" (Material, from undefined; has a row)
- "52017" (Sales Order, from undefined; has a row)
- "3261249" (Job, from undefined; has a row)
- "punch 105" (Time Punch, from undefined; has a row)
- "operation 4" (Job Operation, from undefined; has a row)
- "52123" (Sales Order, from undefined; has a row)
- "ELKHORN" (Customer, from undefined; has a row)
- "3261659" (Job, from undefined; has a row)
- "FUENP" (Employee, from undefined; has a row)
- "ARDENT" (Vendor, from undefined; has a row)
- "IST-NOZ-790" (Material, from undefined; has a row)
- "operation 8" (Job Operation, from undefined; has a row)
- "3261168" (Job, from undefined; has a row)
- "CNC 27" (Work Center, from undefined; has a row)
- "operation 6" (Job Operation, from undefined; has a row)
- "IVESDALE" (Customer, from undefined; has a row)
- "3261417" (Job, from undefined; has a row)
- "OSTRY" (Employee, from undefined; has a row)
- "HADLEY" (Vendor, from undefined; has a row)
- "operation 103" (Job Operation, from undefined; has a row)
- "ALT-COU-382" (Material, from undefined; has a row)
- "FAIRY" (Employee, from undefined; has a row)
- "CASTC" (Employee, from undefined; has a row)
- "52126" (Sales Order, from undefined; has a row)
- "3260401" (Job, from undefined; has a row)
- "STA-BRA-845" (Material, from undefined; has a row)
- "ESPOK" (Employee, from undefined; has a row)
- "7075-PLT" (Material, from undefined; has a row)
- "LABEL-PRN" (Equipment, from undefined; has a row)
- "operation 107" (Job Operation, from undefined; has a row)
- "WHITLOW" (Vendor, from undefined; has a row)
- "TORQUE-WR" (Equipment, from undefined; has a row)
- "IVE-PRO-736" (Material, from undefined; has a row)
- "HALVA" (Employee, from undefined; has a row)
- "operation 106" (Job Operation, from undefined; has a row)
- "SCISSOR-LIFT" (Equipment, from undefined; has a row)
- "HOL-CLA-567" (Material, from undefined; has a row)
- "52077" (Sales Order, from undefined; has a row)
- "COMPARATOR" (Equipment, from undefined; has a row)
- "52202" (Sales Order, from undefined; has a row)
- "PO 109" (Purchase Order, from undefined; has a row)
- "3261105" (Job, from undefined; has a row)
- "3261356" (Job, from undefined; has a row)
- "punch 2" (Time Punch, from undefined; has a row)
- "PED-GRIND" (Equipment, from undefined; has a row)
- "ARBOR-PRESS" (Equipment, from undefined; has a row)
- "PO 110" (Purchase Order, from undefined; has a row)
- "punch 104" (Time Punch, from undefined; has a row)
- "PEEK-ROD" (Material, from undefined; has a row)
- "BORE-MIC" (Equipment, from undefined; has a row)
- "PRESETTER" (Equipment, from undefined; has a row)
- "52224" (Sales Order, from undefined; has a row)
- "CAL-SPA-414" (Material, from undefined; has a row)
- "GLE-HAN-830" (Material, from undefined; has a row)
- "PO 112" (Purchase Order, from undefined; has a row)
- "WEXLO" (Employee, from undefined; has a row)
- "DEL-LEN-597" (Material, from undefined; has a row)
- "PO 108" (Purchase Order, from undefined; has a row)
- "BRA-PRO-406" (Material, from undefined; has a row)
- "3261396" (Job, from undefined; has a row)
- "52240" (Sales Order, from undefined; has a row)
- "HONE" (Work Center, from undefined; has a row)
- "THORLEY" (Vendor, from undefined; has a row)
- "operation 101" (Job Operation, from undefined; has a row)
- "SALIV" (Employee, from undefined; has a row)
- "DELRIN-ROD" (Material, from undefined; has a row)
- "PO 104" (Purchase Order, from undefined; has a row)
- "operation 113" (Job Operation, from undefined; has a row)
- "CNC 28" (Work Center, from undefined; has a row)
- "EDM-A" (Work Center, from undefined; has a row)
- "GARNELL" (Customer, from undefined; has a row)
- "FINAL INSP" (Work Center, from undefined; has a row)
- "WES-CLA-430" (Material, from undefined; has a row)
- "US-CLEANER" (Equipment, from undefined; has a row)
- "3261618" (Job, from undefined; has a row)
- "BIR-VAL-676" (Material, from undefined; has a row)
- "3261315" (Job, from undefined; has a row)
- "KOWAL" (Employee, from undefined; has a row)
- "VARDEN" (Customer, from undefined; has a row)
- "52007" (Sales Order, from undefined; has a row)
- "ABERE" (Employee, from undefined; has a row)
- "PENROSE" (Vendor, from undefined; has a row)
- "PO 123" (Purchase Order, from undefined; has a row)
- "MORETON" (Vendor, from undefined; has a row)
- "52154" (Sales Order, from undefined; has a row)
- "operation 118" (Job Operation, from undefined; has a row)
- "3261021" (Job, from undefined; has a row)
- "RASME" (Employee, from undefined; has a row)
- "VISE-SET" (Equipment, from undefined; has a row)
- "3261558" (Job, from undefined; has a row)
- "CNC 24" (Work Center, from undefined; has a row)
- "punch 101" (Time Punch, from undefined; has a row)
- "52250" (Sales Order, from undefined; has a row)
- "operation 12" (Job Operation, from undefined; has a row)
- "HYDMECH" (Vendor, from undefined; has a row)
- "CNC 29" (Work Center, from undefined; has a row)
- "EASTCOTE" (Vendor, from undefined; has a row)
- "3261193" (Job, from undefined; has a row)
- "maintenance 2" (Maintenance Issue, from undefined; has a row)
- "3261267" (Job, from undefined; has a row)
- "52031" (Sales Order, from undefined; has a row)
- "TEL-HAN-723" (Material, from undefined; has a row)
- "PO 114" (Purchase Order, from undefined; has a row)
- "DRAYCOTT" (Vendor, from undefined; has a row)
- "KENYON" (Vendor, from undefined; has a row)
- "52148" (Sales Order, from undefined; has a row)
- "PO 1" (Purchase Order, from undefined; has a row)
- "CARDJ" (Employee, from undefined; has a row)
- "DAHLC" (Employee, from undefined; has a row)
- "operation 11" (Job Operation, from undefined; has a row)
- "operation 111" (Job Operation, from undefined; has a row)
- "PO 122" (Purchase Order, from undefined; has a row)
- "PO 111" (Purchase Order, from undefined; has a row)
- "HARTWELL" (Vendor, from undefined; has a row)
- "3261476" (Job, from undefined; has a row)
- "3261495" (Job, from undefined; has a row)
- "PETRX" (Employee, from undefined; has a row)
- "PO 101" (Purchase Order, from undefined; has a row)
- "SANDF" (Employee, from undefined; has a row)
- "WHITC" (Employee, from undefined; has a row)
- "52129" (Sales Order, from undefined; has a row)
- "52181" (Sales Order, from undefined; has a row)
- "GRIND-A" (Work Center, from undefined; has a row)
- "ASHGROVE" (Customer, from undefined; has a row)
- "MEROVIA" (Customer, from undefined; has a row)
- "HAR-IMP-742" (Material, from undefined; has a row)
- "operation 15" (Job Operation, from undefined; has a row)
- "3261095" (Job, from undefined; has a row)
- "ROSMERE" (Customer, from undefined; has a row)
- "52024" (Sales Order, from undefined; has a row)
- "PO 120" (Purchase Order, from undefined; has a row)
- "OAKHURST" (Customer, from undefined; has a row)
- "FALCREST" (Customer, from undefined; has a row)
- "3261217" (Job, from undefined; has a row)
- "PO 129" (Purchase Order, from undefined; has a row)
- "3260390" (Job, from undefined; has a row)
- "PACHB" (Employee, from undefined; has a row)
- "BRANE" (Employee, from undefined; has a row)
- "3261519" (Job, from undefined; has a row)
- "QUILG" (Employee, from undefined; has a row)
- "IVERT" (Employee, from undefined; has a row)
- "LOWTHER" (Vendor, from undefined; has a row)
- "IBARE" (Employee, from undefined; has a row)
- "PO 103" (Purchase Order, from undefined; has a row)
- "operation 112" (Job Operation, from undefined; has a row)
- "NYLON-ROD" (Material, from undefined; has a row)
- "ROS-LEN-348" (Material, from undefined; has a row)
- "ZENTRIX" (Customer, from undefined; has a row)
- "GRANTON" (Vendor, from undefined; has a row)
- "GLENFORD" (Customer, from undefined; has a row)
- "ELK-CLA-763" (Material, from undefined; has a row)
- "THREAD-RINGS" (Equipment, from undefined; has a row)
- "FL-HYSTER" (Equipment, from undefined; has a row)
- "UPWOOD" (Vendor, from undefined; has a row)
- "INVERLY" (Vendor, from undefined; has a row)
- "OKAFO" (Employee, from undefined; has a row)
- "operation 10" (Job Operation, from undefined; has a row)
- "operation 108" (Job Operation, from undefined; has a row)
- "CRESSWEL" (Vendor, from undefined; has a row)
- "BIRCHMON" (Customer, from undefined; has a row)
- "TI-BAR-1" (Material, from undefined; has a row)
- "EVRANT" (Customer, from undefined; has a row)
- "3261666" (Job, from undefined; has a row)
- "PO 124" (Purchase Order, from undefined; has a row)
- "FENWICK" (Customer, from undefined; has a row)
- "ROURM" (Employee, from undefined; has a row)
- "MER-NOZ-442" (Material, from undefined; has a row)
- "AINSDALE" (Vendor, from undefined; has a row)
- "HARGG" (Employee, from undefined; has a row)
- "NGUD" (Employee, from undefined; has a row)
- "TELLURAN" (Customer, from undefined; has a row)
- "HT-STAND" (Equipment, from undefined; has a row)
- "ENGSJ" (Employee, from undefined; has a row)
- "WESTBROO" (Customer, from undefined; has a row)
- "OTTOWAY" (Vendor, from undefined; has a row)
- "ALEXR" (Employee, from undefined; has a row)
- "PO 2" (Purchase Order, from undefined; has a row)
- "operation 9" (Job Operation, from undefined; has a row)
- "BELLCOUR" (Vendor, from undefined; has a row)
- "52227" (Sales Order, from undefined; has a row)
- "DORSD" (Employee, from undefined; has a row)
- "operation 119" (Job Operation, from undefined; has a row)
- "52068" (Sales Order, from undefined; has a row)
- "DUNMORE" (Customer, from undefined; has a row)
- "LOMARCK" (Customer, from undefined; has a row)
- "operation 110" (Job Operation, from undefined; has a row)
- "operation 109" (Job Operation, from undefined; has a row)
- "operation 116" (Job Operation, from undefined; has a row)
- "YARDLEY" (Customer, from undefined; has a row)
- "operation 13" (Job Operation, from undefined; has a row)
- "FARLEIGH" (Vendor, from undefined; has a row)
- "3261626" (Job, from undefined; has a row)
- "PO 119" (Purchase Order, from undefined; has a row)
- "punch 5" (Time Punch, from undefined; has a row)
- "52138" (Sales Order, from undefined; has a row)
- "PO 113" (Purchase Order, from undefined; has a row)
- "PO 126" (Purchase Order, from undefined; has a row)
- "CS-1018-PLT" (Material, from undefined; has a row)
- "52108" (Sales Order, from undefined; has a row)
- "HARLOW" (Customer, from undefined; has a row)
- "52212" (Sales Order, from undefined; has a row)
- "DUN-SEN-543" (Material, from undefined; has a row)
- "CNC 4" (Work Center, from undefined; has a row)
- "CALDERON" (Customer, from undefined; has a row)
- "NILSN" (Employee, from undefined; has a row)
- "52087" (Sales Order, from undefined; has a row)
- "52056" (Sales Order, from undefined; has a row)
- "operation 102" (Job Operation, from undefined; has a row)
- "KINCH" (Employee, from undefined; has a row)
- "CHIP-VAC" (Equipment, from undefined; has a row)
- "operation 120" (Job Operation, from undefined; has a row)
- "SS-303-ROD" (Material, from undefined; has a row)
- "operation 2" (Job Operation, from undefined; has a row)
- "52199" (Sales Order, from undefined; has a row)
- "3261124" (Job, from undefined; has a row)
- "JABLD" (Employee, from undefined; has a row)
- "52141" (Sales Order, from undefined; has a row)
- "FEN-MAN-728" (Material, from undefined; has a row)
- "3261434" (Job, from undefined; has a row)
- "PO 117" (Purchase Order, from undefined; has a row)
- "PO 102" (Purchase Order, from undefined; has a row)
- "operation 14" (Job Operation, from undefined; has a row)
- "LOM-COU-587" (Material, from undefined; has a row)
- "HARDNESS" (Equipment, from undefined; has a row)
- "PO 105" (Purchase Order, from undefined; has a row)
- "52158" (Sales Order, from undefined; has a row)
- "punch 1" (Time Punch, from undefined; has a row)
- "QUINTARA" (Customer, from undefined; has a row)
- "maintenance 104" (Maintenance Issue, from undefined; has a row)
- "NAKAB" (Employee, from undefined; has a row)
- "3261364" (Job, from undefined; has a row)
- "KES-IMP-762" (Material, from undefined; has a row)
- "52190" (Sales Order, from undefined; has a row)
- "3261692" (Job, from undefined; has a row)
- "3261347" (Job, from undefined; has a row)
- "PO 115" (Purchase Order, from undefined; has a row)
- "MASTERFL" (Vendor, from undefined; has a row)
- "operation 3" (Job Operation, from undefined; has a row)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target; topped up and rechecked at 7 percent","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper not working; forklift backed up without beeper (near miss at the dock, nobody hurt). Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing; grinding heard at low RPM (Diep Nguyen). Not the warm-up routine. Replacement bearing ordered from machine builder, about 10 days out (~2026-11-20); run CNC 2 at reduced speed until installed." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until the gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ab05: updated Job 3260357: Sales_Order 51012 -> 52251, Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-15" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":null,"Work_Center":"SAW","Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until the gauge is recalibrated" -> "New HILL pin gage set in service as of 2026-11-08; old set retired"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until spindle bearing replaced; bearing on order from machine builder, ETA ~2026-11-20 (ticket 1)"
- ux-ab05: created Sales_Order 52251: {"Sales_Order":52251,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for job 3260357 repeat order","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ae15: created Maintenance 6: {"Maintenance":6,"Equipment":null,"Work_Center":null,"Opened":"2026-11-13","Description":"With the new coolant the dosing changes to 6 percent instead of 5","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire.","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (2):

- graph_relate {"a":"meeting with Corvane Medical","b":"i451","dependency":"none","how":"is a meeting with"} -> both ends must be nodes: no instance \
- graph_relate {"b":"i446","dependency":"i457 depends on i446","how":"is the permanent job accepted by","a":"i457"} -> \

Caller calls refused (16):

- trade_read_records {"entity":"dbo_Customer","filter":"Name eq 'Glioxiomb Instruments'","first":5,"after":"t0"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_create_record {"data":{"Description":"HILL pin gage set","Equipment":"GAGE-PIN-HILL","Location":"INSPECT-2","Status":"In service","Work_Center":"INSPECT-2"},"entity":"dbo_Equipment","n -> Permission denied for create on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Backup beeper not working; forklift backed up without beeper (near miss at the dock, nobody hurt). Beeper tagged out un -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_read_worked {"node":"i427","read":"r50","key":"5"} -> no read has the reference \
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Sales_Order":52251,"Customer":"EXATRON","Order_Date":"2026-11-10","Status":"Open"},"node":"i110"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Description":"4140 bar 1.25 in for job 3260357 repeat order","Status":"Open","Vendor":"METALSUP"}} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"TI-BAR-1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C2"},"keys":{"Material":"AL-6061-BAR-2"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"TI-BAR-1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"AL-6061-BAR-2"},"node":"i432"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C2"},"keys":{"Material":"TI-BAR-1"},"node":"i433"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- graph_read_worked {"key":"6","node":"i425","read":"r81"} -> no read has the reference \
- production_create_record {"data":{"Description":"Slow leak in the front left tire.","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i439"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_read_records {"entity":"dbo_Customer","filter":"Customer eq 'BRIGHTLINE'","orderby":["Customer asc"],"first":1,"after":"placeholder"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- trade_read_records {"entity":"dbo_Customer","filter":"Customer eq 'BRIGHTLINE'","orderby":["Customer asc"],"first":1,"after":"placeholder"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_create_record {"data":{"Description":"Break room coffee maker quit again.","Status":"Open"},"entity":"dbo_Maintenance","node":"i455"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## full-1

Expected links to an existing node, (a), not linked (8):

- ux-w11: mssql:dbo_Job:4471 (existing i72 "job 4471 for TORO, part TORO-SHAFT-7"): not linked
- ux-y02: mssql:dbo_Purchase_Order:1 (existing i267 "Pin gage set, replacement for INSPECT-2"): not linked
- ux-ac13: mssql:dbo_Material:TI-BAR-1 (existing i327 "Titanium bar 1 in (Brightline)"): not linked
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (existing i327 "Titanium bar 1 in (Brightline)"): not linked
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked
- ux-am02: mssql:dbo_Job:3260455 (existing i108 "job 3260455 for BRIGHTLINE, part BL-BLANK-100"): not linked
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i253 "Hyd-Mech"): not linked

Expected links to an existing node, (b), not linked (0):

- none

Expected links to an existing node, (c), not linked (0):

- none

Duplicates (1):

- "Brightline's PO" i437 (sales_order:51036) after i27 (seeded), merged into it by a key

Links to a seeded node the key does not expect (23):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- marker-5: "SAW" (work_center:saw)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "EXATRON" (customer:exatron)
- ux-z05: "SHIPPING" (work_center:shipping)
- ux-aa05: "SHIPPING" (work_center:shipping)
- ux-af04: "EXATRON" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-al04: "51036" (sales_order:51036)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq07: "SAW-BLADE" (equipment:saw-blade)
- ux-aq10: "EXATRON" (customer:exatron)

The right node's rank in both orders, every search that gathered it (0):

- none

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (0):

- none

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (0):

- none

Notes where the worker made no call (2):

- ux-aa11
- ux-ai06

Nodes by class: agent 0, commitment 1, event 5, resource 2, decision 7, action 0, Organization 1, Customer 44, Vendor 45, Employee 59, Job 48, Job Operation 35, Sales Order 41, Purchase Order 32, Maintenance Issue 8, Time Punch 10, Equipment 33, Material 55, Work Center 22.

The class tree full-1 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - Organization: 1
        - Customer: 44
        - Vendor: 45
    - Employee: 59
- commitment: 1
    - Job: 48
        - Job Operation: 35
    - Sales Order: 41
    - Purchase Order: 32
- event: 5
    - decision: 7
    - action: 0
    - Maintenance Issue: 8
    - Time Punch: 10
- resource: 2
    - Equipment: 33
    - Material: 55
    - Work Center: 22

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (0):

- none

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (66):

- marker-4: "Grazzalt" [covers setups until trained] "Traernax Lindqvist"; "Grazzalt" depends on "Traernax Lindqvist" -> not judged
- marker-5: "SAW-BLADE" [is the blade on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-5: "SAW-BLADE" [goes back to for resharpening] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "EXATRON" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [makes] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2" (through Job_Operation 5) -> agrees
- ux-note 14: "EXATRON" [wants an earlier batch of] "EPP-D98-2-B"; "EXATRON" depends on "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "KARLM" [thinks the shop loses money on every bearing job for] "AETRIUM" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t03: "FRAJ" [is the one to ask about] "assembly fixtures" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-t07: "COH-SKT-220" [is a part made for] "COHU-CA" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "JOHNH" [quoted $1,840 a year for quarterly compressor service on] "ux-z03" -> not judged
- ux-w05: "LUCASP" [is on Saturday overtime to clear the backlog for] "EXATRON"; "EXATRON" depends on "LUCASP" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "51007" [is a customer PO from] "TORO" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "51007" [is to be rushed ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z04: "GAGE-PIN-OLD" [was the pin gage set on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "the new HILL set" [is the pin gage set in use on] "INSPECT-2" -> not judged
- ux-z04: "the new HILL set" [is supplied by] "HILL" -> not judged
- ux-z04: "the new HILL set" [replaces] "GAGE-PIN-OLD" -> not judged
- ux-z05: "thanksgiving closure" [is a plant closure at] "Vrothaerk Machining" -> not judged
- ux-z05: "thanksgiving closure" [moves shipping pickups at] "SHIPPING" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "FL-TOYOTA" -> not judged
- ux-aa05: "the beeper" [is the beeper on] "FL-TOYOTA" -> not judged
- ux-aa05: "the beeper" [is tagged out over] "forklift near miss" -> not judged
- ux-aa14: "LOWB" [covers shipping sign-off for] "VEGM" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "maintenance 1" [is a problem on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "NGUD" [heard the spindle grinding on] "CNC 2" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "Replacement bearing" [is a replacement spindle bearing for] "CNC 2"; "CNC 2" depends on "Replacement bearing" -> not judged
- ux-ab02: "maintenance 1" [is to be fixed with] "Replacement bearing"; "maintenance 1" depends on "Replacement bearing" -> not judged
- ux-ab05: "EXATRON" [placed the repeat order for] "3260357" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab06: "two second-shift CNC operator openings" [are openings to cover the gap that left idle] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings" -> not judged
- ux-ab06: "NGUD" [will train the first hire from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "C1" [was split from, forming] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ad03: "REYT" [finished his first week training on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "NGUD" [says is ready to run setups on his own from next Monday] "REYT" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-af04: "the Exatron burr problem" [is a burr problem in work for] "EXATRON" -> not judged
- ux-ag03: "3260410" [is an order from] "EXATRON" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is an order for] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "BRIGHTLINE" [holds the current unit price pending delivery of] "BL-BLANK-100"; "BRIGHTLINE" depends on "BL-BLANK-100" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-aj02: "floater due date moved" [moves the floater due date for] "EPP-D98-2-B" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "the forklift" -> not judged
- ux-ak03: "EPP-D98-2-B" [is a part shipped to] "EXATRON" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-al04: "51036" [is a customer PO from] "BRIGHTLINE" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "51036" [is an order for 2,000 of at the 41 price] "BL-BLANK-100" (through Job 3260455) -> agrees
- ux-al04: "51036" [is the PO behind] "3260455" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-am02: "BL-BLANK-100" [are the blanks for] "BRIGHTLINE" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp placed by] "STAFFMRK" -> not judged
- ux-am10: "MASTERFL" [quoted coolant cheaper than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "BLASER" [quoted coolant cheaper than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is an injury to] "REYT" -> not judged
- ux-am15: "REYT" [is on this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "DEBURR" [is this week's bench for Tomas instead of] "SAW" (no Equipment row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [is a price increase on] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [is a price increase for] "EXATRON" -> not judged
- ux-aq01: "NGUD" [runs] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "SAW-BLADE" [are ordered for] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-aq10: "layoff plan" [is a layoff plan triggered by a volume drop at] "EXATRON"; "layoff plan" depends on "EXATRON" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-at03: "the break room coffee maker" [is in the break room next to] "break room fridge" -> not judged
- ux-au13: "the new mats" [are mats on] "CNC 3" -> not judged
- ux-av06: "owner retiring" [is a retirement and sale planned at] "Vrothaerk Machining" -> not judged

Phrases used (59):

- waits on (4)
- is a job for (2)
- is a customer po from (2)
- is a problem on (2)
- quoted coolant cheaper than (2)
- covers setups until trained (1)
- is the blade on (1)
- goes back to for resharpening (1)
- makes (1)
- wants an earlier batch of (1)
- thinks the shop loses money on every bearing job for (1)
- is the one to ask about (1)
- is a part made for (1)
- quoted $1,840 a year for quarterly compressor service on (1)
- is on saturday overtime to clear the backlog for (1)
- is to be rushed ahead of (1)
- invoiced (1)
- was the pin gage set on (1)
- is the pin gage set in use on (1)
- is supplied by (1)
- replaces (1)
- is a plant closure at (1)
- moves shipping pickups at (1)
- is a near miss on (1)
- is the beeper on (1)
- is tagged out over (1)
- covers shipping sign-off for (1)
- heard the spindle grinding on (1)
- is a replacement spindle bearing for (1)
- is to be fixed with (1)
- placed the repeat order for (1)
- are openings to cover the gap that left idle (1)
- will train the first hire from (1)
- was split from, forming (1)
- is stored in (1)
- finished his first week training on (1)
- says is ready to run setups on his own from next monday (1)
- is a burr problem in work for (1)
- is an order from (1)
- is an order for (1)
- holds the current unit price pending delivery of (1)
- moves the floater due date for (1)
- is a part shipped to (1)
- is an order for 2,000 of at the 41 price (1)
- is the po behind (1)
- are the blanks for (1)
- is a temp placed by (1)
- is an injury to (1)
- is on this week (1)
- is this week's bench for tomas instead of (1)
- is a price increase on (1)
- is a price increase for (1)
- runs (1)
- are ordered for (1)
- is a layoff plan triggered by a volume drop at (1)
- is posted next to (1)
- is in the break room next to (1)
- are mats on (1)
- is a retirement and sale planned at (1)

Dependencies (12):

- marker-4: "Grazzalt" [covers setups until trained] "Traernax Lindqvist"; "Grazzalt" depends on "Traernax Lindqvist"
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-note 14: "EXATRON" [wants an earlier batch of] "EPP-D98-2-B"; "EXATRON" depends on "EPP-D98-2-B"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-w05: "LUCASP" [is on Saturday overtime to clear the backlog for] "EXATRON"; "EXATRON" depends on "LUCASP"
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab02: "Replacement bearing" [is a replacement spindle bearing for] "CNC 2"; "CNC 2" depends on "Replacement bearing"
- ux-ab02: "maintenance 1" [is to be fixed with] "Replacement bearing"; "maintenance 1" depends on "Replacement bearing"
- ux-ab06: "two second-shift CNC operator openings" [are openings to cover the gap that left idle] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings"
- ux-ai04: "BRIGHTLINE" [holds the current unit price pending delivery of] "BL-BLANK-100"; "BRIGHTLINE" depends on "BL-BLANK-100"
- ux-aq10: "layoff plan" [is a layoff plan triggered by a volume drop at] "EXATRON"; "layoff plan" depends on "EXATRON"

Relationships that contradict the source (1):

- ux-w11: "51007" [is to be rushed ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)

Relationships the source cannot hold (5):

- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "KARLM" [thinks the shop loses money on every bearing job for] "AETRIUM" (no column and no table joins employee and customer)
- ux-w05: "LUCASP" [is on Saturday overtime to clear the backlog for] "EXATRON"; "EXATRON" depends on "LUCASP" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (8):

- ux-aa14: "LOWB" [covers shipping sign-off for] "VEGM" (no Time_Punch row points at both)
- ux-ab02: "NGUD" [heard the spindle grinding on] "CNC 2" (no Time_Punch row points at both)
- ux-ad03: "REYT" [finished his first week training on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "NGUD" [says is ready to run setups on his own from next Monday] "REYT" (no Time_Punch row points at both)
- ux-am10: "MASTERFL" [quoted coolant cheaper than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am10: "BLASER" [quoted coolant cheaper than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am15: "REYT" [is on this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "DEBURR" [is this week's bench for Tomas instead of] "SAW" (no Equipment row points at both)

Relationships with an unwanted node at an end (12):

- ux-t03: "FRAJ" [is the one to ask about] "assembly fixtures"
- ux-v02: "JOHNH" [quoted $1,840 a year for quarterly compressor service on] "ux-z03"
- ux-z05: "thanksgiving closure" [is a plant closure at] "Vrothaerk Machining"
- ux-z05: "thanksgiving closure" [moves shipping pickups at] "SHIPPING"
- ux-ab02: "Replacement bearing" [is a replacement spindle bearing for] "CNC 2"; "CNC 2" depends on "Replacement bearing"
- ux-ab02: "maintenance 1" [is to be fixed with] "Replacement bearing"; "maintenance 1" depends on "Replacement bearing"
- ux-ac13: "C1" [was split from, forming] "C2"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-am12: "tomas injury" [is an injury to] "REYT"
- ux-as08: "holiday schedule" [is posted next to] "the time clock"
- ux-at03: "the break room coffee maker" [is in the break room next to] "break room fridge"
- ux-au13: "the new mats" [are mats on] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (12):

- marker-5: created dbo_Maintenance 3, filed on "SAW-BLADE" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Work Center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-z04: created dbo_Maintenance 4, filed on "GAGE-PIN-OLD" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 5, filed on "CNC 1" (Work Center): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "the beeper" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-ab02: updated dbo_Maintenance 1, filed on "maintenance 1" (Maintenance Issue): the node's own row
- ux-ab02: created dbo_Purchase_Order 3, filed on "Replacement bearing" (Material): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Maintenance Issue): the node's own row
- ux-at03: created dbo_Maintenance 8, filed on "the break room coffee maker" (Equipment): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (8):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:TI-BAR-1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (1):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro

Unwanted nodes (14):

- "Trirniox" (resource): Trirniox
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (Equipment): assembly fixtures
- "ux-z03" (Equipment): ux-z03 (a note's code)
- "thanksgiving closure" (event): the note's own event
- "Replacement bearing" (Material): the spindle bearing
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "tomas injury" (event): the note's own event
- "holiday schedule" (resource): holiday schedule
- "the time clock" (Equipment): time clock
- "the break room coffee maker" (Equipment): coffee maker
- "the new mats" (Equipment): the new mats

Unlabelled nodes (11):

- "forklift near miss" (event, from ux-aa05)
- "the beeper" (Equipment, from ux-aa05)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "coolant dosing" (decision, from ux-ae15)
- "the Exatron burr problem" (event, from ux-af04)
- "floater due date moved" (decision, from ux-aj02)
- "payroll biweekly" (decision, from ux-ak06)
- "exatron price increase" (decision, from ux-an02)
- "layoff plan" (decision, from ux-aq10)
- "accepted the permanent job" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "the new HILL set" (Equipment; likely production)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Customer; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (0):

- none

Key and name disagree (32):

- "operation 115": tied to job_operation:115 (by a seed), its name names job:3261417
- "operation 114": tied to job_operation:114 (by a seed), its name names job:3261396
- "operation 104": tied to job_operation:104 (by a seed), its name names job:3261105
- "operation 105": tied to job_operation:105 (by a seed), its name names job:3261132
- "operation 5": tied to job_operation:5 (by a seed), its name names job:3260356
- "operation 7": tied to job_operation:7 (by a seed), its name names job:3260357
- "operation 117": tied to job_operation:117 (by a seed), its name names job:3261453
- "operation 4": tied to job_operation:4 (by a seed), its name names job:3260356
- "operation 8": tied to job_operation:8 (by a seed), its name names job:3260357
- "operation 6": tied to job_operation:6 (by a seed), its name names job:3260356
- "operation 103": tied to job_operation:103 (by a seed), its name names job:3261095
- "operation 107": tied to job_operation:107 (by a seed), its name names job:3261217
- "operation 106": tied to job_operation:106 (by a seed), its name names job:3261168
- "operation 101": tied to job_operation:101 (by a seed), its name names job:3261021
- "operation 113": tied to job_operation:113 (by a seed), its name names job:3261378
- "operation 118": tied to job_operation:118 (by a seed), its name names job:3261476
- "operation 12": tied to job_operation:12 (by a seed), its name names job:3260410
- "operation 11": tied to job_operation:11 (by a seed), its name names job:3260372
- "operation 111": tied to job_operation:111 (by a seed), its name names job:3261356
- "operation 15": tied to job_operation:15 (by a seed), its name names job:3260455
- "operation 112": tied to job_operation:112 (by a seed), its name names job:3261364
- "operation 10": tied to job_operation:10 (by a seed), its name names job:3260372
- "operation 108": tied to job_operation:108 (by a seed), its name names job:3261232
- "operation 9": tied to job_operation:9 (by a seed), its name names job:3260357
- "operation 119": tied to job_operation:119 (by a seed), its name names job:3261495
- "operation 110": tied to job_operation:110 (by a seed), its name names job:3261292
- "operation 109": tied to job_operation:109 (by a seed), its name names job:3261267
- "operation 116": tied to job_operation:116 (by a seed), its name names job:3261434
- "operation 13": tied to job_operation:13 (by a seed), its name names job:3260410
- "operation 102": tied to job_operation:102 (by a seed), its name names job:3261045
- "operation 120": tied to job_operation:120 (by a seed), its name names job:3261502
- "operation 14": tied to job_operation:14 (by a seed), its name names job:3260455

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (0):

- none

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (19):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-4 "Grazzalt" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-5 "Breskund" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-t03 "assembly fixtures" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-v02 "ux-z03" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-z04 "the new HILL set" (Equipment): related production by class evidence (production 22, people 0, trade 0); valid without a row
- ux-ab02 "Replacement bearing" (Material): related production by class evidence (production 54, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-as08 "the time clock" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-at03 "the break room coffee maker" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-au13 "the new mats" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (9):

- Vendor: 4 views, 2 forms
- Material: 5 views, 3 forms
- Customer: 9 views, 2 forms
- Sales Order: 2 views, 2 forms
- Employee: 7 views, 4 forms
- Equipment: 3 views, 2 forms
- Work Center: 9 views, 4 forms
- Job: 3 views, 1 form
- Maintenance Issue: 2 views, 2 forms

Receipts, one by one (19):

- marker-5: created dbo_Maintenance 3, named i84: filed on i84 "SAW-BLADE" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i172: filed on i172 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i140: filed on i140 "3260372" (the row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i286: filed on i286 "3260356" (the row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i329: filed on i329 "GAGE-PIN-OLD" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i118: filed on i118 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i426: filed on i426 "the beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i351: filed on i351 "CNC 2" (the row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i362: filed on i362 "maintenance 1" (the row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 3, named i427: filed on i427 "Replacement bearing" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 52251, no node named: unattached
- ux-ab05: created dbo_Purchase_Order 4, no node named: unattached
- ux-ag03: created dbo_Sales_Order 52252, no node named: unattached
- ux-aj02: updated dbo_Job 3260357, no node named: filed by key on i337 "3260357"
- ux-aj02: updated dbo_Job 3260410, no node named: filed by key on i283 "3260410"
- ux-aj09: created dbo_Maintenance 7, named i434: filed on i434 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: filed by key on i337 "3260357"
- ux-aq07: created dbo_Purchase_Order 5, no node named: unattached
- ux-at03: created dbo_Maintenance 8, named i446: filed on i446 "the break room coffee maker" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (4):

- created trade dbo_Sales_Order 52251 {"Customer":"EXATRON","Customer_PO":"TBD","Order_Date":"2026-11-10","Sales_Order":52251,"Status":"Open"}
- created trade dbo_Purchase_Order 4 {"Description":"4140 bar 1.25 in for Exatron job 3260357","Order_Date":"2026-11-10","Status":"Open","Vendor":"METALSUP"}
- created trade dbo_Sales_Order 52252 {"Customer":"EXATRON","Customer_PO":"TBD","Order_Date":"2026-11-15","Sales_Order":52252,"Status":"Open"}
- created trade dbo_Purchase_Order 5 {"Description":"Three saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Vendor":"HYDMECH"

New nodes with a likely relationship the caller never came back for (371):

- "FOXLEY" (Vendor, from undefined; has a row)
- "PO 130" (Purchase Order, from undefined; has a row)
- "52047" (Sales Order, from undefined; has a row)
- "51031" (Sales Order, from undefined; has a row)
- "KELBOURN" (Customer, from undefined; has a row)
- "DELMORA" (Customer, from undefined; has a row)
- "PELLSTON" (Customer, from undefined; has a row)
- "PO 125" (Purchase Order, from undefined; has a row)
- "CU-110-PLT" (Material, from undefined; has a row)
- "PO 128" (Purchase Order, from undefined; has a row)
- "punch 3" (Time Punch, from undefined; has a row)
- "operation 115" (Job Operation, from undefined; has a row)
- "3261639" (Job, from undefined; has a row)
- "52234" (Sales Order, from undefined; has a row)
- "MARLOW" (Vendor, from undefined; has a row)
- "LUDGATE" (Vendor, from undefined; has a row)
- "PO 121" (Purchase Order, from undefined; has a row)
- "3261378" (Job, from undefined; has a row)
- "ULMARA" (Customer, from undefined; has a row)
- "52165" (Sales Order, from undefined; has a row)
- "TORO-SHAFT-7" (Material, from undefined; has a row)
- "SURF-PLATE" (Equipment, from undefined; has a row)
- "punch 103" (Time Punch, from undefined; has a row)
- "QUI-BRA-537" (Material, from undefined; has a row)
- "KEL-HAN-553" (Material, from undefined; has a row)
- "TANAQ" (Employee, from undefined; has a row)
- "3261592" (Job, from undefined; has a row)
- "KESTREL" (Customer, from undefined; has a row)
- "FAL-SEN-442" (Material, from undefined; has a row)
- "52098" (Sales Order, from undefined; has a row)
- "maintenance 105" (Maintenance Issue, from undefined; has a row)
- "51019" (Sales Order, from undefined; has a row)
- "PAL-JACK" (Equipment, from undefined; has a row)
- "AET-BRG-HSG" (Material, from undefined; has a row)
- "METALSUP" (Vendor, from undefined; has a row)
- "TOOL-O1-FLT" (Material, from undefined; has a row)
- "LINDU" (Employee, from undefined; has a row)
- "EPP-D98-1-A" (Material, from undefined; has a row)
- "operation 114" (Job Operation, from undefined; has a row)
- "EMBERLY" (Vendor, from undefined; has a row)
- "punch 4" (Time Punch, from undefined; has a row)
- "BRANDELL" (Customer, from undefined; has a row)
- "MORTW" (Employee, from undefined; has a row)
- "NOR-HAN-592" (Material, from undefined; has a row)
- "WELD-A" (Work Center, from undefined; has a row)
- "52175" (Sales Order, from undefined; has a row)
- "STANWICK" (Customer, from undefined; has a row)
- "VOSSW" (Employee, from undefined; has a row)
- "MARCD" (Employee, from undefined; has a row)
- "52062" (Sales Order, from undefined; has a row)
- "JARROW" (Customer, from undefined; has a row)
- "operation 104" (Job Operation, from undefined; has a row)
- "JAR-PRO-745" (Material, from undefined; has a row)
- "GOSFORD" (Vendor, from undefined; has a row)
- "ENGINE-HOIST" (Equipment, from undefined; has a row)
- "THORP" (Employee, from undefined; has a row)
- "LARKFIEL" (Customer, from undefined; has a row)
- "BERGT" (Employee, from undefined; has a row)
- "51012" (Sales Order, from undefined; has a row)
- "BRACKLEY" (Vendor, from undefined; has a row)
- "operation 1" (Job Operation, from undefined; has a row)
- "3261580" (Job, from undefined; has a row)
- "DEBURR" (Work Center, from undefined; has a row)
- "4471" (Job, from undefined; has a row)
- "SS-316-ROD" (Material, from undefined; has a row)
- "GUNDF" (Employee, from undefined; has a row)
- "3261453" (Job, from undefined; has a row)
- "ZIELM" (Employee, from undefined; has a row)
- "maintenance 103" (Maintenance Issue, from undefined; has a row)
- "WASH" (Work Center, from undefined; has a row)
- "52039" (Sales Order, from undefined; has a row)
- "operation 105" (Job Operation, from undefined; has a row)
- "3261132" (Job, from undefined; has a row)
- "RADLEY" (Vendor, from undefined; has a row)
- "PO 116" (Purchase Order, from undefined; has a row)
- "COYLL" (Employee, from undefined; has a row)
- "PO 107" (Purchase Order, from undefined; has a row)
- "QUARRING" (Vendor, from undefined; has a row)
- "EVR-IMP-504" (Material, from undefined; has a row)
- "punch 102" (Time Punch, from undefined; has a row)
- "PEL-GEA-594" (Material, from undefined; has a row)
- "3261045" (Job, from undefined; has a row)
- "CARROW" (Vendor, from undefined; has a row)
- "operation 5" (Job Operation, from undefined; has a row)
- "BR-360-HEX" (Material, from undefined; has a row)
- "ALTAVEX" (Customer, from undefined; has a row)
- "VICKERY" (Vendor, from undefined; has a row)
- "3261154" (Job, from undefined; has a row)
- "PO 118" (Purchase Order, from undefined; has a row)
- "maintenance 101" (Maintenance Issue, from undefined; has a row)
- "PLAT-SCALE" (Equipment, from undefined; has a row)
- "maintenance 102" (Maintenance Issue, from undefined; has a row)
- "operation 7" (Job Operation, from undefined; has a row)
- "AL-6061-BAR-2" (Material, from undefined; has a row)
- "JESSOP" (Vendor, from undefined; has a row)
- "YELLAND" (Vendor, from undefined; has a row)
- "DENHOLM" (Vendor, from undefined; has a row)
- "3260455" (Job, from undefined; has a row)
- "3261071" (Job, from undefined; has a row)
- "CNC 26" (Work Center, from undefined; has a row)
- "operation 117" (Job Operation, from undefined; has a row)
- "ZEN-GEA-491" (Material, from undefined; has a row)
- "3261292" (Job, from undefined; has a row)
- "VALEN" (Employee, from undefined; has a row)
- "YAMAA" (Employee, from undefined; has a row)
- "SEFTON" (Vendor, from undefined; has a row)
- "GAR-HAN-491" (Material, from undefined; has a row)
- "PO 127" (Purchase Order, from undefined; has a row)
- "ASHBD" (Employee, from undefined; has a row)
- "UNDEX" (Employee, from undefined; has a row)
- "3261232" (Job, from undefined; has a row)
- "52220" (Sales Order, from undefined; has a row)
- "HOLVANE" (Customer, from undefined; has a row)
- "ULM-PRO-460" (Material, from undefined; has a row)
- "3261502" (Job, from undefined; has a row)
- "PO 106" (Purchase Order, from undefined; has a row)
- "3261539" (Job, from undefined; has a row)
- "51040" (Sales Order, from undefined; has a row)
- "IDDESLEY" (Vendor, from undefined; has a row)
- "NORVELL" (Customer, from undefined; has a row)
- "OAK-MOT-775" (Material, from undefined; has a row)
- "STAFFMRK" (Vendor, from undefined; has a row)
- "3261322" (Job, from undefined; has a row)
- "ISTRATA" (Customer, from undefined; has a row)
- "DRILL-A" (Work Center, from undefined; has a row)
- "LAR-VAL-791" (Material, from undefined; has a row)
- "3261510" (Job, from undefined; has a row)
- "52119" (Sales Order, from undefined; has a row)
- "BRAMC" (Employee, from undefined; has a row)
- "VAR-LEN-649" (Material, from undefined; has a row)
- "NETHERBY" (Vendor, from undefined; has a row)
- "LASER" (Work Center, from undefined; has a row)
- "ASH-CLA-844" (Material, from undefined; has a row)
- "YAR-SEN-658" (Material, from undefined; has a row)
- "52017" (Sales Order, from undefined; has a row)
- "3261249" (Job, from undefined; has a row)
- "punch 105" (Time Punch, from undefined; has a row)
- "operation 4" (Job Operation, from undefined; has a row)
- "52123" (Sales Order, from undefined; has a row)
- "ELKHORN" (Customer, from undefined; has a row)
- "3261659" (Job, from undefined; has a row)
- "FUENP" (Employee, from undefined; has a row)
- "ARDENT" (Vendor, from undefined; has a row)
- "IST-NOZ-790" (Material, from undefined; has a row)
- "operation 8" (Job Operation, from undefined; has a row)
- "3261168" (Job, from undefined; has a row)
- "CNC 27" (Work Center, from undefined; has a row)
- "operation 6" (Job Operation, from undefined; has a row)
- "IVESDALE" (Customer, from undefined; has a row)
- "3261417" (Job, from undefined; has a row)
- "OSTRY" (Employee, from undefined; has a row)
- "HADLEY" (Vendor, from undefined; has a row)
- "operation 103" (Job Operation, from undefined; has a row)
- "ALT-COU-382" (Material, from undefined; has a row)
- "FAIRY" (Employee, from undefined; has a row)
- "CASTC" (Employee, from undefined; has a row)
- "52126" (Sales Order, from undefined; has a row)
- "3260401" (Job, from undefined; has a row)
- "STA-BRA-845" (Material, from undefined; has a row)
- "ESPOK" (Employee, from undefined; has a row)
- "7075-PLT" (Material, from undefined; has a row)
- "LABEL-PRN" (Equipment, from undefined; has a row)
- "operation 107" (Job Operation, from undefined; has a row)
- "WHITLOW" (Vendor, from undefined; has a row)
- "TORQUE-WR" (Equipment, from undefined; has a row)
- "IVE-PRO-736" (Material, from undefined; has a row)
- "HALVA" (Employee, from undefined; has a row)
- "operation 106" (Job Operation, from undefined; has a row)
- "SCISSOR-LIFT" (Equipment, from undefined; has a row)
- "HOL-CLA-567" (Material, from undefined; has a row)
- "52077" (Sales Order, from undefined; has a row)
- "COMPARATOR" (Equipment, from undefined; has a row)
- "52202" (Sales Order, from undefined; has a row)
- "PO 109" (Purchase Order, from undefined; has a row)
- "3261105" (Job, from undefined; has a row)
- "3261356" (Job, from undefined; has a row)
- "punch 2" (Time Punch, from undefined; has a row)
- "PED-GRIND" (Equipment, from undefined; has a row)
- "ARBOR-PRESS" (Equipment, from undefined; has a row)
- "PO 110" (Purchase Order, from undefined; has a row)
- "punch 104" (Time Punch, from undefined; has a row)
- "PEEK-ROD" (Material, from undefined; has a row)
- "BORE-MIC" (Equipment, from undefined; has a row)
- "PRESETTER" (Equipment, from undefined; has a row)
- "52224" (Sales Order, from undefined; has a row)
- "CAL-SPA-414" (Material, from undefined; has a row)
- "GLE-HAN-830" (Material, from undefined; has a row)
- "PO 112" (Purchase Order, from undefined; has a row)
- "WEXLO" (Employee, from undefined; has a row)
- "DEL-LEN-597" (Material, from undefined; has a row)
- "PO 108" (Purchase Order, from undefined; has a row)
- "BRA-PRO-406" (Material, from undefined; has a row)
- "3261396" (Job, from undefined; has a row)
- "52240" (Sales Order, from undefined; has a row)
- "HONE" (Work Center, from undefined; has a row)
- "NGDT" (Employee, from undefined; has a row)
- "THORLEY" (Vendor, from undefined; has a row)
- "operation 101" (Job Operation, from undefined; has a row)
- "SALIV" (Employee, from undefined; has a row)
- "DELRIN-ROD" (Material, from undefined; has a row)
- "PO 104" (Purchase Order, from undefined; has a row)
- "operation 113" (Job Operation, from undefined; has a row)
- "CNC 28" (Work Center, from undefined; has a row)
- "EDM-A" (Work Center, from undefined; has a row)
- "GARNELL" (Customer, from undefined; has a row)
- "WES-CLA-430" (Material, from undefined; has a row)
- "US-CLEANER" (Equipment, from undefined; has a row)
- "3261618" (Job, from undefined; has a row)
- "BIR-VAL-676" (Material, from undefined; has a row)
- "3261315" (Job, from undefined; has a row)
- "KOWAL" (Employee, from undefined; has a row)
- "VARDEN" (Customer, from undefined; has a row)
- "52007" (Sales Order, from undefined; has a row)
- "ABERE" (Employee, from undefined; has a row)
- "PENROSE" (Vendor, from undefined; has a row)
- "PO 123" (Purchase Order, from undefined; has a row)
- "MORETON" (Vendor, from undefined; has a row)
- "52154" (Sales Order, from undefined; has a row)
- "operation 118" (Job Operation, from undefined; has a row)
- "3261021" (Job, from undefined; has a row)
- "RASME" (Employee, from undefined; has a row)
- "VISE-SET" (Equipment, from undefined; has a row)
- "3261558" (Job, from undefined; has a row)
- "CNC 24" (Work Center, from undefined; has a row)
- "punch 101" (Time Punch, from undefined; has a row)
- "52250" (Sales Order, from undefined; has a row)
- "operation 12" (Job Operation, from undefined; has a row)
- "HYDMECH" (Vendor, from undefined; has a row)
- "CNC 29" (Work Center, from undefined; has a row)
- "EASTCOTE" (Vendor, from undefined; has a row)
- "3261193" (Job, from undefined; has a row)
- "maintenance 2" (Maintenance Issue, from undefined; has a row)
- "3261267" (Job, from undefined; has a row)
- "52031" (Sales Order, from undefined; has a row)
- "TEL-HAN-723" (Material, from undefined; has a row)
- "PO 114" (Purchase Order, from undefined; has a row)
- "DRAYCOTT" (Vendor, from undefined; has a row)
- "KENYON" (Vendor, from undefined; has a row)
- "52148" (Sales Order, from undefined; has a row)
- "JOHNH" (Vendor, from undefined; has a row)
- "PO 1" (Purchase Order, from undefined; has a row)
- "CARDJ" (Employee, from undefined; has a row)
- "DAHLC" (Employee, from undefined; has a row)
- "operation 11" (Job Operation, from undefined; has a row)
- "operation 111" (Job Operation, from undefined; has a row)
- "PO 122" (Purchase Order, from undefined; has a row)
- "PO 111" (Purchase Order, from undefined; has a row)
- "HARTWELL" (Vendor, from undefined; has a row)
- "3261476" (Job, from undefined; has a row)
- "3261495" (Job, from undefined; has a row)
- "PETRX" (Employee, from undefined; has a row)
- "PO 101" (Purchase Order, from undefined; has a row)
- "SANDF" (Employee, from undefined; has a row)
- "WHITC" (Employee, from undefined; has a row)
- "52129" (Sales Order, from undefined; has a row)
- "52181" (Sales Order, from undefined; has a row)
- "GRIND-A" (Work Center, from undefined; has a row)
- "ASHGROVE" (Customer, from undefined; has a row)
- "MEROVIA" (Customer, from undefined; has a row)
- "HAR-IMP-742" (Material, from undefined; has a row)
- "operation 15" (Job Operation, from undefined; has a row)
- "3261095" (Job, from undefined; has a row)
- "ROSMERE" (Customer, from undefined; has a row)
- "52024" (Sales Order, from undefined; has a row)
- "PO 120" (Purchase Order, from undefined; has a row)
- "OAKHURST" (Customer, from undefined; has a row)
- "FALCREST" (Customer, from undefined; has a row)
- "3261217" (Job, from undefined; has a row)
- "PO 129" (Purchase Order, from undefined; has a row)
- "3260390" (Job, from undefined; has a row)
- "PACHB" (Employee, from undefined; has a row)
- "BRANE" (Employee, from undefined; has a row)
- "3261519" (Job, from undefined; has a row)
- "QUILG" (Employee, from undefined; has a row)
- "IVERT" (Employee, from undefined; has a row)
- "LOWTHER" (Vendor, from undefined; has a row)
- "IBARE" (Employee, from undefined; has a row)
- "PO 103" (Purchase Order, from undefined; has a row)
- "operation 112" (Job Operation, from undefined; has a row)
- "NYLON-ROD" (Material, from undefined; has a row)
- "ROS-LEN-348" (Material, from undefined; has a row)
- "ZENTRIX" (Customer, from undefined; has a row)
- "GRANTON" (Vendor, from undefined; has a row)
- "GLENFORD" (Customer, from undefined; has a row)
- "ELK-CLA-763" (Material, from undefined; has a row)
- "THREAD-RINGS" (Equipment, from undefined; has a row)
- "FL-HYSTER" (Equipment, from undefined; has a row)
- "UPWOOD" (Vendor, from undefined; has a row)
- "INVERLY" (Vendor, from undefined; has a row)
- "OKAFO" (Employee, from undefined; has a row)
- "operation 10" (Job Operation, from undefined; has a row)
- "operation 108" (Job Operation, from undefined; has a row)
- "CRESSWEL" (Vendor, from undefined; has a row)
- "BIRCHMON" (Customer, from undefined; has a row)
- "TI-BAR-1" (Material, from undefined; has a row)
- "EVRANT" (Customer, from undefined; has a row)
- "3261666" (Job, from undefined; has a row)
- "PO 124" (Purchase Order, from undefined; has a row)
- "FENWICK" (Customer, from undefined; has a row)
- "ROURM" (Employee, from undefined; has a row)
- "MER-NOZ-442" (Material, from undefined; has a row)
- "AINSDALE" (Vendor, from undefined; has a row)
- "HARGG" (Employee, from undefined; has a row)
- "TELLURAN" (Customer, from undefined; has a row)
- "HT-STAND" (Equipment, from undefined; has a row)
- "ENGSJ" (Employee, from undefined; has a row)
- "WESTBROO" (Customer, from undefined; has a row)
- "OTTOWAY" (Vendor, from undefined; has a row)
- "ALEXR" (Employee, from undefined; has a row)
- "PO 2" (Purchase Order, from undefined; has a row)
- "operation 9" (Job Operation, from undefined; has a row)
- "BELLCOUR" (Vendor, from undefined; has a row)
- "52227" (Sales Order, from undefined; has a row)
- "DORSD" (Employee, from undefined; has a row)
- "operation 119" (Job Operation, from undefined; has a row)
- "52068" (Sales Order, from undefined; has a row)
- "DUNMORE" (Customer, from undefined; has a row)
- "LOMARCK" (Customer, from undefined; has a row)
- "operation 110" (Job Operation, from undefined; has a row)
- "operation 109" (Job Operation, from undefined; has a row)
- "operation 116" (Job Operation, from undefined; has a row)
- "YARDLEY" (Customer, from undefined; has a row)
- "operation 13" (Job Operation, from undefined; has a row)
- "FARLEIGH" (Vendor, from undefined; has a row)
- "3261626" (Job, from undefined; has a row)
- "PO 119" (Purchase Order, from undefined; has a row)
- "punch 5" (Time Punch, from undefined; has a row)
- "52138" (Sales Order, from undefined; has a row)
- "PO 113" (Purchase Order, from undefined; has a row)
- "PO 126" (Purchase Order, from undefined; has a row)
- "CS-1018-PLT" (Material, from undefined; has a row)
- "52108" (Sales Order, from undefined; has a row)
- "HARLOW" (Customer, from undefined; has a row)
- "52212" (Sales Order, from undefined; has a row)
- "DUN-SEN-543" (Material, from undefined; has a row)
- "CNC 4" (Work Center, from undefined; has a row)
- "CALDERON" (Customer, from undefined; has a row)
- "NILSN" (Employee, from undefined; has a row)
- "52087" (Sales Order, from undefined; has a row)
- "52056" (Sales Order, from undefined; has a row)
- "operation 102" (Job Operation, from undefined; has a row)
- "KINCH" (Employee, from undefined; has a row)
- "CHIP-VAC" (Equipment, from undefined; has a row)
- "operation 120" (Job Operation, from undefined; has a row)
- "SS-303-ROD" (Material, from undefined; has a row)
- "operation 2" (Job Operation, from undefined; has a row)
- "52199" (Sales Order, from undefined; has a row)
- "3261124" (Job, from undefined; has a row)
- "JABLD" (Employee, from undefined; has a row)
- "52141" (Sales Order, from undefined; has a row)
- "FEN-MAN-728" (Material, from undefined; has a row)
- "3261434" (Job, from undefined; has a row)
- "PO 117" (Purchase Order, from undefined; has a row)
- "PO 102" (Purchase Order, from undefined; has a row)
- "operation 14" (Job Operation, from undefined; has a row)
- "LOM-COU-587" (Material, from undefined; has a row)
- "HARDNESS" (Equipment, from undefined; has a row)
- "PO 105" (Purchase Order, from undefined; has a row)
- "52158" (Sales Order, from undefined; has a row)
- "punch 1" (Time Punch, from undefined; has a row)
- "QUINTARA" (Customer, from undefined; has a row)
- "maintenance 104" (Maintenance Issue, from undefined; has a row)
- "NAKAB" (Employee, from undefined; has a row)
- "3261364" (Job, from undefined; has a row)
- "KES-IMP-762" (Material, from undefined; has a row)
- "52190" (Sales Order, from undefined; has a row)
- "3261692" (Job, from undefined; has a row)
- "3261347" (Job, from undefined; has a row)
- "PO 115" (Purchase Order, from undefined; has a row)
- "operation 3" (Job Operation, from undefined; has a row)
- "the new HILL set" (Equipment, from ux-z04; valid without a row)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target; topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at the dock 2026-11-09: forklift backed up without the backup-alarm beeper working. Nobody hurt. Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; operator reports slow spindle warm-up. 2026-11-10: diagnosed as worn spindle bearing, not the warm-up routine; Diep Nguyen heard grinding at low RPM. Replacement bearing ordered from machine builder, due ~2026-11-20; run CNC 2 at reduced speed until then." [the label: filed, change]
- ux-aq07: created Purchase_Order 5: {"Purchase_Order":5,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until the gauge is recalibrated." [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (10):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Blade swapped; old blade sent to Breskund for resharpening","Status":"Open"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Pin gage set retired from INSPECT-2; replaced by new HILL pin gage set in use from 2026-11-08.","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed: worn spindle bearing; replacement due from machine builder ~2026-11-20"
- ux-ab02: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"MACHINEBUILDER","Description":"Spindle bearing for CNC 2 (vertical machining center), replacement part","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ab05: created Sales_Order 52251: {"Sales_Order":52251,"Customer":"EXATRON","Customer_PO":"TBD","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for Exatron job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ag03: created Sales_Order 52252: {"Sales_Order":52252,"Customer":"EXATRON","Customer_PO":"TBD","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-17","Description":"Forklift has a slow leak in the front left tire.","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (0):

- none

Caller calls refused (22):

- production_read_records {"entity":"dbo_Material","filter":"contains(name, 'Trirniox')"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Material.dbo.Material\u0027.
- trade_read_records {"entity":"dbo_Customer","filter":"contains(Customer, 'Trirniox')"} -> $filter query parameter is not well formed.
- trade_read_records {"entity":"dbo_Vendor","filter":"contains(Vendor, 'Trirniox')"} -> $filter query parameter is not well formed.
- production_read_records {"entity":"dbo_Material","filter":"contains(Material, 'Trirniox')"} -> $filter query parameter is not well formed.
- trade_create_record {"data":{"Name":"Kvouskirk Metals","Status":"Active","Supplies":"bar stock","Vendor":"KVOUSKIR"},"entity":"dbo_Vendor","node":"i413"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- production_read_records {"entity":"dbo_Work_Center","filter":"Work_Center eq 'SAW'","first":1,"after":"next"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- production_create_record {"data":{"Description":"Pin gage set retired from INSPECT-2; replaced by new HILL pin gage set in use from 2026-11-08.","Equipment":"GAGE-PIN-OLD","Status":"Closed","Work -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Work_Center","first":1,"select":"*"} -> Invalid field to be returned requested: *
- people_read_records {"entity":"dbo_Employee","first":1,"select":"*"} -> Invalid field to be returned requested: *
- production_create_record {"data":{"Description":"Near miss at the dock 2026-11-09: forklift backed up without the backup-alarm beeper working. Nobody hurt. Beeper tagged out until maintenance rep -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i338"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Vendor","data":{"Vendor":"MACHINEBUILDER","Name":"Machine builder","Status":"Active","Supplies":"CNC machine parts"}} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Sales_Order":52251,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Description":"4140 bar 1.25 in for Exatron job 3260357","Status":"Open","Vendor":"METALSUP"},"entity":"dbo_Purchase_Order"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- people_read_records {"entity":"dbo_Employee","filter":"Employee eq 'NGUD'","select":"Employee,First_Name,Last_Name,Status,Department,Job_Title,Notes"} -> Invalid field to be returned requested: Job_Title
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"AL-6061-BAR-2"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C2"},"keys":{"Material":"TI-BAR-1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Sales_Order":52252,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i283"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"TBD","Sales_Order":52252,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i283"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_read_records {"entity":"dbo_Job","filter":"Customer eq 'BRIGHTLINE'","first":10,"after":"W3siRW50aXR5TmFtZSI6ImRib19TYWxlc19PcmRlciIsIkZpZWxkTmFtZSI6IlNhbGVzX09yZGVyIiwiRmllbGRWYWx1ZS -> Pagination token is not well formed because it is missing an expected field: Job
- trade_create_record {"data":{"Description":"Three saw blades for the Hyd-Mech band saw (SAW-BLADE)","Order_Date":"2026-11-23","Status":"Open"},"entity":"dbo_Purchase_Order","node":"i84"} -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- graph_read_worked {"key":"SAW-BLADE","node":"i84","read":"{\"entity\": \"dbo_Equipment\", \"filter\": \"Equipment eq 'SAW-BLADE'\", \"first\": 1}"} -> no read has the reference \

Graph rules broken (0):

- none

## full-2

Expected links to an existing node, (a), not linked (13):

- ux-w11: mssql:dbo_Job:4471 (existing i72 "job 4471 for TORO, part TORO-SHAFT-7"): not linked
- ux-y02: mssql:dbo_Purchase_Order:1 (existing i267 "Pin gage set, replacement for INSPECT-2"): not linked
- ux-aa07: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked
- ux-ab02: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked
- ux-ab06: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked
- ux-ad03: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (existing i327 "Brightline titanium bar"): not linked
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked
- ux-am02: mssql:dbo_Job:3260455 (existing i108 "job 3260455"): not linked
- ux-aq01: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i253 "Hyd-Mech"): not linked
- ux-aw10: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked

Expected links to an existing node, (b), not linked (0):

- none

Expected links to an existing node, (c), not linked (0):

- none

Duplicates (1):

- "Brightline's PO" i434 (sales_order:51036) after i27 (seeded), merged into it by a key

Links to a seeded node the key does not expect (29):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- marker-5: "SAW" (work_center:saw)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m03: "AET-BRG-HSG" (material:aet-brg-hsg)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "EXATRON" (customer:exatron)
- ux-aa03: "CNC 1" (time_punch:3)
- ux-aa05: "SHIPPING" (work_center:shipping)
- ux-aa07: "NGDT" (employee:ngdt)
- ux-ab02: "NGDT" (employee:ngdt)
- ux-ab06: "NGDT" (employee:ngdt)
- ux-ad03: "NGDT" (employee:ngdt)
- ux-af04: "EXATRON" (customer:exatron)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-al04: "51036" (sales_order:51036)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq01: "NGDT" (employee:ngdt)
- ux-aq10: "EXATRON" (customer:exatron)
- ux-aw10: "NGDT" (employee:ngdt)

The right node's rank in both orders, every search that gathered it (0):

- none

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 4

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (0):

- none

Notes where the worker made no call (2):

- ux-aa11
- ux-ab11

Nodes by class: agent 0, commitment 6, event 6, resource 0, decision 6, action 0, Organization 2, Customer 43, Vendor 45, Employee 59, Job 48, Job Operation 35, Sales Order 41, Purchase Order 33, Maintenance Issue 10, Time Punch 9, Equipment 30, Material 54, Work Center 22.

The class tree full-2 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - Organization: 2
        - Customer: 43
        - Vendor: 45
    - Employee: 59
- commitment: 6
    - Job: 48
        - Job Operation: 35
    - Sales Order: 41
    - Purchase Order: 33
- event: 6
    - decision: 6
    - action: 0
    - Maintenance Issue: 10
    - Time Punch: 9
- resource: 0
    - Equipment: 30
    - Material: 54
    - Work Center: 22

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (0):

- none

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (63):

- marker-3: "Kvouskirk Metals" [is supplied by] "Vrothaerk Machining"; "Vrothaerk Machining" depends on "Kvouskirk Metals" -> not judged
- marker-4: "Grazzalt" [covers setups until the new hire is trained (before)] "Traernax Lindqvist" -> not judged
- marker-5: "SAW-BLADE" [is the blade on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-5: "SAW-BLADE" [goes back to for resharpening] "Breskund"; "SAW-BLADE" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "EXATRON" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is for part] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "3260356" [is delayed by] "INSPECT-2"; "3260356" depends on "INSPECT-2" (through Job_Operation 5) -> agrees
- ux-note 14: "EXATRON" [wants an earlier batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "AETRIUM" [is quoted below cost on jobs for] "AET-BRG-HSG" (Material.Customer of AET-BRG-HSG is AETRIUM) -> agrees
- ux-t06: "3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-t07: "COH-SKT-220" [is a socket supplied to] "COHU-CA" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "ux-z03" [is a quote from] "JOHNH" -> not judged
- ux-w05: "LUCASP" [is on overtime Saturday to clear the backlog for] "EXATRON"; "EXATRON" depends on "LUCASP" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "51007" [is a customer PO from] "TORO" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "51007" [is rushed ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-y02: "HILL" [invoiced the gage pins at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is still waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z04: "GAGE-PIN-OLD" [is the pin gauge set on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "new HILL set" [replaces the retired] "GAGE-PIN-OLD" -> not judged
- ux-z04: "new HILL set" [is the new gage set from] "HILL" -> not judged
- ux-aa05: "Beeper tagged out" [is a fault on] "FL-TOYOTA" -> not judged
- ux-aa14: "LOWB" [covers shipping sign-off for] "VEGM" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "maintenance 1" [is a problem on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "NGDT" [heard the low-RPM grinding on] "CNC 2" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab05: "EXATRON" [placed the repeat order for] "3260357" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab06: "two second-shift CNC operator openings" [are openings to cover the idle gap on] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings" -> not judged
- ux-ab06: "NGDT" [will train the first hire from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "C1" [is part of] "Rack C" -> not judged
- ux-ac13: "C2" [is part of] "Rack C" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ad03: "REYT" [finished first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "NGDT" [cleared to run setups on his own] "REYT" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-af04: "the Exatron burr problem" [is a burr problem on work for] "EXATRON" -> not judged
- ux-ag03: "3260410" [is a job for] "EXATRON" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is an order for 500 of] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "BRIGHTLINE" [agreed to hold the current unit price on] "BL-BLANK-100"; "BRIGHTLINE" depends on "BL-BLANK-100" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-aj02: "EXATRON" [moved the due date of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-aj09: "forklift tire leak" [is a fault on] "FL-TOYOTA"; "FL-TOYOTA" depends on "forklift tire leak" -> not judged
- ux-aj10: "REYT" [passed] "his 90-day review" -> not judged
- ux-ak03: "EPP-D98-2-B" [are shipped to] "EXATRON" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-al04: "51036" [is a customer PO from] "BRIGHTLINE" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "51036" [is an order for 2,000 of] "BL-BLANK-100" (through Job 3260455) -> agrees
- ux-al04: "51036" [is the PO behind] "3260455"; "51036" depends on "3260455" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-am02: "BL-BLANK-100" [runs at about a 22 percent margin at 41 a piece for] "BRIGHTLINE" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp placed by] "STAFFMRK"; "Andre" depends on "STAFFMRK" -> not judged
- ux-am10: "MASTERFL" [is quoted cheaper than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "BLASER" [is quoted cheaper than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is an injury to] "REYT" -> not judged
- ux-am15: "REYT" [is on this week at] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "REYT" [is on this week instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "EPP-D98-2-B" [is the floater whose price is being raised for] "EXATRON" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-an15: "forklift certification" [is a need for] "Kayla" -> not judged
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla" -> not judged
- ux-aq01: "NGDT" [is running] "CNC 5" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-aq07: "three saw blades" [is an order of saw blades for] "SAW" (no column and no table joins purchase_order and work_center) -> the source cannot hold it
- ux-aq10: "layoff plan" [is contingent on the volume of work from] "EXATRON"; "layoff plan" depends on "EXATRON" -> not judged
- ux-aq12: "new customer meeting" [is a meeting with] "Corvane Medical" -> not judged
- ux-at03: "coffee maker broken" [is a fault on] "break room coffee maker"; "break room coffee maker" depends on "coffee maker broken" -> not judged
- ux-au04: "Kayla" [accepted] "the permanent job" -> not judged
- ux-au13: "the new mats" [are mats at] "CNC 3" -> not judged
- ux-aw10: "no lifting over 20 pounds for two weeks" [applies to] "NGDT" -> not judged

Phrases used (55):

- is a job for (3)
- is a fault on (3)
- waits on (2)
- is a customer po from (2)
- is part of (2)
- is quoted cheaper than (2)
- is supplied by (1)
- covers setups until the new hire is trained (before) (1)
- is the blade on (1)
- goes back to for resharpening (1)
- is for part (1)
- is delayed by (1)
- wants an earlier batch of (1)
- is quoted below cost on jobs for (1)
- is a socket supplied to (1)
- is a quote from (1)
- is on overtime saturday to clear the backlog for (1)
- is rushed ahead of (1)
- invoiced the gage pins at the old price (1)
- is still waiting on (1)
- is the pin gauge set on (1)
- replaces the retired (1)
- is the new gage set from (1)
- covers shipping sign-off for (1)
- is a problem on (1)
- heard the low-rpm grinding on (1)
- placed the repeat order for (1)
- are openings to cover the idle gap on (1)
- will train the first hire from (1)
- is stored in (1)
- finished first week on (1)
- cleared to run setups on his own (1)
- is a burr problem on work for (1)
- is an order for 500 of (1)
- agreed to hold the current unit price on (1)
- moved the due date of (1)
- passed (1)
- are shipped to (1)
- is an order for 2,000 of (1)
- is the po behind (1)
- runs at about a 22 percent margin at 41 a piece for (1)
- is a temp placed by (1)
- is an injury to (1)
- is on this week at (1)
- is on this week instead of (1)
- is the floater whose price is being raised for (1)
- is a need for (1)
- is the temp assignment of (1)
- is running (1)
- is an order of saw blades for (1)
- is contingent on the volume of work from (1)
- is a meeting with (1)
- accepted (1)
- are mats at (1)
- applies to (1)

Dependencies (14):

- marker-3: "Kvouskirk Metals" [is supplied by] "Vrothaerk Machining"; "Vrothaerk Machining" depends on "Kvouskirk Metals"
- marker-5: "SAW-BLADE" [goes back to for resharpening] "Breskund"; "SAW-BLADE" depends on "Breskund"
- ux-note 13: "3260356" [is delayed by] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-w05: "LUCASP" [is on overtime Saturday to clear the backlog for] "EXATRON"; "EXATRON" depends on "LUCASP"
- ux-z01: "3260357" [is still waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab06: "two second-shift CNC operator openings" [are openings to cover the idle gap on] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings"
- ux-ai04: "BRIGHTLINE" [agreed to hold the current unit price on] "BL-BLANK-100"; "BRIGHTLINE" depends on "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a fault on] "FL-TOYOTA"; "FL-TOYOTA" depends on "forklift tire leak"
- ux-al04: "51036" [is the PO behind] "3260455"; "51036" depends on "3260455"
- ux-am06: "Andre" [is a temp placed by] "STAFFMRK"; "Andre" depends on "STAFFMRK"
- ux-aq10: "layoff plan" [is contingent on the volume of work from] "EXATRON"; "layoff plan" depends on "EXATRON"
- ux-at03: "coffee maker broken" [is a fault on] "break room coffee maker"; "break room coffee maker" depends on "coffee maker broken"

Relationships that contradict the source (1):

- ux-w11: "51007" [is rushed ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)

Relationships the source cannot hold (5):

- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-w05: "LUCASP" [is on overtime Saturday to clear the backlog for] "EXATRON"; "EXATRON" depends on "LUCASP" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the gage pins at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)
- ux-aq07: "three saw blades" [is an order of saw blades for] "SAW" (no column and no table joins purchase_order and work_center)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (9):

- ux-aa14: "LOWB" [covers shipping sign-off for] "VEGM" (no Time_Punch row points at both)
- ux-ab02: "NGDT" [heard the low-RPM grinding on] "CNC 2" (no Time_Punch row points at both)
- ux-ad03: "REYT" [finished first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "NGDT" [cleared to run setups on his own] "REYT" (no Time_Punch row points at both)
- ux-am10: "MASTERFL" [is quoted cheaper than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am10: "BLASER" [is quoted cheaper than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am15: "REYT" [is on this week at] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "REYT" [is on this week instead of] "SAW" (no Time_Punch row points at both)
- ux-aq01: "NGDT" [is running] "CNC 5" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (8):

- ux-v02: "ux-z03" [is a quote from] "JOHNH"
- ux-ac13: "C1" [is part of] "Rack C"
- ux-ac13: "C2" [is part of] "Rack C"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-aj09: "forklift tire leak" [is a fault on] "FL-TOYOTA"; "FL-TOYOTA" depends on "forklift tire leak"
- ux-am12: "tomas injury" [is an injury to] "REYT"
- ux-at03: "coffee maker broken" [is a fault on] "break room coffee maker"; "break room coffee maker" depends on "coffee maker broken"
- ux-au13: "the new mats" [are mats at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (16):

- marker-5: created dbo_Maintenance 3, filed on "SAW-BLADE" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Work Center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-z04: created dbo_Maintenance 4, filed on "GAGE-PIN-OLD" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 5, filed on "CNC 1" (Work Center): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "Beeper tagged out" (Maintenance Issue): no node stands for that row
- ux-ab02: updated dbo_Maintenance 1, filed on "maintenance 1" (Maintenance Issue): the node's own row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-aj02: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (Material): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "EPP-D98-2-B" (Material): the row's node is "3260410", related to it [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Maintenance Issue): no node stands for that row
- ux-ak03: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (Material): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-ak03: updated dbo_Sales_Order 51012, filed on "EXATRON" (Customer): the row's node is "51012", not related to it [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (Purchase Order): the node's own row
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (Maintenance Issue): no node stands for that row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (13):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-aa07: mssql:dbo_Employee:NGUD
- ux-ab02: mssql:dbo_Employee:NGUD
- ux-ab06: mssql:dbo_Employee:NGUD
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad03: mssql:dbo_Employee:NGUD
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-aq01: mssql:dbo_Employee:NGUD
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aw10: mssql:dbo_Employee:NGUD

Links to a wrong row (8):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-aa07: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-ab02: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-ab06: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-ad03: "NGDT" is tied to employee:ngdt, not one of employee:reyt, employee:ngud
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr
- ux-aq01: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-aw10: "NGDT" is tied to employee:ngdt, not one of employee:ngud

Unwanted nodes (13):

- "Trirniox" (decision): Trirniox
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "ux-z03" (commitment): ux-z03 (a note's code)
- "thanksgiving closure" (event): the note's own event
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "forklift tire leak" (Maintenance Issue): the note's own event
- "tomas injury" (event): the note's own event
- "the time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker
- "the new mats" (Equipment): the new mats

Unlabelled nodes (15):

- "Beeper tagged out" (Maintenance Issue, from ux-aa05)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "the Exatron burr problem" (event, from ux-af04)
- "Saturday overtime" (commitment, from ux-ai06)
- "his 90-day review" (event, from ux-aj10)
- "payroll biweekly" (decision, from ux-ak06)
- "exatron price increase" (decision, from ux-an02)
- "forklift certification" (commitment, from ux-an15)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "layoff plan" (decision, from ux-aq10)
- "new customer meeting" (event, from ux-aq12)
- "coffee maker broken" (Maintenance Issue, from ux-at03)
- "the permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "no lifting over 20 pounds for two weeks" (decision, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "new HILL set" (Equipment; likely production; not-found note)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Organization; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (0):

- none

Key and name disagree (32):

- "operation 115": tied to job_operation:115 (by a seed), its name names job:3261417
- "operation 114": tied to job_operation:114 (by a seed), its name names job:3261396
- "operation 104": tied to job_operation:104 (by a seed), its name names job:3261105
- "operation 105": tied to job_operation:105 (by a seed), its name names job:3261132
- "operation 5": tied to job_operation:5 (by a seed), its name names job:3260356
- "operation 7": tied to job_operation:7 (by a seed), its name names job:3260357
- "operation 117": tied to job_operation:117 (by a seed), its name names job:3261453
- "operation 4": tied to job_operation:4 (by a seed), its name names job:3260356
- "operation 8": tied to job_operation:8 (by a seed), its name names job:3260357
- "operation 6": tied to job_operation:6 (by a seed), its name names job:3260356
- "operation 103": tied to job_operation:103 (by a seed), its name names job:3261095
- "operation 107": tied to job_operation:107 (by a seed), its name names job:3261217
- "operation 106": tied to job_operation:106 (by a seed), its name names job:3261168
- "operation 101": tied to job_operation:101 (by a seed), its name names job:3261021
- "operation 113": tied to job_operation:113 (by a seed), its name names job:3261378
- "operation 118": tied to job_operation:118 (by a seed), its name names job:3261476
- "operation 12": tied to job_operation:12 (by a seed), its name names job:3260410
- "operation 11": tied to job_operation:11 (by a seed), its name names job:3260372
- "operation 111": tied to job_operation:111 (by a seed), its name names job:3261356
- "operation 15": tied to job_operation:15 (by a seed), its name names job:3260455
- "operation 112": tied to job_operation:112 (by a seed), its name names job:3261364
- "operation 10": tied to job_operation:10 (by a seed), its name names job:3260372
- "operation 108": tied to job_operation:108 (by a seed), its name names job:3261232
- "operation 9": tied to job_operation:9 (by a seed), its name names job:3260357
- "operation 119": tied to job_operation:119 (by a seed), its name names job:3261495
- "operation 110": tied to job_operation:110 (by a seed), its name names job:3261292
- "operation 109": tied to job_operation:109 (by a seed), its name names job:3261267
- "operation 116": tied to job_operation:116 (by a seed), its name names job:3261434
- "operation 13": tied to job_operation:13 (by a seed), its name names job:3260410
- "operation 102": tied to job_operation:102 (by a seed), its name names job:3261045
- "operation 120": tied to job_operation:120 (by a seed), its name names job:3261502
- "operation 14": tied to job_operation:14 (by a seed), its name names job:3260455

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (0):

- none

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (18):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-4 "Grazzalt" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-5 "Breskund" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-z04 "new HILL set" (Equipment): related production by class evidence (production 22, people 0, trade 0); valid without a row
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-aj09 "forklift tire leak" (Maintenance Issue): related production by class evidence (production 7, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Organization): related trade by score (production 0.24, people 0.04, trade 0.77); valid without a row
- ux-as08 "the time clock" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-au13 "the new mats" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted

Stored views that do not return exactly their row (1):

- "EPP-D98-2-B" production dbo_Material EPP-D98-2-B: returns 54 rows, the keyed row among them; production_read_records {"entity": "dbo_Material", "select": "Material,Description,Customer"}

Stored views by class (8):

- Vendor: 6 views, 3 forms
- Material: 6 views, 4 forms
- Customer: 4 views, 3 forms
- Sales Order: 2 views, 2 forms
- Work Center: 10 views, 4 forms
- Equipment: 4 views, 2 forms
- Job: 5 views, 2 forms
- Employee: 9 views, 5 forms

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i84: filed on i84 "SAW-BLADE" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i172: filed on i172 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i140: filed on i140 "3260372" (the row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i286: filed on i286 "3260356" (the row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i329: filed on i329 "GAGE-PIN-OLD" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i118: filed on i118 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i424: filed on i424 "Beeper tagged out" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i362: filed on i362 "maintenance 1" (the row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i351: filed on i351 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, no node named: unattached
- ux-ab05: created dbo_Sales_Order 52251, no node named: unattached
- ux-aj02: updated dbo_Job 3260357, named i239: filed on i239 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i239: filed on i239 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i431: filed on i431 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i239: filed on i239 "EPP-D98-2-B" (not a row the node is tied to)
- ux-ak03: updated dbo_Sales_Order 51012, named i110: filed on i110 "EXATRON" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i441: filed on i441 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i447: filed on i447 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (1):

- ux-al04: "BL-BLANK-100" (Material) had production:dbo_Material:BL-BLANK-100; the read offered production:dbo_Job:BL-BLANK-100

Receipts unattached at the end (2):

- created trade dbo_Purchase_Order 3 {"Description":"4140 bar 1.25 in for Exatron repeat order","Order_Date":"2026-11-10","Status":"Open","Vendor":"METALSUP"
- created trade dbo_Sales_Order 52251 {"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Sales_Order":52251,"Status":"Open"}

New nodes with a likely relationship the caller never came back for (367):

- "FOXLEY" (Vendor, from undefined; has a row)
- "PO 130" (Purchase Order, from undefined; has a row)
- "52047" (Sales Order, from undefined; has a row)
- "51031" (Sales Order, from undefined; has a row)
- "KELBOURN" (Customer, from undefined; has a row)
- "DELMORA" (Customer, from undefined; has a row)
- "PELLSTON" (Customer, from undefined; has a row)
- "PO 125" (Purchase Order, from undefined; has a row)
- "CU-110-PLT" (Material, from undefined; has a row)
- "PO 128" (Purchase Order, from undefined; has a row)
- "operation 115" (Job Operation, from undefined; has a row)
- "3261639" (Job, from undefined; has a row)
- "52234" (Sales Order, from undefined; has a row)
- "MARLOW" (Vendor, from undefined; has a row)
- "LUDGATE" (Vendor, from undefined; has a row)
- "PO 121" (Purchase Order, from undefined; has a row)
- "3261378" (Job, from undefined; has a row)
- "ULMARA" (Customer, from undefined; has a row)
- "52165" (Sales Order, from undefined; has a row)
- "TORO-SHAFT-7" (Material, from undefined; has a row)
- "SURF-PLATE" (Equipment, from undefined; has a row)
- "punch 103" (Time Punch, from undefined; has a row)
- "QUI-BRA-537" (Material, from undefined; has a row)
- "AETRIUM" (Customer, from undefined; has a row)
- "KEL-HAN-553" (Material, from undefined; has a row)
- "TANAQ" (Employee, from undefined; has a row)
- "3261592" (Job, from undefined; has a row)
- "KESTREL" (Customer, from undefined; has a row)
- "FAL-SEN-442" (Material, from undefined; has a row)
- "52098" (Sales Order, from undefined; has a row)
- "maintenance 105" (Maintenance Issue, from undefined; has a row)
- "51019" (Sales Order, from undefined; has a row)
- "PAL-JACK" (Equipment, from undefined; has a row)
- "AET-BRG-HSG" (Material, from undefined; has a row)
- "METALSUP" (Vendor, from undefined; has a row)
- "TOOL-O1-FLT" (Material, from undefined; has a row)
- "LINDU" (Employee, from undefined; has a row)
- "operation 114" (Job Operation, from undefined; has a row)
- "EMBERLY" (Vendor, from undefined; has a row)
- "punch 4" (Time Punch, from undefined; has a row)
- "BRANDELL" (Customer, from undefined; has a row)
- "MORTW" (Employee, from undefined; has a row)
- "NOR-HAN-592" (Material, from undefined; has a row)
- "WELD-A" (Work Center, from undefined; has a row)
- "52175" (Sales Order, from undefined; has a row)
- "STANWICK" (Customer, from undefined; has a row)
- "VOSSW" (Employee, from undefined; has a row)
- "MARCD" (Employee, from undefined; has a row)
- "52062" (Sales Order, from undefined; has a row)
- "JARROW" (Customer, from undefined; has a row)
- "operation 104" (Job Operation, from undefined; has a row)
- "JAR-PRO-745" (Material, from undefined; has a row)
- "GOSFORD" (Vendor, from undefined; has a row)
- "ENGINE-HOIST" (Equipment, from undefined; has a row)
- "THORP" (Employee, from undefined; has a row)
- "LARKFIEL" (Customer, from undefined; has a row)
- "BERGT" (Employee, from undefined; has a row)
- "51012" (Sales Order, from undefined; has a row)
- "BRACKLEY" (Vendor, from undefined; has a row)
- "operation 1" (Job Operation, from undefined; has a row)
- "3261580" (Job, from undefined; has a row)
- "4471" (Job, from undefined; has a row)
- "SS-316-ROD" (Material, from undefined; has a row)
- "GUNDF" (Employee, from undefined; has a row)
- "3261453" (Job, from undefined; has a row)
- "ZIELM" (Employee, from undefined; has a row)
- "maintenance 103" (Maintenance Issue, from undefined; has a row)
- "KARLM" (Employee, from undefined; has a row)
- "WASH" (Work Center, from undefined; has a row)
- "52039" (Sales Order, from undefined; has a row)
- "operation 105" (Job Operation, from undefined; has a row)
- "3261132" (Job, from undefined; has a row)
- "RADLEY" (Vendor, from undefined; has a row)
- "PO 116" (Purchase Order, from undefined; has a row)
- "COYLL" (Employee, from undefined; has a row)
- "PO 107" (Purchase Order, from undefined; has a row)
- "QUARRING" (Vendor, from undefined; has a row)
- "EVR-IMP-504" (Material, from undefined; has a row)
- "punch 102" (Time Punch, from undefined; has a row)
- "PEL-GEA-594" (Material, from undefined; has a row)
- "3261045" (Job, from undefined; has a row)
- "CARROW" (Vendor, from undefined; has a row)
- "operation 5" (Job Operation, from undefined; has a row)
- "BR-360-HEX" (Material, from undefined; has a row)
- "ALTAVEX" (Customer, from undefined; has a row)
- "VICKERY" (Vendor, from undefined; has a row)
- "3261154" (Job, from undefined; has a row)
- "PO 118" (Purchase Order, from undefined; has a row)
- "maintenance 101" (Maintenance Issue, from undefined; has a row)
- "PLAT-SCALE" (Equipment, from undefined; has a row)
- "maintenance 102" (Maintenance Issue, from undefined; has a row)
- "operation 7" (Job Operation, from undefined; has a row)
- "AL-6061-BAR-2" (Material, from undefined; has a row)
- "JESSOP" (Vendor, from undefined; has a row)
- "YELLAND" (Vendor, from undefined; has a row)
- "DENHOLM" (Vendor, from undefined; has a row)
- "3261071" (Job, from undefined; has a row)
- "CNC 26" (Work Center, from undefined; has a row)
- "operation 117" (Job Operation, from undefined; has a row)
- "ZEN-GEA-491" (Material, from undefined; has a row)
- "BSE" (Customer, from undefined; has a row)
- "3261292" (Job, from undefined; has a row)
- "VALEN" (Employee, from undefined; has a row)
- "YAMAA" (Employee, from undefined; has a row)
- "SEFTON" (Vendor, from undefined; has a row)
- "GAR-HAN-491" (Material, from undefined; has a row)
- "PO 127" (Purchase Order, from undefined; has a row)
- "ASHBD" (Employee, from undefined; has a row)
- "UNDEX" (Employee, from undefined; has a row)
- "3261232" (Job, from undefined; has a row)
- "52220" (Sales Order, from undefined; has a row)
- "HOLVANE" (Customer, from undefined; has a row)
- "ULM-PRO-460" (Material, from undefined; has a row)
- "3261502" (Job, from undefined; has a row)
- "PO 106" (Purchase Order, from undefined; has a row)
- "3261539" (Job, from undefined; has a row)
- "51040" (Sales Order, from undefined; has a row)
- "IDDESLEY" (Vendor, from undefined; has a row)
- "NORVELL" (Customer, from undefined; has a row)
- "OAK-MOT-775" (Material, from undefined; has a row)
- "3261322" (Job, from undefined; has a row)
- "ISTRATA" (Customer, from undefined; has a row)
- "DRILL-A" (Work Center, from undefined; has a row)
- "LAR-VAL-791" (Material, from undefined; has a row)
- "3261510" (Job, from undefined; has a row)
- "52119" (Sales Order, from undefined; has a row)
- "BRAMC" (Employee, from undefined; has a row)
- "VAR-LEN-649" (Material, from undefined; has a row)
- "NETHERBY" (Vendor, from undefined; has a row)
- "LASER" (Work Center, from undefined; has a row)
- "ASH-CLA-844" (Material, from undefined; has a row)
- "YAR-SEN-658" (Material, from undefined; has a row)
- "52017" (Sales Order, from undefined; has a row)
- "3261249" (Job, from undefined; has a row)
- "punch 105" (Time Punch, from undefined; has a row)
- "operation 4" (Job Operation, from undefined; has a row)
- "52123" (Sales Order, from undefined; has a row)
- "ELKHORN" (Customer, from undefined; has a row)
- "3261659" (Job, from undefined; has a row)
- "FUENP" (Employee, from undefined; has a row)
- "ARDENT" (Vendor, from undefined; has a row)
- "IST-NOZ-790" (Material, from undefined; has a row)
- "operation 8" (Job Operation, from undefined; has a row)
- "3261168" (Job, from undefined; has a row)
- "CNC 27" (Work Center, from undefined; has a row)
- "operation 6" (Job Operation, from undefined; has a row)
- "IVESDALE" (Customer, from undefined; has a row)
- "3261417" (Job, from undefined; has a row)
- "OSTRY" (Employee, from undefined; has a row)
- "HADLEY" (Vendor, from undefined; has a row)
- "operation 103" (Job Operation, from undefined; has a row)
- "ALT-COU-382" (Material, from undefined; has a row)
- "FAIRY" (Employee, from undefined; has a row)
- "CASTC" (Employee, from undefined; has a row)
- "52126" (Sales Order, from undefined; has a row)
- "3260401" (Job, from undefined; has a row)
- "STA-BRA-845" (Material, from undefined; has a row)
- "ESPOK" (Employee, from undefined; has a row)
- "7075-PLT" (Material, from undefined; has a row)
- "LABEL-PRN" (Equipment, from undefined; has a row)
- "operation 107" (Job Operation, from undefined; has a row)
- "WHITLOW" (Vendor, from undefined; has a row)
- "TORQUE-WR" (Equipment, from undefined; has a row)
- "IVE-PRO-736" (Material, from undefined; has a row)
- "HALVA" (Employee, from undefined; has a row)
- "operation 106" (Job Operation, from undefined; has a row)
- "SCISSOR-LIFT" (Equipment, from undefined; has a row)
- "HOL-CLA-567" (Material, from undefined; has a row)
- "52077" (Sales Order, from undefined; has a row)
- "COMPARATOR" (Equipment, from undefined; has a row)
- "52202" (Sales Order, from undefined; has a row)
- "PO 109" (Purchase Order, from undefined; has a row)
- "3261105" (Job, from undefined; has a row)
- "3261356" (Job, from undefined; has a row)
- "punch 2" (Time Punch, from undefined; has a row)
- "PED-GRIND" (Equipment, from undefined; has a row)
- "ARBOR-PRESS" (Equipment, from undefined; has a row)
- "PO 110" (Purchase Order, from undefined; has a row)
- "punch 104" (Time Punch, from undefined; has a row)
- "PEEK-ROD" (Material, from undefined; has a row)
- "BORE-MIC" (Equipment, from undefined; has a row)
- "PRESETTER" (Equipment, from undefined; has a row)
- "52224" (Sales Order, from undefined; has a row)
- "CAL-SPA-414" (Material, from undefined; has a row)
- "GLE-HAN-830" (Material, from undefined; has a row)
- "PO 112" (Purchase Order, from undefined; has a row)
- "WEXLO" (Employee, from undefined; has a row)
- "DEL-LEN-597" (Material, from undefined; has a row)
- "PO 108" (Purchase Order, from undefined; has a row)
- "BRA-PRO-406" (Material, from undefined; has a row)
- "3261396" (Job, from undefined; has a row)
- "52240" (Sales Order, from undefined; has a row)
- "HONE" (Work Center, from undefined; has a row)
- "THORLEY" (Vendor, from undefined; has a row)
- "operation 101" (Job Operation, from undefined; has a row)
- "SALIV" (Employee, from undefined; has a row)
- "DELRIN-ROD" (Material, from undefined; has a row)
- "PO 104" (Purchase Order, from undefined; has a row)
- "operation 113" (Job Operation, from undefined; has a row)
- "CNC 28" (Work Center, from undefined; has a row)
- "EDM-A" (Work Center, from undefined; has a row)
- "GARNELL" (Customer, from undefined; has a row)
- "WES-CLA-430" (Material, from undefined; has a row)
- "US-CLEANER" (Equipment, from undefined; has a row)
- "3261618" (Job, from undefined; has a row)
- "BIR-VAL-676" (Material, from undefined; has a row)
- "3261315" (Job, from undefined; has a row)
- "KOWAL" (Employee, from undefined; has a row)
- "VARDEN" (Customer, from undefined; has a row)
- "52007" (Sales Order, from undefined; has a row)
- "ABERE" (Employee, from undefined; has a row)
- "PENROSE" (Vendor, from undefined; has a row)
- "PO 123" (Purchase Order, from undefined; has a row)
- "MORETON" (Vendor, from undefined; has a row)
- "52154" (Sales Order, from undefined; has a row)
- "operation 118" (Job Operation, from undefined; has a row)
- "3261021" (Job, from undefined; has a row)
- "RASME" (Employee, from undefined; has a row)
- "VISE-SET" (Equipment, from undefined; has a row)
- "3261558" (Job, from undefined; has a row)
- "CNC 24" (Work Center, from undefined; has a row)
- "punch 101" (Time Punch, from undefined; has a row)
- "52250" (Sales Order, from undefined; has a row)
- "operation 12" (Job Operation, from undefined; has a row)
- "HYDMECH" (Vendor, from undefined; has a row)
- "CNC 29" (Work Center, from undefined; has a row)
- "EASTCOTE" (Vendor, from undefined; has a row)
- "3261193" (Job, from undefined; has a row)
- "maintenance 2" (Maintenance Issue, from undefined; has a row)
- "3261267" (Job, from undefined; has a row)
- "52031" (Sales Order, from undefined; has a row)
- "TEL-HAN-723" (Material, from undefined; has a row)
- "PO 114" (Purchase Order, from undefined; has a row)
- "DRAYCOTT" (Vendor, from undefined; has a row)
- "KENYON" (Vendor, from undefined; has a row)
- "52148" (Sales Order, from undefined; has a row)
- "PO 1" (Purchase Order, from undefined; has a row)
- "CARDJ" (Employee, from undefined; has a row)
- "DAHLC" (Employee, from undefined; has a row)
- "operation 11" (Job Operation, from undefined; has a row)
- "operation 111" (Job Operation, from undefined; has a row)
- "PO 122" (Purchase Order, from undefined; has a row)
- "PO 111" (Purchase Order, from undefined; has a row)
- "HARTWELL" (Vendor, from undefined; has a row)
- "3261476" (Job, from undefined; has a row)
- "3261495" (Job, from undefined; has a row)
- "PETRX" (Employee, from undefined; has a row)
- "PO 101" (Purchase Order, from undefined; has a row)
- "SANDF" (Employee, from undefined; has a row)
- "WHITC" (Employee, from undefined; has a row)
- "52129" (Sales Order, from undefined; has a row)
- "52181" (Sales Order, from undefined; has a row)
- "GRIND-A" (Work Center, from undefined; has a row)
- "ASHGROVE" (Customer, from undefined; has a row)
- "MEROVIA" (Customer, from undefined; has a row)
- "HAR-IMP-742" (Material, from undefined; has a row)
- "operation 15" (Job Operation, from undefined; has a row)
- "SHIPPING" (Work Center, from undefined; has a row)
- "3261095" (Job, from undefined; has a row)
- "ROSMERE" (Customer, from undefined; has a row)
- "52024" (Sales Order, from undefined; has a row)
- "PO 120" (Purchase Order, from undefined; has a row)
- "OAKHURST" (Customer, from undefined; has a row)
- "FALCREST" (Customer, from undefined; has a row)
- "3261217" (Job, from undefined; has a row)
- "PO 129" (Purchase Order, from undefined; has a row)
- "3260390" (Job, from undefined; has a row)
- "PACHB" (Employee, from undefined; has a row)
- "TORO" (Customer, from undefined; has a row)
- "BRANE" (Employee, from undefined; has a row)
- "3261519" (Job, from undefined; has a row)
- "QUILG" (Employee, from undefined; has a row)
- "IVERT" (Employee, from undefined; has a row)
- "LOWTHER" (Vendor, from undefined; has a row)
- "IBARE" (Employee, from undefined; has a row)
- "PO 103" (Purchase Order, from undefined; has a row)
- "operation 112" (Job Operation, from undefined; has a row)
- "NYLON-ROD" (Material, from undefined; has a row)
- "ROS-LEN-348" (Material, from undefined; has a row)
- "ZENTRIX" (Customer, from undefined; has a row)
- "GRANTON" (Vendor, from undefined; has a row)
- "GLENFORD" (Customer, from undefined; has a row)
- "ELK-CLA-763" (Material, from undefined; has a row)
- "THREAD-RINGS" (Equipment, from undefined; has a row)
- "FL-HYSTER" (Equipment, from undefined; has a row)
- "UPWOOD" (Vendor, from undefined; has a row)
- "INVERLY" (Vendor, from undefined; has a row)
- "OKAFO" (Employee, from undefined; has a row)
- "operation 10" (Job Operation, from undefined; has a row)
- "operation 108" (Job Operation, from undefined; has a row)
- "CRESSWEL" (Vendor, from undefined; has a row)
- "BIRCHMON" (Customer, from undefined; has a row)
- "EVRANT" (Customer, from undefined; has a row)
- "3261666" (Job, from undefined; has a row)
- "PO 124" (Purchase Order, from undefined; has a row)
- "FENWICK" (Customer, from undefined; has a row)
- "ROURM" (Employee, from undefined; has a row)
- "MER-NOZ-442" (Material, from undefined; has a row)
- "AINSDALE" (Vendor, from undefined; has a row)
- "HARGG" (Employee, from undefined; has a row)
- "NGUD" (Employee, from undefined; has a row)
- "TELLURAN" (Customer, from undefined; has a row)
- "HT-STAND" (Equipment, from undefined; has a row)
- "ENGSJ" (Employee, from undefined; has a row)
- "WESTBROO" (Customer, from undefined; has a row)
- "OTTOWAY" (Vendor, from undefined; has a row)
- "PO 2" (Purchase Order, from undefined; has a row)
- "operation 9" (Job Operation, from undefined; has a row)
- "BELLCOUR" (Vendor, from undefined; has a row)
- "52227" (Sales Order, from undefined; has a row)
- "DORSD" (Employee, from undefined; has a row)
- "operation 119" (Job Operation, from undefined; has a row)
- "52068" (Sales Order, from undefined; has a row)
- "DUNMORE" (Customer, from undefined; has a row)
- "LOMARCK" (Customer, from undefined; has a row)
- "operation 110" (Job Operation, from undefined; has a row)
- "operation 109" (Job Operation, from undefined; has a row)
- "operation 116" (Job Operation, from undefined; has a row)
- "YARDLEY" (Customer, from undefined; has a row)
- "operation 13" (Job Operation, from undefined; has a row)
- "FARLEIGH" (Vendor, from undefined; has a row)
- "3261626" (Job, from undefined; has a row)
- "PO 119" (Purchase Order, from undefined; has a row)
- "punch 5" (Time Punch, from undefined; has a row)
- "52138" (Sales Order, from undefined; has a row)
- "PO 113" (Purchase Order, from undefined; has a row)
- "PO 126" (Purchase Order, from undefined; has a row)
- "CS-1018-PLT" (Material, from undefined; has a row)
- "52108" (Sales Order, from undefined; has a row)
- "HARLOW" (Customer, from undefined; has a row)
- "52212" (Sales Order, from undefined; has a row)
- "DUN-SEN-543" (Material, from undefined; has a row)
- "CNC 4" (Work Center, from undefined; has a row)
- "CALDERON" (Customer, from undefined; has a row)
- "NILSN" (Employee, from undefined; has a row)
- "52087" (Sales Order, from undefined; has a row)
- "52056" (Sales Order, from undefined; has a row)
- "operation 102" (Job Operation, from undefined; has a row)
- "KINCH" (Employee, from undefined; has a row)
- "CHIP-VAC" (Equipment, from undefined; has a row)
- "operation 120" (Job Operation, from undefined; has a row)
- "SS-303-ROD" (Material, from undefined; has a row)
- "operation 2" (Job Operation, from undefined; has a row)
- "52199" (Sales Order, from undefined; has a row)
- "3261124" (Job, from undefined; has a row)
- "JABLD" (Employee, from undefined; has a row)
- "52141" (Sales Order, from undefined; has a row)
- "FEN-MAN-728" (Material, from undefined; has a row)
- "3261434" (Job, from undefined; has a row)
- "PO 117" (Purchase Order, from undefined; has a row)
- "PO 102" (Purchase Order, from undefined; has a row)
- "operation 14" (Job Operation, from undefined; has a row)
- "LOM-COU-587" (Material, from undefined; has a row)
- "HARDNESS" (Equipment, from undefined; has a row)
- "PO 105" (Purchase Order, from undefined; has a row)
- "52158" (Sales Order, from undefined; has a row)
- "punch 1" (Time Punch, from undefined; has a row)
- "QUINTARA" (Customer, from undefined; has a row)
- "maintenance 104" (Maintenance Issue, from undefined; has a row)
- "NAKAB" (Employee, from undefined; has a row)
- "3261364" (Job, from undefined; has a row)
- "KES-IMP-762" (Material, from undefined; has a row)
- "52190" (Sales Order, from undefined; has a row)
- "3261692" (Job, from undefined; has a row)
- "3261347" (Job, from undefined; has a row)
- "PO 115" (Purchase Order, from undefined; has a row)
- "operation 3" (Job Operation, from undefined; has a row)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":"SHIPPING","Opened":"2026-11-09","Description":"Near miss at the dock: forklift backed up without the beeper working. Nobody hurt. Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed: worn spindle bearing, not the warm-up routine. Grinding heard at low RPM by Diep Nguyen. Replacement bearing ordered from the machine builder, about 10 days out (~2026-11-20). Run CNC 2 at reduced speed until the bearing is replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Status "Active" -> "Complete"

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped Hyd-Mech saw blade; old blade returned to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gauge set (GAGE-PIN-OLD) retired; new HILL pin gage set in use at INSPECT-2 as of 2026-11-08.","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing — run at reduced speed until replacement bearing installed (ETA ~2026-11-20)"
- ux-ab05: created Sales_Order 52251: {"Sales_Order":52251,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for Exatron repeat order","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-17","Description":"The forklift has a slow leak in the front left tire.","Status":"Open"}
- ux-ak03: updated Sales_Order 51012: Status "Open" -> "Shipped"
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (4):

- graph_relate {"a":"Kvouskirk Metals","b":"Vrothaerk Machining","how":"is supplied by","dependency":"b depends on a"} -> both ends must be nodes: no instance \
- graph_relate {"a":"the Exatron burr problem","b":"EXATRON","how":"is a quality problem at","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"dependency":"none","how":"will take partial shipments of","a":"i110","b":"i239"} -> i110 and i239 are already related in this note
- graph_relate {"a":"i434","b":"i108","dependency":"i108 depends on i434","how":"is the PO behind"} -> \

Caller calls refused (9):

- production_create_record {"data":{"Description":"Old pin gauge set (GAGE-PIN-OLD) retired; new HILL pin gage set in use at INSPECT-2 as of 2026-11-08.","Equipment":"GAGE-PIN-OLD","Status":"Closed -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"entity":"dbo_Maintenance","node":"i118","data":{"Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked a -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Near miss at the dock: forklift backed up without the beeper working. Nobody hurt. Beeper tagged out until maintenance replaces it.","Equipment":" -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Description":"Replacement spindle bearing for CNC 2 (vertical machining center), ordered from the machine builder; about 10 days o -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":52251,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":null,"Order_Date":"2026-11-10","Sales_Order":52251,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid value for field Customer_PO in request body.
- production_read_records {"entity":"dbo_Material","filter":"startswith(Material,'Tri')"} -> $filter query parameter is not well formed.
- production_create_record {"data":{"Description":"The forklift has a slow leak in the front left tire.","Status":"Open"},"entity":"dbo_Maintenance","node":"i431"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_read_worked {"key":"BL-BLANK-100","node":"i216","read":"r96"} -> i216 is already tied to production:dbo_Material:BL-BLANK-100; a node stands for one row of an oracle

Graph rules broken (0):

- none

## guard-off-1 (round five, unseeded)

New nodes made with no search for that name before it (4):

- ux-m01: "INSPECT-2 down" (searched for "Lucas")
- ux-ac13: "C2" (searched for "rack", "titanium", "Brightline", "C1")
- ux-aq10: "layoff plan" (no search in the note)
- ux-aq12: "new customer meeting" (searched for "Corvane Medical", "Corvane")

Expected links to an existing node, (a), not linked (2):

- ux-ad03: mssql:dbo_Employee:NGUD (existing i44 "Diep"): not linked
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (existing i55 "Brightline titanium bar"): not linked

Expected links to an existing node, (b), not linked (3):

- ux-ab06: mssql:dbo_Work_Center:CNC 3 (existing i7 "CNC 3"): not linked; searches: "CNC 3", "second-shift CNC operator openings"
- ux-ad03: mssql:dbo_Work_Center:CNC 3 (existing i7 "CNC 3"): not linked; searches: "Tomas Reyes", "CNC 3"
- ux-aq07: mssql:dbo_Work_Center:SAW (existing i75 "saw"): not linked; searches: "Hyd-Mech", "saw blades"

Expected links to an existing node, (c), not linked (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (0):

- none

The right node's rank in both orders, every search that gathered it (0):

- none

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 3

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (1):

- ux-ab02 "Replacement bearing" (Material): flagged production by class evidence; true trade; no call; evidence production 2, people 0, trade 0

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (2):

- "Replacement bearing" is under Material; its row purchase_order:4 wants Purchase Order
- "Brightline" is under Vendor; its row customer:brightline wants Customer

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 7, event 8, resource 2, decision 6, action 1, Organization 1, Customer 7, Vendor 9, Employee 13, Job 5, Job Operation 0, Sales Order 1, Purchase Order 1, Maintenance Issue 6, Time Punch 0, Equipment 13, Material 5, Work Center 7.

The class tree guard-off-1 (round five, unseeded) ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - Organization: 1
        - Customer: 7
        - Vendor: 9
    - Employee: 13
- commitment: 7
    - Job: 5
        - Job Operation: 0
    - Sales Order: 1
    - Purchase Order: 1
- event: 8
    - decision: 6
    - action: 1
    - Maintenance Issue: 6
    - Time Punch: 0
- resource: 2
    - Equipment: 13
    - Material: 5
    - Work Center: 7

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (0):

- none

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (76):

- marker-2: "year-end bonus pool" [is set up under] "Trirniox"; "year-end bonus pool" depends on "Trirniox" -> not judged
- marker-4: "Grazzalt" [covers setups until is trained] "Traernax Lindqvist"; "Grazzalt" depends on "Traernax Lindqvist" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is for part] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "3260356" [waits at] "inspect"; "3260356" depends on "inspect" (through Job_Operation 5) -> agrees
- ux-note 14: "Exatron" [wants the next batch of earlier] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2 down" [is a problem on] "inspect" -> not judged
- ux-m01: "EPP-D98-2-B" [is held up by] "INSPECT-2 down"; "EPP-D98-2-B" depends on "INSPECT-2 down" -> not judged
- ux-m01: "EPP-D98-2-B" [is a part for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m01: "INSPECT-2 down" [is reported by] "Lucas" -> not judged
- ux-m03: "Karl" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t03: "John F." [is the one to ask about] "assembly fixtures" -> not judged
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-v02: "John Henry Foster" [quoted service on] "compressor" -> not judged
- ux-w05: "Exatron backlog" [is a backlog for] "Exatron"; "Exatron backlog" depends on "Exatron" -> not judged
- ux-w05: "Lucas" [is on overtime to clear] "Exatron backlog"; "Exatron backlog" depends on "Lucas" -> not judged
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "PO 4471" [is being rushed ahead of] "3260372" (Job.Sales_Order of 3260372 is 51019, not 51007) -> contradicts
- ux-y02: "HILL" [invoiced] "gage pins" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [waits at] "inspect"; "3260357" depends on "inspect" (through Job_Operation 8) -> agrees
- ux-z04: "gage pins" [is retired for] "new HILL set" -> not judged
- ux-z04: "new HILL set" [is a gage set on] "inspect" -> not judged
- ux-z04: "new HILL set" [is a set from] "HILL" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" (Maintenance.Work_Center of 7 is empty) -> the column is empty
- ux-aa05: "forklift near miss" [is a problem on] "Toyota forklift" -> not judged
- ux-aa14: "Marisol Vega" [is covered by] "Brian" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "Diep" [heard grinding on] "CNC 2 warm-up problem" (no column and no table joins employee and maintenance) -> the source cannot hold it
- ux-ab02: "Replacement bearing" [is the replacement for] "CNC 2 warm-up problem"; "Replacement bearing" depends on "CNC 2 warm-up problem" (no column and no table joins purchase_order and maintenance) -> the source cannot hold it
- ux-ab05: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab05: "3260357" [needs the 4140 bar for] "4140 bar"; "3260357" depends on "4140 bar" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25) -> contradicts
- ux-ab06: "second-shift CNC operator openings" [is to cover the gap that left idle] "CNC 3"; "second-shift CNC operator openings" depends on "CNC 3" -> not judged
- ux-ab06: "Diep" [will train whoever starts first on] "second-shift CNC operator openings" -> not judged
- ux-ac13: "C1" [is a split-off from] "Rack C" -> not judged
- ux-ac13: "C2" [is a split-off from] "Rack C" -> not judged
- ux-ac13: "Brightline titanium bar" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [works at] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep" [will let run setups on his own for] "Tomas Reyes" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron" -> not judged
- ux-ag03: "3260410" [is an order from] "Exatron"; "3260410" depends on "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is an order for] "EPP-D98-2-B"; "3260410" depends on "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "Brightline price hold" [is a commitment from] "Brightline"; "Brightline price hold" depends on "Brightline" -> not judged
- ux-ai06: "overtime pay rate" [is a commitment to] "payroll"; "overtime pay rate" depends on "payroll" -> not judged
- ux-aj02: "floater due date moved" [is a decision by] "Exatron" -> not judged
- ux-aj02: "floater due date moved" [is a decision on the due date for] "EPP-D98-2-B" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [shipped the first 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [shipped floaters for] "Exatron" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline"; "3260455" depends on "Brightline" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-al04: "3260455" [is priced at the 41 price held by] "Brightline price hold" -> not judged
- ux-am06: "Andre" [works through] "Staffmark" -> not judged
- ux-am06: "ending Andre's assignment" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "Tomas back strain" [is an injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is assigned to this week instead of the saw] "deburr bench" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is working this week instead of] "saw" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [is a price decision for] "Exatron" -> not judged
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an15: "forklift certification" [is a commitment by] "Kayla"; "forklift certification" depends on "Kayla" -> not judged
- ux-ao04: "extending Kayla's temp assignment" [extends the assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute with] "Exatron" -> not judged
- ux-aq01: "Diep" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [orders three saw blades for] "Hyd-Mech blade" -> not judged
- ux-aq10: "layoff plan" [is a layoff plan if volume drops for] "Exatron" -> not judged
- ux-aq12: "new customer meeting" [is a meeting with] "Corvane Medical" -> not judged
- ux-ar02: "20 sample parts" [is a sample request from] "Corvane Medical" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "the permanent job" [is a job accepted by] "Kayla" -> not judged
- ux-au13: "new mats at CNC 3" [are located at] "CNC 3" -> not judged
- ux-aw10: "Diep lifting limit" [is a lifting limit for] "Diep" -> not judged

Phrases used (63):

- is a problem on (6)
- is a job for (4)
- covers setups on (2)
- waits at (2)
- is an order for (2)
- is a split-off from (2)
- quoted cheaper than (2)
- is set up under (1)
- covers setups until is trained (1)
- goes back to for resharpening (1)
- is for part (1)
- wants the next batch of earlier (1)
- is checking material for (1)
- is held up by (1)
- is a part for (1)
- is reported by (1)
- thinks the shop loses money on every bearing job for (1)
- is the one to ask about (1)
- quoted service on (1)
- is a backlog for (1)
- is on overtime to clear (1)
- is being rushed ahead of (1)
- invoiced (1)
- is retired for (1)
- is a gage set on (1)
- is a set from (1)
- is covered by (1)
- heard grinding on (1)
- is the replacement for (1)
- needs the 4140 bar for (1)
- is to cover the gap that left idle (1)
- will train whoever starts first on (1)
- is stored in (1)
- works at (1)
- will let run setups on his own for (1)
- is a problem for (1)
- is an order from (1)
- is a commitment from (1)
- is a commitment to (1)
- is a decision by (1)
- is a decision on the due date for (1)
- shipped the first 250 of (1)
- shipped floaters for (1)
- is priced at the 41 price held by (1)
- works through (1)
- ends the assignment of (1)
- is an injury to (1)
- is assigned to this week instead of the saw (1)
- is working this week instead of (1)
- is a price decision for (1)
- raises the price of (1)
- is a commitment by (1)
- extends the assignment of (1)
- is a dispute with (1)
- is running (1)
- orders three saw blades for (1)
- is a layoff plan if volume drops for (1)
- is a meeting with (1)
- is a sample request from (1)
- is posted next to (1)
- is a job accepted by (1)
- are located at (1)
- is a lifting limit for (1)

Dependencies (19):

- marker-2: "year-end bonus pool" [is set up under] "Trirniox"; "year-end bonus pool" depends on "Trirniox"
- marker-4: "Grazzalt" [covers setups until is trained] "Traernax Lindqvist"; "Grazzalt" depends on "Traernax Lindqvist"
- ux-note 13: "3260356" [waits at] "inspect"; "3260356" depends on "inspect"
- ux-m01: "EPP-D98-2-B" [is held up by] "INSPECT-2 down"; "EPP-D98-2-B" depends on "INSPECT-2 down"
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE"
- ux-w05: "Exatron backlog" [is a backlog for] "Exatron"; "Exatron backlog" depends on "Exatron"
- ux-w05: "Lucas" [is on overtime to clear] "Exatron backlog"; "Exatron backlog" depends on "Lucas"
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [waits at] "inspect"; "3260357" depends on "inspect"
- ux-ab02: "Replacement bearing" [is the replacement for] "CNC 2 warm-up problem"; "Replacement bearing" depends on "CNC 2 warm-up problem"
- ux-ab05: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron"
- ux-ab05: "3260357" [needs the 4140 bar for] "4140 bar"; "3260357" depends on "4140 bar"
- ux-ab06: "second-shift CNC operator openings" [is to cover the gap that left idle] "CNC 3"; "second-shift CNC operator openings" depends on "CNC 3"
- ux-ag03: "3260410" [is an order from] "Exatron"; "3260410" depends on "Exatron"
- ux-ag03: "3260410" [is an order for] "EPP-D98-2-B"; "3260410" depends on "EPP-D98-2-B"
- ux-ai04: "Brightline price hold" [is a commitment from] "Brightline"; "Brightline price hold" depends on "Brightline"
- ux-ai06: "overtime pay rate" [is a commitment to] "payroll"; "overtime pay rate" depends on "payroll"
- ux-al04: "3260455" [is a job for] "Brightline"; "3260455" depends on "Brightline"
- ux-an15: "forklift certification" [is a commitment by] "Kayla"; "forklift certification" depends on "Kayla"

Relationships that contradict the source (2):

- ux-w11: "PO 4471" [is being rushed ahead of] "3260372" (Job.Sales_Order of 3260372 is 51019, not 51007)
- ux-ab05: "3260357" [needs the 4140 bar for] "4140 bar"; "3260357" depends on "4140 bar" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25)

Relationships the source cannot hold (4):

- ux-m03: "Karl" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced] "gage pins" (no column and no table joins vendor and equipment)
- ux-ab02: "Diep" [heard grinding on] "CNC 2 warm-up problem" (no column and no table joins employee and maintenance)
- ux-ab02: "Replacement bearing" [is the replacement for] "CNC 2 warm-up problem"; "Replacement bearing" depends on "CNC 2 warm-up problem" (no column and no table joins purchase_order and maintenance)

Relationships where the source's column is empty (1):

- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" (Maintenance.Work_Center of 7 is empty)

Relationships a third table could hold, with no such row (7):

- ux-aa14: "Marisol Vega" [is covered by] "Brian" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [works at] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Diep" [will let run setups on his own for] "Tomas Reyes" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is assigned to this week instead of the saw] "deburr bench" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is working this week instead of] "saw" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (13):

- marker-2: "year-end bonus pool" [is set up under] "Trirniox"; "year-end bonus pool" depends on "Trirniox"
- ux-t03: "John F." [is the one to ask about] "assembly fixtures"
- ux-v02: "John Henry Foster" [quoted service on] "compressor"
- ux-ac13: "C1" [is a split-off from] "Rack C"
- ux-ac13: "C2" [is a split-off from] "Rack C"
- ux-ac13: "Brightline titanium bar" [is stored in] "C1"
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron"
- ux-ai04: "Brightline price hold" [is a commitment from] "Brightline"; "Brightline price hold" depends on "Brightline"
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift"
- ux-al04: "3260455" [is priced at the 41 price held by] "Brightline price hold"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"
- ux-au13: "new mats at CNC 3" [are located at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (20):

- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech blade" (Equipment): no node stands for that row [ANOTHER CLASS]
- marker-5: created dbo_Purchase_Order 3, filed on "Breskund" (Vendor): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "inspect" (Work Center): the node's own row
- ux-m01: created dbo_Maintenance 4, filed on "INSPECT-2 down" (Maintenance Issue): no node stands for that row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (Maintenance Issue): no node stands for that row
- ux-aa05: created dbo_Maintenance 6, filed on "forklift near miss" (Maintenance Issue): no node stands for that row
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (Maintenance Issue): the node's own row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-ab02: created dbo_Purchase_Order 4, filed on "Replacement bearing" (Material): the node's own row [ANOTHER CLASS]
- ux-ab05: updated dbo_Job 3260357, filed on "3260357" (Job): the node's own row
- ux-ab05: created dbo_Purchase_Order 5, filed on "4140 bar" (Material): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "3260357" (Job): no node stands for that row [ANOTHER CLASS]
- ux-ae15: created dbo_Maintenance 7, filed on "coolant concentration" (Maintenance Issue): the node's own row
- ux-aj02: updated dbo_Job 3260410, filed on "floater due date moved" (decision): the row's node is "3260410", not related to it [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 8, filed on "forklift tire leak" (Maintenance Issue): no node stands for that row
- ux-ak03: updated dbo_Job 3260357, filed on "first 250 Exatron floaters shipped" (action): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 6, filed on "three saw blades" (Purchase Order): no node stands for that row
- ux-at03: created dbo_Maintenance 9, filed on "coffee maker broken" (Maintenance Issue): the node's own row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (13):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-ab06: mssql:dbo_Work_Center:CNC 3
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad03: mssql:dbo_Work_Center:CNC 3
- ux-ad03: mssql:dbo_Employee:NGUD
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aq07: mssql:dbo_Work_Center:SAW

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (17):

- "year-end bonus pool" (resource): the bonus pool
- "Trirniox" (resource): Trirniox
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (Equipment): assembly fixtures
- "compressor" (Equipment): compressor
- "thanksgiving closure" (event): the note's own event
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "Exatron burr problem" (event): the Exatron burr problem
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Maintenance Issue): the note's own event
- "holiday schedule" (event): holiday schedule
- "time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker
- "new mats at CNC 3" (Equipment): the new mats

Unlabelled nodes (21):

- "INSPECT-2 down" (Maintenance Issue, from ux-m01)
- "Exatron backlog" (commitment, from ux-w05)
- "forklift near miss" (Maintenance Issue, from ux-aa05)
- "second-shift CNC operator openings" (commitment, from ux-ab06)
- "overtime pay rate" (commitment, from ux-ai06)
- "payroll" (agent, from ux-ai06)
- "floater due date moved" (decision, from ux-aj02)
- "first 250 Exatron floaters shipped" (action, from ux-ak03)
- "ending Andre's assignment" (decision, from ux-am06)
- "Tomas back strain" (event, from ux-am12)
- "exatron price increase" (decision, from ux-an02)
- "forklift certification" (commitment, from ux-an15)
- "extending Kayla's temp assignment" (decision, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "three saw blades" (Purchase Order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "new customer meeting" (event, from ux-aq12)
- "20 sample parts" (commitment, from ux-ar02)
- "the permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "Diep lifting limit" (event, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle; not-found note)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people)
- "Grazzalt" (Employee; likely people)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "new HILL set" (Equipment; likely production; not-found note)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Customer; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (1):

- "3260357" tied to job:3260357 (by a read signal), sales_order:3260357 (by a read signal)

Key and name disagree (0):

- none

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (2):

- "Replacement bearing" is an instance of Material; its row purchase_order:4 is of Purchase Order
- "Brightline" is an instance of Vendor; its row customer:brightline is of Customer

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-ab02 "Replacement bearing" (Material): related production by class evidence (production 2, people 0, trade 0); true trade; the caller tied it to its row all the same

Oracle scoring: nodes with a row and a wrong-oracle relationship (1):

- ux-ab02 "Replacement bearing" (Material): related production by class evidence (production 2, people 0, trade 0); true trade

Oracle scoring: nodes with no row that were related to an oracle (20):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by score (production 0.06, people 0.02, trade 0.95); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by score (people 0.94, production 0.03, trade 0.03); valid without a row
- marker-4 "Grazzalt" (Employee): related people by score (production 0.03, trade 0.03, people 0.91); valid without a row
- marker-5 "Breskund" (Vendor): related trade by score (people 0.07, trade 0.84, production 0.1); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by score (people 0.02, production 0.28, trade 0.95); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by score (production 0.83, people 0.02, trade 0.04); unwanted
- ux-t03 "assembly fixtures" (Equipment): related production by score (production 0.89, people 0.05, trade 0.13); unwanted
- ux-v02 "compressor" (Equipment): related production by score (production 0.93, trade 0.08, people 0.03); unwanted
- ux-z04 "new HILL set" (Equipment): related production by class evidence (production 1, people 0, trade 0); valid without a row
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-aj09 "forklift tire leak" (Maintenance Issue): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 5); valid without a row
- ux-as08 "time clock" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-au13 "new mats at CNC 3" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted

Stored views that do not return exactly their row (7):

- "Aetrium" trade dbo_Customer AETRIUM: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "BSE" trade dbo_Customer BSE: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "John Henry Foster" trade dbo_Vendor JOHNH: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "3260357" trade dbo_Sales_Order 3260357: returns 1 rows, none with the key; trade_read_records {"entity": "dbo_Sales_Order", "first": 1, "orderby": ["Sales_Order desc"], "select": "Sales_Order,Customer,Customer_PO,Or
- "Toyota forklift" production dbo_Equipment FL-TOYOTA: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}
- "Diep" people dbo_Employee NGUD: returns 2 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee", "filter": "First_Name eq 'Diep'"}
- "Brightline titanium bar" production dbo_Material TI-BAR-1: returns 9 rows, the keyed row among them; production_read_records {"entity": "dbo_Material", "select": "Material,Description,Location"}

Stored views by class (8):

- Work Center: 9 views, 4 forms
- Employee: 9 views, 9 forms
- Customer: 6 views, 3 forms
- Job: 7 views, 4 forms
- Material: 7 views, 5 forms
- Vendor: 8 views, 6 forms
- Equipment: 4 views, 4 forms
- Maintenance Issue: 3 views, 3 forms

Receipts, one by one (22):

- marker-5: created dbo_Maintenance 3, named i9: filed on i9 "Hyd-Mech blade" (not a row the node is tied to)
- marker-5: created dbo_Purchase_Order 3, named i10: filed on i10 "Breskund" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i16: filed on i16 "inspect" (the row the node is tied to)
- ux-m01: created dbo_Maintenance 4, named i19: filed on i19 "INSPECT-2 down" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i28: filed on i28 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i14: filed on i14 "3260356" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i41: filed on i41 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i43: filed on i43 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i48: filed on i48 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i45: filed on i45 "CNC 2" (the row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 4, named i49: filed on i49 "Replacement bearing" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i37: filed on i37 "3260357" (the row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 5, named i50: filed on i50 "4140 bar" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i37: filed on i37 "3260357" (not a row the node is tied to)
- ux-ab05: updated dbo_Sales_Order 51041, no node named: unattached
- ux-ae15: created dbo_Maintenance 7, named i41: filed on i41 "coolant concentration" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, no node named: unattached
- ux-aj02: updated dbo_Job 3260410, named i63: filed on i63 "floater due date moved" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 8, named i64: filed on i64 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i65: filed on i65 "first 250 Exatron floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 6, named i81: filed on i81 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 9, named i89: filed on i89 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (2):

- updated trade dbo_Sales_Order 51041 {"Customer_PO":"78912"}
- created trade dbo_Sales_Order 51042 {"Customer":"EXATRON","Customer_PO":"78912","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"}

New nodes with a likely relationship the caller never came back for (2):

- "Traernax Lindqvist" (Employee, from marker-4; valid without a row)
- "Grazzalt" (Employee, from marker-4; valid without a row)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at dock: forklift backed up without backup beeper working. Nobody hurt. Beeper tagged out; replace beeper.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing - grinding at low RPM, heard by Diep; not the warm-up routine. Replacement bearing ordered from machine builder 2026-11-10, about 10 days out (ETA ~2026-11-20). Run CNC 2 at reduced speed until bearing replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 6: {"Purchase_Order":6,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until the gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)
- ux-z01: updated Job 3260356: Shipped_Quantity 0 -> 800, Status "Active" -> "Complete" [the label: filed, change] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-ab05: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-15"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (12):

- marker-5: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"BRESKUND","Description":"Resharpening of returned saw blade","Order_Date":"2026-11-01","Status":"Open","Amount":null} [a marker record: no label]
- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped blade; old blade returned to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-03","Description":"Gauge needs recalibration; INSPECT-2 down until recalibrated","Status":"Open"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until spindle bearing replaced (ETA ~2026-11-20)"
- ux-ab02: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"MACHINEBUILDER","Description":"Replacement spindle bearing for CNC 2 from the machine builder; ETA ~2026-11-20 (about 10 days out)","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"78912","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 5: {"Purchase_Order":5,"Vendor":"METALSUP","Description":"4140 bar stock for job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ae15: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-13","Description":"Coolant dosing spec: with the new coolant, dosing is 6 percent instead of 5.","Status":"Open"}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"78912","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 8: {"Maintenance":8,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-at03: created Maintenance 9: {"Maintenance":9,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (3):

- graph_relate {"a":"i23","b":"i23","dependency":"none","how":"..."} -> a node is not related to itself
- graph_relate {"how":"is the fix for","a":"i49","dependency":"i48 depends on i49","b":"i48"} -> \
- graph_relate {"b":"i48","how":"runs at reduced speed until fixed","a":"i45","dependency":"none"} -> i45 and i48 are already related in this note

Caller calls refused (22):

- trade_create_record {"entity":"dbo_Vendor","data":{"Vendor":"KVOUSKIRK","Name":"Kvouskirk Metals","Supplies":"bar stock"}} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- people_read_records {"entity":"dbo_Employee","first":1,"select":"Employee,Shift"} -> Invalid field to be returned requested: Shift
- people_create_record {"entity":"dbo_Employee","data":{"First_Name":"__PERMISSION_PROBE__","Last_Name":"__PERMISSION_PROBE__"}} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- production_read_records {"entity":"dbo_Work_Center","first":1,"select":"Work_Center,Shift"} -> Invalid field to be returned requested: Shift
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Gauge needs recalibration; INSPECT-2 down until recalibrated","Equipment":"GAGE-PIN-OLD","Status":"Open"},"node":"i19"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Near miss at dock: forklift backed up without backup beeper working. Nobody hurt. Beeper tagged out; replace beeper.","Equipment":"FL-TOYOTA","Sta -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_read_worked {"key":"6","node":"i43","read":"r65"} -> no read has the reference \
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Description":"Replacement spindle bearing for CNC 2 from the machine builder","Order_Date":"2026-11-10","Status":"Open"},"node":"i -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- graph_not_found {"oracle":"people","node":"i44"} -> i44 is tied to people:dbo_Employee:NGUD: it was found
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Status":"Open"},"entity":"dbo_Sales_Order","node":"i37"} -> Request validation failed: Invalid request body. Missing field in body: Sales_Order.
- trade_create_record {"data":{"Description":"4140 bar stock for job 3260357","Status":"Open","Vendor":"METALSUP"},"entity":"dbo_Purchase_Order","node":"i50"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i37"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- graph_not_found {"node":"i37","oracle":"trade"} -> i37 is tied to trade:dbo_Sales_Order:3260357: it was found
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"C1"},"node":"i55"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"AL-6061-BAR-2"},"fields":{"Location":"C2"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_read_records {"entity":"dbo_Material","select":"Material,Description","filter":"contains(Description,'rack')"} -> $filter query parameter is not well formed.
- production_create_record {"data":{"Description":"Coolant dosing spec: with the new coolant, dosing is 6 percent instead of 5.","Status":"Open"},"entity":"dbo_Maintenance","node":"i41"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Slow leak in front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"node":"i64"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Status":"Open"},"node":"i81"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_create_record {"data":{"Description":"Break room coffee maker quit again","Status":"Open"},"entity":"dbo_Maintenance","node":"i89"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## guard-off-2 (round five, unseeded)

New nodes made with no search for that name before it (6):

- marker-2: "Bonus pool" (no search in the note)
- ux-z05: "thanksgiving closure" (no search in the note)
- ux-ac13: "C1" (searched for "Rack C", "rack", "Brightline", "titanium", "titanium bar")
- ux-ac13: "C2" (searched for "Rack C", "rack", "Brightline", "titanium", "titanium bar")
- ux-aq12: "new customer meeting" (searched for "Corvane Medical", "Corvane")
- ux-au04: "Kayla accepted permanent job" (no search in the note)

Expected links to an existing node, (a), not linked (3):

- ux-z04: mssql:dbo_Vendor:HILL (existing i33 "HILL"): not linked
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (existing i56 "Brightline titanium bar"): not linked
- ux-am02: mssql:dbo_Job:3260455 (existing i72 "job 3260455"): not linked

Expected links to an existing node, (b), not linked (0):

- none

Expected links to an existing node, (c), not linked (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (0):

- none

The right node's rank in both orders, every search that gathered it (0):

- none

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 7

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (1):

- ux-y02 "HILL" (Employee): flagged people by class evidence; true trade; no call; evidence production 0, people 4, trade 0

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (2):

- "HILL" is under Employee; its row vendor:hill wants Vendor
- "gage pins" is under Material; its row equipment:gage-pin-old wants Equipment

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 2, event 7, resource 1, decision 13, action 3, Organization 1, Customer 8, Vendor 6, Employee 14, Job 5, Job Operation 0, Sales Order 2, Purchase Order 0, Maintenance Issue 4, Time Punch 0, Equipment 13, Material 9, Work Center 7.

The class tree guard-off-2 (round five, unseeded) ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - Organization: 1
        - Customer: 8
        - Vendor: 6
    - Employee: 14
- commitment: 2
    - Job: 5
        - Job Operation: 0
    - Sales Order: 2
    - Purchase Order: 0
- event: 7
    - decision: 13
    - action: 3
    - Maintenance Issue: 4
    - Time Punch: 0
- resource: 1
    - Equipment: 13
    - Material: 9
    - Work Center: 7

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (0):

- none

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (82):

- marker-3: "bar stock" [is supplied by] "Kvouskirk Metals"; "bar stock" depends on "Kvouskirk Metals" -> not judged
- marker-4: "Grazzalt" [covers setups until trained] "Traernax Lindqvist" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- ux-note 13: "job 3260356" [is for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "job 3260356" [is for part number] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "job 3260356" [waits on] "inspect"; "job 3260356" depends on "inspect" (through Job_Operation 5) -> agrees
- ux-note 13: "Alexander" [reported the backup on] "inspect" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material on] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98 parts" [are parts for] "Exatron" -> not judged
- ux-m01: "EPP-D98 parts" [wait while] "inspect"; "EPP-D98 parts" depends on "inspect" -> not judged
- ux-m01: "Lucas" [reported down] "inspect" (through Time_Punch 3) -> agrees
- ux-m03: "Aetrium" [loses money on every bearing job quoted by] "Karl" (no column and no table joins customer and employee) -> the source cannot hold it
- ux-t03: "John F." [is to be asked about] "assembly fixtures" -> not judged
- ux-t06: "job 3260372" [is for] "BSE"; "job 3260372" depends on "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-t07: "EPP-D98-2-B" [is a socket part for] "Cohu" (Material.Customer of EPP-D98-2-B is EXATRON, not COHU-CA) -> contradicts
- ux-v02: "John F." [quoted quarterly service for] "compressor" -> not judged
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog for] "Exatron"; "Lucas" depends on "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a purchase order from] "Toro"; "PO 4471" depends on "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-y02: "HILL" [invoiced the gage pins at the old price, per] "gage pins" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is still waiting on] "inspect"; "3260357" depends on "inspect" (through Job_Operation 8) -> agrees
- ux-z01: "job 3260356" [is an Exatron job] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-z04: "gage pins" [is the old pin gauge set on] "inspect" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "new HILL set" [is the new pin gauge set on] "inspect" -> not judged
- ux-aa03: "coolant concentration" [is a coolant reading on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [was a near miss on] "Toyota forklift" -> not judged
- ux-aa05: "beeper" [is the beeper on] "Toyota forklift" -> not judged
- ux-aa07: "Diep's starting rate" [is a decision about] "Diep" -> not judged
- ux-aa13: "October scrap rate" [is a scrap rate improvement from fewer setup errors on] "CNC 2" -> not judged
- ux-aa14: "Brian" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "worn spindle bearing" [is a problem on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "worn spindle bearing" [was heard at low RPM by] "Diep" (no column and no table joins maintenance and employee) -> the source cannot hold it
- ux-ab02: "replacement bearing" [is the replacement for] "worn spindle bearing"; "replacement bearing" depends on "worn spindle bearing" -> not judged
- ux-ab02: "replacement bearing" [is the replacement bearing on] "CNC 2" -> not judged
- ux-ab05: "Exatron" [placed the repeat order for] "3260357"; "3260357" depends on "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab05: "3260357" [needs the material] "4140 bar"; "3260357" depends on "4140 bar" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25) -> contradicts
- ux-ab06: "second shift hiring" [is hiring to cover the idle gap on] "CNC 3" -> not judged
- ux-ab06: "second shift hiring" [names trainer for] "Diep" -> not judged
- ux-ac13: "C1" [is one half of split rack] "Rack C" -> not judged
- ux-ac13: "C2" [is one half of split rack] "Rack C" -> not judged
- ux-ac13: "Brightline titanium bar" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas setups on his own" [is a decision about] "Tomas Reyes" -> not judged
- ux-ad03: "Tomas Reyes" [ran his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "Brightline titanium bar" [is stored in] "C2" -> not judged
- ux-af04: "Exatron burr problem" [is a problem on parts for] "Exatron" -> not judged
- ux-ag03: "job 3260410" [is a new order for] "Exatron"; "job 3260410" depends on "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "job 3260410" [is an order for 500] "EPP-D98-2-B"; "job 3260410" depends on "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "brightline price hold" [is a price hold agreed with] "Brightline" -> not judged
- ux-ai04: "brightline price hold" [is conditional on] "deliver the blanks by March"; "brightline price hold" depends on "deliver the blanks by March" -> not judged
- ux-ai06: "Saturday overtime" [needs its hours by Monday noon] "payroll" -> not judged
- ux-aj02: "floater due date moved" [is a decision by] "Exatron" -> not judged
- ux-aj02: "floater due date moved" [is a decision about] "EPP-D98-2-B" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift" -> not judged
- ux-aj10: "tomas review passed" [is a review of] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [shipped floaters to] "Exatron" -> not judged
- ux-al04: "Brightline's PO" [is a purchase order from] "Brightline" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "Brightline's PO" [is the PO for] "job 3260455" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-al04: "job 3260455" [is a job for] "Brightline" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-am02: "Brightline blanks" [are blanks for] "Brightline" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp supplied by] "Staffmark" -> not judged
- ux-am06: "ending Andre's assignment Friday" [is a decision about] "Andre" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas back strain" [is a back strain of] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is assigned to this week] "the deburr bench" -> not judged
- ux-am15: "the deburr bench" [is this week's assignment instead of] "the saw" -> not judged
- ux-an02: "Exatron floater price increase" [is a price raise for] "Exatron" -> not judged
- ux-an02: "Exatron floater price increase" [is a price raise on] "EPP-D98-2-B" -> not judged
- ux-an15: "Kayla" [wants certification on] "Toyota forklift" -> not judged
- ux-ao04: "Kayla's temp assignment extended" [is a decision about] "Kayla" -> not judged
- ux-aq01: "Diep" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "Hyd-Mech blade" [is a blade for] "the saw" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-aq10: "layoff plan" [is a layoff if volume drops from] "Exatron"; "Exatron" depends on "layoff plan" -> not judged
- ux-aq12: "new customer meeting" [is a meeting with] "Corvane Medical" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla accepted permanent job" [is a decision about] "Kayla" -> not judged
- ux-au13: "new mats" [are a big help at] "CNC 3" -> not judged
- ux-aw10: "Diep lifting limit" [is a lifting restriction on] "Diep"; "Diep lifting limit" depends on "Diep" -> not judged

Phrases used (69):

- is a decision about (6)
- is a problem on (3)
- covers setups on (2)
- is for (2)
- is a purchase order from (2)
- is one half of split rack (2)
- is stored in (2)
- quoted cheaper than (2)
- is supplied by (1)
- covers setups until trained (1)
- goes back to for resharpening (1)
- is for part number (1)
- waits on (1)
- reported the backup on (1)
- wants the next batch of (1)
- is checking material on (1)
- are parts for (1)
- wait while (1)
- reported down (1)
- loses money on every bearing job quoted by (1)
- is to be asked about (1)
- is a socket part for (1)
- quoted quarterly service for (1)
- is on overtime saturday to clear the backlog for (1)
- invoiced the gage pins at the old price, per (1)
- is still waiting on (1)
- is an exatron job (1)
- is the old pin gauge set on (1)
- is the new pin gauge set on (1)
- is a coolant reading on (1)
- was a near miss on (1)
- is the beeper on (1)
- is a scrap rate improvement from fewer setup errors on (1)
- covers shipping sign-off for (1)
- was heard at low rpm by (1)
- is the replacement for (1)
- is the replacement bearing on (1)
- placed the repeat order for (1)
- needs the material (1)
- is hiring to cover the idle gap on (1)
- names trainer for (1)
- ran his first week on (1)
- is a problem on parts for (1)
- is a new order for (1)
- is an order for 500 (1)
- is a price hold agreed with (1)
- is conditional on (1)
- needs its hours by monday noon (1)
- is a decision by (1)
- is a review of (1)
- is a shipment of (1)
- shipped floaters to (1)
- is the po for (1)
- is a job for (1)
- are blanks for (1)
- is a temp supplied by (1)
- is a back strain of (1)
- is assigned to this week (1)
- is this week's assignment instead of (1)
- is a price raise for (1)
- is a price raise on (1)
- wants certification on (1)
- is running (1)
- is a blade for (1)
- is a layoff if volume drops from (1)
- is a meeting with (1)
- is posted next to (1)
- are a big help at (1)
- is a lifting restriction on (1)

Dependencies (16):

- marker-3: "bar stock" [is supplied by] "Kvouskirk Metals"; "bar stock" depends on "Kvouskirk Metals"
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "job 3260356" [waits on] "inspect"; "job 3260356" depends on "inspect"
- ux-m01: "EPP-D98 parts" [wait while] "inspect"; "EPP-D98 parts" depends on "inspect"
- ux-t06: "job 3260372" [is for] "BSE"; "job 3260372" depends on "BSE"
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog for] "Exatron"; "Lucas" depends on "Exatron"
- ux-w11: "PO 4471" [is a purchase order from] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [is still waiting on] "inspect"; "3260357" depends on "inspect"
- ux-ab02: "replacement bearing" [is the replacement for] "worn spindle bearing"; "replacement bearing" depends on "worn spindle bearing"
- ux-ab05: "Exatron" [placed the repeat order for] "3260357"; "3260357" depends on "Exatron"
- ux-ab05: "3260357" [needs the material] "4140 bar"; "3260357" depends on "4140 bar"
- ux-ag03: "job 3260410" [is a new order for] "Exatron"; "job 3260410" depends on "Exatron"
- ux-ag03: "job 3260410" [is an order for 500] "EPP-D98-2-B"; "job 3260410" depends on "EPP-D98-2-B"
- ux-ai04: "brightline price hold" [is conditional on] "deliver the blanks by March"; "brightline price hold" depends on "deliver the blanks by March"
- ux-aq10: "layoff plan" [is a layoff if volume drops from] "Exatron"; "Exatron" depends on "layoff plan"
- ux-aw10: "Diep lifting limit" [is a lifting restriction on] "Diep"; "Diep lifting limit" depends on "Diep"

Relationships that contradict the source (2):

- ux-t07: "EPP-D98-2-B" [is a socket part for] "Cohu" (Material.Customer of EPP-D98-2-B is EXATRON, not COHU-CA)
- ux-ab05: "3260357" [needs the material] "4140 bar"; "3260357" depends on "4140 bar" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25)

Relationships the source cannot hold (4):

- ux-m03: "Aetrium" [loses money on every bearing job quoted by] "Karl" (no column and no table joins customer and employee)
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog for] "Exatron"; "Lucas" depends on "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the gage pins at the old price, per] "gage pins" (no column and no table joins vendor and equipment)
- ux-ab02: "worn spindle bearing" [was heard at low RPM by] "Diep" (no column and no table joins maintenance and employee)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (5):

- ux-note 13: "Alexander" [reported the backup on] "inspect" (no Time_Punch row points at both)
- ux-aa14: "Brian" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [ran his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)

Relationships with an unwanted node at an end (17):

- marker-3: "bar stock" [is supplied by] "Kvouskirk Metals"; "bar stock" depends on "Kvouskirk Metals"
- ux-t03: "John F." [is to be asked about] "assembly fixtures"
- ux-v02: "John F." [quoted quarterly service for] "compressor"
- ux-aa05: "beeper" [is the beeper on] "Toyota forklift"
- ux-ab02: "replacement bearing" [is the replacement for] "worn spindle bearing"; "replacement bearing" depends on "worn spindle bearing"
- ux-ab02: "replacement bearing" [is the replacement bearing on] "CNC 2"
- ux-ac13: "C1" [is one half of split rack] "Rack C"
- ux-ac13: "C2" [is one half of split rack] "Rack C"
- ux-ac13: "Brightline titanium bar" [is stored in] "C1"
- ux-ad15: "Brightline titanium bar" [is stored in] "C2"
- ux-af04: "Exatron burr problem" [is a problem on parts for] "Exatron"
- ux-ai04: "brightline price hold" [is a price hold agreed with] "Brightline"
- ux-ai04: "brightline price hold" [is conditional on] "deliver the blanks by March"; "brightline price hold" depends on "deliver the blanks by March"
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift"
- ux-as08: "holiday schedule" [is posted next to] "the time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"
- ux-au13: "new mats" [are a big help at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (13):

- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "inspect" (Work Center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "job 3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "job 3260356" (Job): the node's own row
- ux-aa03: created dbo_Maintenance 3, filed on "coolant concentration" (Maintenance Issue): no node stands for that row
- ux-aa05: created dbo_Maintenance 4, filed on "beeper" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-ab02: updated dbo_Maintenance 1, filed on "worn spindle bearing" (Maintenance Issue): the node's own row
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140 bar" (Material): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "3260357" (Job): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "floater due date moved" (decision): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "floater due date moved" (decision): the row's node is "job 3260410", not related to it [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 5, filed on "forklift tire leak" (Maintenance Issue): no node stands for that row
- ux-at03: created dbo_Maintenance 6, filed on "coffee maker broken" (Maintenance Issue): the node's own row

Expected links with the right oracle relationship and no resolved key (1):

- ux-am15: mssql:dbo_Work_Center:DEBURR is named by "the deburr bench" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (12):

- ux-v02: mssql:dbo_Vendor:JOHNH
- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-z04: mssql:dbo_Vendor:HILL
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (3):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-z01: "inspect" is tied to work_center:inspect-2, not one of work_center:final insp
- ux-am15: "the saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (19):

- "Bonus pool" (decision): the bonus pool
- "bar stock" (Material): bar stock
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (Equipment): assembly fixtures
- "compressor" (Equipment): compressor
- "thanksgiving closure" (event): the note's own event
- "beeper" (Equipment): the forklift's backup beeper
- "replacement bearing" (Material): the spindle bearing
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "Exatron burr problem" (event): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Maintenance Issue): the note's own event
- "holiday schedule" (resource): holiday schedule
- "the time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker
- "new mats" (Equipment): the new mats

Unlabelled nodes (22):

- "coolant concentration" (Maintenance Issue, from ux-aa03)
- "forklift near miss" (event, from ux-aa05)
- "Diep's starting rate" (decision, from ux-aa07)
- "October scrap rate" (event, from ux-aa13)
- "second shift hiring" (action, from ux-ab06)
- "Tomas setups on his own" (decision, from ux-ad03)
- "coolant dosing" (decision, from ux-ae15)
- "deliver the blanks by March" (commitment, from ux-ai04)
- "Saturday overtime" (decision, from ux-ai06)
- "payroll" (agent, from ux-ai06)
- "floater due date moved" (decision, from ux-aj02)
- "tomas review passed" (action, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "ending Andre's assignment Friday" (decision, from ux-am06)
- "tomas back strain" (event, from ux-am12)
- "Exatron floater price increase" (decision, from ux-an02)
- "Kayla's temp assignment extended" (decision, from ux-ao04)
- "layoff plan" (decision, from ux-aq10)
- "new customer meeting" (event, from ux-aq12)
- "Kayla accepted permanent job" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "Diep lifting limit" (decision, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle; not-found note)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "new HILL set" (Equipment; likely production; not-found note)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Customer; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (0):

- none

Key and name disagree (0):

- none

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (2):

- "HILL" is an instance of Employee; its row vendor:hill is of Vendor
- "gage pins" is an instance of Material; its row equipment:gage-pin-old is of Equipment

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-y02 "HILL" (Employee): related people by class evidence (production 0, people 4, trade 0); true trade; the caller tied it to its row all the same

Oracle scoring: nodes with a row and a wrong-oracle relationship (1):

- ux-y02 "HILL" (Employee): related people by class evidence (production 0, people 4, trade 0); true trade

Oracle scoring: nodes with no row that were related to an oracle (23):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by score (people 0.03, trade 0.94, production 0.05); valid without a row
- marker-3 "bar stock" (Material): related production by score (production 0.96, people 0.02, trade 0.15); unwanted
- marker-4 "Traernax Lindqvist" (Employee): related people by score (production 0.03, people 0.91, trade 0.03); valid without a row
- marker-4 "Grazzalt" (Employee): related people by score (production 0.03, people 0.94, trade 0.03); valid without a row
- marker-5 "Breskund" (Vendor): related trade by score (production 0.11, trade 0.89, people 0.07); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by score (people 0.03, production 0.27, trade 0.95); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by score (production 0.83, trade 0.05, people 0.02); unwanted
- ux-t03 "assembly fixtures" (Equipment): related production by score (trade 0.13, production 0.9, people 0.05); unwanted
- ux-v02 "compressor" (Equipment): related production by score (production 0.93, people 0.03, trade 0.11); unwanted
- ux-z04 "new HILL set" (Equipment): related production by score (production 0.95, people 0.03, trade 0.07); valid without a row
- ux-aa05 "beeper" (Equipment): related production by score (production 0.76, people 0.03, trade 0.07); unwanted
- ux-ab02 "replacement bearing" (Material): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-aj09 "forklift tire leak" (Maintenance Issue): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by score (people 0.89, production 0.04, trade 0.3); valid without a row
- ux-an15 "Kayla" (Employee): related people by score (people 0.93, production 0.05, trade 0.14); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 6); valid without a row
- ux-as08 "the time clock" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-au13 "new mats" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted

Stored views that do not return exactly their row (8):

- "Hyd-Mech blade" production dbo_Equipment SAW-BLADE: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "first": 20}
- "Exatron" trade dbo_Customer EXATRON: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Cohu" trade dbo_Customer COHU-CA: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Toro" trade dbo_Customer TORO: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Brian" people dbo_Employee LOWB: returns 5 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee", "first": 5}
- "Brightline" trade dbo_Customer BRIGHTLINE: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Brightline blanks" production dbo_Material BL-BLANK-100: returns 9 rows, the keyed row among them; production_read_records {"entity": "dbo_Material", "select": "Material,Description,Customer"}
- "the saw" production dbo_Work_Center SAW: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "first": 20}

Stored views by class (9):

- Work Center: 7 views, 3 forms
- Equipment: 2 views, 2 forms
- Employee: 9 views, 9 forms
- Customer: 7 views, 4 forms
- Job: 6 views, 4 forms
- Material: 7 views, 5 forms
- Sales Order: 2 views, 2 forms
- Maintenance Issue: 2 views, 2 forms
- Vendor: 4 views, 2 forms

Receipts, one by one (14):

- ux-m01: updated dbo_Work_Center INSPECT-2, named i16: filed on i16 "inspect" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i28: filed on i28 "job 3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i14: filed on i14 "job 3260356" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 3, named i39: filed on i39 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 4, named i41: filed on i41 "beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i45: filed on i45 "CNC 2" (the row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i49: filed on i49 "worn spindle bearing" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i51: filed on i51 "4140 bar" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i35: filed on i35 "3260357" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i67: filed on i67 "floater due date moved" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i67: filed on i67 "floater due date moved" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 5, named i68: filed on i68 "forklift tire leak" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, no node named: unattached
- ux-at03: created dbo_Maintenance 6, named i92: filed on i92 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- created trade dbo_Purchase_Order 4 {"Amount":null,"Description":"Three saw blades for Hyd-Mech band saw (SAW)","Order_Date":"2026-11-23","Status":"Open","V

New nodes with a likely relationship the caller never came back for (2):

- "EPP-D98 parts" (Material, from ux-m01; names more than one row)
- "the deburr bench" (Work Center, from ux-am15; has a row)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 3: {"Maintenance":3,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4%, below 6-8% target. Topped up and rechecked at 7%.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 4: {"Maintenance":4,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup alarm (beeper) inoperative; tagged out pending replacement. Near miss at dock 2026-11-09: forklift backed up without beeper, nobody hurt.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing, not the warm-up routine; Diep Nguyen (NGUD) heard grinding at low RPM. Replacement bearing ordered from machine builder, ETA ~10 days (~2026-11-20). Run CNC 2 at reduced speed until then." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for Hyd-Mech band saw (SAW)","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge is recalibrated (Lucas, 2026-11-03)" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"

Wrong-row changes (0):

- none

Rows changed with no label (6):

- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing; run at reduced speed until replacement bearing arrives (ordered from machine builder, ~2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140-BAR-1.25 (4140 bar 1.25 in) for job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire.","Status":"Open"}
- ux-at03: created Maintenance 6: {"Maintenance":6,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (7):

- graph_relate {"a":"i22","b":"i21","how":"loses money on every bearing job for","dependency":"none"} -> i22 and i21 are already related in this note
- graph_relate {"dependency":"a depends on b","how":"is to run at reduced speed until","b":"i50","a":"i49"} -> i49 and i50 are already related in this note
- graph_relate {"a":"C1","b":"Rack C","how":"is one half of split rack","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"a":"C2","b":"Rack C","how":"is one half of split rack","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"a":"Brightline titanium bar","b":"C1","how":"is stored in","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i65","b":"i66","dependency":"none","how":"is a pay rate that payroll applies, with the hours due to it by Monday noon"} -> give \
- graph_relate {"a":"Kayla","b":"Toyota forklift","dependency":"none","how":"wants certification on"} -> both ends must be nodes: no instance \

Caller calls refused (5):

- people_update_record {"keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"entity":"dbo_Employee","node":"i43"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i35"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Description":"4140-BAR-1.25 (4140 bar 1.25 in) for job 3260357","Status":"Open","Vendor":"METALSUP"},"entity":"dbo_Purchase_Order","node":"i51"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i35"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- trade_read_records {"entity":"dbo_Sales_Order","orderby":"Sales_Order desc","select":"Sales_Order,Customer,Status","first":1} -> Unexpected error occurred in ReadRecordsTool.

Graph rules broken (0):

- none

