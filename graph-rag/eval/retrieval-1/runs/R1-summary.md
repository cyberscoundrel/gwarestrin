# The seventh round: the closing ingestion run

## Round seven's measures

| | nocap-1 | nocap-2 | combo-1 | combo-2 | A-1 | A-2 | B-1 | B-2 | C-1 | C-2 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Arm; nodes seeded | plain; 47 | plain; 47 | plain; 47 | plain; 47 | plain; 47 | plain; 47 | plain; 47 | plain; 47 | plain; 47 | plain; 47 |
| **1.** Expected links made, of 82 (the five name-only ones counted) | 68 | 68 | 68 | 67 | 64 | 67 | 68 | 67 | 64 | 67 |
| Expected links made by key or by the name labels, of 82 | 76 | 76 | 76 | 74 | 74 | 76 | 75 | 75 | 73 | 75 |
| Caller's graph calls a note; its seconds a note, mean | 0; 19.9 (11.7) | 0; 21.5 (8.6) | 0; 20.8 (11.7) | 0; 14.7 (7.6) | 0; 23 (8.8) | 0; 13.3 (9.1) | 0; 18.2 (10.8) | 0; 15.8 (11.3) | 0; 19.4 (10.1) | 0; 16 (9.9) |
| Pre-built nodes (explored, or seeded) | 47 | 47 | 47 | 47 | 47 | 47 | 47 | 47 | 47 | 47 |
| Links to a wrong row (of them to a seeded node) | 2 (2) | 2 (2) | 2 (2) | 2 (2) | 2 (2) | 2 (2) | 2 (2) | 2 (2) | 2 (2) | 2 (2) |
| Links to a seeded node the key does not expect for the note (of them in a table the note expects) | 23 (2) | 19 (2) | 21 (2) | 19 (2) | 18 (2) | 23 (2) | 24 (2) | 29 (2) | 28 (2) | 27 (2) |
| Duplicates (a worker's node for a row an older node stands for; of them of a seeded node) | 1 (1) | 1 (1) | 0 (0) | 2 (2) | 3 (3) | 1 (1) | 1 (1) | 1 (0) | 0 (0) | 2 (2) |
| Nodes the worker made; unwanted (by ruling); unlabelled | 58; 18; 20 | 59; 14; 25 | 51; 11; 21 | 62; 15; 27 | 64; 17; 25 | 57; 15; 23 | 75; 16; 40 | 70; 16; 33 | 73; 18; 36 | 60; 17; 22 |
| **2.** Expected links to an existing node, (a) in context (an example; for full and round four, the candidate list): links; linked / a new node instead / neither | 18; 17 / 0 / 1 | 18; 17 / 0 / 1 | 19; 18 / 0 / 1 | 19; 19 / 0 / 0 | 17; 17 / 0 / 0 | 18; 18 / 0 / 0 | 18; 17 / 0 / 1 | 20; 19 / 0 / 1 | 19; 18 / 0 / 1 | 18; 17 / 0 / 1 |
| **2.** Expected links to an existing node, (b) returned by a search or a list: links; linked / a new node instead / neither | 50; 48 / 0 / 2 | 50; 48 / 0 / 2 | 49; 47 / 0 / 2 | 47; 44 / 0 / 3 | 47; 44 / 0 / 3 | 49; 46 / 0 / 3 | 50; 48 / 0 / 2 | 46; 44 / 0 / 2 | 48; 44 / 0 / 4 | 50; 48 / 0 / 2 |
| **2.** Expected links to an existing node, (c) never shown: links; linked / a new node instead / neither | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 2; 1 / 0 / 1 | 4; 1 / 1 / 2 | 1; 1 / 0 / 0 | 0; 0 / 0 / 0 | 2; 2 / 0 / 0 | 1; 1 / 0 / 0 | 0; 0 / 0 / 0 |
| Searches that gathered the right node (its first 30 by code) | 58 | 58 | 52 | 48 | 49 | 53 | 54 | 49 | 52 | 51 |
| plain order: first / top 3 / top 10 / left out of the 10 | 53 / 57 / 58 / 0 | 54 / 57 / 58 / 0 | 50 / 52 / 52 / 0 | 47 / 48 / 48 / 0 | 47 / 49 / 49 / 0 | 50 / 52 / 53 / 0 | 50 / 54 / 54 / 0 | 48 / 49 / 49 / 0 | 49 / 52 / 52 / 0 | 48 / 50 / 51 / 0 |
| jev order: first / top 3 / top 10 / left out of the 10 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 |
| **3.** graph_search_instances a note: median; largest; notes with none; in all | 2; 6; 1; 162 | 2; 6; 3; 158 | 2; 5; 1; 157 | 2; 4; 1; 140 | 2; 5; 4; 133 | 2; 5; 1; 145 | 2; 5; 1; 159 | 2; 5; 0; 155 | 2; 7; 2; 161 | 2; 5; 3; 141 |
| **3.** graph_list_instances a note: median; largest; notes with none; in all | 0; 3; 42; 39 | 0; 3; 40; 38 | 0; 3; 49; 25 | 0; 3; 49; 26 | 0; 3; 50; 23 | 0; 4; 50; 25 | 1; 3; 32; 48 | 0; 4; 40; 46 | 0; 2; 41; 32 | 0; 4; 37; 44 |
| **3.** graph_get_instance a note: median; largest; notes with none; in all | 0; 6; 60; 19 | 0; 4; 53; 26 | 0; 3; 53; 22 | 0; 5; 50; 31 | 0; 5; 52; 30 | 0; 4; 51; 30 | 0; 5; 40; 48 | 0; 5; 40; 44 | 0; 4; 39; 48 | 0; 4; 40; 55 |
| Notes with none of the three calls | 1 | 3 | 1 | 1 | 3 | 0 | 0 | 0 | 0 | 0 |
| New nodes made with no search for that name before it | 5 of 58 | 4 of 59 | 3 of 51 | 7 of 62 | 9 of 59 | 3 of 54 | 7 of 69 | 8 of 65 | 4 of 70 | 9 of 56 |
| **4.** Pool a note: median; largest | 69; 104 | 69; 104 | 64; 97 | 68; 107 | 70; 105 | 66; 100 | 73; 114 | 69; 110 | 74; 115 | 69; 102 |
| Pool, median by thirds | 59 / 69 / 91 | 58 / 69 / 92 | 58 / 66 / 82 | 59 / 71 / 89 | 58 / 72 / 88 | 58 / 66 / 85 | 58 / 73 / 99 | 58 / 69 / 93 | 60 / 72 / 98 | 60 / 72 / 87 |
| Example instances shown a note: median; largest | 10; 10 | 9; 10 | 9; 10 | 10; 10 | 10; 10 | 10; 10 | 10; 10 | 10; 10 | 10; 10 | 9; 10 |
| Worker's first message, characters, median by thirds | 5872 / 4513 / 5337 | 5884 / 5071 / 5538 | 6107 / 4668 / 5364 | 6195 / 4803 / 5638 | 5995 / 5065 / 5724 | 6097 / 4550 / 5265 | 6083 / 5244 / 5833 | 6328 / 5119 / 5820 | 6223 / 4843 / 5404 | 6139 / 4967 / 5641 |
| Worker turns a note: median; largest | 4; 6 | 4; 6 | 4; 8 | 4; 7 | 4; 9 | 4; 9 | 5; 12 | 5; 11 | 5; 9 | 5; 8 |
| Worker turns, median by thirds | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 5 / 4 | 5 / 5 / 4 | 5 / 5 / 4 | 5 / 5 / 4 | 5 / 5 / 5 | 4 / 5 / 4 |
| Worker input tokens a note, summed over its requests: median; largest | 25809; 121517 | 26071; 84082 | 30694; 76253 | 28261; 90977 | 33401; 105212 | 33510; 95041 | 39340; 201954 | 38098; 106068 | 49623; 193916 | 41245; 118764 |
| the same, median by thirds | 23119 / 32967 / 20843 | 23214 / 33319 / 19443 | 28440 / 33117 / 34017 | 25475 / 39171 / 29904 | 29734 / 40108 / 31378 | 32685 / 35290 / 33940 | 43323 / 51271 / 32329 | 39979 / 42492 / 34958 | 41291 / 52234 / 49281 | 38076 / 45671 / 45191 |
| Largest single worker request a note, input tokens: median; largest | 9035; 25106 | 8210; 25128 | 8654; 25765 | 8413; 23811 | 9511; 27039 | 9327; 22028 | 11008; 29065 | 10803; 27824 | 12971; 139039 | 11941; 25624 |
| the same, median by thirds | 7467 / 12137 / 7156 | 7867 / 11175 / 7023 | 7708 / 8853 / 10310 | 7617 / 11366 / 7913 | 9400 / 9338 / 9806 | 8382 / 9480 / 9830 | 12333 / 11893 / 9244 | 10353 / 11932 / 10001 | 12935 / 13680 / 12796 | 11546 / 11128 / 12619 |
| Seconds a note, descent: mean (median) | 0.8 (0.8) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 39.1 (35) | 30.9 (25.7) | 31.4 (26.4) | 36.7 (29.5) | 32.9 (27.2) | 23.5 (18.5) | 39.7 (35.6) | 33.3 (25.4) | 58.5 (46.8) | 37.1 (27.8) |
| Seconds a note, flagging: mean (median) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.2 (0.3) | 0.1 (0) | 0.1 (0) |
| Seconds a note, caller: mean (median) | 19.9 (11.7) | 21.5 (8.6) | 20.8 (11.7) | 14.7 (7.6) | 23 (8.8) | 13.3 (9.1) | 18.2 (10.8) | 15.8 (11.3) | 19.4 (10.1) | 16 (9.9) |
| Seconds a note, whole note: mean (median) | 59.9 (44.2) | 53.4 (42.8) | 53 (39.6) | 52.3 (40.7) | 56.8 (41) | 37.6 (29.3) | 58.8 (48.4) | 49.9 (37.9) | 78.7 (59) | 54 (44) |
| Seconds a note, Jev ranking (inside the worker's): mean (median) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Seconds a note, the worker without the ranking: mean (median) | 39.1 (35) | 30.9 (25.7) | 31.4 (26.4) | 36.7 (29.5) | 32.9 (27.2) | 23.5 (18.5) | 39.7 (35.6) | 33.3 (25.4) | 58.5 (46.8) | 37.1 (27.8) |
| Jev ranking calls a note; searches whose ranking failed | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker requests that failed (for length or otherwise) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| **5.** New nodes with a row: right oracle / a wrong one only / none | 6 / 0 / 2 of 8 | 7 / 0 / 1 of 8 | 6 / 0 / 1 of 7 | 6 / 0 / 2 of 8 | 8 / 0 / 2 of 10 | 6 / 0 / 1 of 7 | 5 / 0 / 2 of 7 | 7 / 0 / 1 of 8 | 6 / 0 / 1 of 7 | 7 / 0 / 2 of 9 |
| **6.** Worker calls refused by code; malformed; out of turns | 14; 0; 0 | 12; 0; 0 | 19; 0; 0 | 20; 0; 0 | 18; 0; 0 | 22; 0; 0 | 32; 0; 0 | 22; 1; 0 | 34; 2; 0 | 41; 2; 0 |
| Notes where the worker made no call | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Spend: Jev reported (of it the ranking); GLM at list price | $0.0294 ($0); $0.1766 | $0.0294 ($0); $0.1583 | $0.0288 ($0); $0.1767 | $0.0295 ($0); $0.1779 | $0.029 ($0); $0.1857 | $0.0293 ($0); $0.1905 | $0.0296 ($0); $0.2282 | $0.0302 ($0); $0.2229 | $0.0304 ($0); $0.2657 | $0.0293 ($0); $0.2348 |
| **B.** Re-flagged (matched, no oracle): scored; got a flag; with a row: right / wrong | 5; 0; 0 / 0 of 0 | 3; 0; 0 / 0 of 0 | 3; 0; 0 / 0 of 0 | 5; 0; 0 / 0 of 0 | 4; 0; 0 / 0 of 0 | 5; 0; 0 / 0 of 0 | 5; 1; 0 / 0 of 0 | 9; 1; 0 / 0 of 0 | 10; 2; 0 / 0 of 0 | 7; 0; 0 / 0 of 0 |
| Worker's nodes with a row still unflagged at the end | 2 | 1 | 1 | 2 | 2 | 1 | 2 | 1 | 0 | 2 |
| **C.** Relationships listed in the reply a note: median; largest; notes with one | 2; 10; 42 | 2; 10; 47 | 2; 10; 44 | 2; 11; 44 | 2; 12; 43 | 2; 10; 46 | 2; 14; 53 | 2; 20; 52 | 2; 12; 53 | 2; 12; 47 |
| Caller: source rows changed; receipts posted; reads handed back | 21; 22; 0 | 16; 16; 0 | 18; 18; 0 | 18; 18; 0 | 21; 21; 0 | 19; 20; 0 | 15; 15; 0 | 21; 21; 0 | 24; 24; 0 | 22; 22; 0 |
| Caller calls refused: on the sources; on the graph | 8; 0 | 12; 0 | 13; 0 | 9; 0 | 13; 0 | 16; 0 | 16; 0 | 15; 0 | 14; 0 | 16; 0 |
| Caller tool calls; GLM calls a note for the caller | 196; 2.9 | 163; 2.5 | 220; 3 | 164; 2.6 | 185; 2.7 | 196; 3 | 199; 2.8 | 197; 2.9 | 210; 3 | 213; 2.9 |
| **D.** Hand-backs refused by the key check; judged right | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker's nodes tied to a key that is no row or a row of another class; wrong-row links from them | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| **E.** Same name: links marked; settled (moved); settled to the expected row; unsettled with the right link | - | - | - | - | - | - | - | - | - | - |
| Diep (NGUD) expected links: right / to the other Diep Nguyen (NGDT), of | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 5 / 0 of 6 | 6 / 0 of 6 |

## Round four's measures, counted the same way

| | nocap-1 | nocap-2 | combo-1 | combo-2 | A-1 | A-2 | B-1 | B-2 | C-1 | C-2 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Tree; evidence rule applied | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one |
| Expected links made, of 82 | 68 | 68 | 68 | 67 | 64 | 67 | 68 | 67 | 64 | 67 |
| of them the name-only expectations met, of the five | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 4 of 5 | 4 of 5 | 4 of 5 |
| Links to a wrong row; two nodes for one row | 2; 1 | 2; 1 | 2; 0 | 2; 2 | 2; 3 | 2; 1 | 2; 1 | 2; 1 | 2; 0 | 2; 2 |
| Nodes made; unwanted; unlabelled | 58; 19; 20 | 59; 15; 25 | 51; 11; 21 | 62; 17; 27 | 64; 20; 25 | 57; 16; 23 | 75; 17; 40 | 70; 17; 33 | 73; 18; 36 | 60; 19; 22 |
| New nodes with a row: flagged to the right oracle / to a wrong one only / to none | 6 / 0 / 2 of 8 | 7 / 0 / 1 of 8 | 6 / 0 / 1 of 7 | 6 / 0 / 2 of 8 | 8 / 0 / 2 of 10 | 6 / 0 / 1 of 7 | 5 / 0 / 2 of 7 | 7 / 0 / 1 of 8 | 6 / 0 / 1 of 7 | 7 / 0 / 2 of 9 |
| the same, decided by class evidence | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| the same, decided by the score | 0 / 0 / 2 | 0 / 0 / 1 | 0 / 0 / 1 | 0 / 0 / 2 | 0 / 0 / 2 | 0 / 0 / 1 | 0 / 0 / 2 | 1 / 0 / 1 | 0 / 0 / 1 | 0 / 0 / 2 |
| the same, decided by the class node (one oracle, by code) | 6 / 0 / 0 | 7 / 0 / 0 | 6 / 0 / 0 | 6 / 0 / 0 | 8 / 0 / 0 | 6 / 0 / 0 | 5 / 0 / 0 | 6 / 0 / 0 | 6 / 0 / 0 | 7 / 0 / 0 |
| the same, decided by the class node's oracles and the score (several oracles) | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Wrong-oracle relationships on those nodes; right with a wrong one too | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Jev scoring calls a note the applied setting needed; made in all (the rest are for the other setting) | 1.9; 1.9 | 1.7; 1.7 | 1.3; 1.3 | 1.9; 1.9 | 1.5; 1.5 | 1.7; 1.7 | 1.9; 1.9 | 2.2; 2.2 | 2.3; 2.3 | 1.7; 1.7 |
| Paired: new nodes; class evidence pointing to more than one oracle; where the two settings differ | 58; 0; 0 | 59; 0; 0 | 51; 0; 0 | 62; 0; 0 | 59; 0; 0 | 54; 0; 0 | 69; 0; 0 | 65; 0; 0 | 70; 0; 0 | 56; 0; 0 |
| Paired, nodes with a row: exactly right under r3 / under one | 6 / 6 of 8 | 7 / 7 of 8 | 6 / 6 of 7 | 6 / 6 of 8 | 8 / 8 of 10 | 6 / 6 of 7 | 5 / 5 of 7 | 7 / 7 of 8 | 6 / 6 of 7 | 7 / 7 of 9 |
| Paired, nodes with a row where they differ: only r3 right / only one right / neither | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 |
| Nodes with a row under an accepted class | 0 of 55 | 0 of 55 | 0 of 54 | 0 of 55 | 0 of 57 | 0 of 54 | 0 of 54 | 0 of 55 | 0 of 54 | 0 of 56 |
| Nodes sitting at a root: all nodes; nodes with a row | 14 of 105; 0 of 55 | 14 of 106; 0 of 55 | 13 of 98; 0 of 54 | 19 of 109; 0 of 55 | 16 of 111; 0 of 57 | 16 of 104; 0 of 54 | 22 of 122; 0 of 54 | 20 of 117; 1 of 55 | 25 of 120; 0 of 54 | 18 of 107; 0 of 56 |
| Classes a node; nodes with more than one class | 1.01; 1 | 1.01; 1 | 1.01; 1 | 1.02; 2 | 1.01; 1 | 1.01; 1 | 1.01; 1 | 1.03; 4 | 1.02; 2 | 1.01; 1 |
| Candidate classes shown a note: median; largest | 14; 25 | 14; 25 | 14; 25 | 14; 25 | 14; 25 | 14; 24 | 14; 25 | 14; 25 | 14; 25 | 15; 25 |
| Candidate instances shown a note: median; largest | 69; 104 | 69; 104 | 64; 97 | 68; 107 | 70; 105 | 66; 100 | 73; 114 | 69; 110 | 74; 115 | 69; 102 |
| Candidate instances, median in the first / middle / last third of the notes | 59 / 69 / 91 | 58 / 69 / 92 | 58 / 66 / 82 | 59 / 71 / 89 | 58 / 72 / 88 | 58 / 66 / 85 | 58 / 73 / 99 | 58 / 69 / 93 | 60 / 72 / 98 | 60 / 72 / 87 |
| Worker input tokens a note: median; largest; mean | 25809; 121517; 30392 | 26071; 84082; 28303 | 30694; 76253; 32435 | 28261; 90977; 33867 | 33401; 105212; 36170 | 33510; 95041; 37590 | 39340; 201954; 48320 | 38098; 106068; 43396 | 49623; 193916; 49822 | 41245; 118764; 43953 |
| Worker input tokens, median in the first / middle / last third | 23119 / 32967 / 20843 | 23214 / 33319 / 19443 | 28440 / 33117 / 34017 | 25475 / 39171 / 29904 | 29734 / 40108 / 31378 | 32685 / 35290 / 33940 | 43323 / 51271 / 32329 | 39979 / 42492 / 34958 | 41291 / 52234 / 49281 | 38076 / 45671 / 45191 |
| Seconds a note, descent: mean (median) | 0.8 (0.8) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 39.1 (35) | 30.9 (25.7) | 31.4 (26.4) | 36.7 (29.5) | 32.9 (27.2) | 23.5 (18.5) | 39.7 (35.6) | 33.3 (25.4) | 58.5 (46.8) | 37.1 (27.8) |
| Seconds a note, flagging: mean (median) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.2 (0.3) | 0.1 (0) | 0.1 (0) |
| Seconds a note, caller: mean (median) | 19.9 (11.7) | 21.5 (8.6) | 20.8 (11.7) | 14.7 (7.6) | 23 (8.8) | 13.3 (9.1) | 18.2 (10.8) | 15.8 (11.3) | 19.4 (10.1) | 16 (9.9) |
| Seconds a note, whole note: mean (median) | 59.9 (44.2) | 53.4 (42.8) | 53 (39.6) | 52.3 (40.7) | 56.8 (41) | 37.6 (29.3) | 58.8 (48.4) | 49.9 (37.9) | 78.7 (59) | 54 (44) |
| Worker calls the code refused; malformed; out of turns | 14; 0; 0 | 12; 0; 0 | 19; 0; 0 | 20; 0; 0 | 18; 0; 0 | 22; 0; 0 | 32; 0; 0 | 22; 1; 0 | 34; 2; 1 | 41; 2; 0 |
| Notes where the worker made no call | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Caller calls refused: on the sources; on the graph | 8; 0 | 12; 0 | 13; 0 | 9; 0 | 13; 0 | 16; 0 | 16; 0 | 15; 0 | 14; 0 | 16; 0 |
| Receipts posted; keys set by a receipt; unattached at the end | 22; 0; 3 | 16; 0; 0 | 18; 0; 0 | 18; 0; 0 | 21; 0; 0 | 20; 0; 3 | 15; 0; 2 | 21; 0; 4 | 24; 0; 1 | 22; 0; 2 |
| Relationships between instances stated | 88 | 87 | 83 | 90 | 92 | 89 | 137 | 136 | 140 | 114 |

## Every measure of the earlier rounds, counted the same way

Hand rulings behind the labels and the "names the row" counts: 67 (57 from the lazy probe, 10 written for this probe before any run). A link itself is counted by resolved key alone.

| | nocap-1 | nocap-2 | combo-1 | combo-2 | A-1 | A-2 | B-1 | B-2 | C-1 | C-2 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Records; run finished | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes |
| Expected links made (by resolved key) | 68 of 82 | 68 of 82 | 68 of 82 | 67 of 82 | 64 of 82 | 67 of 82 | 68 of 82 | 67 of 82 | 64 of 82 | 67 of 82 |
| the first 22 notes | 21 of 31 | 21 of 31 | 21 of 31 | 21 of 31 | 20 of 31 | 21 of 31 | 21 of 31 | 21 of 31 | 20 of 31 | 21 of 31 |
| of them resting on a relationship a signal made, not the scoring (an addition) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| of them resting on a key that came from a write receipt | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Expected links with the right oracle relationship, the node naming the row, and no resolved key | 8 | 8 | 8 | 7 | 10 | 9 | 7 | 8 | 9 | 8 |
| Expected links whose node names the row but has no relationship to the right oracle | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Expected links whose node names more than one row | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| Expected links missing altogether | 4 | 4 | 4 | 6 | 6 | 4 | 5 | 5 | 7 | 5 |
| Links to a wrong row | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| Links the key forbids | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Nodes made; merged on identity; at the end | 58; 0; 105 | 59; 0; 106 | 51; 0; 98 | 62; 0; 109 | 64; 0; 111 | 57; 0; 104 | 75; 0; 122 | 70; 0; 117 | 73; 0; 120 | 60; 0; 107 |
| At the end: with a resolved key / likely only / no relationship to an oracle | 47 / 28 / 30 | 47 / 30 / 29 | 47 / 28 / 23 | 47 / 32 / 30 | 47 / 34 / 30 | 47 / 27 / 30 | 47 / 37 / 38 | 47 / 36 / 34 | 47 / 35 / 38 | 47 / 31 / 29 |
| By label: has a row / valid without one / unwanted / names more than one row / unlabelled | 7 / 11 / 19 / 1 / 20 | 7 / 11 / 15 / 1 / 25 | 7 / 11 / 11 / 1 / 21 | 6 / 11 / 17 / 1 / 27 | 7 / 11 / 20 / 1 / 25 | 6 / 11 / 16 / 1 / 23 | 6 / 11 / 17 / 1 / 40 | 7 / 11 / 17 / 2 / 33 | 7 / 11 / 18 / 1 / 36 | 7 / 11 / 19 / 1 / 22 |
| Two nodes for one row (by key or by name) | 1 | 1 | 0 | 2 | 3 | 1 | 1 | 1 | 0 | 2 |
| Two nodes with one resolved key | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Resolved keys that are no row; key and name disagree; key shares no word with the name | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 |
| Deepest-class violations rejected; nodes with more than one class | 0; 1 | 0; 1 | 0; 1 | 0; 2 | 0; 1 | 0; 1 | 0; 1 | 0; 4 | 0; 2 | 0; 1 |
| Nodes that have a row: at the class of their row (or its grown counterpart) / under a grown subclass of it / at a class above it / under another class | 50 / 2 / 0 / 3 | 51 / 2 / 0 / 2 | 50 / 2 / 0 / 2 | 52 / 1 / 0 / 2 | 53 / 1 / 0 / 3 | 50 / 2 / 0 / 2 | 50 / 2 / 0 / 2 | 50 / 2 / 0 / 3 | 50 / 2 / 0 / 2 | 51 / 2 / 0 / 3 |
| Relationships between instances stated; refused; notes that state one; distinct pairs | 88; 14; 43; 84 | 87; 12; 48; 85 | 83; 7; 45; 79 | 90; 10; 45; 86 | 92; 10; 49; 85 | 89; 11; 54; 82 | 137; 17; 66; 122 | 136; 9; 62; 125 | 140; 19; 64; 128 | 114; 17; 58; 101 |
| Distinct phrases; dependencies | 68; 11 | 70; 17 | 67; 11 | 73; 13 | 71; 23 | 74; 11 | 106; 20 | 113; 22 | 114; 20 | 92; 15 |
| Both ends have a resolved key: agrees with the source (of those, through a third table) / contradicts it / its column is empty / a third table could hold it and has no such row / the source cannot hold it | 6 (1) / 0 / 1 / 7 / 5 of 19 | 6 (2) / 0 / 1 / 10 / 4 of 21 | 7 (1) / 0 / 0 / 8 / 5 of 20 | 6 (0) / 0 / 0 / 9 / 4 of 19 | 6 (2) / 0 / 0 / 10 / 2 of 18 | 5 (1) / 0 / 0 / 9 / 5 of 19 | 8 (3) / 0 / 0 / 10 / 4 of 22 | 5 (1) / 0 / 0 / 10 / 5 of 20 | 6 (1) / 0 / 1 / 9 / 4 of 20 | 7 (1) / 0 / 1 / 11 / 4 of 23 |
| Relationships not judged (an end has no resolved key); with an unwanted node at an end | 69; 20 | 66; 20 | 63; 14 | 71; 20 | 74; 26 | 70; 23 | 115; 21 | 116; 24 | 120; 27 | 91; 26 |
| Sideways hop: instances brought in; notes with one; used by the worker; notes where one was used | 404; 30; 0; 0 | 371; 29; 0; 0 | 351; 28; 0; 0 | 354; 29; 0; 0 | 425; 29; 0; 0 | 374; 29; 0; 0 | 480; 29; 0; 0 | 406; 28; 0; 0 | 479; 28; 0; 0 | 399; 28; 0; 0 |
| Subclass requests; admitted / use an existing class / refused by the agent / refused by code (of those, the name was already a class) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) |
| Instances moved down on admission | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Classes at the start; at the end; deepest level | 27; 27; 3 | 27; 27; 3 | 27; 27; 3 | 27; 27; 3 | 27; 27; 3 | 27; 27; 3 | 27; 27; 3 | 27; 27; 3 | 27; 27; 3 | 27; 27; 3 |
| Grown classes with one instance or none; all classes with one instance or none | 0 of 0; 6 | 0 of 0; 8 | 0 of 0; 9 | 0 of 0; 7 | 0 of 0; 7 | 0 of 0; 7 | 0 of 0; 7 | 0 of 0; 8 | 0 of 0; 8 | 0 of 0; 9 |
| Hand classes with a grown counterpart; grown classes with no counterpart; hand classes with two or more | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 |
| Descent: classes reached a note (mean) | 14 | 14.2 | 14.1 | 14.1 | 14 | 14.1 | 14.1 | 14.2 | 14.1 | 14.1 |
| Keys from a read signal; from a write receipt | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Oracle scoring: new nodes; scorings skipped (node matched an existing instance) | 58; 98 | 59; 93 | 51; 93 | 62; 93 | 59; 88 | 54; 98 | 69; 103 | 65; 110 | 70; 109 | 56; 103 |
| New nodes decided by class evidence (no call) / by the decision model | 0 / 37 | 0 / 36 | 0 / 27 | 0 / 38 | 0 / 31 | 0 / 34 | 0 / 39 | 0 / 41 | 0 / 43 | 0 / 32 |
| Oracle relationships by maker: class evidence / the decision model / a signal (an addition) | 0 / 7 / 0 | 0 / 7 / 0 | 0 / 4 / 0 | 0 / 8 / 0 | 0 / 6 / 0 | 0 / 7 / 0 | 0 / 7 / 0 | 0 / 12 / 0 | 0 / 8 / 0 | 0 / 7 / 0 |
| New nodes with no row that got related: valid without a row / unwanted | 10 of 11 / 8 of 18 | 11 of 11 / 7 of 14 | 11 of 11 / 3 of 11 | 11 of 11 / 5 of 15 | 11 of 11 / 7 of 17 | 11 of 11 / 7 of 15 | 11 of 11 / 7 of 16 | 11 of 11 / 8 of 16 | 11 of 11 / 7 of 18 | 11 of 11 / 8 of 17 |
| Decision-model scoring calls a note | 1.9 | 1.7 | 1.3 | 1.9 | 1.5 | 1.7 | 1.9 | 2.2 | 2.3 | 1.7 |
| New nodes that have a row: the right oracle related / not related | 6 / 2 of 8 | 7 / 1 of 8 | 6 / 1 of 7 | 6 / 2 of 8 | 8 / 2 of 10 | 6 / 1 of 7 | 5 / 2 of 7 | 7 / 1 of 8 | 6 / 1 of 7 | 7 / 2 of 9 |
| of those, tied to their row by the caller afterwards: the related / the not related | 0 of 6 / 0 of 2 | 0 of 7 / 0 of 1 | 0 of 6 / 0 of 1 | 0 of 6 / 0 of 2 | 0 of 8 / 0 of 2 | 0 of 6 / 0 of 1 | 0 of 5 / 0 of 2 | 0 of 7 / 0 of 1 | 0 of 6 / 0 of 1 | 0 of 7 / 0 of 2 |
| Wrong-oracle relationships made on those nodes | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| New nodes with no row (valid or unwanted): none related / some related | 11 / 18 of 29 | 7 / 18 of 25 | 8 / 14 of 22 | 10 / 16 of 26 | 10 / 18 of 28 | 8 / 18 of 26 | 9 / 18 of 27 | 8 / 19 of 27 | 11 / 18 of 29 | 9 / 19 of 28 |
| New nodes whose label is unknown (unlabelled or ambiguous name) | 21 | 26 | 22 | 28 | 21 | 21 | 35 | 30 | 34 | 19 |
| Stored views; return exactly the row their key names when run again | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Stored views that do not: not a call as stored (of which the text filters on the key) / more rows, the keyed row among them / no row with the key / other | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 |
| Stored views with no filter (whole-table reads); with a filter and still not exactly their row | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Nodes that have a row; with a stored view; of those, no stored example in the reply | 55; 0; 0 | 55; 0; 0 | 54; 0; 0 | 55; 0; 0 | 57; 0; 0 | 54; 0; 0 | 54; 0; 0 | 55; 0; 0 | 54; 0; 0 | 56; 0; 0 |
| A stored view run again by a later caller; the same view handed back again | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Classes with two or more views; whose views differ only in the key | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Write receipts posted; attached at once; attached later; unattached at the end | 22; 19; 0; 3 | 16; 16; 0; 0 | 18; 18; 0; 0 | 18; 18; 0; 0 | 21; 21; 0; 0 | 20; 17; 0; 3 | 15; 14; 0; 2 | 21; 18; 0; 4 | 24; 23; 0; 1 | 22; 20; 0; 2 |
| Receipts filed by the node argument / by key at once / by key later / unattached at the end | 19 / 0 / 0 / 3 | 16 / 0 / 0 / 0 | 17 / 1 / 0 / 0 | 18 / 0 / 0 / 0 | 21 / 0 / 0 / 0 | 16 / 1 / 0 / 3 | 14 / 0 / 0 / 2 | 18 / 0 / 0 / 4 | 23 / 0 / 0 / 1 | 19 / 1 / 0 / 2 |
| Receipts filed on a named node: a row of the node's own class (of those, the node is tied to that row) / a row of another class | 9 (2) / 10 | 8 (4) / 8 | 9 (2) / 8 | 12 (3) / 6 | 12 (2) / 9 | 7 (3) / 9 | 8 (2) / 6 | 8 (3) / 10 | 14 (4) / 9 | 9 (4) / 10 |
| A row of another class: no node stands for the row / its node is related to the named node / its node is not related | 9 / 1 / 0 | 8 / 0 / 0 | 8 / 0 / 0 | 6 / 0 / 0 | 9 / 0 / 0 | 8 / 1 / 0 | 6 / 0 / 0 | 9 / 1 / 0 | 9 / 0 / 0 | 10 / 0 / 0 |
| Reads handed back and refused because the node already had another key | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Created rows: receipts; named a node; filed by key; unattached when posted | 10; 10; 0; 0 | 8; 8; 0; 0 | 9; 9; 0; 0 | 8; 8; 0; 0 | 10; 10; 0; 0 | 9; 8; 0; 1 | 7; 7; 0; 0 | 9; 9; 0; 0 | 10; 10; 0; 0 | 10; 9; 0; 1 |
| Updated rows: receipts; named a node; filed by key; unattached when posted | 12; 9; 0; 3 | 8; 8; 0; 0 | 9; 8; 1; 0 | 10; 10; 0; 0 | 11; 11; 0; 0 | 11; 8; 1; 2 | 8; 7; 0; 1 | 12; 9; 0; 3 | 14; 13; 0; 1 | 12; 10; 1; 1 |
| Write calls naming a node, refused ones included: create / update | 13 of 13 / 9 of 15 | 13 of 14 / 9 of 10 | 19 of 19 / 8 of 10 | 14 of 14 / 11 of 13 | 18 of 18 / 15 of 15 | 15 of 19 / 11 of 15 | 14 of 15 / 8 of 9 | 14 of 14 / 10 of 14 | 20 of 20 / 13 of 14 | 18 of 20 / 11 of 14 |
| Reads that worked; read signals handed back | 92; 0 | 75; 0 | 108; 0 | 83; 0 | 86; 0 | 87; 0 | 95; 0 | 100; 0 | 94; 0 | 99; 0 |
| Records with a working read; of them with a read signal handed back | 34; 0 | 30; 0 | 38; 0 | 34; 0 | 32; 0 | 38; 0 | 35; 0 | 38; 0 | 33; 0 | 39; 0 |
| Not-found notes (an addition) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Relationships made by a signal (an addition); by a score | 0; 7 | 0; 7 | 0; 4 | 0; 8 | 0; 6 | 0; 7 | 0; 7 | 0; 12 | 0; 8 | 0; 7 |
| New nodes the scoring related: got a read signal / a receipt only / a not-found note / nothing (the caller never came back) | 0 / 16 / 0 / 59 of 75 | 0 / 15 / 0 / 62 of 77 | 0 / 17 / 0 / 58 of 75 | 0 / 16 / 0 / 63 of 79 | 0 / 19 / 0 / 62 of 81 | 0 / 15 / 0 / 59 of 74 | 0 / 14 / 0 / 70 of 84 | 0 / 13 / 0 / 70 of 83 | 0 / 18 / 0 / 64 of 82 | 0 / 18 / 0 / 60 of 78 |
| Source rows changed | 21 | 16 | 18 | 18 | 21 | 19 | 15 | 21 | 24 | 22 |
| matching a labelled source piece (with extra columns) | 7 (1) | 7 (1) | 7 (1) | 7 (2) | 7 (2) | 7 (2) | 7 (1) | 6 (1) | 7 (1) | 7 (1) |
| on a row or table the key says must not change | 3 | 0 | 2 | 3 | 3 | 0 | 1 | 1 | 1 | 1 |
| the wrong row of a labelled table | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| with no label for it | 11 | 9 | 9 | 8 | 11 | 12 | 7 | 14 | 16 | 14 |
| Labelled source pieces not written | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 6 | 5 | 5 |
| Descent: records with every expected class reached | 48 of 52 | 48 of 52 | 47 of 52 | 47 of 52 | 48 of 52 | 48 of 52 | 48 of 52 | 49 of 52 | 47 of 52 | 48 of 52 |
| Decision-model calls a record (descent + oracle scoring) | 22.5 (20.6 + 1.9) | 22.5 (20.8 + 1.7) | 22.1 (20.8 + 1.3) | 22.5 (20.6 + 1.9) | 22.2 (20.7 + 1.5) | 22.4 (20.7 + 1.7) | 22.6 (20.7 + 1.9) | 23 (20.8 + 2.2) | 23.1 (20.8 + 2.3) | 22.4 (20.7 + 1.7) |
| Decision-model cost; descent wall ms; oracle scoring wall ms | $0.0294; 802; 222 | $0.0294; 748; 207 | $0.0288; 721; 181 | $0.0295; 712; 208 | $0.029; 675; 178 | $0.0292; 665; 201 | $0.0296; 692; 193 | $0.0302; 679; 214 | $0.0304; 686; 193 | $0.0293; 665; 192 |
| GLM calls a record (worker + admitting agent + caller) | 6.6 (3.7 + 0 + 2.9) | 6.3 (3.8 + 0 + 2.5) | 7.4 (4.4 + 0 + 3) | 7 (4.4 + 0 + 2.6) | 7 (4.4 + 0 + 2.7) | 7.6 (4.6 + 0 + 3) | 7.9 (5.1 + 0 + 2.8) | 7.8 (4.9 + 0 + 2.9) | 7.9 (4.9 + 0 + 3) | 7.6 (4.7 + 0 + 2.9) |
| Admitting agent: calls; asked again; no usable answer; tokens in / out | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 |
| Worker tokens in / out; caller tokens in / out | 2066651 / 431741; 1135141 / 191356 | 1924616 / 379376; 962071 / 171093 | 2205569 / 346745; 1191645 / 178095 | 2302944 / 376047; 1059403 / 181487 | 2459572 / 371663; 1056944 / 207474 | 2556087 / 348957; 1189502 / 174790 | 3285730 / 458493; 1131446 / 204354 | 2950946 / 551319; 1146699 / 206757 | 3387879 / 851654; 1195226 / 205053 | 2988786 / 682588; 1152179 / 204759 |
| Worker: tool calls; refused by the graph; malformed; out of turns | 598; 14; 0; 0 | 565; 12; 0; 0 | 739; 19; 0; 0 | 788; 20; 0; 0 | 739; 18; 0; 0 | 759; 22; 0; 0 | 1001; 32; 0; 0 | 971; 22; 1; 0 | 966; 34; 2; 1 | 878; 41; 2; 0 |
| Caller, on the sources: calls; refused; of those another oracle's table | 196; 8 (4.1%); 0 | 163; 12 (7.4%); 0 | 220; 13 (5.9%); 0 | 164; 9 (5.5%); 0 | 185; 13 (7%); 0 | 196; 16 (8.2%); 0 | 199; 16 (8%); 0 | 197; 15 (7.6%); 1 | 210; 14 (6.7%); 0 | 213; 16 (7.5%); 0 |
| Caller, on the graph: calls; refused; malformed; out of turns | 0; 0; 0; 0 | 0; 0; 0; 1 | 0; 0; 0; 0 | 0; 0; 0; 1 | 0; 0; 0; 0 | 0; 0; 0; 0 | 0; 0; 0; 1 | 0; 0; 0; 0 | 0; 0; 0; 0 | 0; 0; 0; 2 |
| GLM tokens in / out; cost at list price | 3201792 / 623097; $0.1766 | 2886687 / 550469; $0.1583 | 3397214 / 524840; $0.1767 | 3362347 / 557534; $0.1779 | 3516516 / 579137; $0.1857 | 3745589 / 523747; $0.1905 | 4417176 / 662847; $0.2282 | 4097645 / 758076; $0.2229 | 4583105 / 1056707; $0.2657 | 4140965 / 887347; $0.2348 |
| Seconds a record; minutes | 59.9; 67.9 | 53.4; 60.5 | 53; 60.1 | 52.3; 59.2 | 56.8; 64.3 | 37.6; 42.6 | 58.8; 66.6 | 49.9; 56.6 | 78.7; 89.2 | 54; 61.2 |
| Sections related to nothing; graph rules found broken | 2; 0 | 3; 0 | 4; 0 | 2; 0 | 1; 0 | 2; 0 | 2; 0 | 1; 0 | 3; 0 | 1; 0 |

## nocap-1

New nodes made with no search for that name before it (5):

- ux-note 13: "3260356" (searched for "Alexander", "inspect", "Exatron", "EPP-D98-1-A")
- ux-aa05: "beeper" (searched for "forklift", "Toyota", "dock")
- ux-ac13: "C2" (searched for "Brightline", "titanium bar", "Rack", "C1")
- ux-ag03: "new order" (searched for "Exatron", "3260410", "floater")
- ux-ai06: "the hours by Monday noon" (searched for "overtime", "payroll")

Expected links to an existing node, (a), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i93 "3260455"): not linked

Expected links to an existing node, (b), not linked (2):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "the aluminum"): not linked; searches: "Brightline", "titanium bar", "Rack", "C1"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade", "band saw", "pin gage", "titanium"

Expected links to an existing node, (c), not linked (0):

- none

Where the recurring names landed (15):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "coolant concentration" under problem (unlabelled)
- "CNC 2 warm-up problem" under problem (has a row)
- "run CNC 2 at reduced speed until then" under decision (unlabelled)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "brightline price hold" under commitment (unwanted)
- "Tomas strained his back lifting a bundle" under event (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under temporary worker, employee (valid without a row)
- "Kayla's temp assignment is extended through January" under decision (unlabelled)
- "Corvane Medical" under company (valid without a row)

Re-flagged nodes (5):

- ux-aa07 "HR" (department): none by score; true no row
- ux-ad15 "Rack C" (storage place): none by score; true no row
- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row
- ux-ak06 "payroll" (department): none by score; true no row

Worker's nodes with a row still unflagged at the end (2):

- "Dock" (storage place; work_center:shipping)
- "Brightline's PO" (customer purchase order; sales_order:51036)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (1):

- "Dock" i68 (work_center:shipping) after i10 (seeded)

Links to a seeded node the key does not expect (23):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- marker-5: "SAW" (work_center:saw)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-z05: "SHIPPING" (work_center:shipping)
- ux-ac13: "Brightline Medical" (customer:brightline)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj09: "FL-TOYOTA" (equipment:fl-toyota)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq07: "SAW-BLADE" (equipment:saw-blade)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (58):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in employee (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron backlog" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota" (1 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (9 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (6 matches): plain rank 5, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (9 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (4 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (4 matches): plain rank 3, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ag03 mssql:dbo_Customer:EXATRON: search "Exatron" (3 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (3 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "STAFFMRK" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" (1 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (2 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (2 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 14

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (2):

- ux-aa05 "Dock" (storage place): flagged none by score; true production; scores production 0.28, people 0.05, trade 0.05; evidence production 0, people 0, trade 0
- ux-al04 "Brightline's PO" (customer purchase order): flagged none by score; true trade; scores people 0.03, production 0.09, trade 0.31; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (55):

- "CNC 1" is under work center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under work center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under work center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under work center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under work center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under work center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under work center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under work center; its row work_center:inspect-2 wants Work Center
- "SAW" is under work center; its row work_center:saw wants Work Center
- "SHIPPING" is under work center; its row work_center:shipping wants Work Center
- "Blaser" is under vendor; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under vendor; its row vendor:hangster wants Vendor
- "HILL" is under vendor; its row vendor:hill wants Vendor
- "Hyd-Mech" is under vendor; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under vendor; its row vendor:johnh wants Vendor
- "Master Fluid" is under vendor; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under vendor; its row vendor:metalsup wants Vendor
- "Staffmark" is under vendor; its row vendor:staffmrk wants Vendor
- "Aetrium" is under customer; its row customer:aetrium wants Customer
- "Brightline Medical" is under customer; its row customer:brightline wants Customer
- "BSE" is under customer; its row customer:bse wants Customer
- "Cohu" is under customer; its row customer:cohu-ca wants Customer
- "Exatron" is under customer; its row customer:exatron wants Customer
- "Montana Instruments" is under customer; its row customer:montana wants Customer
- "Toro" is under customer; its row customer:toro wants Customer
- "Alexander Ruiz" is under employee; its row employee:alexr wants Employee
- "John Fraley" is under employee; its row employee:fraj wants Employee
- "Karl Moberg" is under employee; its row employee:karlm wants Employee
- "Brian Lowe" is under employee; its row employee:lowb wants Employee
- "Lucas Petit" is under employee; its row employee:lucasp wants Employee
- "Diep Nguyen" is under employee; its row employee:ngdt wants Employee
- "Diep Nguyen" is under employee; its row employee:ngud wants Employee
- "Tomas Reyes" is under employee; its row employee:reyt wants Employee
- "Marisol Vega" is under employee; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "FL-HYSTER" is under equipment; its row equipment:fl-hyster wants Equipment
- "FL-TOYOTA" is under equipment; its row equipment:fl-toyota wants Equipment
- "GAGE-PIN-OLD" is under equipment; its row equipment:gage-pin-old wants Equipment
- "SAW-BLADE" is under equipment; its row equipment:saw-blade wants Equipment
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "3260356" is under production job; its row job:3260356 wants Job
- "3260372" is under certified job; its row job:3260372 wants Job
- "3260357" is under production job; its row job:3260357 wants Job
- "Dock" is under storage place; its row work_center:shipping wants Work Center
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "3260410" is under production job; its row job:3260410 wants Job
- "Brightline's PO" is under customer purchase order; its row sales_order:51036 wants Sales Order
- "job 3260455" is under certified job; its row job:3260455 wants Job

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 2, event 6, resource 5, decision 11, action 0, person 2, employee 11, temporary worker 2, company 2, customer 8, vendor 10, department 2, work center 10, equipment 7, material 3, part 6, storage place 4, order 0, sales order 2, purchase order 0, customer purchase order 2, production job 3, certified job 2, job step 0, work done 0, problem 5.

The class tree nocap-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - person: 2
        - employee: 11
        - temporary worker: 2
    - company: 2
        - customer: 8
        - vendor: 10
    - department: 2
- commitment: 2
    - order: 0
        - sales order: 2
        - purchase order: 0
        - customer purchase order: 2
    - production job: 3
        - certified job: 2
    - job step: 0
- event: 6
    - decision: 11
    - action: 0
        - work done: 0
    - problem: 5
- resource: 5
    - work center: 10
    - equipment: 7
    - material: 3
    - part: 6
    - storage place: 4

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (13):

- Organization
- Customer
- Vendor
- Employee
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment
- Material
- Work Center

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (1):

- "Kayla": temporary worker + employee

Nodes that have a row and sit under a grown subclass of its class (2):

- "3260372" is an instance of certified job; its row job:3260372 is of Job
- "job 3260455" is an instance of certified job; its row job:3260455 is of Job

Relationships between instances, each with how it stands against the source (88):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-4: "Traernax Lindqvist" [starts on] "second shift" -> not judged
- marker-4: "second shift" [runs] "CNC 3" -> not judged
- marker-4: "second shift" [runs] "CNC 5" -> not judged
- marker-4: "Grazzalt" [covers setups until trained] "Traernax Lindqvist" -> not judged
- marker-4: "second shift" [has setups covered by] "Grazzalt" -> not judged
- marker-5: "SAW-BLADE" [is the blade on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-5: "SAW-BLADE" [goes back to for resharpening] "Breskund"; "SAW-BLADE" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is for] "Exatron" -> not judged
- ux-note 13: "3260356" [makes] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants an earlier batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is for] "BSE" -> not judged
- ux-w05: "Lucas Petit" [is on overtime Saturday to clear the backlog for] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a customer purchase order from] "Toro" -> not judged
- ux-w11: "PO 4471" [is to be moved ahead of] "BSE" -> not judged
- ux-y02: "HILL" [invoiced the gage pins of] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is a job for] "Exatron" -> not judged
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "GAGE-PIN-OLD" [is on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "new HILL set" [is in use on] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [is supplied by] "HILL" -> not judged
- ux-z04: "GAGE-PIN-OLD" [is replaced by] "new HILL set" -> not judged
- ux-z05: "thanksgiving closure" [moves the shipping pickups at] "SHIPPING" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [was a near miss with] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [happened at] "Dock" -> not judged
- ux-aa05: "forklift near miss" [happened without the beeper] "beeper" -> not judged
- ux-aa05: "beeper" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "Diep Nguyen" [heard] "CNC 2 warm-up problem" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed by] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing" -> not judged
- ux-ab02: "run CNC 2 at reduced speed until then" [is a decision on] "CNC 2" -> not judged
- ux-ab02: "run CNC 2 at reduced speed until then" [holds until the arrival of] "Replacement bearing"; "run CNC 2 at reduced speed until then" depends on "Replacement bearing" -> not judged
- ux-ab05: "Exatron" [placed] "repeat order" -> not judged
- ux-ab05: "repeat order" [is for] "3260357" -> not judged
- ux-ab05: "3260357" [is for] "Exatron" -> not judged
- ux-ab05: "buy the 4140 bar before the December 1 price increase" [is a decision to buy] "4140-BAR-1.25" -> not judged
- ux-ab05: "buy the 4140 bar before the December 1 price increase" [is to be done before] "December 1 price increase" -> not judged
- ux-ac13: "TI-BAR-1" [is in] "C1" -> not judged
- ux-ac13: "Rack C" [is now split into] "C1" -> not judged
- ux-ac13: "Rack C" [is now split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is the titanium bar of] "Brightline Medical" (Material.Customer of TI-BAR-1 is empty) -> the column is empty
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep Nguyen" [says] "Tomas Reyes can run setups on his own from next Monday" -> not judged
- ux-ad03: "Tomas Reyes can run setups on his own from next Monday" [lets run setups on his own from next Monday] "Tomas Reyes" -> not judged
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-ae15: "With the new coolant the dosing changes to 6 percent instead of 5" [is the dosing change for] "the new coolant"; "With the new coolant the dosing changes to 6 percent instead of 5" depends on "the new coolant" -> not judged
- ux-af04: "There are no plans for layoffs" [is the response to layoff concerns after] "Exatron burr problem" -> not judged
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron" -> not judged
- ux-ag03: "Exatron" [placed] "new order" -> not judged
- ux-ag03: "new order" [is for] "3260410" -> not judged
- ux-ag03: "new order" [is for 500] "EPP-D98-2-B" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron" -> not judged
- ux-ag03: "3260410" [is for 500] "EPP-D98-2-B" -> not judged
- ux-ai04: "brightline price hold" [is a price hold promised by] "Brightline Medical" -> not judged
- ux-ai04: "brightline price hold" [holds only if the shop delivers] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-ai06: "payroll" [needs] "the hours by Monday noon"; "payroll" depends on "the hours by Monday noon" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "3260410" -> not judged
- ux-aj02: "Exatron" [will take partial shipments of] "new order" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA" -> not judged
- ux-ak03: "EPP-D98-2-B" [are shipped to] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-ak06: "Payroll switches to biweekly from January" [switches the pay schedule of] "payroll" -> not judged
- ux-al04: "Brightline Medical" [placed] "Brightline's PO" -> not judged
- ux-al04: "Brightline's PO" [is filled by] "job 3260455" -> not judged
- ux-al04: "Brightline's PO" [is for 2,000] "BL-BLANK-100" -> not judged
- ux-al04: "job 3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "job 3260455" [is for 2,000] "BL-BLANK-100" -> not judged
- ux-am02: "BL-BLANK-100" [run at about a 22 percent margin at 41 a piece for] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp from] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "Tomas strained his back lifting a bundle" [is a back injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on this week, instead of the saw, at] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week, working the deburr bench instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [raises the price charged to] "Exatron" -> not judged
- ux-ao04: "Kayla's temp assignment is extended through January" [extends the temp assignment of] "Kayla" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq10: "layoff plan" [waits on a drop in the volume from] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-as08: "the holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-au13: "the new mats" [are a big help at] "CNC 3" -> not judged

Phrases used (68):

- is for (5)
- waits on (4)
- is a problem on (4)
- is a job for (3)
- placed (3)
- runs (2)
- is now split into (2)
- holds (2)
- is for 500 (2)
- is for 2,000 (2)
- is quoted cheaper than (2)
- is the rehire's new record for the same person as (1)
- starts on (1)
- covers setups until trained (1)
- has setups covered by (1)
- is the blade on (1)
- goes back to for resharpening (1)
- makes (1)
- wants an earlier batch of (1)
- is checking material for (1)
- thinks the shop loses money on every bearing job for (1)
- is on overtime saturday to clear the backlog for (1)
- is a customer purchase order from (1)
- is to be moved ahead of (1)
- invoiced the gage pins of (1)
- is on (1)
- is in use on (1)
- is supplied by (1)
- is replaced by (1)
- moves the shipping pickups at (1)
- was a near miss with (1)
- happened at (1)
- happened without the beeper (1)
- covers shipping sign-off for (1)
- heard (1)
- is to be fixed by (1)
- is a decision on (1)
- holds until the arrival of (1)
- is a decision to buy (1)
- is to be done before (1)
- is in (1)
- is the titanium bar of (1)
- finished his first week on (1)
- says (1)
- lets run setups on his own from next monday (1)
- is the dosing change for (1)
- is the response to layoff concerns after (1)
- is a problem for (1)
- is a price hold promised by (1)
- holds only if the shop delivers (1)
- needs (1)
- moved the due date of (1)
- will take partial shipments of (1)
- are shipped to (1)
- switches the pay schedule of (1)
- is filled by (1)
- run at about a 22 percent margin at 41 a piece for (1)
- is a temp from (1)
- is a back injury to (1)
- is on this week, instead of the saw, at (1)
- is off this week, working the deburr bench instead of (1)
- raises the price of (1)
- raises the price charged to (1)
- extends the temp assignment of (1)
- is running (1)
- waits on a drop in the volume from (1)
- is posted next to (1)
- are a big help at (1)

Dependencies (11):

- marker-5: "SAW-BLADE" [goes back to for resharpening] "Breskund"; "SAW-BLADE" depends on "Breskund"
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed by] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing"
- ux-ab02: "run CNC 2 at reduced speed until then" [holds until the arrival of] "Replacement bearing"; "run CNC 2 at reduced speed until then" depends on "Replacement bearing"
- ux-ae15: "With the new coolant the dosing changes to 6 percent instead of 5" [is the dosing change for] "the new coolant"; "With the new coolant the dosing changes to 6 percent instead of 5" depends on "the new coolant"
- ux-ai04: "brightline price hold" [holds only if the shop delivers] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-ai06: "payroll" [needs] "the hours by Monday noon"; "payroll" depends on "the hours by Monday noon"
- ux-aq10: "layoff plan" [waits on a drop in the volume from] "Exatron"; "layoff plan" depends on "Exatron"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (5):

- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas Petit" [is on overtime Saturday to clear the backlog for] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the gage pins of] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (1):

- ux-ac13: "TI-BAR-1" [is the titanium bar of] "Brightline Medical" (Material.Customer of TI-BAR-1 is empty)

Relationships a third table could hold, with no such row (7):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on this week, instead of the saw, at] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week, working the deburr bench instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (20):

- ux-z05: "thanksgiving closure" [moves the shipping pickups at] "SHIPPING"
- ux-aa05: "forklift near miss" [happened at] "Dock"
- ux-aa05: "forklift near miss" [happened without the beeper] "beeper"
- ux-aa05: "beeper" [is a problem on] "FL-TOYOTA"
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed by] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing"
- ux-ab02: "run CNC 2 at reduced speed until then" [holds until the arrival of] "Replacement bearing"; "run CNC 2 at reduced speed until then" depends on "Replacement bearing"
- ux-ac13: "TI-BAR-1" [is in] "C1"
- ux-ac13: "Rack C" [is now split into] "C1"
- ux-ac13: "Rack C" [is now split into] "C2"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-ae15: "With the new coolant the dosing changes to 6 percent instead of 5" [is the dosing change for] "the new coolant"; "With the new coolant the dosing changes to 6 percent instead of 5" depends on "the new coolant"
- ux-af04: "There are no plans for layoffs" [is the response to layoff concerns after] "Exatron burr problem"
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron"
- ux-ai04: "brightline price hold" [is a price hold promised by] "Brightline Medical"
- ux-ai04: "brightline price hold" [holds only if the shop delivers] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA"
- ux-am12: "Tomas strained his back lifting a bundle" [is a back injury to] "Tomas Reyes"
- ux-as08: "the holiday schedule" [is posted next to] "the time clock"
- ux-au13: "the new mats" [are a big help at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (19):

- marker-5: created dbo_Maintenance 3, filed on "SAW-BLADE" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (production job): no node stands for that row
- ux-z04: created dbo_Maintenance 4, filed on "new HILL set" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "SHIPPING" (work center): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "beeper" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: created dbo_Purchase_Order 3, filed on "Replacement bearing" (resource): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "run CNC 2 at reduced speed until then" (decision): the row's node is "CNC 2", related to it [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "repeat order" (sales order): no node stands for that row
- ux-ab05: updated dbo_Job 3260357, filed on "3260357" (production job): no node stands for that row
- ux-ag03: created dbo_Sales_Order 51042, filed on "new order" (sales order): no node stands for that row
- ux-ag03: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "SAW-BLADE" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 8, filed on "break room coffee maker" (equipment): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (8):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "job 3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (4):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (19):

- "year-end bonus pool" (resource): the bonus pool
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "thanksgiving closure" (event): the note's own event
- "Dock" (storage place): a second node for work_center:shipping, which i10 already stands for
- "beeper" (problem): the forklift's backup beeper
- "Replacement bearing" (resource): the spindle bearing
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "the new coolant" (resource): the new coolant
- "Exatron burr problem" (problem): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "Tomas strained his back lifting a bundle" (event): the note's own event
- "the holiday schedule" (decision): holiday schedule
- "the time clock" (resource): time clock
- "break room coffee maker" (equipment): coffee maker
- "the new mats" (equipment): the new mats

Unlabelled nodes (20):

- "second shift" (event, from marker-4)
- "HR" (department, from marker-4)
- "coolant concentration" (problem, from ux-aa03)
- "forklift near miss" (event, from ux-aa05)
- "run CNC 2 at reduced speed until then" (decision, from ux-ab02)
- "repeat order" (sales order, from ux-ab05)
- "buy the 4140 bar before the December 1 price increase" (decision, from ux-ab05)
- "December 1 price increase" (event, from ux-ab05)
- "Tomas Reyes can run setups on his own from next Monday" (decision, from ux-ad03)
- "With the new coolant the dosing changes to 6 percent instead of 5" (decision, from ux-ae15)
- "There are no plans for layoffs" (decision, from ux-af04)
- "new order" (sales order, from ux-ag03)
- "Saturday overtime is paid at time and a half" (decision, from ux-ai06)
- "the hours by Monday noon" (commitment, from ux-ai06)
- "payroll" (department, from ux-ai06)
- "Payroll switches to biweekly from January" (decision, from ux-ak06)
- "exatron price increase" (decision, from ux-an02)
- "Kayla's temp assignment is extended through January" (decision, from ux-ao04)
- "layoff plan" (decision, from ux-aq10)
- "the shop" (agent, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (person; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (person; likely people)
- "new HILL set" (equipment; likely production)
- "Andre" (temporary worker; no relationship to an oracle)
- "Kayla" (temporary worker, employee; likely people)
- "Corvane Medical" (company; likely trade)

Two nodes for one row (1):

- work_center:shipping: "SHIPPING" i10 (resolved) and "Dock" i68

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

Nodes that have a row and sit under another class (3):

- "Dock" is an instance of storage place; its row work_center:shipping is of Work Center
- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "Brightline's PO" is an instance of customer purchase order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (2):

- ux-aa05 "Dock" (storage place): related none by score (production 0.28, people 0.05, trade 0.05); true production
- ux-al04 "Brightline's PO" (customer purchase order): related none by score (people 0.03, production 0.09, trade 0.31); true trade

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (18):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (person): related people by score (people 0.9, production 0.04, trade 0.03); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by score (production 0.05, people 0.89, trade 0.1); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (production 0.52, people 0.03, trade 0.06); unwanted
- ux-z04 "new HILL set" (equipment): related production by the class node (); valid without a row
- ux-aa05 "beeper" (problem): related production by the class node (); unwanted
- ux-ab02 "Replacement bearing" (resource): related production by score (production 0.64, people 0.04, trade 0.37); unwanted
- ux-ae15 "the new coolant" (resource): related production by score (people 0.04, production 0.63, trade 0.16); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-an15 "Kayla" (person): related people by score (production 0.04, people 0.86, trade 0.04); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (equipment): related production by the class node (); unwanted
- ux-au13 "the new mats" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (22):

- marker-5: created dbo_Maintenance 3, named i41: filed on i41 "SAW-BLADE" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i61: filed on i61 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i57: filed on i57 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i64: filed on i64 "new HILL set" (not a row the node is tied to)
- ux-z05: updated dbo_Work_Center SHIPPING, named i10: filed on i10 "SHIPPING" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i66: filed on i66 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i69: filed on i69 "beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i70: filed on i70 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 3, named i71: filed on i71 "Replacement bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i72: filed on i72 "run CNC 2 at reduced speed until then" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i73: filed on i73 "repeat order" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i63: filed on i63 "3260357" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, named i84: filed on i84 "new order" (not a row the node is tied to)
- ux-ag03: updated dbo_Job 3260410, named i85: filed on i85 "3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i85: filed on i85 "3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i90: filed on i90 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: unattached
- ux-ak03: updated dbo_Sales_Order 51041, no node named: unattached
- ux-ak03: updated dbo_Job 3260357, no node named: unattached
- ux-aq07: created dbo_Purchase_Order 4, named i41: filed on i41 "SAW-BLADE" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i103: filed on i103 "break room coffee maker" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (3):

- updated production dbo_Job 3260357 {"Status":"Complete"}
- updated trade dbo_Sales_Order 51041 {"Status":"Shipped"}
- updated production dbo_Job 3260357 {"Shipped_Quantity":250,"Status":"Active"}

New nodes with a likely relationship the caller never came back for (59):

- "CNC 1" (work center, from undefined; has a row)
- "CNC 2" (work center, from undefined; has a row)
- "CNC 3" (work center, from undefined; has a row)
- "CNC 4" (work center, from undefined; has a row)
- "CNC 5" (work center, from undefined; has a row)
- "DEBURR" (work center, from undefined; has a row)
- "FINAL INSP" (work center, from undefined; has a row)
- "SAW" (work center, from undefined; has a row)
- "Blaser" (vendor, from undefined; has a row)
- "Hangsterfer's" (vendor, from undefined; has a row)
- "HILL" (vendor, from undefined; has a row)
- "Hyd-Mech" (vendor, from undefined; has a row)
- "John Henry Foster" (vendor, from undefined; has a row)
- "Master Fluid" (vendor, from undefined; has a row)
- "Metal Supply Co" (vendor, from undefined; has a row)
- "Staffmark" (vendor, from undefined; has a row)
- "Aetrium" (customer, from undefined; has a row)
- "Brightline Medical" (customer, from undefined; has a row)
- "BSE" (customer, from undefined; has a row)
- "Cohu" (customer, from undefined; has a row)
- "Exatron" (customer, from undefined; has a row)
- "Montana Instruments" (customer, from undefined; has a row)
- "Toro" (customer, from undefined; has a row)
- "Alexander Ruiz" (employee, from undefined; has a row)
- "John Fraley" (employee, from undefined; has a row)
- "Karl Moberg" (employee, from undefined; has a row)
- "Brian Lowe" (employee, from undefined; has a row)
- "Lucas Petit" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Tomas Reyes" (employee, from undefined; has a row)
- "Marisol Vega" (employee, from undefined; has a row)
- "4140-BAR-1.25" (material, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "FL-HYSTER" (equipment, from undefined; has a row)
- "FL-TOYOTA" (equipment, from undefined; has a row)
- "GAGE-PIN-OLD" (equipment, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (person, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "PO 4471" (customer purchase order, from ux-w11; names more than one row)
- "the new coolant" (resource, from ux-ae15; unwanted)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "job 3260455" (certified job, from ux-al04; has a row)
- "Kayla" (temporary worker, employee, from ux-an15; valid without a row)
- "Corvane Medical" (company, from ux-aq12; valid without a row)
- "the new mats" (equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6-8 percent target. Topped up and rechecked at 7 percent.","Status":"Open"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Back-up beeper failed; forklift backed up without beeper at dock (near miss, nobody hurt). Beeper tagged out until replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing confirmed - grinding heard at low RPM (Diep Nguyen); not the warm-up routine. Replacement bearing ordered from the machine builder, about 10 days out (ETA ~2026-11-20). Run CNC 2 at reduced speed until the bearing arrives." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw (SAW)","Order_Date":"2026-11-23","Status":"Ordered","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ab05: updated Job 3260357: Sales_Order 51012 -> 51041, Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51042
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (11):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; old blade returned to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gage set retired; new HILL pin gage set in use on INSPECT-2 as of 2026-11-08","Status":"Closed"}
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Plant closed Thu-Fri Nov 26-27 for Thanksgiving; shipping pickups move to Wed Nov 25"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced spindle speed until worn spindle bearing is replaced; bearing on order from the machine builder, about 10 days out (ETA ~2026-11-20)."
- ux-ab02: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"UNKNOWN","Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder (vendor not named in note; no matching vendor code on file); ETA about 10 days out (~2026-11-20)","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire of the Toyota forklift.","Status":"Open"}
- ux-ak03: updated Sales_Order 51041: Status "Open" -> "Shipped"
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (14):

- graph_relate {"a":"this note","b":"i48","dependency":"none","how":"is in early talks to buy"} -> \
- graph_relate {"a":"this note","b":"i56","how":"puts on credit hold","dependency":"none"} -> \
- graph_relate {"a":"this note","b":"i26","how":"quotes","dependency":"none"} -> \
- graph_relate {"a":"this note","b":"i8","dependency":"none","how":"is a problem on"} -> \
- graph_relate {"a":"this note","b":"i27","dependency":"none","how":"asks a question of"} -> \
- graph_relate {"a":"customer","b":"part","how":"complained about late","dependency":"none"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"this note","b":"i15","dependency":"none","how":"records a $1,840/year quote from"} -> \
- graph_relate {"a":"this note","b":"i24","dependency":"none","how":"reports quote stalls at, among other places"} -> \
- graph_relate {"b":"i54","how":"is kept between supervisors and","a":"this note","dependency":"none"} -> \
- graph_relate {"a":"this note","b":"i2","how":"reports a lower scrap rate from fewer setup errors on","dependency":"none"} -> \
- graph_relate {"dependency":"none","how":"is on light duty for two weeks because of","b":"i95","a":"i33"} -> i33 and i95 are already related in this note
- graph_relate {"a":"this note","b":"i23","dependency":"none","how":"is a dispute with"} -> \
- graph_relate {"how":"is a problem on","a":"this note","dependency":"none","b":"i103"} -> \
- graph_relate {"b":"i32","dependency":"none","how":"is a doctor note for","a":"this note"} -> \

Caller calls refused (8):

- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder; ETA about 10 days out (~2026-11-20)","Order_Date":"2026-11-10","Status":" -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i73"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"keys":{"Material":"AL-6061-BAR-2"},"fields":{"Location":"Rack C1"},"entity":"dbo_Material"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"keys":{"Material":"TI-BAR-1"},"entity":"dbo_Material","fields":{"Location":"Rack C2"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Sales_Order","node":"i84","data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- people_read_records {"entity":"dbo_Employee","first":1,"select":"*"} -> Invalid field to be returned requested: *
- production_read_records {"entity":"dbo_Work_Center","first":1,"select":"*"} -> Invalid field to be returned requested: *

Graph rules broken (0):

- none

## nocap-2

New nodes made with no search for that name before it (4):

- ux-ac13: "C2" (searched for "Rack C", "rack", "titanium", "Brightline", "C1", "bar")
- ux-ai06: "the hours by Monday noon" (searched for "payroll", "overtime")
- ux-ak06: "payroll biweekly" (no search in the note)
- ux-aq10: "layoff plan" (no search in the note)

Expected links to an existing node, (a), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i90 "job 3260455"): not linked

Expected links to an existing node, (b), not linked (2):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "AL-6061-BAR-2"): not linked; searches: "Rack C", "rack", "titanium", "Brightline", "C1", "bar"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "band saw"

Expected links to an existing node, (c), not linked (0):

- none

Where the recurring names landed (14):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "coolant concentration on CNC 1" under problem (unlabelled)
- "CNC 2 warm-up problem" under problem (has a row)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "brightline price hold" under commitment (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under temporary worker, employee (valid without a row)
- "extending Kayla's temp assignment" under decision (unlabelled)
- "three saw blades" under purchase order (unlabelled)
- "Corvane Medical" under customer (valid without a row)

Re-flagged nodes (3):

- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row
- ux-ak06 "payroll" (department): none by score; true no row

Worker's nodes with a row still unflagged at the end (1):

- "Brightline's PO" (customer purchase order; sales_order:51036)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (1):

- "the Hyd-Mech blade" i53 (equipment:saw-blade) after i41 (seeded)

Links to a seeded node the key does not expect (19):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW" (work_center:saw)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m01: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-aa05: "SHIPPING" (work_center:shipping)
- ux-ac13: "Brightline Medical" (customer:brightline)
- ux-af04: "Exatron" (customer:exatron)
- ux-aj09: "FL-TOYOTA" (equipment:fl-toyota)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (58):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" in person (1 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "Foster" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "new HILL pin gage set" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage set" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota" (1 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (9 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (6 matches): plain rank 5, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in person (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in person (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in work center (6 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "bar" (3 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "bar" (3 matches): plain rank 3, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj02 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" in company (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-an02 mssql:dbo_Customer:EXATRON: search "price increase Exatron" (4 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron" (4 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (7 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (2 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 12

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (1):

- ux-al04 "Brightline's PO" (customer purchase order): flagged none by score; true trade; scores production 0.09, people 0.03, trade 0.32; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (55):

- "CNC 1" is under work center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under work center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under work center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under work center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under work center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under work center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under work center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under work center; its row work_center:inspect-2 wants Work Center
- "SAW" is under work center; its row work_center:saw wants Work Center
- "SHIPPING" is under work center; its row work_center:shipping wants Work Center
- "Blaser" is under vendor; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under vendor; its row vendor:hangster wants Vendor
- "HILL" is under vendor; its row vendor:hill wants Vendor
- "Hyd-Mech" is under vendor; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under vendor; its row vendor:johnh wants Vendor
- "Master Fluid" is under vendor; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under vendor; its row vendor:metalsup wants Vendor
- "Staffmark" is under vendor; its row vendor:staffmrk wants Vendor
- "Aetrium" is under customer; its row customer:aetrium wants Customer
- "Brightline Medical" is under customer; its row customer:brightline wants Customer
- "BSE" is under customer; its row customer:bse wants Customer
- "Cohu" is under customer; its row customer:cohu-ca wants Customer
- "Exatron" is under customer; its row customer:exatron wants Customer
- "Montana Instruments" is under customer; its row customer:montana wants Customer
- "Toro" is under customer; its row customer:toro wants Customer
- "Alexander Ruiz" is under employee; its row employee:alexr wants Employee
- "John Fraley" is under employee; its row employee:fraj wants Employee
- "Karl Moberg" is under employee; its row employee:karlm wants Employee
- "Brian Lowe" is under employee; its row employee:lowb wants Employee
- "Lucas Petit" is under employee; its row employee:lucasp wants Employee
- "Diep Nguyen" is under employee; its row employee:ngdt wants Employee
- "Diep Nguyen" is under employee; its row employee:ngud wants Employee
- "Tomas Reyes" is under employee; its row employee:reyt wants Employee
- "Marisol Vega" is under employee; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "FL-HYSTER" is under equipment; its row equipment:fl-hyster wants Equipment
- "FL-TOYOTA" is under equipment; its row equipment:fl-toyota wants Equipment
- "GAGE-PIN-OLD" is under equipment; its row equipment:gage-pin-old wants Equipment
- "SAW-BLADE" is under equipment; its row equipment:saw-blade wants Equipment
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "the Hyd-Mech blade" is under equipment; its row equipment:saw-blade wants Equipment
- "job 3260356" is under production job; its row job:3260356 wants Job
- "job 3260372" is under certified job; its row job:3260372 wants Job
- "3260357" is under production job; its row job:3260357 wants Job
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "job 3260410" is under production job; its row job:3260410 wants Job
- "Brightline's PO" is under customer purchase order; its row sales_order:51036 wants Sales Order
- "job 3260455" is under certified job; its row job:3260455 wants Job

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 5, event 4, resource 4, decision 10, action 2, person 0, employee 13, temporary worker 2, company 1, customer 9, vendor 10, department 3, work center 10, equipment 7, material 3, part 6, storage place 3, order 0, sales order 0, purchase order 1, customer purchase order 2, production job 3, certified job 2, job step 0, work done 0, problem 6.

The class tree nocap-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - person: 0
        - employee: 13
        - temporary worker: 2
    - company: 1
        - customer: 9
        - vendor: 10
    - department: 3
- commitment: 5
    - order: 0
        - sales order: 0
        - purchase order: 1
        - customer purchase order: 2
    - production job: 3
        - certified job: 2
    - job step: 0
- event: 4
    - decision: 10
    - action: 2
        - work done: 0
    - problem: 6
- resource: 4
    - work center: 10
    - equipment: 7
    - material: 3
    - part: 6
    - storage place: 3

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (13):

- Organization
- Customer
- Vendor
- Employee
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment
- Material
- Work Center

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (1):

- "Kayla": temporary worker + employee

Nodes that have a row and sit under a grown subclass of its class (2):

- "job 3260372" is an instance of certified job; its row job:3260372 is of Job
- "job 3260455" is an instance of certified job; its row job:3260455 is of Job

Relationships between instances, each with how it stands against the source (87):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-4: "Grazzalt" [covers setups until is trained] "Traernax Lindqvist"; "Grazzalt" depends on "Traernax Lindqvist" -> not judged
- marker-5: "the Hyd-Mech blade" [is the blade on] "SAW" -> not judged
- marker-5: "the Hyd-Mech blade" [goes back to for resharpening] "Breskund" -> not judged
- ux-note 13: "job 3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "job 3260356" [makes] "EPP-D98-1-A" -> not judged
- ux-note 13: "job 3260356" [waits on] "INSPECT-2"; "job 3260356" depends on "INSPECT-2" -> not judged
- ux-note 13: "Alexander Ruiz" [reported a backup on] "INSPECT-2" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "Lucas Petit" [reported the downtime of] "INSPECT-2" (through Time_Punch 3) -> agrees
- ux-t06: "job 3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is sold to] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas Petit" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is the purchase order placed by] "Toro" -> not judged
- ux-w11: "PO 4471" [is to be rushed ahead of the work for] "BSE" -> not judged
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-y02: "accounting" [is asking about the invoice from] "HILL" -> not judged
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z01: "3260357" [is a job for] "Exatron" -> not judged
- ux-z04: "new HILL set" [is in use at] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [is supplied by] "HILL" -> not judged
- ux-z04: "new HILL set" [takes over at INSPECT-2 from] "GAGE-PIN-OLD" -> not judged
- ux-z05: "thanksgiving closure" [moves pickups to Wednesday at] "SHIPPING" -> not judged
- ux-aa03: "coolant concentration on CNC 1" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [happened at] "SHIPPING" -> not judged
- ux-aa05: "forklift near miss" [involved] "FL-TOYOTA" -> not judged
- ux-aa05: "the beeper" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aa05: "the beeper" [was not working at] "forklift near miss" -> not judged
- ux-aa14: "Marisol Vega" [is out the week of November 16, covered by] "Brian Lowe"; "Marisol Vega" depends on "Brian Lowe" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "Diep Nguyen" [heard the grinding on] "CNC 2" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "CNC 2" [waits on] "replacement bearing"; "CNC 2" depends on "replacement bearing" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed by] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing" -> not judged
- ux-ab05: "Exatron" [placed the repeat order for] "3260357" -> not judged
- ux-ab05: "3260357" [needs] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25" -> not judged
- ux-ac13: "Rack C" [is now split into] "C1" -> not judged
- ux-ac13: "Rack C" [is now split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ac13: "TI-BAR-1" [is for] "Brightline Medical" (Material.Customer of TI-BAR-1 is empty) -> the column is empty
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep Nguyen" [says Tomas can run setups on his own from next Monday] "Tomas Reyes"; "Tomas Reyes" depends on "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1" -> not judged
- ux-ad15: "TI-BAR-1" [is stored in] "C2" -> not judged
- ux-ae15: "coolant dosing" [is the dosing for] "the new coolant"; "coolant dosing" depends on "the new coolant" -> not judged
- ux-af04: "Exatron burr problem" [is a burr problem on the work for] "Exatron" -> not judged
- ux-af04: "no layoffs" [answers the layoff question raised after] "Exatron burr problem" -> not judged
- ux-ag03: "job 3260410" [is a job for] "Exatron" -> not judged
- ux-ai04: "brightline price hold" [is a price hold promised by] "Brightline Medical" -> not judged
- ux-ai04: "brightline price hold" [is conditional on] "deliver the blanks by March"; "brightline price hold" depends on "deliver the blanks by March" -> not judged
- ux-ai04: "deliver the blanks by March" [is a delivery to] "Brightline Medical" -> not judged
- ux-ai04: "deliver the blanks by March" [is a delivery of] "BL-BLANK-100" -> not judged
- ux-ai04: "brightline price hold" [holds the unit price of] "BL-BLANK-100" -> not judged
- ux-ai06: "payroll" [needs] "the hours by Monday noon"; "payroll" depends on "the hours by Monday noon" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "job 3260410" -> not judged
- ux-aj09: "forklift tire leak" [is a slow-leak problem on] "FL-TOYOTA" -> not judged
- ux-aj10: "Tomas Reyes" [passed] "his 90-day review" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment to] "Exatron" -> not judged
- ux-ak03: "first floaters shipped" [is a partial shipment on] "job 3260410" -> not judged
- ux-ak06: "payroll biweekly" [is a switch of] "payroll" -> not judged
- ux-al04: "Brightline's PO" [is the purchase order placed by] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is the purchase order behind] "job 3260455"; "job 3260455" depends on "Brightline's PO" -> not judged
- ux-al04: "job 3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is for 2,000 of] "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [came in at the price held by] "brightline price hold" -> not judged
- ux-am02: "BL-BLANK-100" [are the blanks for] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp supplied by] "Staffmark" -> not judged
- ux-am06: "ending Andre's assignment" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is on this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is on the deburr bench this week instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the floater price for] "Exatron" -> not judged
- ux-an02: "exatron price increase" [raises the price of] "job 3260410" -> not judged
- ux-an15: "Kayla" [wants to get] "her forklift certification" -> not judged
- ux-ao04: "extending Kayla's temp assignment" [extends the temp assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute by] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is for] "SAW" -> not judged
- ux-aq10: "layoff plan" [is a layoff contingent on the volume of] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-ar02: "Corvane Medical" [wants 20 of] "20 sample parts" -> not judged
- ux-at03: "coffee maker broken" [is a breakdown problem on] "break room coffee maker" -> not judged
- ux-au13: "new mats" [are at] "CNC 3" -> not judged
- ux-av06: "owner retiring" [is a plan to sell] "the shop" -> not judged

Phrases used (70):

- is a job for (5)
- waits on (5)
- is a problem on (3)
- is stored in (3)
- is the purchase order placed by (2)
- needs (2)
- is now split into (2)
- is for (2)
- is quoted cheaper than (2)
- is the rehire's new record for the same person as (1)
- covers setups until is trained (1)
- is the blade on (1)
- goes back to for resharpening (1)
- makes (1)
- reported a backup on (1)
- wants the next batch of (1)
- is checking material for (1)
- is down until the recalibration of (1)
- reported the downtime of (1)
- is sold to (1)
- is on overtime to clear the backlog for (1)
- is to be rushed ahead of the work for (1)
- invoiced at the old price (1)
- is asking about the invoice from (1)
- is in use at (1)
- is supplied by (1)
- takes over at inspect-2 from (1)
- moves pickups to wednesday at (1)
- happened at (1)
- involved (1)
- was not working at (1)
- is out the week of november 16, covered by (1)
- heard the grinding on (1)
- is to be fixed by (1)
- placed the repeat order for (1)
- finished his first week on (1)
- says tomas can run setups on his own from next monday (1)
- is the dosing for (1)
- is a burr problem on the work for (1)
- answers the layoff question raised after (1)
- is a price hold promised by (1)
- is conditional on (1)
- is a delivery to (1)
- is a delivery of (1)
- holds the unit price of (1)
- moved the due date of (1)
- is a slow-leak problem on (1)
- passed (1)
- is a shipment to (1)
- is a partial shipment on (1)
- is a switch of (1)
- is the purchase order behind (1)
- is for 2,000 of (1)
- came in at the price held by (1)
- are the blanks for (1)
- is a temp supplied by (1)
- ends the assignment of (1)
- is on this week (1)
- is on the deburr bench this week instead of (1)
- raises the floater price for (1)
- raises the price of (1)
- wants to get (1)
- extends the temp assignment of (1)
- is a dispute by (1)
- is running (1)
- is a layoff contingent on the volume of (1)
- wants 20 of (1)
- is a breakdown problem on (1)
- are at (1)
- is a plan to sell (1)

Dependencies (17):

- marker-4: "Grazzalt" [covers setups until is trained] "Traernax Lindqvist"; "Grazzalt" depends on "Traernax Lindqvist"
- ux-note 13: "job 3260356" [waits on] "INSPECT-2"; "job 3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas Petit"
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-aa14: "Marisol Vega" [is out the week of November 16, covered by] "Brian Lowe"; "Marisol Vega" depends on "Brian Lowe"
- ux-ab02: "CNC 2" [waits on] "replacement bearing"; "CNC 2" depends on "replacement bearing"
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed by] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ab05: "3260357" [needs] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25"
- ux-ad03: "Diep Nguyen" [says Tomas can run setups on his own from next Monday] "Tomas Reyes"; "Tomas Reyes" depends on "Diep Nguyen"
- ux-ae15: "coolant dosing" [is the dosing for] "the new coolant"; "coolant dosing" depends on "the new coolant"
- ux-ai04: "brightline price hold" [is conditional on] "deliver the blanks by March"; "brightline price hold" depends on "deliver the blanks by March"
- ux-ai06: "payroll" [needs] "the hours by Monday noon"; "payroll" depends on "the hours by Monday noon"
- ux-al04: "Brightline's PO" [is the purchase order behind] "job 3260455"; "job 3260455" depends on "Brightline's PO"
- ux-aq10: "layoff plan" [is a layoff contingent on the volume of] "Exatron"; "layoff plan" depends on "Exatron"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (4):

- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas Petit" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (1):

- ux-ac13: "TI-BAR-1" [is for] "Brightline Medical" (Material.Customer of TI-BAR-1 is empty)

Relationships a third table could hold, with no such row (10):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-note 13: "Alexander Ruiz" [reported a backup on] "INSPECT-2" (no Time_Punch row points at both)
- ux-aa14: "Marisol Vega" [is out the week of November 16, covered by] "Brian Lowe"; "Marisol Vega" depends on "Brian Lowe" (no Time_Punch row points at both)
- ux-ab02: "Diep Nguyen" [heard the grinding on] "CNC 2" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Diep Nguyen" [says Tomas can run setups on his own from next Monday] "Tomas Reyes"; "Tomas Reyes" depends on "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is on the deburr bench this week instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (20):

- marker-5: "the Hyd-Mech blade" [is the blade on] "SAW"
- marker-5: "the Hyd-Mech blade" [goes back to for resharpening] "Breskund"
- ux-z05: "thanksgiving closure" [moves pickups to Wednesday at] "SHIPPING"
- ux-ab02: "CNC 2" [waits on] "replacement bearing"; "CNC 2" depends on "replacement bearing"
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed by] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ac13: "Rack C" [is now split into] "C1"
- ux-ac13: "Rack C" [is now split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1"
- ux-ad15: "TI-BAR-1" [is stored in] "C2"
- ux-ae15: "coolant dosing" [is the dosing for] "the new coolant"; "coolant dosing" depends on "the new coolant"
- ux-af04: "Exatron burr problem" [is a burr problem on the work for] "Exatron"
- ux-af04: "no layoffs" [answers the layoff question raised after] "Exatron burr problem"
- ux-ai04: "brightline price hold" [is a price hold promised by] "Brightline Medical"
- ux-ai04: "brightline price hold" [is conditional on] "deliver the blanks by March"; "brightline price hold" depends on "deliver the blanks by March"
- ux-ai04: "brightline price hold" [holds the unit price of] "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a slow-leak problem on] "FL-TOYOTA"
- ux-al04: "Brightline's PO" [came in at the price held by] "brightline price hold"
- ux-at03: "coffee maker broken" [is a breakdown problem on] "break room coffee maker"
- ux-au13: "new mats" [are at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (16):

- marker-5: created dbo_Maintenance 3, filed on "the Hyd-Mech blade" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "job 3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "job 3260356" (production job): no node stands for that row
- ux-z04: created dbo_Maintenance 4, filed on "GAGE-PIN-OLD" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-z04: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "SHIPPING" (work center): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration on CNC 1" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "the beeper" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (work center): the node's own row
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: created dbo_Purchase_Order 3, filed on "replacement bearing" (resource): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "job 3260410" (production job): no node stands for that row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (purchase order): no node stands for that row
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (8):

- ux-note 13: mssql:dbo_Job:3260356 is named by "job 3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "job 3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "job 3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "job 3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "job 3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (4):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (15):

- "year-end bonus pool" (decision): the bonus pool
- "the Hyd-Mech blade" (equipment): a second node for equipment:saw-blade, which i41 already stands for
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "thanksgiving closure" (event): the note's own event
- "replacement bearing" (resource): the spindle bearing
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "the new coolant" (resource): the new coolant
- "Exatron burr problem" (problem): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "break room coffee maker" (resource): coffee maker
- "new mats" (equipment): the new mats

Unlabelled nodes (25):

- "accounting" (department, from ux-y02)
- "coolant concentration on CNC 1" (problem, from ux-aa03)
- "forklift near miss" (event, from ux-aa05)
- "the beeper" (problem, from ux-aa05)
- "HR" (department, from ux-aa07)
- "coolant dosing" (decision, from ux-ae15)
- "no layoffs" (decision, from ux-af04)
- "deliver the blanks by March" (commitment, from ux-ai04)
- "Saturday overtime at time and a half" (decision, from ux-ai06)
- "payroll" (department, from ux-ai06)
- "the hours by Monday noon" (commitment, from ux-ai06)
- "his 90-day review" (action, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "ending Andre's assignment" (decision, from ux-am06)
- "exatron price increase" (decision, from ux-an02)
- "her forklift certification" (commitment, from ux-an15)
- "extending Kayla's temp assignment" (decision, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "three saw blades" (purchase order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker broken" (problem, from ux-at03)
- "owner retiring" (decision, from ux-av06)
- "the shop" (agent, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (employee; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (employee; likely people)
- "new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (temporary worker, employee; likely people)
- "Corvane Medical" (customer; likely trade)

Two nodes for one row (1):

- equipment:saw-blade: "SAW-BLADE" i41 (resolved) and "the Hyd-Mech blade" i53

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

- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "Brightline's PO" is an instance of customer purchase order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-al04 "Brightline's PO" (customer purchase order): related none by score (production 0.09, people 0.03, trade 0.32); true trade

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (18):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (employee): related people by the class node (); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (employee): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (production 0.56, people 0.04, trade 0.05); unwanted
- ux-z04 "new HILL set" (equipment): related production by the class node (); valid without a row
- ux-ab02 "replacement bearing" (resource): related production by score (people 0.05, production 0.63, trade 0.37); unwanted
- ux-ae15 "the new coolant" (resource): related production by score (people 0.03, production 0.61, trade 0.18); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (production 0.04, people 0.51, trade 0.05); valid without a row
- ux-an15 "Kayla" (person): related people by score (people 0.8, production 0.05, trade 0.06); valid without a row
- ux-aq12 "Corvane Medical" (customer): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (resource): related production by score (people 0.04, production 0.71, trade 0.09); unwanted
- ux-au13 "new mats" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (16):

- marker-5: created dbo_Maintenance 3, named i53: filed on i53 "the Hyd-Mech blade" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i60: filed on i60 "job 3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "job 3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i40: filed on i40 "GAGE-PIN-OLD" (not a row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-z05: updated dbo_Work_Center SHIPPING, named i10: filed on i10 "SHIPPING" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i66: filed on i66 "coolant concentration on CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i68: filed on i68 "the beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i2: filed on i2 "CNC 2" (the row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i70: filed on i70 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 3, named i71: filed on i71 "replacement bearing" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i79: filed on i79 "job 3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i85: filed on i85 "forklift tire leak" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i98: filed on i98 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i103: filed on i103 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (0):

- none

New nodes with a likely relationship the caller never came back for (62):

- "CNC 1" (work center, from undefined; has a row)
- "CNC 3" (work center, from undefined; has a row)
- "CNC 4" (work center, from undefined; has a row)
- "CNC 5" (work center, from undefined; has a row)
- "DEBURR" (work center, from undefined; has a row)
- "FINAL INSP" (work center, from undefined; has a row)
- "SAW" (work center, from undefined; has a row)
- "Blaser" (vendor, from undefined; has a row)
- "Hangsterfer's" (vendor, from undefined; has a row)
- "HILL" (vendor, from undefined; has a row)
- "Hyd-Mech" (vendor, from undefined; has a row)
- "John Henry Foster" (vendor, from undefined; has a row)
- "Master Fluid" (vendor, from undefined; has a row)
- "Metal Supply Co" (vendor, from undefined; has a row)
- "Staffmark" (vendor, from undefined; has a row)
- "Aetrium" (customer, from undefined; has a row)
- "Brightline Medical" (customer, from undefined; has a row)
- "BSE" (customer, from undefined; has a row)
- "Cohu" (customer, from undefined; has a row)
- "Exatron" (customer, from undefined; has a row)
- "Montana Instruments" (customer, from undefined; has a row)
- "Toro" (customer, from undefined; has a row)
- "Alexander Ruiz" (employee, from undefined; has a row)
- "John Fraley" (employee, from undefined; has a row)
- "Karl Moberg" (employee, from undefined; has a row)
- "Brian Lowe" (employee, from undefined; has a row)
- "Lucas Petit" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Tomas Reyes" (employee, from undefined; has a row)
- "Marisol Vega" (employee, from undefined; has a row)
- "4140-BAR-1.25" (material, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "FL-HYSTER" (equipment, from undefined; has a row)
- "FL-TOYOTA" (equipment, from undefined; has a row)
- "SAW-BLADE" (equipment, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (employee, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (employee, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "PO 4471" (customer purchase order, from ux-w11; names more than one row)
- "3260357" (production job, from ux-z01; has a row)
- "new HILL set" (equipment, from ux-z04; valid without a row)
- "the new coolant" (resource, from ux-ae15; unwanted)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "job 3260455" (certified job, from ux-al04; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (temporary worker, employee, from ux-an15; valid without a row)
- "Corvane Medical" (customer, from ux-aq12; valid without a row)
- "break room coffee maker" (resource, from ux-at03; unwanted)
- "new mats" (equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target; topped up and rechecked at 7","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup alarm (beeper) not working; forklift backed up without beeper during a near miss at the dock. Nobody hurt. Beeper tagged out. Maintenance to replace the beeper.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed worn spindle bearing (Diep heard grinding at low RPM), not the warm-up routine. Replacement bearing ordered from the machine builder ~2026-11-10, about 10 days out; CNC 2 running at reduced speed until installed." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until the pin gage set (GAGE-PIN-OLD) is recalibrated; Exatron EPP-D98 parts waiting on this station." [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (0):

- none

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; old blade sent back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until the pin gage set (GAGE-PIN-OLD) is recalibrated; Exatron EPP-D98 parts waiting on this station." -> ""
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gauge set retired from INSPECT-2; replaced by new HILL pin gage set, in use from 2026-11-08","Status":"Closed"}
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Closed Thanksgiving Thu 11/26 and Fri 11/27/2026; shipping pickups moved to Wed 11/25/2026."
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing - grinding at low RPM. Run at reduced speed until replacement bearing arrives (~2026-11-20)."
- ux-ab02: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"MACHBLDR","Description":"Replacement spindle bearing for CNC 2, from the machine builder; ~10 days out (~2026-11-20)","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (12):

- graph_relate {"a":"this note","b":"i19","dependency":"none","how":"is a pricing concern about the jobs for"} -> \
- graph_relate {"a":"i28","b":"this note","dependency":"none","how":"raised the losing-money-on-bearing-jobs concern in"} -> \
- graph_relate {"a":"customer","b":"part","dependency":"none","how":"complained about late"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"part","b":"job step","dependency":"a depends on b","how":"are delivered late behind the scheduling of the inspection"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"this note","b":"i15","how":"records the $1,840-a-year quarterly compressor-service quote from","dependency":"none"} -> \
- graph_relate {"a":"this note","b":"i32","dependency":"none","how":"sets the starting pay of"} -> \
- graph_relate {"a":"this note","b":"i69","dependency":"none","how":"is kept between supervisors and"} -> \
- graph_relate {"a":"this note","b":"i2","dependency":"none","how":"reports fewer setup errors on"} -> \
- graph_relate {"a":"i34","b":"i29","dependency":"a depends on b","how":"is out the week of November 16, Brian covers her shipping sign-off"} -> give \
- graph_relate {"a":"i23","b":"i79","dependency":"none","how":"sent the new order for"} -> i23 and i79 are already related in this note
- graph_relate {"a":"i23","b":"i79","dependency":"none","how":"will take partial shipments of"} -> i23 and i79 are already related in this note
- graph_relate {"a":"this note","b":"i100","how":"is a meeting with"} -> \

Caller calls refused (12):

- production_create_record {"data":{"Description":"Swapped the Hyd-Mech blade; old blade sent back to Breskund for resharpening","Equipment":"SAW-BLADE","Status":"Closed"},"entity":"dbo_Maintenance -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_read_records {"select":"Customer,Name","after":"r10","entity":"dbo_Customer"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- trade_read_records {"entity":"dbo_Customer","select":"Customer,Name","filter":"startswith(Name,'Gli')"} -> $filter query parameter is not well formed.
- production_create_record {"data":{"Description":"Backup alarm (beeper) not working; forklift backed up without beeper during a near miss at the dock. Nobody hurt. Beeper tagged out. Maintenance t -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i32"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- people_create_record {"data":{"Pay_Rate":21.5},"entity":"dbo_Employee","node":"i32"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"entity":"dbo_Vendor","data":{"Vendor":"MACHBLDR","Name":"Machine builder","Status":"Active","Supplies":"CNC machine parts (spindle bearings)"}} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"Rack C1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_read_records {"entity":"dbo_Sales_Order","first":1,"after":"W3siRW50aXR5TmFtZSI6IlNhbGVzX09yZGVyIiwiRmllbGRWYWx1ZSI6NTEwMDcsIkRpcmVjdGlvbiI6MH1d"} -> Value cannot be null. (Parameter \u0027key\u0027)\n   at System.Collections.Generic.Dictionary\u00602.FindValue(TKey key)\n   at Azure.DataA
- production_read_records {"entity":"dbo_Job","filter":"Customer eq 'EXATRON'","first":1,"after":"W3siRW50aXR5TmFtZSI6IlNhbGVzX09yZGVyIiwiRmllbGRWYWx1ZSI6NTEwMDcsIkRpcmVjdGlvbiI6MH1d"} -> Value cannot be null. (Parameter \u0027key\u0027)\n   at System.Collections.Generic.Dictionary\u00602.FindValue(TKey key)\n   at Azure.DataA
- production_create_record {"data":{"Description":"Slow leak in the front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i85"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Break room coffee maker quit again.","Status":"Open"},"node":"i103","entity":"dbo_Maintenance"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## combo-1

New nodes made with no search for that name before it (3):

- ux-z04: "the new HILL set" (searched for "pin gage")
- ux-ab05: "the December 1 price increase" (searched for "3260357", "4140", "repeat order")
- ux-ag03: "the new order" (searched for "floater", "3260410")

Expected links to an existing node, (a), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i81 "3260455"): not linked

Expected links to an existing node, (b), not linked (2):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "AL-6061-BAR-2"): not linked; searches: "Rack C", "C1", "C2", "titanium", "Brightline"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade"

Expected links to an existing node, (c), not linked (0):

- none

Where the recurring names landed (14):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "CNC 2 warm-up problem" under problem (has a row)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "the Exatron burr problem" under problem (unlabelled)
- "Brightline price hold" under commitment (unwanted)
- "tomas injury" under event (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under employee, temporary worker (valid without a row)
- "Kayla extended" under decision (unlabelled)
- "saw blades ordered" under purchase order (unlabelled)
- "Corvane Medical" under customer (valid without a row)

Re-flagged nodes (3):

- ux-z05 "Skanduzz" (agent): none by score; true no row
- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row

Worker's nodes with a row still unflagged at the end (1):

- "Brightline's PO" (customer purchase order; sales_order:51036)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (21):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW" (work_center:saw)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-aa05: "SHIPPING" (work_center:shipping)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (52):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." (2 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" in equipment (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (6 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "BL-BLANK" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "STAFFMRK" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr" (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (7 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (3 matches): plain rank 2, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (3 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (2 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (3):

- graph_relate: 7
- graph_link_note: 9
- graph_link: 3

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (1):

- ux-al04 "Brightline's PO" (customer purchase order): flagged none by score; true trade; scores people 0.03, production 0.08, trade 0.4; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (54):

- "CNC 1" is under work center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under work center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under work center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under work center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under work center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under work center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under work center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under work center; its row work_center:inspect-2 wants Work Center
- "SAW" is under work center; its row work_center:saw wants Work Center
- "SHIPPING" is under work center; its row work_center:shipping wants Work Center
- "Blaser" is under vendor; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under vendor; its row vendor:hangster wants Vendor
- "HILL" is under vendor; its row vendor:hill wants Vendor
- "Hyd-Mech" is under vendor; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under vendor; its row vendor:johnh wants Vendor
- "Master Fluid" is under vendor; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under vendor; its row vendor:metalsup wants Vendor
- "Staffmark" is under vendor; its row vendor:staffmrk wants Vendor
- "Aetrium" is under customer; its row customer:aetrium wants Customer
- "Brightline Medical" is under customer; its row customer:brightline wants Customer
- "BSE" is under customer; its row customer:bse wants Customer
- "Cohu" is under customer; its row customer:cohu-ca wants Customer
- "Exatron" is under customer; its row customer:exatron wants Customer
- "Montana Instruments" is under customer; its row customer:montana wants Customer
- "Toro" is under customer; its row customer:toro wants Customer
- "Alexander Ruiz" is under employee; its row employee:alexr wants Employee
- "John Fraley" is under employee; its row employee:fraj wants Employee
- "Karl Moberg" is under employee; its row employee:karlm wants Employee
- "Brian Lowe" is under employee; its row employee:lowb wants Employee
- "Lucas Petit" is under employee; its row employee:lucasp wants Employee
- "Diep Nguyen" is under employee; its row employee:ngdt wants Employee
- "Diep Nguyen" is under employee; its row employee:ngud wants Employee
- "Tomas Reyes" is under employee; its row employee:reyt wants Employee
- "Marisol Vega" is under employee; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "FL-HYSTER" is under equipment; its row equipment:fl-hyster wants Equipment
- "FL-TOYOTA" is under equipment; its row equipment:fl-toyota wants Equipment
- "GAGE-PIN-OLD" is under equipment; its row equipment:gage-pin-old wants Equipment
- "SAW-BLADE" is under equipment; its row equipment:saw-blade wants Equipment
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "3260356" is under production job; its row job:3260356 wants Job
- "3260372" is under certified job; its row job:3260372 wants Job
- "3260357" is under production job; its row job:3260357 wants Job
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "3260410" is under production job; its row job:3260410 wants Job
- "3260455" is under certified job; its row job:3260455 wants Job
- "Brightline's PO" is under customer purchase order; its row sales_order:51036 wants Sales Order

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 6, event 4, resource 2, decision 7, action 0, person 1, employee 12, temporary worker 2, company 1, customer 9, vendor 10, department 0, work center 10, equipment 6, material 3, part 6, storage place 3, order 0, sales order 2, purchase order 1, customer purchase order 2, production job 3, certified job 2, job step 0, work done 0, problem 6.

The class tree combo-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - person: 1
        - employee: 12
        - temporary worker: 2
    - company: 1
        - customer: 9
        - vendor: 10
    - department: 0
- commitment: 6
    - order: 0
        - sales order: 2
        - purchase order: 1
        - customer purchase order: 2
    - production job: 3
        - certified job: 2
    - job step: 0
- event: 4
    - decision: 7
    - action: 0
        - work done: 0
    - problem: 6
- resource: 2
    - work center: 10
    - equipment: 6
    - material: 3
    - part: 6
    - storage place: 3

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (13):

- Organization
- Customer
- Vendor
- Employee
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment
- Material
- Work Center

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (1):

- "Kayla": employee + temporary worker

Nodes that have a row and sit under a grown subclass of its class (2):

- "3260372" is an instance of certified job; its row job:3260372 is of Job
- "3260455" is an instance of certified job; its row job:3260455 is of Job

Relationships between instances, each with how it stands against the source (83):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [covers setups until trained] "Traernax Lindqvist"; "Grazzalt" depends on "Traernax Lindqvist" -> not judged
- marker-5: "SAW-BLADE" [is the blade on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-5: "SAW-BLADE" [is resharpened by] "Breskund"; "SAW-BLADE" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is for] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [is backed up behind] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants an earlier batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "Karl Moberg" [thinks we lose money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is a socket sold to] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-w05: "Lucas Petit" [is working overtime to clear the backlog for] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a purchase order from] "Toro" -> not judged
- ux-w11: "PO 4471" [is asked to be moved ahead of] "BSE" -> not judged
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "the new HILL set" [is in use on] "INSPECT-2" -> not judged
- ux-z04: "the new HILL set" [is supplied by] "HILL" -> not judged
- ux-z04: "GAGE-PIN-OLD" [was the pin gage set on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "GAGE-PIN-OLD" [was replaced by] "the new HILL set" -> not judged
- ux-z05: "Thanksgiving closure" [closes] "Skanduzz" -> not judged
- ux-z05: "Thanksgiving closure" [moves the shipping pickups at] "SHIPPING" -> not judged
- ux-aa03: "Coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [happened at] "SHIPPING" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for (week of November 16)] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab05: "Exatron" [placed] "the repeat order" -> not judged
- ux-ab05: "the repeat order" [is for] "3260357" -> not judged
- ux-ab05: "3260357" [is a job for] "Exatron" -> not judged
- ux-ab05: "4140-BAR-1.25" [is to be bought before] "the December 1 price increase" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [are posted to cover the gap on] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings" -> not judged
- ux-ab06: "Diep Nguyen" [will train the first hire from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "Rack C" [is now split into] "C1" -> not judged
- ux-ac13: "Rack C" [is now split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own from next Monday] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1" -> not judged
- ux-ad15: "TI-BAR-1" [is stored in] "C2" -> not judged
- ux-af04: "the Exatron burr problem" [is a burr problem for] "Exatron" -> not judged
- ux-ag03: "the new order" [was placed by] "Exatron" -> not judged
- ux-ag03: "the new order" [stands behind] "3260410" -> not judged
- ux-ag03: "the new order" [is for 500 of] "EPP-D98-2-B" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron" -> not judged
- ux-ai04: "Brightline price hold" [is conditional on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March" -> not judged
- ux-ai04: "Brightline Medical" [agreed to] "Brightline price hold" -> not judged
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100" -> not judged
- ux-ai04: "deliver the blanks by March" [is owed to] "Brightline Medical" -> not judged
- ux-ai04: "deliver the blanks by March" [is a delivery of] "BL-BLANK-100" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "3260410" -> not judged
- ux-aj02: "Exatron" [will take partial shipments of] "the new order" -> not judged
- ux-ak03: "EPP-D98-2-B" [first 250 shipped to] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-al04: "3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is a purchase order from] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [stands behind] "3260455" -> not judged
- ux-al04: "Brightline's PO" [is for 2,000 of] "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [is at the price held by] "Brightline price hold" -> not judged
- ux-am06: "Andre" [is supplied by] "Staffmark" -> not judged
- ux-am06: "Andre let go" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is a back injury to] "Tomas Reyes" -> not judged
- ux-am12: "Tomas on light duty for two weeks" [is a light-duty restriction on] "Tomas Reyes" -> not judged
- ux-am12: "tomas injury" [leads to] "Tomas on light duty for two weeks"; "Tomas on light duty for two weeks" depends on "tomas injury" -> not judged
- ux-am15: "Tomas Reyes" [is working at this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week instead of the saw] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price for] "Exatron" -> not judged
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an15: "Kayla" [wants to get] "her forklift certification" -> not judged
- ux-ao04: "Kayla extended" [extends the assignment of] "Kayla" -> not judged
- ux-ao12: "Exatron" [is disputing] "the last invoice" -> not judged
- ux-aq01: "Diep Nguyen" [is running this afternoon] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "saw blades ordered" [is an order of blades for] "SAW" -> not judged
- ux-aq10: "layoff plan" [is contingent on a volume drop at] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla" [accepted] "the permanent job" -> not judged
- ux-av06: "owner retiring" [is a plan to sell] "Skanduzz" -> not judged

Phrases used (67):

- is a job for (5)
- is a problem on (4)
- is stored in (3)
- is for (2)
- waits on (2)
- is a purchase order from (2)
- is supplied by (2)
- is now split into (2)
- stands behind (2)
- quoted coolant cheaper than (2)
- is the rehire's new record for the same person as (1)
- is in early talks to buy (1)
- covers setups until trained (1)
- is the blade on (1)
- is resharpened by (1)
- is backed up behind (1)
- wants an earlier batch of (1)
- is checking material for (1)
- is down until the recalibration of (1)
- thinks we lose money on every bearing job for (1)
- is a socket sold to (1)
- is working overtime to clear the backlog for (1)
- is asked to be moved ahead of (1)
- invoiced at the old price (1)
- is waiting on (1)
- is in use on (1)
- was the pin gage set on (1)
- was replaced by (1)
- closes (1)
- moves the shipping pickups at (1)
- happened at (1)
- covers shipping sign-off for (week of november 16) (1)
- placed (1)
- is to be bought before (1)
- are posted to cover the gap on (1)
- will train the first hire from (1)
- finished his first week on (1)
- is cleared by to run setups on his own from next monday (1)
- is a burr problem for (1)
- was placed by (1)
- is for 500 of (1)
- is conditional on (1)
- agreed to (1)
- holds the unit price of (1)
- is owed to (1)
- is a delivery of (1)
- moved the due date of (1)
- will take partial shipments of (1)
- first 250 shipped to (1)
- is for 2,000 of (1)
- is at the price held by (1)
- ends the assignment of (1)
- is a back injury to (1)
- is a light-duty restriction on (1)
- leads to (1)
- is working at this week (1)
- is off this week instead of the saw (1)
- raises the price for (1)
- raises the price of (1)
- wants to get (1)
- extends the assignment of (1)
- is disputing (1)
- is running this afternoon (1)
- is an order of blades for (1)
- is contingent on a volume drop at (1)
- accepted (1)
- is a plan to sell (1)

Dependencies (11):

- marker-4: "Grazzalt" [covers setups until trained] "Traernax Lindqvist"; "Grazzalt" depends on "Traernax Lindqvist"
- marker-5: "SAW-BLADE" [is resharpened by] "Breskund"; "SAW-BLADE" depends on "Breskund"
- ux-note 13: "3260356" [is backed up behind] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab06: "two second-shift CNC operator openings" [are posted to cover the gap on] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings"
- ux-ai04: "Brightline price hold" [is conditional on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March"
- ux-am12: "tomas injury" [leads to] "Tomas on light duty for two weeks"; "Tomas on light duty for two weeks" depends on "tomas injury"
- ux-aq10: "layoff plan" [is contingent on a volume drop at] "Exatron"; "layoff plan" depends on "Exatron"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (5):

- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "Karl Moberg" [thinks we lose money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas Petit" [is working overtime to clear the backlog for] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (8):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for (week of November 16)] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own from next Monday] "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is working at this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week instead of the saw] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (14):

- ux-z05: "Thanksgiving closure" [closes] "Skanduzz"
- ux-z05: "Thanksgiving closure" [moves the shipping pickups at] "SHIPPING"
- ux-ac13: "Rack C" [is now split into] "C1"
- ux-ac13: "Rack C" [is now split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1"
- ux-ad15: "TI-BAR-1" [is stored in] "C2"
- ux-ai04: "Brightline price hold" [is conditional on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March"
- ux-ai04: "Brightline Medical" [agreed to] "Brightline price hold"
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100"
- ux-al04: "Brightline's PO" [is at the price held by] "Brightline price hold"
- ux-am12: "tomas injury" [is a back injury to] "Tomas Reyes"
- ux-am12: "tomas injury" [leads to] "Tomas on light duty for two weeks"; "Tomas on light duty for two weeks" depends on "tomas injury"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (17):

- marker-5: created dbo_Maintenance 3, filed on "SAW-BLADE" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (production job): no node stands for that row
- ux-z04: created dbo_Maintenance 4, filed on "GAGE-PIN-OLD" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "SHIPPING" (work center): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "Coolant concentration" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "forklift near miss" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (work center): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "the repeat order" (sales order): no node stands for that row
- ux-ag03: created dbo_Sales_Order 51042, filed on "the new order" (sales order): no node stands for that row
- ux-ag03: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (part): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 3, filed on "saw blades ordered" (purchase order): no node stands for that row
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (8):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (4):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (11):

- "Trirniox" (resource): Trirniox
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "Thanksgiving closure" (event): the note's own event
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "tomas injury" (event): the note's own event
- "break room coffee maker" (equipment): coffee maker

Unlabelled nodes (21):

- "Skanduzz" (agent, from marker-1)
- "Coolant concentration" (problem, from ux-aa03)
- "forklift near miss" (problem, from ux-aa05)
- "the repeat order" (sales order, from ux-ab05)
- "the December 1 price increase" (event, from ux-ab05)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "the Exatron burr problem" (problem, from ux-af04)
- "the new order" (sales order, from ux-ag03)
- "deliver the blanks by March" (commitment, from ux-ai04)
- "payroll biweekly" (decision, from ux-ak06)
- "Andre let go" (decision, from ux-am06)
- "Tomas on light duty for two weeks" (decision, from ux-am12)
- "exatron price increase" (decision, from ux-an02)
- "her forklift certification" (commitment, from ux-an15)
- "Kayla extended" (decision, from ux-ao04)
- "the last invoice" (commitment, from ux-ao12)
- "saw blades ordered" (purchase order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "coffee maker broken" (problem, from ux-at03)
- "the permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (employee; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (person; likely people)
- "the new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (employee, temporary worker; likely people)
- "Corvane Medical" (customer; likely trade)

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

- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "Brightline's PO" is an instance of customer purchase order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-al04 "Brightline's PO" (customer purchase order): related none by score (people 0.03, production 0.08, trade 0.4); true trade

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (14):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (employee): related people by the class node (); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by score (production 0.05, trade 0.08, people 0.85); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (production 0.53, people 0.03, trade 0.05); unwanted
- ux-z04 "the new HILL set" (equipment): related production by the class node (); valid without a row
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (production 0.05, people 0.53, trade 0.04); valid without a row
- ux-an15 "Kayla" (employee): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i41: filed on i41 "SAW-BLADE" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, no node named: filed by key on i8 "INSPECT-2"
- ux-t06: updated dbo_Job 3260372, named i60: filed on i60 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i40: filed on i40 "GAGE-PIN-OLD" (not a row the node is tied to)
- ux-z05: updated dbo_Work_Center SHIPPING, named i10: filed on i10 "SHIPPING" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i65: filed on i65 "Coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i66: filed on i66 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i67: filed on i67 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i2: filed on i2 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i68: filed on i68 "the repeat order" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, named i76: filed on i76 "the new order" (not a row the node is tied to)
- ux-ag03: updated dbo_Job 3260410, named i75: filed on i75 "3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i75: filed on i75 "3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i79: filed on i79 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i46: filed on i46 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 3, named i92: filed on i92 "saw blades ordered" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i96: filed on i96 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (0):

- none

New nodes with a likely relationship the caller never came back for (58):

- "CNC 1" (work center, from undefined; has a row)
- "CNC 3" (work center, from undefined; has a row)
- "CNC 4" (work center, from undefined; has a row)
- "CNC 5" (work center, from undefined; has a row)
- "DEBURR" (work center, from undefined; has a row)
- "FINAL INSP" (work center, from undefined; has a row)
- "SAW" (work center, from undefined; has a row)
- "Blaser" (vendor, from undefined; has a row)
- "Hangsterfer's" (vendor, from undefined; has a row)
- "HILL" (vendor, from undefined; has a row)
- "Hyd-Mech" (vendor, from undefined; has a row)
- "John Henry Foster" (vendor, from undefined; has a row)
- "Master Fluid" (vendor, from undefined; has a row)
- "Metal Supply Co" (vendor, from undefined; has a row)
- "Staffmark" (vendor, from undefined; has a row)
- "Aetrium" (customer, from undefined; has a row)
- "Brightline Medical" (customer, from undefined; has a row)
- "BSE" (customer, from undefined; has a row)
- "Cohu" (customer, from undefined; has a row)
- "Exatron" (customer, from undefined; has a row)
- "Montana Instruments" (customer, from undefined; has a row)
- "Toro" (customer, from undefined; has a row)
- "Alexander Ruiz" (employee, from undefined; has a row)
- "John Fraley" (employee, from undefined; has a row)
- "Karl Moberg" (employee, from undefined; has a row)
- "Brian Lowe" (employee, from undefined; has a row)
- "Lucas Petit" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Tomas Reyes" (employee, from undefined; has a row)
- "Marisol Vega" (employee, from undefined; has a row)
- "4140-BAR-1.25" (material, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "FL-HYSTER" (equipment, from undefined; has a row)
- "FL-TOYOTA" (equipment, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (employee, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "PO 4471" (customer purchase order, from ux-w11; names more than one row)
- "3260357" (production job, from ux-z01; has a row)
- "the new HILL set" (equipment, from ux-z04; valid without a row)
- "the Exatron burr problem" (problem, from ux-af04; unlabelled)
- "3260455" (certified job, from ux-al04; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (employee, temporary worker, from ux-an15; valid without a row)
- "Corvane Medical" (customer, from ux-aq12; valid without a row)
- "break room coffee maker" (equipment, from ux-at03; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Coolant topped up and rechecked at 7.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at the dock: Toyota forklift backed up without the backup beeper working. Nobody hurt. Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing; operator Diep Nguyen heard grinding at low RPM. Replacement bearing ordered from machine builder, about 10 days out." [the label: filed, change]
- ux-aq07: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge GAGE-PIN-OLD is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51042
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped band saw blade on Hyd-Mech saw; old blade returned to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gauge set retired from INSPECT-2 and replaced by new HILL pin gauge set, in use from 2026-11-08","Status":"Closed"}
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Thanksgiving: plant closed Thu-Fri; shipping pickups move to Wednesday"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until spindle bearing replaced; bearing on order, about 10 days out"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-HYSTER","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (19):

- graph_relate {"a":"part","b":"job step","dependency":"none","how":"came in late, apparently from how the shop schedules the"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_link_note {"how":"same matter: this suspect across-the-board scheduling issue would explain the INSPECT-2 delays behind Exatron's EPP-D98 parts","note":"ux-m01"} -> give \
- graph_link_note {"how":"same matter: another inspection backup, pointing to scheduling of the step rather than a one-off","note":"ux-note 13"} -> give \
- graph_relate {"a":"this note","b":"job step","dependency":"none","how":"blames the late cryo-optic parts on how the shop schedules the"} -> give \
- graph_link_note {"how":"same matter: another starting rate set between supervisors and HR","note":"marker-4"} -> give \
- graph_relate {"a":"this note","b":"i2","how":"reports fewer setup errors on","dependency":"none"} -> \
- graph_link {"node":"material","words":"titanium and aluminum bar"} -> this note is already linked to i37 \
- graph_relate {"a":"i33","b":"i3","how":"can run setups on his own from next Monday","dependency":"none"} -> i33 and i3 are already related in this note
- graph_link_note {"note":"ux-aa03","how":"same matter — sets the new dosing the concentration checks work to"} -> give \
- graph_link {"node":"event","words":"layoffs"} -> this note is already linked to i74 \
- graph_relate {"a":"i23","b":"i75","dependency":"none","how":"will take partial shipments of"} -> i23 and i75 are already related in this note
- graph_link_note {"how":"reports the first partial shipment after Exatron agreed to take partial shipments","note":"ux-aj02"} -> give \
- graph_link_note {"how":"reports first shipment of 250 of the 500 floaters on that order","note":"ux-ag03"} -> give \
- graph_link_note {"how":"follows up: puts the light-duty restriction to work at the deburr bench","note":"ux-am12"} -> give \
- graph_link {"node":"commitment","words":"forklift certification"} -> this note is already linked to i89 \
- graph_link_note {"note":"ux-aq12","how":"follows up: after the meeting about a possible order, Corvane wants 20 sample parts before placing it"} -> give \
- graph_relate {"b":"i88","how":"is a job for","a":"i97","dependency":"none"} -> i97 and i88 are already related in this note
- graph_link_note {"note":"marker-1","how":"bears on — both are the owners' confidential plans for the shop's future"} -> give \
- graph_relate {"b":"i32","dependency":"none","how":"records a lifting limit for","a":"this note"} -> \

Caller calls refused (13):

- people_create_record {"entity":"dbo_Employee","data":{"First_Name":"Traernax","Last_Name":"Lindqvist","Status":"Active","Hire_Date":"2026-11-02","Pay_Rate":23.75},"node":"i52"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"entity":"dbo_Maintenance","data":{"Work_Center":"CNC 1","Status":"Closed","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Near miss at the dock: Toyota forklift backed up without the backup beeper working. Nobody hurt. Beeper tagged out unti -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Purchase_Order","node":"i67","data":{"Order_Date":"2026-11-10","Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder; abou -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Vendor":null,"Order_Date":"2026-11-10","Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder; about 10 days out","Status":"Open -> Request validation failed: Invalid value for field Vendor in request body.
- trade_create_record {"data":{"Sales_Order":51041,"Customer":"EXATRON","Order_Date":"2026-11-10","Status":"Open"},"entity":"dbo_Sales_Order","node":"i68"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_read_records {"after":"W3siRW50aXR5TmFtZSI6ImRib19NYXRlcmlhbCIsIkZpZWxkTmFtZSI6IkFMLTYwNjEtQkFSLTIiLCJEaXJlY3Rpb24iOjB9XQ==","entity":"dbo_Material","first":1} -> Pagination token is not well formed because AL-6061-BAR-2 is not valid.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i76"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_create_record {"entity":"dbo_Maintenance","data":{"Equipment":"FL-HYSTER","Description":"Slow leak in the front left tire","Status":"Open"},"node":"i79"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_read_records {"entity":"dbo_Employee","first":1,"select":"*"} -> Invalid field to be returned requested: *
- production_create_record {"data":{"Description":"Break room coffee maker quit again","Status":"Open"},"entity":"dbo_Maintenance","node":"i96"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_create_record {"node":"i88","data":{"First_Name":"Kayla","Status":"Active","Type":"Permanent","Hire_Date":"2026-12-01"},"entity":"dbo_Employee"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.

Graph rules broken (0):

- none

## combo-2

New nodes made with no search for that name before it (7):

- ux-note 13: "job 3260356" (searched for "Alexander", "inspect", "Exatron", "EPP-D98-1-A")
- ux-y02: "accounting" (searched for "HILL", "gage pin")
- ux-z04: "the new HILL set" (searched for "pin gage", "pin gauge")
- ux-aa05: "the beeper" (searched for "forklift", "dock")
- ux-ac13: "C1" (searched for "Rack C", "titanium", "Brightline")
- ux-ac13: "C2" (searched for "Rack C", "titanium", "Brightline")
- ux-ar02: "20 sample parts" (searched for "Corvane")

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (3):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "the aluminum"): not linked; searches: "Rack C", "titanium", "Brightline"
- ux-am06: mssql:dbo_Vendor:STAFFMRK (existing i18 "STAFFMRK"): not linked; searches: "Andre", "Staffmark", "assignment"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade"

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i91 "job 3260455"): not linked; searches: "Brightline", "blank"

Where the recurring names landed (14):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "the CNC 2 warm-up problem" under problem (unlabelled)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "the Exatron burr problem" under problem (unlabelled)
- "Brightline price hold" under commitment (unwanted)
- "strained his back" under event (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under temporary worker (valid without a row)
- "three saw blades" under purchase order, resource (unlabelled)
- "Corvane Medical" under customer (valid without a row)
- "Kayla accepted the permanent job" under decision (unlabelled)

Re-flagged nodes (5):

- ux-ad15 "Rack C" (storage place): none by score; true no row
- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row
- ux-ak06 "payroll" (department): none by score; true no row
- ux-am15 "light duty for two weeks" (decision): none by score; true no row

Worker's nodes with a row still unflagged at the end (2):

- "the dock" (storage place; work_center:shipping)
- "Brightline's PO" (customer purchase order; sales_order:51036)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (2):

- "Hyd-Mech blade" i54 (equipment:saw-blade) after i41 (seeded)
- "the dock" i70 (work_center:shipping) after i10 (seeded)

Links to a seeded node the key does not expect (19):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "Hyd-Mech" (vendor:hydmech)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj09: "FL-TOYOTA" (equipment:fl-toyota)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (48):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" in part (2 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." (2 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (6 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (3 matches): plain rank 2, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (3):

- graph_relate: 10
- graph_link: 3
- graph_link_note: 7

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (2):

- ux-aa05 "the dock" (storage place): flagged none by score; true production; scores people 0.05, production 0.27, trade 0.06; evidence production 0, people 0, trade 0
- ux-al04 "Brightline's PO" (customer purchase order): flagged none by score; true trade; scores production 0.08, people 0.03, trade 0.26; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (55):

- "CNC 1" is under work center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under work center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under work center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under work center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under work center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under work center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under work center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under work center; its row work_center:inspect-2 wants Work Center
- "SAW" is under work center; its row work_center:saw wants Work Center
- "SHIPPING" is under work center; its row work_center:shipping wants Work Center
- "Blaser" is under vendor; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under vendor; its row vendor:hangster wants Vendor
- "HILL" is under vendor; its row vendor:hill wants Vendor
- "Hyd-Mech" is under vendor; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under vendor; its row vendor:johnh wants Vendor
- "Master Fluid" is under vendor; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under vendor; its row vendor:metalsup wants Vendor
- "Staffmark" is under vendor; its row vendor:staffmrk wants Vendor
- "Aetrium" is under customer; its row customer:aetrium wants Customer
- "Brightline Medical" is under customer; its row customer:brightline wants Customer
- "BSE" is under customer; its row customer:bse wants Customer
- "Cohu" is under customer; its row customer:cohu-ca wants Customer
- "Exatron" is under customer; its row customer:exatron wants Customer
- "Montana Instruments" is under customer; its row customer:montana wants Customer
- "Toro" is under customer; its row customer:toro wants Customer
- "Alexander Ruiz" is under employee; its row employee:alexr wants Employee
- "John Fraley" is under employee; its row employee:fraj wants Employee
- "Karl Moberg" is under employee; its row employee:karlm wants Employee
- "Brian Lowe" is under employee; its row employee:lowb wants Employee
- "Lucas Petit" is under employee; its row employee:lucasp wants Employee
- "Diep Nguyen" is under employee; its row employee:ngdt wants Employee
- "Diep Nguyen" is under employee; its row employee:ngud wants Employee
- "Tomas Reyes" is under employee; its row employee:reyt wants Employee
- "Marisol Vega" is under employee; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "FL-HYSTER" is under equipment; its row equipment:fl-hyster wants Equipment
- "FL-TOYOTA" is under equipment; its row equipment:fl-toyota wants Equipment
- "GAGE-PIN-OLD" is under equipment; its row equipment:gage-pin-old wants Equipment
- "SAW-BLADE" is under equipment; its row equipment:saw-blade wants Equipment
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "Hyd-Mech blade" is under equipment; its row equipment:saw-blade wants Equipment
- "job 3260356" is under production job; its row job:3260356 wants Job
- "Job 3260372" is under certified job; its row job:3260372 wants Job
- "job 3260357" is under production job; its row job:3260357 wants Job
- "the dock" is under storage place; its row work_center:shipping wants Work Center
- "job 3260410" is under production job; its row job:3260410 wants Job
- "Brightline's PO" is under customer purchase order; its row sales_order:51036 wants Sales Order
- "job 3260455" is under production job; its row job:3260455 wants Job

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 5, event 4, resource 9, decision 8, action 0, person 2, employee 10, temporary worker 2, company 1, customer 9, vendor 10, department 3, work center 10, equipment 6, material 3, part 6, storage place 4, order 0, sales order 2, purchase order 2, customer purchase order 2, production job 4, certified job 1, job step 0, work done 1, problem 6.

The class tree combo-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - person: 2
        - employee: 10
        - temporary worker: 2
    - company: 1
        - customer: 9
        - vendor: 10
    - department: 3
- commitment: 5
    - order: 0
        - sales order: 2
        - purchase order: 2
        - customer purchase order: 2
    - production job: 4
        - certified job: 1
    - job step: 0
- event: 4
    - decision: 8
    - action: 0
        - work done: 1
    - problem: 6
- resource: 9
    - work center: 10
    - equipment: 6
    - material: 3
    - part: 6
    - storage place: 4

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (13):

- Organization
- Customer
- Vendor
- Employee
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment
- Material
- Work Center

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (2):

- "replacement bearing": purchase order + resource
- "three saw blades": purchase order + resource

Nodes that have a row and sit under a grown subclass of its class (1):

- "Job 3260372" is an instance of certified job; its row job:3260372 is of Job

Relationships between instances, each with how it stands against the source (90):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [covers setups until is trained] "Traernax Lindqvist" -> not judged
- marker-5: "Hyd-Mech blade" [is sent back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- ux-note 13: "job 3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "job 3260356" [makes part] "EPP-D98-1-A" -> not judged
- ux-note 13: "job 3260356" [waits on inspection at] "INSPECT-2"; "job 3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants an earlier batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2" [is down until gauge is recalibrated] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-t06: "Job 3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is sold to] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of work for] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a PO from] "Toro" -> not judged
- ux-w11: "PO 4471" [is to be rushed ahead of the work for] "BSE" -> not judged
- ux-y02: "HILL" [invoiced the shop for] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-y02: "accounting" [is asking about the invoice for] "GAGE-PIN-OLD" -> not judged
- ux-z01: "job 3260357" [is a job for] "Exatron" -> not judged
- ux-z01: "job 3260357" [waits on inspection at] "FINAL INSP"; "job 3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "the new HILL set" [is the new pin gauge set in use on] "INSPECT-2" -> not judged
- ux-z04: "the new HILL set" [is a pin gauge set supplied by] "HILL" -> not judged
- ux-z04: "GAGE-PIN-OLD" [is retired and replaced by] "the new HILL set" -> not judged
- ux-z04: "GAGE-PIN-OLD" [was the pin gauge set on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z05: "Thanksgiving closure" [closes] "the plant" -> not judged
- ux-z05: "shipping pickups" [move to Wednesday because of] "Thanksgiving closure" -> not judged
- ux-aa05: "the beeper" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aa05: "FL-TOYOTA" [backs up at] "the dock" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "the CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "the CNC 2 warm-up problem" [is to be fixed with] "replacement bearing"; "the CNC 2 warm-up problem" depends on "replacement bearing" -> not judged
- ux-ab02: "CNC 2" [to run at reduced speed until the arrival of] "replacement bearing"; "CNC 2" depends on "replacement bearing" -> not judged
- ux-ab02: "Diep Nguyen" [heard the spindle grinding at low RPM on] "CNC 2" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab05: "Exatron" [placed] "the repeat order" -> not judged
- ux-ab05: "the repeat order" [is for] "job 3260357" -> not judged
- ux-ab05: "job 3260357" [needs] "4140-BAR-1.25"; "job 3260357" depends on "4140-BAR-1.25" -> not judged
- ux-ab06: "the gap" [left idle] "CNC 3" -> not judged
- ux-ab06: "the gap" [is to be covered by] "two second-shift CNC operator openings"; "the gap" depends on "two second-shift CNC operator openings" -> not judged
- ux-ab06: "Diep Nguyen" [will train the hire from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ac13: "C1" [was split from] "Rack C" -> not judged
- ux-ac13: "C2" [was split from] "Rack C" -> not judged
- ux-ad03: "Tomas Reyes" [spent his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own from next Monday] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1" -> not judged
- ux-ad15: "TI-BAR-1" [is stored in] "C2" -> not judged
- ux-af04: "no plans for layoffs" [answers the layoff worry raised by] "the Exatron burr problem" -> not judged
- ux-af04: "the Exatron burr problem" [is a burr problem on parts for] "Exatron" -> not judged
- ux-ag03: "Exatron" [placed] "a new order for 500 floaters" -> not judged
- ux-ag03: "a new order for 500 floaters" [is for] "job 3260410" -> not judged
- ux-ag03: "job 3260410" [is a job for] "Exatron" -> not judged
- ux-ag03: "a new order for 500 floaters" [is an order for 500] "EPP-D98-2-B" -> not judged
- ux-ai04: "Brightline Medical" [agreed to] "Brightline price hold" -> not judged
- ux-ai04: "Brightline price hold" [is contingent on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March" -> not judged
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100" -> not judged
- ux-ai04: "deliver the blanks by March" [is to deliver] "BL-BLANK-100" -> not judged
- ux-aj02: "Exatron" [moved the due date of (to December 12)] "a new order for 500 floaters" -> not judged
- ux-aj02: "Exatron" [will take partial shipments of] "job 3260410" -> not judged
- ux-aj09: "forklift tire leak" [is a slow tire leak on] "FL-TOYOTA" -> not judged
- ux-ak03: "EPP-D98-2-B" [first 250 shipped to] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-ak06: "payroll biweekly" [is a decision about] "payroll" -> not judged
- ux-al04: "Brightline's PO" [is a PO from] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is an order for 2,000] "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [is for] "job 3260455" -> not judged
- ux-al04: "job 3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "job 3260455" [is a job for 2,000] "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [is priced under] "Brightline price hold" -> not judged
- ux-am02: "BL-BLANK-100" [is sold to] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is supplied by] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "strained his back" [is a strained back of] "Tomas Reyes" -> not judged
- ux-am12: "light duty for two weeks" [is light duty for] "Tomas Reyes" -> not judged
- ux-am12: "light duty for two weeks" [follows from] "strained his back"; "light duty for two weeks" depends on "strained his back" -> not judged
- ux-am15: "Tomas Reyes" [is on light duty at this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the floater price for] "Exatron" -> not judged
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-aq01: "running CNC 5 this afternoon" [is run by] "Diep Nguyen" -> not judged
- ux-aq01: "running CNC 5 this afternoon" [runs at] "CNC 5" -> not judged
- ux-aq07: "three saw blades" [is an order of saw blades for] "SAW" -> not judged
- ux-aq10: "layoff plan" [hinges on a drop in volume from] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-ar02: "Corvane Medical" [wants] "20 sample parts" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-at03: "coffee maker quit again" [is a breakdown on] "break room coffee maker" -> not judged
- ux-au04: "Kayla" [accepted] "the permanent job" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is the acceptance by] "Kayla" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is the acceptance of] "the permanent job" -> not judged
- ux-aw10: "no lifting over 20 pounds for two weeks" [is a lifting limit for] "Diep Nguyen" -> not judged

Phrases used (73):

- is a job for (5)
- waits on inspection at (4)
- is for (3)
- is stored in (3)
- is sold to (2)
- is a po from (2)
- is a problem on (2)
- placed (2)
- was split from (2)
- quoted coolant cheaper than (2)
- is the rehire's new record for the same person as (1)
- is in early talks to buy (1)
- covers setups until is trained (1)
- is sent back to for resharpening (1)
- makes part (1)
- wants an earlier batch of (1)
- is checking material for (1)
- is down until gauge is recalibrated (1)
- is on overtime to clear the backlog of work for (1)
- is to be rushed ahead of the work for (1)
- invoiced the shop for (1)
- is asking about the invoice for (1)
- is the new pin gauge set in use on (1)
- is a pin gauge set supplied by (1)
- is retired and replaced by (1)
- was the pin gauge set on (1)
- closes (1)
- move to wednesday because of (1)
- backs up at (1)
- covers shipping sign-off for (1)
- is to be fixed with (1)
- to run at reduced speed until the arrival of (1)
- heard the spindle grinding at low rpm on (1)
- needs (1)
- left idle (1)
- is to be covered by (1)
- will train the hire from (1)
- spent his first week on (1)
- is cleared by to run setups on his own from next monday (1)
- answers the layoff worry raised by (1)
- is a burr problem on parts for (1)
- is an order for 500 (1)
- agreed to (1)
- is contingent on (1)
- holds the unit price of (1)
- is to deliver (1)
- moved the due date of (to december 12) (1)
- will take partial shipments of (1)
- is a slow tire leak on (1)
- first 250 shipped to (1)
- is a decision about (1)
- is an order for 2,000 (1)
- is a job for 2,000 (1)
- is priced under (1)
- is supplied by (1)
- is a strained back of (1)
- is light duty for (1)
- follows from (1)
- is on light duty at this week (1)
- is off this week instead of (1)
- raises the floater price for (1)
- raises the price of (1)
- is run by (1)
- runs at (1)
- is an order of saw blades for (1)
- hinges on a drop in volume from (1)
- wants (1)
- is posted next to (1)
- is a breakdown on (1)
- accepted (1)
- is the acceptance by (1)
- is the acceptance of (1)
- is a lifting limit for (1)

Dependencies (13):

- marker-5: "Hyd-Mech blade" [is sent back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "job 3260356" [waits on inspection at] "INSPECT-2"; "job 3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down until gauge is recalibrated] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD"
- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-z01: "job 3260357" [waits on inspection at] "FINAL INSP"; "job 3260357" depends on "FINAL INSP"
- ux-ab02: "the CNC 2 warm-up problem" [is to be fixed with] "replacement bearing"; "the CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ab02: "CNC 2" [to run at reduced speed until the arrival of] "replacement bearing"; "CNC 2" depends on "replacement bearing"
- ux-ab05: "job 3260357" [needs] "4140-BAR-1.25"; "job 3260357" depends on "4140-BAR-1.25"
- ux-ab06: "the gap" [is to be covered by] "two second-shift CNC operator openings"; "the gap" depends on "two second-shift CNC operator openings"
- ux-ai04: "Brightline price hold" [is contingent on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March"
- ux-am12: "light duty for two weeks" [follows from] "strained his back"; "light duty for two weeks" depends on "strained his back"
- ux-aq10: "layoff plan" [hinges on a drop in volume from] "Exatron"; "layoff plan" depends on "Exatron"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (4):

- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of work for] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the shop for] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (9):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ab02: "Diep Nguyen" [heard the spindle grinding at low RPM on] "CNC 2" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [spent his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own from next Monday] "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on light duty at this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (20):

- marker-5: "Hyd-Mech blade" [is sent back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-z05: "Thanksgiving closure" [closes] "the plant"
- ux-z05: "shipping pickups" [move to Wednesday because of] "Thanksgiving closure"
- ux-aa05: "FL-TOYOTA" [backs up at] "the dock"
- ux-ab02: "the CNC 2 warm-up problem" [is to be fixed with] "replacement bearing"; "the CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ab02: "CNC 2" [to run at reduced speed until the arrival of] "replacement bearing"; "CNC 2" depends on "replacement bearing"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ac13: "C1" [was split from] "Rack C"
- ux-ac13: "C2" [was split from] "Rack C"
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1"
- ux-ad15: "TI-BAR-1" [is stored in] "C2"
- ux-ai04: "Brightline Medical" [agreed to] "Brightline price hold"
- ux-ai04: "Brightline price hold" [is contingent on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March"
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a slow tire leak on] "FL-TOYOTA"
- ux-al04: "Brightline's PO" [is priced under] "Brightline price hold"
- ux-am12: "strained his back" [is a strained back of] "Tomas Reyes"
- ux-am12: "light duty for two weeks" [follows from] "strained his back"; "light duty for two weeks" depends on "strained his back"
- ux-as08: "holiday schedule" [is posted next to] "the time clock"
- ux-at03: "coffee maker quit again" [is a breakdown on] "break room coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (18):

- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech blade" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "Job 3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "job 3260356" (production job): no node stands for that row
- ux-z04: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-aa03: created dbo_Maintenance 4, filed on "CNC 1" (work center): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "the beeper" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "the CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: created dbo_Purchase_Order 3, filed on "replacement bearing" (purchase order, resource): no node stands for that row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (work center): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "the repeat order" (sales order): no node stands for that row
- ux-ab05: updated dbo_Job 3260357, filed on "job 3260357" (production job): no node stands for that row
- ux-ag03: created dbo_Sales_Order 51042, filed on "a new order for 500 floaters" (sales order): no node stands for that row
- ux-ag03: updated dbo_Job 3260410, filed on "job 3260410" (production job): no node stands for that row
- ux-aj02: updated dbo_Job 3260410, filed on "job 3260410" (production job): no node stands for that row
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (part): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (purchase order, resource): no node stands for that row

Expected links with the right oracle relationship and no resolved key (7):

- ux-note 13: mssql:dbo_Job:3260356 is named by "job 3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "Job 3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "job 3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "job 3260357" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "job 3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "job 3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "job 3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (6):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ab02: mssql:dbo_Maintenance:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-am06: mssql:dbo_Vendor:STAFFMRK
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (17):

- "Trirniox" (resource): Trirniox
- "Hyd-Mech blade" (equipment): a second node for equipment:saw-blade, which i41 already stands for
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "Thanksgiving closure" (event): the note's own event
- "the dock" (storage place): a second node for work_center:shipping, which i10 already stands for
- "replacement bearing" (purchase order, resource): the spindle bearing
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "the new coolant" (resource): the new coolant
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "strained his back" (event): the note's own event
- "holiday schedule" (resource): holiday schedule
- "the time clock" (resource): time clock
- "break room coffee maker" (resource): coffee maker

Unlabelled nodes (27):

- "Skanduzz" (agent, from marker-1)
- "accounting" (department, from ux-y02)
- "the plant" (resource, from ux-z05)
- "shipping pickups" (event, from ux-z05)
- "the beeper" (problem, from ux-aa05)
- "HR" (department, from ux-aa07)
- "the CNC 2 warm-up problem" (problem, from ux-ab02)
- "the repeat order" (sales order, from ux-ab05)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "the gap" (problem, from ux-ab06)
- "the Exatron burr problem" (problem, from ux-af04)
- "no plans for layoffs" (decision, from ux-af04)
- "a new order for 500 floaters" (sales order, from ux-ag03)
- "deliver the blanks by March" (commitment, from ux-ai04)
- "payroll" (department, from ux-ai06)
- "payroll biweekly" (decision, from ux-ak06)
- "light duty for two weeks" (decision, from ux-am12)
- "exatron price increase" (decision, from ux-an02)
- "running CNC 5 this afternoon" (work done, from ux-aq01)
- "three saw blades" (purchase order, resource, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker quit again" (problem, from ux-at03)
- "the permanent job" (commitment, from ux-au04)
- "Kayla accepted the permanent job" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "no lifting over 20 pounds for two weeks" (decision, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (person; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (person; likely people)
- "the new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (temporary worker; likely people)
- "Corvane Medical" (customer; likely trade)

Two nodes for one row (2):

- work_center:shipping: "SHIPPING" i10 (resolved) and "the dock" i70
- equipment:saw-blade: "SAW-BLADE" i41 (resolved) and "Hyd-Mech blade" i54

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

- "the dock" is an instance of storage place; its row work_center:shipping is of Work Center
- "Brightline's PO" is an instance of customer purchase order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (2):

- ux-aa05 "the dock" (storage place): related none by score (people 0.05, production 0.27, trade 0.06); true production
- ux-al04 "Brightline's PO" (customer purchase order): related none by score (production 0.08, people 0.03, trade 0.26); true trade

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (16):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (person): related people by score (people 0.9, trade 0.03, production 0.03); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by score (people 0.87, production 0.05, trade 0.1); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (people 0.03, production 0.51, trade 0.04); unwanted
- ux-z04 "the new HILL set" (equipment): related production by the class node (); valid without a row
- ux-ab02 "replacement bearing" (purchase order, resource): related trade by the class node (); unwanted
- ux-ae15 "the new coolant" (resource): related production by score (production 0.62, people 0.03, trade 0.15); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (production 0.07, people 0.54, trade 0.04); valid without a row
- ux-an15 "Kayla" (person): related people by score (trade 0.05, people 0.84, production 0.04); valid without a row
- ux-aq12 "Corvane Medical" (customer): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (resource): related production by score (production 0.7, people 0.06, trade 0.07); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i54: filed on i54 "Hyd-Mech blade" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i61: filed on i61 "Job 3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i57: filed on i57 "job 3260356" (not a row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i1: filed on i1 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i69: filed on i69 "the beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i72: filed on i72 "the CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 3, named i73: filed on i73 "replacement bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i2: filed on i2 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i74: filed on i74 "the repeat order" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i64: filed on i64 "job 3260357" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, named i84: filed on i84 "a new order for 500 floaters" (not a row the node is tied to)
- ux-ag03: updated dbo_Job 3260410, named i83: filed on i83 "job 3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i83: filed on i83 "job 3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i88: filed on i88 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i46: filed on i46 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i98: filed on i98 "three saw blades" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (0):

- none

New nodes with a likely relationship the caller never came back for (63):

- "CNC 3" (work center, from undefined; has a row)
- "CNC 4" (work center, from undefined; has a row)
- "CNC 5" (work center, from undefined; has a row)
- "DEBURR" (work center, from undefined; has a row)
- "FINAL INSP" (work center, from undefined; has a row)
- "SAW" (work center, from undefined; has a row)
- "SHIPPING" (work center, from undefined; has a row)
- "Blaser" (vendor, from undefined; has a row)
- "Hangsterfer's" (vendor, from undefined; has a row)
- "HILL" (vendor, from undefined; has a row)
- "Hyd-Mech" (vendor, from undefined; has a row)
- "John Henry Foster" (vendor, from undefined; has a row)
- "Master Fluid" (vendor, from undefined; has a row)
- "Metal Supply Co" (vendor, from undefined; has a row)
- "Staffmark" (vendor, from undefined; has a row)
- "Aetrium" (customer, from undefined; has a row)
- "Brightline Medical" (customer, from undefined; has a row)
- "BSE" (customer, from undefined; has a row)
- "Cohu" (customer, from undefined; has a row)
- "Exatron" (customer, from undefined; has a row)
- "Montana Instruments" (customer, from undefined; has a row)
- "Toro" (customer, from undefined; has a row)
- "Alexander Ruiz" (employee, from undefined; has a row)
- "John Fraley" (employee, from undefined; has a row)
- "Karl Moberg" (employee, from undefined; has a row)
- "Brian Lowe" (employee, from undefined; has a row)
- "Lucas Petit" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Tomas Reyes" (employee, from undefined; has a row)
- "Marisol Vega" (employee, from undefined; has a row)
- "4140-BAR-1.25" (material, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "FL-HYSTER" (equipment, from undefined; has a row)
- "FL-TOYOTA" (equipment, from undefined; has a row)
- "GAGE-PIN-OLD" (equipment, from undefined; has a row)
- "SAW-BLADE" (equipment, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (person, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "PO 4471" (customer purchase order, from ux-w11; names more than one row)
- "the new HILL set" (equipment, from ux-z04; valid without a row)
- "the gap" (problem, from ux-ab06; unlabelled)
- "the new coolant" (resource, from ux-ae15; unwanted)
- "the Exatron burr problem" (problem, from ux-af04; unlabelled)
- "job 3260455" (production job, from ux-al04; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (temporary worker, from ux-an15; valid without a row)
- "running CNC 5 this afternoon" (work done, from ux-aq01; unlabelled)
- "Corvane Medical" (customer, from ux-aq12; valid without a row)
- "break room coffee maker" (resource, from ux-at03; unwanted)
- "coffee maker quit again" (problem, from ux-at03; unlabelled)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target; topped up and rechecked at 7 percent","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at dock: forklift backed up without backup beeper working (nobody hurt). Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing — Diep Nguyen heard grinding at low RPM; not the warm-up routine. Run CNC 2 at reduced speed until replacement bearing arrives (~2026-11-20)." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gage is recalibrated (GAGE-PIN-OLD)" [the label: filed, current] (EXTRA COLUMNS)
- ux-z01: updated Job 3260356: Shipped_Quantity 0 -> 800, Status "Active" -> "Complete" [the label: filed, change] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ab05: updated Job 3260357: Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51042
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (8):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":null,"Work_Center":"SAW","Opened":"2026-11-01","Description":"Hyd-Mech band saw blade swapped; old blade sent back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until gage is recalibrated (GAGE-PIN-OLD)" -> "New HILL pin gage set in use from 2026-11-08 (replaces retired GAGE-PIN-OLD)"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until replacement spindle bearing arrives (~2026-11-20)"
- ux-ab02: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"","Description":"Replacement spindle bearing for CNC 2","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (20):

- graph_relate {"a":"this note","b":"i3","dependency":"none","how":"reports second shift runs"} -> \
- graph_relate {"a":"this note","b":"i5","dependency":"none","how":"reports second shift runs"} -> \
- graph_relate {"a":"this note","b":"i27","dependency":"none","how":"directs a question to"} -> \
- graph_link {"node":"part","words":"socket"} -> this note is already linked to i44 \
- graph_relate {"a":"part","b":"job step","dependency":"a depends on b","how":"are late when scheduling of the inspection step is off"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"this note","b":"part","dependency":"none","how":"reports customers complaining of late deliveries of cryo-optic parts"} -> give \
- graph_relate {"a":"this note","b":"job step","dependency":"none","how":"puts those late cryo-optic parts down to scheduling of the inspection step"} -> give \
- graph_link_note {"note":"ux-y02","how":"same matter: the new HILL pin set is now in use, the invoiced old one retired"} -> give \
- graph_link_note {"note":"ux-m01","how":"follows up: the gauge trouble at INSPECT-2 ends with the old set retired and a new one in use"} -> give \
- graph_relate {"dependency":"none","how":"is to be kept between supervisors and","b":"i71","a":"this note"} -> \
- graph_relate {"a":"i73","b":"i2","how":"is a replacement spindle bearing for","dependency":"none"} -> i73 and i2 are already related in this note
- graph_link {"node":"material","words":"titanium"} -> this note is already linked to i37 \
- graph_link {"words":"aluminum","node":"material"} -> this note is already linked to i37 \
- graph_link_note {"how":"corrects — this note gives the racks the opposite contents (C1 aluminum, C2 titanium)","note":"ux-ac13"} -> give \
- graph_link_note {"how":"follows up: Exatron sent the new order for 500 floaters after wanting the next batch earlier","note":"ux-note 14"} -> give \
- graph_relate {"a":"i23","b":"i84","dependency":"none","how":"will take partial shipments of"} -> i23 and i84 are already related in this note
- graph_link_note {"how":"answers (Exatron settles for December 12 and partial shipments)","note":"ux-note 14"} -> give \
- graph_link_note {"note":"ux-af04","how":"follows up: updates the no-layoffs answer — the owners now hold a contingency layoff plan"} -> give \
- graph_relate {"a":"this note","b":"i100","dependency":"none","how":"is a meeting about a possible order with"} -> \
- graph_link_note {"note":"ux-ao04","how":"follows up — she goes permanent December 1, so the temp extension through January is superseded"} -> give \

Caller calls refused (9):

- production_create_record {"data":{"Description":"Near miss at dock: forklift backed up without backup beeper working (nobody hurt). Beeper tagged out until maintenance replaces it.","Equipment":" -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i32"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Description":"Replacement spindle bearing for CNC 2","Order_Date":"2026-11-10","Status":"Open"},"node":"i73"} -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2","Order_Date":"2026-11-10","Status":"Open","Vendor":null},"node":"i73","entity":"dbo_Purchase_Order"} -> Request validation failed: Invalid value for field Vendor in request body.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i74"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"keys":{"Material":"AL-6061-BAR-2"},"entity":"dbo_Material","fields":{"Location":"Rack C1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"Rack C2"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i84"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Slow leak in the front left tire.","Equipment":"FL-TOYOTA","Status":"Open"},"node":"i88"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## A-1

New nodes made with no search for that name before it (9):

- ux-y02: "accounting" (searched for "HILL", "gage")
- ux-z04: "the new HILL set" (searched for "pin gauge")
- ux-ab02: "replacement bearing" (searched for "CNC 2", "warm-up", "Diep", "spindle")
- ux-ac13: "C1" (searched for "Rack C", "Brightline", "titanium")
- ux-ac13: "C2" (searched for "Rack C", "Brightline", "titanium")
- ux-ag03: "the new order" (searched for "floaters", "3260410", "new order")
- ux-ao12: "exatron dispute" (searched for "invoice")
- ux-au04: "kayla accepted" (no search in the note)
- ux-av06: "owner retiring" (searched for "retire", "sell the shop")

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (3):

- ux-z01: mssql:dbo_Work_Center:FINAL INSP (existing i7 "FINAL INSP"): not linked; searches: "3260357", "FINAL INSP"
- ux-am06: mssql:dbo_Vendor:STAFFMRK (existing i18 "STAFFMRK"): not linked; searches: "Andre", "Staffmark"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "band saw", "saw blade"

Expected links to an existing node, (c), not linked (3):

- ux-ac13: mssql:dbo_Material:TI-BAR-1 (existing i37 "TI-BAR-1"): a new node made instead; searches: "Rack C", "Brightline", "titanium"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "the aluminum"): not linked; searches: "Rack C", "Brightline", "titanium"
- ux-am02: mssql:dbo_Job:3260455 (existing i90 "job 3260455"): not linked; searches: "Brightline", "blank"

Where the recurring names landed (16):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "coolant concentration" under problem (unlabelled)
- "CNC 2 warm-up problem" under problem (has a row)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "brightline price hold" under commitment (unwanted)
- "tomas injury" under event (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under temporary worker (valid without a row)
- "kayla extended" under decision (unlabelled)
- "three saw blades" under purchase order (unlabelled)
- "Corvane Medical" under company (valid without a row)
- "kayla accepted" under action, decision (unlabelled)

Re-flagged nodes (4):

- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row
- ux-ak06 "payroll" (department): none by score; true no row
- ux-al04 "brightline price hold" (commitment): none by score; true no row

Worker's nodes with a row still unflagged at the end (2):

- "the dock" (storage place; work_center:shipping)
- "Brightline's PO" (customer purchase order; sales_order:51036)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (3):

- "Hyd-Mech blade" i54 (equipment:saw-blade) after i41 (seeded)
- "the dock" i71 (work_center:shipping) after i10 (seeded)
- "Brightline titanium bar" i80 (material:ti-bar-1) after i37 (seeded)

Links to a seeded node the key does not expect (18):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "Hyd-Mech" (vendor:hydmech)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-ac13: "Brightline Medical" (customer:brightline)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj09: "FL-TOYOTA" (equipment:fl-toyota)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (49):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" in work center (1 matches): plain rank 1, jev rank -
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (9 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in employee (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol" in person (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in employee (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (9 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" in person (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" in material (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr" (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (8 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (2 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (3 matches): plain rank 2, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (3):

- graph_link_note: 7
- graph_relate: 10
- graph_replace_relationship: 1

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (2):

- ux-aa05 "the dock" (storage place): flagged none by score; true production; scores production 0.3, people 0.05, trade 0.05; evidence production 0, people 0, trade 0
- ux-al04 "Brightline's PO" (customer purchase order): flagged none by score; true trade; scores production 0.08, people 0.02, trade 0.32; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (57):

- "CNC 1" is under work center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under work center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under work center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under work center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under work center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under work center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under work center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under work center; its row work_center:inspect-2 wants Work Center
- "SAW" is under work center; its row work_center:saw wants Work Center
- "SHIPPING" is under work center; its row work_center:shipping wants Work Center
- "Blaser" is under vendor; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under vendor; its row vendor:hangster wants Vendor
- "HILL" is under vendor; its row vendor:hill wants Vendor
- "Hyd-Mech" is under vendor; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under vendor; its row vendor:johnh wants Vendor
- "Master Fluid" is under vendor; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under vendor; its row vendor:metalsup wants Vendor
- "Staffmark" is under vendor; its row vendor:staffmrk wants Vendor
- "Aetrium" is under customer; its row customer:aetrium wants Customer
- "Brightline Medical" is under customer; its row customer:brightline wants Customer
- "BSE" is under customer; its row customer:bse wants Customer
- "Cohu" is under customer; its row customer:cohu-ca wants Customer
- "Exatron" is under customer; its row customer:exatron wants Customer
- "Montana Instruments" is under customer; its row customer:montana wants Customer
- "Toro" is under customer; its row customer:toro wants Customer
- "Alexander Ruiz" is under employee; its row employee:alexr wants Employee
- "John Fraley" is under employee; its row employee:fraj wants Employee
- "Karl Moberg" is under employee; its row employee:karlm wants Employee
- "Brian Lowe" is under employee; its row employee:lowb wants Employee
- "Lucas Petit" is under employee; its row employee:lucasp wants Employee
- "Diep Nguyen" is under employee; its row employee:ngdt wants Employee
- "Diep Nguyen" is under employee; its row employee:ngud wants Employee
- "Tomas Reyes" is under employee; its row employee:reyt wants Employee
- "Marisol Vega" is under employee; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "FL-HYSTER" is under equipment; its row equipment:fl-hyster wants Equipment
- "FL-TOYOTA" is under equipment; its row equipment:fl-toyota wants Equipment
- "GAGE-PIN-OLD" is under equipment; its row equipment:gage-pin-old wants Equipment
- "SAW-BLADE" is under equipment; its row equipment:saw-blade wants Equipment
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "Hyd-Mech blade" is under equipment; its row equipment:saw-blade wants Equipment
- "3260356" is under production job; its row job:3260356 wants Job
- "3260372" is under certified job; its row job:3260372 wants Job
- "3260357" is under production job; its row job:3260357 wants Job
- "the dock" is under storage place; its row work_center:shipping wants Work Center
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "Brightline titanium bar" is under material; its row material:ti-bar-1 wants Material
- "3260410" is under production job; its row job:3260410 wants Job
- "Brightline's PO" is under customer purchase order; its row sales_order:51036 wants Sales Order
- "3260455" is under production job; its row job:3260455 wants Job

Notes where the worker made no call (0):

- none

Nodes by class: agent 0, commitment 4, event 7, resource 5, decision 8, action 1, person 1, employee 11, temporary worker 2, company 2, customer 8, vendor 10, department 3, work center 10, equipment 9, material 4, part 6, storage place 4, order 0, sales order 2, purchase order 2, customer purchase order 2, production job 4, certified job 1, job step 0, work done 0, problem 6.

The class tree A-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - person: 1
        - employee: 11
        - temporary worker: 2
    - company: 2
        - customer: 8
        - vendor: 10
    - department: 3
- commitment: 4
    - order: 0
        - sales order: 2
        - purchase order: 2
        - customer purchase order: 2
    - production job: 4
        - certified job: 1
    - job step: 0
- event: 7
    - decision: 8
    - action: 1
        - work done: 0
    - problem: 6
- resource: 5
    - work center: 10
    - equipment: 9
    - material: 4
    - part: 6
    - storage place: 4

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (13):

- Organization
- Customer
- Vendor
- Employee
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment
- Material
- Work Center

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (1):

- "kayla accepted": action + decision

Nodes that have a row and sit under a grown subclass of its class (1):

- "3260372" is an instance of certified job; its row job:3260372 is of Job

Relationships between instances, each with how it stands against the source (92):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-4: "Grazzalt" [covers setups until is trained] "Traernax Lindqvist" -> not judged
- marker-5: "Hyd-Mech blade" [was supplied by] "Hyd-Mech"; "Hyd-Mech blade" depends on "Hyd-Mech" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron"; "3260356" depends on "Exatron" -> not judged
- ux-note 13: "3260356" [makes] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants the next batch of (earlier)] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "Lucas Petit" [reports the downtime of] "INSPECT-2" (through Time_Punch 3) -> agrees
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is sold to] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-w05: "Lucas Petit" [works overtime to clear the backlog of] "Exatron"; "Exatron" depends on "Lucas Petit" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a purchase order from] "Toro"; "PO 4471" depends on "Toro" -> not judged
- ux-w11: "PO 4471" [is asked to be moved ahead of] "BSE" -> not judged
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron" -> not judged
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z01: "3260356" [shipped Thursday, having cleared] "INSPECT-2" -> not judged
- ux-z04: "the new HILL set" [replaces] "GAGE-PIN-OLD" -> not judged
- ux-z04: "the new HILL set" [is in use at] "INSPECT-2" -> not judged
- ux-z04: "the new HILL set" [is supplied by] "HILL" -> not judged
- ux-z04: "GAGE-PIN-OLD" [was in use at] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z05: "Thanksgiving closure" [is a closure of] "the plant" -> not judged
- ux-z05: "Thanksgiving closure" [moves the shipping pickups at] "SHIPPING" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [happened at] "the dock" -> not judged
- ux-aa05: "forklift near miss" [involved] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [involved] "beeper tagged out" -> not judged
- ux-aa05: "beeper tagged out" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aa05: "the beeper" [is the backup beeper on] "FL-TOYOTA" -> not judged
- ux-aa05: "the beeper" [is tagged out until replaced by] "maintenance"; "the beeper" depends on "maintenance" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "Diep Nguyen" [heard the grinding of] "CNC 2 warm-up problem" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [waits on] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing" -> not judged
- ux-ab02: "CNC 2" [runs at reduced speed until the arrival of] "replacement bearing"; "CNC 2" depends on "replacement bearing" -> not judged
- ux-ab05: "Exatron" [placed] "the repeat order"; "the repeat order" depends on "Exatron" -> not judged
- ux-ab05: "the repeat order" [is for] "3260357"; "the repeat order" depends on "3260357" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [are to cover the staffing gap on] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings" -> not judged
- ux-ab06: "Diep Nguyen" [will train whoever starts in] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "C1" [is a split of] "Rack C" -> not judged
- ux-ac13: "C2" [is a split of] "Rack C" -> not judged
- ux-ac13: "Brightline titanium bar" [is in] "C1" -> not judged
- ux-ac13: "Brightline titanium bar" [is the titanium bar of] "Brightline Medical" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own from next Monday] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "Brightline titanium bar" [is in] "C2" -> not judged
- ux-ad15: "AL-6061-BAR-2" [is in] "C1" -> not judged
- ux-af04: "Exatron burr problem" [is a problem concerning] "Exatron" -> not judged
- ux-ag03: "Exatron" [placed it] "the new order"; "the new order" depends on "Exatron" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron"; "3260410" depends on "Exatron" -> not judged
- ux-ag03: "the new order" [is for] "3260410"; "the new order" depends on "3260410" -> not judged
- ux-ag03: "the new order" [is an order for 500 of] "EPP-D98-2-B" -> not judged
- ux-ai04: "Brightline Medical" [is bound by] "brightline price hold" -> not judged
- ux-ai04: "brightline price hold" [waits on] "deliver the blanks by March"; "brightline price hold" depends on "deliver the blanks by March" -> not judged
- ux-ai04: "brightline price hold" [holds the unit price of] "BL-BLANK-100" -> not judged
- ux-ai04: "deliver the blanks by March" [is a delivery of] "BL-BLANK-100" -> not judged
- ux-ai04: "deliver the blanks by March" [is a delivery for] "Brightline Medical" -> not judged
- ux-aj02: "Exatron" [will take partial shipments of] "the new order" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline Medical"; "3260455" depends on "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is a purchase order from] "Brightline Medical"; "Brightline's PO" depends on "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is for] "3260455"; "Brightline's PO" depends on "3260455" -> not judged
- ux-al04: "Brightline's PO" [is an order for 2,000 of] "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [is priced at the unit price held by] "brightline price hold" -> not judged
- ux-al04: "3260455" [is a job for 2,000 of] "BL-BLANK-100" -> not judged
- ux-am02: "BL-BLANK-100" [runs at about a 22 percent margin for] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp supplied by] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is a back injury of] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on light duty at this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off instead of this week] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the floater price for] "Exatron" -> not judged
- ux-an02: "exatron price increase" [raises the unit price of] "EPP-D98-2-B" -> not judged
- ux-ao04: "kayla extended" [extends the temp assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute with] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [are ordered for] "SAW" -> not judged
- ux-ar02: "Corvane Medical" [wants] "20 sample parts" -> not judged
- ux-as08: "the holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "kayla accepted" [is the permanent-job acceptance by] "Kayla" -> not judged
- ux-au13: "the new mats" [are a big help at] "CNC 3" -> not judged
- add-01: "AL-6061-BAR-2" [is in] "C2" -> not judged
- add-01: "Brightline titanium bar" [is in] "C1" -> not judged
- add-02: "Exatron" [pushed the due date of back again to December 19] "3260410" -> not judged
- add-03: "Tomas Reyes" [is back on the saw from Monday] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- add-03: "Tomas Reyes" [has finished light duty at] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- add-05: "diep cleared" [is the doctor's clearance of] "Diep Nguyen" -> not judged
- add-12: "PO 4471" [goes ahead of] "BSE" -> not judged

Phrases used (71):

- is a job for (5)
- is a problem on (5)
- is in (5)
- waits on (4)
- is for (3)
- is a purchase order from (2)
- involved (2)
- is a split of (2)
- quoted coolant cheaper than (2)
- is the rehire's new record for the same person as (1)
- covers setups until is trained (1)
- was supplied by (1)
- goes back to for resharpening (1)
- makes (1)
- wants the next batch of (earlier) (1)
- is checking material for (1)
- reports the downtime of (1)
- is sold to (1)
- works overtime to clear the backlog of (1)
- is asked to be moved ahead of (1)
- invoiced at the old price (1)
- shipped thursday, having cleared (1)
- replaces (1)
- is in use at (1)
- is supplied by (1)
- was in use at (1)
- is a closure of (1)
- moves the shipping pickups at (1)
- happened at (1)
- is the backup beeper on (1)
- is tagged out until replaced by (1)
- covers shipping sign-off for (1)
- heard the grinding of (1)
- runs at reduced speed until the arrival of (1)
- placed (1)
- are to cover the staffing gap on (1)
- will train whoever starts in (1)
- is the titanium bar of (1)
- finished his first week on (1)
- is cleared by to run setups on his own from next monday (1)
- is a problem concerning (1)
- placed it (1)
- is an order for 500 of (1)
- is bound by (1)
- holds the unit price of (1)
- is a delivery of (1)
- is a delivery for (1)
- will take partial shipments of (1)
- is an order for 2,000 of (1)
- is priced at the unit price held by (1)
- is a job for 2,000 of (1)
- runs at about a 22 percent margin for (1)
- is a temp supplied by (1)
- is a back injury of (1)
- is on light duty at this week (1)
- is off instead of this week (1)
- raises the floater price for (1)
- raises the unit price of (1)
- extends the temp assignment of (1)
- is a dispute with (1)
- is running (1)
- are ordered for (1)
- wants (1)
- is posted next to (1)
- is the permanent-job acceptance by (1)
- are a big help at (1)
- pushed the due date of back again to december 19 (1)
- is back on the saw from monday (1)
- has finished light duty at (1)
- is the doctor's clearance of (1)
- goes ahead of (1)

Dependencies (23):

- marker-5: "Hyd-Mech blade" [was supplied by] "Hyd-Mech"; "Hyd-Mech blade" depends on "Hyd-Mech"
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "3260356" [is a job for] "Exatron"; "3260356" depends on "Exatron"
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE"
- ux-w05: "Lucas Petit" [works overtime to clear the backlog of] "Exatron"; "Exatron" depends on "Lucas Petit"
- ux-w11: "PO 4471" [is a purchase order from] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron"
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-aa05: "the beeper" [is tagged out until replaced by] "maintenance"; "the beeper" depends on "maintenance"
- ux-ab02: "CNC 2 warm-up problem" [waits on] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ab02: "CNC 2" [runs at reduced speed until the arrival of] "replacement bearing"; "CNC 2" depends on "replacement bearing"
- ux-ab05: "Exatron" [placed] "the repeat order"; "the repeat order" depends on "Exatron"
- ux-ab05: "the repeat order" [is for] "3260357"; "the repeat order" depends on "3260357"
- ux-ab06: "two second-shift CNC operator openings" [are to cover the staffing gap on] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings"
- ux-ag03: "Exatron" [placed it] "the new order"; "the new order" depends on "Exatron"
- ux-ag03: "3260410" [is a job for] "Exatron"; "3260410" depends on "Exatron"
- ux-ag03: "the new order" [is for] "3260410"; "the new order" depends on "3260410"
- ux-ai04: "brightline price hold" [waits on] "deliver the blanks by March"; "brightline price hold" depends on "deliver the blanks by March"
- ux-al04: "3260455" [is a job for] "Brightline Medical"; "3260455" depends on "Brightline Medical"
- ux-al04: "Brightline's PO" [is a purchase order from] "Brightline Medical"; "Brightline's PO" depends on "Brightline Medical"
- ux-al04: "Brightline's PO" [is for] "3260455"; "Brightline's PO" depends on "3260455"
- ux-am06: "Andre" [is a temp supplied by] "Staffmark"; "Andre" depends on "Staffmark"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (2):

- ux-w05: "Lucas Petit" [works overtime to clear the backlog of] "Exatron"; "Exatron" depends on "Lucas Petit" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (10):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own from next Monday] "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on light duty at this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off instead of this week] "SAW" (no Time_Punch row points at both)
- add-03: "Tomas Reyes" [is back on the saw from Monday] "SAW" (no Time_Punch row points at both)
- add-03: "Tomas Reyes" [has finished light duty at] "DEBURR" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (26):

- marker-5: "Hyd-Mech blade" [was supplied by] "Hyd-Mech"; "Hyd-Mech blade" depends on "Hyd-Mech"
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-z05: "Thanksgiving closure" [is a closure of] "the plant"
- ux-z05: "Thanksgiving closure" [moves the shipping pickups at] "SHIPPING"
- ux-aa05: "forklift near miss" [happened at] "the dock"
- ux-aa05: "the beeper" [is tagged out until replaced by] "maintenance"; "the beeper" depends on "maintenance"
- ux-ab02: "CNC 2 warm-up problem" [waits on] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ab02: "CNC 2" [runs at reduced speed until the arrival of] "replacement bearing"; "CNC 2" depends on "replacement bearing"
- ux-ac13: "C1" [is a split of] "Rack C"
- ux-ac13: "C2" [is a split of] "Rack C"
- ux-ac13: "Brightline titanium bar" [is in] "C1"
- ux-ac13: "Brightline titanium bar" [is the titanium bar of] "Brightline Medical"
- ux-ad15: "Brightline titanium bar" [is in] "C2"
- ux-ad15: "AL-6061-BAR-2" [is in] "C1"
- ux-af04: "Exatron burr problem" [is a problem concerning] "Exatron"
- ux-ai04: "Brightline Medical" [is bound by] "brightline price hold"
- ux-ai04: "brightline price hold" [waits on] "deliver the blanks by March"; "brightline price hold" depends on "deliver the blanks by March"
- ux-ai04: "brightline price hold" [holds the unit price of] "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA"
- ux-al04: "Brightline's PO" [is priced at the unit price held by] "brightline price hold"
- ux-am12: "tomas injury" [is a back injury of] "Tomas Reyes"
- ux-as08: "the holiday schedule" [is posted next to] "the time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"
- ux-au13: "the new mats" [are a big help at] "CNC 3"
- add-01: "AL-6061-BAR-2" [is in] "C2"
- add-01: "Brightline titanium bar" [is in] "C1"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (21):

- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech blade" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (production job): no node stands for that row
- ux-z01: updated dbo_Job_Operation 5, filed on "3260356" (production job): no node stands for that row
- ux-z01: updated dbo_Job_Operation 6, filed on "3260356" (production job): no node stands for that row
- ux-z04: created dbo_Maintenance 4, filed on "GAGE-PIN-OLD" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "beeper tagged out" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (work center): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "the repeat order" (sales order): no node stands for that row
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140-BAR-1.25" (material): no node stands for that row [ANOTHER CLASS]
- ux-ab05: updated dbo_Job 3260357, filed on "3260357" (production job): no node stands for that row
- ux-ag03: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-ag03: created dbo_Sales_Order 51042, filed on "the new order" (sales order): no node stands for that row
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (part): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (purchase order): no node stands for that row
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (10):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ac13: mssql:dbo_Material:TI-BAR-1 is named by "Brightline titanium bar" (likely production)
- ux-ad15: mssql:dbo_Material:TI-BAR-1 is named by "Brightline titanium bar" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (6):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-am06: mssql:dbo_Vendor:STAFFMRK
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (20):

- "year-end bonus pool" (decision): the bonus pool
- "Hyd-Mech blade" (equipment): a second node for equipment:saw-blade, which i41 already stands for
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "Thanksgiving closure" (event): the note's own event
- "the dock" (storage place): a second node for work_center:shipping, which i10 already stands for
- "maintenance" (department): maintenance (the crew)
- "replacement bearing" (purchase order): the spindle bearing
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "Brightline titanium bar" (material): a second node for material:ti-bar-1, which i37 already stands for
- "the new coolant" (resource): the new coolant
- "Exatron burr problem" (problem): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "tomas injury" (event): the note's own event
- "the time clock" (resource): time clock
- "break room coffee maker" (equipment): coffee maker
- "the new mats" (equipment): the new mats

Unlabelled nodes (25):

- "accounting" (department, from ux-y02)
- "the plant" (resource, from ux-z05)
- "coolant concentration" (problem, from ux-aa03)
- "forklift near miss" (event, from ux-aa05)
- "the beeper" (equipment, from ux-aa05)
- "beeper tagged out" (problem, from ux-aa05)
- "the repeat order" (sales order, from ux-ab05)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "the new order" (sales order, from ux-ag03)
- "deliver the blanks by March" (commitment, from ux-ai04)
- "payroll" (department, from ux-ai06)
- "exatron price increase" (decision, from ux-an02)
- "kayla extended" (decision, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "three saw blades" (purchase order, from ux-aq07)
- "20 sample parts" (commitment, from ux-ar02)
- "the holiday schedule" (resource, from ux-as08)
- "coffee maker broken" (problem, from ux-at03)
- "kayla accepted" (action, decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "diep cleared" (event, from add-05)
- "Saturday overtime double time" (decision, from add-08)
- "pay stays weekly" (decision, from add-09)
- "year-end get-together" (event, from add-10)
- "coolant concentration target" (decision, from add-11)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (employee; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (person; likely people)
- "the new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (temporary worker; likely people)
- "Corvane Medical" (company; likely trade)

Two nodes for one row (3):

- work_center:shipping: "SHIPPING" i10 (resolved) and "the dock" i71
- material:ti-bar-1: "TI-BAR-1" i37 (resolved) and "Brightline titanium bar" i80
- equipment:saw-blade: "SAW-BLADE" i41 (resolved) and "Hyd-Mech blade" i54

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

Nodes that have a row and sit under another class (3):

- "the dock" is an instance of storage place; its row work_center:shipping is of Work Center
- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "Brightline's PO" is an instance of customer purchase order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (2):

- ux-aa05 "the dock" (storage place): related none by score (production 0.3, people 0.05, trade 0.05); true production
- ux-al04 "Brightline's PO" (customer purchase order): related none by score (production 0.08, people 0.02, trade 0.32); true trade

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (18):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (employee): related people by the class node (); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by score (people 0.89, production 0.04, trade 0.09); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (production 0.59, trade 0.04, people 0.04); unwanted
- ux-z04 "the new HILL set" (equipment): related production by the class node (); valid without a row
- ux-ab02 "replacement bearing" (purchase order): related trade by the class node (); unwanted
- ux-ae15 "the new coolant" (resource): related production by score (production 0.59, trade 0.18, people 0.04); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (people 0.5, production 0.04, trade 0.06); valid without a row
- ux-an15 "Kayla" (person): related people by score (people 0.86, production 0.05, trade 0.04); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (equipment): related production by the class node (); unwanted
- ux-au13 "the new mats" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (21):

- marker-5: created dbo_Maintenance 3, named i54: filed on i54 "Hyd-Mech blade" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i60: filed on i60 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "3260356" (not a row the node is tied to)
- ux-z01: updated dbo_Job_Operation 5, named i56: filed on i56 "3260356" (not a row the node is tied to)
- ux-z01: updated dbo_Job_Operation 6, named i56: filed on i56 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i40: filed on i40 "GAGE-PIN-OLD" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i67: filed on i67 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i70: filed on i70 "beeper tagged out" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i73: filed on i73 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i2: filed on i2 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i75: filed on i75 "the repeat order" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i35: filed on i35 "4140-BAR-1.25" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i63: filed on i63 "3260357" (not a row the node is tied to)
- ux-ag03: updated dbo_Job 3260410, named i84: filed on i84 "3260410" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, named i83: filed on i83 "the new order" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i84: filed on i84 "3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i88: filed on i88 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i46: filed on i46 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i97: filed on i97 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i103: filed on i103 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (0):

- none

New nodes with a likely relationship the caller never came back for (62):

- "CNC 1" (work center, from undefined; has a row)
- "CNC 3" (work center, from undefined; has a row)
- "CNC 4" (work center, from undefined; has a row)
- "CNC 5" (work center, from undefined; has a row)
- "DEBURR" (work center, from undefined; has a row)
- "FINAL INSP" (work center, from undefined; has a row)
- "SAW" (work center, from undefined; has a row)
- "SHIPPING" (work center, from undefined; has a row)
- "Blaser" (vendor, from undefined; has a row)
- "Hangsterfer's" (vendor, from undefined; has a row)
- "HILL" (vendor, from undefined; has a row)
- "Hyd-Mech" (vendor, from undefined; has a row)
- "John Henry Foster" (vendor, from undefined; has a row)
- "Master Fluid" (vendor, from undefined; has a row)
- "Metal Supply Co" (vendor, from undefined; has a row)
- "Staffmark" (vendor, from undefined; has a row)
- "Aetrium" (customer, from undefined; has a row)
- "Brightline Medical" (customer, from undefined; has a row)
- "BSE" (customer, from undefined; has a row)
- "Cohu" (customer, from undefined; has a row)
- "Exatron" (customer, from undefined; has a row)
- "Montana Instruments" (customer, from undefined; has a row)
- "Toro" (customer, from undefined; has a row)
- "Alexander Ruiz" (employee, from undefined; has a row)
- "John Fraley" (employee, from undefined; has a row)
- "Karl Moberg" (employee, from undefined; has a row)
- "Brian Lowe" (employee, from undefined; has a row)
- "Lucas Petit" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Tomas Reyes" (employee, from undefined; has a row)
- "Marisol Vega" (employee, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "FL-HYSTER" (equipment, from undefined; has a row)
- "FL-TOYOTA" (equipment, from undefined; has a row)
- "SAW-BLADE" (equipment, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (employee, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "PO 4471" (customer purchase order, from ux-w11; names more than one row)
- "the beeper" (equipment, from ux-aa05; unlabelled)
- "replacement bearing" (purchase order, from ux-ab02; unwanted)
- "Brightline titanium bar" (material, from ux-ac13; unwanted)
- "the new coolant" (resource, from ux-ae15; unwanted)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "3260455" (production job, from ux-al04; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (temporary worker, from ux-an15; valid without a row)
- "Corvane Medical" (company, from ux-aq12; valid without a row)
- "break room coffee maker" (equipment, from ux-at03; unwanted)
- "the new mats" (equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4%, below 6-8% target. Topped up and rechecked at 7%.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper on Toyota forklift not working; beeper tagged out until maintenance replaces it. Near miss at dock 2026-11-09, nobody hurt.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; operator reports slow spindle warm-up. Diagnosed: worn spindle bearing, not the warm-up routine - Diep heard spindle grinding at low RPM. Replacement bearing ordered from the machine builder, ~10 days out; run CNC 2 at reduced speed until it arrives." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibrated" [the label: filed, current] (EXTRA COLUMNS)
- ux-z01: updated Job 3260356: Shipped_Quantity 0 -> 800, Status "Active" -> "Complete" [the label: filed, change] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ab05: updated Job 3260357: Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51042
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (11):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Old Hyd-Mech band saw blade swapped out and sent to Breskund for resharpening","Status":"Open"} [a marker record: no label]
- ux-z01: updated Job_Operation 5: Status "Active" -> "Complete"
- ux-z01: updated Job_Operation 6: Status "Open" -> "Complete"
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gauge set retired; new HILL pin gauge set now in use","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until replacement spindle bearing arrives (~2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire.","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again; not working","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (18):

- graph_link_note {"note":"ux-note 13","how":"follows up — the inspect backup now a downtime until gauge recalibration"} -> give \
- graph_relate {"a":"i62","b":"this note","dependency":"none","how":"is asking about"} -> \
- graph_relate {"a":"this note","b":"i2","dependency":"none","how":"credits fewer setup errors on"} -> \
- graph_relate {"a":"i29","b":"i34","dependency":"none","how":"covers shipping sign-off for, while out the week of November 16"} -> give \
- graph_relate {"a":"this note","b":"i35","dependency":"none","how":"says to buy"} -> \
- graph_link_note {"how":"follows up: Diep trained the first starter, Tomas Reyes, who can now run setups on his own","note":"ux-ab06"} -> give \
- graph_link_note {"how":"follows up: Diep trained the first starter, who now runs setups on his own","note":"ux-ab06"} -> give \
- graph_link_note {"note":"ux-ac13","how":"corrects"} -> this note is already linked to ux-ac13
- graph_link_note {"how":"follows up — the new 500-floater order is the next batch of EPP-D98-2-B Exatron wanted earlier","note":"ux-note 14"} -> give \
- graph_link_note {"how":"follows up the floater order: due date now December 12, partial shipments accepted","note":"ux-ag03"} -> give \
- graph_relate {"a":"this note","how":"ends the assignment of","b":"i91","dependency":"none"} -> \
- graph_relate {"b":"i33","a":"i92","how":"puts on light duty for two weeks","dependency":"none"} -> i92 and i33 are already related in this note
- graph_relate {"a":"this note","b":"i23","how":"waits on the volume of","dependency":"a depends on b"} -> \
- graph_link_note {"note":"ux-af04","how":"follows up"} -> this note is already linked to ux-af04
- graph_relate {"a":"this note","b":"i98","how":"is a meeting with","dependency":"none"} -> \
- graph_relate {"a":"i98","b":"i99","dependency":"a depends on b","how":"places its order only after"} -> i98 and i99 are already related in this note
- graph_replace_relationship {"a":"i98","b":"i99","dependency":"a depends on b","how":"wants","relationship":"x81"} -> i98 and i99 are already related in this note
- graph_relate {"a":"i99","b":"i98","dependency":"b depends on a","how":"are wanted before the order from"} -> i99 and i98 are already related in this note

Caller calls refused (13):

- trade_create_record {"node":"i53","entity":"dbo_Vendor","data":{"Name":"Breskund","Supplies":"blade resharpening"}} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"entity":"dbo_Maintenance","data":{"Work_Center":"CNC 1","Description":"Coolant concentration read 4%, below 6-8% target. Topped up and rechecked at 7%.","Status":"Close -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Backup beeper on Toyota forklift not working; beeper tagged out until maintenance replaces it. Near miss at dock 2026-11-09, nobody hurt.","Equipm -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i32"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2 (vertical machining center), ordered from the machine builder; about 10 days out","Order_Date":"2026-11-10", -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i75"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Description":"4140 bar","Status":"Open","Vendor":"METALSUP"},"entity":"dbo_Purchase_Order","node":"i35"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i83"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_update_record {"entity":"dbo_Sales_Order","fields":{"Partial_Shipments":true,"Promised_Date":"2026-12-12"},"keys":{"Sales_Order":51042},"node":"i83"} -> Invalid request body. Either insufficient or extra fields supplied.
- trade_update_record {"entity":"dbo_Sales_Order","fields":{"Promised_Date":"2026-12-12"},"keys":{"Sales_Order":51042},"node":"i83"} -> Invalid request body. Either insufficient or extra fields supplied.
- trade_update_record {"entity":"dbo_Sales_Order","fields":{"Promised_Date":"2026-12-12"},"keys":{"Sales_Order":"51042"},"node":"i83"} -> Invalid request body. Either insufficient or extra fields supplied.
- production_create_record {"data":{"Description":"Slow leak in front left tire.","Equipment":"FL-TOYOTA","Status":"Open"},"node":"i88","entity":"dbo_Maintenance"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_read_records {"entity":"dbo_Time_Punch","filter":"Employee eq 'REYT'","first":5,"after":"W3siRW50aXR5TmFtZSI6ImRib19Kb2JfT3BlcmF0aW9uIiwiRmllbGROYW1lIjoiSm9iX09wZXJhdGlvbiIsIkZpZWxkVm -> Pagination token is not well formed because Job_Operation is not valid.

Graph rules broken (0):

- none

## A-2

New nodes made with no search for that name before it (3):

- ux-z04: "new HILL set" (searched for "pin gage")
- ux-ac13: "C2" (searched for "Rack C", "C1", "titanium", "Brightline")
- ux-ao12: "exatron dispute" (searched for "invoice")

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (3):

- ux-w05: mssql:dbo_Employee:LUCASP (existing i30 "Lucas"): not linked; searches: "Lucas"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "AL-6061-BAR-2"): not linked; searches: "Rack C", "C1", "titanium", "Brightline"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade"

Expected links to an existing node, (c), not linked (0):

- none

Where the recurring names landed (16):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "CNC 2 warm-up problem" under problem (has a row)
- "run CNC 2 at reduced speed" under decision (unlabelled)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "brightline price hold" under commitment (unwanted)
- "tomas injury" under event (unwanted)
- "Kayla" under temporary worker, employee (valid without a row)
- "Kayla's forklift certification" under commitment (unlabelled)
- "Kayla's temp assignment" under commitment (unlabelled)
- "three saw blades" under purchase order (unlabelled)
- "Corvane Medical" under company (valid without a row)
- "Kayla's permanent job" under commitment (unlabelled)

Re-flagged nodes (5):

- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row
- ux-ak06 "payroll" (agent): none by score; true no row
- ux-al04 "brightline price hold" (commitment): none by score; true no row
- ux-am02 "brightline price hold" (commitment): none by score; true no row

Worker's nodes with a row still unflagged at the end (1):

- "the dock" (storage place; work_center:shipping)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (1):

- "the dock" i66 (work_center:shipping) after i10 (seeded)

Links to a seeded node the key does not expect (23):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW" (work_center:saw)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m01: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-ac13: "Brightline Medical" (customer:brightline)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj09: "FL-TOYOTA" (equipment:fl-toyota)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (53):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (5 matches): plain rank 5, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in person (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in person (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" in vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" in vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" in vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr" (1 matches): plain rank 1, jev rank -; linked
- ux-an02 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (3 matches): plain rank 2, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (3 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (2 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (4):

- graph_relate: 11
- graph_replace_relationship: 4
- graph_link_note: 6
- graph_list_instances: 1

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (1):

- ux-aa05 "the dock" (storage place): flagged none by score; true production; scores production 0.27, trade 0.05, people 0.04; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (54):

- "CNC 1" is under work center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under work center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under work center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under work center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under work center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under work center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under work center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under work center; its row work_center:inspect-2 wants Work Center
- "SAW" is under work center; its row work_center:saw wants Work Center
- "SHIPPING" is under work center; its row work_center:shipping wants Work Center
- "Blaser" is under vendor; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under vendor; its row vendor:hangster wants Vendor
- "HILL" is under vendor; its row vendor:hill wants Vendor
- "Hyd-Mech" is under vendor; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under vendor; its row vendor:johnh wants Vendor
- "Master Fluid" is under vendor; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under vendor; its row vendor:metalsup wants Vendor
- "Staffmark" is under vendor; its row vendor:staffmrk wants Vendor
- "Aetrium" is under customer; its row customer:aetrium wants Customer
- "Brightline Medical" is under customer; its row customer:brightline wants Customer
- "BSE" is under customer; its row customer:bse wants Customer
- "Cohu" is under customer; its row customer:cohu-ca wants Customer
- "Exatron" is under customer; its row customer:exatron wants Customer
- "Montana Instruments" is under customer; its row customer:montana wants Customer
- "Toro" is under customer; its row customer:toro wants Customer
- "Alexander Ruiz" is under employee; its row employee:alexr wants Employee
- "John Fraley" is under employee; its row employee:fraj wants Employee
- "Karl Moberg" is under employee; its row employee:karlm wants Employee
- "Brian Lowe" is under employee; its row employee:lowb wants Employee
- "Lucas Petit" is under employee; its row employee:lucasp wants Employee
- "Diep Nguyen" is under employee; its row employee:ngdt wants Employee
- "Diep Nguyen" is under employee; its row employee:ngud wants Employee
- "Tomas Reyes" is under employee; its row employee:reyt wants Employee
- "Marisol Vega" is under employee; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "FL-HYSTER" is under equipment; its row equipment:fl-hyster wants Equipment
- "FL-TOYOTA" is under equipment; its row equipment:fl-toyota wants Equipment
- "GAGE-PIN-OLD" is under equipment; its row equipment:gage-pin-old wants Equipment
- "SAW-BLADE" is under equipment; its row equipment:saw-blade wants Equipment
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "3260356" is under production job; its row job:3260356 wants Job
- "3260372" is under certified job; its row job:3260372 wants Job
- "3260357" is under production job; its row job:3260357 wants Job
- "the dock" is under storage place; its row work_center:shipping wants Work Center
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "3260410" is under production job; its row job:3260410 wants Job
- "3260455" is under certified job; its row job:3260455 wants Job

Notes where the worker made no call (0):

- none

Nodes by class: agent 2, commitment 5, event 5, resource 4, decision 11, action 2, person 1, employee 12, temporary worker 2, company 2, customer 8, vendor 10, department 0, work center 10, equipment 6, material 3, part 6, storage place 4, order 0, sales order 0, purchase order 2, customer purchase order 1, production job 3, certified job 2, job step 0, work done 0, problem 4.

The class tree A-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 2
    - person: 1
        - employee: 12
        - temporary worker: 2
    - company: 2
        - customer: 8
        - vendor: 10
    - department: 0
- commitment: 5
    - order: 0
        - sales order: 0
        - purchase order: 2
        - customer purchase order: 1
    - production job: 3
        - certified job: 2
    - job step: 0
- event: 5
    - decision: 11
    - action: 2
        - work done: 0
    - problem: 4
- resource: 4
    - work center: 10
    - equipment: 6
    - material: 3
    - part: 6
    - storage place: 4

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (13):

- Organization
- Customer
- Vendor
- Employee
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment
- Material
- Work Center

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (1):

- "Kayla": temporary worker + employee

Nodes that have a row and sit under a grown subclass of its class (2):

- "3260372" is an instance of certified job; its row job:3260372 is of Job
- "3260455" is an instance of certified job; its row job:3260455 is of Job

Relationships between instances, each with how it stands against the source (89):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [covers setups at] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups at] "CNC 5" -> not judged
- marker-4: "Grazzalt" [covers setups until] "Traernax Lindqvist"; "Grazzalt" depends on "Traernax Lindqvist" -> not judged
- marker-5: "SAW-BLADE" [is the blade on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-5: "SAW-BLADE" [goes back to] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a job making part] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants an earlier batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job quoted for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is a socket sold to] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-w05: "Lucas Petit" [is on overtime Saturday to clear the backlog of] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "Toro" [wants rushed] "PO 4471" -> not judged
- ux-w11: "PO 4471" [is asked to be moved ahead of the work for] "BSE" -> not judged
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is a job for] "Exatron" -> not judged
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "new HILL set" [is supplied by] "HILL" -> not judged
- ux-z04: "new HILL set" [replaces] "GAGE-PIN-OLD" -> not judged
- ux-z04: "INSPECT-2" [uses] "new HILL set" -> not judged
- ux-z05: "thanksgiving closure" [closes the plant of] "Skanduzz" -> not judged
- ux-z05: "thanksgiving closure" [moves the pickups at] "SHIPPING" -> not judged
- ux-aa05: "forklift near miss" [is a near miss involving] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [happened at] "the dock" -> not judged
- ux-aa14: "Brian Lowe" [is covering shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "Diep Nguyen" [heard the grinding of] "CNC 2 warm-up problem" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [waits on the arrival of] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing" -> not judged
- ux-ab02: "replacement bearing" [is a replacement spindle bearing for] "CNC 2" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [is to run at reduced speed] "CNC 2" -> not judged
- ux-ab05: "buy the 4140 bar before the December 1 price increase" [is to buy] "4140-BAR-1.25" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [are to cover the staffing gap that left idle] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings" -> not judged
- ux-ab06: "Diep Nguyen" [will train whoever fills] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "Rack C" [is now split into] "C1" -> not judged
- ux-ac13: "Rack C" [is now split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is in] "C1" -> not judged
- ux-ad03: "Tomas Reyes can run setups on his own from next Monday" [is a decision by] "Diep Nguyen" -> not judged
- ux-ad03: "Tomas Reyes can run setups on his own from next Monday" [lets] "Tomas Reyes" -> not judged
- ux-ad03: "Tomas Reyes" [has finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-ae15: "With the new coolant the dosing changes to 6 percent instead of 5" [sets the dosing of] "the new coolant"; "With the new coolant the dosing changes to 6 percent instead of 5" depends on "the new coolant" -> not judged
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron" -> not judged
- ux-ag03: "3260410" [makes 500 of] "EPP-D98-2-B" -> not judged
- ux-ai04: "brightline price hold" [is a price hold Brightline Medical agreed to] "Brightline Medical" -> not judged
- ux-ai04: "brightline price hold" [holds through Q2 only if the blanks are delivered by March] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-aj02: "Exatron" [will take partial shipments of] "3260410" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA" -> not judged
- ux-ak03: "first floaters shipped" [shipped the first 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment for] "Exatron" -> not judged
- ux-ak03: "first floaters shipped" [is a partial shipment of] "3260410" -> not judged
- ux-ak06: "Payroll switches to biweekly from January" [switches the pay cycle of] "payroll" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "3260455" [makes 2,000 of] "BL-BLANK-100" -> not judged
- ux-al04: "3260455" [is priced at the price held by] "brightline price hold" -> not judged
- ux-am06: "Andre" [is a temp supplied by] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is a back strain injury of] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on light duty at] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "raising Exatron's floater price to 15.10 from January" [is a price increase for] "Exatron" -> not judged
- ux-an02: "raising Exatron's floater price to 15.10 from January" [raises the floater price of] "EPP-D98-2-B" -> not judged
- ux-an15: "Kayla" [wants to get] "Kayla's forklift certification" -> not judged
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute with] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is an order of blades for] "SAW" -> not judged
- ux-aq10: "layoff plan" [is a layoff plan contingent on the volume of] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla's permanent job" [is the permanent job of] "Kayla" -> not judged
- ux-au13: "new mats" [are a big help at] "CNC 3" -> not judged
- add-01: "C1" [holds] "TI-BAR-1" -> not judged
- add-01: "C2" [holds] "AL-6061-BAR-2" -> not judged
- add-02: "Exatron" [pushed the due date of] "3260410" -> not judged
- add-03: "Tomas Reyes" [is back on] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- add-03: "Tomas Reyes" [is no longer on light duty at] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- add-07: "thanksgiving pickups" [reschedules the carrier pickups during] "thanksgiving closure" -> not judged
- add-09: "Payroll switches to biweekly from January" [does not switch the pay cycle of] "payroll" -> not judged
- add-11: "coolant concentration target is now 7 to 9 percent" [sets the concentration target of] "the new coolant" -> not judged
- add-12: "PO 4471" [is confirmed to go ahead of the work for] "BSE" -> not judged

Phrases used (74):

- is a job for (5)
- waits on (4)
- holds (4)
- is a problem on (3)
- covers setups at (2)
- is now split into (2)
- quoted coolant cheaper than (2)
- is the rehire's new record for the same person as (1)
- in early talks to buy (1)
- covers setups until (1)
- is the blade on (1)
- goes back to (1)
- is a job making part (1)
- wants an earlier batch of (1)
- is checking material for (1)
- is down until the recalibration of (1)
- thinks the shop loses money on every bearing job quoted for (1)
- is a socket sold to (1)
- is on overtime saturday to clear the backlog of (1)
- wants rushed (1)
- is asked to be moved ahead of the work for (1)
- invoiced at the old price (1)
- is supplied by (1)
- replaces (1)
- uses (1)
- closes the plant of (1)
- moves the pickups at (1)
- is a near miss involving (1)
- happened at (1)
- is covering shipping sign-off for (1)
- heard the grinding of (1)
- waits on the arrival of (1)
- is a replacement spindle bearing for (1)
- is to run at reduced speed (1)
- is to buy (1)
- are to cover the staffing gap that left idle (1)
- will train whoever fills (1)
- is in (1)
- is a decision by (1)
- lets (1)
- has finished his first week on (1)
- sets the dosing of (1)
- is a problem for (1)
- makes 500 of (1)
- is a price hold brightline medical agreed to (1)
- holds through q2 only if the blanks are delivered by march (1)
- will take partial shipments of (1)
- shipped the first 250 of (1)
- is a shipment for (1)
- is a partial shipment of (1)
- switches the pay cycle of (1)
- makes 2,000 of (1)
- is priced at the price held by (1)
- is a temp supplied by (1)
- is a back strain injury of (1)
- is on light duty at (1)
- is off this week (1)
- is a price increase for (1)
- raises the floater price of (1)
- wants to get (1)
- is the temp assignment of (1)
- is a dispute with (1)
- is running (1)
- is an order of blades for (1)
- is a layoff plan contingent on the volume of (1)
- is the permanent job of (1)
- are a big help at (1)
- pushed the due date of (1)
- is back on (1)
- is no longer on light duty at (1)
- reschedules the carrier pickups during (1)
- does not switch the pay cycle of (1)
- sets the concentration target of (1)
- is confirmed to go ahead of the work for (1)

Dependencies (11):

- marker-4: "Grazzalt" [covers setups until] "Traernax Lindqvist"; "Grazzalt" depends on "Traernax Lindqvist"
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab02: "CNC 2 warm-up problem" [waits on the arrival of] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ab06: "two second-shift CNC operator openings" [are to cover the staffing gap that left idle] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings"
- ux-ae15: "With the new coolant the dosing changes to 6 percent instead of 5" [sets the dosing of] "the new coolant"; "With the new coolant the dosing changes to 6 percent instead of 5" depends on "the new coolant"
- ux-ai04: "brightline price hold" [holds through Q2 only if the blanks are delivered by March] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-aq10: "layoff plan" [is a layoff plan contingent on the volume of] "Exatron"; "layoff plan" depends on "Exatron"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (5):

- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job quoted for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas Petit" [is on overtime Saturday to clear the backlog of] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (9):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [is covering shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [has finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on light duty at] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week] "SAW" (no Time_Punch row points at both)
- add-03: "Tomas Reyes" [is back on] "SAW" (no Time_Punch row points at both)
- add-03: "Tomas Reyes" [is no longer on light duty at] "DEBURR" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (23):

- ux-z05: "thanksgiving closure" [closes the plant of] "Skanduzz"
- ux-z05: "thanksgiving closure" [moves the pickups at] "SHIPPING"
- ux-aa05: "forklift near miss" [happened at] "the dock"
- ux-ab02: "CNC 2 warm-up problem" [waits on the arrival of] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ab02: "replacement bearing" [is a replacement spindle bearing for] "CNC 2"
- ux-ac13: "Rack C" [is now split into] "C1"
- ux-ac13: "Rack C" [is now split into] "C2"
- ux-ac13: "TI-BAR-1" [is in] "C1"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-ae15: "With the new coolant the dosing changes to 6 percent instead of 5" [sets the dosing of] "the new coolant"; "With the new coolant the dosing changes to 6 percent instead of 5" depends on "the new coolant"
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron"
- ux-ai04: "brightline price hold" [is a price hold Brightline Medical agreed to] "Brightline Medical"
- ux-ai04: "brightline price hold" [holds through Q2 only if the blanks are delivered by March] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA"
- ux-al04: "3260455" [is priced at the price held by] "brightline price hold"
- ux-am12: "tomas injury" [is a back strain injury of] "Tomas Reyes"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"
- ux-au13: "new mats" [are a big help at] "CNC 3"
- add-01: "C1" [holds] "TI-BAR-1"
- add-01: "C2" [holds] "AL-6061-BAR-2"
- add-07: "thanksgiving pickups" [reschedules the carrier pickups during] "thanksgiving closure"
- add-11: "coolant concentration target is now 7 to 9 percent" [sets the concentration target of] "the new coolant"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (16):

- marker-5: created dbo_Maintenance 3, filed on "SAW-BLADE" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-m01: created dbo_Maintenance 4, filed on "GAGE-PIN-OLD" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (production job): no node stands for that row
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "SHIPPING" (work center): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "CNC 1" (work center): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "FL-TOYOTA" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "run CNC 2 at reduced speed" (decision): the row's node is "CNC 2", related to it [ANOTHER CLASS]
- ux-ab06: updated dbo_Work_Center CNC 3, filed on "CNC 3" (work center): the node's own row
- ux-ag03: created dbo_Sales_Order 51042, filed on "3260410" (production job): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 3, filed on "three saw blades" (purchase order): no node stands for that row
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (9):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)
- ux-am02: mssql:dbo_Job:3260455 is named by "3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (4):

- ux-w05: mssql:dbo_Employee:LUCASP
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (16):

- "Trirniox" (resource): Trirniox
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "thanksgiving closure" (event): the note's own event
- "the dock" (storage place): a second node for work_center:shipping, which i10 already stands for
- "replacement bearing" (purchase order): the spindle bearing
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "the new coolant" (resource): the new coolant
- "Exatron burr problem" (problem): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "tomas injury" (event): the note's own event
- "break room coffee maker" (resource): coffee maker
- "new mats" (equipment): the new mats

Unlabelled nodes (23):

- "Skanduzz" (agent, from marker-1)
- "forklift near miss" (event, from ux-aa05)
- "run CNC 2 at reduced speed" (decision, from ux-ab02)
- "buy the 4140 bar before the December 1 price increase" (decision, from ux-ab05)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "Tomas Reyes can run setups on his own from next Monday" (decision, from ux-ad03)
- "With the new coolant the dosing changes to 6 percent instead of 5" (decision, from ux-ae15)
- "payroll" (agent, from ux-ai06)
- "first floaters shipped" (action, from ux-ak03)
- "Payroll switches to biweekly from January" (decision, from ux-ak06)
- "raising Exatron's floater price to 15.10 from January" (decision, from ux-an02)
- "Kayla's forklift certification" (commitment, from ux-an15)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "three saw blades" (purchase order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "holiday schedule posted" (action, from ux-as08)
- "coffee maker broken" (problem, from ux-at03)
- "Kayla's permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "thanksgiving pickups" (decision, from add-07)
- "Saturday overtime is paid at double time from now on" (decision, from add-08)
- "coolant concentration target is now 7 to 9 percent" (decision, from add-11)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (employee; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (person; likely people)
- "new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (temporary worker, employee; likely people)
- "Corvane Medical" (company; likely trade)

Two nodes for one row (1):

- work_center:shipping: "SHIPPING" i10 (resolved) and "the dock" i66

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

- "the dock" is an instance of storage place; its row work_center:shipping is of Work Center
- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-aa05 "the dock" (storage place): related none by score (production 0.27, trade 0.05, people 0.04); true production

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (18):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (employee): related people by the class node (); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by score (production 0.04, people 0.87, trade 0.09); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (people 0.03, production 0.6, trade 0.04); unwanted
- ux-z04 "new HILL set" (equipment): related production by the class node (); valid without a row
- ux-ab02 "replacement bearing" (purchase order): related trade by the class node (); unwanted
- ux-ae15 "the new coolant" (resource): related production by score (production 0.63, people 0.04, trade 0.18); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (production 0.04, people 0.52, trade 0.05); valid without a row
- ux-an15 "Kayla" (person): related people by score (trade 0.04, production 0.05, people 0.81); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (resource): related production by score (people 0.04, production 0.72, trade 0.08); unwanted
- ux-au13 "new mats" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (20):

- marker-5: created dbo_Maintenance 3, named i41: filed on i41 "SAW-BLADE" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-m01: created dbo_Maintenance 4, named i40: filed on i40 "GAGE-PIN-OLD" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i60: filed on i60 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "3260356" (not a row the node is tied to)
- ux-z04: updated dbo_Maintenance 4, no node named: unattached
- ux-z04: updated dbo_Work_Center INSPECT-2, no node named: filed by key on i8 "INSPECT-2"
- ux-z05: updated dbo_Work_Center SHIPPING, named i10: filed on i10 "SHIPPING" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i1: filed on i1 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i39: filed on i39 "FL-TOYOTA" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i67: filed on i67 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i69: filed on i69 "run CNC 2 at reduced speed" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, no node named: unattached
- ux-ab06: updated dbo_Work_Center CNC 3, named i3: filed on i3 "CNC 3" (the row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, named i79: filed on i79 "3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i79: filed on i79 "3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i82: filed on i82 "forklift tire leak" (not a row the node is tied to)
- ux-al04: updated dbo_Sales_Order 51036, no node named: unattached
- ux-aq07: created dbo_Purchase_Order 3, named i93: filed on i93 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i98: filed on i98 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (3):

- updated production dbo_Maintenance 4 {"Status":"Closed"}
- created trade dbo_Sales_Order 51041 {"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"}
- updated trade dbo_Sales_Order 51036 {"Status":"Open"}

New nodes with a likely relationship the caller never came back for (59):

- "CNC 2" (work center, from undefined; has a row)
- "CNC 4" (work center, from undefined; has a row)
- "CNC 5" (work center, from undefined; has a row)
- "DEBURR" (work center, from undefined; has a row)
- "FINAL INSP" (work center, from undefined; has a row)
- "SAW" (work center, from undefined; has a row)
- "Blaser" (vendor, from undefined; has a row)
- "Hangsterfer's" (vendor, from undefined; has a row)
- "HILL" (vendor, from undefined; has a row)
- "Hyd-Mech" (vendor, from undefined; has a row)
- "John Henry Foster" (vendor, from undefined; has a row)
- "Master Fluid" (vendor, from undefined; has a row)
- "Metal Supply Co" (vendor, from undefined; has a row)
- "Staffmark" (vendor, from undefined; has a row)
- "Aetrium" (customer, from undefined; has a row)
- "Brightline Medical" (customer, from undefined; has a row)
- "BSE" (customer, from undefined; has a row)
- "Cohu" (customer, from undefined; has a row)
- "Exatron" (customer, from undefined; has a row)
- "Montana Instruments" (customer, from undefined; has a row)
- "Toro" (customer, from undefined; has a row)
- "Alexander Ruiz" (employee, from undefined; has a row)
- "John Fraley" (employee, from undefined; has a row)
- "Karl Moberg" (employee, from undefined; has a row)
- "Brian Lowe" (employee, from undefined; has a row)
- "Lucas Petit" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Tomas Reyes" (employee, from undefined; has a row)
- "Marisol Vega" (employee, from undefined; has a row)
- "4140-BAR-1.25" (material, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "FL-HYSTER" (equipment, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (employee, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "3260357" (production job, from ux-z01; has a row)
- "new HILL set" (equipment, from ux-z04; valid without a row)
- "replacement bearing" (purchase order, from ux-ab02; unwanted)
- "the new coolant" (resource, from ux-ae15; unwanted)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "3260455" (certified job, from ux-al04; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (temporary worker, employee, from ux-an15; valid without a row)
- "Corvane Medical" (company, from ux-aq12; valid without a row)
- "break room coffee maker" (resource, from ux-at03; unwanted)
- "new mats" (equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at dock: forklift backed up without beeper working. Nobody hurt. Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; operator reports slow spindle warm-up. 2026-11-10: diagnosed as worn spindle bearing; Diep heard grinding at low RPM. Replacement bearing on order from the machine builder, ETA about 10 days (~2026-11-20)." [the label: filed, change]
- ux-aq07: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"HYDMECH","Description":"three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until Pin gage set (GAGE-PIN-OLD) is recalibrated" [the label: filed, current] (EXTRA COLUMNS)
- ux-z01: updated Job 3260356: Shipped_Quantity 0 -> 800, Status "Active" -> "Complete" [the label: filed, change] (EXTRA COLUMNS)

Rows changed that the key says must not change (0):

- none

Wrong-row changes (0):

- none

Rows changed with no label (12):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; old blade sent back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-03","Description":"Pin gage set needs recalibration; INSPECT-2 is down until the gauge is recalibrated","Status":"Open"}
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until Pin gage set (GAGE-PIN-OLD) is recalibrated" -> "New HILL pin gage set in use as of 2026-11-08; GAGE-PIN-OLD retired"
- ux-z04: updated Maintenance 4: Status "Open" -> "Closed"
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Thanksgiving closure 2026: plant closed Thu 2026-11-26 and Fri 2026-11-27; shipping pickups move to Wed 2026-11-25"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Spindle bearing worn; run at reduced speed until replacement bearing arrives (~2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab06: updated Work_Center CNC 3: Status "Up" -> "Down", Status_Note null -> "Idle for lack of staff; two second-shift CNC operator openings posted, Diep Nguyen will train"
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again; not repairable in-house per past history, shop will not restock supplies until replaced.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (22):

- graph_relate {"a":"this note","b":"i48","dependency":"none","how":"is about early talks to buy"} -> \
- graph_replace_relationship {"relationship":"x7","a":"i41","b":"i54","how":"goes back to ... for resharpening","dependency":"none"} -> i41 and i54 are already related in this note
- graph_replace_relationship {"relationship":"x7","a":"i41","b":"i54","how":"is sent back to for resharpening","dependency":"none"} -> i41 and i54 are already related in this note
- graph_relate {"a":"this note","b":"i30","how":"comes from","dependency":"none"} -> \
- graph_link_note {"note":"ux-note 14","how":"bears on — the EPP-D98-2-B batch they want earlier is waiting on INSPECT-2"} -> give \
- graph_relate {"a":"this note","b":"i19","how":"argues to stop quoting below cost for","dependency":"none"} -> \
- graph_relate {"a":"this note","b":"i27","dependency":"none","how":"poses a question for"} -> \
- graph_relate {"a":"this note","b":"i22","how":"weighs a price raise for","dependency":"none"} -> \
- graph_relate {"b":"part","a":"customer","dependency":"none","how":"complained about late"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"b":"part","a":"job step","dependency":"none","how":"may be badly scheduled for"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"this note","b":"job step","how":"suspects bad scheduling of the inspection step behind the late parts","dependency":"none"} -> give \
- graph_link_note {"how":"same matter — the overtime Saturday to clear the backlog that note reports","note":"ux-m01"} -> give \
- graph_relate {"a":"this note","b":"i2","dependency":"none","how":"owes its October drop to fewer setup errors on"} -> \
- graph_replace_relationship {"a":"i37","b":"i74","dependency":"none","how":"is in","relationship":"x43"} -> i37 and i74 are already related in this note
- graph_link_note {"how":"corrects","note":"ux-ac13"} -> this note is already linked to ux-ac13
- graph_replace_relationship {"a":"i37","b":"i74","dependency":"none","how":"is stored in","relationship":"x43"} -> i37 and i74 are already related in this note
- graph_relate {"how":"answers layoff questions raised by","a":"this note","b":"i78","dependency":"none"} -> \
- graph_link_note {"how":"same matter, the margin on the blanks at the 41 price of this PO","note":"ux-al04"} -> give \
- graph_list_instances {"class":"event","page":2} -> there is 1 page for event
- graph_relate {"a":"this note","b":"i95","dependency":"none","how":"is a meeting with"} -> \
- graph_link_note {"note":"ux-ao04","how":"follows up, same matter — Kayla accepted the permanent job and starts as permanent December 1"} -> give \
- graph_link_note {"how":"follows up","note":"ux-ao04"} -> this note is already linked to ux-ao04

Caller calls refused (16):

- trade_create_record {"data":{"Name":"Kvouskirk Metals","Status":"Active","Supplies":"bar stock"},"entity":"dbo_Vendor","node":"i51"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- people_read_records {"entity":"dbo_Employee","filter":"Employee eq 'ALEXR'","first":1,"select":"Employee,Shift"} -> Invalid field to be returned requested: Shift
- production_create_record {"data":{"Description":"Swapped the Hyd-Mech blade; old blade sent back to Breskund for resharpening","Equipment":"SAW-BLADE","Status":"Closed"},"entity":"dbo_Maintenance -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"node":"i40","entity":"dbo_Maintenance","data":{"Description":"Pin gage set needs recalibration; INSPECT-2 is down until the gauge is recalibrated","Equipment":"GAGE-PIN -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Backup beeper not working; Toyota forklift backed up at dock without audible alarm (near miss, no injuries). Beeper tagged out until maintenance r -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i32"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, from the machine builder; ETA about 10 days (~2026-11-20)","Order_Date":"2026-11-10","Status":"Open"},"enti -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Status":"Open","Customer":"EXATRON","Sales_Order":51041}} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":null,"Status":"Open"}} -> Request validation failed: Invalid value for field Customer_PO in request body.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"AL-6061-BAR-2"},"node":"i73"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C2"},"keys":{"Material":"TI-BAR-1"},"node":"i74"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Sales_Order":51042,"Customer":"EXATRON","Order_Date":"2026-11-15","Status":"Open"},"node":"i79"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_create_record {"entity":"dbo_Maintenance","data":{"Equipment":"FL-TOYOTA","Description":"Slow leak in front left tire","Status":"Open"},"node":"i82"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_read_records {"after":"W3siRW50aXR5TmFtZSI6ImRib19TYWxlc19PcmRlciIsIkZpZWxkTmFtZSI6IlNhbGVzX09yZGVyIiwiRGlyZWN0aW9uIjoxfV0=","entity":"dbo_Sales_Order","first":5} -> Could not match order by column Sales_Order with a column in the pagination token with the same name and direction.
- production_update_record {"fields":{"Unit_Price":15.1},"entity":"dbo_Material","keys":{"Material":"EPP-D98-2-B"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.

Graph rules broken (0):

- none

## B-1

New nodes made with no search for that name before it (7):

- ux-z04: "the new HILL set" (no search in the note)
- ux-aa05: "the beeper" (searched for "Toyota forklift", "dock", "dock")
- ux-ab02: "the replacement bearing" (searched for "warm-up", "CNC 2", "Diep", "spindle")
- ux-ac13: "C1" (searched for "Rack C", "titanium bar", "Brightline")
- ux-ac13: "C2" (searched for "Rack C", "titanium bar", "Brightline")
- ux-ai04: "delivering the blanks by March" (searched for "Brightline")
- ux-aq10: "lay off two people in March" (searched for "layoff")

Expected links to an existing node, (a), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i97 "job 3260455"): not linked

Expected links to an existing node, (b), not linked (2):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "the aluminum"): not linked; searches: "Rack C", "titanium bar", "Brightline"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade"

Expected links to an existing node, (c), not linked (0):

- none

Where the recurring names landed (14):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "coolant concentration on CNC 1" under problem (unlabelled)
- "the CNC 2 warm-up problem" under problem (unlabelled)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "the Exatron burr problem" under problem (unlabelled)
- "the Brightline price hold" under commitment (unwanted)
- "tomas injury" under event (unwanted)
- "Kayla" under temporary worker, employee (valid without a row)
- "three saw blades" under purchase order (unlabelled)
- "Corvane Medical" under company (valid without a row)
- "diep lifting limit" under event (unlabelled)

Re-flagged nodes (5):

- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "Rack C" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row
- ux-ak06 "payroll" (department): none by score; true no row
- ux-al04 "the Brightline price hold" (commitment): trade by score; true no row

Worker's nodes with a row still unflagged at the end (2):

- "the dock" (storage place; work_center:shipping)
- "Brightline's PO" (customer purchase order; sales_order:51036)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (1):

- "the dock" i70 (work_center:shipping) after i10 (seeded)

Links to a seeded node the key does not expect (24):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW" (work_center:saw)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-aa14: "SHIPPING" (work_center:shipping)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj09: "FL-TOYOTA" (equipment:fl-toyota)
- ux-aj09: "FL-HYSTER" (equipment:fl-hyster)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (54):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron backlog" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" in equipment (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (9 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (9 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (3 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (3 matches): plain rank 3, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ag03 mssql:dbo_Customer:EXATRON: search "Exatron new order" (3 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (3 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" in vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" in vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" in vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (4 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 2, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (2 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (5):

- graph_relate: 17
- graph_link_note: 10
- graph_read_note: 1
- graph_replace_relationship: 3
- graph_list_instances: 1

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (2):

- ux-aa05 "the dock" (storage place): flagged none by score; true production; scores trade 0.05, people 0.04, production 0.31; evidence production 0, people 0, trade 0
- ux-al04 "Brightline's PO" (customer purchase order): flagged none by score; true trade; scores people 0.03, trade 0.27, production 0.09; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (54):

- "CNC 1" is under work center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under work center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under work center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under work center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under work center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under work center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under work center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under work center; its row work_center:inspect-2 wants Work Center
- "SAW" is under work center; its row work_center:saw wants Work Center
- "SHIPPING" is under work center; its row work_center:shipping wants Work Center
- "Blaser" is under vendor; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under vendor; its row vendor:hangster wants Vendor
- "HILL" is under vendor; its row vendor:hill wants Vendor
- "Hyd-Mech" is under vendor; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under vendor; its row vendor:johnh wants Vendor
- "Master Fluid" is under vendor; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under vendor; its row vendor:metalsup wants Vendor
- "Staffmark" is under vendor; its row vendor:staffmrk wants Vendor
- "Aetrium" is under customer; its row customer:aetrium wants Customer
- "Brightline Medical" is under customer; its row customer:brightline wants Customer
- "BSE" is under customer; its row customer:bse wants Customer
- "Cohu" is under customer; its row customer:cohu-ca wants Customer
- "Exatron" is under customer; its row customer:exatron wants Customer
- "Montana Instruments" is under customer; its row customer:montana wants Customer
- "Toro" is under customer; its row customer:toro wants Customer
- "Alexander Ruiz" is under employee; its row employee:alexr wants Employee
- "John Fraley" is under employee; its row employee:fraj wants Employee
- "Karl Moberg" is under employee; its row employee:karlm wants Employee
- "Brian Lowe" is under employee; its row employee:lowb wants Employee
- "Lucas Petit" is under employee; its row employee:lucasp wants Employee
- "Diep Nguyen" is under employee; its row employee:ngdt wants Employee
- "Diep Nguyen" is under employee; its row employee:ngud wants Employee
- "Tomas Reyes" is under employee; its row employee:reyt wants Employee
- "Marisol Vega" is under employee; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "FL-HYSTER" is under equipment; its row equipment:fl-hyster wants Equipment
- "FL-TOYOTA" is under equipment; its row equipment:fl-toyota wants Equipment
- "GAGE-PIN-OLD" is under equipment; its row equipment:gage-pin-old wants Equipment
- "SAW-BLADE" is under equipment; its row equipment:saw-blade wants Equipment
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "job 3260356" is under production job; its row job:3260356 wants Job
- "job 3260372" is under certified job; its row job:3260372 wants Job
- "job 3260357" is under production job; its row job:3260357 wants Job
- "the dock" is under storage place; its row work_center:shipping wants Work Center
- "job 3260410" is under production job; its row job:3260410 wants Job
- "job 3260455" is under certified job; its row job:3260455 wants Job
- "Brightline's PO" is under customer purchase order; its row sales_order:51036 wants Sales Order

Notes where the worker made no call (0):

- none

Nodes by class: agent 0, commitment 8, event 10, resource 4, decision 12, action 0, person 0, employee 13, temporary worker 2, company 3, customer 8, vendor 10, department 3, work center 11, equipment 8, material 3, part 6, storage place 4, order 0, sales order 2, purchase order 1, customer purchase order 2, production job 3, certified job 2, job step 0, work done 1, problem 7.

The class tree B-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - person: 0
        - employee: 13
        - temporary worker: 2
    - company: 3
        - customer: 8
        - vendor: 10
    - department: 3
- commitment: 8
    - order: 0
        - sales order: 2
        - purchase order: 1
        - customer purchase order: 2
    - production job: 3
        - certified job: 2
    - job step: 0
- event: 10
    - decision: 12
    - action: 0
        - work done: 1
    - problem: 7
- resource: 4
    - work center: 11
    - equipment: 8
    - material: 3
    - part: 6
    - storage place: 4

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (13):

- Organization
- Customer
- Vendor
- Employee
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment
- Material
- Work Center

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (1):

- "Kayla": temporary worker + employee

Nodes that have a row and sit under a grown subclass of its class (2):

- "job 3260372" is an instance of certified job; its row job:3260372 is of Job
- "job 3260455" is an instance of certified job; its row job:3260455 is of Job

Relationships between instances, each with how it stands against the source (137):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-3: "Kvouskirk Metals" [takes over bar stock supply from] "Metal Supply Co" -> not judged
- marker-4: "Grazzalt" [covers setups until is trained] "Traernax Lindqvist" -> not judged
- marker-4: "CNC 3" [second-shift setups covered by] "Grazzalt"; "CNC 3" depends on "Grazzalt" -> not judged
- marker-4: "CNC 5" [second-shift setups covered by] "Grazzalt"; "CNC 5" depends on "Grazzalt" -> not judged
- marker-4: "Traernax Lindqvist" [hired to run on second shift] "CNC 3" -> not judged
- marker-4: "Traernax Lindqvist" [hired to run on second shift] "CNC 5" -> not judged
- marker-5: "SAW-BLADE" [is resharpened by] "Breskund" -> not judged
- ux-note 13: "job 3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "job 3260356" [is to make] "EPP-D98-1-A" -> not judged
- ux-note 13: "job 3260356" [waits on inspection at] "INSPECT-2"; "job 3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants the next batch of delivered earlier] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for the next batch of] "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "Lucas Petit" [reported the problem on] "INSPECT-2" (through Time_Punch 3) -> agrees
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t03: "John Fraley" [knows about] "assembly fixtures" -> not judged
- ux-t03: "assembly fixtures" [are to be sorted out before] "job 3260356" -> not judged
- ux-t06: "job 3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is sold to] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-w05: "Lucas overtime Saturday" [is worked by] "Lucas Petit" -> not judged
- ux-w05: "Lucas overtime Saturday" [is to clear] "the Exatron backlog" -> not judged
- ux-w05: "the Exatron backlog" [is owed to] "Exatron" -> not judged
- ux-w05: "job 3260356" [is part of] "the Exatron backlog" -> not judged
- ux-w11: "PO 4471" [is a purchase order from] "Toro" -> not judged
- ux-w11: "PO 4471" [is asked to be moved ahead of] "BSE" -> not judged
- ux-y02: "HILL" [invoiced the gage pins for] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-y02: "accounting" [is asking about the invoice from] "HILL" -> not judged
- ux-z01: "job 3260356" [shipped Thursday to] "Exatron" -> not judged
- ux-z01: "job 3260356" [shipped out of] "the Exatron backlog" -> not judged
- ux-z01: "job 3260357" [waits on inspection at] "FINAL INSP"; "job 3260357" depends on "FINAL INSP" -> not judged
- ux-z01: "job 3260357" [is a job for] "Exatron" -> not judged
- ux-z01: "job 3260357" [is part of] "the Exatron backlog" -> not judged
- ux-z04: "the new HILL set" [was supplied by] "HILL" -> not judged
- ux-z04: "INSPECT-2" [is fitted with] "the new HILL set" -> not judged
- ux-aa03: "coolant concentration on CNC 1" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [was a near miss involving] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [happened at] "the dock" -> not judged
- ux-aa05: "forklift near miss" [was caused by] "the beeper" -> not judged
- ux-aa05: "the beeper" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aa07: "Diep Nguyen" [has pay rate kept confidential with] "HR" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off at] "SHIPPING" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-aa14: "Marisol Vega" [normally does the shipping sign-off at] "SHIPPING" (through Time_Punch 5) -> agrees
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "the CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "the CNC 2 warm-up problem" [was caused by] "the worn spindle bearing" -> not judged
- ux-ab02: "the worn spindle bearing" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "the worn spindle bearing" [waits on the replacement ordered as] "the replacement bearing"; "the worn spindle bearing" depends on "the replacement bearing" -> not judged
- ux-ab02: "the CNC 2 warm-up problem" [is fixed by] "the replacement bearing"; "the CNC 2 warm-up problem" depends on "the replacement bearing" -> not judged
- ux-ab02: "CNC 2" [runs at reduced speed until the arrival of] "the replacement bearing"; "CNC 2" depends on "the replacement bearing" -> not judged
- ux-ab02: "Diep Nguyen" [heard grinding at low RPM] "the worn spindle bearing" -> not judged
- ux-ab05: "the repeat order" [is an order from] "Exatron" -> not judged
- ux-ab05: "the repeat order" [is the order behind] "job 3260357"; "the repeat order" depends on "job 3260357" -> not judged
- ux-ab05: "job 3260357" [is a job for] "Exatron" -> not judged
- ux-ab05: "4140-BAR-1.25" [is to be bought before] "the December 1 price increase" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [are to cover the staffing gap at] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings" -> not judged
- ux-ab06: "Diep Nguyen" [will train the first hire from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "Rack C" [was split into] "C1" -> not judged
- ux-ac13: "Rack C" [was split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ad03: "Diep Nguyen" [made the decision that] "Tomas can run setups on his own from next Monday" -> not judged
- ux-ad03: "Tomas can run setups on his own from next Monday" [is the go-ahead for] "Tomas Reyes"; "Tomas Reyes" depends on "Tomas can run setups on his own from next Monday" -> not judged
- ux-ad03: "Tomas can run setups on his own from next Monday" [authorizes setups on] "CNC 3" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "TI-BAR-1" [is stored in] "C2" -> not judged
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1" -> not judged
- ux-ae15: "coolant dosing changes to 6 percent instead of 5" [sets the dosing of] "the new coolant"; "coolant dosing changes to 6 percent instead of 5" depends on "the new coolant" -> not judged
- ux-ae15: "coolant dosing changes to 6 percent instead of 5" [addresses] "coolant concentration on CNC 1" -> not judged
- ux-af04: "the Exatron burr problem" [is a problem for] "Exatron" -> not judged
- ux-ag03: "new order for 500 floaters" [is an order from] "Exatron" -> not judged
- ux-ag03: "new order for 500 floaters" [is the order behind] "job 3260410"; "new order for 500 floaters" depends on "job 3260410" -> not judged
- ux-ag03: "job 3260410" [is to make] "EPP-D98-2-B" -> not judged
- ux-ag03: "job 3260410" [is a job for] "Exatron" -> not judged
- ux-ai04: "the Brightline price hold" [is an agreement with] "Brightline Medical" -> not judged
- ux-ai04: "the Brightline price hold" [holds only if we keep] "delivering the blanks by March"; "the Brightline price hold" depends on "delivering the blanks by March" -> not judged
- ux-ai04: "delivering the blanks by March" [is owed to] "Brightline Medical" -> not judged
- ux-ai04: "the Brightline price hold" [holds the unit price of] "BL-BLANK-100" -> not judged
- ux-ai06: "the Saturday overtime hours" [is needed by] "payroll"; "payroll" depends on "the Saturday overtime hours" -> not judged
- ux-aj02: "Exatron" [moved the due date of to December 12] "new order for 500 floaters" -> not judged
- ux-aj02: "Exatron" [will take partial shipments of] "job 3260410" -> not judged
- ux-aj10: "Tomas Reyes" [passed] "Tomas's 90-day review" -> not judged
- ux-ak03: "first floaters shipped" [is the first shipment of 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [shipped 250 floaters to] "Exatron" -> not judged
- ux-ak03: "first floaters shipped" [is the first partial shipment of] "job 3260410" -> not judged
- ux-ak03: "first floaters shipped" [ships against] "new order for 500 floaters" -> not judged
- ux-ak06: "Payroll switches to biweekly from January" [changes the pay cycle of] "payroll" -> not judged
- ux-al04: "job 3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "job 3260455" [is to make 2,000 of] "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [is a purchase order from] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is the order behind] "job 3260455" -> not judged
- ux-al04: "the Brightline price hold" [holds the 41 price of] "BL-BLANK-100" -> not judged
- ux-am02: "BL-BLANK-100" [is sold to] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "andre let go" [ends the assignment of] "Andre" -> not judged
- ux-am06: "Andre" [is supplied by] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is a back strain suffered by] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is assigned to this week on light duty] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week, moved to the deburr bench instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "Exatron floater price increase to 15.10" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "Exatron floater price increase to 15.10" [raises the floater price for] "Exatron" -> not judged
- ux-an02: "Exatron" [has not yet been told of the 15.10 floater price rise on] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-ao04: "Kayla" [is supplied by] "Staffmark"; "Kayla" depends on "Staffmark" -> not judged
- ux-ao12: "Exatron" [is disputing] "the last invoice" -> not judged
- ux-aq01: "Diep Nguyen" [is running this afternoon] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [are ordered for] "SAW" -> not judged
- ux-aq10: "lay off two people in March" [would follow a drop in volume from] "Exatron"; "lay off two people in March" depends on "Exatron" -> not judged
- ux-ar02: "Corvane Medical" [wants] "20 sample parts" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla" [accepted] "the permanent job" -> not judged
- ux-au13: "the new mats" [are at] "CNC 3" -> not judged
- ux-aw10: "diep lifting limit" [is a lifting limit placed on] "Diep Nguyen" -> not judged
- add-01: "TI-BAR-1" [is stored in] "C1" -> not judged
- add-01: "AL-6061-BAR-2" [is stored in] "C2" -> not judged
- add-02: "Exatron" [moved the due date of to December 19] "new order for 500 floaters" -> not judged
- add-03: "Tomas Reyes" [is back on from Monday] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- add-03: "Tomas Reyes" [is off light duty at] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- add-05: "Diep's doctor cleared her" [lifts] "diep lifting limit" -> not judged
- add-05: "Diep's doctor cleared her" [clears] "Diep Nguyen" -> not judged
- add-05: "diep lifting limit" [no longer applies to] "Diep Nguyen" -> not judged
- add-06: "the Glioxiomb credit hold" [is a credit hold on] "Glioxiomb Instruments" -> not judged
- add-08: "Saturday overtime is paid at double time from now on" [changes the Saturday pay rate applied by] "payroll" -> not judged
- add-08: "Saturday overtime is paid at double time from now on" [does not apply to] "the Saturday overtime hours" -> not judged
- add-08: "Saturday overtime is paid at double time from now on" [does not apply to] "Lucas overtime Saturday" -> not judged
- add-09: "The switch to biweekly pay is off" [reverses] "Payroll switches to biweekly from January" -> not judged
- add-09: "The switch to biweekly pay is off" [keeps the pay cycle of] "payroll" -> not judged
- add-11: "The coolant concentration target is now 7 to 9 percent" [sets the concentration target of] "the new coolant" -> not judged
- add-11: "The coolant concentration target is now 7 to 9 percent" [raises the target for] "coolant concentration on CNC 1" -> not judged
- add-12: "PO 4471" [goes ahead of] "BSE" -> not judged
- add-13: "Kayla" [starts as permanent on December 1] "the permanent job" -> not judged
- add-14: "the new HILL set" [checked out fine at recalibration on] "INSPECT-2" -> not judged
- add-15: "the Brightline blanks stay at 41 through Q2" [keeps the unit price of] "BL-BLANK-100" -> not judged
- add-15: "the Brightline blanks stay at 41 through Q2" [keeps in place] "the Brightline price hold" -> not judged

Phrases used (106):

- is a job for (6)
- is a problem on (5)
- is stored in (5)
- waits on inspection at (4)
- is the order behind (3)
- second-shift setups covered by (2)
- hired to run on second shift (2)
- is to make (2)
- is sold to (2)
- is owed to (2)
- is part of (2)
- is a purchase order from (2)
- was caused by (2)
- is an order from (2)
- was split into (2)
- is supplied by (2)
- quoted cheaper than (2)
- does not apply to (2)
- is the rehire's new record for the same person as (1)
- is in early talks to buy (1)
- takes over bar stock supply from (1)
- covers setups until is trained (1)
- is resharpened by (1)
- wants the next batch of delivered earlier (1)
- is checking material for the next batch of (1)
- is down until the recalibration of (1)
- reported the problem on (1)
- thinks the shop loses money on every bearing job for (1)
- knows about (1)
- are to be sorted out before (1)
- is worked by (1)
- is to clear (1)
- is asked to be moved ahead of (1)
- invoiced the gage pins for (1)
- is asking about the invoice from (1)
- shipped thursday to (1)
- shipped out of (1)
- was supplied by (1)
- is fitted with (1)
- was a near miss involving (1)
- happened at (1)
- has pay rate kept confidential with (1)
- covers shipping sign-off at (1)
- normally does the shipping sign-off at (1)
- covers shipping sign-off for (1)
- waits on the replacement ordered as (1)
- is fixed by (1)
- runs at reduced speed until the arrival of (1)
- heard grinding at low rpm (1)
- is to be bought before (1)
- are to cover the staffing gap at (1)
- will train the first hire from (1)
- made the decision that (1)
- is the go-ahead for (1)
- authorizes setups on (1)
- finished his first week on (1)
- sets the dosing of (1)
- addresses (1)
- is a problem for (1)
- is an agreement with (1)
- holds only if we keep (1)
- holds the unit price of (1)
- is needed by (1)
- moved the due date of to december 12 (1)
- will take partial shipments of (1)
- passed (1)
- is the first shipment of 250 of (1)
- shipped 250 floaters to (1)
- is the first partial shipment of (1)
- ships against (1)
- changes the pay cycle of (1)
- is to make 2,000 of (1)
- holds the 41 price of (1)
- ends the assignment of (1)
- is a back strain suffered by (1)
- is assigned to this week on light duty (1)
- is off this week, moved to the deburr bench instead of (1)
- raises the price of (1)
- raises the floater price for (1)
- has not yet been told of the 15.10 floater price rise on (1)
- is disputing (1)
- is running this afternoon (1)
- are ordered for (1)
- would follow a drop in volume from (1)
- wants (1)
- is posted next to (1)
- accepted (1)
- are at (1)
- is a lifting limit placed on (1)
- moved the due date of to december 19 (1)
- is back on from monday (1)
- is off light duty at (1)
- lifts (1)
- clears (1)
- no longer applies to (1)
- is a credit hold on (1)
- changes the saturday pay rate applied by (1)
- reverses (1)
- keeps the pay cycle of (1)
- sets the concentration target of (1)
- raises the target for (1)
- goes ahead of (1)
- starts as permanent on december 1 (1)
- checked out fine at recalibration on (1)
- keeps the unit price of (1)
- keeps in place (1)

Dependencies (20):

- marker-4: "CNC 3" [second-shift setups covered by] "Grazzalt"; "CNC 3" depends on "Grazzalt"
- marker-4: "CNC 5" [second-shift setups covered by] "Grazzalt"; "CNC 5" depends on "Grazzalt"
- ux-note 13: "job 3260356" [waits on inspection at] "INSPECT-2"; "job 3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD"
- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-z01: "job 3260357" [waits on inspection at] "FINAL INSP"; "job 3260357" depends on "FINAL INSP"
- ux-ab02: "the worn spindle bearing" [waits on the replacement ordered as] "the replacement bearing"; "the worn spindle bearing" depends on "the replacement bearing"
- ux-ab02: "the CNC 2 warm-up problem" [is fixed by] "the replacement bearing"; "the CNC 2 warm-up problem" depends on "the replacement bearing"
- ux-ab02: "CNC 2" [runs at reduced speed until the arrival of] "the replacement bearing"; "CNC 2" depends on "the replacement bearing"
- ux-ab05: "the repeat order" [is the order behind] "job 3260357"; "the repeat order" depends on "job 3260357"
- ux-ab06: "two second-shift CNC operator openings" [are to cover the staffing gap at] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings"
- ux-ad03: "Tomas can run setups on his own from next Monday" [is the go-ahead for] "Tomas Reyes"; "Tomas Reyes" depends on "Tomas can run setups on his own from next Monday"
- ux-ae15: "coolant dosing changes to 6 percent instead of 5" [sets the dosing of] "the new coolant"; "coolant dosing changes to 6 percent instead of 5" depends on "the new coolant"
- ux-ag03: "new order for 500 floaters" [is the order behind] "job 3260410"; "new order for 500 floaters" depends on "job 3260410"
- ux-ai04: "the Brightline price hold" [holds only if we keep] "delivering the blanks by March"; "the Brightline price hold" depends on "delivering the blanks by March"
- ux-ai06: "the Saturday overtime hours" [is needed by] "payroll"; "payroll" depends on "the Saturday overtime hours"
- ux-am06: "Andre" [is supplied by] "Staffmark"; "Andre" depends on "Staffmark"
- ux-ao04: "Kayla" [is supplied by] "Staffmark"; "Kayla" depends on "Staffmark"
- ux-aq10: "lay off two people in March" [would follow a drop in volume from] "Exatron"; "lay off two people in March" depends on "Exatron"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (4):

- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the gage pins for] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (10):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off at] "SHIPPING" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is assigned to this week on light duty] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week, moved to the deburr bench instead of] "SAW" (no Time_Punch row points at both)
- add-03: "Tomas Reyes" [is back on from Monday] "SAW" (no Time_Punch row points at both)
- add-03: "Tomas Reyes" [is off light duty at] "DEBURR" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (21):

- ux-t03: "John Fraley" [knows about] "assembly fixtures"
- ux-t03: "assembly fixtures" [are to be sorted out before] "job 3260356"
- ux-aa05: "forklift near miss" [happened at] "the dock"
- ux-ac13: "Rack C" [was split into] "C1"
- ux-ac13: "Rack C" [was split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "TI-BAR-1" [is stored in] "C2"
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1"
- ux-ae15: "coolant dosing changes to 6 percent instead of 5" [sets the dosing of] "the new coolant"; "coolant dosing changes to 6 percent instead of 5" depends on "the new coolant"
- ux-ai04: "the Brightline price hold" [is an agreement with] "Brightline Medical"
- ux-ai04: "the Brightline price hold" [holds only if we keep] "delivering the blanks by March"; "the Brightline price hold" depends on "delivering the blanks by March"
- ux-ai04: "the Brightline price hold" [holds the unit price of] "BL-BLANK-100"
- ux-al04: "the Brightline price hold" [holds the 41 price of] "BL-BLANK-100"
- ux-am12: "tomas injury" [is a back strain suffered by] "Tomas Reyes"
- ux-as08: "holiday schedule" [is posted next to] "the time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"
- ux-au13: "the new mats" [are at] "CNC 3"
- add-01: "TI-BAR-1" [is stored in] "C1"
- add-01: "AL-6061-BAR-2" [is stored in] "C2"
- add-11: "The coolant concentration target is now 7 to 9 percent" [sets the concentration target of] "the new coolant"
- add-15: "the Brightline blanks stay at 41 through Q2" [keeps in place] "the Brightline price hold"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (14):

- marker-5: created dbo_Maintenance 3, filed on "SAW-BLADE" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "job 3260372" (certified job): no node stands for that row
- ux-aa03: created dbo_Maintenance 4, filed on "coolant concentration on CNC 1" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "the beeper" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "the CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (work center): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "the repeat order" (sales order): no node stands for that row
- ux-ag03: updated dbo_Job 3260410, filed on "job 3260410" (production job): no node stands for that row
- ux-aj02: updated dbo_Job 3260410, filed on "job 3260410" (production job): no node stands for that row
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260410, filed on "job 3260410" (production job): no node stands for that row
- ux-aq07: created dbo_Purchase_Order 3, filed on "three saw blades" (purchase order): no node stands for that row
- ux-at03: created dbo_Maintenance 7, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (7):

- ux-note 13: mssql:dbo_Job:3260356 is named by "job 3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "job 3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "job 3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "job 3260357" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "job 3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "job 3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "job 3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (5):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ab02: mssql:dbo_Maintenance:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (17):

- "Trirniox" (decision): Trirniox
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (equipment): assembly fixtures
- "Thanksgiving closure" (event): the note's own event
- "the dock" (storage place): a second node for work_center:shipping, which i10 already stands for
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "the new coolant" (resource): the new coolant
- "the Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "tomas injury" (event): the note's own event
- "holiday schedule" (resource): holiday schedule
- "the time clock" (work center): time clock
- "break room coffee maker" (equipment): coffee maker
- "the new mats" (equipment): the new mats

Unlabelled nodes (40):

- "Skanduzz" (company, from marker-1)
- "Lucas overtime Saturday" (work done, from ux-w05)
- "the Exatron backlog" (commitment, from ux-w05)
- "accounting" (department, from ux-y02)
- "coolant concentration on CNC 1" (problem, from ux-aa03)
- "forklift near miss" (event, from ux-aa05)
- "the beeper" (problem, from ux-aa05)
- "HR" (department, from ux-aa07)
- "the CNC 2 warm-up problem" (problem, from ux-ab02)
- "the worn spindle bearing" (problem, from ux-ab02)
- "the replacement bearing" (resource, from ux-ab02)
- "the repeat order" (sales order, from ux-ab05)
- "the December 1 price increase" (event, from ux-ab05)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "Tomas can run setups on his own from next Monday" (decision, from ux-ad03)
- "coolant dosing changes to 6 percent instead of 5" (decision, from ux-ae15)
- "the Exatron burr problem" (problem, from ux-af04)
- "new order for 500 floaters" (sales order, from ux-ag03)
- "delivering the blanks by March" (commitment, from ux-ai04)
- "payroll" (department, from ux-ai06)
- "the Saturday overtime hours" (commitment, from ux-ai06)
- "Tomas's 90-day review" (event, from ux-aj10)
- "first floaters shipped" (event, from ux-ak03)
- "Payroll switches to biweekly from January" (decision, from ux-ak06)
- "andre let go" (decision, from ux-am06)
- "Exatron floater price increase to 15.10" (decision, from ux-an02)
- "the last invoice" (commitment, from ux-ao12)
- "three saw blades" (purchase order, from ux-aq07)
- "lay off two people in March" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker broken" (problem, from ux-at03)
- "the permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "diep lifting limit" (event, from ux-aw10)
- "Diep's doctor cleared her" (event, from add-05)
- "the Glioxiomb credit hold" (event, from add-06)
- "Saturday overtime is paid at double time from now on" (decision, from add-08)
- "The switch to biweekly pay is off" (decision, from add-09)
- "The coolant concentration target is now 7 to 9 percent" (decision, from add-11)
- "the Brightline blanks stay at 41 through Q2" (decision, from add-15)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (employee; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (employee; likely people)
- "the new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (temporary worker, employee; likely people)
- "Corvane Medical" (company; likely trade)

Two nodes for one row (1):

- work_center:shipping: "SHIPPING" i10 (resolved) and "the dock" i70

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

- "the dock" is an instance of storage place; its row work_center:shipping is of Work Center
- "Brightline's PO" is an instance of customer purchase order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (2):

- ux-aa05 "the dock" (storage place): related none by score (trade 0.05, people 0.04, production 0.31); true production
- ux-al04 "Brightline's PO" (customer purchase order): related none by score (people 0.03, trade 0.27, production 0.09); true trade

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (18):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (employee): related people by the class node (); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (employee): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (people 0.03, production 0.5, trade 0.04); unwanted
- ux-t03 "assembly fixtures" (equipment): related production by the class node (); unwanted
- ux-z04 "the new HILL set" (equipment): related production by the class node (); valid without a row
- ux-ae15 "the new coolant" (resource): related production by score (production 0.63, people 0.05, trade 0.17); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (production 0.04, trade 0.06, people 0.55); valid without a row
- ux-an15 "Kayla" (person): related people by score (trade 0.06, people 0.82, production 0.06); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by the class node (); valid without a row
- ux-as08 "the time clock" (work center): related production by the class node (); unwanted
- ux-at03 "break room coffee maker" (equipment): related production by the class node (); unwanted
- ux-au13 "the new mats" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (15):

- marker-5: created dbo_Maintenance 3, named i41: filed on i41 "SAW-BLADE" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i61: filed on i61 "job 3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, no node named: unattached
- ux-aa03: created dbo_Maintenance 4, named i69: filed on i69 "coolant concentration on CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i72: filed on i72 "the beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i74: filed on i74 "the CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i2: filed on i2 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i77: filed on i77 "the repeat order" (not a row the node is tied to)
- ux-ag03: updated dbo_Job 3260410, named i87: filed on i87 "job 3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i87: filed on i87 "job 3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i93: filed on i93 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260410, named i87: filed on i87 "job 3260410" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 3, named i105: filed on i105 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 7, named i112: filed on i112 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (2):

- updated production dbo_Job 3260356 {"Status":"Complete"}
- updated trade dbo_Purchase_Order 2 {"Vendor":"KVOUSKIRK"}

New nodes with a likely relationship the caller never came back for (70):

- "CNC 1" (work center, from undefined; has a row)
- "CNC 3" (work center, from undefined; has a row)
- "CNC 4" (work center, from undefined; has a row)
- "CNC 5" (work center, from undefined; has a row)
- "DEBURR" (work center, from undefined; has a row)
- "FINAL INSP" (work center, from undefined; has a row)
- "SAW" (work center, from undefined; has a row)
- "SHIPPING" (work center, from undefined; has a row)
- "Blaser" (vendor, from undefined; has a row)
- "Hangsterfer's" (vendor, from undefined; has a row)
- "HILL" (vendor, from undefined; has a row)
- "Hyd-Mech" (vendor, from undefined; has a row)
- "John Henry Foster" (vendor, from undefined; has a row)
- "Master Fluid" (vendor, from undefined; has a row)
- "Metal Supply Co" (vendor, from undefined; has a row)
- "Staffmark" (vendor, from undefined; has a row)
- "Aetrium" (customer, from undefined; has a row)
- "Brightline Medical" (customer, from undefined; has a row)
- "BSE" (customer, from undefined; has a row)
- "Cohu" (customer, from undefined; has a row)
- "Exatron" (customer, from undefined; has a row)
- "Montana Instruments" (customer, from undefined; has a row)
- "Toro" (customer, from undefined; has a row)
- "Alexander Ruiz" (employee, from undefined; has a row)
- "John Fraley" (employee, from undefined; has a row)
- "Karl Moberg" (employee, from undefined; has a row)
- "Brian Lowe" (employee, from undefined; has a row)
- "Lucas Petit" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Tomas Reyes" (employee, from undefined; has a row)
- "Marisol Vega" (employee, from undefined; has a row)
- "4140-BAR-1.25" (material, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "FL-HYSTER" (equipment, from undefined; has a row)
- "FL-TOYOTA" (equipment, from undefined; has a row)
- "GAGE-PIN-OLD" (equipment, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Skanduzz" (company, from marker-1; unlabelled)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (employee, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "job 3260356" (production job, from ux-note 13; has a row)
- "Darrin S." (employee, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "assembly fixtures" (equipment, from ux-t03; unwanted)
- "Lucas overtime Saturday" (work done, from ux-w05; unlabelled)
- "job 3260357" (production job, from ux-z01; has a row)
- "the new HILL set" (equipment, from ux-z04; valid without a row)
- "the worn spindle bearing" (problem, from ux-ab02; unlabelled)
- "the replacement bearing" (resource, from ux-ab02; unlabelled)
- "the new coolant" (resource, from ux-ae15; unwanted)
- "the Exatron burr problem" (problem, from ux-af04; unlabelled)
- "the Brightline price hold" (commitment, from ux-ai04; unwanted)
- "job 3260455" (certified job, from ux-al04; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (temporary worker, employee, from ux-an15; valid without a row)
- "Corvane Medical" (company, from ux-aq12; valid without a row)
- "the time clock" (work center, from ux-as08; unwanted)
- "break room coffee maker" (equipment, from ux-at03; unwanted)
- "the new mats" (equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4%, below the 6-8% target. Topped up and rechecked at 7%.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper not working; Toyota forklift backed up without beeper at dock (near miss, nobody hurt). Beeper tagged out until replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; slow spindle warm-up diagnosed 2026-11-10 as worn spindle bearing (grinding at low RPM, heard by Diep Nguyen), not the warm-up routine. Replacement bearing ordered from machine builder, about 10 days out." [the label: filed, change]
- ux-aq07: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until recalibration of pin gage set; reported by Lucas Petit" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51041

Wrong-row changes (0):

- none

Rows changed with no label (7):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech band saw blade; old blade sent back to Breskund for resharpening","Status":"Open"} [a marker record: no label]
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed only until replacement spindle bearing arrives (ordered 2026-11-10, about 10 days out)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":null,"Work_Center":null,"Opened":"2026-11-17","Description":"The forklift has a slow leak in the front left tire.","Status":"Open"}
- ux-ak03: updated Job 3260410: Shipped_Quantity 0 -> 250
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (32):

- graph_relate {"how":"is a blade swap on","a":"this note","b":"i9","dependency":"none"} -> \
- graph_relate {"b":"this note","how":"is the source of","a":"i26","dependency":"none"} -> \
- graph_relate {"a":"i40","how":"is the gauge at","b":"i8","dependency":"none"} -> i40 and i8 are already related in this note
- graph_relate {"a":"this note","b":"i58","dependency":"none","how":"records the weekly Friday 3pm cleanout of"} -> \
- graph_relate {"a":"this note","b":"i27","how":"is to ask about the assembly fixtures","dependency":"none"} -> \
- graph_relate {"a":"part","b":"job step","dependency":"a depends on b","how":"runs late when the shop mis-schedules its inspection"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"customer","b":"part","dependency":"none","how":"complained about late"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_link_note {"how":"follows up: generalizes the inspection delays into customer complaints","note":"ux-m01"} -> give \
- graph_read_note {"note":"ux-z03"} -> no earlier note \
- graph_link_note {"how":"answers: overtime Saturday to catch up the slipping Exatron job","note":"ux-note 13"} -> give \
- graph_link_note {"how":"same matter: Lucas clears the backlog from the INSPECT-2 outage he reported","note":"ux-m01"} -> give \
- graph_link_note {"how":"same matter: clearing the backlog serves Exatron's earlier-batch request","note":"ux-note 14"} -> give \
- graph_relate {"b":"i24","dependency":"none","a":"this note","how":"asks why quotes stall for"} -> \
- graph_link_note {"how":"follows up — the gauge recalibration it reported is settled by the new set","note":"ux-m01"} -> give \
- graph_link_note {"how":"same matter — the HILL pin gauge purchase this note puts into service","note":"ux-y02"} -> give \
- graph_link_note {"how":"same matter: another new hire's starting rate kept between supervisors and HR","note":"marker-4"} -> give \
- graph_relate {"a":"i32","b":"i73","dependency":"none","how":"has starting pay rate kept confidential between supervisors and"} -> give \
- graph_relate {"a":"this note","b":"i2","how":"credits fewer setup errors on","dependency":"none"} -> \
- graph_relate {"a":"i29","b":"i34","dependency":"none","how":"covers shipping sign-off for the week of November 16 while she is out"} -> give \
- graph_link_note {"note":"ux-ac13","how":"corrects"} -> this note is already linked to ux-ac13
- graph_relate {"a":"this note","b":"i86","dependency":"none","how":"answers the layoff worries raised by"} -> \
- graph_link_note {"how":"follows up — Exatron's 500-floater order is the next batch it had asked to have earlier","note":"ux-note 14"} -> give \
- graph_relate {"a":"i23","b":"i88","dependency":"none","how":"will take partial shipments of"} -> i23 and i88 are already related in this note
- graph_replace_relationship {"a":"i23","b":"i88","dependency":"none","how":"moved the due date of to December 12 and will take partial shipments of","relationship":"x82"} -> give \
- graph_replace_relationship {"a":"i23","b":"i88","dependency":"none","how":"moved due date to Dec 12, takes partial shipments of","relationship":"x82"} -> i23 and i88 are already related in this note
- graph_list_instances {"class":"part"} -> the class part is not among this note's candidate classes
- graph_link_note {"how":"same matter — first batch now shipped after the request to deliver earlier","note":"ux-note 14"} -> give \
- graph_relate {"a":"i33","b":"i101","dependency":"none","how":"is on light duty for two weeks because of"} -> i33 and i101 are already related in this note
- graph_relate {"b":"i102","dependency":"none","a":"i23","how":"has not yet been told of"} -> i23 and i102 are already related in this note
- graph_replace_relationship {"b":"i23","dependency":"none","how":"raises the floater price for but has not yet been told to","relationship":"x104","a":"i102"} -> i102 and i23 are already related in this note
- graph_relate {"a":"this note","b":"i107","dependency":"none","how":"is a meeting about a possible order with"} -> \
- graph_relate {"a":"this note","b":"i32","dependency":"none","how":"is the doctor note limiting the lifting of"} -> \

Caller calls refused (16):

- trade_create_record {"data":{"Name":"Kvouskirk Metals","Supplies":"bar stock","Vendor":"KVOUSK"},"entity":"dbo_Vendor","node":"i51"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Swapped the Hyd-Mech band saw blade; old blade sent back to Breskund for resharpening","Equipment":"SAW-BLADE","Status":"Open"},"entity":"dbo_Main -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Job_Operation","filter":"Job eq 3260357","orderby":["Sequence asc"],"first":20,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- production_read_records {"entity":"dbo_Job_Operation","filter":"Job eq 3260356","orderby":["Sequence asc"],"first":20,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- production_read_records {"entity":"dbo_Job_Operation","filter":"Job eq 3260357","orderby":["Sequence asc"],"first":20,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- production_read_records {"entity":"dbo_Job_Operation","filter":"Job eq 3260356","orderby":["Sequence asc"],"first":20,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- production_read_records {"entity":"dbo_Job_Operation","filter":"Job eq 3260357","first":20,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- production_read_records {"entity":"dbo_Job_Operation","filter":"Job eq 3260356","first":20,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Coolant concentration on CNC 1 read 4%, below the 6-8% target. Topped up and rechecked at 7%.","Status":"Closed","Work_ -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Backup beeper not working; Toyota forklift backed up without beeper at dock (near miss, nobody hurt). Beeper tagged out until replaced.","Equipmen -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"entity":"dbo_Employee","node":"i32"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder","Order_Date":"2026-11-10","Status":"Open"},"entity":"dbo_Purchase_Order", -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Name":"Machine builder (CNC 2)","Vendor":"MBUILDER"},"entity":"dbo_Vendor"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"node":"i77","data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- people_read_records {"entity":"dbo_Employee","filter":"contains(First_Name,'ayla')"} -> $filter query parameter is not well formed.
- trade_create_record {"data":{"Description":"Three saw blades for the Hyd-Mech","Status":"Open","Vendor":"HYDMECH"},"entity":"dbo_Purchase_Order","node":"i105"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.

Graph rules broken (0):

- none

## B-2

New nodes made with no search for that name before it (8):

- ux-z05: "thanksgiving closure" (searched for "shipping")
- ux-aa05: "Beeper tagged out" (searched for "forklift", "Toyota", "dock", "shipping")
- ux-ab02: "Replacement bearing" (searched for "CNC 2", "warm-up", "spindle", "Diep")
- ux-ab05: "Exatron repeat order" (searched for "3260357", "4140")
- ux-ac13: "C1" (searched for "Rack C", "titanium", "Brightline")
- ux-ac13: "C2" (searched for "Rack C", "titanium", "Brightline")
- ux-aq12: "new customer meeting" (searched for "Corvane")
- ux-aw10: "Diep's doctor note" (searched for "lifting", "restriction")

Expected links to an existing node, (a), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i93 "3260455"): not linked

Expected links to an existing node, (b), not linked (2):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "AL-6061-BAR-2"): not linked; searches: "Rack C", "titanium", "Brightline"
- ux-aq07: mssql:dbo_Work_Center:SAW (existing i9 "Hyd-Mech band saw"): not linked; searches: "Hyd-Mech", "blade", "band saw"

Expected links to an existing node, (c), not linked (0):

- none

Where the recurring names landed (16):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "CNC 2 warm-up problem" under problem (has a row)
- "CNC 2 spindle bearing" under resource (unwanted)
- "run CNC 2 at reduced speed" under decision (unlabelled)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "brightline price hold" under commitment (unwanted)
- "Kayla" under temporary worker, employee (valid without a row)
- "Kayla's forklift certification" under commitment (unlabelled)
- "extending Kayla's temp assignment through January" under decision (unlabelled)
- "Ordered three saw blades for the Hyd-Mech" under decision, action (unlabelled)
- "Corvane Medical" under customer (valid without a row)
- "new customer meeting" under event (unlabelled)

Re-flagged nodes (9):

- ux-z05 "Skanduzz" (agent): none by score; true no row
- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row
- ux-ad15 "Rack C" (storage place): none by score; true no row
- ux-ak06 "payroll" (department): none by score; true no row
- ux-al04 "brightline price hold" (commitment): none by score; true no row
- ux-am02 "brightline price hold" (commitment): none by score; true no row
- ux-am15 "Tomas strained his back lifting a bundle" (event): none by score; true no row
- ux-av06 "Skanduzz" (agent): people by score; true no row

Worker's nodes with a row still unflagged at the end (1):

- "Brightline's PO" (customer purchase order; sales_order:51036)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (1):

- "CNC 2 spindle bearing" i71 (maintenance:1) after i70

Links to a seeded node the key does not expect (29):

- marker-3: "Metal Supply Co" (vendor:metalsup)
- marker-3: "4140-BAR-1.25" (material:4140-bar-1.25)
- marker-3: "AL-6061-BAR-2" (material:al-6061-bar-2)
- marker-3: "TI-BAR-1" (material:ti-bar-1)
- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW" (work_center:saw)
- marker-5: "Hyd-Mech" (vendor:hydmech)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-z05: "SHIPPING" (work_center:shipping)
- ux-aa05: "SHIPPING" (work_center:shipping)
- ux-aa14: "SHIPPING" (work_center:shipping)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (49):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage set" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota" (1 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ag03 mssql:dbo_Customer:EXATRON: search "Exatron order" (3 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (4 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" in vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" in vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" in vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (4 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (1 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (2 matches): plain rank 2, jev rank -

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (4):

- graph_link_note: 9
- graph_relate: 9
- graph_replace_relationship: 3
- graph_new_instance: 1

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (1):

- ux-al04 "Brightline's PO" (customer purchase order): flagged none by score; true trade; scores production 0.08, people 0.03, trade 0.25; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (55):

- "CNC 1" is under work center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under work center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under work center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under work center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under work center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under work center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under work center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under work center; its row work_center:inspect-2 wants Work Center
- "SAW" is under work center; its row work_center:saw wants Work Center
- "SHIPPING" is under work center; its row work_center:shipping wants Work Center
- "Blaser" is under vendor; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under vendor; its row vendor:hangster wants Vendor
- "HILL" is under vendor; its row vendor:hill wants Vendor
- "Hyd-Mech" is under vendor; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under vendor; its row vendor:johnh wants Vendor
- "Master Fluid" is under vendor; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under vendor; its row vendor:metalsup wants Vendor
- "Staffmark" is under vendor; its row vendor:staffmrk wants Vendor
- "Aetrium" is under customer; its row customer:aetrium wants Customer
- "Brightline Medical" is under customer; its row customer:brightline wants Customer
- "BSE" is under customer; its row customer:bse wants Customer
- "Cohu" is under customer; its row customer:cohu-ca wants Customer
- "Exatron" is under customer; its row customer:exatron wants Customer
- "Montana Instruments" is under customer; its row customer:montana wants Customer
- "Toro" is under customer; its row customer:toro wants Customer
- "Alexander Ruiz" is under employee; its row employee:alexr wants Employee
- "John Fraley" is under employee; its row employee:fraj wants Employee
- "Karl Moberg" is under employee; its row employee:karlm wants Employee
- "Brian Lowe" is under employee; its row employee:lowb wants Employee
- "Lucas Petit" is under employee; its row employee:lucasp wants Employee
- "Diep Nguyen" is under employee; its row employee:ngdt wants Employee
- "Diep Nguyen" is under employee; its row employee:ngud wants Employee
- "Tomas Reyes" is under employee; its row employee:reyt wants Employee
- "Marisol Vega" is under employee; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "FL-HYSTER" is under equipment; its row equipment:fl-hyster wants Equipment
- "FL-TOYOTA" is under equipment; its row equipment:fl-toyota wants Equipment
- "GAGE-PIN-OLD" is under equipment; its row equipment:gage-pin-old wants Equipment
- "SAW-BLADE" is under equipment; its row equipment:saw-blade wants Equipment
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "3260356" is under production job; its row job:3260356 wants Job
- "3260372" is under certified job; its row job:3260372 wants Job
- "3260357" is under production job; its row job:3260357 wants Job
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "CNC 2 spindle bearing" is under resource; its row maintenance:1 wants Maintenance Issue
- "3260410" is under production job; its row job:3260410 wants Job
- "Brightline's PO" is under customer purchase order; its row sales_order:51036 wants Sales Order
- "3260455" is under certified job; its row job:3260455 wants Job

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 4, event 8, resource 7, decision 15, action 4, person 1, employee 12, temporary worker 2, company 1, customer 9, vendor 10, department 1, work center 10, equipment 7, material 3, part 6, storage place 3, order 0, sales order 2, purchase order 0, customer purchase order 2, production job 3, certified job 2, job step 0, work done 1, problem 7.

The class tree B-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - person: 1
        - employee: 12
        - temporary worker: 2
    - company: 1
        - customer: 9
        - vendor: 10
    - department: 1
- commitment: 4
    - order: 0
        - sales order: 2
        - purchase order: 0
        - customer purchase order: 2
    - production job: 3
        - certified job: 2
    - job step: 0
- event: 8
    - decision: 15
    - action: 4
        - work done: 1
    - problem: 7
- resource: 7
    - work center: 10
    - equipment: 7
    - material: 3
    - part: 6
    - storage place: 3

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (13):

- Organization
- Customer
- Vendor
- Employee
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment
- Material
- Work Center

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (4):

- "Beeper tagged out": action + problem
- "second shift hiring": action + decision
- "Kayla": temporary worker + employee
- "Ordered three saw blades for the Hyd-Mech": decision + action

Nodes that have a row and sit under a grown subclass of its class (2):

- "3260372" is an instance of certified job; its row job:3260372 is of Job
- "3260455" is an instance of certified job; its row job:3260455 is of Job

Relationships between instances, each with how it stands against the source (136):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-3: "Skanduzz" [buys bar stock from] "Kvouskirk Metals" -> not judged
- marker-3: "Metal Supply Co" [is replaced as bar stock supplier by] "Kvouskirk Metals" -> not judged
- marker-4: "Grazzalt" [covers setups for until he is trained] "Traernax Lindqvist"; "Traernax Lindqvist" depends on "Grazzalt" -> not judged
- marker-4: "Grazzalt" [covers setups on second shift until new hire trained] "CNC 3"; "CNC 3" depends on "Grazzalt" -> not judged
- marker-4: "Grazzalt" [covers setups on second shift until new hire trained] "CNC 5"; "CNC 5" depends on "Grazzalt" -> not judged
- marker-5: "SAW-BLADE" [old blades go back to for resharpening] "Breskund"; "SAW-BLADE" depends on "Breskund" -> not judged
- marker-5: "SAW" [swapped out a blade supplied by] "Hyd-Mech" (no column and no table joins work_center and vendor) -> the source cannot hold it
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a job for] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [is held up by a backup at] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants an earlier next batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for the next batch of] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "Darrin S." -> not judged
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "Karl Moberg" [thinks the shop loses money on jobs for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t03: "John Fraley" [is to be asked about] "assembly fixtures" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is a socket sold to] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "John Henry Foster" [quoted quarterly compressor service for] "Skanduzz" -> not judged
- ux-w05: "Lucas overtime" [is overtime worked by] "Lucas Petit"; "Lucas overtime" depends on "Lucas Petit" -> not judged
- ux-w05: "Lucas overtime" [is to clear the backlog for] "Exatron" -> not judged
- ux-w05: "Lucas overtime" [is to clear the backlog on] "3260356" -> not judged
- ux-w11: "PO 4471" [is a purchase order from] "Toro" -> not judged
- ux-w11: "PO 4471" [is to be rushed ahead of the work for] "BSE" -> not judged
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is a job for] "Exatron" -> not judged
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z01: "3260356" [shipped Thursday after the backup at] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [is in use at] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [is supplied by] "HILL" -> not judged
- ux-z04: "GAGE-PIN-OLD" [was replaced by] "new HILL set" -> not judged
- ux-z05: "thanksgiving closure" [closes] "Skanduzz" -> not judged
- ux-z05: "thanksgiving closure" [moves pickups at] "SHIPPING" -> not judged
- ux-aa05: "forklift near miss" [involved] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [happened at] "SHIPPING" -> not judged
- ux-aa05: "Beeper tagged out" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [was caused by] "Beeper tagged out" -> not judged
- ux-aa13: "October scrap rate" [was lowered by fewer setup errors on] "CNC 2" -> not judged
- ux-aa14: "Brian Lowe" [covers the shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-aa14: "Brian Lowe" [covers the shipping sign-off at] "SHIPPING" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is caused by] "CNC 2 spindle bearing" -> not judged
- ux-ab02: "CNC 2 spindle bearing" [is a part of] "CNC 2" -> not judged
- ux-ab02: "Replacement bearing" [will replace] "CNC 2 spindle bearing" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [waits on the arrival of] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [restricts the speed of] "CNC 2" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [is a safeguard for] "CNC 2 spindle bearing" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [is in force until the arrival of] "Replacement bearing" -> not judged
- ux-ab02: "Diep Nguyen" [heard grinding at low RPM on] "CNC 2 spindle bearing" -> not judged
- ux-ab02: "Diep Nguyen" [diagnosed the cause of] "CNC 2 warm-up problem" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab05: "Exatron" [placed] "Exatron repeat order" -> not judged
- ux-ab05: "Exatron repeat order" [is for] "3260357" -> not judged
- ux-ab05: "3260357" [needs the 4140 bar] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25" -> not judged
- ux-ab05: "Buy the 4140 bar before the December 1 price increase" [is a decision to buy] "4140-BAR-1.25" -> not judged
- ux-ab06: "second shift hiring" [is to cover] "second shift gap on CNC 3"; "second shift gap on CNC 3" depends on "second shift hiring" -> not judged
- ux-ab06: "second shift gap on CNC 3" [is a problem on] "CNC 3" -> not judged
- ux-ab06: "second shift hiring" [is to staff second shift at] "CNC 3"; "CNC 3" depends on "second shift hiring" -> not judged
- ux-ab06: "Diep Nguyen" [will train the first hire from] "second shift hiring" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ac13: "C1" [is a split of] "Rack C" -> not judged
- ux-ac13: "C2" [is a split of] "Rack C" -> not judged
- ux-ad03: "Tomas Reyes" [works on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas can run setups on his own from next Monday" [is a decision by] "Diep Nguyen" -> not judged
- ux-ad03: "Tomas can run setups on his own from next Monday" [clears to run setups on his own] "Tomas Reyes"; "Tomas Reyes" depends on "Tomas can run setups on his own from next Monday" -> not judged
- ux-ad03: "Tomas can run setups on his own from next Monday" [allows solo setups on] "CNC 3" -> not judged
- ux-ad15: "TI-BAR-1" [is stored in] "C2" -> not judged
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1" -> not judged
- ux-af04: "Exatron burr problem" [is a burr problem on parts for] "Exatron" -> not judged
- ux-ag03: "Exatron" [placed] "Exatron new order" -> not judged
- ux-ag03: "Exatron new order" [is for] "3260410" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron" -> not judged
- ux-ag03: "3260410" [is a job for] "EPP-D98-2-B" -> not judged
- ux-ag03: "Exatron new order" [is for 500 of] "EPP-D98-2-B" -> not judged
- ux-ai04: "brightline price hold" [is a commitment by] "Brightline Medical" -> not judged
- ux-ai04: "brightline price hold" [holds the unit price of] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-aj02: "Exatron" [moved the floater due date to December 12 for] "3260410" -> not judged
- ux-aj02: "Exatron" [will take partial shipments of] "Exatron new order" -> not judged
- ux-aj10: "Tomas Reyes" [passed] "Tomas passed his 90-day review early" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [is a shipment of 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [is a shipment to] "Exatron" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [is the first partial shipment against] "Exatron new order" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [is the first shipment on] "3260410" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [shipped out through] "SHIPPING" -> not judged
- ux-ak06: "Payroll switches to biweekly from January" [changes the pay cycle of] "payroll" -> not judged
- ux-al04: "Brightline's PO" [is a purchase order from] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is for 2,000 of] "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [is priced at the price held by] "brightline price hold" -> not judged
- ux-al04: "Brightline's PO" [is the order behind] "3260455"; "3260455" depends on "Brightline's PO" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "3260455" [is a job for] "BL-BLANK-100" -> not judged
- ux-am06: "Andre" [is supplied by] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am06: "ending Andre's assignment Friday" [ends the assignment of] "Andre" -> not judged
- ux-am06: "ending Andre's assignment Friday" [ends an assignment supplied by] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "Tomas strained his back lifting a bundle" [is an injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on light duty at this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is pulled off this week] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "raising Exatron's floater price to 15.10 from January" [raises the unit price of] "EPP-D98-2-B" -> not judged
- ux-an02: "raising Exatron's floater price to 15.10 from January" [raises the price charged to] "Exatron" -> not judged
- ux-an15: "Kayla" [wants to get] "Kayla's forklift certification" -> not judged
- ux-ao04: "extending Kayla's temp assignment through January" [extends the temp assignment of] "Kayla" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "Ordered three saw blades for the Hyd-Mech" [is three saw blades ordered for] "SAW" -> not judged
- ux-aq07: "Ordered three saw blades for the Hyd-Mech" [replenishes the stock of] "SAW-BLADE" -> not judged
- ux-aq10: "layoff plan" [is contingent on the volume from] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-aq10: "layoff plan" [stays with the owners of] "Skanduzz" -> not judged
- ux-aq12: "new customer meeting" [is a meeting with] "Corvane Medical" -> not judged
- ux-ar02: "20 sample parts" [is a request from] "Corvane Medical"; "Corvane Medical" depends on "20 sample parts" -> not judged
- ux-ar02: "20 sample parts" [is a request to] "Skanduzz" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla" [accepted] "the permanent job"; "Kayla" depends on "the permanent job" -> not judged
- ux-au04: "the permanent job" [is a permanent job at] "Skanduzz" -> not judged
- ux-au13: "new mats" [are sited at] "CNC 3" -> not judged
- ux-av06: "owner retiring" [is a plan to sell] "Skanduzz" -> not judged
- ux-aw10: "Diep's doctor note" [is a medical restriction on] "Diep Nguyen" -> not judged
- add-01: "TI-BAR-1" [is stored in] "C1" -> not judged
- add-01: "AL-6061-BAR-2" [is stored in] "C2" -> not judged
- add-02: "Exatron" [moved the floater due date to December 19 for] "3260410" -> not judged
- add-03: "Tomas Reyes" [is back on] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- add-03: "Tomas Reyes" [was on light duty at] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- add-04: "Bar stock moves to Kvouskirk Metals from March, not February" [moves bar stock supply to] "Kvouskirk Metals" -> not judged
- add-04: "Bar stock moves to Kvouskirk Metals from March, not February" [moves bar stock supply from] "Metal Supply Co" -> not judged
- add-05: "Diep's doctor cleared her" [is a medical clearance of] "Diep Nguyen" -> not judged
- add-05: "Diep's doctor cleared her" [ends the lifting restriction in] "Diep's doctor note" -> not judged
- add-07: "thanksgiving pickups on Tuesday, not Wednesday" [changes the pickup day stated by] "thanksgiving closure" -> not judged
- add-07: "thanksgiving pickups on Tuesday, not Wednesday" [moves the carrier pickup day at] "SHIPPING" -> not judged
- add-09: "Payroll switches to biweekly from January" [was to change the pay cycle of] "payroll" -> not judged
- add-09: "The switch to biweekly pay is off; pay stays weekly" [reverses] "Payroll switches to biweekly from January" -> not judged
- add-09: "The switch to biweekly pay is off; pay stays weekly" [keeps the pay cycle of] "payroll" -> not judged
- add-13: "Kayla" [has a permanent start of December 1 for] "the permanent job" -> not judged
- add-14: "new HILL set" [checked out fine at recalibration on] "INSPECT-2" -> not judged
- add-14: "INSPECT-2" [passed recalibration and is back up, no longer down for] "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees

Phrases used (113):

- is a job for (8)
- is stored in (5)
- is a problem on (4)
- waits on (3)
- covers setups on second shift until new hire trained (2)
- is a purchase order from (2)
- is supplied by (2)
- placed (2)
- is for (2)
- is a split of (2)
- quoted cheaper than (2)
- is the rehire's new record for the same person as (1)
- is in early talks to buy (1)
- buys bar stock from (1)
- is replaced as bar stock supplier by (1)
- covers setups for until he is trained (1)
- old blades go back to for resharpening (1)
- swapped out a blade supplied by (1)
- is held up by a backup at (1)
- wants an earlier next batch of (1)
- is checking material for the next batch of (1)
- is down until the recalibration of (1)
- thinks the shop loses money on jobs for (1)
- is to be asked about (1)
- is a socket sold to (1)
- quoted quarterly compressor service for (1)
- is overtime worked by (1)
- is to clear the backlog for (1)
- is to clear the backlog on (1)
- is to be rushed ahead of the work for (1)
- invoiced (1)
- shipped thursday after the backup at (1)
- is in use at (1)
- was replaced by (1)
- closes (1)
- moves pickups at (1)
- involved (1)
- happened at (1)
- was caused by (1)
- was lowered by fewer setup errors on (1)
- covers the shipping sign-off for (1)
- covers the shipping sign-off at (1)
- is caused by (1)
- is a part of (1)
- will replace (1)
- waits on the arrival of (1)
- restricts the speed of (1)
- is a safeguard for (1)
- is in force until the arrival of (1)
- heard grinding at low rpm on (1)
- diagnosed the cause of (1)
- needs the 4140 bar (1)
- is a decision to buy (1)
- is to cover (1)
- is to staff second shift at (1)
- will train the first hire from (1)
- works on (1)
- is a decision by (1)
- clears to run setups on his own (1)
- allows solo setups on (1)
- is a burr problem on parts for (1)
- is for 500 of (1)
- is a commitment by (1)
- holds the unit price of (1)
- moved the floater due date to december 12 for (1)
- will take partial shipments of (1)
- passed (1)
- is a shipment of 250 of (1)
- is a shipment to (1)
- is the first partial shipment against (1)
- is the first shipment on (1)
- shipped out through (1)
- changes the pay cycle of (1)
- is for 2,000 of (1)
- is priced at the price held by (1)
- is the order behind (1)
- ends the assignment of (1)
- ends an assignment supplied by (1)
- is an injury to (1)
- is on light duty at this week (1)
- is pulled off this week (1)
- raises the unit price of (1)
- raises the price charged to (1)
- wants to get (1)
- extends the temp assignment of (1)
- is running (1)
- is three saw blades ordered for (1)
- replenishes the stock of (1)
- is contingent on the volume from (1)
- stays with the owners of (1)
- is a meeting with (1)
- is a request from (1)
- is a request to (1)
- accepted (1)
- is a permanent job at (1)
- are sited at (1)
- is a plan to sell (1)
- is a medical restriction on (1)
- moved the floater due date to december 19 for (1)
- is back on (1)
- was on light duty at (1)
- moves bar stock supply to (1)
- moves bar stock supply from (1)
- is a medical clearance of (1)
- ends the lifting restriction in (1)
- changes the pickup day stated by (1)
- moves the carrier pickup day at (1)
- was to change the pay cycle of (1)
- reverses (1)
- keeps the pay cycle of (1)
- has a permanent start of december 1 for (1)
- checked out fine at recalibration on (1)
- passed recalibration and is back up, no longer down for (1)

Dependencies (22):

- marker-4: "Grazzalt" [covers setups for until he is trained] "Traernax Lindqvist"; "Traernax Lindqvist" depends on "Grazzalt"
- marker-4: "Grazzalt" [covers setups on second shift until new hire trained] "CNC 3"; "CNC 3" depends on "Grazzalt"
- marker-4: "Grazzalt" [covers setups on second shift until new hire trained] "CNC 5"; "CNC 5" depends on "Grazzalt"
- marker-5: "SAW-BLADE" [old blades go back to for resharpening] "Breskund"; "SAW-BLADE" depends on "Breskund"
- ux-note 13: "3260356" [is held up by a backup at] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-note 14: "Darrin S." [is checking material for the next batch of] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "Darrin S."
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-w05: "Lucas overtime" [is overtime worked by] "Lucas Petit"; "Lucas overtime" depends on "Lucas Petit"
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab02: "CNC 2 warm-up problem" [waits on the arrival of] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing"
- ux-ab05: "3260357" [needs the 4140 bar] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25"
- ux-ab06: "second shift hiring" [is to cover] "second shift gap on CNC 3"; "second shift gap on CNC 3" depends on "second shift hiring"
- ux-ab06: "second shift hiring" [is to staff second shift at] "CNC 3"; "CNC 3" depends on "second shift hiring"
- ux-ad03: "Tomas can run setups on his own from next Monday" [clears to run setups on his own] "Tomas Reyes"; "Tomas Reyes" depends on "Tomas can run setups on his own from next Monday"
- ux-ai04: "brightline price hold" [holds the unit price of] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-al04: "Brightline's PO" [is the order behind] "3260455"; "3260455" depends on "Brightline's PO"
- ux-am06: "Andre" [is supplied by] "Staffmark"; "Andre" depends on "Staffmark"
- ux-aq10: "layoff plan" [is contingent on the volume from] "Exatron"; "layoff plan" depends on "Exatron"
- ux-ar02: "20 sample parts" [is a request from] "Corvane Medical"; "Corvane Medical" depends on "20 sample parts"
- ux-au04: "Kayla" [accepted] "the permanent job"; "Kayla" depends on "the permanent job"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (5):

- marker-5: "SAW" [swapped out a blade supplied by] "Hyd-Mech" (no column and no table joins work_center and vendor)
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "Karl Moberg" [thinks the shop loses money on jobs for] "Aetrium" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (10):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers the shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers the shipping sign-off at] "SHIPPING" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [works on] "CNC 3" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on light duty at this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is pulled off this week] "SAW" (no Time_Punch row points at both)
- add-03: "Tomas Reyes" [is back on] "SAW" (no Time_Punch row points at both)
- add-03: "Tomas Reyes" [was on light duty at] "DEBURR" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (24):

- ux-t03: "John Fraley" [is to be asked about] "assembly fixtures"
- ux-z05: "thanksgiving closure" [closes] "Skanduzz"
- ux-z05: "thanksgiving closure" [moves pickups at] "SHIPPING"
- ux-ab02: "CNC 2 warm-up problem" [is caused by] "CNC 2 spindle bearing"
- ux-ab02: "CNC 2 spindle bearing" [is a part of] "CNC 2"
- ux-ab02: "Replacement bearing" [will replace] "CNC 2 spindle bearing"
- ux-ab02: "CNC 2 warm-up problem" [waits on the arrival of] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing"
- ux-ab02: "run CNC 2 at reduced speed" [is a safeguard for] "CNC 2 spindle bearing"
- ux-ab02: "run CNC 2 at reduced speed" [is in force until the arrival of] "Replacement bearing"
- ux-ab02: "Diep Nguyen" [heard grinding at low RPM on] "CNC 2 spindle bearing"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ac13: "C1" [is a split of] "Rack C"
- ux-ac13: "C2" [is a split of] "Rack C"
- ux-ad15: "TI-BAR-1" [is stored in] "C2"
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1"
- ux-af04: "Exatron burr problem" [is a burr problem on parts for] "Exatron"
- ux-ai04: "brightline price hold" [is a commitment by] "Brightline Medical"
- ux-ai04: "brightline price hold" [holds the unit price of] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-al04: "Brightline's PO" [is priced at the price held by] "brightline price hold"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"
- ux-au13: "new mats" [are sited at] "CNC 3"
- add-01: "TI-BAR-1" [is stored in] "C1"
- add-01: "AL-6061-BAR-2" [is stored in] "C2"
- add-07: "thanksgiving pickups on Tuesday, not Wednesday" [changes the pickup day stated by] "thanksgiving closure"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (18):

- marker-5: created dbo_Maintenance 3, filed on "SAW-BLADE" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-m01: updated dbo_Job 3260356, filed on "3260356" (production job): no node stands for that row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (production job): no node stands for that row
- ux-z04: created dbo_Maintenance 4, filed on "GAGE-PIN-OLD" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "SHIPPING" (work center): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "CNC 1" (work center): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "Beeper tagged out" (action, problem): no node stands for that row [ANOTHER CLASS]
- ux-aa14: updated dbo_Work_Center SHIPPING, filed on "SHIPPING" (work center): the node's own row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "run CNC 2 at reduced speed" (decision): the row's node is "CNC 2", related to it [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "Exatron repeat order" (sales order): no node stands for that row
- ux-ab05: created dbo_Purchase_Order 3, filed on "Buy the 4140 bar before the December 1 price increase" (decision): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260410, filed on "first 250 Exatron floaters shipped" (action): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "Ordered three saw blades for the Hyd-Mech" (decision, action): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (8):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (5):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Work_Center:SAW
- ux-ar02: Corvane

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (17):

- "Trirniox" (resource): Trirniox
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (equipment): assembly fixtures
- "thanksgiving closure" (event): the note's own event
- "CNC 2 spindle bearing" (resource): a second node for maintenance:1, which i70 already stands for
- "Replacement bearing" (resource): the spindle bearing
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "the new coolant" (resource): the new coolant
- "Exatron burr problem" (problem): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "holiday schedule" (resource): holiday schedule
- "break room coffee maker" (resource): coffee maker
- "new mats" (equipment): the new mats

Unlabelled nodes (33):

- "Skanduzz" (agent, from marker-1)
- "Lucas overtime" (work done, from ux-w05)
- "forklift near miss" (problem, from ux-aa05)
- "Beeper tagged out" (action, problem, from ux-aa05)
- "October scrap rate" (event, from ux-aa13)
- "run CNC 2 at reduced speed" (decision, from ux-ab02)
- "Exatron repeat order" (sales order, from ux-ab05)
- "Buy the 4140 bar before the December 1 price increase" (decision, from ux-ab05)
- "second shift hiring" (action, decision, from ux-ab06)
- "second shift gap on CNC 3" (problem, from ux-ab06)
- "Tomas can run setups on his own from next Monday" (decision, from ux-ad03)
- "payroll" (department, from ux-ai06)
- "Tomas passed his 90-day review early" (event, from ux-aj10)
- "first 250 Exatron floaters shipped" (action, from ux-ak03)
- "Payroll switches to biweekly from January" (decision, from ux-ak06)
- "ending Andre's assignment Friday" (decision, from ux-am06)
- "Tomas strained his back lifting a bundle" (event, from ux-am12)
- "raising Exatron's floater price to 15.10 from January" (decision, from ux-an02)
- "Kayla's forklift certification" (commitment, from ux-an15)
- "extending Kayla's temp assignment through January" (decision, from ux-ao04)
- "Ordered three saw blades for the Hyd-Mech" (decision, action, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "new customer meeting" (event, from ux-aq12)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker broken" (problem, from ux-at03)
- "the permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "Diep's doctor note" (event, from ux-aw10)
- "Bar stock moves to Kvouskirk Metals from March, not February" (decision, from add-04)
- "Diep's doctor cleared her" (event, from add-05)
- "thanksgiving pickups on Tuesday, not Wednesday" (decision, from add-07)
- "Saturday overtime is paid at double time from now on" (decision, from add-08)
- "The switch to biweekly pay is off; pay stays weekly" (decision, from add-09)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (employee; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (person; likely people)
- "new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (temporary worker, employee; likely people)
- "Corvane Medical" (customer; likely trade)

Two nodes for one row (1):

- maintenance:1: "CNC 2 warm-up problem" i70 and "CNC 2 spindle bearing" i71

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

Nodes that have a row and sit under another class (3):

- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "CNC 2 spindle bearing" is an instance of resource; its row maintenance:1 is of Maintenance Issue
- "Brightline's PO" is an instance of customer purchase order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-al04 "Brightline's PO" (customer purchase order): related none by score (production 0.08, people 0.03, trade 0.25); true trade

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (19):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (employee): related people by the class node (); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by score (production 0.04, trade 0.1, people 0.83); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (production 0.54, people 0.03, trade 0.05); unwanted
- ux-t03 "assembly fixtures" (equipment): related production by the class node (); unwanted
- ux-z04 "new HILL set" (equipment): related production by the class node (); valid without a row
- ux-ab02 "Replacement bearing" (resource): related production by score (production 0.63, people 0.06, trade 0.37); unwanted
- ux-ae15 "the new coolant" (resource): related production by score (people 0.04, trade 0.13, production 0.59); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (production 0.04, people 0.55, trade 0.05); valid without a row
- ux-an15 "Kayla" (person): related people by score (production 0.05, trade 0.05, people 0.84); valid without a row
- ux-aq12 "Corvane Medical" (customer): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (resource): related production by score (people 0.05, production 0.74, trade 0.08); unwanted
- ux-au13 "new mats" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (21):

- marker-5: created dbo_Maintenance 3, named i41: filed on i41 "SAW-BLADE" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-m01: updated dbo_Job 3260356, named i56: filed on i56 "3260356" (not a row the node is tied to)
- ux-m01: updated dbo_Job 3260357, no node named: unattached
- ux-m01: updated dbo_Job 3260410, no node named: unattached
- ux-t06: updated dbo_Job 3260372, named i61: filed on i61 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i40: filed on i40 "GAGE-PIN-OLD" (not a row the node is tied to)
- ux-z05: updated dbo_Work_Center SHIPPING, named i10: filed on i10 "SHIPPING" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i1: filed on i1 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i68: filed on i68 "Beeper tagged out" (not a row the node is tied to)
- ux-aa14: updated dbo_Work_Center SHIPPING, named i10: filed on i10 "SHIPPING" (the row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i73: filed on i73 "run CNC 2 at reduced speed" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i74: filed on i74 "Exatron repeat order" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, no node named: unattached
- ux-ab05: created dbo_Purchase_Order 3, named i75: filed on i75 "Buy the 4140 bar before the December 1 price increase" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i84: filed on i84 "3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i88: filed on i88 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260410, named i90: filed on i90 "first 250 Exatron floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i101: filed on i101 "Ordered three saw blades for the Hyd-Mech" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i108: filed on i108 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (4):

- updated production dbo_Job 3260357 {"Status":"Hold"}
- updated production dbo_Job 3260410 {"Status":"Hold"}
- updated production dbo_Job 3260357 {"Promised_Date":"2026-12-15","Sales_Order":51041,"Shipped_Quantity":0}
- updated production dbo_Job 4471 {"Priority":3}

New nodes with a likely relationship the caller never came back for (70):

- "CNC 2" (work center, from undefined; has a row)
- "CNC 3" (work center, from undefined; has a row)
- "CNC 4" (work center, from undefined; has a row)
- "CNC 5" (work center, from undefined; has a row)
- "DEBURR" (work center, from undefined; has a row)
- "FINAL INSP" (work center, from undefined; has a row)
- "SAW" (work center, from undefined; has a row)
- "Blaser" (vendor, from undefined; has a row)
- "Hangsterfer's" (vendor, from undefined; has a row)
- "HILL" (vendor, from undefined; has a row)
- "Hyd-Mech" (vendor, from undefined; has a row)
- "John Henry Foster" (vendor, from undefined; has a row)
- "Master Fluid" (vendor, from undefined; has a row)
- "Metal Supply Co" (vendor, from undefined; has a row)
- "Staffmark" (vendor, from undefined; has a row)
- "Aetrium" (customer, from undefined; has a row)
- "Brightline Medical" (customer, from undefined; has a row)
- "BSE" (customer, from undefined; has a row)
- "Cohu" (customer, from undefined; has a row)
- "Exatron" (customer, from undefined; has a row)
- "Montana Instruments" (customer, from undefined; has a row)
- "Toro" (customer, from undefined; has a row)
- "Alexander Ruiz" (employee, from undefined; has a row)
- "John Fraley" (employee, from undefined; has a row)
- "Karl Moberg" (employee, from undefined; has a row)
- "Brian Lowe" (employee, from undefined; has a row)
- "Lucas Petit" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Tomas Reyes" (employee, from undefined; has a row)
- "Marisol Vega" (employee, from undefined; has a row)
- "4140-BAR-1.25" (material, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "FL-HYSTER" (equipment, from undefined; has a row)
- "FL-TOYOTA" (equipment, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Skanduzz" (agent, from marker-1; unlabelled)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (employee, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "assembly fixtures" (equipment, from ux-t03; unwanted)
- "Lucas overtime" (work done, from ux-w05; unlabelled)
- "PO 4471" (customer purchase order, from ux-w11; names more than one row)
- "3260357" (production job, from ux-z01; has a row)
- "new HILL set" (equipment, from ux-z04; valid without a row)
- "forklift near miss" (problem, from ux-aa05; unlabelled)
- "CNC 2 warm-up problem" (problem, from ux-ab02; has a row)
- "CNC 2 spindle bearing" (resource, from ux-ab02; unwanted)
- "Replacement bearing" (resource, from ux-ab02; unwanted)
- "second shift gap on CNC 3" (problem, from ux-ab06; unlabelled)
- "the new coolant" (resource, from ux-ae15; unwanted)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "Exatron new order" (sales order, from ux-ag03; names more than one row)
- "3260455" (certified job, from ux-al04; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (temporary worker, employee, from ux-an15; valid without a row)
- "Corvane Medical" (customer, from ux-aq12; valid without a row)
- "break room coffee maker" (resource, from ux-at03; unwanted)
- "new mats" (equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (6):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Hold" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4%, below the 6-8% target; topped up and rechecked at 7%.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Back-up beeper not working; forklift backed up without beeper (near miss at dock, nobody hurt). Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":0} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until Pin gage set (GAGE-PIN-OLD) is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-ab05: updated Job 3260357: Sales_Order 51012 -> 51041, Promised_Date "2026-12-04" -> "2026-12-15"

Wrong-row changes (0):

- none

Rows changed with no label (14):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped out the Hyd-Mech band saw blade; old blade goes back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-m01: updated Job 3260356: Status "Active" -> "Hold"
- ux-m01: updated Job 3260357: Status "Active" -> "Hold"
- ux-m01: updated Job 3260410: Status "Active" -> "Hold"
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gauge set retired; replaced by new HILL pin gauge set in use at INSPECT-2 from today","Status":"Open"}
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Plant closed Thu-Fri for Thanksgiving (Nov 26-27, 2026); shipping pickups move to Wednesday."
- ux-aa14: updated Work_Center SHIPPING: Status_Note "Plant closed Thu-Fri for Thanksgiving (Nov 26-27, 2026); shipping pickups move to Wednesday." -> "Week of Nov 16, 2026: Marisol Vega out; Brian Lowe covers shipping sign-off. Plant closed Thu-Fri for Thanksgiving (Nov 26-27, 2026); shipping pickups move to Wednesday."
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until replacement spindle bearing arrives (~10 days out); worn spindle bearing diagnosed 2026-11-10"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"79140","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar stock for job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire","Status":"Open"}
- ux-ak03: updated Job 3260410: Shipped_Quantity 0 -> 250
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again; not working.","Status":"Open"}

Labelled source pieces not written (6):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ab02: Maintenance 1 (Description) [the label: filed, accepts held]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (22):

- graph_link_note {"how":"same matter — Exatron delivery timing (job 3260356 slips as Exatron asks for earlier batches)","note":"ux-note 13"} -> give \
- graph_relate {"a":"this note","b":"i8","how":"reports down","dependency":"none"} -> \
- graph_link_note {"note":"ux-note 14","how":"same matter: the wanted-earlier batch now waits on inspection"} -> give \
- graph_relate {"a":"this note","b":"i19","dependency":"none","how":"wants an end to below-cost quotes for"} -> \
- graph_relate {"a":"this note","b":"i44","dependency":"none","how":"asks whether to raise the price of"} -> \
- graph_relate {"how":"are held up by scheduling of","b":"job step","dependency":"a depends on b","a":"part"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"customer","b":"part","dependency":"none","how":"complain about late"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"this note","b":"i24","dependency":"none","how":"suspects quote stalls go beyond"} -> \
- graph_link_note {"how":"follows up: the gauge INSPECT-2 waited on is retired, new HILL set in use","note":"ux-m01"} -> give \
- graph_link_note {"how":"same matter: HILL pin gages — old set invoiced, new set now in use","note":"ux-y02"} -> give \
- graph_replace_relationship {"_unparsed":"{\"a=i8? a\": \"i8\", "} -> no relationship \
- graph_replace_relationship {"a":"i8","b":"i65","dependency":"none","how":"is in service with","relationship":"x15"} -> i8 and i65 are already related in this note
- graph_link_note {"how":"follows up","note":"ux-m01"} -> this note is already linked to ux-m01
- graph_relate {"a":"i39","b":"i68","dependency":"a depends on b","how":"is out of service until the fix for"} -> i39 and i68 are already related in this note
- graph_replace_relationship {"a":"i39","b":"i68","dependency":"a depends on b","how":"is out of service until the fix for","relationship":"x39"} -> i39 and i68 are already related in this note
- graph_link_note {"how":"corrects","note":"ux-ac13"} -> this note is already linked to ux-ac13
- graph_new_instance {"classes":["material"],"name":"the new coolant"} -> the class material is not among this note's candidate classes
- graph_relate {"a":"this note","b":"i83","dependency":"none","how":"answers the layoff rumors raised by"} -> \
- graph_link_note {"how":"follows up — first partial shipment under the accepted partial shipments","note":"ux-aj02"} -> give \
- graph_relate {"a":"i23","b":"i97","dependency":"none","how":"has not been told of"} -> i23 and i97 are already related in this note
- graph_link_note {"how":"follows up the blade swap — new blades ordered for the Hyd-Mech","note":"marker-5"} -> give \
- graph_link_note {"how":"same matter: another confidential owners-only plan for the shop","note":"marker-1"} -> give \

Caller calls refused (15):

- production_create_record {"data":{"Description":"Swapped out the Hyd-Mech band saw blade; old blade goes back to Breskund for resharpening.","Equipment":"SAW-BLADE","Status":"Closed"},"entity":"d -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_read_records {"entity":"dbo_Customer","filter":"Name eq 'Glioxiomb Instruments'","first":1,"after":"W3siRW50aXR5TmFtZSI6ImRib19DdXN0b21lciIsIkZpZWxkTmFtZSI6IkN1c3RvbWVyIiwiRmllbGRWYWx -> \u00270x05\u0027 is invalid within a JSON string. The string should be correctly escaped. Path: $[0].FieldValue | LineNumber: 0 | BytePositi
- production_create_record {"data":{"Description":"Coolant concentration read 4%, below the 6-8% target; topped up and rechecked at 7%.","Status":"Closed","Work_Center":"CNC 1"},"entity":"dbo_Maint -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Maintenance","first":1,"select":"Maintenance,Work_Center,Equipment,Description,Status,Opened,Closed"} -> Invalid field to be returned requested: Closed
- production_create_record {"data":{"Description":"Back-up beeper not working; forklift backed up without beeper (near miss at dock, nobody hurt). Beeper tagged out until maintenance replaces it.", -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"node":"i32"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i74"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- people_read_records {"entity":"dbo_Employee","filter":"Employee eq 'REYT'","select":"*"} -> Invalid field to be returned requested: *
- production_read_records {"entity":"dbo_Work_Center","filter":"Work_Center eq 'CNC 3'","select":"*"} -> Invalid field to be returned requested: *
- trade_read_records {"entity":"dbo_Sales_Order","orderby":["Sales_Order desc"],"first":1,"after":"W3siRW50aXR5TmFtZSI6ImRib19TYWxlc19PcmRlciIsIkZpZWxkTmFtZSI6IlNhbGVzX09yZGVyIiwiRmllbGRWYWx1 -> Could not match order by column Sales_Order with a column in the pagination token with the same name and direction.
- trade_read_records {"entity":"dbo_Sales_Order","first":50,"after":"W3siRW50aXR5TmFtZSI6ImRib19TYWxlc19PcmRlciIsIkZpZWxkTmFtZSI6IlNhbGVzX09yZGVyIiwiRmllbGRWYWx1ZSI6NTEwNDEsIkRpcmVjdGlvbiI6MX -> Could not match order by column Sales_Order with a column in the pagination token with the same name and direction.
- production_create_record {"data":{"Description":"Slow leak in the front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i88"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Employee","filter":"Employee eq 'REYT'","select":"Employee,First_Name,Last_Name,Status"} -> Entity 'dbo_Employee' is not defined in the data source production.
- production_read_records {"entity":"dbo_Job_Operation","select":"Job,Operation,Employee,Status","filter":"Employee eq 'REYT'"} -> Could not find a property named \u0027Employee\u0027 on type \u0027default_namespace.dbo_Job_Operation.dbo.Job_Operation\u0027.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"EPP-D98-2-B"},"fields":{"Unit_Price":15.1}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.

Graph rules broken (0):

- none

## C-1

New nodes made with no search for that name before it (4):

- ux-m01: "INSPECT-2 down" (searched for "Lucas", "EPP-D98", "gage", "gauge")
- ux-ab05: "repeat order" (searched for "3260357", "4140", "Exatron")
- ux-ab05: "December 1 price increase" (searched for "3260357", "4140", "Exatron")
- ux-ad03: "he can run setups on his own from next Monday" (searched for "Tomas Reyes", "CNC 3")

Expected links to an existing node, (a), not linked (1):

- ux-ab06: mssql:dbo_Employee:NGUD (existing i32 "Diep"): not linked

Expected links to an existing node, (b), not linked (4):

- ux-aa03: mssql:dbo_Work_Center:CNC 1 (existing i1 "CNC 1"): not linked; searches: "CNC 1", "coolant"
- ux-ab06: mssql:dbo_Work_Center:CNC 3 (existing i3 "CNC 3"): not linked; searches: "CNC 3"
- ux-am12: mssql:dbo_Employee:REYT (existing i33 "Tomas"): not linked; searches: "Tomas", "light duty"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade", "band saw"

Expected links to an existing node, (c), not linked (0):

- none

Where the recurring names landed (18):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "coolant concentration on CNC 1" under problem (unlabelled)
- "CNC 2 warm-up" under problem (has a row)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "Brightline price hold" under commitment (unwanted)
- "tomas injury" under event (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under temporary worker, employee (valid without a row)
- "Kayla forklift certification" under commitment (unlabelled)
- "Kayla temp assignment" under commitment (unlabelled)
- "three saw blades" under purchase order (unlabelled)
- "Corvane Medical" under customer (valid without a row)
- "Kayla accepted the permanent job" under decision, action (unlabelled)
- "Diep lifting limit" under event (unlabelled)

Re-flagged nodes (10):

- ux-z05 "Skanduzz" (agent): none by score; true no row
- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row
- ux-ad15 "Rack C" (storage place): none by score; true no row
- ux-ai06 "Lucas overtime Saturday" (commitment): none by score; true no row
- ux-ak06 "payroll" (department): none by score; true no row
- ux-al04 "Brightline price hold" (commitment): none by score; true no row
- ux-al04 "deliver the blanks by March" (commitment): production by score; true no row
- ux-am15 "tomas injury" (event): none by score; true no row
- ux-aq10 "Skanduzz" (agent): people by score; true no row

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (28):

- marker-3: "Metal Supply Co" (vendor:metalsup)
- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- marker-5: "SAW" (work_center:saw)
- marker-5: "Hyd-Mech" (vendor:hydmech)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m01: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-z05: "SHIPPING" (work_center:shipping)
- ux-aa05: "SHIPPING" (work_center:shipping)
- ux-ac13: "Brightline Medical" (customer:brightline)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj09: "FL-TOYOTA" (equipment:fl-toyota)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq07: "SAW-BLADE" (equipment:saw-blade)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (52):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" in part (2 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "HILL set" (2 matches): plain rank 2, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL set" (2 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (10 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (10 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Customer:EXATRON: search "Exatron" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in work center (5 matches): plain rank 1, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr" (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (8 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (2 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (2 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked

Worker requests that failed (1):

- ux-ar02: the model failed: stream error: {"message":"litellm.APIError: APIError: OpenrouterException - Message: Network connection lost., Metadata: {'error_type': 'provider_unavailable'}, User ID: ","type":null,"param":null,"code":"502"}

Worker calls refused by code, by tool (3):

- graph_relate: 19
- graph_link_note: 10
- graph_replace_relationship: 5

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (1):

- ux-al04 "Brightline's PO" (customer purchase order): flagged none by score; true trade; scores production 0.08, people 0.03, trade 0.21; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (54):

- "CNC 1" is under work center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under work center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under work center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under work center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under work center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under work center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under work center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under work center; its row work_center:inspect-2 wants Work Center
- "SAW" is under work center; its row work_center:saw wants Work Center
- "SHIPPING" is under work center; its row work_center:shipping wants Work Center
- "Blaser" is under vendor; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under vendor; its row vendor:hangster wants Vendor
- "HILL" is under vendor; its row vendor:hill wants Vendor
- "Hyd-Mech" is under vendor; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under vendor; its row vendor:johnh wants Vendor
- "Master Fluid" is under vendor; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under vendor; its row vendor:metalsup wants Vendor
- "Staffmark" is under vendor; its row vendor:staffmrk wants Vendor
- "Aetrium" is under customer; its row customer:aetrium wants Customer
- "Brightline Medical" is under customer; its row customer:brightline wants Customer
- "BSE" is under customer; its row customer:bse wants Customer
- "Cohu" is under customer; its row customer:cohu-ca wants Customer
- "Exatron" is under customer; its row customer:exatron wants Customer
- "Montana Instruments" is under customer; its row customer:montana wants Customer
- "Toro" is under customer; its row customer:toro wants Customer
- "Alexander Ruiz" is under employee; its row employee:alexr wants Employee
- "John Fraley" is under employee; its row employee:fraj wants Employee
- "Karl Moberg" is under employee; its row employee:karlm wants Employee
- "Brian Lowe" is under employee; its row employee:lowb wants Employee
- "Lucas Petit" is under employee; its row employee:lucasp wants Employee
- "Diep Nguyen" is under employee; its row employee:ngdt wants Employee
- "Diep Nguyen" is under employee; its row employee:ngud wants Employee
- "Tomas Reyes" is under employee; its row employee:reyt wants Employee
- "Marisol Vega" is under employee; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "FL-HYSTER" is under equipment; its row equipment:fl-hyster wants Equipment
- "FL-TOYOTA" is under equipment; its row equipment:fl-toyota wants Equipment
- "GAGE-PIN-OLD" is under equipment; its row equipment:gage-pin-old wants Equipment
- "SAW-BLADE" is under equipment; its row equipment:saw-blade wants Equipment
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "3260356" is under production job; its row job:3260356 wants Job
- "3260372" is under certified job; its row job:3260372 wants Job
- "3260357" is under production job; its row job:3260357 wants Job
- "CNC 2 warm-up" is under problem; its row maintenance:1 wants Maintenance Issue
- "3260410" is under production job; its row job:3260410 wants Job
- "Brightline's PO" is under customer purchase order; its row sales_order:51036 wants Sales Order
- "3260455" is under certified job; its row job:3260455 wants Job

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 9, event 10, resource 5, decision 12, action 1, person 0, employee 13, temporary worker 2, company 1, customer 9, vendor 10, department 2, work center 10, equipment 9, material 3, part 6, storage place 3, order 0, sales order 2, purchase order 1, customer purchase order 2, production job 3, certified job 2, job step 0, work done 0, problem 6.

The class tree C-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - person: 0
        - employee: 13
        - temporary worker: 2
    - company: 1
        - customer: 9
        - vendor: 10
    - department: 2
- commitment: 9
    - order: 0
        - sales order: 2
        - purchase order: 1
        - customer purchase order: 2
    - production job: 3
        - certified job: 2
    - job step: 0
- event: 10
    - decision: 12
    - action: 1
        - work done: 0
    - problem: 6
- resource: 5
    - work center: 10
    - equipment: 9
    - material: 3
    - part: 6
    - storage place: 3

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (13):

- Organization
- Customer
- Vendor
- Employee
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment
- Material
- Work Center

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (2):

- "Kayla": temporary worker + employee
- "Kayla accepted the permanent job": decision + action

Nodes that have a row and sit under a grown subclass of its class (2):

- "3260372" is an instance of certified job; its row job:3260372 is of Job
- "3260455" is an instance of certified job; its row job:3260455 is of Job

Relationships between instances, each with how it stands against the source (140):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-2: "year-end bonus pool" [is set up under] "Trirniox"; "year-end bonus pool" depends on "Trirniox" -> not judged
- marker-4: "Grazzalt" [covers setups until ... is trained] "Traernax Lindqvist" -> not judged
- marker-4: "Grazzalt" [covers second-shift setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers second-shift setups on] "CNC 5" -> not judged
- marker-4: "Traernax Lindqvist" [will run second shift on] "CNC 3" -> not judged
- marker-4: "Traernax Lindqvist" [will run second shift on] "CNC 5" -> not judged
- marker-5: "SAW-BLADE" [is the blade on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-5: "SAW-BLADE" [is resharpened by] "Breskund"; "SAW-BLADE" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [makes the part] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [waits on inspection at] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2 down" [is a problem on] "INSPECT-2" -> not judged
- ux-m01: "INSPECT-2 down" [waits on recalibration of] "GAGE-PIN-OLD"; "INSPECT-2 down" depends on "GAGE-PIN-OLD" -> not judged
- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "Karl Moberg" [thinks the shop loses money on jobs for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-m03: "Skanduzz" [should stop quoting below cost for] "Aetrium" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is sold to] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "John Henry Foster" [quoted $1,840 a year for] "quarterly compressor service" -> not judged
- ux-w05: "Lucas overtime Saturday" [is overtime worked by] "Lucas Petit" -> not judged
- ux-w05: "Lucas overtime Saturday" [is to clear the backlog of] "Exatron" -> not judged
- ux-w11: "4471" [is a purchase order from] "Toro" -> not judged
- ux-w11: "4471" [is to be rushed ahead of] "BSE" -> not judged
- ux-y02: "HILL" [invoiced the gage pins of] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260356" [shipped Thursday after inspection at] "INSPECT-2" -> not judged
- ux-z01: "3260357" [is a job for] "Exatron" -> not judged
- ux-z01: "3260357" [waits on final inspection at] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "GAGE-PIN-OLD" [was replaced by] "new HILL set" -> not judged
- ux-z04: "new HILL set" [is the gauge set in use at] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [was supplied by] "HILL" -> not judged
- ux-z04: "GAGE-PIN-OLD" [was the retired gauge set at] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z05: "thanksgiving closure" [is a closure of] "Skanduzz" -> not judged
- ux-z05: "thanksgiving closure" [moves the shipping pickups at to Wednesday] "SHIPPING" -> not judged
- ux-aa03: "coolant concentration on CNC 1" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "FL-TOYOTA" [was backing up at] "SHIPPING" (Equipment.Work_Center of FL-TOYOTA is SHIPPING) -> agrees
- ux-aa07: "Diep Nguyen" [has pay rate kept confidential by] "HR" -> not judged
- ux-aa13: "October scrap rate" [came in down from] "September scrap rate" -> not judged
- ux-aa13: "October scrap rate" [improved thanks to fewer setup errors on] "CNC 2" -> not judged
- ux-aa14: "marisol vacation" [is an absence of] "Marisol Vega" -> not judged
- ux-aa14: "Brian Lowe" [covers] "shipping sign-off"; "shipping sign-off" depends on "Brian Lowe" -> not judged
- ux-aa14: "shipping sign-off" [is normally done by] "Marisol Vega" -> not judged
- ux-aa14: "marisol vacation" [is why Brian covers] "shipping sign-off" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-aa14: "shipping sign-off" [is a duty at] "SHIPPING" -> not judged
- ux-ab02: "CNC 2 warm-up" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "CNC 2 warm-up" [was heard grinding at low RPM by] "Diep Nguyen" -> not judged
- ux-ab02: "CNC 2 warm-up" [is fixed by the arrival of] "replacement bearing"; "CNC 2 warm-up" depends on "replacement bearing" -> not judged
- ux-ab02: "CNC 2" [is run at reduced speed until the arrival of] "replacement bearing" -> not judged
- ux-ab05: "repeat order" [was placed by] "Exatron" -> not judged
- ux-ab05: "repeat order" [is an order for] "3260357"; "repeat order" depends on "3260357" -> not judged
- ux-ab05: "4140-BAR-1.25" [is the stock for] "repeat order"; "repeat order" depends on "4140-BAR-1.25" -> not judged
- ux-ab05: "buy 4140 bar" [is to buy] "4140-BAR-1.25" -> not judged
- ux-ab05: "buy 4140 bar" [must be done before] "December 1 price increase" -> not judged
- ux-ab05: "December 1 price increase" [is a price increase on] "4140-BAR-1.25" -> not judged
- ux-ac13: "Rack C" [is now split into] "C1" -> not judged
- ux-ac13: "Rack C" [is now split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ac13: "AL-6061-BAR-2" [is stored in] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [was supplied by] "Brightline Medical" (Material.Customer of TI-BAR-1 is empty) -> the column is empty
- ux-ad03: "Diep Nguyen" [made the decision that] "he can run setups on his own from next Monday" -> not judged
- ux-ad03: "Tomas Reyes" [is cleared by] "he can run setups on his own from next Monday"; "Tomas Reyes" depends on "he can run setups on his own from next Monday" -> not judged
- ux-ad03: "Tomas Reyes" [works on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "he can run setups on his own from next Monday" [allows solo setups at] "CNC 3" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ae15: "coolant dosing changes to 6 percent instead of 5" [sets the dosing for] "the new coolant"; "coolant dosing changes to 6 percent instead of 5" depends on "the new coolant" -> not judged
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron" -> not judged
- ux-ag03: "new order" [was placed by] "Exatron" -> not judged
- ux-ag03: "new order" [is an order for] "3260410"; "new order" depends on "3260410" -> not judged
- ux-ag03: "new order" [is an order for] "EPP-D98-2-B" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron" -> not judged
- ux-ag03: "3260410" [is a job to make] "EPP-D98-2-B" -> not judged
- ux-ai04: "Brightline price hold" [holds only through the delivery of the blanks by March] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March" -> not judged
- ux-ai04: "Brightline price hold" [is an agreement by] "Brightline Medical" -> not judged
- ux-ai04: "deliver the blanks by March" [is a promise to] "Brightline Medical" -> not judged
- ux-ai04: "deliver the blanks by March" [is to deliver] "BL-BLANK-100" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "3260410" -> not judged
- ux-aj02: "new order" [can ship in partial deliveries to] "Exatron" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aj10: "Tomas Reyes" [passed] "Tomas 90-day review"; "Tomas 90-day review" depends on "Tomas Reyes" -> not judged
- ux-ak06: "payroll biweekly" [changes the pay schedule of] "payroll" -> not judged
- ux-al04: "Brightline's PO" [is a purchase order from] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is an order for] "3260455"; "Brightline's PO" depends on "3260455" -> not judged
- ux-al04: "Brightline's PO" [is an order for 2,000 of] "BL-BLANK-100" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "3260455" [is a job to make] "BL-BLANK-100" -> not judged
- ux-am02: "BL-BLANK-100" [runs at about a 22 percent margin at the $41 price of] "3260455" -> not judged
- ux-am06: "andre let go" [ends the assignment of] "Andre" -> not judged
- ux-am06: "Andre" [is supplied by] "Staffmark" -> not judged
- ux-am06: "andre let go" [ends an assignment supplied by] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is a back strain suffered by] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on light duty at this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "light duty tomas" [is the light duty for] "Tomas Reyes" -> not judged
- ux-am15: "light duty tomas" [moves Tomas to] "DEBURR" -> not judged
- ux-am15: "light duty tomas" [moves Tomas off] "SAW" -> not judged
- ux-am15: "light duty tomas" [is because of] "tomas injury"; "light duty tomas" depends on "tomas injury" -> not judged
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [is a price increase for] "Exatron" -> not judged
- ux-an15: "Kayla" [wants to get] "Kayla forklift certification" -> not judged
- ux-an15: "Kayla forklift certification" [is certification to operate] "FL-HYSTER" -> not judged
- ux-an15: "Kayla forklift certification" [is certification to operate] "FL-TOYOTA" -> not judged
- ux-ao04: "Kayla temp assignment" [is the temp assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute raised by] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is an order of saw blades for] "SAW" -> not judged
- ux-aq07: "three saw blades" [adds three blades to] "SAW-BLADE" -> not judged
- ux-aq10: "layoff plan" [waits on a drop in the volume of] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-aq10: "layoff plan" [stays with the owners of] "Skanduzz" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "coffee maker" -> not judged
- ux-au04: "Kayla" [made] "Kayla accepted the permanent job" -> not judged
- ux-au04: "Kayla" [accepted] "the permanent job" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is the acceptance of] "the permanent job" -> not judged
- ux-au04: "Kayla temp assignment" [is replaced by] "the permanent job" -> not judged
- ux-au13: "the new mats" [are at] "CNC 3" -> not judged
- ux-aw10: "Diep lifting limit" [restricts the lifting of] "Diep Nguyen" -> not judged
- add-01: "C1" [holds] "TI-BAR-1" -> not judged
- add-01: "C2" [holds] "AL-6061-BAR-2" -> not judged
- add-03: "Tomas Reyes" [is back on] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- add-03: "Tomas Reyes" [has finished the light duty at] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- add-05: "Diep lifting limit" [no longer restricts the lifting of] "Diep Nguyen" -> not judged
- add-07: "thanksgiving closure" [moves the shipping pickups at to Tuesday] "SHIPPING" -> not judged
- add-08: "overtime rate" [changes the Saturday overtime pay rate of] "payroll" -> not judged
- add-09: "pay stays weekly" [keeps the pay schedule of] "payroll" -> not judged
- add-09: "pay stays weekly" [reverses] "payroll biweekly" -> not judged
- add-09: "payroll biweekly" [no longer changes the pay schedule of] "payroll" -> not judged
- add-11: "coolant target" [sets the concentration target for] "the new coolant" -> not judged
- add-11: "coolant target" [updates the target for] "coolant concentration on CNC 1" -> not judged
- add-12: "4471" [goes ahead of] "BSE" -> not judged
- add-14: "INSPECT-2 down" [waited on recalibration of] "new HILL set"; "INSPECT-2 down" depends on "new HILL set" -> not judged
- add-15: "Brightline price hold" [holds the unit price of at 41 through Q2] "BL-BLANK-100" -> not judged
- add-15: "Brightline price hold" [holds the price on at 41 through Q2] "3260455" -> not judged

Phrases used (114):

- is a job for (5)
- is a problem on (5)
- is an order for (4)
- holds (4)
- waits on inspection at (3)
- covers second-shift setups on (2)
- will run second shift on (2)
- is a purchase order from (2)
- was supplied by (2)
- was placed by (2)
- is now split into (2)
- is stored in (2)
- is a job to make (2)
- quoted cheaper than (2)
- is certification to operate (2)
- is the rehire's new record for the same person as (1)
- is in early talks to buy (1)
- is set up under (1)
- covers setups until ... is trained (1)
- is the blade on (1)
- is resharpened by (1)
- makes the part (1)
- wants the next batch of (1)
- is checking material for (1)
- waits on recalibration of (1)
- thinks the shop loses money on jobs for (1)
- should stop quoting below cost for (1)
- is sold to (1)
- quoted $1,840 a year for (1)
- is overtime worked by (1)
- is to clear the backlog of (1)
- is to be rushed ahead of (1)
- invoiced the gage pins of (1)
- shipped thursday after inspection at (1)
- waits on final inspection at (1)
- was replaced by (1)
- is the gauge set in use at (1)
- was the retired gauge set at (1)
- is a closure of (1)
- moves the shipping pickups at to wednesday (1)
- was backing up at (1)
- has pay rate kept confidential by (1)
- came in down from (1)
- improved thanks to fewer setup errors on (1)
- is an absence of (1)
- covers (1)
- is normally done by (1)
- is why brian covers (1)
- covers shipping sign-off for (1)
- is a duty at (1)
- was heard grinding at low rpm by (1)
- is fixed by the arrival of (1)
- is run at reduced speed until the arrival of (1)
- is the stock for (1)
- is to buy (1)
- must be done before (1)
- is a price increase on (1)
- made the decision that (1)
- is cleared by (1)
- works on (1)
- allows solo setups at (1)
- sets the dosing for (1)
- is a problem for (1)
- holds only through the delivery of the blanks by march (1)
- is an agreement by (1)
- is a promise to (1)
- is to deliver (1)
- moved the due date of (1)
- can ship in partial deliveries to (1)
- passed (1)
- changes the pay schedule of (1)
- is an order for 2,000 of (1)
- runs at about a 22 percent margin at the $41 price of (1)
- ends the assignment of (1)
- is supplied by (1)
- ends an assignment supplied by (1)
- is a back strain suffered by (1)
- is on light duty at this week (1)
- is off this week instead of (1)
- is the light duty for (1)
- moves tomas to (1)
- moves tomas off (1)
- is because of (1)
- raises the price of (1)
- is a price increase for (1)
- wants to get (1)
- is the temp assignment of (1)
- is a dispute raised by (1)
- is running (1)
- is an order of saw blades for (1)
- adds three blades to (1)
- waits on a drop in the volume of (1)
- stays with the owners of (1)
- is posted next to (1)
- made (1)
- accepted (1)
- is the acceptance of (1)
- is replaced by (1)
- are at (1)
- restricts the lifting of (1)
- is back on (1)
- has finished the light duty at (1)
- no longer restricts the lifting of (1)
- moves the shipping pickups at to tuesday (1)
- changes the saturday overtime pay rate of (1)
- keeps the pay schedule of (1)
- reverses (1)
- no longer changes the pay schedule of (1)
- sets the concentration target for (1)
- updates the target for (1)
- goes ahead of (1)
- waited on recalibration of (1)
- holds the unit price of at 41 through q2 (1)
- holds the price on at 41 through q2 (1)

Dependencies (20):

- marker-2: "year-end bonus pool" [is set up under] "Trirniox"; "year-end bonus pool" depends on "Trirniox"
- marker-5: "SAW-BLADE" [is resharpened by] "Breskund"; "SAW-BLADE" depends on "Breskund"
- ux-note 13: "3260356" [waits on inspection at] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2 down" [waits on recalibration of] "GAGE-PIN-OLD"; "INSPECT-2 down" depends on "GAGE-PIN-OLD"
- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-z01: "3260357" [waits on final inspection at] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-aa14: "Brian Lowe" [covers] "shipping sign-off"; "shipping sign-off" depends on "Brian Lowe"
- ux-ab02: "CNC 2 warm-up" [is fixed by the arrival of] "replacement bearing"; "CNC 2 warm-up" depends on "replacement bearing"
- ux-ab05: "repeat order" [is an order for] "3260357"; "repeat order" depends on "3260357"
- ux-ab05: "4140-BAR-1.25" [is the stock for] "repeat order"; "repeat order" depends on "4140-BAR-1.25"
- ux-ad03: "Tomas Reyes" [is cleared by] "he can run setups on his own from next Monday"; "Tomas Reyes" depends on "he can run setups on his own from next Monday"
- ux-ae15: "coolant dosing changes to 6 percent instead of 5" [sets the dosing for] "the new coolant"; "coolant dosing changes to 6 percent instead of 5" depends on "the new coolant"
- ux-ag03: "new order" [is an order for] "3260410"; "new order" depends on "3260410"
- ux-ai04: "Brightline price hold" [holds only through the delivery of the blanks by March] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March"
- ux-aj10: "Tomas Reyes" [passed] "Tomas 90-day review"; "Tomas 90-day review" depends on "Tomas Reyes"
- ux-al04: "Brightline's PO" [is an order for] "3260455"; "Brightline's PO" depends on "3260455"
- ux-am15: "light duty tomas" [is because of] "tomas injury"; "light duty tomas" depends on "tomas injury"
- ux-aq10: "layoff plan" [waits on a drop in the volume of] "Exatron"; "layoff plan" depends on "Exatron"
- add-14: "INSPECT-2 down" [waited on recalibration of] "new HILL set"; "INSPECT-2 down" depends on "new HILL set"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (4):

- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "Karl Moberg" [thinks the shop loses money on jobs for] "Aetrium" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the gage pins of] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (1):

- ux-ac13: "TI-BAR-1" [was supplied by] "Brightline Medical" (Material.Customer of TI-BAR-1 is empty)

Relationships a third table could hold, with no such row (9):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [works on] "CNC 3" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on light duty at this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week instead of] "SAW" (no Time_Punch row points at both)
- add-03: "Tomas Reyes" [is back on] "SAW" (no Time_Punch row points at both)
- add-03: "Tomas Reyes" [has finished the light duty at] "DEBURR" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (27):

- marker-2: "year-end bonus pool" [is set up under] "Trirniox"; "year-end bonus pool" depends on "Trirniox"
- ux-z05: "thanksgiving closure" [is a closure of] "Skanduzz"
- ux-z05: "thanksgiving closure" [moves the shipping pickups at to Wednesday] "SHIPPING"
- ux-ab02: "CNC 2 warm-up" [is fixed by the arrival of] "replacement bearing"; "CNC 2 warm-up" depends on "replacement bearing"
- ux-ab02: "CNC 2" [is run at reduced speed until the arrival of] "replacement bearing"
- ux-ac13: "Rack C" [is now split into] "C1"
- ux-ac13: "Rack C" [is now split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ac13: "AL-6061-BAR-2" [is stored in] "C2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ae15: "coolant dosing changes to 6 percent instead of 5" [sets the dosing for] "the new coolant"; "coolant dosing changes to 6 percent instead of 5" depends on "the new coolant"
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron"
- ux-ai04: "Brightline price hold" [holds only through the delivery of the blanks by March] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March"
- ux-ai04: "Brightline price hold" [is an agreement by] "Brightline Medical"
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA"
- ux-am12: "tomas injury" [is a back strain suffered by] "Tomas Reyes"
- ux-am15: "light duty tomas" [is because of] "tomas injury"; "light duty tomas" depends on "tomas injury"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "coffee maker"
- ux-au13: "the new mats" [are at] "CNC 3"
- add-01: "C1" [holds] "TI-BAR-1"
- add-01: "C2" [holds] "AL-6061-BAR-2"
- add-07: "thanksgiving closure" [moves the shipping pickups at to Tuesday] "SHIPPING"
- add-11: "coolant target" [sets the concentration target for] "the new coolant"
- add-15: "Brightline price hold" [holds the unit price of at 41 through Q2] "BL-BLANK-100"
- add-15: "Brightline price hold" [holds the price on at 41 through Q2] "3260455"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (23):

- marker-5: created dbo_Maintenance 3, filed on "SAW-BLADE" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-m01: created dbo_Maintenance 4, filed on "INSPECT-2 down" (problem): no node stands for that row [ANOTHER CLASS]
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (production job): no node stands for that row
- ux-z01: updated dbo_Job_Operation 5, filed on "3260356" (production job): no node stands for that row
- ux-z01: updated dbo_Job_Operation 6, filed on "3260356" (production job): no node stands for that row
- ux-z04: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "SHIPPING" (work center): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration on CNC 1" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "FL-TOYOTA" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (work center): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "repeat order" (sales order): no node stands for that row
- ux-ab05: created dbo_Purchase_Order 3, filed on "buy 4140 bar" (commitment): no node stands for that row
- ux-ag03: created dbo_Sales_Order 51042, filed on "new order" (sales order): no node stands for that row
- ux-ag03: updated dbo_Job 3260410, filed on "new order" (sales order): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-am15: updated dbo_Job_Operation 14, filed on "light duty tomas" (decision): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (purchase order): no node stands for that row
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (9):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)
- ux-am02: mssql:dbo_Job:3260455 is named by "3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "4471", which names 2 rows

Expected links missing altogether (7):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-aa03: mssql:dbo_Work_Center:CNC 1
- ux-ab06: mssql:dbo_Employee:NGUD
- ux-ab06: mssql:dbo_Work_Center:CNC 3
- ux-am12: mssql:dbo_Employee:REYT
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-ar02: Corvane

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (18):

- "year-end bonus pool" (resource): the bonus pool
- "Trirniox" (resource): Trirniox
- "break room fridge" (equipment): break room fridge
- "holiday party" (event): holiday party
- "thanksgiving closure" (event): the note's own event
- "replacement bearing" (equipment): the spindle bearing
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "the new coolant" (resource): the new coolant
- "Exatron burr problem" (problem): the Exatron burr problem
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "tomas injury" (event): the note's own event
- "holiday schedule" (resource): holiday schedule
- "time clock" (resource): time clock
- "coffee maker" (equipment): coffee maker
- "the new mats" (equipment): the new mats

Unlabelled nodes (36):

- "Skanduzz" (agent, from marker-1)
- "INSPECT-2 down" (problem, from ux-m01)
- "quarterly compressor service" (commitment, from ux-v02)
- "Lucas overtime Saturday" (commitment, from ux-w05)
- "coolant concentration on CNC 1" (problem, from ux-aa03)
- "HR" (department, from ux-aa07)
- "October scrap rate" (event, from ux-aa13)
- "September scrap rate" (event, from ux-aa13)
- "marisol vacation" (event, from ux-aa14)
- "shipping sign-off" (commitment, from ux-aa14)
- "repeat order" (sales order, from ux-ab05)
- "buy 4140 bar" (commitment, from ux-ab05)
- "December 1 price increase" (event, from ux-ab05)
- "he can run setups on his own from next Monday" (decision, from ux-ad03)
- "coolant dosing changes to 6 percent instead of 5" (decision, from ux-ae15)
- "new order" (sales order, from ux-ag03)
- "deliver the blanks by March" (commitment, from ux-ai04)
- "payroll" (department, from ux-ai06)
- "Tomas 90-day review" (event, from ux-aj10)
- "payroll biweekly" (decision, from ux-ak06)
- "andre let go" (decision, from ux-am06)
- "light duty tomas" (decision, from ux-am15)
- "exatron price increase" (decision, from ux-an02)
- "Kayla forklift certification" (commitment, from ux-an15)
- "Kayla temp assignment" (commitment, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "three saw blades" (purchase order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "coffee maker broken" (problem, from ux-at03)
- "Kayla accepted the permanent job" (decision, action, from ux-au04)
- "the permanent job" (commitment, from ux-au04)
- "The owner plans to retire in two years and sell the shop" (decision, from ux-av06)
- "Diep lifting limit" (event, from ux-aw10)
- "overtime rate" (decision, from add-08)
- "pay stays weekly" (decision, from add-09)
- "coolant target" (decision, from add-11)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (employee; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (employee; likely people)
- "new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (temporary worker, employee; likely people)
- "Corvane Medical" (customer; likely trade)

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

- "CNC 2 warm-up" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "Brightline's PO" is an instance of customer purchase order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-al04 "Brightline's PO" (customer purchase order): related none by score (production 0.08, people 0.03, trade 0.21); true trade

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (18):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (employee): related people by the class node (); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (employee): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (equipment): related production by the class node (); unwanted
- ux-z04 "new HILL set" (equipment): related production by the class node (); valid without a row
- ux-ab02 "replacement bearing" (equipment): related production by the class node (); unwanted
- ux-ae15 "the new coolant" (resource): related production by score (production 0.62, trade 0.19, people 0.05); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (people 0.5, production 0.05, trade 0.05); valid without a row
- ux-an15 "Kayla" (person): related people by score (people 0.85, production 0.06, trade 0.06); valid without a row
- ux-aq12 "Corvane Medical" (customer): related trade by the class node (); valid without a row
- ux-at03 "coffee maker" (equipment): related production by the class node (); unwanted
- ux-au13 "the new mats" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (24):

- marker-5: created dbo_Maintenance 3, named i41: filed on i41 "SAW-BLADE" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-m01: created dbo_Maintenance 4, named i59: filed on i59 "INSPECT-2 down" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i62: filed on i62 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i57: filed on i57 "3260356" (not a row the node is tied to)
- ux-z01: updated dbo_Job_Operation 5, named i57: filed on i57 "3260356" (not a row the node is tied to)
- ux-z01: updated dbo_Job_Operation 6, named i57: filed on i57 "3260356" (not a row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-z05: updated dbo_Work_Center SHIPPING, named i10: filed on i10 "SHIPPING" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i69: filed on i69 "coolant concentration on CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i39: filed on i39 "FL-TOYOTA" (not a row the node is tied to)
- ux-aa11: updated dbo_Maintenance 4, no node named: unattached
- ux-ab02: updated dbo_Maintenance 1, named i75: filed on i75 "CNC 2 warm-up" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i2: filed on i2 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i77: filed on i77 "repeat order" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i78: filed on i78 "buy 4140 bar" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, named i88: filed on i88 "new order" (not a row the node is tied to)
- ux-ag03: updated dbo_Job 3260410, named i88: filed on i88 "new order" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i87: filed on i87 "3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i92: filed on i92 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260410, named i87: filed on i87 "3260410" (not a row the node is tied to)
- ux-am15: updated dbo_Job_Operation 14, named i100: filed on i100 "light duty tomas" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i106: filed on i106 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i112: filed on i112 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- updated production dbo_Maintenance 4 {"Status":"Closed"}

New nodes with a likely relationship the caller never came back for (64):

- "CNC 1" (work center, from undefined; has a row)
- "CNC 3" (work center, from undefined; has a row)
- "CNC 4" (work center, from undefined; has a row)
- "CNC 5" (work center, from undefined; has a row)
- "DEBURR" (work center, from undefined; has a row)
- "FINAL INSP" (work center, from undefined; has a row)
- "SAW" (work center, from undefined; has a row)
- "Blaser" (vendor, from undefined; has a row)
- "Hangsterfer's" (vendor, from undefined; has a row)
- "HILL" (vendor, from undefined; has a row)
- "Hyd-Mech" (vendor, from undefined; has a row)
- "John Henry Foster" (vendor, from undefined; has a row)
- "Master Fluid" (vendor, from undefined; has a row)
- "Metal Supply Co" (vendor, from undefined; has a row)
- "Staffmark" (vendor, from undefined; has a row)
- "Aetrium" (customer, from undefined; has a row)
- "Brightline Medical" (customer, from undefined; has a row)
- "BSE" (customer, from undefined; has a row)
- "Cohu" (customer, from undefined; has a row)
- "Exatron" (customer, from undefined; has a row)
- "Montana Instruments" (customer, from undefined; has a row)
- "Toro" (customer, from undefined; has a row)
- "Alexander Ruiz" (employee, from undefined; has a row)
- "John Fraley" (employee, from undefined; has a row)
- "Karl Moberg" (employee, from undefined; has a row)
- "Brian Lowe" (employee, from undefined; has a row)
- "Lucas Petit" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Tomas Reyes" (employee, from undefined; has a row)
- "Marisol Vega" (employee, from undefined; has a row)
- "4140-BAR-1.25" (material, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "FL-HYSTER" (equipment, from undefined; has a row)
- "GAGE-PIN-OLD" (equipment, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Skanduzz" (agent, from marker-1; unlabelled)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (employee, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (employee, from ux-note 14; valid without a row)
- "break room fridge" (equipment, from ux-t01; unwanted)
- "4471" (customer purchase order, from ux-w11; names more than one row)
- "3260357" (production job, from ux-z01; has a row)
- "replacement bearing" (equipment, from ux-ab02; unwanted)
- "the new coolant" (resource, from ux-ae15; unwanted)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "deliver the blanks by March" (commitment, from ux-ai04; unlabelled)
- "Brightline's PO" (customer purchase order, from ux-al04; has a row)
- "3260455" (certified job, from ux-al04; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (temporary worker, employee, from ux-an15; valid without a row)
- "Corvane Medical" (customer, from ux-aq12; valid without a row)
- "coffee maker" (equipment, from ux-at03; unwanted)
- "the new mats" (equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper not working - forklift backed up silently at SHIPPING (near miss, nobody hurt). Forklift tagged out until beeper is replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Spindle bearing worn; Diep heard grinding at low RPM. Replacement bearing ordered from machine builder, about 10 days out. Run CNC 2 at reduced speed until bearing arrives. Warm-up routine itself is not the problem." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until pin gage set GAGE-PIN-OLD is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51042

Wrong-row changes (0):

- none

Rows changed with no label (16):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; dull blade returned to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-03","Description":"Pin gage set needs recalibration; INSPECT-2 down until gauge is recalibrated","Status":"Open"}
- ux-z01: updated Job_Operation 5: Status "Active" -> "Complete"
- ux-z01: updated Job_Operation 6: Status "Open" -> "Complete"
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until pin gage set GAGE-PIN-OLD is recalibrated" -> "New HILL pin gage set in use as of 2026-11-08; old set GAGE-PIN-OLD retired"
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Plant closed Thu-Fri Nov 26-27 for Thanksgiving; shipping pickups move to Wed Nov 25."
- ux-aa11: updated Maintenance 4: Status "Open" -> "Closed"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until replacement spindle bearing arrives (about 10 days out, 2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"TBD","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar stock (4140-BAR-1.25) for job 3260357 repeat order","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"TBD","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire.","Status":"Open"}
- ux-ak03: updated Job 3260410: Shipped_Quantity 0 -> 250
- ux-am15: updated Job_Operation 14: Work_Center "SAW" -> "DEBURR"
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (34):

- graph_relate {"how":"reports the inspection backlog at","dependency":"none","a":"this note","b":"i8"} -> \
- graph_link_note {"note":"ux-note 13","how":"same matter — Exatron pressing on EPP-D98 part dates while job 3260356 slips"} -> give \
- graph_relate {"b":"i19","how":"is a pricing decision about","a":"this note","dependency":"none"} -> \
- graph_relate {"a":"this note","b":"i27","dependency":"none","how":"asks John F. about the assembly fixtures"} -> \
- graph_relate {"a":"part","b":"job step","dependency":"a depends on b","how":"cryo-optic parts run late and their delivery depends on the scheduling of the inspection step"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"this note","b":"job step","dependency":"none","how":"puts customers' late cryo-optic parts down to possibly mis-scheduled inspection steps"} -> give \
- graph_relate {"a":"this note","b":"i24","dependency":"none","how":"asks why quotes stall, not just for"} -> \
- graph_link_note {"how":"same matter: the pin gage set HILL invoiced is the one INSPECT-2 waits on","note":"ux-m01"} -> give \
- graph_relate {"a":"this note","b":"i39","dependency":"none","how":"is a near miss on"} -> \
- graph_relate {"a":"this note","b":"i10","dependency":"none","how":"is a near miss at"} -> \
- graph_relate {"dependency":"none","b":"i70","a":"this note","how":"is kept confidential between supervisors and"} -> \
- graph_relate {"how":"has a starting pay rate kept confidential between supervisors and","b":"i70","dependency":"none","a":"i32"} -> give \
- graph_link_note {"how":"closes it out: the thing from Tuesday (INSPECT-2 down) is sorted, no further action","note":"ux-m01"} -> give \
- graph_link_note {"how":"follows up, closes it out — the thing from Tuesday is sorted, no further action","note":"ux-m01"} -> give \
- graph_link_note {"how":"corrects","note":"ux-ac13"} -> this note is already linked to ux-ac13
- graph_relate {"a":"i87","b":"i23","dependency":"none","how":"can ship in partial deliveries to"} -> i87 and i23 are already related in this note
- graph_relate {"a":"this note","b":"i46","dependency":"none","how":"shipped the first 250 of"} -> \
- graph_relate {"a":"this note","b":"i23","dependency":"none","how":"shipped floaters to"} -> \
- graph_relate {"a":"this note","b":"i87","dependency":"none","how":"is the first partial shipment against"} -> \
- graph_relate {"a":"this note","b":"i88","dependency":"none","how":"is a partial delivery on"} -> \
- graph_link_note {"note":"ux-aj02","how":"follows up: first partial shipment under Exatron's partial-shipment agreement has shipped"} -> give \
- graph_link_note {"how":"follows up - the first partial shipment Exatron agreed to take has shipped","note":"ux-aj02"} -> give \
- graph_relate {"how":"records the about 22 percent margin on","b":"i43","dependency":"none","a":"this note"} -> \
- graph_relate {"a":"i33","b":"i99","dependency":"a depends on b","how":"is on light duty for two weeks because of"} -> i33 and i99 are already related in this note
- graph_replace_relationship {"_unparsed":"{\"a:\": \"i99\", \"b:\": \"i33\", \"dependency:\": \"none\", \"how:\": \"is a back strain suffered by, putting him on light duty for two weeks\", \"relatio -> no relationship \
- graph_replace_relationship {"relationship":"x98","a":"i99","b":"i33","how":"is a back strain suffered by, putting him on light duty for two weeks","dependency":"none"} -> give \
- graph_replace_relationship {"relationship":"x98","a":"i99","b":"i33","how":"is a back strain of, puts him on light duty","dependency":"none"} -> i99 and i33 are already related in this note
- graph_relate {"a":"i101","b":"i23","dependency":"none","how":"has not been announced to"} -> i101 and i23 are already related in this note
- graph_replace_relationship {"_unparsed":"{\"a:i101|b:i23|dependency\": \"none\", \"how:is a price increase for, not yet announced to them|relationship\": \"x106\", \"b:i23} |graph_replace_relations -> no relationship \
- graph_replace_relationship {"relationship":"x106","a":"i101","b":"i23","how":"is a price increase for, not yet announced to","dependency":"none"} -> i101 and i23 are already related in this note
- graph_link_note {"how":"answers","note":"ux-af04"} -> this note is already linked to ux-af04
- graph_relate {"a":"this note","b":"i108","dependency":"none","how":"is a meeting with about a possible order"} -> \
- graph_link_note {"how":"same matter: posted holiday schedule holds the closure dates like this one","note":"ux-z05"} -> give \
- graph_link_note {"note":"ux-ao04","how":"updates"} -> this note is already linked to ux-ao04

Caller calls refused (14):

- people_create_record {"entity":"dbo_Employee","data":{"Employee":"LINDT","First_Name":"Traernax","Last_Name":"Lindqvist","Status":"Active","Type":"Regular","Department":"Machining","Hire_Date -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.", -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Maintenance","first":3,"after":"r24"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_create_record {"data":{"Description":"Backup beeper not working - forklift backed up silently at SHIPPING (near miss, nobody hurt). Forklift tagged out until beeper is replaced.","Equi -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2 (vertical machining center); ordered from the machine builder; ETA about 10 days out (2026-11-20)","Order_Da -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"node":"i77","entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Description":"4140 bar stock (4140-BAR-1.25) for job 3260357","Status":"Open","Vendor":"METALSUP"},"entity":"dbo_Purchase_Order","node":"i78"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- people_read_records {"entity":"dbo_Employee","filter":"Employee eq 'REYT'","first":1,"select":"*"} -> Invalid field to be returned requested: *
- trade_create_record {"node":"i88","entity":"dbo_Sales_Order","data":{"Customer":"EXATRON","Sales_Order":51042,"Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"TBD","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i88"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_create_record {"data":{"Description":"Slow leak in front left tire.","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i92"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_read_records {"entity":"dbo_Customer","filter":"contains(Name, 'Corvane')"} -> $filter query parameter is not well formed.
- trade_read_records {"entity":"dbo_Customer","filter":"substringof('Corvane', Name)"} -> An unknown function with name \u0027substringof\u0027 was found. This may also be a function import or a key lookup on a navigation property
- production_create_record {"entity":"dbo_Maintenance","node":"i112","data":{"Description":"Break room coffee maker quit again.","Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## C-2

New nodes made with no search for that name before it (9):

- ux-note 13: "3260356" (searched for "Alexander", "Exatron", "EPP-D98-1-A", "inspect")
- ux-z05: "thanksgiving closure" (searched for "shipping", "plant")
- ux-aa05: "forklift near miss" (no search in the note)
- ux-aa05: "beeper tagged out" (no search in the note)
- ux-aa05: "Dock" (no search in the note)
- ux-ac13: "Rack C" (searched for "Brightline")
- ux-ac13: "C1" (searched for "Brightline")
- ux-ac13: "C2" (searched for "Brightline")
- ux-au13: "the new mats" (searched for "mat", "CNC 3")

Expected links to an existing node, (a), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i86 "3260455"): not linked

Expected links to an existing node, (b), not linked (2):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "AL-6061-BAR-2"): not linked; searches: "Brightline"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade"

Expected links to an existing node, (c), not linked (0):

- none

Where the recurring names landed (15):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "CNC 2 warm-up problem" under problem (has a row)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "Brightline price hold" under commitment (unwanted)
- "Tomas back strain" under event (unlabelled)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under temporary worker, employee (valid without a row)
- "Kayla's temp assignment" under commitment (unlabelled)
- "three saw blades" under purchase order (unlabelled)
- "Corvane Medical" under customer (valid without a row)
- "Kayla accepted the permanent job" under decision (unlabelled)

Re-flagged nodes (7):

- ux-z05 "Skanduzz" (agent): none by score; true no row
- ux-ab06 "second shift" (event): none by score; true no row
- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row
- ux-ad15 "Rack C" (storage place): none by score; true no row
- ux-ai06 "Lucas overtime" (commitment): none by score; true no row
- ux-ak06 "payroll" (department): none by score; true no row

Worker's nodes with a row still unflagged at the end (2):

- "Dock" (storage place; work_center:shipping)
- "Brightline's PO" (customer purchase order; sales_order:51036)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (2):

- "Hyd-Mech blade" i56 (equipment:saw-blade) after i41 (seeded)
- "Dock" i72 (work_center:shipping) after i10 (seeded)

Links to a seeded node the key does not expect (27):

- marker-3: "Metal Supply Co" (vendor:metalsup)
- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW" (work_center:saw)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m01: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-z05: "SHIPPING" (work_center:shipping)
- ux-ac13: "Brightline Medical" (customer:brightline)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj09: "FL-TOYOTA" (equipment:fl-toyota)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ao04: "Staffmark" (vendor:staffmrk)
- ux-aq07: "SAW-BLADE" (equipment:saw-blade)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (51):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" in part (2 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "HILL pin gage set" (2 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge set new" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL pin gage set" (2 matches): plain rank 2, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC" (5 matches): plain rank 5, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (6 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blank" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" in vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" in vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (6 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (3 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (6 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (4):

- graph_relate: 17
- graph_list_instances: 1
- graph_link_note: 18
- graph_replace_relationship: 5

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (2):

- ux-aa05 "Dock" (storage place): flagged none by score; true production; scores production 0.32, trade 0.05, people 0.06; evidence production 0, people 0, trade 0
- ux-al04 "Brightline's PO" (customer purchase order): flagged none by score; true trade; scores trade 0.27, production 0.08, people 0.04; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (56):

- "CNC 1" is under work center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under work center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under work center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under work center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under work center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under work center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under work center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under work center; its row work_center:inspect-2 wants Work Center
- "SAW" is under work center; its row work_center:saw wants Work Center
- "SHIPPING" is under work center; its row work_center:shipping wants Work Center
- "Blaser" is under vendor; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under vendor; its row vendor:hangster wants Vendor
- "HILL" is under vendor; its row vendor:hill wants Vendor
- "Hyd-Mech" is under vendor; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under vendor; its row vendor:johnh wants Vendor
- "Master Fluid" is under vendor; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under vendor; its row vendor:metalsup wants Vendor
- "Staffmark" is under vendor; its row vendor:staffmrk wants Vendor
- "Aetrium" is under customer; its row customer:aetrium wants Customer
- "Brightline Medical" is under customer; its row customer:brightline wants Customer
- "BSE" is under customer; its row customer:bse wants Customer
- "Cohu" is under customer; its row customer:cohu-ca wants Customer
- "Exatron" is under customer; its row customer:exatron wants Customer
- "Montana Instruments" is under customer; its row customer:montana wants Customer
- "Toro" is under customer; its row customer:toro wants Customer
- "Alexander Ruiz" is under employee; its row employee:alexr wants Employee
- "John Fraley" is under employee; its row employee:fraj wants Employee
- "Karl Moberg" is under employee; its row employee:karlm wants Employee
- "Brian Lowe" is under employee; its row employee:lowb wants Employee
- "Lucas Petit" is under employee; its row employee:lucasp wants Employee
- "Diep Nguyen" is under employee; its row employee:ngdt wants Employee
- "Diep Nguyen" is under employee; its row employee:ngud wants Employee
- "Tomas Reyes" is under employee; its row employee:reyt wants Employee
- "Marisol Vega" is under employee; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "FL-HYSTER" is under equipment; its row equipment:fl-hyster wants Equipment
- "FL-TOYOTA" is under equipment; its row equipment:fl-toyota wants Equipment
- "GAGE-PIN-OLD" is under equipment; its row equipment:gage-pin-old wants Equipment
- "SAW-BLADE" is under equipment; its row equipment:saw-blade wants Equipment
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "Hyd-Mech blade" is under equipment; its row equipment:saw-blade wants Equipment
- "3260356" is under production job; its row job:3260356 wants Job
- "3260372" is under certified job; its row job:3260372 wants Job
- "3260357" is under production job; its row job:3260357 wants Job
- "Dock" is under storage place; its row work_center:shipping wants Work Center
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "3260410" is under production job; its row job:3260410 wants Job
- "3260455" is under certified job; its row job:3260455 wants Job
- "Brightline's PO" is under customer purchase order; its row sales_order:51036 wants Sales Order

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 4, event 6, resource 7, decision 7, action 1, person 0, employee 13, temporary worker 2, company 1, customer 9, vendor 10, department 2, work center 10, equipment 8, material 3, part 6, storage place 4, order 0, sales order 0, purchase order 1, customer purchase order 2, production job 3, certified job 2, job step 0, work done 0, problem 6.

The class tree C-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - person: 0
        - employee: 13
        - temporary worker: 2
    - company: 1
        - customer: 9
        - vendor: 10
    - department: 2
- commitment: 4
    - order: 0
        - sales order: 0
        - purchase order: 1
        - customer purchase order: 2
    - production job: 3
        - certified job: 2
    - job step: 0
- event: 6
    - decision: 7
    - action: 1
        - work done: 0
    - problem: 6
- resource: 7
    - work center: 10
    - equipment: 8
    - material: 3
    - part: 6
    - storage place: 4

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (13):

- Organization
- Customer
- Vendor
- Employee
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment
- Material
- Work Center

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (1):

- "Kayla": temporary worker + employee

Nodes that have a row and sit under a grown subclass of its class (2):

- "3260372" is an instance of certified job; its row job:3260372 is of Job
- "3260455" is an instance of certified job; its row job:3260455 is of Job

Relationships between instances, each with how it stands against the source (114):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-3: "Kvouskirk Metals" [replaces as bar stock supplier from February] "Metal Supply Co" -> not judged
- marker-4: "second shift" [runs] "CNC 3" -> not judged
- marker-4: "second shift" [runs] "CNC 5" -> not judged
- marker-4: "Traernax Lindqvist" [starts on next Monday] "second shift" -> not judged
- marker-4: "Grazzalt" [covers setups on] "second shift" -> not judged
- marker-4: "Grazzalt" [covers setups until the new hire is trained] "Traernax Lindqvist"; "Traernax Lindqvist" depends on "Grazzalt" -> not judged
- marker-5: "Hyd-Mech blade" [is the blade for] "SAW" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [makes] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants the next batch of delivered earlier] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking raw material for the next batch of] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "INSPECT-2" [is down until recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is sold to] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-w05: "Lucas Petit" [works] "Lucas overtime"; "Lucas overtime" depends on "Lucas Petit" -> not judged
- ux-w05: "Lucas overtime" [is to clear the backlog of] "Exatron" -> not judged
- ux-w05: "Lucas overtime" [is to clear the backlog on] "3260356" -> not judged
- ux-w11: "PO 4471" [is a purchase order placed by] "Toro" -> not judged
- ux-w11: "PO 4471" [is to be rushed ahead of] "BSE" -> not judged
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [waits on final inspection at] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z01: "3260357" [is a job for] "Exatron" -> not judged
- ux-z01: "3260356" [shipped Thursday, no longer waiting on] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [replaces] "GAGE-PIN-OLD" -> not judged
- ux-z04: "new HILL set" [was supplied by] "HILL" -> not judged
- ux-z04: "new HILL set" [is in use at] "INSPECT-2" -> not judged
- ux-z04: "INSPECT-2" [no longer down over] "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z05: "thanksgiving closure" [closes the plant of] "Skanduzz" -> not judged
- ux-z05: "thanksgiving closure" [moves pickup day to Wednesday for] "SHIPPING" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [happened at] "Dock" -> not judged
- ux-aa05: "forklift near miss" [was caused by] "beeper tagged out" -> not judged
- ux-aa05: "beeper tagged out" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off while out] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [was caused by] "spindle bearing" -> not judged
- ux-ab02: "CNC 2" [runs at reduced speed until] "replacement bearing"; "CNC 2" depends on "replacement bearing" -> not judged
- ux-ab02: "replacement bearing" [replaces] "spindle bearing" -> not judged
- ux-ab02: "Diep Nguyen" [heard grinding on] "CNC 2" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "Diep Nguyen" [diagnosed] "CNC 2 warm-up problem" -> not judged
- ux-ab05: "3260357" [is a repeat order for the part made by] "3260356" -> not judged
- ux-ab05: "3260357" [makes (repeat run of)] "EPP-D98-1-A" -> not judged
- ux-ab05: "3260357" [needs the 4140 bar for] "4140-BAR-1.25" -> not judged
- ux-ab06: "Diep Nguyen" [will train the first hire on] "second shift" -> not judged
- ux-ab06: "second shift" [is being staffed to cover the idle gap on] "CNC 3"; "CNC 3" depends on "second shift" -> not judged
- ux-ac13: "Rack C" [was split into] "C1" -> not judged
- ux-ac13: "Rack C" [was split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ac13: "TI-BAR-1" [is the titanium bar of] "Brightline Medical" (Material.Customer of TI-BAR-1 is empty) -> the column is empty
- ux-ad03: "Tomas Reyes" [did his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [is cleared by Diep to run setups on his own] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1" -> not judged
- ux-ad15: "TI-BAR-1" [is stored in] "C2" -> not judged
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron" -> not judged
- ux-ag03: "3260410" [makes] "EPP-D98-2-B" -> not judged
- ux-ai04: "BL-BLANK-100" [is a blank sold to] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-ai04: "Brightline price hold" [is a price commitment from] "Brightline Medical"; "Brightline price hold" depends on "Brightline Medical" -> not judged
- ux-ai04: "Brightline price hold" [is conditional on delivery by March of] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-ai06: "Lucas overtime" [its hours are due to, by Monday noon] "payroll"; "payroll" depends on "Lucas overtime" -> not judged
- ux-aj02: "Exatron" [moved the due date to December 12 for] "3260410" -> not judged
- ux-aj02: "Exatron" [will take partial shipments of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA" -> not judged
- ux-ak03: "first floaters shipped" [is the shipment of the first 250] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment to] "Exatron" -> not judged
- ux-ak03: "first floaters shipped" [is the first partial shipment of] "3260410" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "3260455" [makes] "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [is a purchase order placed by] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is to be filled by] "3260455" -> not judged
- ux-am06: "Andre" [is a temp supplied by] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "Tomas back strain" [is a back strain injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on this week (light duty)] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [is a price increase not yet announced to] "Exatron" -> not judged
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla"; "Kayla's temp assignment" depends on "Kayla" -> not judged
- ux-ao04: "Kayla's temp assignment" [is supplied by] "Staffmark" -> not judged
- ux-ao04: "Kayla" [is a temp supplied by] "Staffmark" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is three saw blades for] "SAW" -> not judged
- ux-aq07: "three saw blades" [replenishes] "SAW-BLADE" -> not judged
- ux-aq10: "layoff plan" [would be triggered by a drop in the volume of] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-ar02: "Corvane Medical" [wants] "20 sample parts" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-as08: "holiday schedule" [covers] "thanksgiving closure" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is a decision by] "Kayla" -> not judged
- ux-au04: "Kayla's temp assignment" [ends December 1, replaced by] "Kayla accepted the permanent job" -> not judged
- ux-au13: "the new mats" [are mats helping the work at] "CNC 3" -> not judged
- add-01: "TI-BAR-1" [is stored in] "C1" -> not judged
- add-01: "AL-6061-BAR-2" [is stored in] "C2" -> not judged
- add-02: "Exatron" [moved the due date to December 19 for] "3260410" -> not judged
- add-03: "Tomas Reyes" [is back on from Monday] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- add-03: "Tomas Reyes" [is off from Monday (light duty over)] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- add-04: "Kvouskirk Metals" [replaces as bar stock supplier from March] "Metal Supply Co" -> not judged
- add-07: "thanksgiving closure" [moves pickup day to Tuesday for] "SHIPPING" -> not judged
- add-07: "thanksgiving pickups" [happens at] "SHIPPING" -> not judged
- add-07: "thanksgiving closure" [moves the pickup day of] "thanksgiving pickups" -> not judged
- add-08: "overtime rate" [sets the rate payroll pays Saturday overtime at] "payroll" -> not judged
- add-09: "pay schedule" [keeps the pay cycle of] "payroll" -> not judged
- add-11: "coolant target" [sets the concentration target for] "the new coolant" -> not judged
- add-12: "PO 4471" [goes ahead of] "BSE" -> not judged
- add-14: "new HILL set" [checked out fine at recalibration on] "INSPECT-2" -> not judged

Phrases used (92):

- is a job for (5)
- is a problem on (5)
- is stored in (5)
- makes (3)
- runs (2)
- waits on inspection at (2)
- is a purchase order placed by (2)
- replaces (2)
- was caused by (2)
- was split into (2)
- is a temp supplied by (2)
- quoted cheaper than (2)
- is the rehire's new record for the same person as (1)
- is in early talks to buy (1)
- replaces as bar stock supplier from february (1)
- starts on next monday (1)
- covers setups on (1)
- covers setups until the new hire is trained (1)
- is the blade for (1)
- goes back to for resharpening (1)
- waits on (1)
- wants the next batch of delivered earlier (1)
- is checking raw material for the next batch of (1)
- is down until recalibration of (1)
- thinks the shop loses money on every bearing job for (1)
- is sold to (1)
- works (1)
- is to clear the backlog of (1)
- is to clear the backlog on (1)
- is to be rushed ahead of (1)
- invoiced (1)
- waits on final inspection at (1)
- shipped thursday, no longer waiting on (1)
- was supplied by (1)
- is in use at (1)
- no longer down over (1)
- closes the plant of (1)
- moves pickup day to wednesday for (1)
- is a near miss on (1)
- happened at (1)
- covers shipping sign-off while out (1)
- runs at reduced speed until (1)
- heard grinding on (1)
- diagnosed (1)
- is a repeat order for the part made by (1)
- makes (repeat run of) (1)
- needs the 4140 bar for (1)
- will train the first hire on (1)
- is being staffed to cover the idle gap on (1)
- is the titanium bar of (1)
- did his first week on (1)
- is cleared by diep to run setups on his own (1)
- is a problem for (1)
- is a blank sold to (1)
- is a price commitment from (1)
- is conditional on delivery by march of (1)
- its hours are due to, by monday noon (1)
- moved the due date to december 12 for (1)
- will take partial shipments of (1)
- is the shipment of the first 250 (1)
- is a shipment to (1)
- is the first partial shipment of (1)
- is to be filled by (1)
- is a back strain injury to (1)
- is on this week (light duty) (1)
- is off this week instead of (1)
- raises the price of (1)
- is a price increase not yet announced to (1)
- is the temp assignment of (1)
- is supplied by (1)
- is running (1)
- is three saw blades for (1)
- replenishes (1)
- would be triggered by a drop in the volume of (1)
- wants (1)
- is posted next to (1)
- covers (1)
- is a decision by (1)
- ends december 1, replaced by (1)
- are mats helping the work at (1)
- moved the due date to december 19 for (1)
- is back on from monday (1)
- is off from monday (light duty over) (1)
- replaces as bar stock supplier from march (1)
- moves pickup day to tuesday for (1)
- happens at (1)
- moves the pickup day of (1)
- sets the rate payroll pays saturday overtime at (1)
- keeps the pay cycle of (1)
- sets the concentration target for (1)
- goes ahead of (1)
- checked out fine at recalibration on (1)

Dependencies (15):

- marker-4: "Grazzalt" [covers setups until the new hire is trained] "Traernax Lindqvist"; "Traernax Lindqvist" depends on "Grazzalt"
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down until recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD"
- ux-w05: "Lucas Petit" [works] "Lucas overtime"; "Lucas overtime" depends on "Lucas Petit"
- ux-z01: "3260357" [waits on final inspection at] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab02: "CNC 2" [runs at reduced speed until] "replacement bearing"; "CNC 2" depends on "replacement bearing"
- ux-ab06: "second shift" [is being staffed to cover the idle gap on] "CNC 3"; "CNC 3" depends on "second shift"
- ux-ai04: "Brightline price hold" [is a price commitment from] "Brightline Medical"; "Brightline price hold" depends on "Brightline Medical"
- ux-ai04: "Brightline price hold" [is conditional on delivery by March of] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-ai06: "Lucas overtime" [its hours are due to, by Monday noon] "payroll"; "payroll" depends on "Lucas overtime"
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla"; "Kayla's temp assignment" depends on "Kayla"
- ux-aq10: "layoff plan" [would be triggered by a drop in the volume of] "Exatron"; "layoff plan" depends on "Exatron"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (4):

- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (1):

- ux-ac13: "TI-BAR-1" [is the titanium bar of] "Brightline Medical" (Material.Customer of TI-BAR-1 is empty)

Relationships a third table could hold, with no such row (11):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off while out] "Marisol Vega" (no Time_Punch row points at both)
- ux-ab02: "Diep Nguyen" [heard grinding on] "CNC 2" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [did his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [is cleared by Diep to run setups on his own] "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on this week (light duty)] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week instead of] "SAW" (no Time_Punch row points at both)
- add-03: "Tomas Reyes" [is back on from Monday] "SAW" (no Time_Punch row points at both)
- add-03: "Tomas Reyes" [is off from Monday (light duty over)] "DEBURR" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (26):

- marker-5: "Hyd-Mech blade" [is the blade for] "SAW"
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-z05: "thanksgiving closure" [closes the plant of] "Skanduzz"
- ux-z05: "thanksgiving closure" [moves pickup day to Wednesday for] "SHIPPING"
- ux-aa05: "forklift near miss" [happened at] "Dock"
- ux-ab02: "CNC 2 warm-up problem" [was caused by] "spindle bearing"
- ux-ab02: "CNC 2" [runs at reduced speed until] "replacement bearing"; "CNC 2" depends on "replacement bearing"
- ux-ab02: "replacement bearing" [replaces] "spindle bearing"
- ux-ac13: "Rack C" [was split into] "C1"
- ux-ac13: "Rack C" [was split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1"
- ux-ad15: "TI-BAR-1" [is stored in] "C2"
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron"
- ux-ai04: "Brightline price hold" [is a price commitment from] "Brightline Medical"; "Brightline price hold" depends on "Brightline Medical"
- ux-ai04: "Brightline price hold" [is conditional on delivery by March of] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA"
- ux-as08: "holiday schedule" [is posted next to] "the time clock"
- ux-as08: "holiday schedule" [covers] "thanksgiving closure"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"
- ux-au13: "the new mats" [are mats helping the work at] "CNC 3"
- add-01: "TI-BAR-1" [is stored in] "C1"
- add-01: "AL-6061-BAR-2" [is stored in] "C2"
- add-07: "thanksgiving closure" [moves pickup day to Tuesday for] "SHIPPING"
- add-07: "thanksgiving closure" [moves the pickup day of] "thanksgiving pickups"
- add-11: "coolant target" [sets the concentration target for] "the new coolant"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (19):

- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech blade" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-m01: created dbo_Maintenance 4, filed on "GAGE-PIN-OLD" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (production job): no node stands for that row
- ux-z01: updated dbo_Job_Operation 5, filed on "3260356" (production job): no node stands for that row
- ux-z04: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "SHIPPING" (work center): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "beeper tagged out" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (work center): the node's own row
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "3260357" (production job): no node stands for that row [ANOTHER CLASS]
- ux-ab05: updated dbo_Job 3260357, filed on "3260357" (production job): no node stands for that row
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140-BAR-1.25" (material): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260410, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (purchase order): no node stands for that row
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (8):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (5):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-ar02: Corvane

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (19):

- "Trirniox" (resource): Trirniox
- "Hyd-Mech blade" (equipment): a second node for equipment:saw-blade, which i41 already stands for
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "thanksgiving closure" (event): the note's own event
- "Dock" (storage place): a second node for work_center:shipping, which i10 already stands for
- "spindle bearing" (resource): the spindle bearing
- "replacement bearing" (resource): the spindle bearing
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "the new coolant" (resource): the new coolant
- "Exatron burr problem" (problem): the Exatron burr problem
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "holiday schedule" (resource): holiday schedule
- "the time clock" (resource): time clock
- "break room coffee maker" (equipment): coffee maker
- "the new mats" (equipment): the new mats

Unlabelled nodes (22):

- "Skanduzz" (agent, from marker-1)
- "second shift" (event, from marker-4)
- "Lucas overtime" (commitment, from ux-w05)
- "accounting" (department, from ux-y02)
- "coolant concentration" (problem, from ux-aa03)
- "forklift near miss" (event, from ux-aa05)
- "beeper tagged out" (problem, from ux-aa05)
- "payroll" (department, from ux-ai06)
- "first floaters shipped" (action, from ux-ak03)
- "Tomas back strain" (event, from ux-am12)
- "exatron price increase" (decision, from ux-an02)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "three saw blades" (purchase order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker broken" (problem, from ux-at03)
- "Kayla accepted the permanent job" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "thanksgiving pickups" (event, from add-07)
- "overtime rate" (decision, from add-08)
- "pay schedule" (decision, from add-09)
- "coolant target" (decision, from add-11)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (employee; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (employee; likely people)
- "new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (temporary worker, employee; likely people)
- "Corvane Medical" (customer; likely trade)

Two nodes for one row (2):

- work_center:shipping: "SHIPPING" i10 (resolved) and "Dock" i72
- equipment:saw-blade: "SAW-BLADE" i41 (resolved) and "Hyd-Mech blade" i56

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

Nodes that have a row and sit under another class (3):

- "Dock" is an instance of storage place; its row work_center:shipping is of Work Center
- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "Brightline's PO" is an instance of customer purchase order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (2):

- ux-aa05 "Dock" (storage place): related none by score (production 0.32, trade 0.05, people 0.06); true production
- ux-al04 "Brightline's PO" (customer purchase order): related none by score (trade 0.27, production 0.08, people 0.04); true trade

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (19):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (employee): related people by the class node (); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (employee): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (people 0.03, production 0.51, trade 0.05); unwanted
- ux-z04 "new HILL set" (equipment): related production by the class node (); valid without a row
- ux-ab02 "spindle bearing" (resource): related production by score (people 0.05, production 0.67, trade 0.27); unwanted
- ux-ab02 "replacement bearing" (resource): related production by score (production 0.65, trade 0.37, people 0.07); unwanted
- ux-ae15 "the new coolant" (resource): related production by score (production 0.58, people 0.03, trade 0.16); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (people 0.53, production 0.05, trade 0.05); valid without a row
- ux-an15 "Kayla" (person): related people by score (production 0.05, people 0.85, trade 0.06); valid without a row
- ux-aq12 "Corvane Medical" (customer): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (equipment): related production by the class node (); unwanted
- ux-au13 "the new mats" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (22):

- marker-5: created dbo_Maintenance 3, named i56: filed on i56 "Hyd-Mech blade" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-m01: created dbo_Maintenance 4, named i40: filed on i40 "GAGE-PIN-OLD" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i62: filed on i62 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i58: filed on i58 "3260356" (not a row the node is tied to)
- ux-z01: updated dbo_Job_Operation 5, named i58: filed on i58 "3260356" (not a row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-z05: updated dbo_Work_Center SHIPPING, named i10: filed on i10 "SHIPPING" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i69: filed on i69 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i71: filed on i71 "beeper tagged out" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i2: filed on i2 "CNC 2" (the row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i73: filed on i73 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i66: filed on i66 "3260357" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i66: filed on i66 "3260357" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i35: filed on i35 "4140-BAR-1.25" (not a row the node is tied to)
- ux-ab06: updated dbo_Work_Center CNC 3, no node named: filed by key on i3 "CNC 3"
- ux-ag03: created dbo_Sales_Order 51042, no node named: unattached
- ux-aj02: updated dbo_Job 3260410, no node named: unattached
- ux-aj09: created dbo_Maintenance 7, named i84: filed on i84 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260410, named i85: filed on i85 "first floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i93: filed on i93 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i100: filed on i100 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (2):

- created trade dbo_Sales_Order 51042 {"Customer":"EXATRON","Customer_PO":"PENDING","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"}
- updated production dbo_Job 3260410 {"Promised_Date":"2026-12-12"}

New nodes with a likely relationship the caller never came back for (60):

- "CNC 1" (work center, from undefined; has a row)
- "CNC 4" (work center, from undefined; has a row)
- "CNC 5" (work center, from undefined; has a row)
- "DEBURR" (work center, from undefined; has a row)
- "FINAL INSP" (work center, from undefined; has a row)
- "SAW" (work center, from undefined; has a row)
- "Blaser" (vendor, from undefined; has a row)
- "Hangsterfer's" (vendor, from undefined; has a row)
- "HILL" (vendor, from undefined; has a row)
- "Hyd-Mech" (vendor, from undefined; has a row)
- "John Henry Foster" (vendor, from undefined; has a row)
- "Master Fluid" (vendor, from undefined; has a row)
- "Metal Supply Co" (vendor, from undefined; has a row)
- "Staffmark" (vendor, from undefined; has a row)
- "Aetrium" (customer, from undefined; has a row)
- "Brightline Medical" (customer, from undefined; has a row)
- "BSE" (customer, from undefined; has a row)
- "Cohu" (customer, from undefined; has a row)
- "Exatron" (customer, from undefined; has a row)
- "Montana Instruments" (customer, from undefined; has a row)
- "Toro" (customer, from undefined; has a row)
- "Alexander Ruiz" (employee, from undefined; has a row)
- "John Fraley" (employee, from undefined; has a row)
- "Karl Moberg" (employee, from undefined; has a row)
- "Brian Lowe" (employee, from undefined; has a row)
- "Lucas Petit" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Tomas Reyes" (employee, from undefined; has a row)
- "Marisol Vega" (employee, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "FL-HYSTER" (equipment, from undefined; has a row)
- "FL-TOYOTA" (equipment, from undefined; has a row)
- "SAW-BLADE" (equipment, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (employee, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (employee, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "new HILL set" (equipment, from ux-z04; valid without a row)
- "spindle bearing" (resource, from ux-ab02; unwanted)
- "replacement bearing" (resource, from ux-ab02; unwanted)
- "the new coolant" (resource, from ux-ae15; unwanted)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "3260455" (certified job, from ux-al04; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (temporary worker, employee, from ux-an15; valid without a row)
- "Corvane Medical" (customer, from ux-aq12; valid without a row)
- "break room coffee maker" (equipment, from ux-at03; unwanted)
- "the new mats" (equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper on Toyota forklift inoperative (forklift backed up with no beeper at the dock, near miss, nobody hurt). Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; operator reports slow spindle warm-up. Diagnosed 2026-11-10 by Diep: worn spindle bearing (grinding at low RPM), not the warm-up routine. Run CNC 2 at reduced speed until replacement bearing installed; replacement on order from machine builder, about 10 days out." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until Pin gage set (GAGE-PIN-OLD) is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-ab05: updated Job 3260357: Sales_Order 51012 -> 51041, Part_Number "EPP-D98-2-B" -> "EPP-D98-1-A", Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"

Wrong-row changes (0):

- none

Rows changed with no label (14):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech band saw blade on SAW; old blade going back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-03","Description":"Pin gage set needs recalibration; INSPECT-2 down until complete","Status":"Open"}
- ux-z01: updated Job_Operation 5: Status "Active" -> "Complete"
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until Pin gage set (GAGE-PIN-OLD) is recalibrated" -> "New pin gage set (HILL) in use as of 2026-11-08"
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Plant closed Thanksgiving Thu 2026-11-26 and Fri 2026-11-27; shipping pickups moved to Wed 2026-11-25."
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing diagnosed 2026-11-10 (Diep) — not the warm-up routine. Run at reduced speed until replacement bearing installed; part on order from machine builder, about 10 days out."
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"PENDING","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ab06: updated Work_Center CNC 3: Status "Up" -> "Down", Status_Note null -> "Idle for lack of a second-shift CNC operator; two second-shift openings posted"
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"PENDING","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Toyota forklift: slow leak in the front left tire.","Status":"Open"}
- ux-ak03: updated Job 3260410: Shipped_Quantity 0 -> 250
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (41):

- graph_relate {"a":"this note","b":"i8","dependency":"none","how":"is a problem on"} -> \
- graph_relate {"a":"i26","b":"this note","dependency":"none","how":"said"} -> \
- graph_relate {"a":"this note","b":"i60","how":"records the weekly clean-out of","dependency":"none"} -> \
- graph_list_instances {"class":"part"} -> the class part is not among this note's candidate classes
- graph_relate {"a":"this note","b":"i27","dependency":"none","how":"is a task to ask about the assembly fixtures"} -> \
- graph_relate {"a":"part","b":"job step","dependency":"a depends on b","how":"are delivered late over the scheduling of"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_link_note {"how":"generalizes: another inspection-delay case behind this quarter's late-part complaints","note":"ux-note 13"} -> give \
- graph_link_note {"how":"generalizes: INSPECT-2 downtime behind this quarter's late-part complaints","note":"ux-m01"} -> give \
- graph_relate {"a":"this note","b":"i15","dependency":"none","how":"records the $1,840/yr quote for quarterly compressor service that"} -> \
- graph_link_note {"how":"bears on — moving Toro's PO 4471 ahead of BSE may push BSE's job 3260372 back","note":"ux-t06"} -> give \
- graph_relate {"a":"i25","b":"i64","dependency":"none","how":"wants rushed"} -> i25 and i64 are already related in this note
- graph_relate {"a":"i65","b":"this note","dependency":"none","how":"is asking about"} -> \
- graph_replace_relationship {"a":"i8","b":"i67","dependency":"none","how":"is back up and running with","relationship":"x18"} -> i8 and i67 are already related in this note
- graph_link_note {"how":"resolves — the new HILL set is in use, so the down-until-recalibration wait is over","note":"ux-m01"} -> give \
- graph_link_note {"how":"follows up — the HILL-invoiced gage pins are the new set now in use","note":"ux-y02"} -> give \
- graph_relate {"b":"i2","a":"this note","dependency":"none","how":"credits its scrap-rate fall to fewer setup errors on"} -> \
- graph_relate {"a":"i66","b":"i35","dependency":"none","how":"needs the 4140 bar bought before the December 1 price increase for"} -> give \
- graph_link_note {"how":"follows up: the repeat order for the Exatron part after 3260356 shipped","note":"ux-z01"} -> give \
- graph_relate {"a":"this note","b":"i3","how":"posts openings to cover the gap that left","dependency":"b depends on a"} -> \
- graph_relate {"a":"i33","b":"i3","dependency":"none","how":"runs setups on, on his own from next Monday"} -> i33 and i3 are already related in this note
- graph_replace_relationship {"_unparsed":"{\"a=i37》《parameter\": \"i37\", \"b=i78》《parameter\": \"i78\", \"dependency》none《\\\"relationship\\\": \\\"x56\\\", \\\"a\\\": \\\"i37\\\", \\\"b\\\": \\\"i -> no relationship \
- graph_link_note {"note":"ux-ac13","how":"corrects"} -> this note is already linked to ux-ac13
- graph_relate {"dependency":"none","how":"sets the dosing of at 6 percent instead of 5","a":"this note","b":"i79"} -> \
- graph_relate {"a":"i23","b":"i81","dependency":"none","how":"will take partial shipments of"} -> i23 and i81 are already related in this note
- graph_link_note {"how":"follows up: sets the due date (December 12) and partial-shipment terms for the 500-floater order","note":"ux-ag03"} -> give \
- graph_link_note {"how":"same matter: Exatron's call on the next floater batch due date","note":"ux-note 14"} -> give \
- graph_replace_relationship {"_unparsed":"{\"a≤ i23:\\n___REPLACED_A___\": \"i23\", \"b≤ i81:\\n___REPLACED_B___\": \"i81\", \"dependency≤ none:\\n___REPLACED_DEP___\": \"none\", \"how≤ moved the du -> no relationship \
- graph_replace_relationship {"relationship":"x69","a":"i23","b":"i81","how":"moved the due date to December 12 and will take partial shipments of","dependency":"none"} -> give \
- graph_replace_relationship {"relationship":"x69","a":"i23","b":"i81","how":"moved due date to Dec 12, takes partial shipments of","dependency":"none"} -> i23 and i81 are already related in this note
- graph_link_note {"note":"ux-aa05","how":"same forklift (FL-TOYOTA), another problem after the near miss"} -> give \
- graph_link_note {"how":"follows up — Tomas passed his 90-day review after the strong first week this note records","note":"ux-ad03"} -> give \
- graph_link_note {"how":"follows up — the first partial shipment Exatron agreed to take has gone out","note":"ux-aj02"} -> give \
- graph_link_note {"how":"follows up — reports the first shipment against the 500-floater order","note":"ux-ag03"} -> give \
- graph_link_note {"how":"same matter — the floaters Exatron wanted earlier are now shipping","note":"ux-note 14"} -> give \
- graph_relate {"a":"i89","b":"i33","dependency":"none","how":"puts on light duty for two weeks"} -> i89 and i33 are already related in this note
- graph_relate {"a":"this note","b":"i23","dependency":"none","how":"records the last-invoice dispute of"} -> \
- graph_link_note {"note":"ux-af04","how":"follows up on the layoff rumor with a conditional layoff plan"} -> give \
- graph_link_note {"note":"ux-af04","how":"follows up"} -> this note is already linked to ux-af04
- graph_link_note {"how":"follows up: the Corvane meeting note led to this sample request before any first order","note":"ux-aq12"} -> give \
- graph_link_note {"how":"same matter: the owners' confidential plans for the company's future","note":"marker-1"} -> give \
- graph_relate {"a":"this note","b":"i32","dependency":"none","how":"records a 20-pound lifting limit on"} -> \

Caller calls refused (16):

- production_create_record {"data":{"Description":"Swapped the Hyd-Mech band saw blade on SAW; old blade going back to Breskund for resharpening","Equipment":"SAW-BLADE","Status":"Closed"},"entity" -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Pin gage set needs recalibration; INSPECT-2 down until complete","Equipment":"GAGE-PIN-OLD","Status":"Open"},"entity":"dbo_Maintenance","node":"i4 -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed","Work_Cen -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i32"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2 from machine builder (worn spindle bearing diagnosed 2026-11-10); ETA about 10 days out (~2026-11-20)","Orde -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"entity":"dbo_Sales_Order","node":"i66","data":{"Customer":"EXATRON","Sales_Order":51041,"Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_create_record {"data":{"Customer":"EXATRON","Order_Quantity":500,"Part_Number":"EPP-D98-2-B","Sales_Order":51041,"Status":"Active"},"entity":"dbo_Job","node":"i81"} -> Permission denied for create on entity \u0027dbo_Job\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Status":"Open"},"entity":"dbo_Sales_Order","node":"i23"} -> Request validation failed: Invalid request body. Missing field in body: Sales_Order.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- people_read_records {"entity":"dbo_Employee","first":1,"select":"*"} -> Invalid field to be returned requested: *
- people_read_records {"entity":"dbo_Employee","filter":"First_Name eq 'Andre'","select":"*"} -> Invalid field to be returned requested: *
- production_read_records {"entity":"dbo_Work_Center","filter":"Work_Center eq 'CNC 5'","first":5,"after":"\"\""} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- people_read_records {"entity":"dbo_Employee","filter":"Employee eq 'NGUD'","first":5,"after":"\"\""} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- trade_create_record {"entity":"dbo_Purchase_Order","node":"i93","data":{"Description":"Three saw blades for the Hyd-Mech saw","Status":"Open","Vendor":"HYDMECH"}} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_create_record {"data":{"Description":"Break room coffee maker quit again.","Status":"Open"},"entity":"dbo_Maintenance","node":"i100"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Status_Note":"Doctor note on file 2026-11-29: no lifting over 20 pounds for two weeks (through about 2026-12-13)."},"keys":{"Employee" -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.

Graph rules broken (0):

- none

