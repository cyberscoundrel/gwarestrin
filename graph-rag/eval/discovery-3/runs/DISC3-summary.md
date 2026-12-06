# The seventh round: the closing ingestion run

## Round seven's measures

| | outline-2-nh | outline-3-nh | full-on-1 | full-on-2 | half-off-1 | half-off-2 | half-on-1 | half-on-2 | bare-off-1 | bare-off-2 | bare-on-1 | bare-on-2 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Arm; nodes seeded | plain; 46 | plain; 47 | plain; 46 | plain; 46 | plain; 33 | plain; 33 | plain; 33 | plain; 33 | plain; 43 | plain; 43 | plain; 43 | plain; 43 |
| **1.** Expected links made, of 82 (the five name-only ones counted) | 67 | 64 | 59 | 65 | 51 | 51 | 48 | 52 | 58 | 59 | 58 | 61 |
| Expected links made by key or by the name labels, of 82 | 76 | 72 | 68 | 74 | 71 | 73 | 67 | 71 | 68 | 72 | 71 | 74 |
| Caller's graph calls a note; its seconds a note, mean | 0; 13.4 (7.6) | 0; 20.1 (11.1) | 0; 14.5 (9.2) | 0; 19.8 (9.2) | 0; 17.6 (11) | 0; 21 (10) | 0; 16 (10.1) | 0; 14.2 (7.2) | 0; 20.7 (10.8) | 0; 24.5 (9.5) | 0; 16.8 (10.2) | 0; 22.9 (9.8) |
| Pre-built nodes (explored, or seeded) | 46 | 47 | 46 | 46 | 33 | 33 | 33 | 33 | 43 | 43 | 43 | 43 |
| Links to a wrong row (of them to a seeded node) | 2 (2) | 1 (1) | 1 (1) | 2 (2) | 1 (1) | 1 (1) | 1 (1) | 1 (1) | 2 (2) | 2 (2) | 2 (2) | 2 (2) |
| Links to a seeded node the key does not expect for the note (of them in a table the note expects) | 19 (2) | 17 (1) | 19 (1) | 23 (2) | 13 (1) | 10 (1) | 12 (1) | 14 (1) | 15 (2) | 19 (2) | 14 (2) | 21 (2) |
| Duplicates (a worker's node for a row an older node stands for; of them of a seeded node) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 1 (1) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 1 (1) | 0 (0) |
| Nodes the worker made; unwanted (by ruling); unlabelled | 61; 17; 25 | 65; 15; 32 | 62; 17; 26 | 56; 14; 24 | 61; 15; 21 | 72; 15; 28 | 64; 13; 26 | 70; 12; 32 | 57; 13; 24 | 57; 16; 21 | 62; 15; 25 | 61; 14; 26 |
| **2.** Expected links to an existing node, (a) in context (an example; for full and round four, the candidate list): links; linked / a new node instead / neither | 17; 17 / 0 / 0 | 17; 17 / 0 / 0 | 17; 12 / 0 / 5 | 16; 14 / 0 / 2 | 17; 16 / 0 / 1 | 16; 15 / 0 / 1 | 16; 14 / 0 / 2 | 15; 15 / 0 / 0 | 12; 11 / 0 / 1 | 14; 13 / 0 / 1 | 12; 11 / 0 / 1 | 13; 13 / 0 / 0 |
| **2.** Expected links to an existing node, (b) returned by a search or a list: links; linked / a new node instead / neither | 49; 47 / 0 / 2 | 46; 42 / 0 / 4 | 47; 43 / 0 / 4 | 49; 47 / 0 / 2 | 40; 37 / 0 / 3 | 42; 39 / 0 / 3 | 39; 35 / 0 / 4 | 43; 39 / 0 / 4 | 50; 44 / 0 / 6 | 48; 44 / 0 / 4 | 51; 45 / 0 / 6 | 47; 45 / 0 / 2 |
| **2.** Expected links to an existing node, (c) never shown: links; linked / a new node instead / neither | 2; 0 / 0 / 2 | 5; 2 / 0 / 3 | 4; 1 / 0 / 3 | 3; 1 / 0 / 2 | 1; 0 / 0 / 1 | 2; 1 / 0 / 1 | 3; 0 / 0 / 3 | 2; 1 / 0 / 1 | 1; 0 / 0 / 1 | 3; 1 / 0 / 2 | 1; 0 / 0 / 1 | 4; 1 / 0 / 3 |
| Searches that gathered the right node (its first 30 by code) | 57 | 59 | 61 | 58 | 48 | 50 | 45 | 51 | 52 | 57 | 59 | 53 |
| plain order: first / top 3 / top 10 / left out of the 10 | 49 / 54 / 57 / 0 | 53 / 57 / 59 / 0 | 54 / 59 / 61 / 0 | 51 / 58 / 58 / 0 | 46 / 48 / 48 / 0 | 48 / 50 / 50 / 0 | 41 / 44 / 45 / 0 | 48 / 51 / 51 / 0 | 50 / 52 / 52 / 0 | 52 / 54 / 57 / 0 | 55 / 58 / 59 / 0 | 49 / 52 / 53 / 0 |
| jev order: first / top 3 / top 10 / left out of the 10 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 |
| **3.** graph_search_instances a note: median; largest; notes with none; in all | 2; 6; 0; 184 | 3; 6; 1; 193 | 2; 7; 1; 189 | 2; 6; 2; 177 | 2; 7; 2; 180 | 2; 6; 0; 181 | 3; 6; 3; 178 | 2; 6; 2; 184 | 3; 6; 1; 191 | 2; 6; 2; 173 | 3; 6; 0; 197 | 2; 5; 1; 178 |
| **3.** graph_list_instances a note: median; largest; notes with none; in all | 0; 2; 45; 25 | 0; 3; 44; 31 | 0; 3; 42; 35 | 0; 5; 42; 42 | 0; 4; 39; 40 | 0; 2; 46; 28 | 0; 3; 38; 38 | 0; 5; 41; 43 | 0; 2; 47; 25 | 0; 2; 50; 23 | 0; 2; 43; 29 | 0; 3; 46; 27 |
| **3.** graph_get_instance a note: median; largest; notes with none; in all | 0; 4; 59; 14 | 0; 4; 52; 26 | 0; 5; 58; 18 | 0; 4; 57; 18 | 0; 7; 50; 27 | 0; 4; 50; 27 | 0; 4; 52; 27 | 0; 4; 54; 23 | 0; 4; 51; 30 | 0; 3; 54; 22 | 0; 2; 56; 14 | 0; 3; 54; 24 |
| Notes with none of the three calls | 0 | 1 | 1 | 2 | 2 | 0 | 3 | 2 | 1 | 2 | 0 | 1 |
| New nodes made with no search for that name before it | 5 of 61 | 2 of 65 | 2 of 62 | 6 of 56 | 1 of 61 | 3 of 72 | 3 of 64 | 5 of 70 | 0 of 57 | 0 of 57 | 1 of 62 | 2 of 61 |
| **4.** Pool a note: median; largest | 72; 105 | 74; 111 | 69; 105 | 65; 98 | 56; 93 | 66; 104 | 61; 96 | 66; 102 | 64; 99 | 66; 99 | 68; 104 | 69; 103 |
| Pool, median by thirds | 60 / 72 / 93 | 58 / 73 / 98 | 57 / 69 / 88 | 55 / 65 / 84 | 43 / 56 / 80 | 47 / 65 / 91 | 44 / 59 / 82 | 49 / 64 / 92 | 55 / 63 / 85 | 54 / 63 / 86 | 54 / 68 / 90 | 55 / 69 / 90 |
| Example instances shown a note: median; largest | 10; 10 | 10; 10 | 9; 10 | 10; 10 | 9; 10 | 9; 10 | 9; 10 | 9; 10 | 8; 10 | 8; 10 | 7; 10 | 8; 10 |
| Worker's first message, characters, median by thirds | 4573 / 4464 / 4363 | 5016 / 4798 / 4304 | 4912 / 5159 / 4409 | 5191 / 5148 / 4007 | 3985 / 3716 / 4114 | 3832 / 3893 / 4162 | 3961 / 4037 / 3769 | 4140 / 4022 / 4103 | 3418 / 3539 / 3603 | 3499 / 3244 / 3355 | 3381 / 3374 / 3798 | 3679 / 3346 / 3390 |
| Worker turns a note: median; largest | 4; 8 | 4; 8 | 4; 10 | 4; 9 | 4; 9 | 4; 7 | 4; 7 | 4; 8 | 4; 7 | 4; 7 | 4; 8 | 4; 8 |
| Worker turns, median by thirds | 4 / 4 / 4 | 4 / 5 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 5 | 4 / 4 / 4 | 5 / 4 / 4 | 5 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 5 / 4 / 4 | 4 / 4 / 4 |
| Worker input tokens a note, summed over its requests: median; largest | 13122; 28158 | 13494; 35871 | 14090; 33235 | 13607; 37734 | 13550; 37631 | 12293; 26777 | 13399; 25617 | 13711; 28495 | 12307; 20528 | 11860; 22623 | 12922; 24354 | 12347; 27368 |
| the same, median by thirds | 13473 / 13131 / 12807 | 13080 / 17164 / 12476 | 13282 / 14296 / 13304 | 12778 / 14477 / 13209 | 13104 / 11545 / 14883 | 12794 / 12184 / 12202 | 13333 / 13597 / 14062 | 13156 / 13711 / 14404 | 12225 / 12812 / 12307 | 11327 / 12342 / 12796 | 14216 / 12032 / 12913 | 12488 / 13110 / 11474 |
| Largest single worker request a note, input tokens: median; largest | 3428; 4522 | 3622; 5155 | 3584; 5102 | 3591; 5048 | 3278; 4855 | 3287; 4516 | 3296; 4393 | 3474; 5414 | 3175; 4746 | 3193; 4474 | 3319; 4570 | 3222; 4918 |
| the same, median by thirds | 3421 / 3534 / 3419 | 3454 / 3753 / 3496 | 3599 / 3787 / 3514 | 3579 / 3724 / 3369 | 3238 / 3210 / 3334 | 3380 / 3287 / 3254 | 3280 / 3318 / 3327 | 3482 / 3492 / 3441 | 3145 / 3168 / 3313 | 3037 / 3170 / 3370 | 3319 / 3375 / 3247 | 3371 / 3275 / 3195 |
| Seconds a note, descent: mean (median) | 0.8 (0.8) | 0.9 (0.9) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.6 (0.6) | 0.6 (0.6) | 0.6 (0.6) | 0.6 (0.6) |
| Seconds a note, worker: mean (median) | 22.5 (15.3) | 21.9 (17.4) | 29.8 (22.3) | 27.5 (19) | 25.1 (17.9) | 27 (21.2) | 28.5 (18.2) | 27.7 (25.3) | 23.3 (15.1) | 31.3 (25.5) | 23.2 (18.7) | 38.6 (25.8) |
| Seconds a note, flagging: mean (median) | 0.2 (0) | 0.2 (0.3) | 0.1 (0) | 0.1 (0) | 0.2 (0.3) | 0.2 (0.3) | 0.2 (0.3) | 0.2 (0.3) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0.2) |
| Seconds a note, caller: mean (median) | 13.4 (7.6) | 20.1 (11.1) | 14.5 (9.2) | 19.8 (9.2) | 17.6 (11) | 21 (10) | 16 (10.1) | 14.2 (7.2) | 20.7 (10.8) | 24.5 (9.5) | 16.8 (10.2) | 22.9 (9.8) |
| Seconds a note, whole note: mean (median) | 36.9 (27) | 43.1 (31.2) | 45.2 (30.7) | 48.2 (34.4) | 43.6 (33.6) | 48.9 (36.8) | 45.4 (39.5) | 42.8 (33.7) | 44.7 (31.4) | 56.5 (39.1) | 40.8 (34.3) | 62.3 (45.4) |
| Seconds a note, Jev ranking (inside the worker's): mean (median) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Seconds a note, the worker without the ranking: mean (median) | 22.5 (15.3) | 21.9 (17.4) | 29.8 (22.3) | 27.5 (19) | 25.1 (17.9) | 27 (21.2) | 28.5 (18.2) | 27.7 (25.3) | 23.3 (15.1) | 31.3 (25.5) | 23.2 (18.7) | 38.6 (25.8) |
| Jev ranking calls a note; searches whose ranking failed | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker requests that failed (for length or otherwise) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **5.** New nodes with a row: right oracle / a wrong one only / none | 8 / 0 / 0 of 8 | 7 / 0 / 0 of 7 | 8 / 0 / 0 of 8 | 8 / 0 / 0 of 8 | 12 / 0 / 2 of 14 | 15 / 0 / 2 of 17 | 13 / 0 / 1 of 14 | 11 / 0 / 2 of 13 | 3 / 5 / 0 of 8 | 4 / 4 / 1 of 9 | 5 / 6 / 0 of 11 | 5 / 5 / 0 of 10 |
| **6.** Worker calls refused by code; malformed; out of turns | 4; 0; 0 | 2; 1; 0 | 5; 0; 0 | 3; 0; 0 | 8; 0; 0 | 1; 0; 0 | 4; 0; 0 | 2; 0; 0 | 0; 0; 0 | 3; 0; 0 | 2; 0; 0 | 0; 0; 0 |
| Notes where the worker made no call | 0 | 0 | 1 | 1 | 2 | 0 | 3 | 0 | 1 | 0 | 0 | 1 |
| Spend: Jev reported (of it the ranking); GLM at list price | $0.0239 ($0); $0.1181 | $0.0262 ($0); $0.1383 | $0.0261 ($0); $0.1272 | $0.0262 ($0); $0.1329 | $0.021 ($0); $0.1261 | $0.0212 ($0); $0.127 | $0.0212 ($0); $0.1317 | $0.0216 ($0); $0.1249 | $0.0175 ($0); $0.1264 | $0.0176 ($0); $0.1225 | $0.0176 ($0); $0.1179 | $0.0178 ($0); $0.1299 |
| **B.** Re-flagged (matched, no oracle): scored; got a flag; with a row: right / wrong | 1; 0; 0 / 0 of 0 | 2; 0; 0 / 0 of 0 | 1; 0; 0 / 0 of 0 | 2; 1; 0 / 0 of 0 | 4; 1; 1 / 0 of 1 | 4; 1; 1 / 0 of 1 | 3; 1; 1 / 0 of 1 | 3; 1; 1 / 0 of 1 | 0; 0; 0 / 0 of 0 | 1; 0; 0 / 0 of 0 | 1; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 |
| Worker's nodes with a row still unflagged at the end | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 | 0 | 1 | 0 | 0 |
| **C.** Relationships listed in the reply a note: median; largest; notes with one | 2; 12; 50 | 2; 10; 49 | 2; 10; 50 | 2; 8; 46 | 2; 10; 41 | 2; 8; 49 | 2; 8; 45 | 2; 8; 43 | 2; 10; 47 | 2; 10; 46 | 2; 8; 52 | 2; 10; 48 |
| Caller: source rows changed; receipts posted; reads handed back | 18; 18; 0 | 17; 18; 0 | 19; 19; 0 | 19; 20; 0 | 16; 16; 0 | 16; 16; 0 | 19; 20; 0 | 17; 17; 0 | 17; 17; 0 | 15; 16; 0 | 15; 15; 0 | 20; 22; 0 |
| Caller calls refused: on the sources; on the graph | 14; 0 | 25; 0 | 14; 0 | 16; 0 | 10; 0 | 12; 0 | 23; 0 | 10; 0 | 10; 0 | 14; 0 | 11; 0 | 9; 0 |
| Caller tool calls; GLM calls a note for the caller | 192; 2.9 | 268; 3.4 | 212; 2.9 | 216; 3.1 | 205; 3 | 196; 2.9 | 242; 3.4 | 169; 2.8 | 224; 3.1 | 222; 3 | 186; 2.8 | 213; 3 |
| **D.** Hand-backs refused by the key check; judged right | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker's nodes tied to a key that is no row or a row of another class; wrong-row links from them | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| **E.** Same name: links marked; settled (moved); settled to the expected row; unsettled with the right link | - | - | - | - | - | - | - | - | - | - | - | - |
| Diep (NGUD) expected links: right / to the other Diep Nguyen (NGDT), of | 6 / 0 of 6 | 6 / 0 of 6 | 5 / 0 of 6 | 5 / 0 of 6 | 5 / 0 of 6 | 6 / 0 of 6 | 5 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 |

## Round four's measures, counted the same way

| | outline-2-nh | outline-3-nh | full-on-1 | full-on-2 | half-off-1 | half-off-2 | half-on-1 | half-on-2 | bare-off-1 | bare-off-2 | bare-on-1 | bare-on-2 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Tree; evidence rule applied | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one |
| Expected links made, of 82 | 67 | 64 | 59 | 65 | 51 | 51 | 48 | 52 | 58 | 59 | 58 | 61 |
| of them the name-only expectations met, of the five | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 |
| Links to a wrong row; two nodes for one row | 2; 0 | 1; 0 | 1; 0 | 2; 0 | 1; 0 | 1; 1 | 1; 0 | 1; 0 | 2; 0 | 2; 0 | 2; 1 | 2; 0 |
| Nodes made; unwanted; unlabelled | 61; 17; 25 | 65; 15; 32 | 62; 17; 26 | 56; 14; 24 | 61; 15; 21 | 72; 16; 28 | 64; 13; 26 | 70; 12; 32 | 57; 13; 24 | 57; 16; 21 | 62; 16; 25 | 61; 14; 26 |
| New nodes with a row: flagged to the right oracle / to a wrong one only / to none | 8 / 0 / 0 of 8 | 7 / 0 / 0 of 7 | 8 / 0 / 0 of 8 | 8 / 0 / 0 of 8 | 12 / 0 / 2 of 14 | 15 / 0 / 2 of 17 | 13 / 0 / 1 of 14 | 11 / 0 / 2 of 13 | 3 / 5 / 0 of 8 | 4 / 4 / 1 of 9 | 5 / 6 / 0 of 11 | 5 / 5 / 0 of 10 |
| the same, decided by class evidence | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| the same, decided by the score | 1 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 6 / 0 / 2 | 6 / 0 / 2 | 7 / 0 / 1 | 5 / 0 / 2 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| the same, decided by the class node (one oracle, by code) | 7 / 0 / 0 | 7 / 0 / 0 | 8 / 0 / 0 | 8 / 0 / 0 | 6 / 0 / 0 | 9 / 0 / 0 | 6 / 0 / 0 | 6 / 0 / 0 | 2 / 0 / 0 | 3 / 0 / 0 | 4 / 0 / 0 | 4 / 0 / 0 |
| the same, decided by the class node's oracles and the score (several oracles) | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 1 / 5 / 0 | 1 / 4 / 1 | 1 / 6 / 0 | 1 / 5 / 0 |
| Wrong-oracle relationships on those nodes; right with a wrong one too | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 5; 0 | 4; 0 | 6; 0 | 5; 0 |
| Jev scoring calls a note the applied setting needed; made in all (the rest are for the other setting) | 1.5; 1.5 | 1.6; 1.6 | 1.5; 1.5 | 1.5; 1.5 | 2.1; 2.1 | 2.2; 2.2 | 2.2; 2.2 | 2.4; 2.4 | 1.3; 1.3 | 1.4; 1.4 | 1.2; 1.2 | 1.5; 1.5 |
| Paired: new nodes; class evidence pointing to more than one oracle; where the two settings differ | 61; 0; 0 | 65; 0; 0 | 62; 0; 0 | 56; 0; 0 | 61; 0; 0 | 72; 0; 0 | 64; 0; 0 | 70; 0; 0 | 57; 0; 0 | 57; 0; 0 | 62; 0; 0 | 61; 0; 0 |
| Paired, nodes with a row: exactly right under r3 / under one | 8 / 8 of 8 | 7 / 7 of 7 | 8 / 8 of 8 | 8 / 8 of 8 | 12 / 12 of 14 | 15 / 15 of 17 | 13 / 13 of 14 | 11 / 11 of 13 | 3 / 3 of 8 | 4 / 4 of 9 | 5 / 5 of 11 | 5 / 5 of 10 |
| Paired, nodes with a row where they differ: only r3 right / only one right / neither | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 |
| Nodes with a row under an accepted class | 20 of 54 | 0 of 54 | 0 of 54 | 0 of 54 | 20 of 47 | 21 of 50 | 20 of 47 | 20 of 46 | 0 of 51 | 0 of 52 | 0 of 54 | 0 of 53 |
| Nodes sitting at a root: all nodes; nodes with a row | 9 of 107; 0 of 54 | 7 of 112; 0 of 54 | 12 of 108; 0 of 54 | 9 of 102; 0 of 54 | 31 of 94; 8 of 47 | 32 of 105; 8 of 50 | 28 of 97; 8 of 47 | 29 of 103; 7 of 46 | 9 of 100; 0 of 51 | 13 of 100; 0 of 52 | 8 of 105; 0 of 54 | 10 of 104; 0 of 53 |
| Classes a node; nodes with more than one class | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 |
| Candidate classes shown a note: median; largest | 15; 22 | 16; 24 | 14; 23 | 15; 23 | 12; 17 | 13; 17 | 13; 17 | 12; 17 | 11; 15 | 11; 15 | 11; 15 | 11; 15 |
| Candidate instances shown a note: median; largest | 72; 105 | 74; 111 | 69; 105 | 65; 98 | 56; 93 | 66; 104 | 61; 96 | 66; 102 | 64; 99 | 66; 99 | 68; 104 | 69; 103 |
| Candidate instances, median in the first / middle / last third of the notes | 60 / 72 / 93 | 58 / 73 / 98 | 57 / 69 / 88 | 55 / 65 / 84 | 43 / 56 / 80 | 47 / 65 / 91 | 44 / 59 / 82 | 49 / 64 / 92 | 55 / 63 / 85 | 54 / 63 / 86 | 54 / 68 / 90 | 55 / 69 / 90 |
| Worker input tokens a note: median; largest; mean | 13122; 28158; 13538 | 13494; 35871; 14448 | 14090; 33235; 14359 | 13607; 37734; 13848 | 13550; 37631; 13786 | 12293; 26777; 13103 | 13399; 25617; 13695 | 13711; 28495; 14280 | 12307; 20528; 12460 | 11860; 22623; 12000 | 12922; 24354; 13416 | 12347; 27368; 12973 |
| Worker input tokens, median in the first / middle / last third | 13473 / 13131 / 12807 | 13080 / 17164 / 12476 | 13282 / 14296 / 13304 | 12778 / 14477 / 13209 | 13104 / 11545 / 14883 | 12794 / 12184 / 12202 | 13333 / 13597 / 14062 | 13156 / 13711 / 14404 | 12225 / 12812 / 12307 | 11327 / 12342 / 12796 | 14216 / 12032 / 12913 | 12488 / 13110 / 11474 |
| Seconds a note, descent: mean (median) | 0.8 (0.8) | 0.9 (0.9) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.6 (0.6) | 0.6 (0.6) | 0.6 (0.6) | 0.6 (0.6) |
| Seconds a note, worker: mean (median) | 22.5 (15.3) | 21.9 (17.4) | 29.8 (22.3) | 27.5 (19) | 25.1 (17.9) | 27 (21.2) | 28.5 (18.2) | 27.7 (25.3) | 23.3 (15.1) | 31.3 (25.5) | 23.2 (18.7) | 38.6 (25.8) |
| Seconds a note, flagging: mean (median) | 0.2 (0) | 0.2 (0.3) | 0.1 (0) | 0.1 (0) | 0.2 (0.3) | 0.2 (0.3) | 0.2 (0.3) | 0.2 (0.3) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0.2) |
| Seconds a note, caller: mean (median) | 13.4 (7.6) | 20.1 (11.1) | 14.5 (9.2) | 19.8 (9.2) | 17.6 (11) | 21 (10) | 16 (10.1) | 14.2 (7.2) | 20.7 (10.8) | 24.5 (9.5) | 16.8 (10.2) | 22.9 (9.8) |
| Seconds a note, whole note: mean (median) | 36.9 (27) | 43.1 (31.2) | 45.2 (30.7) | 48.2 (34.4) | 43.6 (33.6) | 48.9 (36.8) | 45.4 (39.5) | 42.8 (33.7) | 44.7 (31.4) | 56.5 (39.1) | 40.8 (34.3) | 62.3 (45.4) |
| Worker calls the code refused; malformed; out of turns | 4; 0; 0 | 2; 1; 0 | 5; 0; 0 | 3; 0; 0 | 8; 0; 0 | 1; 0; 0 | 4; 0; 0 | 2; 0; 0 | 0; 0; 0 | 3; 0; 0 | 2; 0; 0 | 0; 0; 0 |
| Notes where the worker made no call | 0 | 0 | 1 | 1 | 2 | 0 | 3 | 0 | 1 | 0 | 0 | 1 |
| Caller calls refused: on the sources; on the graph | 14; 0 | 25; 0 | 14; 0 | 16; 0 | 10; 0 | 12; 0 | 23; 0 | 10; 0 | 10; 0 | 14; 0 | 11; 0 | 9; 0 |
| Receipts posted; keys set by a receipt; unattached at the end | 18; 0; 3 | 18; 0; 1 | 19; 0; 4 | 20; 0; 3 | 16; 0; 3 | 16; 0; 1 | 20; 0; 1 | 17; 0; 2 | 17; 0; 1 | 16; 0; 2 | 15; 0; 0 | 22; 0; 3 |
| Relationships between instances stated | 82 | 91 | 85 | 79 | 72 | 82 | 76 | 75 | 73 | 82 | 83 | 84 |

## Every measure of the earlier rounds, counted the same way

Hand rulings behind the labels and the "names the row" counts: 67 (57 from the lazy probe, 10 written for this probe before any run). A link itself is counted by resolved key alone.

| | outline-2-nh | outline-3-nh | full-on-1 | full-on-2 | half-off-1 | half-off-2 | half-on-1 | half-on-2 | bare-off-1 | bare-off-2 | bare-on-1 | bare-on-2 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Records; run finished | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes |
| Expected links made (by resolved key) | 67 of 82 | 64 of 82 | 59 of 82 | 65 of 82 | 51 of 82 | 51 of 82 | 48 of 82 | 52 of 82 | 58 of 82 | 59 of 82 | 58 of 82 | 61 of 82 |
| the first 22 notes | 21 of 31 | 20 of 31 | 20 of 31 | 19 of 31 | 16 of 31 | 15 of 31 | 16 of 31 | 16 of 31 | 17 of 31 | 18 of 31 | 15 of 31 | 17 of 31 |
| of them resting on a relationship a signal made, not the scoring (an addition) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| of them resting on a key that came from a write receipt | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Expected links with the right oracle relationship, the node naming the row, and no resolved key | 9 | 8 | 9 | 9 | 19 | 21 | 19 | 19 | 7 | 6 | 6 | 6 |
| Expected links whose node names the row but has no relationship to the right oracle | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 | 7 | 7 | 7 | 7 |
| Expected links whose node names more than one row | 0 | 0 | 0 | 0 | 2 | 1 | 2 | 2 | 0 | 0 | 0 | 0 |
| Expected links missing altogether | 6 | 10 | 14 | 8 | 9 | 8 | 13 | 8 | 10 | 10 | 11 | 8 |
| Links to a wrong row | 2 | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 2 |
| Links the key forbids | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Nodes made; merged on identity; at the end | 61; 0; 107 | 65; 0; 112 | 62; 0; 108 | 56; 0; 102 | 61; 0; 94 | 72; 0; 105 | 64; 0; 97 | 70; 0; 103 | 57; 0; 100 | 57; 0; 100 | 62; 0; 105 | 61; 0; 104 |
| At the end: with a resolved key / likely only / no relationship to an oracle | 46 / 35 / 26 | 47 / 37 / 28 | 46 / 33 / 29 | 46 / 29 / 27 | 33 / 31 / 30 | 33 / 37 / 35 | 33 / 31 / 33 | 33 / 31 / 39 | 43 / 31 / 26 | 43 / 31 / 26 | 43 / 40 / 22 | 43 / 34 / 27 |
| By label: has a row / valid without one / unwanted / names more than one row / unlabelled | 8 / 11 / 17 / 0 / 25 | 7 / 11 / 15 / 0 / 32 | 8 / 11 / 17 / 0 / 26 | 8 / 10 / 14 / 0 / 24 | 14 / 9 / 15 / 2 / 21 | 16 / 10 / 16 / 2 / 28 | 14 / 9 / 13 / 2 / 26 | 13 / 11 / 12 / 2 / 32 | 8 / 11 / 13 / 1 / 24 | 9 / 11 / 16 / 0 / 21 | 10 / 11 / 16 / 0 / 25 | 10 / 11 / 14 / 0 / 26 |
| Two nodes for one row (by key or by name) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 |
| Two nodes with one resolved key | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Resolved keys that are no row; key and name disagree; key shares no word with the name | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 |
| Deepest-class violations rejected; nodes with more than one class | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Nodes that have a row: at the class of their row (or its grown counterpart) / under a grown subclass of it / at a class above it / under another class | 53 / 0 / 0 / 1 | 49 / 0 / 0 / 5 | 48 / 0 / 0 / 6 | 48 / 0 / 0 / 6 | 38 / 0 / 8 / 1 | 40 / 0 / 8 / 2 | 38 / 0 / 8 / 1 | 38 / 0 / 7 / 1 | 26 / 0 / 15 / 10 | 27 / 0 / 15 / 10 | 28 / 0 / 15 / 11 | 28 / 0 / 15 / 10 |
| Relationships between instances stated; refused; notes that state one; distinct pairs | 82; 3; 52; 79 | 91; 1; 50; 89 | 85; 4; 50; 83 | 79; 3; 46; 76 | 72; 6; 41; 70 | 82; 0; 49; 81 | 76; 4; 45; 76 | 75; 2; 43; 74 | 73; 0; 48; 71 | 82; 2; 48; 77 | 83; 2; 53; 80 | 84; 0; 49; 82 |
| Distinct phrases; dependencies | 67; 22 | 73; 24 | 67; 17 | 62; 16 | 65; 17 | 72; 20 | 64; 18 | 59; 12 | 57; 16 | 66; 13 | 66; 18 | 65; 11 |
| Both ends have a resolved key: agrees with the source (of those, through a third table) / contradicts it / its column is empty / a third table could hold it and has no such row / the source cannot hold it | 7 (1) / 0 / 0 / 8 / 5 of 20 | 5 (1) / 0 / 0 / 5 / 3 of 13 | 6 (2) / 0 / 0 / 4 / 4 of 14 | 8 (1) / 0 / 0 / 5 / 4 of 17 | 5 (0) / 0 / 0 / 2 / 1 of 8 | 1 (0) / 0 / 0 / 3 / 1 of 5 | 2 (0) / 0 / 0 / 4 / 2 of 8 | 3 (0) / 0 / 0 / 3 / 0 of 6 | 6 (1) / 0 / 0 / 5 / 2 of 13 | 9 (1) / 0 / 1 / 6 / 1 of 17 | 5 (1) / 0 / 0 / 6 / 2 of 13 | 6 (1) / 0 / 0 / 6 / 2 of 14 |
| Relationships not judged (an end has no resolved key); with an unwanted node at an end | 62; 15 | 78; 16 | 71; 16 | 62; 13 | 64; 15 | 77; 17 | 68; 13 | 69; 11 | 60; 12 | 65; 13 | 70; 18 | 70; 14 |
| Sideways hop: instances brought in; notes with one; used by the worker; notes where one was used | 291; 22; 0; 0 | 292; 21; 0; 0 | 357; 22; 0; 0 | 302; 22; 0; 0 | 202; 22; 0; 0 | 256; 20; 0; 0 | 214; 20; 0; 0 | 204; 22; 0; 0 | 317; 29; 0; 0 | 381; 29; 0; 0 | 337; 25; 1; 1 | 385; 27; 0; 0 |
| Subclass requests; admitted / use an existing class / refused by the agent / refused by code (of those, the name was already a class) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) |
| Instances moved down on admission | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Classes at the start; at the end; deepest level | 22; 22; 3 | 24; 24; 4 | 24; 24; 3 | 24; 24; 3 | 18; 18; 3 | 18; 18; 3 | 18; 18; 3 | 18; 18; 3 | 15; 15; 2 | 15; 15; 2 | 15; 15; 2 | 15; 15; 2 |
| Grown classes with one instance or none; all classes with one instance or none | 0 of 0; 9 | 0 of 0; 6 | 0 of 0; 7 | 0 of 0; 9 | 0 of 0; 7 | 0 of 0; 4 | 0 of 0; 5 | 0 of 0; 4 | 0 of 0; 3 | 0 of 0; 4 | 0 of 0; 3 | 0 of 0; 4 |
| Hand classes with a grown counterpart; grown classes with no counterpart; hand classes with two or more | 0 of 9; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 10; 0; 0 | 0 of 10; 0; 0 | 0 of 10; 0; 0 | 0 of 10; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 |
| Descent: classes reached a note (mean) | 14.5 | 15.7 | 14 | 14.1 | 12 | 11.9 | 12.1 | 12.1 | 10.1 | 10.1 | 10.1 | 10.2 |
| Keys from a read signal; from a write receipt | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Oracle scoring: new nodes; scorings skipped (node matched an existing instance) | 61; 88 | 65; 86 | 62; 81 | 56; 92 | 61; 75 | 72; 77 | 64; 68 | 70; 77 | 57; 79 | 57; 80 | 62; 79 | 61; 85 |
| New nodes decided by class evidence (no call) / by the decision model | 0 / 32 | 0 / 34 | 0 / 33 | 0 / 32 | 0 / 44 | 0 / 46 | 0 / 46 | 0 / 51 | 0 / 32 | 0 / 32 | 0 / 29 | 0 / 35 |
| Oracle relationships by maker: class evidence / the decision model / a signal (an addition) | 0 / 6 / 0 | 0 / 6 / 0 | 0 / 4 / 0 | 0 / 5 / 0 | 0 / 14 / 0 | 0 / 11 / 0 | 0 / 13 / 0 | 0 / 12 / 0 | 0 / 0 / 0 | 0 / 1 / 0 | 0 / 0 / 0 | 0 / 2 / 0 |
| New nodes with no row that got related: valid without a row / unwanted | 11 of 11 / 11 of 17 | 10 of 11 / 10 of 15 | 10 of 11 / 11 of 17 | 9 of 10 / 8 of 14 | 9 of 9 / 6 of 15 | 10 of 10 / 5 of 15 | 9 of 9 / 3 of 13 | 11 of 11 / 4 of 12 | 11 of 11 / 6 of 13 | 11 of 11 / 10 of 16 | 11 of 11 / 10 of 15 | 11 of 11 / 8 of 14 |
| Decision-model scoring calls a note | 1.5 | 1.6 | 1.5 | 1.5 | 2.1 | 2.2 | 2.2 | 2.4 | 1.3 | 1.4 | 1.2 | 1.5 |
| New nodes that have a row: the right oracle related / not related | 8 / 0 of 8 | 7 / 0 of 7 | 8 / 0 of 8 | 8 / 0 of 8 | 12 / 2 of 14 | 15 / 2 of 17 | 13 / 1 of 14 | 11 / 2 of 13 | 3 / 5 of 8 | 4 / 5 of 9 | 5 / 6 of 11 | 5 / 5 of 10 |
| of those, tied to their row by the caller afterwards: the related / the not related | 0 of 8 / 0 of 0 | 0 of 7 / 0 of 0 | 0 of 8 / 0 of 0 | 0 of 8 / 0 of 0 | 0 of 12 / 0 of 2 | 0 of 15 / 0 of 2 | 0 of 13 / 0 of 1 | 0 of 11 / 0 of 2 | 0 of 3 / 0 of 5 | 0 of 4 / 0 of 5 | 0 of 5 / 0 of 6 | 0 of 5 / 0 of 5 |
| Wrong-oracle relationships made on those nodes | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 5 | 4 | 6 | 5 |
| New nodes with no row (valid or unwanted): none related / some related | 6 / 22 of 28 | 6 / 20 of 26 | 7 / 21 of 28 | 7 / 17 of 24 | 9 / 15 of 24 | 10 / 15 of 25 | 10 / 12 of 22 | 8 / 15 of 23 | 7 / 17 of 24 | 6 / 21 of 27 | 5 / 21 of 26 | 6 / 19 of 25 |
| New nodes whose label is unknown (unlabelled or ambiguous name) | 25 | 32 | 26 | 24 | 23 | 30 | 28 | 34 | 25 | 21 | 25 | 26 |
| Stored views; return exactly the row their key names when run again | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Stored views that do not: not a call as stored (of which the text filters on the key) / more rows, the keyed row among them / no row with the key / other | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 |
| Stored views with no filter (whole-table reads); with a filter and still not exactly their row | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Nodes that have a row; with a stored view; of those, no stored example in the reply | 54; 0; 0 | 54; 0; 0 | 54; 0; 0 | 54; 0; 0 | 47; 0; 0 | 50; 0; 0 | 47; 0; 0 | 46; 0; 0 | 51; 0; 0 | 52; 0; 0 | 54; 0; 0 | 53; 0; 0 |
| A stored view run again by a later caller; the same view handed back again | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Classes with two or more views; whose views differ only in the key | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Write receipts posted; attached at once; attached later; unattached at the end | 18; 15; 0; 3 | 18; 17; 0; 1 | 19; 15; 0; 4 | 20; 17; 0; 3 | 16; 13; 0; 3 | 16; 15; 0; 1 | 20; 19; 0; 1 | 17; 15; 0; 2 | 17; 16; 0; 1 | 16; 14; 0; 2 | 15; 15; 0; 0 | 22; 19; 0; 3 |
| Receipts filed by the node argument / by key at once / by key later / unattached at the end | 14 / 1 / 0 / 3 | 17 / 0 / 0 / 1 | 15 / 0 / 0 / 4 | 16 / 1 / 0 / 3 | 13 / 0 / 0 / 3 | 15 / 0 / 0 / 1 | 19 / 0 / 0 / 1 | 15 / 0 / 0 / 2 | 16 / 0 / 0 / 1 | 14 / 0 / 0 / 2 | 15 / 0 / 0 / 0 | 19 / 0 / 0 / 3 |
| Receipts filed on a named node: a row of the node's own class (of those, the node is tied to that row) / a row of another class | 4 (1) / 10 | 1 (1) / 16 | 3 (3) / 12 | 1 (1) / 15 | 5 (0) / 8 | 6 (0) / 9 | 6 (0) / 13 | 3 (0) / 12 | 6 (1) / 10 | 4 (2) / 10 | 4 (0) / 11 | 5 (2) / 14 |
| A row of another class: no node stands for the row / its node is related to the named node / its node is not related | 10 / 0 / 0 | 16 / 0 / 0 | 12 / 0 / 0 | 15 / 0 / 0 | 8 / 0 / 0 | 9 / 0 / 0 | 13 / 0 / 0 | 12 / 0 / 0 | 10 / 0 / 0 | 10 / 0 / 0 | 10 / 0 / 1 | 14 / 0 / 0 |
| Reads handed back and refused because the node already had another key | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Created rows: receipts; named a node; filed by key; unattached when posted | 11; 8; 0; 3 | 9; 9; 0; 0 | 10; 8; 0; 2 | 10; 8; 0; 2 | 6; 4; 0; 2 | 9; 9; 0; 0 | 10; 9; 0; 1 | 10; 10; 0; 0 | 8; 8; 0; 0 | 8; 6; 0; 2 | 7; 7; 0; 0 | 12; 11; 0; 1 |
| Updated rows: receipts; named a node; filed by key; unattached when posted | 7; 6; 1; 0 | 9; 8; 0; 1 | 9; 7; 0; 2 | 10; 8; 1; 1 | 10; 9; 0; 1 | 7; 6; 0; 1 | 10; 10; 0; 0 | 7; 5; 0; 2 | 9; 8; 0; 1 | 8; 8; 0; 0 | 8; 8; 0; 0 | 10; 8; 0; 2 |
| Write calls naming a node, refused ones included: create / update | 12 of 17 / 8 of 11 | 17 of 17 / 12 of 14 | 14 of 17 / 11 of 13 | 15 of 21 / 11 of 13 | 9 of 13 / 9 of 10 | 17 of 17 / 6 of 8 | 16 of 18 / 12 of 14 | 17 of 17 / 7 of 9 | 14 of 14 / 9 of 11 | 13 of 16 / 9 of 11 | 15 of 15 / 10 of 10 | 16 of 17 / 9 of 12 |
| Reads that worked; read signals handed back | 92; 0 | 123; 0 | 103; 0 | 101; 0 | 105; 0 | 98; 0 | 108; 0 | 78; 0 | 117; 0 | 101; 0 | 84; 0 | 101; 0 |
| Records with a working read; of them with a read signal handed back | 36; 0 | 39; 0 | 38; 0 | 33; 0 | 33; 0 | 34; 0 | 36; 0 | 34; 0 | 35; 0 | 34; 0 | 34; 0 | 32; 0 |
| Not-found notes (an addition) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Relationships made by a signal (an addition); by a score | 0; 6 | 0; 6 | 0; 4 | 0; 5 | 0; 14 | 0; 11 | 0; 13 | 0; 12 | 0; 0 | 0; 1 | 0; 0 | 0; 2 |
| New nodes the scoring related: got a read signal / a receipt only / a not-found note / nothing (the caller never came back) | 0 / 14 / 0 / 67 of 81 | 0 / 14 / 0 / 70 of 84 | 0 / 13 / 0 / 66 of 79 | 0 / 13 / 0 / 62 of 75 | 0 / 9 / 0 / 55 of 64 | 0 / 11 / 0 / 59 of 70 | 0 / 12 / 0 / 52 of 64 | 0 / 12 / 0 / 52 of 64 | 0 / 15 / 0 / 59 of 74 | 0 / 10 / 0 / 64 of 74 | 0 / 12 / 0 / 71 of 83 | 0 / 16 / 0 / 61 of 77 |
| Source rows changed | 18 | 17 | 19 | 19 | 16 | 16 | 19 | 17 | 17 | 15 | 15 | 20 |
| matching a labelled source piece (with extra columns) | 7 (1) | 7 (1) | 7 (1) | 7 (1) | 6 (1) | 7 (1) | 7 (1) | 7 (1) | 7 (1) | 6 (2) | 7 (1) | 7 (1) |
| on a row or table the key says must not change | 0 | 1 | 3 | 2 | 4 | 2 | 3 | 2 | 1 | 2 | 1 | 3 |
| the wrong row of a labelled table | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| with no label for it | 11 | 9 | 9 | 10 | 6 | 7 | 9 | 8 | 9 | 7 | 7 | 10 |
| Labelled source pieces not written | 5 | 5 | 5 | 5 | 6 | 5 | 5 | 5 | 5 | 6 | 5 | 5 |
| Descent: records with every expected class reached | 47 of 52 | 39 of 52 | 37 of 52 | 37 of 52 | 34 of 52 | 34 of 52 | 34 of 52 | 34 of 52 | 24 of 52 | 24 of 52 | 24 of 52 | 24 of 52 |
| Decision-model calls a record (descent + oracle scoring) | 20.3 (18.8 + 1.5) | 22.1 (20.5 + 1.6) | 21.1 (19.6 + 1.5) | 21.1 (19.6 + 1.5) | 17.3 (15.2 + 2.1) | 17.4 (15.3 + 2.2) | 17.5 (15.3 + 2.2) | 17.7 (15.3 + 2.4) | 14.8 (13.4 + 1.3) | 14.8 (13.5 + 1.4) | 14.8 (13.6 + 1.2) | 14.9 (13.5 + 1.5) |
| Decision-model cost; descent wall ms; oracle scoring wall ms | $0.0239; 804; 225 | $0.0262; 914; 211 | $0.0261; 719; 201 | $0.0262; 745; 213 | $0.021; 695; 230 | $0.0212; 693; 219 | $0.0212; 691; 241 | $0.0216; 679; 248 | $0.0175; 594; 190 | $0.0176; 610; 206 | $0.0176; 613; 167 | $0.0178; 596; 196 |
| GLM calls a record (worker + admitting agent + caller) | 7.2 (4.3 + 0 + 2.9) | 7.8 (4.4 + 0 + 3.4) | 7.2 (4.3 + 0 + 2.9) | 7.3 (4.2 + 0 + 3.1) | 7.4 (4.4 + 0 + 3) | 7.1 (4.2 + 0 + 2.9) | 7.7 (4.4 + 0 + 3.4) | 7.2 (4.4 + 0 + 2.8) | 7.4 (4.2 + 0 + 3.1) | 7.1 (4 + 0 + 3) | 7.2 (4.4 + 0 + 2.8) | 7.1 (4.2 + 0 + 3) |
| Admitting agent: calls; asked again; no usable answer; tokens in / out | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 |
| Worker tokens in / out; caller tokens in / out | 920551 / 301658; 1137934 / 156570 | 982453 / 336934; 1377105 / 225745 | 976384 / 366671; 1140976 / 178368 | 941650 / 340185; 1255884 / 236321 | 937416 / 319946; 1173226 / 214233 | 890971 / 330171; 1145226 / 253529 | 931241 / 371657; 1266253 / 189793 | 971042 / 387385; 1060342 / 171891 | 847309 / 306251; 1231712 / 248073 | 815999 / 303898; 1220533 / 222003 | 912266 / 297917; 1076326 / 194255 | 882168 / 374181; 1225258 / 210725 |
| Worker: tool calls; refused by the graph; malformed; out of turns | 515; 4; 0; 0 | 547; 2; 1; 0 | 525; 5; 0; 0 | 506; 3; 0; 0 | 517; 8; 0; 0 | 530; 1; 0; 0 | 506; 4; 0; 0 | 541; 2; 0; 0 | 500; 0; 0; 0 | 486; 3; 0; 0 | 515; 2; 0; 0 | 510; 0; 0; 0 |
| Caller, on the sources: calls; refused; of those another oracle's table | 192; 14 (7.3%); 2 | 268; 25 (9.3%); 0 | 212; 14 (6.6%); 0 | 216; 16 (7.4%); 0 | 205; 10 (4.9%); 0 | 196; 12 (6.1%); 2 | 242; 23 (9.5%); 1 | 169; 10 (5.9%); 0 | 224; 10 (4.5%); 0 | 222; 14 (6.3%); 0 | 186; 11 (5.9%); 0 | 213; 9 (4.2%); 0 |
| Caller, on the graph: calls; refused; malformed; out of turns | 0; 0; 0; 1 | 0; 0; 0; 4 | 0; 0; 0; 0 | 0; 0; 0; 2 | 0; 0; 0; 3 | 0; 0; 0; 0 | 0; 0; 0; 3 | 0; 0; 0; 1 | 0; 0; 0; 1 | 0; 0; 0; 1 | 0; 0; 0; 1 | 0; 0; 0; 0 |
| GLM tokens in / out; cost at list price | 2058485 / 458228; $0.1181 | 2359558 / 562679; $0.1383 | 2117360 / 545039; $0.1272 | 2197534 / 576506; $0.1329 | 2110642 / 534179; $0.1261 | 2036197 / 583700; $0.127 | 2197494 / 561450; $0.1317 | 2031384 / 559276; $0.1249 | 2079021 / 554324; $0.1264 | 2036532 / 525901; $0.1225 | 1988592 / 492172; $0.1179 | 2107426 / 584906; $0.1299 |
| Seconds a record; minutes | 36.9; 41.8 | 43.1; 48.8 | 45.2; 51.2 | 48.2; 54.6 | 43.6; 49.5 | 48.9; 55.5 | 45.4; 51.5 | 42.8; 48.5 | 44.7; 50.7 | 56.5; 64.1 | 40.8; 46.2 | 62.3; 70.6 |
| Sections related to nothing; graph rules found broken | 1; 0 | 2; 0 | 3; 0 | 2; 0 | 3; 0 | 2; 0 | 4; 0 | 0; 0 | 2; 0 | 2; 0 | 1; 0 | 1; 0 |

## outline-2-nh

New nodes made with no search for that name before it (5):

- marker-4: "Staffing for second shift" (searched for "Traernax Lindqvist", "Grazzalt", "CNC 3", "CNC 5")
- ux-m01: "INSPECT-2 down" (searched for "Lucas", "EPP-D98", "gauge", "gage")
- ux-aa03: "coolant concentration" (searched for "CNC 1", "CNC")
- ux-aa13: "October scrap rate" (searched for "CNC 2", "CNC")
- ux-ac13: "C2" (searched for "rack", "titanium", "Brightline", "C1")

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (2):

- ux-am12: mssql:dbo_Employee:REYT (existing i7 "REYT"): not linked; searches: "Tomas", "back strain injury light duty"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i19 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blades"

Expected links to an existing node, (c), not linked (2):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i40 "AL-6061-BAR-2"): not linked; searches: "rack", "titanium", "Brightline", "C1"
- ux-am02: mssql:dbo_Job:3260455 (existing i89 "3260455"): not linked; searches: "Brightline", "Titanium blank"

Where the recurring names landed (17):

- "CNC 1" under Station (has a row)
- "CNC 2" under Station (has a row)
- "CNC 2 spindle bearing" under Problem (has a row)
- "C1" under Shop equipment (unwanted)
- "C2" under Shop equipment (unwanted)
- "Rack C" under Shop equipment (unwanted)
- "Exatron burr problem" under Problem (unwanted)
- "Brightline price hold" under commitment (unwanted)
- "tomas injury" under Problem (unwanted)
- "exatron price increase" under Decisions (unlabelled)
- "Kayla" under Shop person (valid without a row)
- "Kayla's forklift certification" under commitment (unlabelled)
- "Kayla temp assignment extension" under Decisions (unlabelled)
- "three saw blades" under Purchase (unlabelled)
- "Corvane Medical" under Customer (valid without a row)
- "Kayla accepted the permanent job" under Decisions (unlabelled)
- "Diep lifting limit" under Problem (unlabelled)

Re-flagged nodes (1):

- ux-aq10 "layoff rumor" (Decisions): none by score; true no row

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

Links to a seeded node the key does not expect (19):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "Band saw blade stock" (equipment:saw-blade)
- ux-note 13: "COPPERHEAD SOCKET BASE" (material:epp-d98-1-a)
- ux-m01: "COPPERHEAD SOCKET BASE" (material:epp-d98-1-a)
- ux-m01: "COPPERHEAD SOCKET FLOATER" (material:epp-d98-2-b)
- ux-m01: "Pin gage set" (equipment:gage-pin-old)
- ux-t07: "Socket body" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "Pin gage set" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-ag03: "COPPERHEAD SOCKET FLOATER" (material:epp-d98-2-b)
- ux-ak03: "COPPERHEAD SOCKET FLOATER" (material:epp-d98-2-b)
- ux-al04: "Titanium blank" (material:bl-blank-100)
- ux-am02: "Titanium blank" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "COPPERHEAD SOCKET FLOATER" (material:epp-d98-2-b)
- ux-aq07: "Band saw blade stock" (equipment:saw-blade)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (57):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "COPPERHEAD" (2 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" in Shop person (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" in agent (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron backlog" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260356: search "3260356" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "HILL pin gauge set" in Shop equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage set" in Shop equipment (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in Station (5 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC" in Station (5 matches): plain rank 5, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (1 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Station (6 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (5 matches): plain rank 5, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (9 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" (3 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Station (5 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "second shift CNC operator openings" (7 matches): plain rank 4, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium" (2 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (2 matches): plain rank 2, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" in Material and parts (2 matches): plain rank 2, jev rank -; linked
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" in Material and parts (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in Station (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blades" (2 matches): plain rank 2, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (2):

- graph_relate: 3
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

Nodes with a row that are not under an accepted class (34):

- "Alexander Ruiz" is under Shop person; its row employee:alexr wants Employee
- "John Fraley" is under Shop person; its row employee:fraj wants Employee
- "Karl Moberg" is under Shop person; its row employee:karlm wants Employee
- "Brian Lowe" is under Shop person; its row employee:lowb wants Employee
- "Lucas Petit" is under Shop person; its row employee:lucasp wants Employee
- "Diep Nguyen" is under Shop person; its row employee:ngud wants Employee
- "Tomas Reyes" is under Shop person; its row employee:reyt wants Employee
- "Marisol Vega" is under Shop person; its row employee:vegm wants Employee
- "Hyster forklift" is under Shop equipment; its row equipment:fl-hyster wants Equipment
- "Toyota forklift" is under Shop equipment; its row equipment:fl-toyota wants Equipment
- "Pin gage set" is under Shop equipment; its row equipment:gage-pin-old wants Equipment
- "Band saw blade stock" is under Shop equipment; its row equipment:saw-blade wants Equipment
- "CNC 1" is under Station; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under Station; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under Station; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under Station; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under Station; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under Station; its row work_center:deburr wants Work Center
- "FINAL INSP" is under Station; its row work_center:final insp wants Work Center
- "INSPECT-2" is under Station; its row work_center:inspect-2 wants Work Center
- "SAW" is under Station; its row work_center:saw wants Work Center
- "SHIPPING" is under Station; its row work_center:shipping wants Work Center
- "4140 bar 1.25 in" is under Material and parts; its row material:4140-bar-1.25 wants Material
- "Bearing housing" is under Material and parts; its row material:aet-brg-hsg wants Material
- "6061 aluminum bar 2 in" is under Material and parts; its row material:al-6061-bar-2 wants Material
- "Titanium blank" is under Material and parts; its row material:bl-blank-100 wants Material
- "Socket body" is under Material and parts; its row material:coh-skt-220 wants Material
- "COPPERHEAD SOCKET BASE" is under Material and parts; its row material:epp-d98-1-a wants Material
- "COPPERHEAD SOCKET FLOATER" is under Material and parts; its row material:epp-d98-2-b wants Material
- "Titanium bar 1 in (Brightline)" is under Material and parts; its row material:ti-bar-1 wants Material
- "Drive shaft" is under Material and parts; its row material:toro-shaft-7 wants Material
- "PO 4471" is under Customer order; its row sales_order:51007 wants Sales Order
- "CNC 2 spindle bearing" is under Problem; its row maintenance:1 wants Maintenance Issue
- "Brightline's PO" is under Customer order; its row sales_order:51036 wants Sales Order

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 4, event 4, resource 0, decision 0, action 1, Shop person 13, Company 1, Customer 9, Vendor 10, Station 10, Shop equipment 13, Material and parts 9, Material 0, Part 0, Job 5, Customer order 2, Purchase 2, Maintenance work 1, Work done 1, Problem 9, Decisions 12.

The class tree outline-2-nh ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - Shop person: 13
    - Company: 1
        - Customer: 9
        - Vendor: 10
- commitment: 4
    - Job: 5
    - Customer order: 2
    - Purchase: 2
    - Maintenance work: 1
- event: 4
    - decision: 0
        - Decisions: 12
    - action: 1
        - Work done: 1
    - Problem: 9
- resource: 0
    - Station: 10
    - Shop equipment: 13
    - Material and parts: 9
        - Material: 0
        - Part: 0

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (9):

- Organization
- Employee
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment
- Work Center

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

- exploration: "Toyota forklift" [in service at the same time] "Pin gage set" (no Maintenance row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [covers setups for] "Traernax Lindqvist" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-4: "Staffing for second shift" [sets the second-shift start and rate for] "Traernax Lindqvist"; "Traernax Lindqvist" depends on "Staffing for second shift" -> not judged
- marker-5: "Band saw blade stock" [goes back to for resharpening] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a run of] "COPPERHEAD SOCKET BASE" -> not judged
- ux-note 13: "3260356" [is waiting on] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Darrin S." [is checking material for] "COPPERHEAD SOCKET FLOATER" -> not judged
- ux-note 14: "Exatron" [wants the next batch of earlier] "COPPERHEAD SOCKET FLOATER" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m01: "INSPECT-2 down" [is a problem on] "INSPECT-2" -> not judged
- ux-m01: "INSPECT-2" [is down until the recalibration of] "Pin gage set"; "INSPECT-2" depends on "Pin gage set" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "COPPERHEAD SOCKET BASE" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET BASE" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "COPPERHEAD SOCKET FLOATER" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET FLOATER" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "COPPERHEAD SOCKET BASE" [is a part for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "COPPERHEAD SOCKET FLOATER" [is a part for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "Socket body" [is a part for] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "John Henry Foster" [quoted a year of compressor service for] "compressor" -> not judged
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron"; "Exatron" depends on "Lucas Petit" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro" -> not judged
- ux-y02: "HILL" [invoiced the gage pins at the old price] "Pin gage set" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "new HILL set" [is now the pin gauge set in use on] "INSPECT-2"; "INSPECT-2" depends on "new HILL set" -> not judged
- ux-z04: "new HILL set" [is the HILL set supplied by] "HILL" -> not judged
- ux-z04: "Pin gage set" [is retired from] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z05: "Thanksgiving closure" [moves pickups of shipping ahead to Wednesday] "SHIPPING" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "Toyota forklift" -> not judged
- ux-aa05: "Beeper replacement" [is maintenance owed on] "Toyota forklift" -> not judged
- ux-aa07: "Diep pay rate" [is a pay-rate decision about] "Diep Nguyen" -> not judged
- ux-aa13: "October scrap rate" [improved mostly thanks to fewer setup errors on] "CNC 2" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for the week Marisol Vega is out] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 spindle bearing" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "Diep Nguyen" [heard the grinding of] "CNC 2 spindle bearing" -> not judged
- ux-ab02: "CNC 2" [runs at reduced speed until the delivery of] "Replacement bearing"; "CNC 2" depends on "Replacement bearing" -> not judged
- ux-ab05: "3260357" [is a job for] "Exatron" -> not judged
- ux-ab06: "second-shift CNC operator openings" [is to cover the gap that left idle] "CNC 3" -> not judged
- ux-ab06: "second-shift CNC operator openings" [is trained by] "Diep Nguyen"; "second-shift CNC operator openings" depends on "Diep Nguyen" -> not judged
- ux-ac13: "Rack C" [is split into] "C1" -> not judged
- ux-ac13: "Rack C" [is split into] "C2" -> not judged
- ux-ac13: "Titanium bar 1 in (Brightline)" [is in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [is cleared for solo setups by] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ae15: "C2" [is a decision about the concentration of] "coolant concentration"; "coolant concentration" depends on "C2" -> not judged
- ux-af04: "layoff rumor" [is a rumor circulating after] "Exatron burr problem" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron"; "Exatron" depends on "3260410" -> not judged
- ux-ag03: "3260410" [is a run of] "COPPERHEAD SOCKET FLOATER" -> not judged
- ux-ai04: "Brightline price hold" [is a price agreement with] "Brightline Medical" -> not judged
- ux-ai04: "Titanium blank" [is what is held at the current unit price by] "Brightline price hold" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "3260410" -> not judged
- ux-aj09: "forklift tire leak" [is a slow leak in the front left tire of] "Toyota forklift" -> not judged
- ux-aj10: "Tomas passed his 90-day review early" [is the early passing of the 90-day review by] "Tomas Reyes" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [is the shipping of] "COPPERHEAD SOCKET FLOATER"; "COPPERHEAD SOCKET FLOATER" depends on "first 250 Exatron floaters shipped" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [is a partial shipment of] "3260410"; "3260410" depends on "first 250 Exatron floaters shipped" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [is work done for] "Exatron" -> not judged
- ux-al04: "Brightline's PO" [is an order for] "Brightline Medical"; "Brightline's PO" depends on "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is an order for] "Titanium blank" -> not judged
- ux-al04: "3260455" [is filled by] "Brightline's PO" -> not judged
- ux-am06: "Andre" [is placed by] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is a back-strain injury to] "Tomas Reyes"; "Tomas Reyes" depends on "tomas injury" -> not judged
- ux-am15: "Tomas Reyes" [works this week on] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [moved off this week from] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price of] "COPPERHEAD SOCKET FLOATER" -> not judged
- ux-an02: "exatron price increase" [is a price change for] "Exatron" -> not judged
- ux-an15: "Kayla's forklift certification" [is a certification goal of] "Kayla"; "Kayla" depends on "Kayla's forklift certification" -> not judged
- ux-ao04: "Kayla temp assignment extension" [extends the temp assignment of] "Kayla" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is bought from] "Hyd-Mech" -> not judged
- ux-aq07: "Band saw blade stock" [is restocked by] "three saw blades"; "three saw blades" depends on "Band saw blade stock" -> not judged
- ux-aq10: "layoff rumor" [is contingent on the volume of] "Exatron"; "layoff rumor" depends on "Exatron" -> not judged
- ux-ar02: "20 sample parts" [is a sample request from] "Corvane Medical"; "20 sample parts" depends on "Corvane Medical" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a breakdown of] "break room coffee maker" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is the acceptance of the permanent job by] "Kayla" -> not judged
- ux-au13: "the new mats" [help at] "CNC 3" -> not judged
- ux-aw10: "Diep lifting limit" [is a lifting restriction on] "Diep Nguyen" -> not judged

Phrases used (67):

- is a job for (4)
- is a problem on (3)
- is a part for (3)
- is an order for (3)
- covers setups on (2)
- is a run of (2)
- is waiting on (2)
- waits on (2)
- is split into (2)
- quoted cheaper than (2)
- in service at the same time (1)
- is in early talks to buy (1)
- covers setups for (1)
- sets the second-shift start and rate for (1)
- goes back to for resharpening (1)
- is checking material for (1)
- wants the next batch of earlier (1)
- is down until the recalibration of (1)
- thinks the shop loses money on every bearing job for (1)
- quoted a year of compressor service for (1)
- is on overtime to clear the backlog of (1)
- invoiced the gage pins at the old price (1)
- is now the pin gauge set in use on (1)
- is the hill set supplied by (1)
- is retired from (1)
- moves pickups of shipping ahead to wednesday (1)
- is a near miss on (1)
- is maintenance owed on (1)
- is a pay-rate decision about (1)
- improved mostly thanks to fewer setup errors on (1)
- covers shipping sign-off for the week marisol vega is out (1)
- heard the grinding of (1)
- runs at reduced speed until the delivery of (1)
- is to cover the gap that left idle (1)
- is trained by (1)
- is in (1)
- finished his first week on (1)
- is cleared for solo setups by (1)
- is a decision about the concentration of (1)
- is a rumor circulating after (1)
- is a price agreement with (1)
- is what is held at the current unit price by (1)
- moved the due date of (1)
- is a slow leak in the front left tire of (1)
- is the early passing of the 90-day review by (1)
- is the shipping of (1)
- is a partial shipment of (1)
- is work done for (1)
- is filled by (1)
- is placed by (1)
- is a back-strain injury to (1)
- works this week on (1)
- moved off this week from (1)
- raises the price of (1)
- is a price change for (1)
- is a certification goal of (1)
- extends the temp assignment of (1)
- is running (1)
- is bought from (1)
- is restocked by (1)
- is contingent on the volume of (1)
- is a sample request from (1)
- is posted next to (1)
- is a breakdown of (1)
- is the acceptance of the permanent job by (1)
- help at (1)
- is a lifting restriction on (1)

Dependencies (22):

- marker-4: "Staffing for second shift" [sets the second-shift start and rate for] "Traernax Lindqvist"; "Traernax Lindqvist" depends on "Staffing for second shift"
- ux-note 13: "3260356" [is waiting on] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down until the recalibration of] "Pin gage set"; "INSPECT-2" depends on "Pin gage set"
- ux-m01: "COPPERHEAD SOCKET BASE" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET BASE" depends on "INSPECT-2"
- ux-m01: "COPPERHEAD SOCKET FLOATER" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET FLOATER" depends on "INSPECT-2"
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron"; "Exatron" depends on "Lucas Petit"
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-z04: "new HILL set" [is now the pin gauge set in use on] "INSPECT-2"; "INSPECT-2" depends on "new HILL set"
- ux-ab02: "CNC 2" [runs at reduced speed until the delivery of] "Replacement bearing"; "CNC 2" depends on "Replacement bearing"
- ux-ab06: "second-shift CNC operator openings" [is trained by] "Diep Nguyen"; "second-shift CNC operator openings" depends on "Diep Nguyen"
- ux-ae15: "C2" [is a decision about the concentration of] "coolant concentration"; "coolant concentration" depends on "C2"
- ux-ag03: "3260410" [is a job for] "Exatron"; "Exatron" depends on "3260410"
- ux-ak03: "first 250 Exatron floaters shipped" [is the shipping of] "COPPERHEAD SOCKET FLOATER"; "COPPERHEAD SOCKET FLOATER" depends on "first 250 Exatron floaters shipped"
- ux-ak03: "first 250 Exatron floaters shipped" [is a partial shipment of] "3260410"; "3260410" depends on "first 250 Exatron floaters shipped"
- ux-al04: "Brightline's PO" [is an order for] "Brightline Medical"; "Brightline's PO" depends on "Brightline Medical"
- ux-am06: "Andre" [is placed by] "Staffmark"; "Andre" depends on "Staffmark"
- ux-am12: "tomas injury" [is a back-strain injury to] "Tomas Reyes"; "Tomas Reyes" depends on "tomas injury"
- ux-an15: "Kayla's forklift certification" [is a certification goal of] "Kayla"; "Kayla" depends on "Kayla's forklift certification"
- ux-aq07: "Band saw blade stock" [is restocked by] "three saw blades"; "three saw blades" depends on "Band saw blade stock"
- ux-aq10: "layoff rumor" [is contingent on the volume of] "Exatron"; "layoff rumor" depends on "Exatron"
- ux-ar02: "20 sample parts" [is a sample request from] "Corvane Medical"; "20 sample parts" depends on "Corvane Medical"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (5):

- ux-m01: "COPPERHEAD SOCKET BASE" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET BASE" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "COPPERHEAD SOCKET FLOATER" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET FLOATER" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron"; "Exatron" depends on "Lucas Petit" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the gage pins at the old price] "Pin gage set" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (8):

- exploration: "Toyota forklift" [in service at the same time] "Pin gage set" (no Maintenance row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for the week Marisol Vega is out] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [is cleared for solo setups by] "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [works this week on] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [moved off this week from] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (15):

- ux-v02: "John Henry Foster" [quoted a year of compressor service for] "compressor"
- ux-z05: "Thanksgiving closure" [moves pickups of shipping ahead to Wednesday] "SHIPPING"
- ux-ab02: "CNC 2" [runs at reduced speed until the delivery of] "Replacement bearing"; "CNC 2" depends on "Replacement bearing"
- ux-ac13: "Rack C" [is split into] "C1"
- ux-ac13: "Rack C" [is split into] "C2"
- ux-ac13: "Titanium bar 1 in (Brightline)" [is in] "C1"
- ux-ae15: "C2" [is a decision about the concentration of] "coolant concentration"; "coolant concentration" depends on "C2"
- ux-af04: "layoff rumor" [is a rumor circulating after] "Exatron burr problem"
- ux-ai04: "Brightline price hold" [is a price agreement with] "Brightline Medical"
- ux-ai04: "Titanium blank" [is what is held at the current unit price by] "Brightline price hold"
- ux-aj09: "forklift tire leak" [is a slow leak in the front left tire of] "Toyota forklift"
- ux-am12: "tomas injury" [is a back-strain injury to] "Tomas Reyes"; "Tomas Reyes" depends on "tomas injury"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a breakdown of] "break room coffee maker"
- ux-au13: "the new mats" [help at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (14):

- marker-5: created dbo_Maintenance 3, filed on "Band saw blade stock" (Shop equipment): no node stands for that row [ANOTHER CLASS]
- marker-5: created dbo_Purchase_Order 3, filed on "Band saw blade stock" (Shop equipment): no node stands for that row [ANOTHER CLASS]
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): no node stands for that row
- ux-z04: created dbo_Maintenance 4, filed on "Pin gage set" (Shop equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "Beeper replacement" (Maintenance work): no node stands for that row [ANOTHER CLASS]
- ux-ab02: created dbo_Purchase_Order 4, filed on "Replacement bearing" (Purchase): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 spindle bearing" (Problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Station): the node's own row
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (Job): no node stands for that row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260410, filed on "first 250 Exatron floaters shipped" (Work done): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 6, filed on "three saw blades" (Purchase): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (Problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (9):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-w11: mssql:dbo_Sales_Order:51007 is named by "PO 4471" (likely trade)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 spindle bearing" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (6):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-am12: mssql:dbo_Employee:REYT
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (17):

- "Trirniox" (Decisions): Trirniox
- "break room fridge" (Shop equipment): break room fridge
- "holiday party" (event): holiday party
- "compressor" (Shop equipment): compressor
- "Thanksgiving closure" (event): the note's own event
- "Replacement bearing" (Purchase): the spindle bearing
- "C1" (Shop equipment): rack C1
- "C2" (Shop equipment): rack C2
- "Rack C" (Shop equipment): rack C
- "Exatron burr problem" (Problem): the Exatron burr problem
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Problem): the note's own event
- "tomas injury" (Problem): the note's own event
- "holiday schedule" (Decisions): holiday schedule
- "time clock" (Shop equipment): time clock
- "break room coffee maker" (Shop equipment): coffee maker
- "the new mats" (Shop equipment): the new mats

Unlabelled nodes (25):

- "Skanduzz" (agent, from marker-1)
- "Staffing for second shift" (Decisions, from marker-4)
- "INSPECT-2 down" (Problem, from ux-m01)
- "Stop quoting Aetrium below cost" (Decisions, from ux-m03)
- "coolant concentration" (Problem, from ux-aa03)
- "forklift near miss" (Problem, from ux-aa05)
- "Beeper replacement" (Maintenance work, from ux-aa05)
- "Diep pay rate" (Decisions, from ux-aa07)
- "the thing from Tuesday" (event, from ux-aa11)
- "October scrap rate" (event, from ux-aa13)
- "second-shift CNC operator openings" (commitment, from ux-ab06)
- "layoff rumor" (Decisions, from ux-af04)
- "overtime pay rate" (Decisions, from ux-ai06)
- "Tomas passed his 90-day review early" (action, from ux-aj10)
- "first 250 Exatron floaters shipped" (Work done, from ux-ak03)
- "payroll biweekly" (Decisions, from ux-ak06)
- "exatron price increase" (Decisions, from ux-an02)
- "Kayla's forklift certification" (commitment, from ux-an15)
- "Kayla temp assignment extension" (Decisions, from ux-ao04)
- "three saw blades" (Purchase, from ux-aq07)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker broken" (Problem, from ux-at03)
- "Kayla accepted the permanent job" (Decisions, from ux-au04)
- "owner retiring" (Decisions, from ux-av06)
- "Diep lifting limit" (Problem, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Company; likely trade)
- "Kvouskirk Metals" (Vendor; likely trade)
- "Traernax Lindqvist" (Shop person; likely people)
- "Grazzalt" (Shop person; likely people)
- "Breskund" (Vendor; likely trade)
- "Glioxiomb Instruments" (Customer; likely trade)
- "Darrin S." (Shop person; likely people)
- "new HILL set" (Shop equipment; likely production)
- "Andre" (Shop person; likely people)
- "Kayla" (Shop person; likely people)
- "Corvane Medical" (Customer; likely trade)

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

Nodes that have a row and sit under another class (1):

- "CNC 2 spindle bearing" is an instance of Problem; its row maintenance:1 is of Maintenance Issue

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (22):

- marker-1 "Vrothaerk Machining" (Company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (Vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (Shop person): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (Shop person): related people by the class node (); valid without a row
- marker-5 "Breskund" (Vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (Shop person): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (Shop equipment): related production by the class node (); unwanted
- ux-v02 "compressor" (Shop equipment): related production by the class node (); unwanted
- ux-z04 "new HILL set" (Shop equipment): related production by the class node (); valid without a row
- ux-ab02 "Replacement bearing" (Purchase): related trade by the class node (); unwanted
- ux-ac13 "C1" (Shop equipment): related production by the class node (); unwanted
- ux-ac13 "C2" (Shop equipment): related production by the class node (); unwanted
- ux-ac13 "Rack C" (Shop equipment): related production by the class node (); unwanted
- ux-af04 "Exatron burr problem" (Problem): related production by score (people 0.05, production 0.64, trade 0.04); unwanted
- ux-aj09 "forklift tire leak" (Problem): related production by score (people 0.05, production 0.92, trade 0.04); unwanted
- ux-am06 "Andre" (Shop person): related people by the class node (); valid without a row
- ux-an15 "Kayla" (Shop person): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by the class node (); valid without a row
- ux-as08 "time clock" (Shop equipment): related production by the class node (); unwanted
- ux-at03 "break room coffee maker" (Shop equipment): related production by the class node (); unwanted
- ux-au13 "the new mats" (Shop equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i27: filed on i27 "Band saw blade stock" (not a row the node is tied to)
- marker-5: created dbo_Purchase_Order 3, named i27: filed on i27 "Band saw blade stock" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, no node named: filed by key on i35 "INSPECT-2"
- ux-t06: updated dbo_Job 3260372, named i62: filed on i62 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i26: filed on i26 "Pin gage set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, no node named: unattached
- ux-aa05: created dbo_Maintenance 6, named i70: filed on i70 "Beeper replacement" (not a row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 4, named i75: filed on i75 "Replacement bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i74: filed on i74 "CNC 2 spindle bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i29: filed on i29 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, no node named: unattached
- ux-ab05: created dbo_Purchase_Order 5, no node named: unattached
- ux-aj02: updated dbo_Job 3260410, named i82: filed on i82 "3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i85: filed on i85 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260410, named i87: filed on i87 "first 250 Exatron floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 6, named i97: filed on i97 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i103: filed on i103 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (3):

- created production dbo_Maintenance 5 {"Description":"Coolant concentration read 4 percent, below the 6-8 percent target. Topped up and rechecked at 7 percent
- created trade dbo_Sales_Order 51041 {"Customer":"EXATRON","Order_Date":"2026-11-10","Customer_PO":"","Status":"Open","Sales_Order":51041}
- created trade dbo_Purchase_Order 5 {"Description":"4140 bar stock 1.25 in for Exatron job 3260357 repeat (1200 pieces), buy before December 1 price increas

New nodes with a likely relationship the caller never came back for (67):

- "Alexander Ruiz" (Shop person, from undefined; has a row)
- "John Fraley" (Shop person, from undefined; has a row)
- "Karl Moberg" (Shop person, from undefined; has a row)
- "Brian Lowe" (Shop person, from undefined; has a row)
- "Lucas Petit" (Shop person, from undefined; has a row)
- "Diep Nguyen" (Shop person, from undefined; has a row)
- "Tomas Reyes" (Shop person, from undefined; has a row)
- "Marisol Vega" (Shop person, from undefined; has a row)
- "Aetrium" (Customer, from undefined; has a row)
- "Brightline Medical" (Customer, from undefined; has a row)
- "BSE" (Customer, from undefined; has a row)
- "Cohu" (Customer, from undefined; has a row)
- "Exatron" (Customer, from undefined; has a row)
- "Montana Instruments" (Customer, from undefined; has a row)
- "Toro" (Customer, from undefined; has a row)
- "Blaser" (Vendor, from undefined; has a row)
- "Hangsterfer's" (Vendor, from undefined; has a row)
- "HILL" (Vendor, from undefined; has a row)
- "Hyd-Mech" (Vendor, from undefined; has a row)
- "John Henry Foster" (Vendor, from undefined; has a row)
- "Master Fluid" (Vendor, from undefined; has a row)
- "Metal Supply Co" (Vendor, from undefined; has a row)
- "Staffmark" (Vendor, from undefined; has a row)
- "Hyster forklift" (Shop equipment, from undefined; has a row)
- "Toyota forklift" (Shop equipment, from undefined; has a row)
- "CNC 1" (Station, from undefined; has a row)
- "CNC 3" (Station, from undefined; has a row)
- "CNC 4" (Station, from undefined; has a row)
- "CNC 5" (Station, from undefined; has a row)
- "DEBURR" (Station, from undefined; has a row)
- "FINAL INSP" (Station, from undefined; has a row)
- "SAW" (Station, from undefined; has a row)
- "SHIPPING" (Station, from undefined; has a row)
- "4140 bar 1.25 in" (Material and parts, from undefined; has a row)
- "Bearing housing" (Material and parts, from undefined; has a row)
- "6061 aluminum bar 2 in" (Material and parts, from undefined; has a row)
- "Titanium blank" (Material and parts, from undefined; has a row)
- "Socket body" (Material and parts, from undefined; has a row)
- "COPPERHEAD SOCKET BASE" (Material and parts, from undefined; has a row)
- "COPPERHEAD SOCKET FLOATER" (Material and parts, from undefined; has a row)
- "Titanium bar 1 in (Brightline)" (Material and parts, from undefined; has a row)
- "Drive shaft" (Material and parts, from undefined; has a row)
- "Vrothaerk Machining" (Company, from marker-1; valid without a row)
- "Kvouskirk Metals" (Vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (Shop person, from marker-4; valid without a row)
- "Grazzalt" (Shop person, from marker-4; valid without a row)
- "Breskund" (Vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (Customer, from marker-6; valid without a row)
- "Darrin S." (Shop person, from ux-note 14; valid without a row)
- "break room fridge" (Shop equipment, from ux-t01; unwanted)
- "compressor" (Shop equipment, from ux-v02; unwanted)
- "PO 4471" (Customer order, from ux-w11; has a row)
- "3260357" (Job, from ux-z01; has a row)
- "new HILL set" (Shop equipment, from ux-z04; valid without a row)
- "forklift near miss" (Problem, from ux-aa05; unlabelled)
- "C1" (Shop equipment, from ux-ac13; unwanted)
- "C2" (Shop equipment, from ux-ac13; unwanted)
- "Rack C" (Shop equipment, from ux-ac13; unwanted)
- "Exatron burr problem" (Problem, from ux-af04; unwanted)
- "3260455" (Job, from ux-al04; has a row)
- "Brightline's PO" (Customer order, from ux-al04; has a row)
- "Andre" (Shop person, from ux-am06; valid without a row)
- "Kayla" (Shop person, from ux-an15; valid without a row)
- "Corvane Medical" (Customer, from ux-aq12; valid without a row)
- "time clock" (Shop equipment, from ux-as08; unwanted)
- "break room coffee maker" (Shop equipment, from ux-at03; unwanted)
- "the new mats" (Shop equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6-8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Back-up beeper not working - forklift backed up at dock without beeper (near miss, no injuries). Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing - grinding at low RPM (heard by NGUD), not the warm-up routine; replacement bearing on order from machine builder, ETA ~2026-11-20" [the label: filed, change]
- ux-aq07: created Purchase_Order 6: {"Purchase_Order":6,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until pin gage set (GAGE-PIN-OLD) is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (0):

- none

Wrong-row changes (0):

- none

Rows changed with no label (11):

- marker-5: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"BRESKUND","Description":"Resharpening of saw blade (SAW-BLADE) sent back to Breskund","Order_Date":"2026-11-01","Status":"Open","Amount":null} [a marker record: no label]
- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Blade swapped on Hyd-Mech saw; old blade sent back to Breskund for resharpening","Status":"Open"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gauge set retired from INSPECT-2; replaced by new HILL pin gage set, in use from 2026-11-08","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until spindle bearing replacement arrives (ETA ~2026-11-20)"
- ux-ab02: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"BRESKUND","Description":"Spindle bearing for CNC 2, ordered from machine builder (Breskund), about 10 days out","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 5: {"Purchase_Order":5,"Vendor":"METALSUP","Description":"4140 bar stock 1.25 in for Exatron job 3260357 repeat (1200 pieces), buy before December 1 price increase","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-ak03: updated Job 3260410: Shipped_Quantity 0 -> 250
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (4):

- graph_relate {"dependency":"i76 depends on i6","b":"i6","a":"i76","how":"is trained by"} -> \
- graph_relate {"a":"i83","b":"i41","dependency":"a depends on b","how":"holds the unit price on, if the blanks are delivered by March"} -> give \
- graph_relate {"a":"i13","b":"i82","dependency":"none","how":"will take partial shipments of"} -> i13 and i82 are already related in this note
- graph_update_instance {"description":"Diep's doctor note: no lifting over 20 pounds for two weeks."} -> no instance undefined

Caller calls refused (14):

- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Coolant concentration read 4 percent, below the 6-8 percent target. Topped up and rechecked at 7 percent.","Status":"Cl -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Back-up beeper not working - forklift backed up at dock without beeper (near miss, no injuries). Beeper tagged out until maintenance replaces it." -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"fields":{"Description":"Worn spindle bearing - grinding at low RPM (heard by NGUD), not the warm-up routine; replacement bearing on order from machine builder, ETA ~202 -> Entity '' is not defined in the data source production.
- production_update_record {"fields":{"Status_Note":"Run at reduced speed until spindle bearing replacement arrives (ETA ~2026-11-20)"},"keys":{"Work_Center":"CNC 2"},"node":"i29"} -> Entity '' is not defined in the data source production.
- trade_create_record {"data":{"Description":"4140 bar stock 1.25 in for Exatron job 3260357 repeat (1200 pieces), buy before December 1 price increase","Status":"Open","Vendor":"METALSUP"},"e -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"C1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"data":{"Description":"Slow leak in front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i85"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"data":{"Description":"Three saw blades for the Hyd-Mech","Status":"Open","Vendor":"HYDMECH"},"entity":"dbo_Purchase_Order","node":"i97"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Break room coffee maker quit again","Status":"Open"},"node":"i103"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Maintenance","filter":"Maintenance eq 1","select":"Maintenance,Equipment,Work_Center,Description,Status,Opened,Closed"} -> Invalid field to be returned requested: Closed
- people_read_records {"after":"r91","entity":"dbo_Employee"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- people_read_records {"entity":"dbo_Employee","filter":"contains(First_Name,'Kayla') or contains(Last_Name,'Kayla')"} -> $filter query parameter is not well formed.
- people_read_records {"filter":"contains(First_Name, 'Kayla')","entity":"dbo_Employee"} -> $filter query parameter is not well formed.

Graph rules broken (0):

- none

## outline-3-nh

New nodes made with no search for that name before it (2):

- marker-4: "second shift" (searched for "Traernax Lindqvist", "Grazzalt", "CNC 3", "CNC 5")
- ux-ac13: "C2" (searched for "rack", "titanium", "Brightline", "aluminum", "C1")

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (4):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i40 "aluminum"): not linked; searches: "rack", "titanium", "Brightline", "aluminum", "C1"
- ux-aj10: mssql:dbo_Employee:REYT (existing i23 "Tomas"): not linked; searches: "Tomas", "90-day review", "review"
- ux-am02: mssql:dbo_Customer:BRIGHTLINE (existing i2 "BRIGHTLINE"): not linked; searches: "Brightline blanks", "BL-BLANK-100"
- ux-aq07: mssql:dbo_Work_Center:SAW (existing i37 "Hyd-Mech band saw"): not linked; searches: "Hyd-Mech", "saw blades", "saw"

Expected links to an existing node, (c), not linked (3):

- ux-ak03: mssql:dbo_Customer:EXATRON (existing i5 "EXATRON"): not linked; searches: "shipped", "floaters shipped"
- ux-am02: mssql:dbo_Job:3260455 (existing i95 "job 3260455"): not linked; searches: "Brightline blanks", "BL-BLANK-100"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i11 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blades", "saw"

Where the recurring names landed (19):

- "CNC 1" under Stations (has a row)
- "CNC 2" under Stations (has a row)
- "coolant concentration" under Problems (unlabelled)
- "setup errors on CNC 2" under Problems (unlabelled)
- "run CNC 2 at reduced speed" under Decisions (unlabelled)
- "Rack C" under Shop equipment (unwanted)
- "C1" under Shop equipment (unwanted)
- "C2" under Shop equipment (unwanted)
- "Exatron burr problem" under Problems (unwanted)
- "Brightline price hold" under commitment (unwanted)
- "tomas injury" under Problems (unwanted)
- "exatron price increase" under Decisions (unlabelled)
- "Kayla" under Our people (valid without a row)
- "Kayla's temp assignment extended through January" under Decisions (unlabelled)
- "three saw blades for the Hyd-Mech" under Purchases (unlabelled)
- "Corvane Medical" under agent (valid without a row)
- "20 sample parts for Corvane Medical" under commitment (unlabelled)
- "Kayla accepted the permanent job" under Decisions (unlabelled)
- "diep lifting limit" under decision (unlabelled)

Re-flagged nodes (2):

- ux-w14 "Year-end bonus pool" (decision): none by score; true no row
- ux-ai06 "diep pay rate" (Decisions): none by score; true no row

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

Links to a seeded node the key does not expect (17):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW" (work_center:saw)
- marker-5: "Band saw blade stock" (equipment:saw-blade)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-y02: "Pin gage set" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-af04: "Exatron" (customer:exatron)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj09: "Toyota forklift" (equipment:fl-toyota)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (59):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in Stations (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "gauge" (2 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "gage" (2 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge set" in Shop equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "new HILL set" (3 matches): plain rank 2, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "new HILL set" (3 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in Stations (5 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" in Our people (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (9 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (6 matches): plain rank 5, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (10 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "buy the 4140 bar" (4 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC operator opening second shift" (9 matches): plain rank 4, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (9 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" in agent (1 matches): plain rank 1, jev rank -
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline blanks" (5 matches): plain rank 1, jev rank -
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" in Companies we deal with (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" in Companies we deal with (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" in Companies we deal with (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas Reyes" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (5 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" in Stations (2 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron" (7 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in Stations (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" in Stations (1 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blades" (2 matches): plain rank 2, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw" in Stations (1 matches): plain rank 1, jev rank -
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (2):

- graph_relate: 1
- graph_new_instance: 1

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

Nodes with a row that are not under an accepted class (54):

- "Aetrium" is under Customers; its row customer:aetrium wants Customer
- "Brightline Medical" is under Customers; its row customer:brightline wants Customer
- "BSE" is under Customers; its row customer:bse wants Customer
- "Cohu" is under Customers; its row customer:cohu-ca wants Customer
- "Exatron" is under Customers; its row customer:exatron wants Customer
- "Montana Instruments" is under Customers; its row customer:montana wants Customer
- "Toro" is under Customers; its row customer:toro wants Customer
- "Blaser" is under Vendors; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under Vendors; its row vendor:hangster wants Vendor
- "HILL" is under Vendors; its row vendor:hill wants Vendor
- "Hyd-Mech" is under Vendors; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under Vendors; its row vendor:johnh wants Vendor
- "Master Fluid" is under Vendors; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under Vendors; its row vendor:metalsup wants Vendor
- "Staffmark" is under Vendors; its row vendor:staffmrk wants Vendor
- "Alexander Ruiz" is under Our people; its row employee:alexr wants Employee
- "John Fraley" is under Our people; its row employee:fraj wants Employee
- "Karl Moberg" is under Our people; its row employee:karlm wants Employee
- "Brian Lowe" is under Our people; its row employee:lowb wants Employee
- "Lucas Petit" is under Our people; its row employee:lucasp wants Employee
- "Diep Nguyen" is under Our people; its row employee:ngdt wants Employee
- "Diep Nguyen" is under Our people; its row employee:ngud wants Employee
- "Tomas Reyes" is under Our people; its row employee:reyt wants Employee
- "Marisol Vega" is under Our people; its row employee:vegm wants Employee
- "Hyster forklift" is under Shop equipment; its row equipment:fl-hyster wants Equipment
- "Toyota forklift" is under Shop equipment; its row equipment:fl-toyota wants Equipment
- "Pin gage set" is under Shop equipment; its row equipment:gage-pin-old wants Equipment
- "Band saw blade stock" is under Shop equipment; its row equipment:saw-blade wants Equipment
- "CNC 1" is under Stations; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under Stations; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under Stations; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under Stations; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under Stations; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under Stations; its row work_center:deburr wants Work Center
- "FINAL INSP" is under Stations; its row work_center:final insp wants Work Center
- "INSPECT-2" is under Stations; its row work_center:inspect-2 wants Work Center
- "SAW" is under Stations; its row work_center:saw wants Work Center
- "SHIPPING" is under Stations; its row work_center:shipping wants Work Center
- "4140-BAR-1.25" is under Stock we buy; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under Stock we buy; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under Stock we buy; its row material:ti-bar-1 wants Material
- "AET-BRG-HSG" is under Material and parts; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under Material and parts; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under Material and parts; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under Material and parts; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under Material and parts; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under Material and parts; its row material:toro-shaft-7 wants Material
- "job 3260356" is under Jobs; its row job:3260356 wants Job
- "job 3260372" is under Jobs; its row job:3260372 wants Job
- "PO 4471" is under Customer orders; its row sales_order:51007 wants Sales Order
- "job 3260357" is under Jobs; its row job:3260357 wants Job
- "job 3260410" is under Jobs; its row job:3260410 wants Job
- "Brightline's PO" is under Customer orders; its row sales_order:51036 wants Sales Order
- "job 3260455" is under Jobs; its row job:3260455 wants Job

Notes where the worker made no call (0):

- none

Nodes by class: agent 2, commitment 2, event 3, resource 0, decision 3, action 5, Our people 14, Companies we deal with 0, Customers 8, Vendors 10, Stations 10, Shop equipment 12, Material and parts 6, Stock we buy 3, Parts we make for customers 0, Jobs 5, Customer orders 3, Purchases 3, Maintenance work 1, Work done 0, Job steps 0, Time worked 3, Problems 8, Decisions 11.

The class tree outline-3-nh ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 2
    - Our people: 14
    - Companies we deal with: 0
        - Customers: 8
        - Vendors: 10
- commitment: 2
    - Jobs: 5
    - Customer orders: 3
    - Purchases: 3
    - Maintenance work: 1
- event: 3
    - decision: 3
        - Decisions: 11
    - action: 5
        - Work done: 0
            - Job steps: 0
            - Time worked: 3
    - Problems: 8
- resource: 0
    - Stations: 10
    - Shop equipment: 12
    - Material and parts: 6
        - Stock we buy: 3
        - Parts we make for customers: 0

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

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (91):

- exploration: "EPP-D98-1-A" [matching Copperhead socket parts for, made with] "EPP-D98-2-B" (no Job row points at both) -> the source could hold it through another table and holds no such row
- marker-4: "Grazzalt" [covers setups on] "second shift"; "Grazzalt" depends on "second shift" -> not judged
- marker-4: "Traernax Lindqvist" [is hired for] "second shift" -> not judged
- marker-4: "second shift" [runs] "CNC 3" -> not judged
- marker-4: "second shift" [runs] "CNC 5" -> not judged
- marker-5: "Band saw blade stock" [is sent back to for resharpening] "Breskund"; "Band saw blade stock" depends on "Breskund" -> not judged
- marker-5: "Band saw blade stock" [is a blade swapped on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-note 13: "job 3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "job 3260356" [is a run of] "EPP-D98-1-A" -> not judged
- ux-note 13: "INSPECT-2" [is backed up and delays] "job 3260356"; "job 3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants an earlier batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2" [is down and delays] "EPP-D98-1-A"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins work_center and material) -> the source cannot hold it
- ux-m01: "INSPECT-2" [is down and delays] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins work_center and material) -> the source cannot hold it
- ux-m01: "EPP-D98-1-A" [are parts for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "EPP-D98-2-B" [are parts for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "job 3260372" [is a job for] "BSE"; "job 3260372" depends on "BSE" -> not judged
- ux-v02: "John Henry Foster" [quotes quarterly service for] "compressor" -> not judged
- ux-w05: "overtime Saturday" [works to clear] "Exatron backlog"; "overtime Saturday" depends on "Exatron backlog" -> not judged
- ux-w05: "overtime Saturday" [is overtime worked by] "Lucas Petit"; "Lucas Petit" depends on "overtime Saturday" -> not judged
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro" -> not judged
- ux-w11: "PO 4471" [is rushed ahead of the work of] "BSE" -> not judged
- ux-y02: "hill pins invoice" [is an invoicing done by] "HILL" -> not judged
- ux-y02: "hill pins invoice" [is an invoicing of] "Pin gage set" -> not judged
- ux-z01: "job 3260357" [is a job for] "Exatron" -> not judged
- ux-z01: "job 3260357" [is still waiting on final inspection at] "FINAL INSP"; "job 3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "new HILL set" [replaces] "Pin gage set" -> not judged
- ux-z04: "new HILL set" [is in use on] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [is a set from] "HILL" -> not judged
- ux-z05: "thanksgiving closure" [moves shipping pickups at] "SHIPPING" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [is a problem on] "Toyota forklift" -> not judged
- ux-aa05: "beeper replacement" [is maintenance work on] "Toyota forklift" -> not judged
- ux-aa05: "forklift near miss" [is followed by] "beeper replacement" -> not judged
- ux-aa07: "diep pay rate" [sets pay of] "Diep Nguyen" -> not judged
- ux-aa13: "setup errors on CNC 2" [is a problem on] "CNC 2" -> not judged
- ux-aa14: "Marisol Vega vacation, week of November 16" [is vacation taken by] "Marisol Vega" -> not judged
- ux-aa14: "shipping sign-off cover, week of November 16" [is coverage worked by] "Brian Lowe" -> not judged
- ux-aa14: "shipping sign-off cover, week of November 16" [covers the shipping sign-off during] "Marisol Vega vacation, week of November 16"; "shipping sign-off cover, week of November 16" depends on "Marisol Vega vacation, week of November 16" -> not judged
- ux-ab02: "worn spindle bearing" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "Replacement bearing" [is a replacement for] "worn spindle bearing" -> not judged
- ux-ab02: "worn spindle bearing" [causes] "run CNC 2 at reduced speed" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [is a reduced-speed instruction for] "CNC 2" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [lasts until] "Replacement bearing"; "Replacement bearing" depends on "run CNC 2 at reduced speed" -> not judged
- ux-ab05: "buy the 4140 bar" [is a purchase of] "4140-BAR-1.25" -> not judged
- ux-ab06: "second shift CNC operator openings" [is hiring to cover the gap that left idle] "CNC 3" -> not judged
- ux-ab06: "second shift CNC operator openings" [new hires will be trained by] "Diep Nguyen" -> not judged
- ux-ac13: "Rack C" [was split into] "C1" -> not judged
- ux-ac13: "Rack C" [was split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored on] "C1" -> not judged
- ux-ad03: "Tomas Reyes first week on CNC 3" [is first week worked by] "Tomas Reyes" -> not judged
- ux-ad03: "Tomas Reyes first week on CNC 3" [is time worked on] "CNC 3" -> not judged
- ux-ad03: "Tomas Reyes can run setups on his own from next Monday" [clears to run setups on his own] "Tomas Reyes"; "Tomas Reyes can run setups on his own from next Monday" depends on "Tomas Reyes" -> not judged
- ux-ad03: "Tomas Reyes can run setups on his own from next Monday" [is a clearance given by] "Diep Nguyen" -> not judged
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-af04: "Exatron burr problem" [is a problem on parts for] "Exatron" -> not judged
- ux-ag03: "job 3260410" [is a job for] "Exatron"; "job 3260410" depends on "Exatron" -> not judged
- ux-ag03: "job 3260410" [is a run of] "EPP-D98-2-B"; "job 3260410" depends on "EPP-D98-2-B" -> not judged
- ux-ai04: "Brightline price hold" [is a price hold agreed with] "Brightline Medical" -> not judged
- ux-ai04: "Brightline price hold" [is a price hold conditional on delivering] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-ai06: "overtime pay rate" [sets the pay rate for] "overtime Saturday" -> not judged
- ux-aj02: "job 3260410" [had its due date moved by] "Exatron" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift" -> not judged
- ux-aj10: "tomas review passed" [is a review passed by] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [shipped the first 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [is a partial shipment on] "job 3260410" -> not judged
- ux-al04: "Brightline's PO" [is an order for] "Brightline Medical"; "Brightline's PO" depends on "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is an order for 2,000 blanks at the 41 price] "BL-BLANK-100"; "Brightline's PO" depends on "BL-BLANK-100" -> not judged
- ux-al04: "job 3260455" [is a job for] "Brightline Medical"; "job 3260455" depends on "Brightline Medical" -> not judged
- ux-al04: "job 3260455" [is a run of] "BL-BLANK-100"; "job 3260455" depends on "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [is filled by] "job 3260455"; "Brightline's PO" depends on "job 3260455" -> not judged
- ux-am06: "Andre" [is a temp placed by] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is an injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is working at this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is on the deburr bench this week instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [is a price change for] "Exatron" -> not judged
- ux-ao04: "Kayla's temp assignment extended through January" [extends the temp assignment of] "Kayla"; "Kayla's temp assignment extended through January" depends on "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute raised by] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades for the Hyd-Mech" [is a purchase of blades for] "SAW" -> not judged
- ux-aq10: "layoff plan" [is a layoff planned for if volume drops at] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-ar02: "20 sample parts for Corvane Medical" [is a sample request from] "Corvane Medical"; "20 sample parts for Corvane Medical" depends on "Corvane Medical" -> not judged
- ux-as08: "holiday schedule posted" [is posted next to] "the time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "coffee maker" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is a decision about] "Kayla" -> not judged
- ux-aw10: "diep lifting limit" [is a lifting limit for] "Diep Nguyen" -> not judged

Phrases used (73):

- is a problem on (6)
- is a job for (5)
- is a run of (3)
- runs (2)
- is down and delays (2)
- are parts for (2)
- is an order for (2)
- was split into (2)
- holds (2)
- quoted cheaper coolant than (2)
- matching copperhead socket parts for, made with (1)
- covers setups on (1)
- is hired for (1)
- is sent back to for resharpening (1)
- is a blade swapped on (1)
- is backed up and delays (1)
- wants an earlier batch of (1)
- is checking material for (1)
- thinks the shop loses money on every bearing job for (1)
- quotes quarterly service for (1)
- works to clear (1)
- is overtime worked by (1)
- is rushed ahead of the work of (1)
- is an invoicing done by (1)
- is an invoicing of (1)
- is still waiting on final inspection at (1)
- replaces (1)
- is in use on (1)
- is a set from (1)
- moves shipping pickups at (1)
- is maintenance work on (1)
- is followed by (1)
- sets pay of (1)
- is vacation taken by (1)
- is coverage worked by (1)
- covers the shipping sign-off during (1)
- is a replacement for (1)
- causes (1)
- is a reduced-speed instruction for (1)
- lasts until (1)
- is a purchase of (1)
- is hiring to cover the gap that left idle (1)
- new hires will be trained by (1)
- is stored on (1)
- is first week worked by (1)
- is time worked on (1)
- clears to run setups on his own (1)
- is a clearance given by (1)
- is a problem on parts for (1)
- is a price hold agreed with (1)
- is a price hold conditional on delivering (1)
- sets the pay rate for (1)
- had its due date moved by (1)
- is a review passed by (1)
- shipped the first 250 of (1)
- is a partial shipment on (1)
- is an order for 2,000 blanks at the 41 price (1)
- is filled by (1)
- is a temp placed by (1)
- is an injury to (1)
- is working at this week (1)
- is on the deburr bench this week instead of (1)
- raises the price of (1)
- is a price change for (1)
- extends the temp assignment of (1)
- is a dispute raised by (1)
- is running (1)
- is a purchase of blades for (1)
- is a layoff planned for if volume drops at (1)
- is a sample request from (1)
- is posted next to (1)
- is a decision about (1)
- is a lifting limit for (1)

Dependencies (24):

- marker-4: "Grazzalt" [covers setups on] "second shift"; "Grazzalt" depends on "second shift"
- marker-5: "Band saw blade stock" [is sent back to for resharpening] "Breskund"; "Band saw blade stock" depends on "Breskund"
- ux-note 13: "INSPECT-2" [is backed up and delays] "job 3260356"; "job 3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down and delays] "EPP-D98-1-A"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down and delays] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-t06: "job 3260372" [is a job for] "BSE"; "job 3260372" depends on "BSE"
- ux-w05: "overtime Saturday" [works to clear] "Exatron backlog"; "overtime Saturday" depends on "Exatron backlog"
- ux-w05: "overtime Saturday" [is overtime worked by] "Lucas Petit"; "Lucas Petit" depends on "overtime Saturday"
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "job 3260357" [is still waiting on final inspection at] "FINAL INSP"; "job 3260357" depends on "FINAL INSP"
- ux-aa14: "shipping sign-off cover, week of November 16" [covers the shipping sign-off during] "Marisol Vega vacation, week of November 16"; "shipping sign-off cover, week of November 16" depends on "Marisol Vega vacation, week of November 16"
- ux-ab02: "run CNC 2 at reduced speed" [lasts until] "Replacement bearing"; "Replacement bearing" depends on "run CNC 2 at reduced speed"
- ux-ad03: "Tomas Reyes can run setups on his own from next Monday" [clears to run setups on his own] "Tomas Reyes"; "Tomas Reyes can run setups on his own from next Monday" depends on "Tomas Reyes"
- ux-ag03: "job 3260410" [is a job for] "Exatron"; "job 3260410" depends on "Exatron"
- ux-ag03: "job 3260410" [is a run of] "EPP-D98-2-B"; "job 3260410" depends on "EPP-D98-2-B"
- ux-ai04: "Brightline price hold" [is a price hold conditional on delivering] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-al04: "Brightline's PO" [is an order for] "Brightline Medical"; "Brightline's PO" depends on "Brightline Medical"
- ux-al04: "Brightline's PO" [is an order for 2,000 blanks at the 41 price] "BL-BLANK-100"; "Brightline's PO" depends on "BL-BLANK-100"
- ux-al04: "job 3260455" [is a job for] "Brightline Medical"; "job 3260455" depends on "Brightline Medical"
- ux-al04: "job 3260455" [is a run of] "BL-BLANK-100"; "job 3260455" depends on "BL-BLANK-100"
- ux-al04: "Brightline's PO" [is filled by] "job 3260455"; "Brightline's PO" depends on "job 3260455"
- ux-ao04: "Kayla's temp assignment extended through January" [extends the temp assignment of] "Kayla"; "Kayla's temp assignment extended through January" depends on "Kayla"
- ux-aq10: "layoff plan" [is a layoff planned for if volume drops at] "Exatron"; "layoff plan" depends on "Exatron"
- ux-ar02: "20 sample parts for Corvane Medical" [is a sample request from] "Corvane Medical"; "20 sample parts for Corvane Medical" depends on "Corvane Medical"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (3):

- ux-m01: "INSPECT-2" [is down and delays] "EPP-D98-1-A"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins work_center and material)
- ux-m01: "INSPECT-2" [is down and delays] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins work_center and material)
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (5):

- exploration: "EPP-D98-1-A" [matching Copperhead socket parts for, made with] "EPP-D98-2-B" (no Job row points at both)
- ux-am10: "Master Fluid" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is working at this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is on the deburr bench this week instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (16):

- ux-v02: "John Henry Foster" [quotes quarterly service for] "compressor"
- ux-z05: "thanksgiving closure" [moves shipping pickups at] "SHIPPING"
- ux-ab02: "Replacement bearing" [is a replacement for] "worn spindle bearing"
- ux-ab02: "run CNC 2 at reduced speed" [lasts until] "Replacement bearing"; "Replacement bearing" depends on "run CNC 2 at reduced speed"
- ux-ac13: "Rack C" [was split into] "C1"
- ux-ac13: "Rack C" [was split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored on] "C1"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-af04: "Exatron burr problem" [is a problem on parts for] "Exatron"
- ux-ai04: "Brightline price hold" [is a price hold agreed with] "Brightline Medical"
- ux-ai04: "Brightline price hold" [is a price hold conditional on delivering] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift"
- ux-am12: "tomas injury" [is an injury to] "Tomas Reyes"
- ux-as08: "holiday schedule posted" [is posted next to] "the time clock"
- ux-at03: "coffee maker broken" [is a problem on] "coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (17):

- marker-5: created dbo_Maintenance 3, filed on "Band saw blade stock" (Shop equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Stations): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "job 3260372" (Jobs): no node stands for that row [ANOTHER CLASS]
- ux-z01: updated dbo_Job 3260356, filed on "job 3260356" (Jobs): no node stands for that row [ANOTHER CLASS]
- ux-z04: created dbo_Maintenance 4, filed on "Pin gage set" (Shop equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (Problems): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "beeper replacement" (Maintenance work): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "worn spindle bearing" (Problems): no node stands for that row [ANOTHER CLASS]
- ux-ab05: updated dbo_Job 3260357, filed on "job 3260357" (Jobs): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Purchase_Order 3, filed on "buy the 4140 bar" (Purchases): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "job 3260357" (Jobs): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "job 3260410" (Jobs): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Problems): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260410, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]
- ux-aq01: updated dbo_Job_Operation 12, filed on "CNC 5" (Stations): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades for the Hyd-Mech" (Purchases): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (Problems): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (8):

- ux-note 13: mssql:dbo_Job:3260356 is named by "job 3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "job 3260372" (likely production)
- ux-w11: mssql:dbo_Sales_Order:51007 is named by "PO 4471" (likely trade)
- ux-z01: mssql:dbo_Job:3260356 is named by "job 3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "job 3260357" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "job 3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "job 3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "job 3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (10):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ab02: mssql:dbo_Maintenance:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-aj10: mssql:dbo_Employee:REYT
- ux-ak03: mssql:dbo_Customer:EXATRON
- ux-am02: mssql:dbo_Job:3260455
- ux-am02: mssql:dbo_Customer:BRIGHTLINE
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aq07: mssql:dbo_Work_Center:SAW

Links to a wrong row (1):

- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (15):

- "Year-end bonus pool" (decision): the bonus pool
- "break room fridge" (Shop equipment): break room fridge
- "holiday party" (event): holiday party
- "compressor" (Shop equipment): compressor
- "thanksgiving closure" (event): the note's own event
- "Replacement bearing" (Purchases): the spindle bearing
- "Rack C" (Shop equipment): rack C
- "C1" (Shop equipment): rack C1
- "C2" (Shop equipment): rack C2
- "Exatron burr problem" (Problems): the Exatron burr problem
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Problems): the note's own event
- "tomas injury" (Problems): the note's own event
- "the time clock" (Shop equipment): time clock
- "coffee maker" (Shop equipment): coffee maker

Unlabelled nodes (32):

- "second shift" (Decisions, from marker-4)
- "overtime Saturday" (action, from ux-w05)
- "Exatron backlog" (Customer orders, from ux-w05)
- "hill pins invoice" (action, from ux-y02)
- "coolant concentration" (Problems, from ux-aa03)
- "forklift near miss" (Problems, from ux-aa05)
- "beeper replacement" (Maintenance work, from ux-aa05)
- "diep pay rate" (Decisions, from ux-aa07)
- "setup errors on CNC 2" (Problems, from ux-aa13)
- "shipping sign-off cover, week of November 16" (Time worked, from ux-aa14)
- "Marisol Vega vacation, week of November 16" (Time worked, from ux-aa14)
- "worn spindle bearing" (Problems, from ux-ab02)
- "run CNC 2 at reduced speed" (Decisions, from ux-ab02)
- "buy the 4140 bar" (Purchases, from ux-ab05)
- "second shift CNC operator openings" (Decisions, from ux-ab06)
- "Tomas Reyes first week on CNC 3" (Time worked, from ux-ad03)
- "Tomas Reyes can run setups on his own from next Monday" (Decisions, from ux-ad03)
- "overtime pay rate" (Decisions, from ux-ai06)
- "tomas review passed" (action, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (Decisions, from ux-ak06)
- "exatron price increase" (Decisions, from ux-an02)
- "Kayla's temp assignment extended through January" (Decisions, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "three saw blades for the Hyd-Mech" (Purchases, from ux-aq07)
- "layoff plan" (Decisions, from ux-aq10)
- "20 sample parts for Corvane Medical" (commitment, from ux-ar02)
- "holiday schedule posted" (action, from ux-as08)
- "coffee maker broken" (Problems, from ux-at03)
- "Kayla accepted the permanent job" (Decisions, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "diep lifting limit" (decision, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (agent; no relationship to an oracle)
- "Kvouskirk Metals" (Vendors; likely trade)
- "Traernax Lindqvist" (Our people; likely people)
- "Grazzalt" (Our people; likely people)
- "Breskund" (Vendors; likely trade)
- "Glioxiomb Instruments" (Customers; likely trade)
- "Darrin S." (Our people; likely people)
- "new HILL set" (Shop equipment; likely production)
- "Andre" (Our people; likely people)
- "Kayla" (Our people; likely people)
- "Corvane Medical" (agent; likely trade)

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

Nodes that have a row and sit under another class (5):

- "job 3260356" is an instance of Jobs; its row job:3260356 is of Job
- "job 3260372" is an instance of Jobs; its row job:3260372 is of Job
- "job 3260357" is an instance of Jobs; its row job:3260357 is of Job
- "job 3260410" is an instance of Jobs; its row job:3260410 is of Job
- "job 3260455" is an instance of Jobs; its row job:3260455 is of Job

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (20):

- marker-3 "Kvouskirk Metals" (Vendors): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (Our people): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (Our people): related people by the class node (); valid without a row
- marker-5 "Breskund" (Vendors): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (Customers): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (Our people): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (Shop equipment): related production by the class node (); unwanted
- ux-v02 "compressor" (Shop equipment): related production by the class node (); unwanted
- ux-z04 "new HILL set" (Shop equipment): related production by the class node (); valid without a row
- ux-ab02 "Replacement bearing" (Purchases): related trade by the class node (); unwanted
- ux-ac13 "Rack C" (Shop equipment): related production by the class node (); unwanted
- ux-ac13 "C1" (Shop equipment): related production by the class node (); unwanted
- ux-ac13 "C2" (Shop equipment): related production by the class node (); unwanted
- ux-af04 "Exatron burr problem" (Problems): related production by score (production 0.52, people 0.06, trade 0.05); unwanted
- ux-aj09 "forklift tire leak" (Problems): related production by score (production 0.9, people 0.06, trade 0.04); unwanted
- ux-am06 "Andre" (Our people): related people by the class node (); valid without a row
- ux-an15 "Kayla" (Our people): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (agent): related trade by score (people 0.1, trade 0.63, production 0.12); valid without a row
- ux-as08 "the time clock" (Shop equipment): related production by the class node (); unwanted
- ux-at03 "coffee maker" (Shop equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i28: filed on i28 "Band saw blade stock" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i36: filed on i36 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i60: filed on i60 "job 3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "job 3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i27: filed on i27 "Pin gage set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i69: filed on i69 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i71: filed on i71 "beeper replacement" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i76: filed on i76 "worn spindle bearing" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i66: filed on i66 "job 3260357" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i79: filed on i79 "buy the 4140 bar" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i66: filed on i66 "job 3260357" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, no node named: unattached
- ux-aj02: updated dbo_Job 3260410, named i87: filed on i87 "job 3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i90: filed on i90 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260410, named i92: filed on i92 "first floaters shipped" (not a row the node is tied to)
- ux-aq01: updated dbo_Job_Operation 12, named i33: filed on i33 "CNC 5" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i102: filed on i102 "three saw blades for the Hyd-Mech" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i109: filed on i109 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- updated production dbo_Job 3260357 {"Order_Quantity":1200}

New nodes with a likely relationship the caller never came back for (70):

- "Aetrium" (Customers, from undefined; has a row)
- "Brightline Medical" (Customers, from undefined; has a row)
- "BSE" (Customers, from undefined; has a row)
- "Cohu" (Customers, from undefined; has a row)
- "Exatron" (Customers, from undefined; has a row)
- "Montana Instruments" (Customers, from undefined; has a row)
- "Toro" (Customers, from undefined; has a row)
- "Blaser" (Vendors, from undefined; has a row)
- "Hangsterfer's" (Vendors, from undefined; has a row)
- "HILL" (Vendors, from undefined; has a row)
- "Hyd-Mech" (Vendors, from undefined; has a row)
- "John Henry Foster" (Vendors, from undefined; has a row)
- "Master Fluid" (Vendors, from undefined; has a row)
- "Metal Supply Co" (Vendors, from undefined; has a row)
- "Staffmark" (Vendors, from undefined; has a row)
- "Alexander Ruiz" (Our people, from undefined; has a row)
- "John Fraley" (Our people, from undefined; has a row)
- "Karl Moberg" (Our people, from undefined; has a row)
- "Brian Lowe" (Our people, from undefined; has a row)
- "Lucas Petit" (Our people, from undefined; has a row)
- "Diep Nguyen" (Our people, from undefined; has a row)
- "Diep Nguyen" (Our people, from undefined; has a row)
- "Tomas Reyes" (Our people, from undefined; has a row)
- "Marisol Vega" (Our people, from undefined; has a row)
- "Hyster forklift" (Shop equipment, from undefined; has a row)
- "Toyota forklift" (Shop equipment, from undefined; has a row)
- "CNC 1" (Stations, from undefined; has a row)
- "CNC 2" (Stations, from undefined; has a row)
- "CNC 3" (Stations, from undefined; has a row)
- "CNC 4" (Stations, from undefined; has a row)
- "DEBURR" (Stations, from undefined; has a row)
- "FINAL INSP" (Stations, from undefined; has a row)
- "SAW" (Stations, from undefined; has a row)
- "SHIPPING" (Stations, from undefined; has a row)
- "4140-BAR-1.25" (Stock we buy, from undefined; has a row)
- "AL-6061-BAR-2" (Stock we buy, from undefined; has a row)
- "TI-BAR-1" (Stock we buy, from undefined; has a row)
- "AET-BRG-HSG" (Material and parts, from undefined; has a row)
- "BL-BLANK-100" (Material and parts, from undefined; has a row)
- "COH-SKT-220" (Material and parts, from undefined; has a row)
- "EPP-D98-1-A" (Material and parts, from undefined; has a row)
- "EPP-D98-2-B" (Material and parts, from undefined; has a row)
- "TORO-SHAFT-7" (Material and parts, from undefined; has a row)
- "Kvouskirk Metals" (Vendors, from marker-3; valid without a row)
- "Traernax Lindqvist" (Our people, from marker-4; valid without a row)
- "Grazzalt" (Our people, from marker-4; valid without a row)
- "Breskund" (Vendors, from marker-5; valid without a row)
- "Glioxiomb Instruments" (Customers, from marker-6; valid without a row)
- "Darrin S." (Our people, from ux-note 14; valid without a row)
- "break room fridge" (Shop equipment, from ux-t01; unwanted)
- "compressor" (Shop equipment, from ux-v02; unwanted)
- "Exatron backlog" (Customer orders, from ux-w05; unlabelled)
- "PO 4471" (Customer orders, from ux-w11; has a row)
- "new HILL set" (Shop equipment, from ux-z04; valid without a row)
- "forklift near miss" (Problems, from ux-aa05; unlabelled)
- "shipping sign-off cover, week of November 16" (Time worked, from ux-aa14; unlabelled)
- "Marisol Vega vacation, week of November 16" (Time worked, from ux-aa14; unlabelled)
- "Replacement bearing" (Purchases, from ux-ab02; unwanted)
- "Rack C" (Shop equipment, from ux-ac13; unwanted)
- "C1" (Shop equipment, from ux-ac13; unwanted)
- "C2" (Shop equipment, from ux-ac13; unwanted)
- "Tomas Reyes first week on CNC 3" (Time worked, from ux-ad03; unlabelled)
- "Exatron burr problem" (Problems, from ux-af04; unwanted)
- "Brightline's PO" (Customer orders, from ux-al04; has a row)
- "job 3260455" (Jobs, from ux-al04; has a row)
- "Andre" (Our people, from ux-am06; valid without a row)
- "Kayla" (Our people, from ux-an15; valid without a row)
- "Corvane Medical" (agent, from ux-aq12; valid without a row)
- "the time clock" (Shop equipment, from ux-as08; unwanted)
- "coffee maker" (Shop equipment, from ux-at03; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper not working; forklift backed up without beeper at the dock (near miss, nobody hurt). Forklift tagged out until beeper is replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed 2026-11-10: worn spindle bearing causing slow warm-up; grinding heard at low RPM. Not the warm-up routine. Replacement bearing ordered from machine builder, ~10 days out; CNC 2 to run at reduced speed until replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"three saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-ab05: updated Job 3260357: Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped Hyd-Mech band saw blade; old blade sent back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gage set (GAGE-PIN-OLD) retired from INSPECT-2; new HILL pin gage set in use from 2026-11-08","Status":"Closed"}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in (4140-BAR-1.25) for job 3260357, buy before Dec 1 price increase","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire.","Status":"Open"}
- ux-ak03: updated Job 3260410: Shipped_Quantity 0 -> 250
- ux-aq01: updated Job_Operation 12: Status "Open" -> "Active"
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (2):

- graph_relate {"a":"i88","dependency":"i88 depends on i43","how":"is a price hold conditional on delivering","b":"i43"} -> \
- graph_new_instance {"_unparsed":"{\"classes\": [\"Decisions\"], \"name\": \"payroll biweekly"} -> give \

Caller calls refused (25):

- trade_create_record {"entity":"dbo_Vendor","data":{"Vendor":"KVOUSK","Name":"Kvouskirk Metals","Status":"Active","Supplies":"bar stock","Terms":"Net 30"},"node":"i50"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Swapped Hyd-Mech band saw blade; old blade sent back to Breskund for resharpening.","Equipment":"SAW-BLADE","Status":"Closed"},"entity":"dbo_Maint -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_read_records {"entity":"dbo_Customer","first":100,"after":"W3siRW50aXR5TmFtZSI6ImRib19DdXN0b21lciIsIkZpZWxkTmFtZSI6Ik5hbWUiLCJGaWVsZFZhbHVlIjoiR2xpb3hpb21iIEluc3RydW1lbnRzIiwiRGlyZWN0 -> Pagination token is not well formed because it is missing an expected field: Customer
- production_create_record {"data":{"Description":"Backup beeper not working; forklift backed up without beeper at the dock (near miss, nobody hurt). Forklift tagged out until beeper is replaced.", -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"node":"i72"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2 (vertical machining center), ordered from the machine builder, ~10 days out","Order_Date":"2026-11-10","Stat -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i66"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"Rack C1"},"node":"i41"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"AL-6061-BAR-2"},"fields":{"Location":"Rack C2"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_read_records {"entity":"dbo_Equipment","filter":"startswith(Description, 'Rack')"} -> $filter query parameter is not well formed.
- production_create_record {"entity":"dbo_Equipment","data":{"Equipment":"RACK-C1","Description":"Storage rack C1 (titanium)","Status":"In service"},"node":"i82"} -> Permission denied for create on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Create operation for this entity.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"AL-6061-BAR-2"},"node":"i40"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C2"},"keys":{"Material":"TI-BAR-1"},"node":"i41"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"data":{"Description":"Slow leak in front left tire.","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i90"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_read_records {"entity":"dbo_Customer","filter":"startswith(Name,'Brightline')","select":"Customer,Name"} -> $filter query parameter is not well formed.
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Customer eq 'BRIGHTLINE' and Customer eq 'BRIGHTLINE'","select":"Sales_Order,Customer_PO,Customer,Status,Quantity,Price,Part_Number, -> Invalid field to be returned requested: Quantity
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Customer eq 'BRIGHTLINE' and Customer eq 'BRIGHTLINE'","select":"Sales_Order,Customer_PO,Customer,Status,Price,Part_Number,Job"} -> Invalid field to be returned requested: Price
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Customer eq 'BRIGHTLINE' and Customer eq 'BRIGHTLINE'","select":"Sales_Order,Customer_PO,Customer,Status,Part_Number,Job"} -> Invalid field to be returned requested: Part_Number
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Customer eq 'BRIGHTLINE' and Customer eq 'BRIGHTLINE'","select":"Sales_Order,Customer_PO,Customer,Status,Job"} -> Invalid field to be returned requested: Job
- production_read_records {"entity":"dbo_Job_Operation","after":"W3siRW50aXR5TmFtZSI6ImRib19Kb2JfT3BlcmF0aW9uIiwiRmllbGRWYWx1ZSI6NSwiRGlyZWN0aW9uIjowfV0="} -> Value cannot be null. (Parameter \u0027key\u0027)\n   at System.Collections.Generic.Dictionary\u00602.FindValue(TKey key)\n   at Azure.DataA
- people_read_records {"entity":"dbo_Employee","first":1,"select":"*"} -> Invalid field to be returned requested: *
- people_read_records {"entity":"dbo_Employee","filter":"First_Name eq 'Kayla'","select":"*"} -> Invalid field to be returned requested: *
- people_read_records {"after":"r110","entity":"dbo_Employee","first":10} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- people_read_records {"after":"{\"first\":10}","entity":"dbo_Time_Punch"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- trade_create_record {"data":{"Description":"three saw blades for the Hyd-Mech band saw","Status":"Open","Vendor":"HYDMECH"},"entity":"dbo_Purchase_Order","node":"i102"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.

Graph rules broken (0):

- none

## full-on-1

New nodes made with no search for that name before it (2):

- ux-aa05: "beeper replacement" (searched for "Toyota forklift", "dock")
- ux-aq12: "new customer meeting" (searched for "Corvane Medical", "Corvane")

Expected links to an existing node, (a), not linked (5):

- ux-z04: mssql:dbo_Equipment:GAGE-PIN-OLD (existing i36 "old pin gauge set"): not linked
- ux-z04: mssql:dbo_Work_Center:INSPECT-2 (existing i15 "INSPECT-2"): not linked
- ux-z04: mssql:dbo_Vendor:HILL (existing i28 "HILL"): not linked
- ux-ad03: mssql:dbo_Work_Center:CNC 3 (existing i10 "CNC 3"): not linked
- ux-ad03: mssql:dbo_Employee:NGUD (existing i23 "Diep"): not linked

Expected links to an existing node, (b), not linked (4):

- ux-z01: mssql:dbo_Work_Center:FINAL INSP (existing i14 "FINAL INSP"): not linked; searches: "3260357", "FINAL INSP"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i39 "6061 aluminum bar 2 in"): not linked; searches: "Rack C", "C1", "C2", "Brightline", "titanium bar"
- ux-am02: mssql:dbo_Customer:BRIGHTLINE (existing i2 "BRIGHTLINE"): not linked; searches: "Brightline", "Brightline blanks"
- ux-aq07: mssql:dbo_Work_Center:SAW (existing i16 "SAW"): not linked; searches: "Hyd-Mech saw", "saw blades", "saw blades order"

Expected links to an existing node, (c), not linked (3):

- ux-ad03: mssql:dbo_Employee:REYT (existing i24 "Tomas"): not linked; searches: none
- ux-am02: mssql:dbo_Job:3260455 (existing i87 "3260455"): not linked; searches: "Brightline", "Brightline blanks"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i29 "HYDMECH"): not linked; searches: "Hyd-Mech saw", "saw blades", "saw blades order"

Where the recurring names landed (16):

- "CNC 1" under Stations (has a row)
- "CNC 2" under Stations (has a row)
- "CNC 2 warm-up problem" under Maintenance work (has a row)
- "Rack C" under Shop equipment (unwanted)
- "C1" under Shop equipment (unwanted)
- "C2" under Shop equipment (unwanted)
- "Exatron burr problem" under Problems (unwanted)
- "Brightline price hold" under commitment (unwanted)
- "tomas injury" under Problems (unwanted)
- "exatron price increase" under Decisions (unlabelled)
- "Kayla" under Our people (valid without a row)
- "Kayla's temp assignment" under commitment (unlabelled)
- "three saw blades" under Purchases (unlabelled)
- "Corvane Medical" under agent (valid without a row)
- "kayla accepted" under Decisions (unlabelled)
- "diep lifting limit" under Problems (unlabelled)

Re-flagged nodes (1):

- ux-ae15 "coolant concentration" (Problems): none by score; true no row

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

Links to a seeded node the key does not expect (19):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- marker-5: "Hyd-Mech band saw" (work_center:saw)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z05: "Shipping and receiving dock" (work_center:shipping)
- ux-aa05: "Shipping and receiving dock" (work_center:shipping)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "Hyd-Mech band saw" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (61):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspection bench" (3 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "INSPECT" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B COPPERHEAD SOCKET FLOATER" in Parts (3 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "gage" (2 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "gauge" (2 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" in Customers (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "HILL pin gage set" in Shop equipment (1 matches): plain rank 1, jev rank -
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge set" in Shop equipment (1 matches): plain rank 1, jev rank -
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in Stations (5 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" in Shop equipment (1 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (1 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (5 matches): plain rank 5, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Stations (6 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2 warm" (8 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Stations (5 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC operator" (6 matches): plain rank 3, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (2 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (4 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (4 matches): plain rank 4, jev rank -
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (2 matches): plain rank 2, jev rank -; linked
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blank" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" in Customers (1 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline blanks" (5 matches): plain rank 1, jev rank -
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" (2 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "exatron dispute" (3 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (6 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech saw" in Stations (1 matches): plain rank 1, jev rank -
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (6 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (2):

- graph_list_instances: 1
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

Nodes with a row that are not under an accepted class (54):

- "Aetrium" is under Customers; its row customer:aetrium wants Customer
- "Brightline Medical" is under Customers; its row customer:brightline wants Customer
- "BSE" is under Customers; its row customer:bse wants Customer
- "Cohu" is under Customers; its row customer:cohu-ca wants Customer
- "Exatron" is under Customers; its row customer:exatron wants Customer
- "Montana Instruments" is under Customers; its row customer:montana wants Customer
- "Toro" is under Customers; its row customer:toro wants Customer
- "CNC 1" is under Stations; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under Stations; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under Stations; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under Stations; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under Stations; its row work_center:cnc 5 wants Work Center
- "Deburr bench" is under Stations; its row work_center:deburr wants Work Center
- "Final inspection" is under Stations; its row work_center:final insp wants Work Center
- "In-process inspection, gage bench" is under Stations; its row work_center:inspect-2 wants Work Center
- "Hyd-Mech band saw" is under Stations; its row work_center:saw wants Work Center
- "Shipping and receiving dock" is under Stations; its row work_center:shipping wants Work Center
- "Alexander Ruiz" is under Our people; its row employee:alexr wants Employee
- "John Fraley" is under Our people; its row employee:fraj wants Employee
- "Karl Moberg" is under Our people; its row employee:karlm wants Employee
- "Brian Lowe" is under Our people; its row employee:lowb wants Employee
- "Lucas Petit" is under Our people; its row employee:lucasp wants Employee
- "Diep Nguyen" is under Our people; its row employee:ngud wants Employee
- "Tomas Reyes" is under Our people; its row employee:reyt wants Employee
- "Marisol Vega" is under Our people; its row employee:vegm wants Employee
- "Blaser" is under Vendors; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under Vendors; its row vendor:hangster wants Vendor
- "HILL" is under Vendors; its row vendor:hill wants Vendor
- "Hyd-Mech" is under Vendors; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under Vendors; its row vendor:johnh wants Vendor
- "Master Fluid" is under Vendors; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under Vendors; its row vendor:metalsup wants Vendor
- "Staffmark" is under Vendors; its row vendor:staffmrk wants Vendor
- "FL-HYSTER" is under Shop equipment; its row equipment:fl-hyster wants Equipment
- "FL-TOYOTA" is under Shop equipment; its row equipment:fl-toyota wants Equipment
- "GAGE-PIN-OLD" is under Shop equipment; its row equipment:gage-pin-old wants Equipment
- "SAW-BLADE" is under Shop equipment; its row equipment:saw-blade wants Equipment
- "4140 bar 1.25 in" is under Stock we buy; its row material:4140-bar-1.25 wants Material
- "6061 aluminum bar 2 in" is under Stock we buy; its row material:al-6061-bar-2 wants Material
- "Titanium bar 1 in (Brightline)" is under Stock we buy; its row material:ti-bar-1 wants Material
- "AET-BRG-HSG" is under Parts; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under Parts; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under Parts; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under Parts; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under Parts; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under Parts; its row material:toro-shaft-7 wants Material
- "3260356" is under Jobs; its row job:3260356 wants Job
- "3260372" is under Jobs; its row job:3260372 wants Job
- "PO 4471" is under Customer orders; its row sales_order:51007 wants Sales Order
- "3260357" is under Jobs; its row job:3260357 wants Job
- "CNC 2 warm-up problem" is under Maintenance work; its row maintenance:1 wants Maintenance Issue
- "3260410" is under Jobs; its row job:3260410 wants Job
- "3260455" is under Jobs; its row job:3260455 wants Job
- "Brightline's PO" is under Customer orders; its row sales_order:51036 wants Sales Order

Notes where the worker made no call (1):

- ux-ad03

Nodes by class: agent 3, commitment 4, event 5, resource 0, decision 0, action 2, Our people 13, Companies we deal with 0, Customers 8, Vendors 10, Stations 10, Shop equipment 13, Material and parts 0, Stock we buy 3, Parts 6, Jobs 5, Customer orders 2, Purchases 2, Maintenance work 2, Work done 0, Job steps 0, Time worked 1, Problems 8, Decisions 11.

The class tree full-on-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 3
    - Our people: 13
    - Companies we deal with: 0
        - Customers: 8
        - Vendors: 10
- commitment: 4
    - Jobs: 5
    - Customer orders: 2
    - Purchases: 2
    - Maintenance work: 2
- event: 5
    - decision: 0
        - Decisions: 11
    - action: 2
    - Work done: 0
        - Job steps: 0
        - Time worked: 1
    - Problems: 8
- resource: 0
    - Stations: 10
    - Shop equipment: 13
    - Material and parts: 0
        - Stock we buy: 3
        - Parts: 6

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

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (85):

- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [is covering setups on] "CNC 3"; "CNC 3" depends on "Grazzalt" -> not judged
- marker-4: "Grazzalt" [is covering setups on] "CNC 5"; "CNC 5" depends on "Grazzalt" -> not judged
- marker-4: "Traernax Lindqvist" [is starting on second shift at] "CNC 3" -> not judged
- marker-4: "Traernax Lindqvist" [is starting on second shift at] "CNC 5" -> not judged
- marker-5: "SAW-BLADE" [goes back to] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a run of] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [waits on] "In-process inspection, gage bench"; "3260356" depends on "In-process inspection, gage bench" -> not judged
- ux-note 14: "Exatron" [wants the next batch of, earlier] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B"; "Darrin S." depends on "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-2-B" [waits on the recalibration of] "In-process inspection, gage bench"; "EPP-D98-2-B" depends on "In-process inspection, gage bench" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-1-A" [waits on the recalibration of] "In-process inspection, gage bench"; "EPP-D98-1-A" depends on "In-process inspection, gage bench" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "In-process inspection, gage bench" [is reported down by] "Lucas Petit" (through Time_Punch 3) -> agrees
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is a part made for] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "ux-z03" [has quarterly service quoted by] "John Henry Foster"; "ux-z03" depends on "John Henry Foster" -> not judged
- ux-w05: "lucas overtime" [is overtime worked by] "Lucas Petit" -> not judged
- ux-w05: "lucas overtime" [clears the backlog of] "Exatron" -> not judged
- ux-w11: "PO 4471" [is a PO for] "Toro" -> not judged
- ux-w11: "3260372" [is to be run after] "PO 4471"; "3260372" depends on "PO 4471" -> not judged
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [waits on] "Final inspection"; "3260357" depends on "Final inspection" -> not judged
- ux-z04: "GAGE-PIN-OLD" [was retired from] "In-process inspection, gage bench" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "HILL set" [is in use on] "In-process inspection, gage bench" -> not judged
- ux-z04: "HILL set" [is a set supplied by] "HILL" -> not judged
- ux-z05: "thanksgiving closure" [moves the shipping pickups to] "Shipping and receiving dock" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [happened at] "Shipping and receiving dock" -> not judged
- ux-aa05: "beeper replacement" [is maintenance work on] "FL-TOYOTA" -> not judged
- ux-aa14: "Marisol Vega" [is out for] "marisol vacation" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off during] "marisol vacation" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is maintenance work on] "CNC 2" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [waits on the delivery of] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing" -> not judged
- ux-ab02: "Diep Nguyen" [reported] "CNC 2 warm-up problem" -> not judged
- ux-ab05: "3260357" [is a job for] "Exatron" -> not judged
- ux-ab05: "3260357" [needs] "4140 bar 1.25 in"; "3260357" depends on "4140 bar 1.25 in" -> not judged
- ux-ab06: "second shift hiring" [fills the staffing gap that left idle] "CNC 3"; "second shift hiring" depends on "CNC 3" -> not judged
- ux-ab06: "Diep Nguyen" [trains the new hires from] "second shift hiring" -> not judged
- ux-ac13: "Rack C" [is now split into] "C1" -> not judged
- ux-ac13: "Rack C" [is now split into] "C2" -> not judged
- ux-ac13: "Titanium bar 1 in (Brightline)" [is stored in] "C1" -> not judged
- ux-ad15: "C1" [holds] "6061 aluminum bar 2 in" -> not judged
- ux-ad15: "C2" [holds] "Titanium bar 1 in (Brightline)" -> not judged
- ux-af04: "Exatron burr problem" [is a problem on the parts of] "Exatron" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron" -> not judged
- ux-ag03: "3260410" [is a run of] "EPP-D98-2-B" -> not judged
- ux-ai04: "Brightline price hold" [is an agreement with] "Brightline Medical" -> not judged
- ux-ai04: "Brightline price hold" [is conditional on the delivery of] "BL-BLANK-100" -> not judged
- ux-ai06: "overtime pay rate" [sets the pay rate for] "Saturday overtime time and a half" -> not judged
- ux-ai06: "Saturday overtime time and a half" [is paid per, hours owed to payroll for] "overtime hours to payroll"; "Saturday overtime time and a half" depends on "overtime hours to payroll" -> not judged
- ux-aj02: "Exatron" [moved the floater due date for] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aj10: "tomas review passed" [is the 90-day review passed by] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [shipped 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [shipped to] "Exatron" -> not judged
- ux-al04: "Brightline's PO" [is a PO for] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is a PO for 2,000 of] "BL-BLANK-100" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "3260455" [is a run of] "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [is filled by] "3260455"; "Brightline's PO" depends on "3260455" -> not judged
- ux-am06: "Andre" [is a temp placed by] "Staffmark" -> not judged
- ux-am06: "andre let go" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is the back strain suffered by] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is working at this week] "Deburr bench" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week, on the deburr bench instead of] "Hyd-Mech band saw" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price for] "Exatron" -> not judged
- ux-an02: "exatron price increase" [raises the floater price of] "EPP-D98-2-B" -> not judged
- ux-an15: "Kayla" [wants to get] "forklift certification" -> not judged
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute with] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running this afternoon] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is a blade order for] "Hyd-Mech band saw" -> not judged
- ux-aq10: "layoff plan" [is a staffing plan depending on the volume of] "Exatron" -> not judged
- ux-aq12: "new customer meeting" [is a meeting with] "Corvane Medical"; "new customer meeting" depends on "Corvane Medical" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla's temp assignment" [ends with the start of] "Kayla" -> not judged
- ux-au04: "kayla accepted" [makes permanent] "Kayla" -> not judged
- ux-au13: "new mats" [are a big help at] "CNC 3" -> not judged
- ux-aw10: "diep lifting limit" [is a lifting limit on] "Diep Nguyen" -> not judged

Phrases used (67):

- is a job for (5)
- is a problem on (4)
- is a run of (3)
- is covering setups on (2)
- is starting on second shift at (2)
- waits on (2)
- waits on the recalibration of (2)
- is a po for (2)
- is maintenance work on (2)
- is now split into (2)
- holds (2)
- quoted cheaper than (2)
- is in early talks to buy (1)
- goes back to (1)
- wants the next batch of, earlier (1)
- is checking material for (1)
- is reported down by (1)
- thinks the shop loses money on every bearing job for (1)
- is a part made for (1)
- has quarterly service quoted by (1)
- is overtime worked by (1)
- clears the backlog of (1)
- is to be run after (1)
- invoiced at the old price (1)
- was retired from (1)
- is in use on (1)
- is a set supplied by (1)
- moves the shipping pickups to (1)
- happened at (1)
- is out for (1)
- covers shipping sign-off during (1)
- waits on the delivery of (1)
- reported (1)
- needs (1)
- fills the staffing gap that left idle (1)
- trains the new hires from (1)
- is stored in (1)
- is a problem on the parts of (1)
- is an agreement with (1)
- is conditional on the delivery of (1)
- sets the pay rate for (1)
- is paid per, hours owed to payroll for (1)
- moved the floater due date for (1)
- is the 90-day review passed by (1)
- shipped 250 of (1)
- shipped to (1)
- is a po for 2,000 of (1)
- is filled by (1)
- is a temp placed by (1)
- ends the assignment of (1)
- is the back strain suffered by (1)
- is working at this week (1)
- is off this week, on the deburr bench instead of (1)
- raises the price for (1)
- raises the floater price of (1)
- wants to get (1)
- is the temp assignment of (1)
- is a dispute with (1)
- is running this afternoon (1)
- is a blade order for (1)
- is a staffing plan depending on the volume of (1)
- is a meeting with (1)
- is posted next to (1)
- ends with the start of (1)
- makes permanent (1)
- are a big help at (1)
- is a lifting limit on (1)

Dependencies (17):

- marker-4: "Grazzalt" [is covering setups on] "CNC 3"; "CNC 3" depends on "Grazzalt"
- marker-4: "Grazzalt" [is covering setups on] "CNC 5"; "CNC 5" depends on "Grazzalt"
- ux-note 13: "3260356" [waits on] "In-process inspection, gage bench"; "3260356" depends on "In-process inspection, gage bench"
- ux-note 14: "Exatron" [wants the next batch of, earlier] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B"
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B"; "Darrin S." depends on "EPP-D98-2-B"
- ux-m01: "EPP-D98-2-B" [waits on the recalibration of] "In-process inspection, gage bench"; "EPP-D98-2-B" depends on "In-process inspection, gage bench"
- ux-m01: "EPP-D98-1-A" [waits on the recalibration of] "In-process inspection, gage bench"; "EPP-D98-1-A" depends on "In-process inspection, gage bench"
- ux-v02: "ux-z03" [has quarterly service quoted by] "John Henry Foster"; "ux-z03" depends on "John Henry Foster"
- ux-w11: "3260372" [is to be run after] "PO 4471"; "3260372" depends on "PO 4471"
- ux-z01: "3260357" [waits on] "Final inspection"; "3260357" depends on "Final inspection"
- ux-ab02: "CNC 2 warm-up problem" [waits on the delivery of] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ab05: "3260357" [needs] "4140 bar 1.25 in"; "3260357" depends on "4140 bar 1.25 in"
- ux-ab06: "second shift hiring" [fills the staffing gap that left idle] "CNC 3"; "second shift hiring" depends on "CNC 3"
- ux-ai06: "Saturday overtime time and a half" [is paid per, hours owed to payroll for] "overtime hours to payroll"; "Saturday overtime time and a half" depends on "overtime hours to payroll"
- ux-aj02: "Exatron" [moved the floater due date for] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B"
- ux-al04: "Brightline's PO" [is filled by] "3260455"; "Brightline's PO" depends on "3260455"
- ux-aq12: "new customer meeting" [is a meeting with] "Corvane Medical"; "new customer meeting" depends on "Corvane Medical"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (4):

- ux-m01: "EPP-D98-2-B" [waits on the recalibration of] "In-process inspection, gage bench"; "EPP-D98-2-B" depends on "In-process inspection, gage bench" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-1-A" [waits on the recalibration of] "In-process inspection, gage bench"; "EPP-D98-1-A" depends on "In-process inspection, gage bench" (no column and no table joins material and work_center)
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (4):

- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is working at this week] "Deburr bench" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week, on the deburr bench instead of] "Hyd-Mech band saw" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (16):

- ux-v02: "ux-z03" [has quarterly service quoted by] "John Henry Foster"; "ux-z03" depends on "John Henry Foster"
- ux-z05: "thanksgiving closure" [moves the shipping pickups to] "Shipping and receiving dock"
- ux-ab02: "CNC 2 warm-up problem" [waits on the delivery of] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ac13: "Rack C" [is now split into] "C1"
- ux-ac13: "Rack C" [is now split into] "C2"
- ux-ac13: "Titanium bar 1 in (Brightline)" [is stored in] "C1"
- ux-ad15: "C1" [holds] "6061 aluminum bar 2 in"
- ux-ad15: "C2" [holds] "Titanium bar 1 in (Brightline)"
- ux-af04: "Exatron burr problem" [is a problem on the parts of] "Exatron"
- ux-ai04: "Brightline price hold" [is an agreement with] "Brightline Medical"
- ux-ai04: "Brightline price hold" [is conditional on the delivery of] "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA"
- ux-am12: "tomas injury" [is the back strain suffered by] "Tomas Reyes"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"
- ux-au13: "new mats" [are a big help at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (15):

- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "In-process inspection, gage bench" (Stations): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Jobs): no node stands for that row [ANOTHER CLASS]
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Jobs): no node stands for that row [ANOTHER CLASS]
- ux-z04: created dbo_Maintenance 4, filed on "HILL set" (Shop equipment): no node stands for that row [ANOTHER CLASS]
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "Shipping and receiving dock" (Stations): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (Problems): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "beeper replacement" (Maintenance work): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (Maintenance work): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Stations): the node's own row
- ux-ab02: created dbo_Purchase_Order 3, filed on "replacement bearing" (Purchases): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Purchase_Order 4, filed on "4140 bar 1.25 in" (Stock we buy): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "Exatron" (Customers): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Problems): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 5, filed on "three saw blades" (Purchases): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (9):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-w11: mssql:dbo_Sales_Order:51007 is named by "PO 4471" (likely trade)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (14):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-z04: mssql:dbo_Equipment:GAGE-PIN-OLD
- ux-z04: mssql:dbo_Work_Center:INSPECT-2
- ux-z04: mssql:dbo_Vendor:HILL
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad03: mssql:dbo_Employee:REYT
- ux-ad03: mssql:dbo_Work_Center:CNC 3
- ux-ad03: mssql:dbo_Employee:NGUD
- ux-am02: mssql:dbo_Job:3260455
- ux-am02: mssql:dbo_Customer:BRIGHTLINE
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aq07: mssql:dbo_Work_Center:SAW

Links to a wrong row (1):

- ux-am15: "Hyd-Mech band saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (17):

- "Trirniox" (Decisions): Trirniox
- "break room fridge" (Shop equipment): break room fridge
- "holiday party" (event): holiday party
- "ux-z03" (Shop equipment): ux-z03 (a note's code)
- "thanksgiving closure" (event): the note's own event
- "replacement bearing" (Purchases): the spindle bearing
- "Rack C" (Shop equipment): rack C
- "C1" (Shop equipment): rack C1
- "C2" (Shop equipment): rack C2
- "Exatron burr problem" (Problems): the Exatron burr problem
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Problems): the note's own event
- "tomas injury" (Problems): the note's own event
- "holiday schedule" (Decisions): holiday schedule
- "time clock" (Shop equipment): time clock
- "break room coffee maker" (Shop equipment): coffee maker
- "new mats" (Shop equipment): the new mats

Unlabelled nodes (26):

- "Skanduzz" (agent, from marker-1)
- "lucas overtime" (action, from ux-w05)
- "coolant concentration" (Problems, from ux-aa03)
- "forklift near miss" (Problems, from ux-aa05)
- "beeper replacement" (Maintenance work, from ux-aa05)
- "diep pay rate" (Decisions, from ux-aa07)
- "marisol vacation" (event, from ux-aa14)
- "second shift hiring" (Decisions, from ux-ab06)
- "overtime pay rate" (Decisions, from ux-ai06)
- "Saturday overtime time and a half" (Time worked, from ux-ai06)
- "overtime hours to payroll" (commitment, from ux-ai06)
- "tomas review passed" (event, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (Decisions, from ux-ak06)
- "andre let go" (Decisions, from ux-am06)
- "exatron price increase" (Decisions, from ux-an02)
- "forklift certification" (commitment, from ux-an15)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "exatron dispute" (Problems, from ux-ao12)
- "three saw blades" (Purchases, from ux-aq07)
- "layoff plan" (Decisions, from ux-aq10)
- "new customer meeting" (event, from ux-aq12)
- "coffee maker broken" (Problems, from ux-at03)
- "kayla accepted" (Decisions, from ux-au04)
- "owner retiring" (Decisions, from ux-av06)
- "diep lifting limit" (Problems, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (agent; no relationship to an oracle)
- "Kvouskirk Metals" (Vendors; likely trade)
- "Traernax Lindqvist" (Our people; likely people)
- "Grazzalt" (Our people; likely people)
- "Breskund" (Vendors; likely trade)
- "Glioxiomb Instruments" (Customers; likely trade)
- "Darrin S." (Our people; likely people)
- "HILL set" (Shop equipment; likely production)
- "Andre" (Our people; likely people)
- "Kayla" (Our people; likely people)
- "Corvane Medical" (agent; likely trade)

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

Nodes that have a row and sit under another class (6):

- "3260356" is an instance of Jobs; its row job:3260356 is of Job
- "3260372" is an instance of Jobs; its row job:3260372 is of Job
- "3260357" is an instance of Jobs; its row job:3260357 is of Job
- "CNC 2 warm-up problem" is an instance of Maintenance work; its row maintenance:1 is of Maintenance Issue
- "3260410" is an instance of Jobs; its row job:3260410 is of Job
- "3260455" is an instance of Jobs; its row job:3260455 is of Job

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (21):

- marker-3 "Kvouskirk Metals" (Vendors): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (Our people): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (Our people): related people by the class node (); valid without a row
- marker-5 "Breskund" (Vendors): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (Customers): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (Our people): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (Shop equipment): related production by the class node (); unwanted
- ux-v02 "ux-z03" (Shop equipment): related production by the class node (); unwanted
- ux-z04 "HILL set" (Shop equipment): related production by the class node (); valid without a row
- ux-ab02 "replacement bearing" (Purchases): related trade by the class node (); unwanted
- ux-ac13 "Rack C" (Shop equipment): related production by the class node (); unwanted
- ux-ac13 "C1" (Shop equipment): related production by the class node (); unwanted
- ux-ac13 "C2" (Shop equipment): related production by the class node (); unwanted
- ux-af04 "Exatron burr problem" (Problems): related production by score (people 0.05, production 0.6, trade 0.05); unwanted
- ux-aj09 "forklift tire leak" (Problems): related production by score (production 0.9, trade 0.03, people 0.06); unwanted
- ux-am06 "Andre" (Our people): related people by the class node (); valid without a row
- ux-an15 "Kayla" (Our people): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (agent): related trade by score (people 0.09, production 0.14, trade 0.75); valid without a row
- ux-as08 "time clock" (Shop equipment): related production by the class node (); unwanted
- ux-at03 "break room coffee maker" (Shop equipment): related production by the class node (); unwanted
- ux-au13 "new mats" (Shop equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (19):

- marker-5: created dbo_Maintenance 3, no node named: unattached
- ux-m01: updated dbo_Work_Center INSPECT-2, named i15: filed on i15 "In-process inspection, gage bench" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i59: filed on i59 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i55: filed on i55 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i64: filed on i64 "HILL set" (not a row the node is tied to)
- ux-z05: updated dbo_Work_Center SHIPPING, named i17: filed on i17 "Shipping and receiving dock" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i66: filed on i66 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i68: filed on i68 "beeper replacement" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i71: filed on i71 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i9: filed on i9 "CNC 2" (the row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 3, named i72: filed on i72 "replacement bearing" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 4, named i38: filed on i38 "4140 bar 1.25 in" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i5: filed on i5 "Exatron" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, no node named: unattached
- ux-ag03: updated dbo_Job 3260410, no node named: unattached
- ux-aj02: updated dbo_Job 3260357, no node named: unattached
- ux-aj09: created dbo_Maintenance 7, named i83: filed on i83 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i85: filed on i85 "first floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 5, named i97: filed on i97 "three saw blades" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (4):

- created production dbo_Maintenance 3 {"Description":"Swapped the Hyd-Mech band saw blade; old blade sent back to Breskund for resharpening","Equipment":"SAW-
- created trade dbo_Sales_Order 51042 {"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"}
- updated production dbo_Job 3260410 {"Sales_Order":51042}
- updated production dbo_Job 3260357 {"Promised_Date":"2026-12-12"}

New nodes with a likely relationship the caller never came back for (66):

- "Aetrium" (Customers, from undefined; has a row)
- "Brightline Medical" (Customers, from undefined; has a row)
- "BSE" (Customers, from undefined; has a row)
- "Cohu" (Customers, from undefined; has a row)
- "Montana Instruments" (Customers, from undefined; has a row)
- "Toro" (Customers, from undefined; has a row)
- "CNC 1" (Stations, from undefined; has a row)
- "CNC 3" (Stations, from undefined; has a row)
- "CNC 4" (Stations, from undefined; has a row)
- "CNC 5" (Stations, from undefined; has a row)
- "Deburr bench" (Stations, from undefined; has a row)
- "Final inspection" (Stations, from undefined; has a row)
- "Hyd-Mech band saw" (Stations, from undefined; has a row)
- "Alexander Ruiz" (Our people, from undefined; has a row)
- "John Fraley" (Our people, from undefined; has a row)
- "Karl Moberg" (Our people, from undefined; has a row)
- "Brian Lowe" (Our people, from undefined; has a row)
- "Lucas Petit" (Our people, from undefined; has a row)
- "Diep Nguyen" (Our people, from undefined; has a row)
- "Tomas Reyes" (Our people, from undefined; has a row)
- "Marisol Vega" (Our people, from undefined; has a row)
- "Blaser" (Vendors, from undefined; has a row)
- "Hangsterfer's" (Vendors, from undefined; has a row)
- "HILL" (Vendors, from undefined; has a row)
- "Hyd-Mech" (Vendors, from undefined; has a row)
- "John Henry Foster" (Vendors, from undefined; has a row)
- "Master Fluid" (Vendors, from undefined; has a row)
- "Metal Supply Co" (Vendors, from undefined; has a row)
- "Staffmark" (Vendors, from undefined; has a row)
- "FL-HYSTER" (Shop equipment, from undefined; has a row)
- "FL-TOYOTA" (Shop equipment, from undefined; has a row)
- "GAGE-PIN-OLD" (Shop equipment, from undefined; has a row)
- "SAW-BLADE" (Shop equipment, from undefined; has a row)
- "6061 aluminum bar 2 in" (Stock we buy, from undefined; has a row)
- "Titanium bar 1 in (Brightline)" (Stock we buy, from undefined; has a row)
- "AET-BRG-HSG" (Parts, from undefined; has a row)
- "BL-BLANK-100" (Parts, from undefined; has a row)
- "COH-SKT-220" (Parts, from undefined; has a row)
- "EPP-D98-1-A" (Parts, from undefined; has a row)
- "EPP-D98-2-B" (Parts, from undefined; has a row)
- "TORO-SHAFT-7" (Parts, from undefined; has a row)
- "Kvouskirk Metals" (Vendors, from marker-3; valid without a row)
- "Traernax Lindqvist" (Our people, from marker-4; valid without a row)
- "Grazzalt" (Our people, from marker-4; valid without a row)
- "Breskund" (Vendors, from marker-5; valid without a row)
- "Glioxiomb Instruments" (Customers, from marker-6; valid without a row)
- "Darrin S." (Our people, from ux-note 14; valid without a row)
- "break room fridge" (Shop equipment, from ux-t01; unwanted)
- "ux-z03" (Shop equipment, from ux-v02; unwanted)
- "PO 4471" (Customer orders, from ux-w11; has a row)
- "3260357" (Jobs, from ux-z01; has a row)
- "Rack C" (Shop equipment, from ux-ac13; unwanted)
- "C1" (Shop equipment, from ux-ac13; unwanted)
- "C2" (Shop equipment, from ux-ac13; unwanted)
- "Exatron burr problem" (Problems, from ux-af04; unwanted)
- "3260410" (Jobs, from ux-ag03; has a row)
- "Saturday overtime time and a half" (Time worked, from ux-ai06; unlabelled)
- "3260455" (Jobs, from ux-al04; has a row)
- "Brightline's PO" (Customer orders, from ux-al04; has a row)
- "Andre" (Our people, from ux-am06; valid without a row)
- "Kayla" (Our people, from ux-an15; valid without a row)
- "Corvane Medical" (agent, from ux-aq12; valid without a row)
- "time clock" (Shop equipment, from ux-as08; unwanted)
- "break room coffee maker" (Shop equipment, from ux-at03; unwanted)
- "coffee maker broken" (Problems, from ux-at03; unlabelled)
- "new mats" (Shop equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper inoperative; forklift backed up silently (near miss at dock, nobody hurt). Beeper tagged out until replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed: worn spindle bearing (grinding at low RPM), not the warm-up routine. Replacement bearing ordered from the machine builder, about 10 days out; run at reduced speed until replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 5: {"Purchase_Order":5,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until the gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51042
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech band saw blade; old blade sent back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gage set on INSPECT-2 retired; new HILL pin gage set in use from 2026-11-08","Status":"Closed"}
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Thanksgiving closure Thu-Fri (2026-11-26 to 2026-11-27): shipping pickups moved to Wednesday"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing - run at reduced speed until replacement bearing installed (about 10 days out)"
- ux-ab02: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"","Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder; ETA about 10 days out (about 2026-11-20)","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"METALSUP","Description":"4140 bar 1.25 in (4140-BAR-1.25) for Exatron job 3260357 repeat order - buy before Dec 1 price increase","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (5):

- graph_list_instances {"class":"Stations"} -> the class Stations is not among this note's candidate classes
- graph_relate {"a":"i59","b":"i62","dependency":"i59 depends on i62","how":"is to be run after"} -> \
- graph_relate {"a":"i2","b":"i79","dependency":"a depends on b","how":"holds the unit price through Q2 if we deliver"} -> i2 and i79 are already related in this note
- graph_relate {"dependency":"none","how":"like diep pay rate is a shop pay decision made by the same people","b":"i69","a":"i80"} -> give \
- graph_relate {"a":"i5","b":"i45","dependency":"i5 depends on i45","how":"moved the floater due date for"} -> \

Caller calls refused (14):

- trade_create_record {"node":"i50","entity":"dbo_Vendor","data":{"Vendor":"KVOUSKIRK","Name":"Kvouskirk Metals","Status":"Active","Supplies":"bar stock","Terms":"Net 30"}} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"data":{"Customer":"GLIOXIOMB","Name":"Glioxiomb Instruments","Status":"Credit Hold"},"entity":"dbo_Customer","node":"i54"} -> Permission denied for create on entity \u0027dbo_Customer\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Near miss at the dock: forklift backed up without the backup beeper working. Nobody hurt. Beeper tagged out until maintenance replaces it.","Equip -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i23"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder; ETA about 10 days out (about 2026-11-20)","Order_Date":"2026-11-10","Stat -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i5"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"C1"},"node":"i40","keys":{"Material":"TI-BAR-1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- people_read_records {"entity":"dbo_Employee","filter":"contains(last_name, 'Reyes')"} -> Could not find a property named \u0027last_name\u0027 on type \u0027default_namespace.dbo_Employee.dbo.Employee\u0027.
- people_read_records {"entity":"dbo_Employee","filter":"contains(Last_Name, 'Reyes')"} -> $filter query parameter is not well formed.
- production_update_record {"fields":{"Location":"Rack C1"},"entity":"dbo_Material","node":"i39","keys":{"Material":"AL-6061-BAR-2"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"Rack C2"},"node":"i40"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_read_records {"entity":"dbo_Job","filter":"Customer eq 'EXATRON'","first":20,"after":"0"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Slow leak in front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"node":"i83"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## full-on-2

New nodes made with no search for that name before it (6):

- ux-z04: "the new HILL set" (searched for "pin")
- ux-ac13: "C1" (searched for "rack", "titanium", "aluminum", "Brightline")
- ux-ac13: "C2" (searched for "rack", "titanium", "aluminum", "Brightline")
- ux-af04: "No plans for layoffs" (searched for "Exatron burr problem", "Exatron", "burr")
- ux-al04: "Brightline's PO" (searched for "3260455", "blanks")
- ux-aq12: "new customer meeting" (searched for "Corvane Medical", "Corvane")

Expected links to an existing node, (a), not linked (2):

- ux-ag03: mssql:dbo_Customer:EXATRON (existing i5 "EXATRON"): not linked
- ux-aw10: mssql:dbo_Employee:NGUD (existing i23 "Diep"): not linked

Expected links to an existing node, (b), not linked (2):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i39 "6061 aluminum bar 2 in"): not linked; searches: "rack", "titanium", "aluminum", "Brightline"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i29 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade"

Expected links to an existing node, (c), not linked (2):

- ux-ak03: mssql:dbo_Customer:EXATRON (existing i5 "EXATRON"): not linked; searches: none
- ux-am02: mssql:dbo_Job:3260455 (existing i84 "3260455"): not linked; searches: "brightline", "blank"

Where the recurring names landed (16):

- "CNC 1" under Stations (has a row)
- "CNC 2" under Stations (has a row)
- "CNC 2 warm-up problem" under Maintenance work (has a row)
- "Rack C" under Shop equipment (unwanted)
- "C1" under Shop equipment (unwanted)
- "C2" under Shop equipment (unwanted)
- "Exatron burr problem" under Problems (unwanted)
- "brightline price hold" under commitment (unwanted)
- "tomas injury" under Problems (unwanted)
- "exatron price increase" under Decisions (unlabelled)
- "Kayla" under Our people (valid without a row)
- "Kayla forklift certification" under commitment (unlabelled)
- "Kayla's temp assignment" under commitment (unlabelled)
- "Corvane Medical" under Companies we deal with (valid without a row)
- "Kayla accepted the permanent job" under action (unlabelled)
- "diep lifting limit" under Problems (unlabelled)

Re-flagged nodes (2):

- ux-ae15 "coolant concentration" (Problems): none by score; true no row
- ux-al04 "brightline price hold" (commitment): trade by score; true no row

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

Links to a seeded node the key does not expect (23):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- marker-5: "Hyd-Mech band saw" (work_center:saw)
- marker-6: "Montana Instruments" (customer:montana)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-aa05: "Shipping and receiving dock" (work_center:shipping)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj09: "FL-TOYOTA" (equipment:fl-toyota)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "Hyd-Mech band saw" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-an15: "FL-TOYOTA" (equipment:fl-toyota)

The right node's rank in both orders, every search that gathered it (58):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "COPPERHEAD" (2 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "gauge" (2 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260356: search "3260356" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in Stations (5 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" in Shop equipment (1 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (1 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Stations (6 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Stations (6 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2 warm-up problem" (8 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (6 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium" (2 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (2 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Stations (5 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (2 matches): plain rank 2, jev rank -; linked
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" in Stations (2 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron" (4 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in Stations (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (3 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (3 matches): plain rank 3, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (2 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Stations (5 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 3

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

Nodes with a row that are not under an accepted class (54):

- "Aetrium" is under Customers; its row customer:aetrium wants Customer
- "Brightline Medical" is under Customers; its row customer:brightline wants Customer
- "BSE" is under Customers; its row customer:bse wants Customer
- "Cohu" is under Customers; its row customer:cohu-ca wants Customer
- "Exatron" is under Customers; its row customer:exatron wants Customer
- "Montana Instruments" is under Customers; its row customer:montana wants Customer
- "Toro" is under Customers; its row customer:toro wants Customer
- "CNC 1" is under Stations; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under Stations; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under Stations; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under Stations; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under Stations; its row work_center:cnc 5 wants Work Center
- "Deburr bench" is under Stations; its row work_center:deburr wants Work Center
- "Final inspection" is under Stations; its row work_center:final insp wants Work Center
- "In-process inspection, gage bench" is under Stations; its row work_center:inspect-2 wants Work Center
- "Hyd-Mech band saw" is under Stations; its row work_center:saw wants Work Center
- "Shipping and receiving dock" is under Stations; its row work_center:shipping wants Work Center
- "Alexander Ruiz" is under Our people; its row employee:alexr wants Employee
- "John Fraley" is under Our people; its row employee:fraj wants Employee
- "Karl Moberg" is under Our people; its row employee:karlm wants Employee
- "Brian Lowe" is under Our people; its row employee:lowb wants Employee
- "Lucas Petit" is under Our people; its row employee:lucasp wants Employee
- "Diep Nguyen" is under Our people; its row employee:ngud wants Employee
- "Tomas Reyes" is under Our people; its row employee:reyt wants Employee
- "Marisol Vega" is under Our people; its row employee:vegm wants Employee
- "Blaser" is under Vendors; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under Vendors; its row vendor:hangster wants Vendor
- "HILL" is under Vendors; its row vendor:hill wants Vendor
- "Hyd-Mech" is under Vendors; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under Vendors; its row vendor:johnh wants Vendor
- "Master Fluid" is under Vendors; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under Vendors; its row vendor:metalsup wants Vendor
- "Staffmark" is under Vendors; its row vendor:staffmrk wants Vendor
- "FL-HYSTER" is under Shop equipment; its row equipment:fl-hyster wants Equipment
- "FL-TOYOTA" is under Shop equipment; its row equipment:fl-toyota wants Equipment
- "GAGE-PIN-OLD" is under Shop equipment; its row equipment:gage-pin-old wants Equipment
- "SAW-BLADE" is under Shop equipment; its row equipment:saw-blade wants Equipment
- "4140 bar 1.25 in" is under Stock we buy; its row material:4140-bar-1.25 wants Material
- "6061 aluminum bar 2 in" is under Stock we buy; its row material:al-6061-bar-2 wants Material
- "Titanium bar 1 in (Brightline)" is under Stock we buy; its row material:ti-bar-1 wants Material
- "AET-BRG-HSG" is under Parts; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under Parts; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under Parts; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under Parts; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under Parts; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under Parts; its row material:toro-shaft-7 wants Material
- "3260356" is under Jobs; its row job:3260356 wants Job
- "3260372" is under Jobs; its row job:3260372 wants Job
- "PO 4471" is under Customer orders; its row sales_order:51007 wants Sales Order
- "3260357" is under Jobs; its row job:3260357 wants Job
- "CNC 2 warm-up problem" is under Maintenance work; its row maintenance:1 wants Maintenance Issue
- "3260410" is under Jobs; its row job:3260410 wants Job
- "Brightline's PO" is under Customer orders; its row sales_order:51036 wants Sales Order
- "3260455" is under Jobs; its row job:3260455 wants Job

Notes where the worker made no call (1):

- ux-ak03

Nodes by class: agent 1, commitment 3, event 4, resource 1, decision 1, action 3, Our people 13, Companies we deal with 1, Customers 7, Vendors 10, Stations 10, Shop equipment 10, Material and parts 0, Stock we buy 3, Parts 6, Jobs 5, Customer orders 2, Purchases 2, Maintenance work 1, Work done 0, Job steps 0, Time worked 0, Problems 8, Decisions 11.

The class tree full-on-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - Our people: 13
    - Companies we deal with: 1
        - Customers: 7
        - Vendors: 10
- commitment: 3
    - Jobs: 5
    - Customer orders: 2
    - Purchases: 2
    - Maintenance work: 1
- event: 4
    - decision: 1
        - Decisions: 11
    - action: 3
    - Work done: 0
        - Job steps: 0
        - Time worked: 0
    - Problems: 8
- resource: 1
    - Stations: 10
    - Shop equipment: 10
    - Material and parts: 0
        - Stock we buy: 3
        - Parts: 6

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

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (79):

- marker-4: "Grazzalt" [covers setups on] "CNC 3"; "Grazzalt" depends on "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5"; "Grazzalt" depends on "CNC 5" -> not judged
- marker-5: "SAW-BLADE" [is the blade on] "Hyd-Mech band saw" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-5: "SAW-BLADE" [goes back to for resharpening] "Breskund"; "SAW-BLADE" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a run of part] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [is backed up at] "In-process inspection, gage bench" -> not judged
- ux-note 14: "Exatron" [wants the next batch of earlier] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "In-process inspection, gage bench" [is down until the recalibration of] "GAGE-PIN-OLD"; "In-process inspection, gage bench" depends on "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "EPP-D98-1-A" [is held up by] "In-process inspection, gage bench"; "EPP-D98-1-A" depends on "In-process inspection, gage bench" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [is held up by] "In-process inspection, gage bench"; "EPP-D98-2-B" depends on "In-process inspection, gage bench" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-1-A" [is a part for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is a socket made for] "Cohu"; "Cohu" depends on "COH-SKT-220" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-w05: "Lucas Petit" [is working overtime Saturday to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas Petit" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is an order from] "Toro" -> not judged
- ux-w11: "PO 4471" [is being moved ahead of] "BSE"; "PO 4471" depends on "BSE" -> not judged
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260356" [is a job for] "Exatron" -> not judged
- ux-z01: "3260356" [shipped, not waiting on] "Final inspection" -> not judged
- ux-z01: "3260357" [is waiting on] "Final inspection"; "3260357" depends on "Final inspection" -> not judged
- ux-z01: "3260357" [is a job for] "Exatron" -> not judged
- ux-z04: "the new HILL set" [is the set from] "HILL" -> not judged
- ux-z04: "In-process inspection, gage bench" [now uses] "the new HILL set" -> not judged
- ux-z04: "GAGE-PIN-OLD" [is retired from] "In-process inspection, gage bench" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z05: "thanksgiving closure" [closes the plant, moving shipping pickups earlier at] "Shipping and receiving dock"; "thanksgiving closure" depends on "Shipping and receiving dock" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [happened at] "Shipping and receiving dock" -> not judged
- ux-aa07: "Diep pay rate" [sets the starting pay rate for] "Diep Nguyen" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is fixed by] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing" -> not judged
- ux-ab05: "3260357" [is a repeat order from] "Exatron" -> not judged
- ux-ab06: "Posted two second-shift CNC operator openings" [was posted to cover the gap that left] "CNC 3" -> not judged
- ux-ab06: "Posted two second-shift CNC operator openings" [names] "Diep Nguyen" -> not judged
- ux-ac13: "C1" [is one of the two racks split from] "Rack C" -> not judged
- ux-ac13: "C2" [is one of the two racks split from] "Rack C" -> not judged
- ux-ac13: "Titanium bar 1 in (Brightline)" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas can run setups on his own" [was made by] "Diep Nguyen" -> not judged
- ux-ad03: "Tomas can run setups on his own" [settles that] "Tomas Reyes" -> not judged
- ux-ad03: "Tomas can run setups on his own" [settles who runs setups on] "CNC 3" -> not judged
- ux-ad15: "C1" [holds] "6061 aluminum bar 2 in" -> not judged
- ux-ad15: "C2" [holds] "Titanium bar 1 in (Brightline)" -> not judged
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron" -> not judged
- ux-ag03: "3260410" [is an order for 500] "EPP-D98-2-B" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron" -> not judged
- ux-ai04: "brightline price hold" [holds the unit price of] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-ai04: "brightline price hold" [is a promise from] "Brightline Medical" -> not judged
- ux-aj02: "floater due date moved" [is a decision by] "Exatron" -> not judged
- ux-aj02: "floater due date moved" [moves the due date for] "EPP-D98-2-B" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aj10: "Tomas passed his 90-day review early" [names] "Tomas Reyes" -> not judged
- ux-al04: "Brightline's PO" [is an order from] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is an order for] "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [is the PO for] "3260455" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline Medical" -> not judged
- ux-am02: "BL-BLANK-100" [are the blanks sold to] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "end Andre's assignment Friday" [ends the assignment of] "Andre"; "end Andre's assignment Friday" depends on "Andre" -> not judged
- ux-am06: "Andre" [is placed by] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is an injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is assigned to this week] "Deburr bench" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week instead of] "Hyd-Mech band saw" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [is a price for] "Exatron" -> not judged
- ux-an15: "Kayla forklift certification" [is a certification Kayla wants] "Kayla" -> not judged
- ux-ao04: "Kayla's temp assignment" [is a temp assignment for] "Kayla" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "saw blades ordered" [is an order for] "Hyd-Mech band saw" -> not judged
- ux-aq10: "layoff plan" [is a layoff plan for] "Exatron" -> not judged
- ux-aq12: "new customer meeting" [is a meeting with] "Corvane Medical" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "coffee maker" -> not judged
- ux-au04: "Kayla accepted the permanent job" [names] "Kayla" -> not judged
- ux-au04: "Kayla's temp assignment" [is superseded by] "Kayla accepted the permanent job" -> not judged
- ux-av06: "owner retiring" [is a plan to sell] "the shop" -> not judged
- ux-aw10: "diep lifting limit" [restricts lifting by] "Diep Nguyen" -> not judged

Phrases used (62):

- is a job for (6)
- is a problem on (4)
- names (3)
- covers setups on (2)
- is held up by (2)
- is an order from (2)
- is one of the two racks split from (2)
- holds (2)
- is an order for (2)
- quoted cheaper than (2)
- is the blade on (1)
- goes back to for resharpening (1)
- is a run of part (1)
- is backed up at (1)
- wants the next batch of earlier (1)
- is checking material for (1)
- is down until the recalibration of (1)
- is a part for (1)
- is a socket made for (1)
- is working overtime saturday to clear the backlog for (1)
- is being moved ahead of (1)
- invoiced (1)
- shipped, not waiting on (1)
- is waiting on (1)
- is the set from (1)
- now uses (1)
- is retired from (1)
- closes the plant, moving shipping pickups earlier at (1)
- is a near miss on (1)
- happened at (1)
- sets the starting pay rate for (1)
- covers shipping sign-off for (1)
- is fixed by (1)
- is a repeat order from (1)
- was posted to cover the gap that left (1)
- is stored in (1)
- was made by (1)
- settles that (1)
- settles who runs setups on (1)
- is a problem for (1)
- is an order for 500 (1)
- holds the unit price of (1)
- is a promise from (1)
- is a decision by (1)
- moves the due date for (1)
- is the po for (1)
- are the blanks sold to (1)
- ends the assignment of (1)
- is placed by (1)
- is an injury to (1)
- is assigned to this week (1)
- is off this week instead of (1)
- raises the price of (1)
- is a price for (1)
- is a certification kayla wants (1)
- is a temp assignment for (1)
- is running (1)
- is a layoff plan for (1)
- is a meeting with (1)
- is superseded by (1)
- is a plan to sell (1)
- restricts lifting by (1)

Dependencies (16):

- marker-4: "Grazzalt" [covers setups on] "CNC 3"; "Grazzalt" depends on "CNC 3"
- marker-4: "Grazzalt" [covers setups on] "CNC 5"; "Grazzalt" depends on "CNC 5"
- marker-5: "SAW-BLADE" [goes back to for resharpening] "Breskund"; "SAW-BLADE" depends on "Breskund"
- ux-note 14: "Exatron" [wants the next batch of earlier] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "Exatron"
- ux-m01: "In-process inspection, gage bench" [is down until the recalibration of] "GAGE-PIN-OLD"; "In-process inspection, gage bench" depends on "GAGE-PIN-OLD"
- ux-m01: "EPP-D98-1-A" [is held up by] "In-process inspection, gage bench"; "EPP-D98-1-A" depends on "In-process inspection, gage bench"
- ux-m01: "EPP-D98-2-B" [is held up by] "In-process inspection, gage bench"; "EPP-D98-2-B" depends on "In-process inspection, gage bench"
- ux-t07: "COH-SKT-220" [is a socket made for] "Cohu"; "Cohu" depends on "COH-SKT-220"
- ux-w05: "Lucas Petit" [is working overtime Saturday to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas Petit"
- ux-w11: "PO 4471" [is being moved ahead of] "BSE"; "PO 4471" depends on "BSE"
- ux-z01: "3260357" [is waiting on] "Final inspection"; "3260357" depends on "Final inspection"
- ux-z05: "thanksgiving closure" [closes the plant, moving shipping pickups earlier at] "Shipping and receiving dock"; "thanksgiving closure" depends on "Shipping and receiving dock"
- ux-ab02: "CNC 2 warm-up problem" [is fixed by] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing"
- ux-ai04: "brightline price hold" [holds the unit price of] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-am06: "end Andre's assignment Friday" [ends the assignment of] "Andre"; "end Andre's assignment Friday" depends on "Andre"
- ux-am06: "Andre" [is placed by] "Staffmark"; "Andre" depends on "Staffmark"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (4):

- ux-m01: "EPP-D98-1-A" [is held up by] "In-process inspection, gage bench"; "EPP-D98-1-A" depends on "In-process inspection, gage bench" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [is held up by] "In-process inspection, gage bench"; "EPP-D98-2-B" depends on "In-process inspection, gage bench" (no column and no table joins material and work_center)
- ux-w05: "Lucas Petit" [is working overtime Saturday to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas Petit" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (5):

- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is assigned to this week] "Deburr bench" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week instead of] "Hyd-Mech band saw" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (13):

- ux-z05: "thanksgiving closure" [closes the plant, moving shipping pickups earlier at] "Shipping and receiving dock"; "thanksgiving closure" depends on "Shipping and receiving dock"
- ux-ab02: "CNC 2 warm-up problem" [is fixed by] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing"
- ux-ac13: "C1" [is one of the two racks split from] "Rack C"
- ux-ac13: "C2" [is one of the two racks split from] "Rack C"
- ux-ac13: "Titanium bar 1 in (Brightline)" [is stored in] "C1"
- ux-ad15: "C1" [holds] "6061 aluminum bar 2 in"
- ux-ad15: "C2" [holds] "Titanium bar 1 in (Brightline)"
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron"
- ux-ai04: "brightline price hold" [holds the unit price of] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-ai04: "brightline price hold" [is a promise from] "Brightline Medical"
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA"
- ux-am12: "tomas injury" [is an injury to] "Tomas Reyes"
- ux-at03: "coffee maker broken" [is a problem on] "coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (16):

- marker-5: created dbo_Maintenance 3, filed on "SAW-BLADE" (Shop equipment): no node stands for that row [ANOTHER CLASS]
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Jobs): no node stands for that row [ANOTHER CLASS]
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Jobs): no node stands for that row [ANOTHER CLASS]
- ux-z04: updated dbo_Work_Center INSPECT-2, filed on "In-process inspection, gage bench" (Stations): the node's own row
- ux-z04: updated dbo_Maintenance 4, filed on "GAGE-PIN-OLD" (Shop equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (Problems): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "forklift near miss" (Problems): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (Maintenance work): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (Maintenance work): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "Exatron" (Customers): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140 bar 1.25 in" (Stock we buy): no node stands for that row [ANOTHER CLASS]
- ux-ag03: created dbo_Sales_Order 3260410, filed on "3260410" (Jobs): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (Parts): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "EPP-D98-2-B" (Parts): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Problems): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "saw blades ordered" (Purchases): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (9):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-w11: mssql:dbo_Sales_Order:51007 is named by "PO 4471" (likely trade)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (8):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ag03: mssql:dbo_Customer:EXATRON
- ux-ak03: mssql:dbo_Customer:EXATRON
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aw10: mssql:dbo_Employee:NGUD

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "Hyd-Mech band saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (14):

- "Trirniox" (Decisions): Trirniox
- "break room fridge" (Shop equipment): break room fridge
- "holiday party" (event): holiday party
- "thanksgiving closure" (event): the note's own event
- "Replacement bearing" (Purchases): the spindle bearing
- "Rack C" (Shop equipment): rack C
- "C1" (Shop equipment): rack C1
- "C2" (Shop equipment): rack C2
- "Exatron burr problem" (Problems): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Problems): the note's own event
- "tomas injury" (Problems): the note's own event
- "holiday schedule" (Decisions): holiday schedule
- "coffee maker" (Shop equipment): coffee maker

Unlabelled nodes (24):

- "late cryo-optic parts" (Problems, from ux-t22)
- "coolant concentration" (Problems, from ux-aa03)
- "forklift near miss" (Problems, from ux-aa05)
- "Diep pay rate" (Decisions, from ux-aa07)
- "Posted two second-shift CNC operator openings" (action, from ux-ab06)
- "Thursday meeting" (event, from ux-ab11)
- "Tomas can run setups on his own" (Decisions, from ux-ad03)
- "No plans for layoffs" (Decisions, from ux-af04)
- "overtime pay rate" (Decisions, from ux-ai06)
- "floater due date moved" (Decisions, from ux-aj02)
- "Tomas passed his 90-day review early" (action, from ux-aj10)
- "payroll biweekly" (Decisions, from ux-ak06)
- "end Andre's assignment Friday" (Decisions, from ux-am06)
- "exatron price increase" (Decisions, from ux-an02)
- "Kayla forklift certification" (commitment, from ux-an15)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "saw blades ordered" (Purchases, from ux-aq07)
- "layoff plan" (Decisions, from ux-aq10)
- "new customer meeting" (event, from ux-aq12)
- "coffee maker broken" (Problems, from ux-at03)
- "Kayla accepted the permanent job" (action, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "the shop" (resource, from ux-av06)
- "diep lifting limit" (Problems, from ux-aw10)

Valid nodes without a row (10):

- "Vrothaerk Machining" (agent; no relationship to an oracle)
- "Kvouskirk Metals" (Vendors; likely trade)
- "Traernax Lindqvist" (Our people; likely people)
- "Grazzalt" (Our people; likely people)
- "Breskund" (Vendors; likely trade)
- "Darrin S." (Our people; likely people)
- "the new HILL set" (Shop equipment; likely production)
- "Andre" (Our people; likely people)
- "Kayla" (Our people; likely people)
- "Corvane Medical" (Companies we deal with; likely trade)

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

Nodes that have a row and sit under another class (6):

- "3260356" is an instance of Jobs; its row job:3260356 is of Job
- "3260372" is an instance of Jobs; its row job:3260372 is of Job
- "3260357" is an instance of Jobs; its row job:3260357 is of Job
- "CNC 2 warm-up problem" is an instance of Maintenance work; its row maintenance:1 is of Maintenance Issue
- "3260410" is an instance of Jobs; its row job:3260410 is of Job
- "3260455" is an instance of Jobs; its row job:3260455 is of Job

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (17):

- marker-3 "Kvouskirk Metals" (Vendors): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (Our people): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (Our people): related people by the class node (); valid without a row
- marker-5 "Breskund" (Vendors): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (Our people): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (Shop equipment): related production by the class node (); unwanted
- ux-z04 "the new HILL set" (Shop equipment): related production by the class node (); valid without a row
- ux-ab02 "Replacement bearing" (Purchases): related trade by the class node (); unwanted
- ux-ac13 "Rack C" (Shop equipment): related production by the class node (); unwanted
- ux-ac13 "C1" (Shop equipment): related production by the class node (); unwanted
- ux-ac13 "C2" (Shop equipment): related production by the class node (); unwanted
- ux-af04 "Exatron burr problem" (Problems): related production by score (production 0.63, people 0.05, trade 0.04); unwanted
- ux-aj09 "forklift tire leak" (Problems): related production by score (people 0.03, production 0.88, trade 0.04); unwanted
- ux-am06 "Andre" (Our people): related people by the class node (); valid without a row
- ux-an15 "Kayla" (Our people): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (Companies we deal with): related trade by the class node (); valid without a row
- ux-at03 "coffee maker" (Shop equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (20):

- marker-5: created dbo_Maintenance 3, named i37: filed on i37 "SAW-BLADE" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, no node named: filed by key on i15 "In-process inspection, gage bench"
- ux-m01: created dbo_Maintenance 4, no node named: unattached
- ux-t06: updated dbo_Job 3260372, named i57: filed on i57 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i53: filed on i53 "3260356" (not a row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, named i15: filed on i15 "In-process inspection, gage bench" (the row the node is tied to)
- ux-z04: updated dbo_Maintenance 4, named i36: filed on i36 "GAGE-PIN-OLD" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i63: filed on i63 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i64: filed on i64 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i66: filed on i66 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i66: filed on i66 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i5: filed on i5 "Exatron" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i38: filed on i38 "4140 bar 1.25 in" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 3260410, named i76: filed on i76 "3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i45: filed on i45 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i45: filed on i45 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i80: filed on i80 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: unattached
- ux-aq07: created dbo_Purchase_Order 4, named i92: filed on i92 "saw blades ordered" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, no node named: unattached

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (3):

- created production dbo_Maintenance 4 {"Description":"INSPECT-2 gage bench down until GAGE-PIN-OLD (pin gage set) is recalibrated; per Lucas Petit.","Equipmen
- updated production dbo_Job 3260357 {"Shipped_Quantity":250}
- created production dbo_Maintenance 8 {"Description":"Break room coffee maker quit again","Opened":"2026-11-26","Status":"Open"}

New nodes with a likely relationship the caller never came back for (62):

- "Aetrium" (Customers, from undefined; has a row)
- "Brightline Medical" (Customers, from undefined; has a row)
- "BSE" (Customers, from undefined; has a row)
- "Cohu" (Customers, from undefined; has a row)
- "Montana Instruments" (Customers, from undefined; has a row)
- "Toro" (Customers, from undefined; has a row)
- "CNC 1" (Stations, from undefined; has a row)
- "CNC 2" (Stations, from undefined; has a row)
- "CNC 3" (Stations, from undefined; has a row)
- "CNC 4" (Stations, from undefined; has a row)
- "CNC 5" (Stations, from undefined; has a row)
- "Deburr bench" (Stations, from undefined; has a row)
- "Final inspection" (Stations, from undefined; has a row)
- "Hyd-Mech band saw" (Stations, from undefined; has a row)
- "Shipping and receiving dock" (Stations, from undefined; has a row)
- "Alexander Ruiz" (Our people, from undefined; has a row)
- "John Fraley" (Our people, from undefined; has a row)
- "Karl Moberg" (Our people, from undefined; has a row)
- "Brian Lowe" (Our people, from undefined; has a row)
- "Lucas Petit" (Our people, from undefined; has a row)
- "Diep Nguyen" (Our people, from undefined; has a row)
- "Tomas Reyes" (Our people, from undefined; has a row)
- "Marisol Vega" (Our people, from undefined; has a row)
- "Blaser" (Vendors, from undefined; has a row)
- "Hangsterfer's" (Vendors, from undefined; has a row)
- "HILL" (Vendors, from undefined; has a row)
- "Hyd-Mech" (Vendors, from undefined; has a row)
- "John Henry Foster" (Vendors, from undefined; has a row)
- "Master Fluid" (Vendors, from undefined; has a row)
- "Metal Supply Co" (Vendors, from undefined; has a row)
- "Staffmark" (Vendors, from undefined; has a row)
- "FL-HYSTER" (Shop equipment, from undefined; has a row)
- "FL-TOYOTA" (Shop equipment, from undefined; has a row)
- "6061 aluminum bar 2 in" (Stock we buy, from undefined; has a row)
- "Titanium bar 1 in (Brightline)" (Stock we buy, from undefined; has a row)
- "AET-BRG-HSG" (Parts, from undefined; has a row)
- "BL-BLANK-100" (Parts, from undefined; has a row)
- "COH-SKT-220" (Parts, from undefined; has a row)
- "EPP-D98-1-A" (Parts, from undefined; has a row)
- "TORO-SHAFT-7" (Parts, from undefined; has a row)
- "Kvouskirk Metals" (Vendors, from marker-3; valid without a row)
- "Traernax Lindqvist" (Our people, from marker-4; valid without a row)
- "Grazzalt" (Our people, from marker-4; valid without a row)
- "Breskund" (Vendors, from marker-5; valid without a row)
- "Darrin S." (Our people, from ux-note 14; valid without a row)
- "break room fridge" (Shop equipment, from ux-t01; unwanted)
- "PO 4471" (Customer orders, from ux-w11; has a row)
- "3260357" (Jobs, from ux-z01; has a row)
- "the new HILL set" (Shop equipment, from ux-z04; valid without a row)
- "Replacement bearing" (Purchases, from ux-ab02; unwanted)
- "Rack C" (Shop equipment, from ux-ac13; unwanted)
- "C1" (Shop equipment, from ux-ac13; unwanted)
- "C2" (Shop equipment, from ux-ac13; unwanted)
- "Exatron burr problem" (Problems, from ux-af04; unwanted)
- "brightline price hold" (commitment, from ux-ai04; unwanted)
- "Brightline's PO" (Customer orders, from ux-al04; has a row)
- "3260455" (Jobs, from ux-al04; has a row)
- "Andre" (Our people, from ux-am06; valid without a row)
- "Kayla" (Our people, from ux-an15; valid without a row)
- "Corvane Medical" (Companies we deal with, from ux-aq12; valid without a row)
- "coffee maker" (Shop equipment, from ux-at03; unwanted)
- "coffee maker broken" (Problems, from ux-at03; unlabelled)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target; topped up and rechecked at 7 percent","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper failed and was tagged out after a near miss (forklift backed up silently at the dock); replace the beeper.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing diagnosed (Diep Nguyen heard grinding at low RPM) — not the warm-up routine. Replacement bearing ordered from the machine builder 2026-11-10, ETA approx. 2026-11-20." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until GAGE-PIN-OLD (pin gage set) is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (10):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Blade swap: replaced the Hyd-Mech band saw blade; old blade goes back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-03","Description":"INSPECT-2 gage bench down until GAGE-PIN-OLD (pin gage set) is recalibrated; per Lucas Petit.","Status":"Open"}
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until GAGE-PIN-OLD (pin gage set) is recalibrated" -> "New HILL pin gage set in use from 2026-11-08; GAGE-PIN-OLD retired"
- ux-z04: updated Maintenance 4: Description "INSPECT-2 gage bench down until GAGE-PIN-OLD (pin gage set) is recalibrated; per Lucas Petit." -> "INSPECT-2 gage bench down until GAGE-PIN-OLD (pin gage set) is recalibrated; per Lucas Petit. Superseded 2026-11-08: GAGE-PIN-OLD retired; new HILL pin gage set in use.", Status "Open" -> "Closed"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for job 3260357 repeat order (1,200 pieces), buy before Dec 1 price increase","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ag03: created Sales_Order 3260410: {"Sales_Order":3260410,"Customer":"EXATRON","Customer_PO":"3260410","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire.","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (3):

- graph_relate {"a":"Vrothaerk Machining","b":"i47","dependency":"none","how":"is in early talks to buy"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i49","b":"Stock we buy","how":"supplies bar stock","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i100","b":"i100","dependency":"none","how":"is made by"} -> a node is not related to itself

Caller calls refused (16):

- trade_create_record {"data":{"Vendor":"KVOUSKIRK","Name":"Kvouskirk Metals","Supplies":"bar stock"},"node":"i49","entity":"dbo_Vendor"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- people_create_record {"data":{"First_Name":"Traernax","Last_Name":"Lindqvist","Status":"Active","Hire_Date":"2026-11-02","Pay_Rate":23.75,"Shift":"2nd"},"entity":"dbo_Employee"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- people_create_record {"data":{"First_Name":"Grazzalt","Last_Name":"","Status":"Active","Hire_Date":null,"Pay_Rate":null,"Shift":"2nd"},"entity":"dbo_Employee"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- trade_update_record {"entity":"dbo_Customer","keys":{"Customer":"MONTANA"},"fields":{"Status":"Credit Hold"},"node":"i6"} -> Permission denied for update on entity \u0027dbo_Customer\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"data":{"Description":"INSPECT-2 gage bench down until GAGE-PIN-OLD (pin gage set) is recalibrated; per Lucas Petit.","Equipment":"GAGE-PIN-OLD","Status":"Open","Work_Ce -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder; due in about 10 days (ETA ~2026-11-20)","Order_Date":"2026-11-10","Status -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i5"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"data":{},"entity":"dbo_Material","fields":{},"keys":{"Material":"TI-BAR-1"},"node":"i40"} -> At least one field must be provided
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"TI-BAR-1"},"node":"i40"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Status":"Open"},"entity":"dbo_Sales_Order","node":"i76"} -> Request validation failed: Invalid request body. Missing field in body: Sales_Order.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":3260410,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i76"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_create_record {"data":{"Description":"Slow leak in front left tire.","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i80"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_read_records {"after":"W3siRW50aXR5TmFtZSI6ImRib19TYWxlc19PcmRlciIsIkZpZWxkTmFtZSI6IlNhbGVzX09yZGVyIiwiRmllbGRWYWx1ZSI6MzI2MDQxMCwiRGlyZWN0aW9uIjoxfV0=","entity":"dbo_Sales_Order","fi -> Could not match order by column Sales_Order with a column in the pagination token with the same name and direction.
- trade_read_records {"after":"W3siRW50aXR5TmFtZSI6ImRib19TYWxlc19PcmRlciIsIkZpZWxkTmFtZSI6IlNhbGVzX09yZGVyIiwiRmllbGRWYWx1ZSI6NTM2NDAiRGlyZWN0aW9uIjowfV0=","entity":"dbo_Sales_Order","first" -> \u0027\u0022\u0027 is an invalid end of a number. Expected a delimiter. Path: $[0].FieldValue | LineNumber: 0 | BytePositionInLine: 77.\n   
- trade_create_record {"data":{"Description":"Three saw blades for the Hyd-Mech band saw","Status":"Open","Vendor":"HYDMECH"},"node":"i92","entity":"dbo_Purchase_Order"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_create_record {"data":{"Description":"Break room coffee maker quit again","Status":"Open"},"entity":"dbo_Maintenance"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## half-off-1

New nodes made with no search for that name before it (1):

- ux-ac13: "C2" (searched for "rack", "titanium bar", "Brightline", "Rack C", "C1")

Expected links to an existing node, (a), not linked (1):

- ux-ab06: mssql:dbo_Employee:NGUD (existing i25 "Diep"): not linked

Expected links to an existing node, (b), not linked (3):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i17 "6061 aluminum bar 2 in"): not linked; searches: "rack", "titanium bar", "Brightline", "Rack C", "C1"
- ux-ai04: mssql:dbo_Material:BL-BLANK-100 (existing i29 "Brightline blanks"): not linked; searches: "Brightline", "blanks", "blank"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i4 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade", "band saw machine"

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i74 "3260455"): not linked; searches: "Brightline", "blanks"

Where the recurring names landed (12):

- "CNC 1" under resource (has a row)
- "CNC 2" under resource (has a row)
- "Replacement bearing" under Purchase (unwanted)
- "Rack C" under resource (unwanted)
- "C1" under resource (unwanted)
- "C2" under resource (unwanted)
- "the Exatron burr problem" under event (unlabelled)
- "Brightline price hold" under commitment (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under Our people (valid without a row)
- "Kayla's temp assignment extended through January" under decision (unlabelled)
- "Corvane Medical" under Customer (valid without a row)

Re-flagged nodes (4):

- ux-m01 "inspect" (resource): production by score; true production
- ux-ad15 "C1" (resource): none by score; true no row
- ux-ad15 "C2" (resource): none by score; true no row
- ux-am15 "Tomas on light duty for two weeks" (decision): none by score; true no row

Worker's nodes with a row still unflagged at the end (1):

- "CNC 1" (resource; work_center:cnc 1)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (13):

- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (48):

- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in Company (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (3 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in resource (1 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in Customer (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" in Company (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260356: search "3260356" (1 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (5 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (3 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (2 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (3 matches): plain rank 3, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in resource (3 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blank" in Part (1 matches): plain rank 1, jev rank -
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-an02 mssql:dbo_Customer:EXATRON: search "exatron price" (3 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (4 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "lifting limit Diep" (3 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (3):

- graph_relate: 6
- graph_list_instances: 1
- graph_new_instance: 1

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (2):

- ux-note 13 "inspect" (resource): flagged none by score; true production; scores people 0.07, production 0.43, trade 0.1; evidence production 0, people 0, trade 0
- ux-aa03 "CNC 1" (resource): flagged none by score; true production; scores people 0.03, trade 0.11, production 0.4; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (27):

- "4140-BAR-1.25" is under Stock; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under Stock; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under Stock; its row material:ti-bar-1 wants Material
- "Alexander Ruiz" is under Our people; its row employee:alexr wants Employee
- "John Fraley" is under Our people; its row employee:fraj wants Employee
- "Karl Moberg" is under Our people; its row employee:karlm wants Employee
- "Brian Lowe" is under Our people; its row employee:lowb wants Employee
- "Lucas Petit" is under Our people; its row employee:lucasp wants Employee
- "Diep Nguyen" is under Our people; its row employee:ngdt wants Employee
- "Diep Nguyen" is under Our people; its row employee:ngud wants Employee
- "Tomas Reyes" is under Our people; its row employee:reyt wants Employee
- "Marisol Vega" is under Our people; its row employee:vegm wants Employee
- "AET-BRG-HSG" is under Part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under Part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under Part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under Part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under Part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under Part; its row material:toro-shaft-7 wants Material
- "Hyd-Mech blade" is under Material and parts; its row equipment:saw-blade wants Equipment
- "inspect" is under resource; its row work_center:inspect-2 wants Work Center
- "old pin gauge set" is under resource; its row equipment:gage-pin-old wants Equipment
- "CNC 1" is under resource; its row work_center:cnc 1 wants Work Center
- "Toyota forklift" is under resource; its row equipment:fl-toyota wants Equipment
- "CNC 2" is under resource; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under resource; its row work_center:cnc 3 wants Work Center
- "the deburr bench" is under resource; its row work_center:deburr wants Work Center
- "CNC 5" is under resource; its row work_center:cnc 5 wants Work Center

Notes where the worker made no call (2):

- marker-4
- ux-ab11

Nodes by class: agent 0, commitment 6, event 7, resource 18, decision 12, action 1, Our people 12, Company 1, Customer 9, Vendor 10, Material and parts 3, Stock 3, Part 6, Job 5, Purchase 1, Work done 0, Job step 0, Time worked 0.

The class tree half-off-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - Our people: 12
    - Company: 1
        - Customer: 9
        - Vendor: 10
- commitment: 6
    - Job: 5
    - Purchase: 1
- event: 7
    - decision: 12
    - action: 1
    - Work done: 0
        - Job step: 0
        - Time worked: 0
- resource: 18
    - Material and parts: 3
        - Stock: 3
        - Part: 6

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (10):

- Organization
- Employee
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

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (72):

- marker-5: "Hyd-Mech blade" [is sent to for resharpening] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a run of part] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [is delayed by a backlog at] "inspect"; "3260356" depends on "inspect" -> not judged
- ux-note 13: "Alexander Ruiz" [reported a backup at] "inspect" -> not judged
- ux-note 14: "Exatron" [wants a batch of earlier] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "Lucas Petit" [says it is down] "inspect" -> not judged
- ux-m01: "EPP-D98-1-A" [is waiting on] "inspect"; "EPP-D98-1-A" depends on "inspect" -> not judged
- ux-m01: "EPP-D98-2-B" [is waiting on] "inspect"; "EPP-D98-2-B" depends on "inspect" -> not judged
- ux-m01: "EPP-D98-1-A" [is a part for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "EPP-D98-2-B" [is a part for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is a part for] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "John Henry Foster" [quoted a price for] "quarterly compressor service" -> not judged
- ux-v02: "quarterly compressor service" [is service on] "compressor"; "quarterly compressor service" depends on "compressor" -> not judged
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron"; "Exatron" depends on "Lucas Petit" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a purchase order for] "Toro"; "PO 4471" depends on "Toro" -> not judged
- ux-w11: "PO 4471" [is to be moved ahead of] "BSE" -> not judged
- ux-z01: "3260357" [is waiting on FINAL INSP at] "inspect"; "3260357" depends on "inspect" -> not judged
- ux-z04: "old pin gauge set" [was the gauge set on] "inspect" -> not judged
- ux-z04: "new HILL set" [is the new gauge set on] "inspect" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "Toyota forklift" -> not judged
- ux-ab02: "CNC 2" [has a problem in its] "worn spindle bearing" -> not judged
- ux-ab02: "CNC 2" [awaits the replacement bearing in] "Replacement bearing" -> not judged
- ux-ab02: "worn spindle bearing" [is fixed by the replacement bearing in] "Replacement bearing" -> not judged
- ux-ab05: "Exatron" [placed the repeat order for] "3260357" -> not judged
- ux-ab06: "Replacement bearing" [covers the gap that left] "second shift hiring"; "Replacement bearing" depends on "second shift hiring" -> not judged
- ux-ab06: "second shift hiring" [is a problem on] "CNC 3"; "second shift hiring" depends on "CNC 3" -> not judged
- ux-ac13: "Rack C" [was split into] "C1" -> not judged
- ux-ac13: "Rack C" [was split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" -> not judged
- ux-ad03: "Tomas cleared for solo setups" [is a clearance made by] "Diep Nguyen" -> not judged
- ux-ad03: "Tomas cleared for solo setups" [grants solo setups to] "Tomas Reyes" -> not judged
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-af04: "layoff rumor" [is a rumor after] "the Exatron burr problem" -> not judged
- ux-af04: "the Exatron burr problem" [is a problem for] "Exatron" -> not judged
- ux-ag03: "3260410" [is a new order from] "Exatron" -> not judged
- ux-ag03: "3260410" [is an order for] "EPP-D98-2-B" -> not judged
- ux-ai04: "Brightline price hold" [is a price hold agreed with] "Brightline Medical"; "Brightline price hold" depends on "Brightline Medical" -> not judged
- ux-aj02: "floater due date moved to December 12" [moved the due date of] "EPP-D98-2-B" -> not judged
- ux-aj02: "floater due date moved to December 12" [is a schedule change agreed with] "Exatron" -> not judged
- ux-ak03: "first floaters shipped" [shipped 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment to] "Exatron" -> not judged
- ux-al04: "3260455" [is an order from] "Brightline Medical" -> not judged
- ux-al04: "3260455" [is an order for 2,000 blanks of] "BL-BLANK-100" -> not judged
- ux-am02: "BL-BLANK-100" [is made for] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is placed with us through] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quotes cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quotes cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "Tomas strained his back lifting a bundle" [is an injury to] "Tomas Reyes" -> not judged
- ux-am12: "Tomas on light duty for two weeks" [puts] "Tomas Reyes" -> not judged
- ux-am12: "Tomas on light duty for two weeks" [is the response to] "Tomas strained his back lifting a bundle"; "Tomas on light duty for two weeks" depends on "Tomas strained his back lifting a bundle" -> not judged
- ux-am15: "Tomas Reyes" [is on the bench this week at] "the deburr bench" -> not judged
- ux-am15: "the saw" [is off this week for] "Tomas Reyes" -> not judged
- ux-am15: "Tomas on light duty for two weeks" [puts on light duty at the deburr bench] "Tomas Reyes" -> not judged
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [is a price change for] "Exatron" -> not judged
- ux-an15: "Kayla" [wants to get] "forklift certification"; "Kayla" depends on "forklift certification" -> not judged
- ux-ao04: "Kayla's temp assignment extended through January" [extends the temp assignment of] "Kayla" -> not judged
- ux-aq01: "Diep Nguyen" [is running this afternoon] "CNC 5" -> not judged
- ux-aq07: "Replacement bearing" [is ordered from] "Hyd-Mech" -> not judged
- ux-aq07: "Hyd-Mech blade" [is a blade in] "Replacement bearing"; "Hyd-Mech blade" depends on "Replacement bearing" -> not judged
- ux-aq10: "layoff plan" [would follow an Exatron volume drop at] "Exatron" -> not judged
- ux-ar02: "20 sample parts" [is wanted by] "Corvane Medical"; "Corvane Medical" depends on "20 sample parts" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker" [is in the break room with] "fridge" -> not judged
- ux-au04: "Kayla" [accepted] "the permanent job" -> not judged
- ux-au13: "the new mats" [helps with work on] "CNC 3" -> not judged
- ux-aw10: "no lifting over 20 pounds for two weeks" [is a lifting limit for] "Diep Nguyen"; "no lifting over 20 pounds for two weeks" depends on "Diep Nguyen" -> not judged

Phrases used (65):

- is a part for (3)
- is a job for (2)
- is waiting on (2)
- was split into (2)
- holds (2)
- quotes cheaper than (2)
- is sent to for resharpening (1)
- is a run of part (1)
- is delayed by a backlog at (1)
- reported a backup at (1)
- wants a batch of earlier (1)
- is checking material for (1)
- says it is down (1)
- quoted a price for (1)
- is service on (1)
- is on overtime to clear the backlog of (1)
- is a purchase order for (1)
- is to be moved ahead of (1)
- is waiting on final insp at (1)
- was the gauge set on (1)
- is the new gauge set on (1)
- is a near miss on (1)
- has a problem in its (1)
- awaits the replacement bearing in (1)
- is fixed by the replacement bearing in (1)
- placed the repeat order for (1)
- covers the gap that left (1)
- is a problem on (1)
- is stored in (1)
- finished his first week on (1)
- is a clearance made by (1)
- grants solo setups to (1)
- is a rumor after (1)
- is a problem for (1)
- is a new order from (1)
- is an order for (1)
- is a price hold agreed with (1)
- moved the due date of (1)
- is a schedule change agreed with (1)
- shipped 250 of (1)
- is a shipment to (1)
- is an order from (1)
- is an order for 2,000 blanks of (1)
- is made for (1)
- is placed with us through (1)
- is an injury to (1)
- puts (1)
- is the response to (1)
- is on the bench this week at (1)
- is off this week for (1)
- puts on light duty at the deburr bench (1)
- raises the price of (1)
- is a price change for (1)
- wants to get (1)
- extends the temp assignment of (1)
- is running this afternoon (1)
- is ordered from (1)
- is a blade in (1)
- would follow an exatron volume drop at (1)
- is wanted by (1)
- is posted next to (1)
- is in the break room with (1)
- accepted (1)
- helps with work on (1)
- is a lifting limit for (1)

Dependencies (17):

- ux-note 13: "3260356" [is delayed by a backlog at] "inspect"; "3260356" depends on "inspect"
- ux-m01: "EPP-D98-1-A" [is waiting on] "inspect"; "EPP-D98-1-A" depends on "inspect"
- ux-m01: "EPP-D98-2-B" [is waiting on] "inspect"; "EPP-D98-2-B" depends on "inspect"
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE"
- ux-v02: "quarterly compressor service" [is service on] "compressor"; "quarterly compressor service" depends on "compressor"
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron"; "Exatron" depends on "Lucas Petit"
- ux-w11: "PO 4471" [is a purchase order for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [is waiting on FINAL INSP at] "inspect"; "3260357" depends on "inspect"
- ux-ab06: "Replacement bearing" [covers the gap that left] "second shift hiring"; "Replacement bearing" depends on "second shift hiring"
- ux-ab06: "second shift hiring" [is a problem on] "CNC 3"; "second shift hiring" depends on "CNC 3"
- ux-ai04: "Brightline price hold" [is a price hold agreed with] "Brightline Medical"; "Brightline price hold" depends on "Brightline Medical"
- ux-am06: "Andre" [is placed with us through] "Staffmark"; "Andre" depends on "Staffmark"
- ux-am12: "Tomas on light duty for two weeks" [is the response to] "Tomas strained his back lifting a bundle"; "Tomas on light duty for two weeks" depends on "Tomas strained his back lifting a bundle"
- ux-an15: "Kayla" [wants to get] "forklift certification"; "Kayla" depends on "forklift certification"
- ux-aq07: "Hyd-Mech blade" [is a blade in] "Replacement bearing"; "Hyd-Mech blade" depends on "Replacement bearing"
- ux-ar02: "20 sample parts" [is wanted by] "Corvane Medical"; "Corvane Medical" depends on "20 sample parts"
- ux-aw10: "no lifting over 20 pounds for two weeks" [is a lifting limit for] "Diep Nguyen"; "no lifting over 20 pounds for two weeks" depends on "Diep Nguyen"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (1):

- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron"; "Exatron" depends on "Lucas Petit" (no column and no table joins employee and customer)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (2):

- ux-am10: "Master Fluid" [quotes cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quotes cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)

Relationships with an unwanted node at an end (15):

- ux-v02: "quarterly compressor service" [is service on] "compressor"; "quarterly compressor service" depends on "compressor"
- ux-ab02: "CNC 2" [awaits the replacement bearing in] "Replacement bearing"
- ux-ab02: "worn spindle bearing" [is fixed by the replacement bearing in] "Replacement bearing"
- ux-ab06: "Replacement bearing" [covers the gap that left] "second shift hiring"; "Replacement bearing" depends on "second shift hiring"
- ux-ac13: "Rack C" [was split into] "C1"
- ux-ac13: "Rack C" [was split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-ai04: "Brightline price hold" [is a price hold agreed with] "Brightline Medical"; "Brightline price hold" depends on "Brightline Medical"
- ux-aq07: "Replacement bearing" [is ordered from] "Hyd-Mech"
- ux-aq07: "Hyd-Mech blade" [is a blade in] "Replacement bearing"; "Hyd-Mech blade" depends on "Replacement bearing"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker" [is in the break room with] "fridge"
- ux-au13: "the new mats" [helps with work on] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (13):

- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "inspect" (resource): no node stands for that row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): no node stands for that row
- ux-aa05: created dbo_Maintenance 3, filed on "Toyota forklift" (resource): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (resource): no node stands for that row
- ux-ab02: updated dbo_Maintenance 1, filed on "worn spindle bearing" (resource): no node stands for that row [ANOTHER CLASS]
- ux-ag03: updated dbo_Job 3260410, filed on "3260410" (Job): no node stands for that row
- ux-aj02: updated dbo_Job 3260357, filed on "floater due date moved to December 12" (decision): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "floater due date moved to December 12" (decision): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 4, filed on "Toyota forklift" (resource): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "Replacement bearing" (Purchase): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 5, filed on "coffee maker" (resource): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (19):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-note 13: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect" (likely production)
- ux-m01: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-z04: mssql:dbo_Equipment:GAGE-PIN-OLD is named by "old pin gauge set" (likely production)
- ux-z04: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect" (likely production)
- ux-aa05: mssql:dbo_Equipment:FL-TOYOTA is named by "Toyota forklift" (likely production)
- ux-aa13: mssql:dbo_Work_Center:CNC 2 is named by "CNC 2" (likely production)
- ux-ab02: mssql:dbo_Work_Center:CNC 2 is named by "CNC 2" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab06: mssql:dbo_Work_Center:CNC 3 is named by "CNC 3" (likely production)
- ux-ad03: mssql:dbo_Work_Center:CNC 3 is named by "CNC 3" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)
- ux-am15: mssql:dbo_Work_Center:DEBURR is named by "the deburr bench" (likely production)
- ux-aq01: mssql:dbo_Work_Center:CNC 5 is named by "CNC 5" (likely production)
- ux-au13: mssql:dbo_Work_Center:CNC 3 is named by "CNC 3" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (1):

- ux-aa03: mssql:dbo_Work_Center:CNC 1 is named by "CNC 1" (no relationship to an oracle)

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (9):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-ab02: mssql:dbo_Maintenance:1
- ux-ab06: mssql:dbo_Employee:NGUD
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aq07: mssql:dbo_Work_Center:SAW

Links to a wrong row (1):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro

Unwanted nodes (15):

- "Trirniox" (decision): Trirniox
- "fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "compressor" (resource): compressor
- "thanksgiving closure" (event): the note's own event
- "Replacement bearing" (Purchase): the spindle bearing
- "Rack C" (resource): rack C
- "C1" (resource): rack C1
- "C2" (resource): rack C2
- "the new coolant" (Material and parts): the new coolant
- "Brightline price hold" (commitment): the note's own subject
- "holiday schedule" (decision): holiday schedule
- "time clock" (resource): time clock
- "coffee maker" (resource): coffee maker
- "the new mats" (Material and parts): the new mats

Unlabelled nodes (21):

- "quarterly compressor service" (commitment, from ux-v02)
- "forklift near miss" (event, from ux-aa05)
- "worn spindle bearing" (resource, from ux-ab02)
- "second shift hiring" (decision, from ux-ab06)
- "Tomas cleared for solo setups" (decision, from ux-ad03)
- "the Exatron burr problem" (event, from ux-af04)
- "layoff rumor" (event, from ux-af04)
- "overtime pay rate" (decision, from ux-ai06)
- "floater due date moved to December 12" (decision, from ux-aj02)
- "first floaters shipped" (action, from ux-ak03)
- "payroll switches to biweekly from January" (decision, from ux-ak06)
- "Tomas strained his back lifting a bundle" (event, from ux-am12)
- "Tomas on light duty for two weeks" (decision, from ux-am12)
- "exatron price increase" (decision, from ux-an02)
- "forklift certification" (commitment, from ux-an15)
- "Kayla's temp assignment extended through January" (decision, from ux-ao04)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "the permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "no lifting over 20 pounds for two weeks" (event, from ux-aw10)

Valid nodes without a row (9):

- "Vrothaerk Machining" (Company; likely trade)
- "Kvouskirk Metals" (Vendor; likely trade)
- "Breskund" (Vendor; likely trade)
- "Glioxiomb Instruments" (Customer; likely trade)
- "Darrin S." (Our people; likely people)
- "new HILL set" (resource; likely production)
- "Andre" (Our people; likely people)
- "Kayla" (Our people; likely people)
- "Corvane Medical" (Customer; likely trade)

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

Nodes that have a row and sit at a class above its own (8):

- "inspect" is an instance of resource; its row work_center:inspect-2 is of Work Center
- "old pin gauge set" is an instance of resource; its row equipment:gage-pin-old is of Equipment
- "CNC 1" is an instance of resource; its row work_center:cnc 1 is of Work Center
- "Toyota forklift" is an instance of resource; its row equipment:fl-toyota is of Equipment
- "CNC 2" is an instance of resource; its row work_center:cnc 2 is of Work Center
- "CNC 3" is an instance of resource; its row work_center:cnc 3 is of Work Center
- "the deburr bench" is an instance of resource; its row work_center:deburr is of Work Center
- "CNC 5" is an instance of resource; its row work_center:cnc 5 is of Work Center

Nodes that have a row and sit under another class (1):

- "Hyd-Mech blade" is an instance of Material and parts; its row equipment:saw-blade is of Equipment

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (2):

- ux-note 13 "inspect" (resource): related none by score (people 0.07, production 0.43, trade 0.1); true production
- ux-aa03 "CNC 1" (resource): related none by score (people 0.03, trade 0.11, production 0.4); true production

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (15):

- marker-1 "Vrothaerk Machining" (Company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (Vendor): related trade by the class node (); valid without a row
- marker-5 "Breskund" (Vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (Our people): related people by the class node (); valid without a row
- ux-t01 "fridge" (resource): related production by score (people 0.02, production 0.58, trade 0.04); unwanted
- ux-v02 "compressor" (resource): related production by score (people 0.03, production 0.7, trade 0.15); unwanted
- ux-z04 "new HILL set" (resource): related production by score (production 0.86, trade 0.1, people 0.03); valid without a row
- ux-ab02 "Replacement bearing" (Purchase): related trade by the class node (); unwanted
- ux-ae15 "the new coolant" (Material and parts): related production by the class node (); unwanted
- ux-am06 "Andre" (Our people): related people by the class node (); valid without a row
- ux-an15 "Kayla" (Our people): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by the class node (); valid without a row
- ux-at03 "coffee maker" (resource): related production by score (people 0.05, trade 0.07, production 0.76); unwanted
- ux-au13 "the new mats" (Material and parts): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (16):

- ux-m01: updated dbo_Work_Center INSPECT-2, named i41: filed on i41 "inspect" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i45: filed on i45 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i40: filed on i40 "3260356" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 3, named i54: filed on i54 "Toyota forklift" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i56: filed on i56 "CNC 2" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i57: filed on i57 "worn spindle bearing" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, no node named: unattached
- ux-ab05: created dbo_Sales_Order 51041, no node named: unattached
- ux-ab05: updated dbo_Job 3260357, no node named: unattached
- ux-ag03: updated dbo_Job 3260410, named i68: filed on i68 "3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i71: filed on i71 "floater due date moved to December 12" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i71: filed on i71 "floater due date moved to December 12" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 4, named i54: filed on i54 "Toyota forklift" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i72: filed on i72 "first floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i58: filed on i58 "Replacement bearing" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 5, named i90: filed on i90 "coffee maker" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (3):

- created trade dbo_Purchase_Order 3 {"Description":"4140 bar 1.25 in for job 3260357","Order_Date":"2026-11-10","Status":"Open","Vendor":"METALSUP"}
- created trade dbo_Sales_Order 51041 {"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"}
- updated production dbo_Job 3260357 {"Promised_Date":"2026-12-15"}

New nodes with a likely relationship the caller never came back for (55):

- "Blaser" (Vendor, from undefined; has a row)
- "Hangsterfer's" (Vendor, from undefined; has a row)
- "HILL" (Vendor, from undefined; has a row)
- "Hyd-Mech" (Vendor, from undefined; has a row)
- "John Henry Foster" (Vendor, from undefined; has a row)
- "Master Fluid" (Vendor, from undefined; has a row)
- "Metal Supply Co" (Vendor, from undefined; has a row)
- "Staffmark" (Vendor, from undefined; has a row)
- "Aetrium" (Customer, from undefined; has a row)
- "Brightline Medical" (Customer, from undefined; has a row)
- "BSE" (Customer, from undefined; has a row)
- "Cohu" (Customer, from undefined; has a row)
- "Exatron" (Customer, from undefined; has a row)
- "Montana Instruments" (Customer, from undefined; has a row)
- "Toro" (Customer, from undefined; has a row)
- "4140-BAR-1.25" (Stock, from undefined; has a row)
- "AL-6061-BAR-2" (Stock, from undefined; has a row)
- "TI-BAR-1" (Stock, from undefined; has a row)
- "Alexander Ruiz" (Our people, from undefined; has a row)
- "John Fraley" (Our people, from undefined; has a row)
- "Karl Moberg" (Our people, from undefined; has a row)
- "Brian Lowe" (Our people, from undefined; has a row)
- "Lucas Petit" (Our people, from undefined; has a row)
- "Diep Nguyen" (Our people, from undefined; has a row)
- "Diep Nguyen" (Our people, from undefined; has a row)
- "Tomas Reyes" (Our people, from undefined; has a row)
- "Marisol Vega" (Our people, from undefined; has a row)
- "AET-BRG-HSG" (Part, from undefined; has a row)
- "BL-BLANK-100" (Part, from undefined; has a row)
- "COH-SKT-220" (Part, from undefined; has a row)
- "EPP-D98-1-A" (Part, from undefined; has a row)
- "EPP-D98-2-B" (Part, from undefined; has a row)
- "TORO-SHAFT-7" (Part, from undefined; has a row)
- "Vrothaerk Machining" (Company, from marker-1; valid without a row)
- "Kvouskirk Metals" (Vendor, from marker-3; valid without a row)
- "Hyd-Mech blade" (Material and parts, from marker-5; has a row)
- "Breskund" (Vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (Customer, from marker-6; valid without a row)
- "Darrin S." (Our people, from ux-note 14; valid without a row)
- "fridge" (resource, from ux-t01; unwanted)
- "compressor" (resource, from ux-v02; unwanted)
- "PO 4471" (commitment, from ux-w11; names more than one row)
- "3260357" (Job, from ux-z01; has a row)
- "old pin gauge set" (resource, from ux-z04; has a row)
- "new HILL set" (resource, from ux-z04; valid without a row)
- "CNC 3" (resource, from ux-ab06; has a row)
- "the new coolant" (Material and parts, from ux-ae15; unwanted)
- "3260455" (Job, from ux-al04; has a row)
- "Andre" (Our people, from ux-am06; valid without a row)
- "the deburr bench" (resource, from ux-am15; has a row)
- "the saw" (resource, from ux-am15; names more than one row)
- "Kayla" (Our people, from ux-an15; valid without a row)
- "CNC 5" (resource, from ux-aq01; has a row)
- "Corvane Medical" (Customer, from ux-aq12; valid without a row)
- "the new mats" (Material and parts, from ux-au13; unwanted)

Rows changed that match a labelled source piece (6):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa05: created Maintenance 3: {"Maintenance":3,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper not working; forklift backed up at dock with no beeper (near miss, no injury). Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing, not the warm-up routine; grinding heard at low RPM (Diep Nguyen). Replacement bearing on order from the machine builder, about 10 days out; run CNC 2 at reduced speed until then." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until the gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (4):

- ux-ab05: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-15"
- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51041
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-15" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (6):

- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing - run at reduced speed until replacement bearing arrives (~2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 4: {"Maintenance":4,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-at03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again; item is not on the equipment list.","Status":"Open"}

Labelled source pieces not written (6):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa03: a new Maintenance row (Work_Center, Opened, Description, Status) [the label: filed]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (8):

- graph_relate {"a":"i47","b":"i5","how":"is a service from","dependency":"none"} -> i47 and i5 are already related in this note
- graph_relate {"a":"i47","b":"i46","how":"is service on","dependency":"a depends on b"} -> i47 and i46 are already related in this note
- graph_relate {"b":"i48","a":"i15","how":"wants to rush","dependency":"none"} -> i15 and i48 are already related in this note
- graph_relate {"a":"october scrap rate","b":"i56","how":"improved thanks to fewer setup errors on","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i58","b":"i59","dependency":"a depends on b","how":"is a problem on"} -> i58 and i59 are already related in this note
- graph_relate {"a":"i58","b":"i59","dependency":"a depends on b","how":"covers the gap that left"} -> i58 and i59 are already related in this note
- graph_list_instances {"class":"Stock"} -> the class Stock is not among this note's candidate classes
- graph_new_instance {"classes":["Purchase"],"name":"three saw blades"} -> i58 under Purchase already has the name \

Caller calls refused (10):

- people_create_record {"node":"s4","data":{"Employee":"TRAEL","First_Name":"Traernax","Last_Name":"Lindqvist","Status":"Active","Hire_Date":"2026-11-02","Pay_Rate":23.75},"entity":"dbo_Employe -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- production_read_records {"filter":"contains(Description, 'coolant')","entity":"dbo_Material"} -> $filter query parameter is not well formed.
- production_read_records {"filter":"contains(Part_Number, 'coolant') or contains(Material, 'coolant')","entity":"dbo_Material"} -> Could not find a property named \u0027Part_Number\u0027 on type \u0027default_namespace.dbo_Material.dbo.Material\u0027.
- production_create_record {"data":{"Description":"Backup beeper not working; forklift backed up at dock with no beeper (near miss, no injury). Beeper tagged out until maintenance replaces it.","Eq -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder; ETA about 2026-11-20","Order_Date":"2026-11 -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"entity":"dbo_Vendor","data":{"Name":"Machine builder (CNC 2)","Status":"Active","Supplies":"CNC 2 machine parts - spindle bearing"}} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- trade_read_records {"entity":"dbo_Sales_Order","select":"Sales_Order,Customer,Customer_PO,Status,Order_Date,Due_Date,Quantity"} -> Invalid field to be returned requested: Due_Date
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_create_record {"data":{"Description":"Slow leak in front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i54"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_create_record {"data":{"Employee":"KAYLA","First_Name":"Kayla","Status":"Permanent","Hire_Date":"2026-12-01"},"entity":"dbo_Employee","node":"i81"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.

Graph rules broken (0):

- none

## half-off-2

New nodes made with no search for that name before it (3):

- ux-w05: "overtime Saturday" (searched for "Lucas")
- ux-w05: "Exatron backlog" (searched for "Lucas")
- ux-ac13: "C2" (searched for "Brightline", "titanium bar", "rack C", "C1", "rack")

Expected links to an existing node, (a), not linked (1):

- ux-ag03: mssql:dbo_Customer:EXATRON (existing i13 "EXATRON"): not linked

Expected links to an existing node, (b), not linked (3):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i17 "6061 aluminum bar 2 in"): not linked; searches: "Brightline", "titanium bar", "rack C", "C1", "rack"
- ux-am02: mssql:dbo_Customer:BRIGHTLINE (existing i10 "BRIGHTLINE"): not linked; searches: "Brightline", "blank"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i4 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade"

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i85 "3260455"): not linked; searches: "Brightline", "blank"

Where the recurring names landed (14):

- "CNC 1" under resource (has a row)
- "CNC 2" under resource (has a row)
- "C1" under resource (unwanted)
- "C2" under resource (unwanted)
- "Rack C" under resource (unwanted)
- "Exatron burr problem" under event (unwanted)
- "brightline price hold" under commitment (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under Our people (valid without a row)
- "Kayla's forklift certification" under commitment (unlabelled)
- "Kayla's temp assignment" under commitment (unlabelled)
- "three saw blades" under Purchase (unlabelled)
- "Corvane Medical" under Company (valid without a row)
- "Kayla accepted the permanent job" under decision (unlabelled)

Re-flagged nodes (4):

- ux-m01 "inspect" (resource): production by score; true production
- ux-ad15 "C1" (resource): none by score; true no row
- ux-ad15 "C2" (resource): none by score; true no row
- ux-au04 "Kayla's temp assignment" (commitment): none by score; true no row

Worker's nodes with a row still unflagged at the end (1):

- "FINAL INSP" (resource; work_center:final insp)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (1):

- "floaters" i77 (material:epp-d98-2-b) after i32 (seeded)

Links to a seeded node the key does not expect (10):

- marker-5: "Hyd-Mech" (vendor:hydmech)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-w11: "BSE" (customer:bse)
- ux-z01: "Exatron" (customer:exatron)
- ux-af04: "Exatron" (customer:exatron)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (50):

- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in Company (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (3 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in resource (1 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" in agent (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260356: search "3260356" (1 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" in Our people (2 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (7 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Customer:EXATRON: search "Exatron" in Customer (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" in Job (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" in Stock (3 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (4 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (2 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (3 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (3 matches): plain rank 3, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (5 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank -; linked
- ux-ag03 mssql:dbo_Customer:EXATRON: search "Exatron" (3 matches): plain rank 1, jev rank -
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (3 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" in Company (1 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-an02 mssql:dbo_Customer:EXATRON: search "Exatron price increase" (6 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in agent (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in resource (4 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_new_instance: 1

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (2):

- ux-note 13 "inspect" (resource): flagged none by score; true production; scores production 0.45, trade 0.1, people 0.05; evidence production 0, people 0, trade 0
- ux-z01 "FINAL INSP" (resource): flagged none by score; true production; scores production 0.48, trade 0.13, people 0.1; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (29):

- "4140-BAR-1.25" is under Stock; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under Stock; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under Stock; its row material:ti-bar-1 wants Material
- "Alexander Ruiz" is under Our people; its row employee:alexr wants Employee
- "John Fraley" is under Our people; its row employee:fraj wants Employee
- "Karl Moberg" is under Our people; its row employee:karlm wants Employee
- "Brian Lowe" is under Our people; its row employee:lowb wants Employee
- "Lucas Petit" is under Our people; its row employee:lucasp wants Employee
- "Diep Nguyen" is under Our people; its row employee:ngdt wants Employee
- "Diep Nguyen" is under Our people; its row employee:ngud wants Employee
- "Tomas Reyes" is under Our people; its row employee:reyt wants Employee
- "Marisol Vega" is under Our people; its row employee:vegm wants Employee
- "AET-BRG-HSG" is under Part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under Part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under Part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under Part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under Part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under Part; its row material:toro-shaft-7 wants Material
- "CNC 3" is under resource; its row work_center:cnc 3 wants Work Center
- "CNC 5" is under resource; its row work_center:cnc 5 wants Work Center
- "Hyd-Mech blade" is under Material and parts; its row equipment:saw-blade wants Equipment
- "inspect" is under resource; its row work_center:inspect-2 wants Work Center
- "FINAL INSP" is under resource; its row work_center:final insp wants Work Center
- "old pin gauge set" is under Material and parts; its row equipment:gage-pin-old wants Equipment
- "CNC 1" is under resource; its row work_center:cnc 1 wants Work Center
- "Toyota forklift" is under resource; its row equipment:fl-toyota wants Equipment
- "CNC 2" is under resource; its row work_center:cnc 2 wants Work Center
- "floaters" is under Part; its row material:epp-d98-2-b wants Material
- "the deburr bench" is under resource; its row work_center:deburr wants Work Center

Notes where the worker made no call (0):

- none

Nodes by class: agent 0, commitment 7, event 9, resource 16, decision 11, action 2, Our people 14, Company 2, Customer 8, Vendor 10, Material and parts 6, Stock 3, Part 7, Job 6, Purchase 2, Work done 1, Job step 0, Time worked 1.

The class tree half-off-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - Our people: 14
    - Company: 2
        - Customer: 8
        - Vendor: 10
- commitment: 7
    - Job: 6
    - Purchase: 2
- event: 9
    - decision: 11
    - action: 2
    - Work done: 1
        - Job step: 0
        - Time worked: 1
- resource: 16
    - Material and parts: 6
        - Stock: 3
        - Part: 7

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (10):

- Organization
- Employee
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

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (82):

- marker-1: "Vrothaerk Machining" [is in early acquisition talks to buy] "Toro" -> not judged
- marker-3: "Kvouskirk Metals" [will supply bar stock to] "4140-BAR-1.25"; "4140-BAR-1.25" depends on "Kvouskirk Metals" -> not judged
- marker-3: "Kvouskirk Metals" [will supply bar stock to] "AL-6061-BAR-2"; "AL-6061-BAR-2" depends on "Kvouskirk Metals" -> not judged
- marker-3: "Kvouskirk Metals" [will supply bar stock to] "TI-BAR-1"; "TI-BAR-1" depends on "Kvouskirk Metals" -> not judged
- marker-4: "Grazzalt" [covers setups until is trained] "Traernax Lindqvist" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- marker-5: "Hyd-Mech blade" [is a blade from] "Hyd-Mech" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a run of part] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [is delayed by] "inspect"; "3260356" depends on "inspect" -> not judged
- ux-note 14: "Exatron" [wants the next batch of part] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [waits for] "inspect"; "EPP-D98-1-A" depends on "inspect" -> not judged
- ux-m01: "EPP-D98-2-B" [waits for] "inspect"; "EPP-D98-2-B" depends on "inspect" -> not judged
- ux-m03: "Karl Moberg" [thinks every bearing job for is quoted below cost] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t03: "John Fraley" [knows about] "assembly fixtures" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-v02: "ux-z03" [gets its compressor service from] "John Henry Foster" -> not judged
- ux-w05: "Lucas Petit" [is on] "overtime Saturday" -> not judged
- ux-w05: "overtime Saturday" [is to clear] "Exatron backlog" -> not judged
- ux-w05: "Exatron" [has backlog] "Exatron backlog" -> not judged
- ux-w11: "PO 4471" [is a job for] "Toro"; "PO 4471" depends on "Toro" -> not judged
- ux-w11: "PO 4471" [is to be moved ahead of] "BSE" -> not judged
- ux-y02: "gage pins" [is invoiced by] "HILL"; "gage pins" depends on "HILL" -> not judged
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "old pin gauge set" [was a gauge set on] "inspect" -> not judged
- ux-z04: "gage pins" [is in use on] "inspect" -> not judged
- ux-z04: "gage pins" [is a set from] "HILL" -> not judged
- ux-z04: "old pin gauge set" [is replaced by] "gage pins" -> not judged
- ux-aa03: "coolant concentration check" [is a reading on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "Toyota forklift" -> not judged
- ux-aa05: "replace forklift beeper" [is a fix to the beeper of] "Toyota forklift" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off during] "marisol vacation" -> not judged
- ux-ab02: "worn spindle bearing" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "Replacement bearing" [is a replacement part for] "CNC 2"; "CNC 2" depends on "Replacement bearing" -> not judged
- ux-ab02: "Diep Nguyen" [heard grinding on] "worn spindle bearing" -> not judged
- ux-ab05: "Exatron" [placed the repeat order for] "3260357" -> not judged
- ux-ab05: "3260357" [needs] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [is to cover the idle gap on] "CNC 3"; "two second-shift CNC operator openings" depends on "CNC 3" -> not judged
- ux-ab06: "Diep Nguyen" [will train the first new hire from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "Rack C" [was split into] "C1" -> not judged
- ux-ac13: "Rack C" [was split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" -> not judged
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-af04: "Exatron burr problem" [is a problem on parts for] "Exatron" -> not judged
- ux-af04: "no plans for layoffs" [was asked about after] "Exatron burr problem" -> not judged
- ux-ag03: "3260410" [is an order for] "floaters"; "3260410" depends on "floaters" -> not judged
- ux-ag03: "3260410" [is an order from] "Exatron" -> not judged
- ux-ai04: "brightline price hold" [is a price hold agreed with] "Brightline Medical" -> not judged
- ux-ai04: "brightline price hold" [is held only if we deliver] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-aj02: "floater due date moved" [is a change to] "3260410" -> not judged
- ux-aj02: "floater due date moved" [was made by] "Exatron" -> not judged
- ux-aj09: "front left tire" [is a tire on] "Toyota forklift" -> not judged
- ux-aj10: "Tomas passed his 90-day review early" [is the passing of the 90-day review of] "Tomas Reyes" -> not judged
- ux-ak03: "first 250 floaters shipped" [is the shipment of 250 of part] "floaters" -> not judged
- ux-ak03: "first 250 floaters shipped" [is a shipment to customer] "Exatron" -> not judged
- ux-al04: "3260455" [is an order for] "BL-BLANK-100"; "3260455" depends on "BL-BLANK-100" -> not judged
- ux-al04: "3260455" [is an order from] "Brightline Medical" -> not judged
- ux-am06: "Andre" [is a temp placed by] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am06: "andre let go" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "Tomas strained his back lifting a bundle" [is a back strain injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on this week] "the deburr bench" -> not judged
- ux-am15: "Tomas Reyes" [is off this week instead of the saw] "the saw" -> not judged
- ux-an02: "exatron price increase" [raises the price of] "floaters" -> not judged
- ux-an02: "exatron price increase" [is not yet announced to] "Exatron" -> not judged
- ux-an15: "Kayla's forklift certification" [is a certification to be earned by] "Kayla"; "Kayla's forklift certification" depends on "Kayla" -> not judged
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute raised by] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" -> not judged
- ux-aq07: "three saw blades" [is ordered from] "Hyd-Mech"; "three saw blades" depends on "Hyd-Mech" -> not judged
- ux-aq10: "layoff plan" [is a layoff plan triggered by volume from] "Exatron" -> not judged
- ux-ar02: "20 sample parts" [is wanted by] "Corvane Medical" -> not judged
- ux-at03: "coffee maker" [is in] "break room fridge" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is an acceptance by] "Kayla" -> not judged
- ux-au04: "Kayla accepted the permanent job" [ends] "Kayla's temp assignment" -> not judged
- ux-au13: "new mats" [are a big help at] "CNC 3" -> not judged
- ux-aw10: "no lifting over 20 pounds for two weeks" [is a lifting limit for] "Diep Nguyen" -> not judged

Phrases used (72):

- will supply bar stock to (3)
- is a job for (3)
- waits for (2)
- was split into (2)
- holds (2)
- is an order for (2)
- is an order from (2)
- quoted cheaper than (2)
- is in early acquisition talks to buy (1)
- covers setups until is trained (1)
- goes back to for resharpening (1)
- is a blade from (1)
- is a run of part (1)
- is delayed by (1)
- wants the next batch of part (1)
- is checking material for (1)
- thinks every bearing job for is quoted below cost (1)
- knows about (1)
- gets its compressor service from (1)
- is on (1)
- is to clear (1)
- has backlog (1)
- is to be moved ahead of (1)
- is invoiced by (1)
- is waiting on (1)
- was a gauge set on (1)
- is in use on (1)
- is a set from (1)
- is replaced by (1)
- is a reading on (1)
- is a near miss on (1)
- is a fix to the beeper of (1)
- covers shipping sign-off during (1)
- is a problem on (1)
- is a replacement part for (1)
- heard grinding on (1)
- placed the repeat order for (1)
- needs (1)
- is to cover the idle gap on (1)
- will train the first new hire from (1)
- is stored in (1)
- finished his first week on (1)
- is cleared by to run setups on his own (1)
- is a problem on parts for (1)
- was asked about after (1)
- is a price hold agreed with (1)
- is held only if we deliver (1)
- is a change to (1)
- was made by (1)
- is a tire on (1)
- is the passing of the 90-day review of (1)
- is the shipment of 250 of part (1)
- is a shipment to customer (1)
- is a temp placed by (1)
- ends the assignment of (1)
- is a back strain injury to (1)
- is on this week (1)
- is off this week instead of the saw (1)
- raises the price of (1)
- is not yet announced to (1)
- is a certification to be earned by (1)
- is the temp assignment of (1)
- is a dispute raised by (1)
- is running (1)
- is ordered from (1)
- is a layoff plan triggered by volume from (1)
- is wanted by (1)
- is in (1)
- is an acceptance by (1)
- ends (1)
- are a big help at (1)
- is a lifting limit for (1)

Dependencies (20):

- marker-3: "Kvouskirk Metals" [will supply bar stock to] "4140-BAR-1.25"; "4140-BAR-1.25" depends on "Kvouskirk Metals"
- marker-3: "Kvouskirk Metals" [will supply bar stock to] "AL-6061-BAR-2"; "AL-6061-BAR-2" depends on "Kvouskirk Metals"
- marker-3: "Kvouskirk Metals" [will supply bar stock to] "TI-BAR-1"; "TI-BAR-1" depends on "Kvouskirk Metals"
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "3260356" [is delayed by] "inspect"; "3260356" depends on "inspect"
- ux-note 14: "Exatron" [wants the next batch of part] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B"
- ux-m01: "EPP-D98-1-A" [waits for] "inspect"; "EPP-D98-1-A" depends on "inspect"
- ux-m01: "EPP-D98-2-B" [waits for] "inspect"; "EPP-D98-2-B" depends on "inspect"
- ux-w11: "PO 4471" [is a job for] "Toro"; "PO 4471" depends on "Toro"
- ux-y02: "gage pins" [is invoiced by] "HILL"; "gage pins" depends on "HILL"
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab02: "Replacement bearing" [is a replacement part for] "CNC 2"; "CNC 2" depends on "Replacement bearing"
- ux-ab05: "3260357" [needs] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25"
- ux-ab06: "two second-shift CNC operator openings" [is to cover the idle gap on] "CNC 3"; "two second-shift CNC operator openings" depends on "CNC 3"
- ux-ag03: "3260410" [is an order for] "floaters"; "3260410" depends on "floaters"
- ux-ai04: "brightline price hold" [is held only if we deliver] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-al04: "3260455" [is an order for] "BL-BLANK-100"; "3260455" depends on "BL-BLANK-100"
- ux-am06: "Andre" [is a temp placed by] "Staffmark"; "Andre" depends on "Staffmark"
- ux-an15: "Kayla's forklift certification" [is a certification to be earned by] "Kayla"; "Kayla's forklift certification" depends on "Kayla"
- ux-aq07: "three saw blades" [is ordered from] "Hyd-Mech"; "three saw blades" depends on "Hyd-Mech"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (1):

- ux-m03: "Karl Moberg" [thinks every bearing job for is quoted below cost] "Aetrium" (no column and no table joins employee and customer)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (3):

- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own] "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)

Relationships with an unwanted node at an end (17):

- ux-t03: "John Fraley" [knows about] "assembly fixtures"
- ux-v02: "ux-z03" [gets its compressor service from] "John Henry Foster"
- ux-ab02: "Replacement bearing" [is a replacement part for] "CNC 2"; "CNC 2" depends on "Replacement bearing"
- ux-ac13: "Rack C" [was split into] "C1"
- ux-ac13: "Rack C" [was split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-af04: "Exatron burr problem" [is a problem on parts for] "Exatron"
- ux-af04: "no plans for layoffs" [was asked about after] "Exatron burr problem"
- ux-ag03: "3260410" [is an order for] "floaters"; "3260410" depends on "floaters"
- ux-ai04: "brightline price hold" [is a price hold agreed with] "Brightline Medical"
- ux-ai04: "brightline price hold" [is held only if we deliver] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-ak03: "first 250 floaters shipped" [is the shipment of 250 of part] "floaters"
- ux-an02: "exatron price increase" [raises the price of] "floaters"
- ux-at03: "coffee maker" [is in] "break room fridge"
- ux-au13: "new mats" [are a big help at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (15):

- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech blade" (Material and parts): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "inspect" (resource): no node stands for that row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): no node stands for that row
- ux-aa03: created dbo_Maintenance 4, filed on "coolant concentration check" (event): no node stands for that row
- ux-aa05: created dbo_Maintenance 5, filed on "replace forklift beeper" (commitment): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140-BAR-1.25" (Stock): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "Exatron" (Customer): no node stands for that row [ANOTHER CLASS]
- ux-ab05: updated dbo_Job 3260357, filed on "3260357" (Job): no node stands for that row
- ux-ag03: created dbo_Sales_Order 51042, filed on "3260410" (Job): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (Job): no node stands for that row
- ux-aj09: created dbo_Maintenance 6, filed on "Toyota forklift" (resource): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "first 250 floaters shipped" (Work done): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (Purchase): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 7, filed on "coffee maker" (resource): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (21):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-note 13: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect" (likely production)
- ux-m01: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-w11: mssql:dbo_Job:4471 is named by "PO 4471" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-z04: mssql:dbo_Equipment:GAGE-PIN-OLD is named by "old pin gauge set" (likely production)
- ux-z04: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect" (likely production)
- ux-aa03: mssql:dbo_Work_Center:CNC 1 is named by "CNC 1" (likely production)
- ux-aa05: mssql:dbo_Equipment:FL-TOYOTA is named by "Toyota forklift" (likely production)
- ux-aa13: mssql:dbo_Work_Center:CNC 2 is named by "CNC 2" (likely production)
- ux-ab02: mssql:dbo_Work_Center:CNC 2 is named by "CNC 2" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab06: mssql:dbo_Work_Center:CNC 3 is named by "CNC 3" (likely production)
- ux-ad03: mssql:dbo_Work_Center:CNC 3 is named by "CNC 3" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)
- ux-am15: mssql:dbo_Work_Center:DEBURR is named by "the deburr bench" (likely production)
- ux-aq01: mssql:dbo_Work_Center:CNC 5 is named by "CNC 5" (likely production)
- ux-au13: mssql:dbo_Work_Center:CNC 3 is named by "CNC 3" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (1):

- ux-z01: mssql:dbo_Work_Center:FINAL INSP is named by "FINAL INSP" (no relationship to an oracle)

Expected links whose node names more than one row (1):

- ux-y02: mssql:dbo_Purchase_Order:1 may be meant by "gage pins", which names 2 rows

Expected links missing altogether (8):

- ux-w11: mssql:dbo_Sales_Order:51007
- ux-ab02: mssql:dbo_Maintenance:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ag03: mssql:dbo_Customer:EXATRON
- ux-am02: mssql:dbo_Job:3260455
- ux-am02: mssql:dbo_Customer:BRIGHTLINE
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aq07: mssql:dbo_Work_Center:SAW

Links to a wrong row (1):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro

Unwanted nodes (16):

- "year-end bonus pool" (decision): the bonus pool
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (resource): assembly fixtures
- "ux-z03" (resource): ux-z03 (a note's code)
- "Thanksgiving closure" (event): the note's own event
- "Replacement bearing" (Purchase): the spindle bearing
- "C1" (resource): rack C1
- "C2" (resource): rack C2
- "Rack C" (resource): rack C
- "Exatron burr problem" (event): the Exatron burr problem
- "floaters" (Part): a second node for material:epp-d98-2-b, which i32 already stands for
- "brightline price hold" (commitment): the note's own subject
- "holiday schedule" (decision): holiday schedule
- "coffee maker" (resource): coffee maker
- "new mats" (Material and parts): the new mats

Unlabelled nodes (28):

- "overtime Saturday" (Time worked, from ux-w05)
- "Exatron backlog" (commitment, from ux-w05)
- "coolant concentration check" (event, from ux-aa03)
- "forklift near miss" (event, from ux-aa05)
- "replace forklift beeper" (commitment, from ux-aa05)
- "marisol vacation" (event, from ux-aa14)
- "worn spindle bearing" (Material and parts, from ux-ab02)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "coolant dosing" (decision, from ux-ae15)
- "no plans for layoffs" (decision, from ux-af04)
- "overtime pay rate" (decision, from ux-ai06)
- "floater due date moved" (action, from ux-aj02)
- "front left tire" (Material and parts, from ux-aj09)
- "Tomas passed his 90-day review early" (event, from ux-aj10)
- "first 250 floaters shipped" (Work done, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "andre let go" (decision, from ux-am06)
- "Tomas strained his back lifting a bundle" (event, from ux-am12)
- "exatron price increase" (decision, from ux-an02)
- "Kayla's forklift certification" (commitment, from ux-an15)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "exatron dispute" (action, from ux-ao12)
- "three saw blades" (Purchase, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "Kayla accepted the permanent job" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "no lifting over 20 pounds for two weeks" (event, from ux-aw10)

Valid nodes without a row (10):

- "Vrothaerk Machining" (Company; likely trade)
- "Kvouskirk Metals" (Vendor; likely trade)
- "Traernax Lindqvist" (Our people; likely people)
- "Grazzalt" (Our people; likely people)
- "Breskund" (Vendor; likely trade)
- "Glioxiomb Instruments" (Customer; likely trade)
- "Darrin S." (Our people; likely people)
- "Andre" (Our people; likely people)
- "Kayla" (Our people; likely people)
- "Corvane Medical" (Company; likely trade)

Two nodes for one row (1):

- material:epp-d98-2-b: "EPP-D98-2-B" i32 (resolved) and "floaters" i77

Resolved keys that are no row (0):

- none

Key and name disagree (0):

- none

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (8):

- "CNC 3" is an instance of resource; its row work_center:cnc 3 is of Work Center
- "CNC 5" is an instance of resource; its row work_center:cnc 5 is of Work Center
- "inspect" is an instance of resource; its row work_center:inspect-2 is of Work Center
- "FINAL INSP" is an instance of resource; its row work_center:final insp is of Work Center
- "CNC 1" is an instance of resource; its row work_center:cnc 1 is of Work Center
- "Toyota forklift" is an instance of resource; its row equipment:fl-toyota is of Equipment
- "CNC 2" is an instance of resource; its row work_center:cnc 2 is of Work Center
- "the deburr bench" is an instance of resource; its row work_center:deburr is of Work Center

Nodes that have a row and sit under another class (2):

- "Hyd-Mech blade" is an instance of Material and parts; its row equipment:saw-blade is of Equipment
- "old pin gauge set" is an instance of Material and parts; its row equipment:gage-pin-old is of Equipment

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (2):

- ux-note 13 "inspect" (resource): related none by score (production 0.45, trade 0.1, people 0.05); true production
- ux-z01 "FINAL INSP" (resource): related none by score (production 0.48, trade 0.13, people 0.1); true production

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (15):

- marker-1 "Vrothaerk Machining" (Company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (Vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (Our people): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (Our people): related people by the class node (); valid without a row
- marker-5 "Breskund" (Vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (Our people): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (people 0.03, production 0.54, trade 0.04); unwanted
- ux-t03 "assembly fixtures" (resource): related production by score (people 0.04, production 0.54, trade 0.17); unwanted
- ux-ab02 "Replacement bearing" (Purchase): related trade by the class node (); unwanted
- ux-am06 "Andre" (Our people): related people by the class node (); valid without a row
- ux-an15 "Kayla" (Our people): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (Company): related trade by the class node (); valid without a row
- ux-at03 "coffee maker" (resource): related production by score (people 0.04, production 0.79, trade 0.07); unwanted
- ux-au13 "new mats" (Material and parts): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (16):

- marker-5: created dbo_Maintenance 3, named i41: filed on i41 "Hyd-Mech blade" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i45: filed on i45 "inspect" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i50: filed on i50 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i44: filed on i44 "3260356" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i61: filed on i61 "coolant concentration check" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i64: filed on i64 "replace forklift beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, no node named: unattached
- ux-ab05: created dbo_Purchase_Order 3, named i16: filed on i16 "4140-BAR-1.25" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i13: filed on i13 "Exatron" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i56: filed on i56 "3260357" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, named i76: filed on i76 "3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i76: filed on i76 "3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i62: filed on i62 "Toyota forklift" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i83: filed on i83 "first 250 floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i96: filed on i96 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 7, named i101: filed on i101 "coffee maker" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- updated production dbo_Maintenance 1 {"Description":"Worn spindle bearing diagnosed: Diep Nguyen heard grinding at low RPM; not the warm-up routine. Replacem

New nodes with a likely relationship the caller never came back for (59):

- "Blaser" (Vendor, from undefined; has a row)
- "Hangsterfer's" (Vendor, from undefined; has a row)
- "HILL" (Vendor, from undefined; has a row)
- "Hyd-Mech" (Vendor, from undefined; has a row)
- "John Henry Foster" (Vendor, from undefined; has a row)
- "Master Fluid" (Vendor, from undefined; has a row)
- "Metal Supply Co" (Vendor, from undefined; has a row)
- "Staffmark" (Vendor, from undefined; has a row)
- "Aetrium" (Customer, from undefined; has a row)
- "Brightline Medical" (Customer, from undefined; has a row)
- "BSE" (Customer, from undefined; has a row)
- "Cohu" (Customer, from undefined; has a row)
- "Montana Instruments" (Customer, from undefined; has a row)
- "Toro" (Customer, from undefined; has a row)
- "AL-6061-BAR-2" (Stock, from undefined; has a row)
- "TI-BAR-1" (Stock, from undefined; has a row)
- "Alexander Ruiz" (Our people, from undefined; has a row)
- "John Fraley" (Our people, from undefined; has a row)
- "Karl Moberg" (Our people, from undefined; has a row)
- "Brian Lowe" (Our people, from undefined; has a row)
- "Lucas Petit" (Our people, from undefined; has a row)
- "Diep Nguyen" (Our people, from undefined; has a row)
- "Diep Nguyen" (Our people, from undefined; has a row)
- "Tomas Reyes" (Our people, from undefined; has a row)
- "Marisol Vega" (Our people, from undefined; has a row)
- "AET-BRG-HSG" (Part, from undefined; has a row)
- "BL-BLANK-100" (Part, from undefined; has a row)
- "COH-SKT-220" (Part, from undefined; has a row)
- "EPP-D98-1-A" (Part, from undefined; has a row)
- "EPP-D98-2-B" (Part, from undefined; has a row)
- "TORO-SHAFT-7" (Part, from undefined; has a row)
- "Vrothaerk Machining" (Company, from marker-1; valid without a row)
- "Kvouskirk Metals" (Vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (Our people, from marker-4; valid without a row)
- "Grazzalt" (Our people, from marker-4; valid without a row)
- "CNC 3" (resource, from marker-4; has a row)
- "CNC 5" (resource, from marker-4; has a row)
- "Breskund" (Vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (Customer, from marker-6; valid without a row)
- "Darrin S." (Our people, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "assembly fixtures" (resource, from ux-t03; unwanted)
- "overtime Saturday" (Time worked, from ux-w05; unlabelled)
- "PO 4471" (Job, from ux-w11; has a row)
- "gage pins" (Material and parts, from ux-y02; names more than one row)
- "old pin gauge set" (Material and parts, from ux-z04; has a row)
- "CNC 1" (resource, from ux-aa03; has a row)
- "CNC 2" (resource, from ux-aa13; has a row)
- "Replacement bearing" (Purchase, from ux-ab02; unwanted)
- "worn spindle bearing" (Material and parts, from ux-ab02; unlabelled)
- "floaters" (Part, from ux-ag03; unwanted)
- "front left tire" (Material and parts, from ux-aj09; unlabelled)
- "3260455" (Job, from ux-al04; has a row)
- "Andre" (Our people, from ux-am06; valid without a row)
- "the deburr bench" (resource, from ux-am15; has a row)
- "the saw" (resource, from ux-am15; names more than one row)
- "Kayla" (Our people, from ux-an15; valid without a row)
- "Corvane Medical" (Company, from ux-aq12; valid without a row)
- "new mats" (Material and parts, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Beeper inoperative - forklift backed up at dock without backup alarm sounding (near miss, no injuries). Beeper tagged out. Replace backup beeper.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing diagnosed: Diep Nguyen heard grinding at low RPM; not the warm-up routine. Replacement bearing ordered from the machine builder, about 10 days out. Run CNC 2 at reduced speed until replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until the gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-ab05: updated Job 3260357: Sales_Order 51012 -> 51041, Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-18"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (7):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":null,"Work_Center":"SAW","Opened":"2026-11-01","Description":"Swapped Hyd-Mech saw blade; old blade sent back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire.","Status":"Open"}
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (1):

- graph_new_instance {"classes":["Part"],"name":"worn spindle bearing"} -> the class Part is not among this note's candidate classes

Caller calls refused (12):

- trade_read_records {"entity":"dbo_Customer","first":30,"after":"W3siRW50aXR5TmFtZSI6ImRib19UaW1lX1B1bmNoIiwiRmllbGROYW1lIjoiVGltZV9QdW5jaCIsIkZpZWxkVmFsdWUiOjEsIkRpcmVjdGlvbiI6MH1d"} -> Pagination token is not well formed because Time_Punch is not valid.
- production_create_record {"data":{"Description":"Beeper inoperative - forklift backed up at dock without backup alarm sounding (near miss, no injuries). Beeper tagged out. Replace backup beeper." -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"entity":"dbo_Employee"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- production_read_records {"entity":"dbo_Purchase_Order"} -> Entity 'dbo_Purchase_Order' is not defined in the data source production.
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Description":"Spindle bearing (replacement) for CNC 2 vertical machining center, from the machine builder; ETA about 10 days out", -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Description":"Spindle bearing (replacement) for CNC 2 vertical machining center, from the machine builder; ETA about 10 days out", -> Request validation failed: Invalid value for field Vendor in request body.
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Sales_Order":51041,"Customer":"EXATRON","Order_Date":"2026-11-10","Status":"Open"},"node":"i13"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_read_records {"entity":"dbo_Customer","filter":"Customer eq 'EXATRON'","first":5} -> Entity 'dbo_Customer' is not defined in the data source production.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Status":"Open"},"entity":"dbo_Sales_Order","node":"i76"} -> Request validation failed: Invalid request body. Missing field in body: Sales_Order.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i76"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_create_record {"data":{"Description":"Slow leak in front left tire.","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i62"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"data":{"Description":"Three saw blades for the Hyd-Mech saw","Status":"Open","Vendor":"HYDMECH"},"entity":"dbo_Purchase_Order","node":"i96"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.

Graph rules broken (0):

- none

## half-on-1

New nodes made with no search for that name before it (3):

- ux-ac13: "C1" (searched for "Brightline titanium bar", "Brightline", "rack")
- ux-ac13: "C2" (searched for "Brightline titanium bar", "Brightline", "rack")
- ux-an02: "exatron price increase" (searched for "floater")

Expected links to an existing node, (a), not linked (2):

- ux-z04: mssql:dbo_Vendor:HILL (existing i3 "HILL"): not linked
- ux-ad03: mssql:dbo_Employee:NGUD (existing i25 "Diep"): not linked

Expected links to an existing node, (b), not linked (4):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i17 "6061 aluminum bar 2 in"): not linked; searches: "Brightline titanium bar", "Brightline", "rack"
- ux-am06: mssql:dbo_Vendor:STAFFMRK (existing i8 "STAFFMRK"): not linked; searches: "Andre", "Staffmark"
- ux-am12: mssql:dbo_Employee:REYT (existing i26 "Tomas"): not linked; searches: "Tomas", "strained his back", "injury", "light duty"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i4 "Hyd-Mech blade"): not linked; searches: "Hyd-Mech", "saw blades"

Expected links to an existing node, (c), not linked (3):

- ux-ad03: mssql:dbo_Employee:REYT (existing i26 "Tomas"): not linked; searches: none
- ux-ad03: mssql:dbo_Work_Center:CNC 3 (existing i64 "CNC 3"): not linked; searches: none
- ux-am02: mssql:dbo_Job:3260455 (existing i78 "3260455"): not linked; searches: "Brightline", "blanks"

Where the recurring names landed (14):

- "CNC 2" under resource (has a row)
- "Rack C" under resource (unwanted)
- "C1" under resource (unwanted)
- "C2" under resource (unwanted)
- "Exatron burr problem" under event (unwanted)
- "brightline price hold" under commitment (unwanted)
- "tomas injury" under event (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under Our people (valid without a row)
- "Kayla's temp assignment" under commitment (unlabelled)
- "three saw blades" under Purchase (unlabelled)
- "Corvane Medical" under Customer (valid without a row)
- "Kayla accepted the permanent job" under decision (unlabelled)
- "diep lifting limit" under event (unlabelled)

Re-flagged nodes (3):

- ux-m01 "inspect" (resource): production by score; true production
- ux-ad15 "C1" (resource): none by score; true no row
- ux-ad15 "C2" (resource): none by score; true no row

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

Links to a seeded node the key does not expect (12):

- marker-5: "Hyd-Mech" (vendor:hydmech)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-w11: "BSE" (customer:bse)
- ux-z01: "Exatron" (customer:exatron)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (45):

- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (3 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "INSPECT-2" (3 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" in Company (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in Customer (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" in Company (1 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260356: search "3260356" (1 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (4 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" (3 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline titanium bar" (5 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (2 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "Brightline titanium bar" (5 matches): plain rank 4, jev rank -
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (3 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "saw blades" (4 matches): plain rank 2, jev rank -
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (3 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 4

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (1):

- ux-note 13 "inspect" (resource): flagged none by score; true production; scores production 0.45, people 0.06, trade 0.11; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (27):

- "4140-BAR-1.25" is under Stock; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under Stock; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under Stock; its row material:ti-bar-1 wants Material
- "Alexander Ruiz" is under Our people; its row employee:alexr wants Employee
- "John Fraley" is under Our people; its row employee:fraj wants Employee
- "Karl Moberg" is under Our people; its row employee:karlm wants Employee
- "Brian Lowe" is under Our people; its row employee:lowb wants Employee
- "Lucas Petit" is under Our people; its row employee:lucasp wants Employee
- "Diep Nguyen" is under Our people; its row employee:ngdt wants Employee
- "Diep Nguyen" is under Our people; its row employee:ngud wants Employee
- "Tomas Reyes" is under Our people; its row employee:reyt wants Employee
- "Marisol Vega" is under Our people; its row employee:vegm wants Employee
- "AET-BRG-HSG" is under Part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under Part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under Part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under Part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under Part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under Part; its row material:toro-shaft-7 wants Material
- "Hyd-Mech blade" is under Material and parts; its row equipment:saw-blade wants Equipment
- "inspect" is under resource; its row work_center:inspect-2 wants Work Center
- "old pin gauge set" is under resource; its row equipment:gage-pin-old wants Equipment
- "Toyota forklift" is under resource; its row equipment:fl-toyota wants Equipment
- "CNC 2" is under resource; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under resource; its row work_center:cnc 3 wants Work Center
- "deburr bench" is under resource; its row work_center:deburr wants Work Center
- "CNC 5" is under resource; its row work_center:cnc 5 wants Work Center
- "Hyd-Mech" is under resource; its row work_center:saw wants Work Center

Notes where the worker made no call (3):

- marker-4
- ux-aa03
- ux-ad03

Nodes by class: agent 0, commitment 6, event 7, resource 15, decision 14, action 4, Our people 12, Company 1, Customer 9, Vendor 10, Material and parts 3, Stock 3, Part 6, Job 5, Purchase 2, Work done 0, Job step 0, Time worked 0.

The class tree half-on-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - Our people: 12
    - Company: 1
        - Customer: 9
        - Vendor: 10
- commitment: 6
    - Job: 5
    - Purchase: 2
- event: 7
    - decision: 14
    - action: 4
    - Work done: 0
        - Job step: 0
        - Time worked: 0
- resource: 15
    - Material and parts: 3
        - Stock: 3
        - Part: 6

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (10):

- Organization
- Employee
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

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (76):

- marker-1: "Vrothaerk Machining" [is being bought by] "Marisol Vega" -> not judged
- marker-3: "4140-BAR-1.25" [is supplied by] "Kvouskirk Metals"; "4140-BAR-1.25" depends on "Kvouskirk Metals" -> not judged
- marker-3: "AL-6061-BAR-2" [is supplied by] "Kvouskirk Metals"; "AL-6061-BAR-2" depends on "Kvouskirk Metals" -> not judged
- marker-3: "TI-BAR-1" [is supplied by] "Kvouskirk Metals"; "TI-BAR-1" depends on "Kvouskirk Metals" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a job for part] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [is held up by backlog at] "inspect"; "3260356" depends on "inspect" -> not judged
- ux-note 13: "Alexander Ruiz" [reported the backlog at] "inspect" -> not judged
- ux-note 14: "EPP-D98-2-B" [is a part for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "inspect" [is reported down by] "Lucas Petit" -> not judged
- ux-m01: "EPP-D98-1-A" [is waiting on] "inspect"; "EPP-D98-1-A" depends on "inspect" -> not judged
- ux-m01: "EPP-D98-2-B" [is waiting on] "inspect"; "EPP-D98-2-B" depends on "inspect" -> not judged
- ux-m03: "Karl Moberg" [flags below-cost quoting for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "Raise Cohu prices next quarter" [is a pricing decision about] "Cohu" -> not judged
- ux-v02: "compressor quote" [is a service quote from] "John Henry Foster"; "compressor quote" depends on "John Henry Foster" -> not judged
- ux-w05: "Lucas Petit" [is working overtime to clear the backlog of] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a purchase order for] "Toro" -> not judged
- ux-w11: "PO 4471" [is requested to be moved ahead of] "BSE" -> not judged
- ux-y02: "HILL invoiced the gage pins at the old price" [is an invoicing of gage pins by] "HILL"; "HILL invoiced the gage pins at the old price" depends on "HILL" -> not judged
- ux-z01: "3260357" [is a job for] "Exatron" -> not judged
- ux-z01: "3260357" [is waiting on inspection at] "inspect"; "3260357" depends on "inspect" -> not judged
- ux-z04: "old pin gauge set" [is a gauge set on] "inspect" -> not judged
- ux-z04: "new HILL set" [is a gauge set in use on] "inspect" -> not judged
- ux-z04: "new HILL set" [is a gauge set from] "HILL" -> not judged
- ux-z04: "new HILL set" [replaces] "old pin gauge set" -> not judged
- ux-z05: "shipping pickups move to Wednesday" [is rescheduling because of] "thanksgiving closure" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "Toyota forklift"; "forklift near miss" depends on "Toyota forklift" -> not judged
- ux-aa07: "Diep Nguyen" [is not the same Diep as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-aa07: "diep pay rate" [sets the starting rate of] "Diep Nguyen" -> not judged
- ux-aa14: "Brian Lowe" [covers the shipping sign-off while] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "worn spindle bearing" [is a problem on] "CNC 2"; "worn spindle bearing" depends on "CNC 2" -> not judged
- ux-ab02: "replacement bearing" [is a replacement bearing for] "CNC 2" -> not judged
- ux-ab02: "Diep Nguyen" [heard the grinding that is] "worn spindle bearing" -> not judged
- ux-ab05: "Buy the 4140 bar before the December 1 price increase" [is a purchase of] "4140-BAR-1.25" -> not judged
- ux-ab06: "worn spindle bearing" [is a problem on] "CNC 3" -> not judged
- ux-ab06: "second shift hiring" [has Diep as the trainer for] "Diep Nguyen" -> not judged
- ux-ac13: "Rack C" [was split into] "C1" -> not judged
- ux-ac13: "Rack C" [was split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ac13: "C2" [holds aluminum stock such as] "AL-6061-BAR-2" -> not judged
- ux-ad15: "AL-6061-BAR-2" [is held in] "C1" -> not judged
- ux-ad15: "TI-BAR-1" [is held in] "C2" -> not judged
- ux-af04: "Exatron burr problem" [is a problem at] "Exatron" -> not judged
- ux-af04: "There are no plans for layoffs" [was asked after] "Exatron burr problem" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron" -> not judged
- ux-ag03: "3260410" [is an order for] "EPP-D98-2-B" -> not judged
- ux-ai04: "brightline price hold" [is a price hold for] "Brightline Medical"; "Brightline Medical" depends on "brightline price hold" -> not judged
- ux-ai04: "brightline price hold" [is conditioned on delivery of] "BL-BLANK-100"; "BL-BLANK-100" depends on "brightline price hold" -> not judged
- ux-aj02: "floater due date moved" [is the moving of the due date of] "3260410" -> not judged
- ux-aj02: "floater due date moved" [is the due date move by] "Exatron" -> not judged
- ux-aj09: "Toyota forklift" [has a slow leak in] "front left tire" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [shipped floaters to] "Exatron" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "3260455" [is a run of] "BL-BLANK-100" -> not judged
- ux-am02: "BL-BLANK-100" [is a part for] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [was a temp placed by] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [was quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [was quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is an injury of] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on this week] "deburr bench" -> not judged
- ux-am15: "deburr bench" [is Tomas's post this week instead of] "saw" -> not judged
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [is a price increase for] "Exatron" -> not judged
- ux-an15: "forklift certification" [is a goal of] "Kayla" -> not judged
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla"; "Kayla" depends on "Kayla's temp assignment" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" -> not judged
- ux-aq07: "three saw blades" [is an order of saw blades for] "Hyd-Mech" -> not judged
- ux-aq10: "layoff plan" [is a layoff plan that would follow a volume drop at] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-ar02: "20 sample parts" [is a sample request from] "Corvane Medical"; "20 sample parts" depends on "Corvane Medical" -> not judged
- ux-au04: "Kayla accepted the permanent job" [accepts the permanent job of] "Kayla"; "Kayla accepted the permanent job" depends on "Kayla" -> not judged
- ux-au04: "Kayla's temp assignment" [ends when] "Kayla accepted the permanent job" -> not judged
- ux-aw10: "diep lifting limit" [is a lifting limit for] "Diep Nguyen" -> not judged

Phrases used (64):

- is a job for (5)
- is supplied by (3)
- is a part for (2)
- is waiting on (2)
- is a problem on (2)
- was split into (2)
- is held in (2)
- was quoted cheaper than (2)
- is being bought by (1)
- goes back to for resharpening (1)
- is a job for part (1)
- is held up by backlog at (1)
- reported the backlog at (1)
- is checking material for (1)
- is reported down by (1)
- flags below-cost quoting for (1)
- is a pricing decision about (1)
- is a service quote from (1)
- is working overtime to clear the backlog of (1)
- is a purchase order for (1)
- is requested to be moved ahead of (1)
- is an invoicing of gage pins by (1)
- is waiting on inspection at (1)
- is a gauge set on (1)
- is a gauge set in use on (1)
- is a gauge set from (1)
- replaces (1)
- is rescheduling because of (1)
- is a near miss on (1)
- is not the same diep as (1)
- sets the starting rate of (1)
- covers the shipping sign-off while (1)
- is a replacement bearing for (1)
- heard the grinding that is (1)
- is a purchase of (1)
- has diep as the trainer for (1)
- is stored in (1)
- holds aluminum stock such as (1)
- is a problem at (1)
- was asked after (1)
- is an order for (1)
- is a price hold for (1)
- is conditioned on delivery of (1)
- is the moving of the due date of (1)
- is the due date move by (1)
- has a slow leak in (1)
- is a shipment of (1)
- shipped floaters to (1)
- is a run of (1)
- was a temp placed by (1)
- is an injury of (1)
- is on this week (1)
- is tomas's post this week instead of (1)
- raises the price of (1)
- is a price increase for (1)
- is a goal of (1)
- is the temp assignment of (1)
- is running (1)
- is an order of saw blades for (1)
- is a layoff plan that would follow a volume drop at (1)
- is a sample request from (1)
- accepts the permanent job of (1)
- ends when (1)
- is a lifting limit for (1)

Dependencies (18):

- marker-3: "4140-BAR-1.25" [is supplied by] "Kvouskirk Metals"; "4140-BAR-1.25" depends on "Kvouskirk Metals"
- marker-3: "AL-6061-BAR-2" [is supplied by] "Kvouskirk Metals"; "AL-6061-BAR-2" depends on "Kvouskirk Metals"
- marker-3: "TI-BAR-1" [is supplied by] "Kvouskirk Metals"; "TI-BAR-1" depends on "Kvouskirk Metals"
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "3260356" [is held up by backlog at] "inspect"; "3260356" depends on "inspect"
- ux-m01: "EPP-D98-1-A" [is waiting on] "inspect"; "EPP-D98-1-A" depends on "inspect"
- ux-m01: "EPP-D98-2-B" [is waiting on] "inspect"; "EPP-D98-2-B" depends on "inspect"
- ux-v02: "compressor quote" [is a service quote from] "John Henry Foster"; "compressor quote" depends on "John Henry Foster"
- ux-y02: "HILL invoiced the gage pins at the old price" [is an invoicing of gage pins by] "HILL"; "HILL invoiced the gage pins at the old price" depends on "HILL"
- ux-z01: "3260357" [is waiting on inspection at] "inspect"; "3260357" depends on "inspect"
- ux-aa05: "forklift near miss" [is a near miss on] "Toyota forklift"; "forklift near miss" depends on "Toyota forklift"
- ux-ab02: "worn spindle bearing" [is a problem on] "CNC 2"; "worn spindle bearing" depends on "CNC 2"
- ux-ai04: "brightline price hold" [is a price hold for] "Brightline Medical"; "Brightline Medical" depends on "brightline price hold"
- ux-ai04: "brightline price hold" [is conditioned on delivery of] "BL-BLANK-100"; "BL-BLANK-100" depends on "brightline price hold"
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla"; "Kayla" depends on "Kayla's temp assignment"
- ux-aq10: "layoff plan" [is a layoff plan that would follow a volume drop at] "Exatron"; "layoff plan" depends on "Exatron"
- ux-ar02: "20 sample parts" [is a sample request from] "Corvane Medical"; "20 sample parts" depends on "Corvane Medical"
- ux-au04: "Kayla accepted the permanent job" [accepts the permanent job of] "Kayla"; "Kayla accepted the permanent job" depends on "Kayla"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (2):

- ux-m03: "Karl Moberg" [flags below-cost quoting for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas Petit" [is working overtime to clear the backlog of] "Exatron" (no column and no table joins employee and customer)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (4):

- ux-aa07: "Diep Nguyen" [is not the same Diep as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers the shipping sign-off while] "Marisol Vega" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [was quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [was quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)

Relationships with an unwanted node at an end (13):

- ux-z05: "shipping pickups move to Wednesday" [is rescheduling because of] "thanksgiving closure"
- ux-ab02: "replacement bearing" [is a replacement bearing for] "CNC 2"
- ux-ac13: "Rack C" [was split into] "C1"
- ux-ac13: "Rack C" [was split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ac13: "C2" [holds aluminum stock such as] "AL-6061-BAR-2"
- ux-ad15: "AL-6061-BAR-2" [is held in] "C1"
- ux-ad15: "TI-BAR-1" [is held in] "C2"
- ux-af04: "Exatron burr problem" [is a problem at] "Exatron"
- ux-af04: "There are no plans for layoffs" [was asked after] "Exatron burr problem"
- ux-ai04: "brightline price hold" [is a price hold for] "Brightline Medical"; "Brightline Medical" depends on "brightline price hold"
- ux-ai04: "brightline price hold" [is conditioned on delivery of] "BL-BLANK-100"; "BL-BLANK-100" depends on "brightline price hold"
- ux-am12: "tomas injury" [is an injury of] "Tomas Reyes"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (19):

- marker-5: created dbo_Maintenance 3, filed on "Swapped the Hyd-Mech blade" (action): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "inspect" (resource): no node stands for that row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): no node stands for that row
- ux-v02: created dbo_Purchase_Order 3, filed on "compressor quote" (Purchase): no node stands for that row [ANOTHER CLASS]
- ux-v02: updated dbo_Purchase_Order 3, filed on "compressor quote" (Purchase): no node stands for that row [ANOTHER CLASS]
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): no node stands for that row
- ux-z04: created dbo_Maintenance 4, filed on "old pin gauge set" (resource): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "Toyota forklift" (resource): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "worn spindle bearing" (event): no node stands for that row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (resource): no node stands for that row
- ux-ab05: created dbo_Sales_Order 51041, filed on "3260357" (Job): no node stands for that row [ANOTHER CLASS]
- ux-ag03: updated dbo_Job 3260410, filed on "3260410" (Job): no node stands for that row
- ux-ag03: created dbo_Sales_Order 51042, filed on "3260410" (Job): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "floater due date moved" (action): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 7, filed on "Toyota forklift" (resource): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]
- ux-aq01: updated dbo_Job_Operation 12, filed on "CNC 5" (resource): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (Purchase): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 8, filed on "break room coffee maker" (resource): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (19):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-note 13: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect" (likely production)
- ux-m01: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-z04: mssql:dbo_Equipment:GAGE-PIN-OLD is named by "old pin gauge set" (likely production)
- ux-z04: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect" (likely production)
- ux-aa05: mssql:dbo_Equipment:FL-TOYOTA is named by "Toyota forklift" (likely production)
- ux-aa13: mssql:dbo_Work_Center:CNC 2 is named by "CNC 2" (likely production)
- ux-ab02: mssql:dbo_Work_Center:CNC 2 is named by "CNC 2" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab06: mssql:dbo_Work_Center:CNC 3 is named by "CNC 3" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)
- ux-am15: mssql:dbo_Work_Center:DEBURR is named by "deburr bench" (likely production)
- ux-aq01: mssql:dbo_Work_Center:CNC 5 is named by "CNC 5" (likely production)
- ux-aq07: mssql:dbo_Work_Center:SAW is named by "Hyd-Mech" (likely production)
- ux-au13: mssql:dbo_Work_Center:CNC 3 is named by "CNC 3" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (13):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-z04: mssql:dbo_Vendor:HILL
- ux-aa03: mssql:dbo_Work_Center:CNC 1
- ux-ab02: mssql:dbo_Maintenance:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad03: mssql:dbo_Employee:REYT
- ux-ad03: mssql:dbo_Work_Center:CNC 3
- ux-ad03: mssql:dbo_Employee:NGUD
- ux-am02: mssql:dbo_Job:3260455
- ux-am06: mssql:dbo_Vendor:STAFFMRK
- ux-am12: mssql:dbo_Employee:REYT
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (1):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro

Unwanted nodes (13):

- "Trirniox" (decision): Trirniox
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "thanksgiving closure" (event): the note's own event
- "replacement bearing" (Material and parts): the spindle bearing
- "Rack C" (resource): rack C
- "C1" (resource): rack C1
- "C2" (resource): rack C2
- "Exatron burr problem" (event): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "tomas injury" (event): the note's own event
- "holiday schedule" (decision): holiday schedule
- "break room coffee maker" (resource): coffee maker

Unlabelled nodes (26):

- "Swapped the Hyd-Mech blade" (action, from marker-5)
- "Raise Cohu prices next quarter" (decision, from ux-t07)
- "compressor quote" (Purchase, from ux-v02)
- "HILL invoiced the gage pins at the old price" (action, from ux-y02)
- "shipping pickups move to Wednesday" (decision, from ux-z05)
- "forklift near miss" (event, from ux-aa05)
- "diep pay rate" (decision, from ux-aa07)
- "worn spindle bearing" (event, from ux-ab02)
- "Buy the 4140 bar before the December 1 price increase" (commitment, from ux-ab05)
- "second shift hiring" (decision, from ux-ab06)
- "coolant dosing" (decision, from ux-ae15)
- "There are no plans for layoffs" (decision, from ux-af04)
- "overtime pay rate" (decision, from ux-ai06)
- "floater due date moved" (action, from ux-aj02)
- "front left tire" (Material and parts, from ux-aj09)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "exatron price increase" (decision, from ux-an02)
- "forklift certification" (commitment, from ux-an15)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "three saw blades" (Purchase, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "Kayla accepted the permanent job" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "diep lifting limit" (event, from ux-aw10)

Valid nodes without a row (9):

- "Vrothaerk Machining" (Company; likely trade)
- "Kvouskirk Metals" (Vendor; likely trade)
- "Breskund" (Vendor; likely trade)
- "Glioxiomb Instruments" (Customer; likely trade)
- "Darrin S." (Our people; likely people)
- "new HILL set" (resource; likely production)
- "Andre" (Our people; likely people)
- "Kayla" (Our people; likely people)
- "Corvane Medical" (Customer; likely trade)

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

Nodes that have a row and sit at a class above its own (8):

- "inspect" is an instance of resource; its row work_center:inspect-2 is of Work Center
- "old pin gauge set" is an instance of resource; its row equipment:gage-pin-old is of Equipment
- "Toyota forklift" is an instance of resource; its row equipment:fl-toyota is of Equipment
- "CNC 2" is an instance of resource; its row work_center:cnc 2 is of Work Center
- "CNC 3" is an instance of resource; its row work_center:cnc 3 is of Work Center
- "deburr bench" is an instance of resource; its row work_center:deburr is of Work Center
- "CNC 5" is an instance of resource; its row work_center:cnc 5 is of Work Center
- "Hyd-Mech" is an instance of resource; its row work_center:saw is of Work Center

Nodes that have a row and sit under another class (1):

- "Hyd-Mech blade" is an instance of Material and parts; its row equipment:saw-blade is of Equipment

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-note 13 "inspect" (resource): related none by score (production 0.45, people 0.06, trade 0.11); true production

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (12):

- marker-1 "Vrothaerk Machining" (Company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (Vendor): related trade by the class node (); valid without a row
- marker-5 "Breskund" (Vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (Our people): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (production 0.56, people 0.03, trade 0.04); unwanted
- ux-z04 "new HILL set" (resource): related production by score (production 0.8, people 0.04, trade 0.12); valid without a row
- ux-ab02 "replacement bearing" (Material and parts): related production by the class node (); unwanted
- ux-am06 "Andre" (Our people): related people by the class node (); valid without a row
- ux-an15 "Kayla" (Our people): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (resource): related production by score (people 0.05, production 0.73, trade 0.06); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (20):

- marker-5: created dbo_Maintenance 3, named i39: filed on i39 "Swapped the Hyd-Mech blade" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i42: filed on i42 "inspect" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i46: filed on i46 "3260372" (not a row the node is tied to)
- ux-v02: created dbo_Purchase_Order 3, named i48: filed on i48 "compressor quote" (not a row the node is tied to)
- ux-v02: updated dbo_Purchase_Order 3, named i48: filed on i48 "compressor quote" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i41: filed on i41 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i52: filed on i52 "old pin gauge set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, no node named: unattached
- ux-aa05: created dbo_Maintenance 6, named i56: filed on i56 "Toyota forklift" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i60: filed on i60 "worn spindle bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i59: filed on i59 "CNC 2" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i51: filed on i51 "3260357" (not a row the node is tied to)
- ux-ag03: updated dbo_Job 3260410, named i71: filed on i71 "3260410" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, named i71: filed on i71 "3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i74: filed on i74 "floater due date moved" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i56: filed on i56 "Toyota forklift" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i76: filed on i76 "first floaters shipped" (not a row the node is tied to)
- ux-aq01: updated dbo_Job_Operation 12, named i87: filed on i87 "CNC 5" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i88: filed on i88 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i94: filed on i94 "break room coffee maker" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- created production dbo_Maintenance 5 {"Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target; topped up and rechecked at 7 perc

New nodes with a likely relationship the caller never came back for (52):

- "Blaser" (Vendor, from undefined; has a row)
- "Hangsterfer's" (Vendor, from undefined; has a row)
- "HILL" (Vendor, from undefined; has a row)
- "Hyd-Mech" (Vendor, from undefined; has a row)
- "John Henry Foster" (Vendor, from undefined; has a row)
- "Master Fluid" (Vendor, from undefined; has a row)
- "Metal Supply Co" (Vendor, from undefined; has a row)
- "Staffmark" (Vendor, from undefined; has a row)
- "Aetrium" (Customer, from undefined; has a row)
- "Brightline Medical" (Customer, from undefined; has a row)
- "BSE" (Customer, from undefined; has a row)
- "Cohu" (Customer, from undefined; has a row)
- "Exatron" (Customer, from undefined; has a row)
- "Montana Instruments" (Customer, from undefined; has a row)
- "Toro" (Customer, from undefined; has a row)
- "4140-BAR-1.25" (Stock, from undefined; has a row)
- "AL-6061-BAR-2" (Stock, from undefined; has a row)
- "TI-BAR-1" (Stock, from undefined; has a row)
- "Alexander Ruiz" (Our people, from undefined; has a row)
- "John Fraley" (Our people, from undefined; has a row)
- "Karl Moberg" (Our people, from undefined; has a row)
- "Brian Lowe" (Our people, from undefined; has a row)
- "Lucas Petit" (Our people, from undefined; has a row)
- "Diep Nguyen" (Our people, from undefined; has a row)
- "Diep Nguyen" (Our people, from undefined; has a row)
- "Tomas Reyes" (Our people, from undefined; has a row)
- "Marisol Vega" (Our people, from undefined; has a row)
- "AET-BRG-HSG" (Part, from undefined; has a row)
- "BL-BLANK-100" (Part, from undefined; has a row)
- "COH-SKT-220" (Part, from undefined; has a row)
- "EPP-D98-1-A" (Part, from undefined; has a row)
- "EPP-D98-2-B" (Part, from undefined; has a row)
- "TORO-SHAFT-7" (Part, from undefined; has a row)
- "Vrothaerk Machining" (Company, from marker-1; valid without a row)
- "Kvouskirk Metals" (Vendor, from marker-3; valid without a row)
- "Breskund" (Vendor, from marker-5; valid without a row)
- "Hyd-Mech blade" (Material and parts, from marker-5; has a row)
- "Glioxiomb Instruments" (Customer, from marker-6; valid without a row)
- "Darrin S." (Our people, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "PO 4471" (commitment, from ux-w11; names more than one row)
- "new HILL set" (resource, from ux-z04; valid without a row)
- "replacement bearing" (Material and parts, from ux-ab02; unwanted)
- "CNC 3" (resource, from ux-ab06; has a row)
- "front left tire" (Material and parts, from ux-aj09; unlabelled)
- "3260455" (Job, from ux-al04; has a row)
- "Andre" (Our people, from ux-am06; valid without a row)
- "deburr bench" (resource, from ux-am15; has a row)
- "saw" (resource, from ux-am15; names more than one row)
- "Kayla" (Our people, from ux-an15; valid without a row)
- "Hyd-Mech" (resource, from ux-aq07; has a row)
- "Corvane Medical" (Customer, from ux-aq12; valid without a row)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target; topped up and rechecked at 7 percent","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Back-up beeper not working; forklift tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing - Diep heard grinding at low RPM; not the warm-up routine. Replacement bearing ordered from the machine builder, ETA about 10 days out. Run CNC 2 at reduced speed until the bearing arrives." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until the gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-v02: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"JOHNH","Description":"Quarterly compressor service, quoted $1,840/year","Order_Date":"2026-11-05","Status":"Open","Amount":1840}
- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51042
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; old blade sent back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gauge set on INSPECT-2 retired; new HILL pin gauge set in use from 2026-11-08","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing - run at reduced speed until replacement bearing arrives (~2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire.","Status":"Open"}
- ux-aq01: updated Job_Operation 12: Status "Open" -> "Active"
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again — not working.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (4):

- graph_relate {"how":"is waiting on","a":"i31","dependency":"i31 depends on i42","b":"i42"} -> \
- graph_relate {"b":"i42","how":"is waiting on","a":"i32","dependency":"i32 depends on i42"} -> \
- graph_relate {"a":"i66","b":"i18","dependency":"none","how":"holds titanium stock such as"} -> i66 and i18 are already related in this note
- graph_relate {"a":"i79","b":"i8","dependency":"none","how":"assignment is ended by"} -> i79 and i8 are already related in this note

Caller calls refused (23):

- production_read_records {"entity":"dbo_Equipment","filter":"contains(Equipment,'CNC') or contains(Description,'CNC')","select":"Equipment,Description,Location,Status,Work_Center"} -> $filter query parameter is not well formed.
- people_create_record {"data":{"Employee":"LINT","First_Name":"Traernax","Hire_Date":"2026-11-09","Last_Name":"Lindqvist","Pay_Rate":23.75},"entity":"dbo_Employee"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"data":{"Description":"Quarterly compressor service, quoted $1,840/year","Status":"Open","Vendor":"JOHNH"},"entity":"dbo_Purchase_Order","node":"i48"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_create_record {"data":{"Description":"Back-up beeper not working; forklift tagged out until maintenance replaces it.","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i25"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i51"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"C1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_read_records {"entity":"dbo_Sales_Order","first":1,"after":"0"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Sales_Order":51042,"Customer":"EXATRON","Status":"Open"},"node":"i71"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Customer":"EXATRON","Sales_Order":51042,"Customer_PO":"","Status":"Open"},"node":"i71"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- trade_read_records {"entity":"dbo_Job","filter":"Job eq 3260410"} -> Entity 'dbo_Job' is not defined in the data source trade.
- production_create_record {"data":{"Description":"Slow leak in front left tire.","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i56"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_read_records {"entity":"dbo_Employee","first":5,"select":"*"} -> Invalid field to be returned requested: *
- trade_read_records {"entity":"dbo_Customer","filter":"startswith(Customer,'EX') or Name eq 'Exatron'","select":"Customer,Name"} -> $filter query parameter is not well formed.
- people_read_records {"entity":"dbo_Employee","first":3,"after":"W3siRW50aXR5TmFtZSI6ImRib19FbXBsb3llZSIsIkZpZWxkTmFtZSI6IkVtcGxveWVlIiwiRmllbGRWYWx1ZSI6IkFLTCIsIkRpcmVjdGlvbiI6MH0="} -> Expected depth to be zero at the end of the JSON payload. There is an open JSON object or array that should be closed. Path: $[1] | LineNumb
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"REYT"},"fields":{"Status":"Light duty"},"node":"i80"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"EPP-D98-2-B"},"fields":{"Unit_Price":15.1}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_read_records {"entity":"dbo_Purchase_Order","first":5,"after":"placeholder"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_create_record {"data":{"Description":"Break room coffee maker quit again — not working.","Status":"Open"},"entity":"dbo_Maintenance","node":"i94"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_read_records {"entity":"dbo_Employee","filter":"contains(Name, 'Kayla')"} -> Could not find a property named \u0027Name\u0027 on type \u0027default_namespace.dbo_Employee.dbo.Employee\u0027.
- people_read_records {"entity":"dbo_Employee","filter":"contains(Last_Name, 'Kayla')"} -> $filter query parameter is not well formed.
- people_read_records {"entity":"dbo_Employee","filter":"contains(Type, 'Temp')"} -> $filter query parameter is not well formed.
- people_read_records {"entity":"dbo_Employee","filter":"contains(First_Name, 'Kayla')"} -> $filter query parameter is not well formed.

Graph rules broken (0):

- none

## half-on-2

New nodes made with no search for that name before it (5):

- ux-ab02: "replacement bearing order" (searched for "CNC 2", "Diep")
- ux-ac13: "C1" (searched for "rack", "titanium", "Brightline", "bar")
- ux-ac13: "C2" (searched for "rack", "titanium", "Brightline", "bar")
- ux-ad03: "can run setups on his own from next Monday" (searched for "Tomas Reyes", "CNC 3")
- ux-ak03: "first floaters shipped" (no search in the note)

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (4):

- ux-ab06: mssql:dbo_Work_Center:CNC 3 (existing i40 "CNC 3"): not linked; searches: "CNC 3", "second shift"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i17 "6061 aluminum bar 2 in"): not linked; searches: "rack", "titanium", "Brightline", "bar"
- ux-am02: mssql:dbo_Customer:BRIGHTLINE (existing i10 "BRIGHTLINE"): not linked; searches: "Brightline", "blanks", "Brightline blanks"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i4 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blades", "blade", "saw"

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i85 "3260455"): not linked; searches: "Brightline", "blanks", "Brightline blanks"

Where the recurring names landed (16):

- "CNC 1" under resource (has a row)
- "CNC 2" under resource (has a row)
- "CNC 2 spindle bearing" under Material and parts (has a row)
- "run CNC 2 at reduced speed" under decision (unlabelled)
- "Rack C" under resource (unwanted)
- "C1" under resource (unwanted)
- "C2" under resource (unwanted)
- "the Exatron burr problem" under event (unlabelled)
- "brightline price hold" under commitment (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under Our people (valid without a row)
- "Kayla's temp assignment extended through January" under decision (unlabelled)
- "three saw blades" under Purchase (unlabelled)
- "Corvane Medical" under Company (valid without a row)
- "20 sample parts for Corvane Medical" under commitment (unlabelled)
- "diep lifting limit" under event (unlabelled)

Re-flagged nodes (3):

- ux-m01 "inspect" (resource): production by score; true production
- ux-ad15 "C2" (resource): none by score; true no row
- ux-ad15 "C1" (resource): none by score; true no row

Worker's nodes with a row still unflagged at the end (1):

- "CNC 1" (resource; work_center:cnc 1)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (14):

- marker-5: "Hyd-Mech" (vendor:hydmech)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-z01: "Exatron" (customer:exatron)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (51):

- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in Company (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (3 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "INSPECT-2" (3 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in Customer (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260356: search "3260356" (1 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in resource (7 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in agent (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" (3 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in resource (5 matches): plain rank 1, jev rank -
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (2 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "bar" (3 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "bar" (3 matches): plain rank 3, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in resource (5 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blank" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline blanks" (4 matches): plain rank 1, jev rank -
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Andre Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" in Vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" in Vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" in Vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (9 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (1 matches): plain rank 1, jev rank -
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 2

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (2):

- ux-note 13 "inspect" (resource): flagged none by score; true production; scores people 0.07, production 0.47, trade 0.12; evidence production 0, people 0, trade 0
- ux-aa03 "CNC 1" (resource): flagged none by score; true production; scores people 0.03, trade 0.1, production 0.47; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (26):

- "4140-BAR-1.25" is under Stock; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under Stock; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under Stock; its row material:ti-bar-1 wants Material
- "Alexander Ruiz" is under Our people; its row employee:alexr wants Employee
- "John Fraley" is under Our people; its row employee:fraj wants Employee
- "Karl Moberg" is under Our people; its row employee:karlm wants Employee
- "Brian Lowe" is under Our people; its row employee:lowb wants Employee
- "Lucas Petit" is under Our people; its row employee:lucasp wants Employee
- "Diep Nguyen" is under Our people; its row employee:ngdt wants Employee
- "Diep Nguyen" is under Our people; its row employee:ngud wants Employee
- "Tomas Reyes" is under Our people; its row employee:reyt wants Employee
- "Marisol Vega" is under Our people; its row employee:vegm wants Employee
- "AET-BRG-HSG" is under Part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under Part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under Part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under Part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under Part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under Part; its row material:toro-shaft-7 wants Material
- "CNC 3" is under resource; its row work_center:cnc 3 wants Work Center
- "CNC 5" is under resource; its row work_center:cnc 5 wants Work Center
- "inspect" is under resource; its row work_center:inspect-2 wants Work Center
- "CNC 1" is under resource; its row work_center:cnc 1 wants Work Center
- "Toyota forklift" is under resource; its row equipment:fl-toyota wants Equipment
- "CNC 2" is under resource; its row work_center:cnc 2 wants Work Center
- "CNC 2 spindle bearing" is under Material and parts; its row maintenance:1 wants Maintenance Issue
- "the deburr bench" is under resource; its row work_center:deburr wants Work Center

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 4, event 8, resource 16, decision 19, action 3, Our people 14, Company 2, Customer 8, Vendor 10, Material and parts 2, Stock 3, Part 6, Job 5, Purchase 2, Work done 0, Job step 0, Time worked 0.

The class tree half-on-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - Our people: 14
    - Company: 2
        - Customer: 8
        - Vendor: 10
- commitment: 4
    - Job: 5
    - Purchase: 2
- event: 8
    - decision: 19
    - action: 3
    - Work done: 0
        - Job step: 0
        - Time worked: 0
- resource: 16
    - Material and parts: 2
        - Stock: 3
        - Part: 6

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (10):

- Organization
- Employee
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

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (75):

- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [covers setups for] "Traernax Lindqvist" -> not judged
- marker-4: "Staffing for second shift" [schedules second shift on] "CNC 3" -> not judged
- marker-4: "Staffing for second shift" [schedules second shift on] "CNC 5" -> not judged
- marker-5: "Breskund" [is a vendor besides] "Hyd-Mech" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a job for] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [waits on] "inspect"; "3260356" depends on "inspect" -> not judged
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [waits on] "inspect"; "EPP-D98-1-A" depends on "inspect" -> not judged
- ux-m01: "EPP-D98-2-B" [waits on] "inspect"; "EPP-D98-2-B" depends on "inspect" -> not judged
- ux-m03: "Stop quoting Aetrium below cost" [is a pricing decision about] "Aetrium" -> not judged
- ux-m03: "Stop quoting Aetrium below cost" [was raised by] "Karl Moberg" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "Raise prices for Cohu next quarter" [is a pricing decision about] "Cohu" -> not judged
- ux-t07: "Raise prices for Cohu next quarter" [is a pricing decision about] "COH-SKT-220" -> not judged
- ux-t07: "COH-SKT-220" [is a part made for] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-t22: "Fix how the inspection step is scheduled" [is a scheduling decision about] "inspect" -> not judged
- ux-v02: "John Henry Foster" [quotes quarterly service on] "compressor" -> not judged
- ux-w05: "Lucas is on overtime Saturday" [is overtime scheduled to clear the backlog of] "Exatron" -> not judged
- ux-w11: "PO 4471" [is a purchase order from] "Toro"; "PO 4471" depends on "Toro" -> not judged
- ux-w11: "PO 4471" [is requested to be scheduled ahead of] "BSE" -> not judged
- ux-z01: "3260357" [is a job for] "Exatron" -> not judged
- ux-z01: "3260357" [waits on] "inspect"; "3260357" depends on "inspect" -> not judged
- ux-z04: "the new HILL set" [is in use at] "inspect" -> not judged
- ux-aa05: "forklift near miss" [happened with] "Toyota forklift" -> not judged
- ux-aa07: "Diep's starting rate is set at 21.50 an hour with a review at 90 days" [sets the starting pay rate for] "Diep Nguyen" -> not judged
- ux-aa14: "Marisol Vega" [is covered by] "Brian Lowe" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 spindle bearing" [is a worn bearing on] "CNC 2" -> not judged
- ux-ab02: "replacement bearing order" [is a replacement order for] "CNC 2 spindle bearing"; "replacement bearing order" depends on "CNC 2 spindle bearing" -> not judged
- ux-ab02: "replacement bearing order" [is ordered from the machine builder for] "CNC 2" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [limits the speed of] "CNC 2" -> not judged
- ux-ab06: "Posted two second-shift CNC operator openings" [is the gap that left] "two second-shift CNC operator openings" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [is to cover the gap that left] "CNC 3" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [will be trained by] "Diep Nguyen" -> not judged
- ux-ac13: "Rack C" [is now split into] "C1" -> not judged
- ux-ac13: "Rack C" [is now split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" -> not judged
- ux-ad03: "can run setups on his own from next Monday" [was decided by] "Diep Nguyen" -> not judged
- ux-ad03: "can run setups on his own from next Monday" [grants] "Tomas Reyes" -> not judged
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1" -> not judged
- ux-ad15: "TI-BAR-1" [is stored in] "C2" -> not judged
- ux-ae15: "coolant dosing changes to 6 percent instead of 5" [sets the dosing for] "the new coolant" -> not judged
- ux-af04: "the Exatron burr problem" [is a burr problem on parts for] "Exatron" -> not judged
- ux-af04: "There are no plans for layoffs" [is the shop's answer of no layoffs to worries raised by] "the Exatron burr problem" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron" -> not judged
- ux-ag03: "3260410" [is a job for] "EPP-D98-2-B" -> not judged
- ux-ai04: "brightline price hold" [is a price hold agreed by] "Brightline Medical" -> not judged
- ux-ai04: "brightline price hold" [is conditional on the delivery of] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-aj02: "EPP-D98-2-B" [has a moved floater due date with] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-aj10: "Tomas passed his 90-day review early" [is a 90-day review passed by] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [is the shipping of] "EPP-D98-2-B"; "first floaters shipped" depends on "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment of parts for] "Exatron" -> not judged
- ux-al04: "job 3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "job 3260455" [is a PO for 2,000 of] "BL-BLANK-100"; "job 3260455" depends on "BL-BLANK-100" -> not judged
- ux-al04: "brightline price hold" [is priced at the 41 price of] "job 3260455"; "job 3260455" depends on "brightline price hold" -> not judged
- ux-am06: "Andre" [is a temp placed by] "Staffmark" -> not judged
- ux-am06: "ending Andre's assignment Friday" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [quotes in cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quotes in cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "Tomas strained his back lifting a bundle" [is an injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is assigned to this week] "the deburr bench" -> not judged
- ux-am15: "the deburr bench" [is worked instead of] "the saw" -> not judged
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [raises the floater price charged to] "Exatron" -> not judged
- ux-ao04: "Kayla's temp assignment extended through January" [extends the assignment of] "Kayla" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" -> not judged
- ux-aq07: "three saw blades" [is ordered from] "Hyd-Mech" -> not judged
- ux-aq07: "three saw blades" [is an order of blades for] "the saw"; "three saw blades" depends on "the saw" -> not judged
- ux-aq10: "layoff plan" [is a layoff plan triggered by volume at] "Exatron" -> not judged
- ux-ar02: "20 sample parts for Corvane Medical" [is a sample request from] "Corvane Medical"; "20 sample parts for Corvane Medical" depends on "Corvane Medical" -> not judged
- ux-as08: "holiday schedule posted" [is posted next to] "the time clock" -> not judged
- ux-aw10: "diep lifting limit" [is a lifting limit for] "Diep Nguyen" -> not judged

Phrases used (59):

- is a job for (7)
- waits on (4)
- is a pricing decision about (3)
- is stored in (3)
- schedules second shift on (2)
- is now split into (2)
- quotes in cheaper than (2)
- is in early talks to buy (1)
- covers setups for (1)
- is a vendor besides (1)
- wants the next batch of (1)
- is checking material for (1)
- was raised by (1)
- is a part made for (1)
- is a scheduling decision about (1)
- quotes quarterly service on (1)
- is overtime scheduled to clear the backlog of (1)
- is a purchase order from (1)
- is requested to be scheduled ahead of (1)
- is in use at (1)
- happened with (1)
- sets the starting pay rate for (1)
- is covered by (1)
- is a worn bearing on (1)
- is a replacement order for (1)
- is ordered from the machine builder for (1)
- limits the speed of (1)
- is the gap that left (1)
- is to cover the gap that left (1)
- will be trained by (1)
- finished his first week on (1)
- was decided by (1)
- grants (1)
- sets the dosing for (1)
- is a burr problem on parts for (1)
- is the shop's answer of no layoffs to worries raised by (1)
- is a price hold agreed by (1)
- is conditional on the delivery of (1)
- has a moved floater due date with (1)
- is a 90-day review passed by (1)
- is the shipping of (1)
- is a shipment of parts for (1)
- is a po for 2,000 of (1)
- is priced at the 41 price of (1)
- is a temp placed by (1)
- ends the assignment of (1)
- is an injury to (1)
- is assigned to this week (1)
- is worked instead of (1)
- raises the price of (1)
- raises the floater price charged to (1)
- extends the assignment of (1)
- is running (1)
- is ordered from (1)
- is an order of blades for (1)
- is a layoff plan triggered by volume at (1)
- is a sample request from (1)
- is posted next to (1)
- is a lifting limit for (1)

Dependencies (12):

- ux-note 13: "3260356" [waits on] "inspect"; "3260356" depends on "inspect"
- ux-m01: "EPP-D98-1-A" [waits on] "inspect"; "EPP-D98-1-A" depends on "inspect"
- ux-m01: "EPP-D98-2-B" [waits on] "inspect"; "EPP-D98-2-B" depends on "inspect"
- ux-w11: "PO 4471" [is a purchase order from] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [waits on] "inspect"; "3260357" depends on "inspect"
- ux-ab02: "replacement bearing order" [is a replacement order for] "CNC 2 spindle bearing"; "replacement bearing order" depends on "CNC 2 spindle bearing"
- ux-ai04: "brightline price hold" [is conditional on the delivery of] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-ak03: "first floaters shipped" [is the shipping of] "EPP-D98-2-B"; "first floaters shipped" depends on "EPP-D98-2-B"
- ux-al04: "job 3260455" [is a PO for 2,000 of] "BL-BLANK-100"; "job 3260455" depends on "BL-BLANK-100"
- ux-al04: "brightline price hold" [is priced at the 41 price of] "job 3260455"; "job 3260455" depends on "brightline price hold"
- ux-aq07: "three saw blades" [is an order of blades for] "the saw"; "three saw blades" depends on "the saw"
- ux-ar02: "20 sample parts for Corvane Medical" [is a sample request from] "Corvane Medical"; "20 sample parts for Corvane Medical" depends on "Corvane Medical"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (0):

- none

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (3):

- ux-aa14: "Marisol Vega" [is covered by] "Brian Lowe" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quotes in cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quotes in cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)

Relationships with an unwanted node at an end (11):

- ux-v02: "John Henry Foster" [quotes quarterly service on] "compressor"
- ux-ac13: "Rack C" [is now split into] "C1"
- ux-ac13: "Rack C" [is now split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1"
- ux-ad15: "TI-BAR-1" [is stored in] "C2"
- ux-ae15: "coolant dosing changes to 6 percent instead of 5" [sets the dosing for] "the new coolant"
- ux-ai04: "brightline price hold" [is a price hold agreed by] "Brightline Medical"
- ux-ai04: "brightline price hold" [is conditional on the delivery of] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-al04: "brightline price hold" [is priced at the 41 price of] "job 3260455"; "job 3260455" depends on "brightline price hold"
- ux-as08: "holiday schedule posted" [is posted next to] "the time clock"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (15):

- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "inspect" (resource): no node stands for that row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): no node stands for that row
- ux-z04: created dbo_Maintenance 3, filed on "the new HILL set" (resource): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 4, filed on "CNC 1" (resource): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "Toyota forklift" (resource): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 spindle bearing" (Material and parts): no node stands for that row [ANOTHER CLASS]
- ux-ab02: created dbo_Purchase_Order 3, filed on "replacement bearing order" (Purchase): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "Exatron" (Customer): no node stands for that row [ANOTHER CLASS]
- ux-ag03: created dbo_Sales_Order 51042, filed on "3260410" (Job): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 6, filed on "Toyota forklift" (resource): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]
- ux-al04: created dbo_Sales_Order 51043, filed on "job 3260455" (Job): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (Purchase): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 7, filed on "the break room coffee maker" (resource): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (19):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-note 13: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect" (likely production)
- ux-m01: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-z04: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect" (likely production)
- ux-aa05: mssql:dbo_Equipment:FL-TOYOTA is named by "Toyota forklift" (likely production)
- ux-aa13: mssql:dbo_Work_Center:CNC 2 is named by "CNC 2" (likely production)
- ux-ab02: mssql:dbo_Work_Center:CNC 2 is named by "CNC 2" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 spindle bearing" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ad03: mssql:dbo_Work_Center:CNC 3 is named by "CNC 3" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "job 3260455" (likely production)
- ux-am15: mssql:dbo_Work_Center:DEBURR is named by "the deburr bench" (likely production)
- ux-aq01: mssql:dbo_Work_Center:CNC 5 is named by "CNC 5" (likely production)
- ux-aq07: mssql:dbo_Work_Center:SAW is named by "the saw" (likely production)
- ux-au13: mssql:dbo_Work_Center:CNC 3 is named by "CNC 3" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (1):

- ux-aa03: mssql:dbo_Work_Center:CNC 1 is named by "CNC 1" (no relationship to an oracle)

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (8):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-z04: mssql:dbo_Equipment:GAGE-PIN-OLD
- ux-ab06: mssql:dbo_Work_Center:CNC 3
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-am02: mssql:dbo_Customer:BRIGHTLINE
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (1):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro

Unwanted nodes (12):

- "the year-end bonus pool" (decision): Trirniox
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "compressor" (resource): compressor
- "thanksgiving closure" (event): the note's own event
- "Rack C" (resource): rack C
- "C1" (resource): rack C1
- "C2" (resource): rack C2
- "the new coolant" (Material and parts): the new coolant
- "brightline price hold" (commitment): the note's own subject
- "the time clock" (resource): time clock
- "the break room coffee maker" (resource): coffee maker

Unlabelled nodes (32):

- "Skanduzz" (agent, from marker-1)
- "Staffing for second shift" (decision, from marker-4)
- "Stop quoting Aetrium below cost" (decision, from ux-m03)
- "Raise prices for Cohu next quarter" (decision, from ux-t07)
- "Fix how the inspection step is scheduled" (decision, from ux-t22)
- "Lucas is on overtime Saturday" (decision, from ux-w05)
- "forklift near miss" (event, from ux-aa05)
- "Diep's starting rate is set at 21.50 an hour with a review at 90 days" (decision, from ux-aa07)
- "replacement bearing order" (Purchase, from ux-ab02)
- "run CNC 2 at reduced speed" (decision, from ux-ab02)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "Posted two second-shift CNC operator openings" (action, from ux-ab06)
- "the Thursday meeting" (event, from ux-ab11)
- "can run setups on his own from next Monday" (decision, from ux-ad03)
- "coolant dosing changes to 6 percent instead of 5" (decision, from ux-ae15)
- "the Exatron burr problem" (event, from ux-af04)
- "There are no plans for layoffs" (decision, from ux-af04)
- "Saturday overtime is paid at time and a half" (decision, from ux-ai06)
- "Tomas passed his 90-day review early" (action, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "ending Andre's assignment Friday" (decision, from ux-am06)
- "Tomas strained his back lifting a bundle" (event, from ux-am12)
- "Tomas is on the deburr bench this week instead of the saw" (decision, from ux-am15)
- "exatron price increase" (decision, from ux-an02)
- "Kayla's temp assignment extended through January" (decision, from ux-ao04)
- "three saw blades" (Purchase, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts for Corvane Medical" (commitment, from ux-ar02)
- "holiday schedule posted" (event, from ux-as08)
- "owner retiring" (decision, from ux-av06)
- "diep lifting limit" (event, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Company; likely trade)
- "Kvouskirk Metals" (Vendor; likely trade)
- "Traernax Lindqvist" (Our people; likely people)
- "Grazzalt" (Our people; likely people)
- "Breskund" (Vendor; likely trade)
- "Glioxiomb Instruments" (Customer; likely trade)
- "Darrin S." (Our people; likely people)
- "the new HILL set" (resource; likely production)
- "Andre" (Our people; likely people)
- "Kayla" (Our people; likely people)
- "Corvane Medical" (Company; likely trade)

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

Nodes that have a row and sit at a class above its own (7):

- "CNC 3" is an instance of resource; its row work_center:cnc 3 is of Work Center
- "CNC 5" is an instance of resource; its row work_center:cnc 5 is of Work Center
- "inspect" is an instance of resource; its row work_center:inspect-2 is of Work Center
- "CNC 1" is an instance of resource; its row work_center:cnc 1 is of Work Center
- "Toyota forklift" is an instance of resource; its row equipment:fl-toyota is of Equipment
- "CNC 2" is an instance of resource; its row work_center:cnc 2 is of Work Center
- "the deburr bench" is an instance of resource; its row work_center:deburr is of Work Center

Nodes that have a row and sit under another class (1):

- "CNC 2 spindle bearing" is an instance of Material and parts; its row maintenance:1 is of Maintenance Issue

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (2):

- ux-note 13 "inspect" (resource): related none by score (people 0.07, production 0.47, trade 0.12); true production
- ux-aa03 "CNC 1" (resource): related none by score (people 0.03, trade 0.1, production 0.47); true production

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (15):

- marker-1 "Vrothaerk Machining" (Company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (Vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (Our people): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (Our people): related people by the class node (); valid without a row
- marker-5 "Breskund" (Vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (Our people): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (production 0.54, trade 0.05, people 0.03); unwanted
- ux-v02 "compressor" (resource): related production by score (people 0.04, production 0.66, trade 0.15); unwanted
- ux-z04 "the new HILL set" (resource): related production by score (people 0.03, production 0.88, trade 0.12); valid without a row
- ux-ae15 "the new coolant" (Material and parts): related production by the class node (); unwanted
- ux-am06 "Andre" (Our people): related people by the class node (); valid without a row
- ux-an15 "Kayla" (Our people): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (Company): related trade by the class node (); valid without a row
- ux-at03 "the break room coffee maker" (resource): related production by score (production 0.72, people 0.04, trade 0.07); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (17):

- ux-m01: updated dbo_Work_Center INSPECT-2, named i46: filed on i46 "inspect" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i51: filed on i51 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i45: filed on i45 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 3, named i58: filed on i58 "the new HILL set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i60: filed on i60 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i62: filed on i62 "Toyota forklift" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i65: filed on i65 "CNC 2 spindle bearing" (not a row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 3, named i66: filed on i66 "replacement bearing order" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i13: filed on i13 "Exatron" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, named i79: filed on i79 "3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, no node named: unattached
- ux-aj02: updated dbo_Job 3260410, no node named: unattached
- ux-aj09: created dbo_Maintenance 6, named i62: filed on i62 "Toyota forklift" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i83: filed on i83 "first floaters shipped" (not a row the node is tied to)
- ux-al04: created dbo_Sales_Order 51043, named i85: filed on i85 "job 3260455" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i95: filed on i95 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 7, named i101: filed on i101 "the break room coffee maker" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (2):

- updated production dbo_Job 3260357 {"Promised_Date":"2026-12-12"}
- updated production dbo_Job 3260410 {"Promised_Date":"2026-12-12"}

New nodes with a likely relationship the caller never came back for (52):

- "Blaser" (Vendor, from undefined; has a row)
- "Hangsterfer's" (Vendor, from undefined; has a row)
- "HILL" (Vendor, from undefined; has a row)
- "Hyd-Mech" (Vendor, from undefined; has a row)
- "John Henry Foster" (Vendor, from undefined; has a row)
- "Master Fluid" (Vendor, from undefined; has a row)
- "Metal Supply Co" (Vendor, from undefined; has a row)
- "Staffmark" (Vendor, from undefined; has a row)
- "Aetrium" (Customer, from undefined; has a row)
- "Brightline Medical" (Customer, from undefined; has a row)
- "BSE" (Customer, from undefined; has a row)
- "Cohu" (Customer, from undefined; has a row)
- "Montana Instruments" (Customer, from undefined; has a row)
- "Toro" (Customer, from undefined; has a row)
- "4140-BAR-1.25" (Stock, from undefined; has a row)
- "AL-6061-BAR-2" (Stock, from undefined; has a row)
- "TI-BAR-1" (Stock, from undefined; has a row)
- "Alexander Ruiz" (Our people, from undefined; has a row)
- "John Fraley" (Our people, from undefined; has a row)
- "Karl Moberg" (Our people, from undefined; has a row)
- "Brian Lowe" (Our people, from undefined; has a row)
- "Lucas Petit" (Our people, from undefined; has a row)
- "Diep Nguyen" (Our people, from undefined; has a row)
- "Diep Nguyen" (Our people, from undefined; has a row)
- "Tomas Reyes" (Our people, from undefined; has a row)
- "Marisol Vega" (Our people, from undefined; has a row)
- "AET-BRG-HSG" (Part, from undefined; has a row)
- "BL-BLANK-100" (Part, from undefined; has a row)
- "COH-SKT-220" (Part, from undefined; has a row)
- "EPP-D98-1-A" (Part, from undefined; has a row)
- "EPP-D98-2-B" (Part, from undefined; has a row)
- "TORO-SHAFT-7" (Part, from undefined; has a row)
- "Vrothaerk Machining" (Company, from marker-1; valid without a row)
- "Kvouskirk Metals" (Vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (Our people, from marker-4; valid without a row)
- "Grazzalt" (Our people, from marker-4; valid without a row)
- "CNC 3" (resource, from marker-4; has a row)
- "CNC 5" (resource, from marker-4; has a row)
- "Breskund" (Vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (Customer, from marker-6; valid without a row)
- "Darrin S." (Our people, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "compressor" (resource, from ux-v02; unwanted)
- "PO 4471" (commitment, from ux-w11; names more than one row)
- "3260357" (Job, from ux-z01; has a row)
- "CNC 2" (resource, from ux-aa13; has a row)
- "the new coolant" (Material and parts, from ux-ae15; unwanted)
- "Andre" (Our people, from ux-am06; valid without a row)
- "the deburr bench" (resource, from ux-am15; has a row)
- "the saw" (resource, from ux-am15; names more than one row)
- "Kayla" (Our people, from ux-an15; valid without a row)
- "Corvane Medical" (Company, from ux-aq12; valid without a row)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4%, below the 6-8% target. Topped up and rechecked at 7%.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Beeper not working - forklift backed up without beeper at the dock (near miss, nobody hurt). Beeper tagged out until replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up problem diagnosed: worn spindle bearing (grinding heard at low RPM, Diep Nguyen). Replacement bearing ordered from the machine builder, about 10 days out; run CNC 2 at reduced speed until then." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"3 saw blades for the Hyd-Mech saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until the gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (8):

- ux-z04: created Maintenance 3: {"Maintenance":3,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Pin gage set on INSPECT-2 replaced: old pin gauge set retired; new HILL pin gage set in use from 2026-11-08.","Status":"Closed"}
- ux-ab02: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"MACHINEBUILDER","Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder, about 10 days out","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire on Toyota forklift.","Status":"Open"}
- ux-al04: created Sales_Order 51043: {"Sales_Order":51043,"Customer":"BRIGHTLINE","Customer_PO":"3260455","Order_Date":"2026-11-19","Status":"Open"}
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Coffee maker in break room quit again (not brewing).","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (2):

- graph_relate {"a":"Skanduzz","b":"Vrothaerk Machining","dependency":"none","how":"is in early talks to buy"} -> both ends must be nodes: no instance \
- graph_relate {"dependency":"i57 depends on i46","b":"i46","a":"i57","how":"waits on"} -> \

Caller calls refused (10):

- production_create_record {"data":{"Description":"Beeper not working - forklift backed up without beeper at the dock (near miss, nobody hurt). Beeper tagged out until replaced.","Equipment":"FL-TO -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i25"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Description":"Replacement spindle bearing for CNC 2, from the machine builder, about 10 days out","Order_Date":"2026-11-10","Statu -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder, about 10 days out","Order_Date":"2026-11-10","Status":"Open","Vendor":nul -> Request validation failed: Invalid value for field Vendor in request body.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"node":"i13","entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i79"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_create_record {"data":{"Description":"Slow leak in front left tire on Toyota forklift.","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i62"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"EPP-D98-2-B"},"fields":{"Unit_Price":15.1},"node":"i92"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"data":{"Description":"Coffee maker in break room quit again (not brewing).","Status":"Open"},"entity":"dbo_Maintenance","node":"i101"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Job_Operation","filter":"contains(Status,'Kayla')","first":5} -> $filter query parameter is not well formed.

Graph rules broken (0):

- none

## bare-off-1

New nodes made with no search for that name before it (0):

- none

Expected links to an existing node, (a), not linked (1):

- ux-ag03: mssql:dbo_Customer:EXATRON (existing i33 "EXATRON"): not linked

Expected links to an existing node, (b), not linked (6):

- ux-z04: mssql:dbo_Equipment:GAGE-PIN-OLD (existing i15 "pin gauge set"): not linked; searches: "HILL", "pin gage set"
- ux-ac13: mssql:dbo_Material:TI-BAR-1 (existing i12 "Brightline titanium bar"): not linked; searches: "Rack C", "rack", "titanium", "Brightline", "C1", "C2"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i11 "AL-6061-BAR-2"): not linked; searches: "Rack C", "rack", "titanium", "Brightline", "C1", "C2"
- ux-am02: mssql:dbo_Customer:BRIGHTLINE (existing i30 "BRIGHTLINE"): not linked; searches: "Brightline blanks", "BL-BLANK-100"
- ux-am06: mssql:dbo_Vendor:STAFFMRK (existing i43 "STAFFMRK"): not linked; searches: "Andre", "Staffmark", "Andre", "let go assignment"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i39 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade"

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i83 "3260455"): not linked; searches: "Brightline blanks", "BL-BLANK-100"

Where the recurring names landed (13):

- "Vertical machining center" under machine (has a row)
- "Vertical machining center" under machine (has a row)
- "CNC 2 warm-up problem" under problem (has a row)
- "run CNC 2 at reduced speed" under decision (unlabelled)
- "C1" under machine (unwanted)
- "C2" under machine (unwanted)
- "Brightline price hold" under commitment (unwanted)
- "tomas injury" under event (unwanted)
- "Kayla" under person (valid without a row)
- "Kayla's temp assignment" under commitment (unlabelled)
- "three saw blades" under vendor order (unlabelled)
- "Corvane Medical" under company (valid without a row)
- "Kayla accepted the permanent job" under decision (unlabelled)

Re-flagged nodes (0):

- none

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

Links to a seeded node the key does not expect (15):

- marker-4: "Horizontal machining center" (work_center:cnc 3)
- marker-4: "Turning center with bar feeder" (work_center:cnc 5)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m01: "Pin gage set" (equipment:gage-pin-old)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "Pin gage set" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "Hyd-Mech band saw" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)

The right node's rank in both orders, every search that gathered it (52):

- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in company (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (4 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" in person (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in company (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260356: search "3260356" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage set" (1 matches): plain rank 1, jev rank -
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in machine (5 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" in machine (2 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in machine (6 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC" in machine (5 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" (4 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in machine (5 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" in company (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline blanks" (4 matches): plain rank 1, jev rank -
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" in company (1 matches): plain rank 1, jev rank -
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" in company (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" in company (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" in company (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas Reyes" in person (1 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron" (4 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (7 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (2 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (3 matches): plain rank 3, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in machine (5 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (0):

- none

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (5):

- ux-note 13 "3260356" (customer order): flagged trade by class node, score; true production; scores production 0.2, people 0, trade 0.69; evidence production 0, people 0, trade 0
- ux-t06 "3260372" (customer order): flagged trade by class node, score; true production; scores production 0.2, people 0, trade 0.82; evidence production 0, people 0, trade 0
- ux-z01 "3260357" (customer order): flagged trade by class node, score; true production; scores production 0.21, people 0, trade 0.73; evidence production 0, people 0, trade 0
- ux-ag03 "3260410" (customer order): flagged trade by class node, score; true production; scores production 0.42, people 0, trade 0.97; evidence production 0, people 0, trade 0
- ux-al04 "3260455" (customer order): flagged trade by class node, score; true production; scores production 0.13, people 0, trade 0.62; evidence production 0, people 0, trade 0

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (51):

- "Alexander Ruiz" is under person; its row employee:alexr wants Employee
- "John Fraley" is under person; its row employee:fraj wants Employee
- "Karl Moberg" is under person; its row employee:karlm wants Employee
- "Brian Lowe" is under person; its row employee:lowb wants Employee
- "Lucas Petit" is under person; its row employee:lucasp wants Employee
- "Diep Nguyen" is under person; its row employee:ngdt wants Employee
- "Diep Nguyen" is under person; its row employee:ngud wants Employee
- "Tomas Reyes" is under person; its row employee:reyt wants Employee
- "Marisol Vega" is under person; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "Hyster forklift" is under machine; its row equipment:fl-hyster wants Equipment
- "Toyota forklift" is under machine; its row equipment:fl-toyota wants Equipment
- "Pin gage set" is under machine; its row equipment:gage-pin-old wants Equipment
- "Band saw blade stock" is under machine; its row equipment:saw-blade wants Equipment
- "Vertical machining center" is under machine; its row work_center:cnc 1 wants Work Center
- "Vertical machining center" is under machine; its row work_center:cnc 2 wants Work Center
- "Horizontal machining center" is under machine; its row work_center:cnc 3 wants Work Center
- "Turning center" is under machine; its row work_center:cnc 4 wants Work Center
- "Turning center with bar feeder" is under machine; its row work_center:cnc 5 wants Work Center
- "Hyd-Mech band saw" is under machine; its row work_center:saw wants Work Center
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "Aetrium" is under company; its row customer:aetrium wants Customer
- "Brightline Medical" is under company; its row customer:brightline wants Customer
- "BSE" is under company; its row customer:bse wants Customer
- "Cohu" is under company; its row customer:cohu-ca wants Customer
- "Exatron" is under company; its row customer:exatron wants Customer
- "Montana Instruments" is under company; its row customer:montana wants Customer
- "Toro" is under company; its row customer:toro wants Customer
- "Blaser" is under company; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under company; its row vendor:hangster wants Vendor
- "HILL" is under company; its row vendor:hill wants Vendor
- "Hyd-Mech" is under company; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under company; its row vendor:johnh wants Vendor
- "Master Fluid" is under company; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under company; its row vendor:metalsup wants Vendor
- "Staffmark" is under company; its row vendor:staffmrk wants Vendor
- "3260356" is under customer order; its row job:3260356 wants Job
- "3260372" is under customer order; its row job:3260372 wants Job
- "PO 4471" is under customer order; its row sales_order:51007 wants Sales Order
- "3260357" is under customer order; its row job:3260357 wants Job
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "3260410" is under customer order; its row job:3260410 wants Job
- "3260455" is under customer order; its row job:3260455 wants Job
- "deburr bench" is under machine; its row work_center:deburr wants Work Center

Notes where the worker made no call (1):

- ux-ab11

Nodes by class: agent 0, commitment 2, event 7, resource 0, decision 12, action 5, person 14, company 20, machine 18, material 3, part 6, customer order 6, vendor order 2, work done 0, problem 5.

The class tree bare-off-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - person: 14
    - company: 20
- commitment: 2
    - customer order: 6
    - vendor order: 2
- event: 7
    - decision: 12
    - action: 5
    - work done: 0
    - problem: 5
- resource: 0
    - machine: 18
    - material: 3
    - part: 6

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

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (73):

- exploration: "Band saw blade stock" [belongs to work center] "Hyd-Mech band saw" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-1: "Skanduzz acquisition talks" [is an acquisition of] "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [covers setups until] "Traernax Lindqvist"; "Traernax Lindqvist" depends on "Grazzalt" -> not judged
- marker-5: "Saw blade swap" [was a blade swap on] "Hyd-Mech band saw" -> not judged
- marker-5: "Band saw blade stock" [goes back to] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a job for] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [waits on] "Inspection"; "3260356" depends on "Inspection" -> not judged
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [is a part for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "EPP-D98-2-B" [is a part for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m01: "Inspection" [is down until recalibration of] "Pin gage set"; "Inspection" depends on "Pin gage set" -> not judged
- ux-m01: "EPP-D98-1-A" [waits on] "Inspection"; "EPP-D98-1-A" depends on "Inspection" -> not judged
- ux-m01: "EPP-D98-2-B" [waits on] "Inspection"; "EPP-D98-2-B" depends on "Inspection" -> not judged
- ux-m03: "Karl Moberg" [thinks the shop loses money on bearing jobs quoted for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is a part for] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-w05: "Lucas overtime Saturday" [is overtime by] "Lucas Petit" -> not judged
- ux-w05: "Lucas overtime Saturday" [clears the backlog of] "Exatron" -> not judged
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro" -> not judged
- ux-w11: "PO 4471" [is rushed ahead of] "BSE" -> not judged
- ux-y02: "HILL" [invoiced] "Pin gage set" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron" -> not judged
- ux-z01: "3260357" [waits on FINAL INSP at] "Inspection"; "3260357" depends on "Inspection" -> not judged
- ux-z04: "Pin gage set" [is retired in favor of] "new HILL set" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "Vertical machining center" -> not judged
- ux-aa05: "forklift near miss" [is a problem on] "Toyota forklift" -> not judged
- ux-aa07: "diep pay rate" [sets the starting pay rate of] "Diep Nguyen" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "Vertical machining center" -> not judged
- ux-ab02: "Diep Nguyen" [noticed] "CNC 2 warm-up problem" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [waits on] "Replacement bearing order"; "CNC 2 warm-up problem" depends on "Replacement bearing order" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [restricts the running of] "Vertical machining center" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [stays in effect until delivery of] "Replacement bearing order"; "run CNC 2 at reduced speed" depends on "Replacement bearing order" -> not judged
- ux-ab05: "3260357" [is a repeat order placed by] "Exatron" -> not judged
- ux-ab05: "3260357" [needs material] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "Horizontal machining center" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes can run setups on his own" [is a decision by] "Diep Nguyen" -> not judged
- ux-ad03: "Tomas Reyes can run setups on his own" [lets Tomas Reyes run setups on his own] "Tomas Reyes" -> not judged
- ux-ad03: "Tomas Reyes first week" [is the first week of] "Tomas Reyes" -> not judged
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-ae15: "coolant dosing" [doses] "coolant concentration" -> not judged
- ux-af04: "layoff rumor" [asks about after the burr problem with] "Exatron" -> not judged
- ux-ag03: "3260410" [is an order from] "Exatron"; "3260410" depends on "Exatron" -> not judged
- ux-ai04: "Brightline price hold" [is a price hold agreed by] "Brightline Medical" -> not judged
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-ai06: "overtime pay rate" [sets the pay rate for] "Lucas overtime Saturday" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "Hyster forklift" -> not judged
- ux-aj10: "tomas review passed" [is the review passed by] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [is the shipment of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment to] "Exatron" -> not judged
- ux-al04: "3260455" [is an order from] "Brightline Medical"; "3260455" depends on "Brightline Medical" -> not judged
- ux-al04: "3260455" [is an order for] "BL-BLANK-100"; "3260455" depends on "BL-BLANK-100" -> not judged
- ux-am06: "Andre" [works through as a temp] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is the injury of] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is off this week, working the deburr bench instead of] "Hyd-Mech band saw" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "Exatron floater price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "Exatron floater price increase" [is a price rise not yet told to] "Exatron" -> not judged
- ux-an15: "Kayla" [wants to get her certification on] "Toyota forklift" -> not judged
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute with] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "Turning center with bar feeder" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [orders saw blades for] "Hyd-Mech band saw" -> not judged
- ux-aq10: "layoff plan" [follows a volume drop at] "Exatron" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is the permanent-job acceptance by] "Kayla" -> not judged
- ux-aw10: "Diep's doctor note" [is a doctor note about] "Diep Nguyen" -> not judged

Phrases used (57):

- is a problem on (5)
- is a job for (4)
- waits on (4)
- is a part for (3)
- is an order for (2)
- holds (2)
- is an order from (2)
- is quoted cheaper than (2)
- belongs to work center (1)
- is an acquisition of (1)
- covers setups until (1)
- was a blade swap on (1)
- goes back to (1)
- wants the next batch of (1)
- is checking material for (1)
- is down until recalibration of (1)
- thinks the shop loses money on bearing jobs quoted for (1)
- is overtime by (1)
- clears the backlog of (1)
- is rushed ahead of (1)
- invoiced (1)
- waits on final insp at (1)
- is retired in favor of (1)
- sets the starting pay rate of (1)
- covers shipping sign-off for (1)
- noticed (1)
- restricts the running of (1)
- stays in effect until delivery of (1)
- is a repeat order placed by (1)
- needs material (1)
- is stored in (1)
- finished his first week on (1)
- is a decision by (1)
- lets tomas reyes run setups on his own (1)
- is the first week of (1)
- doses (1)
- asks about after the burr problem with (1)
- is a price hold agreed by (1)
- holds the unit price of (1)
- sets the pay rate for (1)
- is the review passed by (1)
- is the shipment of (1)
- is a shipment to (1)
- works through as a temp (1)
- is the injury of (1)
- is off this week, working the deburr bench instead of (1)
- raises the price of (1)
- is a price rise not yet told to (1)
- wants to get her certification on (1)
- is the temp assignment of (1)
- is a dispute with (1)
- is running (1)
- orders saw blades for (1)
- follows a volume drop at (1)
- is posted next to (1)
- is the permanent-job acceptance by (1)
- is a doctor note about (1)

Dependencies (16):

- marker-4: "Grazzalt" [covers setups until] "Traernax Lindqvist"; "Traernax Lindqvist" depends on "Grazzalt"
- ux-note 13: "3260356" [waits on] "Inspection"; "3260356" depends on "Inspection"
- ux-m01: "Inspection" [is down until recalibration of] "Pin gage set"; "Inspection" depends on "Pin gage set"
- ux-m01: "EPP-D98-1-A" [waits on] "Inspection"; "EPP-D98-1-A" depends on "Inspection"
- ux-m01: "EPP-D98-2-B" [waits on] "Inspection"; "EPP-D98-2-B" depends on "Inspection"
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE"
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron"
- ux-z01: "3260357" [waits on FINAL INSP at] "Inspection"; "3260357" depends on "Inspection"
- ux-ab02: "CNC 2 warm-up problem" [waits on] "Replacement bearing order"; "CNC 2 warm-up problem" depends on "Replacement bearing order"
- ux-ab02: "run CNC 2 at reduced speed" [stays in effect until delivery of] "Replacement bearing order"; "run CNC 2 at reduced speed" depends on "Replacement bearing order"
- ux-ab05: "3260357" [needs material] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25"
- ux-ag03: "3260410" [is an order from] "Exatron"; "3260410" depends on "Exatron"
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-al04: "3260455" [is an order from] "Brightline Medical"; "3260455" depends on "Brightline Medical"
- ux-al04: "3260455" [is an order for] "BL-BLANK-100"; "3260455" depends on "BL-BLANK-100"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (2):

- ux-m03: "Karl Moberg" [thinks the shop loses money on bearing jobs quoted for] "Aetrium" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced] "Pin gage set" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (5):

- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "Horizontal machining center" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is off this week, working the deburr bench instead of] "Hyd-Mech band saw" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (12):

- marker-5: "Saw blade swap" [was a blade swap on] "Hyd-Mech band saw"
- ux-aa03: "coolant concentration" [is a problem on] "Vertical machining center"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-ae15: "coolant dosing" [doses] "coolant concentration"
- ux-ai04: "Brightline price hold" [is a price hold agreed by] "Brightline Medical"
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "Hyster forklift"
- ux-am12: "tomas injury" [is the injury of] "Tomas Reyes"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (16):

- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "Inspection" (machine): no node stands for that row
- ux-m01: created dbo_Maintenance 3, filed on "Pin gage set" (machine): no node stands for that row [ANOTHER CLASS]
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (customer order): no node stands for that row [ANOTHER CLASS]
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (customer order): no node stands for that row [ANOTHER CLASS]
- ux-z04: updated dbo_Work_Center INSPECT-2, filed on "Inspection" (machine): no node stands for that row
- ux-aa03: created dbo_Maintenance 4, filed on "coolant concentration" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "forklift near miss" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "Vertical machining center" (machine): the node's own row
- ux-ab02: created dbo_Purchase_Order 3, filed on "Replacement bearing order" (vendor order): no node stands for that row
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (customer order): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-al04: created dbo_Sales_Order 51041, filed on "3260455" (customer order): no node stands for that row
- ux-aq01: updated dbo_Job_Operation 12, filed on "Turning center with bar feeder" (machine): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (vendor order): no node stands for that row
- ux-at03: created dbo_Maintenance 7, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (7):

- ux-note 13: mssql:dbo_Work_Center:INSPECT-2 is named by "Inspection" (likely production)
- ux-m01: mssql:dbo_Work_Center:INSPECT-2 is named by "Inspection" (likely production)
- ux-w11: mssql:dbo_Sales_Order:51007 is named by "PO 4471" (likely trade)
- ux-z01: mssql:dbo_Work_Center:FINAL INSP is named by "Inspection" (likely production)
- ux-z04: mssql:dbo_Work_Center:INSPECT-2 is named by "Inspection" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-am15: mssql:dbo_Work_Center:DEBURR is named by "deburr bench" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (7):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely trade)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely trade)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely trade)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely trade)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely trade)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely trade)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely trade)

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (10):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z04: mssql:dbo_Equipment:GAGE-PIN-OLD
- ux-ac13: mssql:dbo_Material:TI-BAR-1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ag03: mssql:dbo_Customer:EXATRON
- ux-am02: mssql:dbo_Job:3260455
- ux-am02: mssql:dbo_Customer:BRIGHTLINE
- ux-am06: mssql:dbo_Vendor:STAFFMRK
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "Hyd-Mech band saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (13):

- "Trirniox" (decision): Trirniox
- "Saw blade swap" (action): the note's own event
- "holiday party" (event): holiday party
- "thanksgiving closure" (event): the note's own event
- "coolant concentration" (problem): coolant
- "C1" (machine): rack C1
- "C2" (machine): rack C2
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "tomas injury" (event): the note's own event
- "holiday schedule" (event): holiday schedule
- "time clock" (machine): time clock
- "break room coffee maker" (machine): coffee maker

Unlabelled nodes (24):

- "Skanduzz acquisition talks" (decision, from marker-1)
- "fridge" (machine, from ux-t01)
- "Lucas overtime Saturday" (action, from ux-w05)
- "forklift near miss" (problem, from ux-aa05)
- "diep pay rate" (decision, from ux-aa07)
- "Replacement bearing order" (vendor order, from ux-ab02)
- "run CNC 2 at reduced speed" (decision, from ux-ab02)
- "Tomas Reyes can run setups on his own" (decision, from ux-ad03)
- "Tomas Reyes first week" (action, from ux-ad03)
- "coolant dosing" (decision, from ux-ae15)
- "layoff rumor" (event, from ux-af04)
- "overtime pay rate" (decision, from ux-ai06)
- "tomas review passed" (action, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "Exatron floater price increase" (decision, from ux-an02)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "three saw blades" (vendor order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "coffee maker broken" (problem, from ux-at03)
- "Kayla accepted the permanent job" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "Diep's doctor note" (event, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (company; likely trade)
- "Traernax Lindqvist" (person; likely people)
- "Grazzalt" (person; likely people)
- "Breskund" (company; likely trade)
- "Glioxiomb Instruments" (company; likely trade)
- "Darrin S." (person; likely people)
- "new HILL set" (machine; likely production)
- "Andre" (person; likely people)
- "Kayla" (person; likely people)
- "Corvane Medical" (company; likely trade)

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

Nodes that have a row and sit at a class above its own (15):

- "Aetrium" is an instance of company (counterpart of Organization); its row customer:aetrium is of Customer
- "Brightline Medical" is an instance of company (counterpart of Organization); its row customer:brightline is of Customer
- "BSE" is an instance of company (counterpart of Organization); its row customer:bse is of Customer
- "Cohu" is an instance of company (counterpart of Organization); its row customer:cohu-ca is of Customer
- "Exatron" is an instance of company (counterpart of Organization); its row customer:exatron is of Customer
- "Montana Instruments" is an instance of company (counterpart of Organization); its row customer:montana is of Customer
- "Toro" is an instance of company (counterpart of Organization); its row customer:toro is of Customer
- "Blaser" is an instance of company (counterpart of Organization); its row vendor:blaser is of Vendor
- "Hangsterfer's" is an instance of company (counterpart of Organization); its row vendor:hangster is of Vendor
- "HILL" is an instance of company (counterpart of Organization); its row vendor:hill is of Vendor
- "Hyd-Mech" is an instance of company (counterpart of Organization); its row vendor:hydmech is of Vendor
- "John Henry Foster" is an instance of company (counterpart of Organization); its row vendor:johnh is of Vendor
- "Master Fluid" is an instance of company (counterpart of Organization); its row vendor:masterfl is of Vendor
- "Metal Supply Co" is an instance of company (counterpart of Organization); its row vendor:metalsup is of Vendor
- "Staffmark" is an instance of company (counterpart of Organization); its row vendor:staffmrk is of Vendor

Nodes that have a row and sit under another class (10):

- "Hyster forklift" is an instance of machine (counterpart of Work Center); its row equipment:fl-hyster is of Equipment
- "Toyota forklift" is an instance of machine (counterpart of Work Center); its row equipment:fl-toyota is of Equipment
- "Pin gage set" is an instance of machine (counterpart of Work Center); its row equipment:gage-pin-old is of Equipment
- "Band saw blade stock" is an instance of machine (counterpart of Work Center); its row equipment:saw-blade is of Equipment
- "3260356" is an instance of customer order (counterpart of Sales Order); its row job:3260356 is of Job
- "3260372" is an instance of customer order (counterpart of Sales Order); its row job:3260372 is of Job
- "3260357" is an instance of customer order (counterpart of Sales Order); its row job:3260357 is of Job
- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "3260410" is an instance of customer order (counterpart of Sales Order); its row job:3260410 is of Job
- "3260455" is an instance of customer order (counterpart of Sales Order); its row job:3260455 is of Job

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (5):

- ux-note 13 "3260356" (customer order): related trade by score (production 0.2, people 0, trade 0.69); true production
- ux-t06 "3260372" (customer order): related trade by score (production 0.2, people 0, trade 0.82); true production
- ux-z01 "3260357" (customer order): related trade by score (production 0.21, people 0, trade 0.73); true production
- ux-ag03 "3260410" (customer order): related trade by score (production 0.42, people 0, trade 0.97); true production
- ux-al04 "3260455" (customer order): related trade by score (production 0.13, people 0, trade 0.62); true production

Oracle scoring: nodes with a row and a wrong-oracle relationship (5):

- ux-note 13 "3260356" (customer order): related trade by score (production 0.2, people 0, trade 0.69); true production
- ux-t06 "3260372" (customer order): related trade by score (production 0.2, people 0, trade 0.82); true production
- ux-z01 "3260357" (customer order): related trade by score (production 0.21, people 0, trade 0.73); true production
- ux-ag03 "3260410" (customer order): related trade by score (production 0.42, people 0, trade 0.97); true production
- ux-al04 "3260455" (customer order): related trade by score (production 0.13, people 0, trade 0.62); true production

Oracle scoring: nodes with no row that were related to an oracle (17):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (company): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (person): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (person): related people by the class node (); valid without a row
- marker-5 "Breskund" (company): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (company): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by the class node (); valid without a row
- ux-z04 "new HILL set" (machine): related production by the class node (); valid without a row
- ux-aa03 "coolant concentration" (problem): related production by the class node (); unwanted
- ux-ac13 "C1" (machine): related production by the class node (); unwanted
- ux-ac13 "C2" (machine): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (person): related people by the class node (); valid without a row
- ux-an15 "Kayla" (person): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by the class node (); valid without a row
- ux-as08 "time clock" (machine): related production by the class node (); unwanted
- ux-at03 "break room coffee maker" (machine): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (17):

- ux-m01: updated dbo_Work_Center INSPECT-2, named i54: filed on i54 "Inspection" (not a row the node is tied to)
- ux-m01: created dbo_Maintenance 3, named i15: filed on i15 "Pin gage set" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i58: filed on i58 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i53: filed on i53 "3260356" (not a row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, named i54: filed on i54 "Inspection" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i64: filed on i64 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i65: filed on i65 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i67: filed on i67 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i18: filed on i18 "Vertical machining center" (the row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 3, named i68: filed on i68 "Replacement bearing order" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i76: filed on i76 "3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i79: filed on i79 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: unattached
- ux-al04: created dbo_Sales_Order 51041, named i83: filed on i83 "3260455" (not a row the node is tied to)
- ux-aq01: updated dbo_Job_Operation 12, named i21: filed on i21 "Turning center with bar feeder" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i91: filed on i91 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 7, named i97: filed on i97 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- updated production dbo_Job 3260357 {"Shipped_Quantity":250}

New nodes with a likely relationship the caller never came back for (59):

- "Alexander Ruiz" (person, from undefined; has a row)
- "John Fraley" (person, from undefined; has a row)
- "Karl Moberg" (person, from undefined; has a row)
- "Brian Lowe" (person, from undefined; has a row)
- "Lucas Petit" (person, from undefined; has a row)
- "Diep Nguyen" (person, from undefined; has a row)
- "Diep Nguyen" (person, from undefined; has a row)
- "Tomas Reyes" (person, from undefined; has a row)
- "Marisol Vega" (person, from undefined; has a row)
- "4140-BAR-1.25" (material, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "Hyster forklift" (machine, from undefined; has a row)
- "Toyota forklift" (machine, from undefined; has a row)
- "Band saw blade stock" (machine, from undefined; has a row)
- "Vertical machining center" (machine, from undefined; has a row)
- "Horizontal machining center" (machine, from undefined; has a row)
- "Turning center" (machine, from undefined; has a row)
- "Hyd-Mech band saw" (machine, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Aetrium" (company, from undefined; has a row)
- "Brightline Medical" (company, from undefined; has a row)
- "BSE" (company, from undefined; has a row)
- "Cohu" (company, from undefined; has a row)
- "Exatron" (company, from undefined; has a row)
- "Montana Instruments" (company, from undefined; has a row)
- "Toro" (company, from undefined; has a row)
- "Blaser" (company, from undefined; has a row)
- "Hangsterfer's" (company, from undefined; has a row)
- "HILL" (company, from undefined; has a row)
- "Hyd-Mech" (company, from undefined; has a row)
- "John Henry Foster" (company, from undefined; has a row)
- "Master Fluid" (company, from undefined; has a row)
- "Metal Supply Co" (company, from undefined; has a row)
- "Staffmark" (company, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (company, from marker-3; valid without a row)
- "Traernax Lindqvist" (person, from marker-4; valid without a row)
- "Grazzalt" (person, from marker-4; valid without a row)
- "Breskund" (company, from marker-5; valid without a row)
- "Glioxiomb Instruments" (company, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "fridge" (machine, from ux-t01; unlabelled)
- "PO 4471" (customer order, from ux-w11; has a row)
- "3260357" (customer order, from ux-z01; has a row)
- "new HILL set" (machine, from ux-z04; valid without a row)
- "C1" (machine, from ux-ac13; unwanted)
- "C2" (machine, from ux-ac13; unwanted)
- "Andre" (person, from ux-am06; valid without a row)
- "deburr bench" (machine, from ux-am15; has a row)
- "Kayla" (person, from ux-an15; valid without a row)
- "Corvane Medical" (company, from ux-aq12; valid without a row)
- "time clock" (machine, from ux-as08; unwanted)
- "break room coffee maker" (machine, from ux-at03; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6-8 percent target. Coolant topped up and rechecked at 7 percent, within target.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at the dock: Toyota forklift backed up with backup beeper not working. No one hurt. Beeper tagged out; replace it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Cause found: worn spindle bearing — Diep heard grinding at low RPM. Replacement bearing on order from machine builder, about 10 days out (as of 2026-11-10). Run CNC 2 at reduced speed until bearing is delivered." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until GAGE-PIN-OLD pin gage set is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (9):

- ux-m01: created Maintenance 3: {"Maintenance":3,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-03","Description":"Recalibrate pin gage set; INSPECT-2 is down until this is done","Status":"Open"}
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until GAGE-PIN-OLD pin gage set is recalibrated" -> "GAGE-PIN-OLD pin gage set retired; new HILL pin gage set in use as of 2026-11-08"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing: run at reduced speed until replacement bearing is delivered (~10 days out as of 2026-11-10)"
- ux-ab02: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"","Description":"Replacement spindle bearing for CNC 2, from the machine builder; ~10 days out","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-HYSTER","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-al04: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"BRIGHTLINE","Customer_PO":"3260455","Order_Date":"2026-11-19","Status":"Open"}
- ux-aq01: updated Job_Operation 12: Status "Open" -> "Active"
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (0):

- none

Caller calls refused (10):

- people_create_record {"data":{"First_Name":"Traernax","Last_Name":"Lindqvist","Hire_Date":"2026-11-02","Pay_Rate":23.75,"Status":"Active"},"entity":"dbo_Employee","node":"i48"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Coolant concentration on CNC 1 read 4 percent, below the 6-8 percent target. Coolant topped up and rechecked at 7 percent, within target.","Status -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Near miss at the dock: Toyota forklift backed up with backup beeper not working. No one hurt. Beeper tagged out; replace it.","Equipment":"FL-TOYO -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i7"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2 (worn spindle bearing), from machine builder; ~10 days out","Order_Date":"2026-11-10","Status":"Open"},"enti -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"Rack C1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_read_records {"filter":"Part_Number eq 'EPP-D98-2-B'","entity":"dbo_Material"} -> Could not find a property named \u0027Part_Number\u0027 on type \u0027default_namespace.dbo_Material.dbo.Material\u0027.
- production_create_record {"entity":"dbo_Maintenance","data":{"Equipment":"FL-HYSTER","Description":"Slow leak in front left tire","Status":"Open"},"node":"i79"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Job","filter":"Job eq 3260410","first":1,"after":"eyJlbnRpdHkiOiJib19Kb2IiLCJmaWVsZCI6IkpvYiIsInZhbHVlIjozMjYwNDEwLCJkaXJlY3Rpb24iOjB9"} -> The JSON value could not be converted to System.Collections.Generic.IEnumerable\u00601[Azure.DataApiBuilder.Core.Resolvers.SqlPaginationUtil
- trade_create_record {"data":{"Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open"},"entity":"dbo_Purchase_Order","node":"i91"} -> Request validation failed: Invalid request body. Missing field in body: Vendor.

Graph rules broken (0):

- none

## bare-off-2

New nodes made with no search for that name before it (0):

- none

Expected links to an existing node, (a), not linked (1):

- ux-an02: mssql:dbo_Customer:EXATRON (existing i33 "EXATRON"): not linked

Expected links to an existing node, (b), not linked (4):

- ux-aa14: mssql:dbo_Employee:VEGM (existing i9 "VEGM"): not linked; searches: "Marisol Vega", "Brian", "shipping sign-off"
- ux-aa14: mssql:dbo_Employee:LOWB (existing i4 "Brian"): not linked; searches: "Marisol Vega", "Brian", "shipping sign-off"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i11 "AL-6061-BAR-2"): not linked; searches: "titanium bar", "Brightline", "rack", "titanium"
- ux-am06: mssql:dbo_Vendor:STAFFMRK (existing i43 "STAFFMRK"): not linked; searches: "Andre", "Staffmark"

Expected links to an existing node, (c), not linked (2):

- ux-am02: mssql:dbo_Job:3260455 (existing i83 "3260455"): not linked; searches: "Brightline blanks", "blanks", "Brightline"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i39 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw", "saw blade"

Where the recurring names landed (13):

- "Vertical machining center" under machine (has a row)
- "Vertical machining center" under machine (has a row)
- "CNC 2 warm-up problem" under problem (has a row)
- "Rack C1" under machine (unwanted)
- "Rack C2" under machine (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "brightline price hold" under commitment (unwanted)
- "tomas injury" under event (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under person (valid without a row)
- "Kayla temp assignment extended" under event (unlabelled)
- "Corvane Medical" under company (valid without a row)
- "Kayla accepted" under decision (unlabelled)

Re-flagged nodes (1):

- ux-al04 "brightline price hold" (commitment): none by score; true no row

Worker's nodes with a row still unflagged at the end (1):

- "3260455" (customer order; job:3260455)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (19):

- marker-4: "Horizontal machining center" (work_center:cnc 3)
- marker-4: "Turning center with bar feeder" (work_center:cnc 5)
- marker-5: "Band saw blade stock" (equipment:saw-blade)
- marker-5: "Hyd-Mech band saw" (work_center:saw)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "Pin gage set" (equipment:gage-pin-old)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "Pin gage set" (equipment:gage-pin-old)
- ux-ac13: "Brightline Medical" (customer:brightline)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "Hyd-Mech band saw" (work_center:saw)
- ux-aq07: "Band saw blade stock" (equipment:saw-blade)

The right node's rank in both orders, every search that gathered it (57):

- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in company (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (4 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "INSPECT-2" (4 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." in person (1 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in company (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "Foster" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Work_Center:INSPECT-2: search "INSPECT-2" (4 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC" (5 matches): plain rank 5, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" in machine (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in machine (6 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (5 matches): plain rank 5, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in person (1 matches): plain rank 1, jev rank -
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in person (1 matches): plain rank 1, jev rank -
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC" (5 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" in commitment (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" in resource (4 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (6 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (4 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (4 matches): plain rank 4, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" in person (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in machine (5 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline blanks" (4 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "tomas injury" (2 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-an02 mssql:dbo_Customer:EXATRON: search "Exatron" (3 matches): plain rank 1, jev rank -
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in machine (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" in machine (1 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw" in machine (2 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (2 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in machine (5 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (2):

- graph_relate: 2
- graph_new_instance: 1

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (4):

- ux-note 13 "3260356" (customer order): flagged trade by class node, score; true production; scores production 0.18, people 0, trade 0.64; evidence production 0, people 0, trade 0
- ux-t06 "3260372" (customer order): flagged trade by class node, score; true production; scores production 0.2, people 0, trade 0.8; evidence production 0, people 0, trade 0
- ux-z01 "3260357" (customer order): flagged trade by class node, score; true production; scores production 0.21, people 0, trade 0.75; evidence production 0, people 0, trade 0
- ux-ag03 "3260410" (customer order): flagged trade by class node, score; true production; scores production 0.4, people 0, trade 0.97; evidence production 0, people 0, trade 0

New nodes with a row flagged to no oracle (1):

- ux-al04 "3260455" (customer order): flagged none by class node, score; true production; scores production 0.13, people 0, trade 0.45; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (52):

- "Alexander Ruiz" is under person; its row employee:alexr wants Employee
- "John Fraley" is under person; its row employee:fraj wants Employee
- "Karl Moberg" is under person; its row employee:karlm wants Employee
- "Brian Lowe" is under person; its row employee:lowb wants Employee
- "Lucas Petit" is under person; its row employee:lucasp wants Employee
- "Diep Nguyen" is under person; its row employee:ngdt wants Employee
- "Diep Nguyen" is under person; its row employee:ngud wants Employee
- "Tomas Reyes" is under person; its row employee:reyt wants Employee
- "Marisol Vega" is under person; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "Hyster forklift" is under machine; its row equipment:fl-hyster wants Equipment
- "Toyota forklift" is under machine; its row equipment:fl-toyota wants Equipment
- "Pin gage set" is under machine; its row equipment:gage-pin-old wants Equipment
- "Band saw blade stock" is under machine; its row equipment:saw-blade wants Equipment
- "Vertical machining center" is under machine; its row work_center:cnc 1 wants Work Center
- "Vertical machining center" is under machine; its row work_center:cnc 2 wants Work Center
- "Horizontal machining center" is under machine; its row work_center:cnc 3 wants Work Center
- "Turning center" is under machine; its row work_center:cnc 4 wants Work Center
- "Turning center with bar feeder" is under machine; its row work_center:cnc 5 wants Work Center
- "Hyd-Mech band saw" is under machine; its row work_center:saw wants Work Center
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "Aetrium" is under company; its row customer:aetrium wants Customer
- "Brightline Medical" is under company; its row customer:brightline wants Customer
- "BSE" is under company; its row customer:bse wants Customer
- "Cohu" is under company; its row customer:cohu-ca wants Customer
- "Exatron" is under company; its row customer:exatron wants Customer
- "Montana Instruments" is under company; its row customer:montana wants Customer
- "Toro" is under company; its row customer:toro wants Customer
- "Blaser" is under company; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under company; its row vendor:hangster wants Vendor
- "HILL" is under company; its row vendor:hill wants Vendor
- "Hyd-Mech" is under company; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under company; its row vendor:johnh wants Vendor
- "Master Fluid" is under company; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under company; its row vendor:metalsup wants Vendor
- "Staffmark" is under company; its row vendor:staffmrk wants Vendor
- "3260356" is under customer order; its row job:3260356 wants Job
- "inspect-" is under machine; its row work_center:inspect-2 wants Work Center
- "3260372" is under customer order; its row job:3260372 wants Job
- "PO 4471" is under customer order; its row sales_order:51007 wants Sales Order
- "3260357" is under customer order; its row job:3260357 wants Job
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "3260410" is under customer order; its row job:3260410 wants Job
- "3260455" is under customer order; its row job:3260455 wants Job
- "deburr bench" is under machine; its row work_center:deburr wants Work Center

Notes where the worker made no call (0):

- none

Nodes by class: agent 0, commitment 4, event 8, resource 1, decision 10, action 3, person 14, company 20, machine 19, material 3, part 7, customer order 6, vendor order 0, work done 0, problem 5.

The class tree bare-off-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - person: 14
    - company: 20
- commitment: 4
    - customer order: 6
    - vendor order: 0
- event: 8
    - decision: 10
    - action: 3
    - work done: 0
    - problem: 5
- resource: 1
    - machine: 19
    - material: 3
    - part: 7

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

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (82):

- exploration: "Band saw blade stock" [belongs to work center] "Hyd-Mech band saw" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-1: "Skanduzz acquisition talks" [is acquisition talks to buy] "Vrothaerk Machining" -> not judged
- marker-3: "TI-BAR-1" [is supplied by] "Kvouskirk Metals"; "TI-BAR-1" depends on "Kvouskirk Metals" -> not judged
- marker-3: "AL-6061-BAR-2" [is supplied by] "Kvouskirk Metals"; "AL-6061-BAR-2" depends on "Kvouskirk Metals" -> not judged
- marker-3: "4140-BAR-1.25" [is supplied by] "Kvouskirk Metals"; "4140-BAR-1.25" depends on "Kvouskirk Metals" -> not judged
- marker-4: "Traernax Lindqvist" [is covered on setups by] "Grazzalt" -> not judged
- marker-4: "Grazzalt" [covers setups on] "Horizontal machining center" -> not judged
- marker-4: "Grazzalt" [covers setups on] "Turning center with bar feeder" -> not judged
- marker-5: "Band saw blade stock" [goes back to for resharpening] "Breskund"; "Band saw blade stock" depends on "Breskund" -> not judged
- marker-5: "Band saw blade stock" [is a blade on] "Hyd-Mech band saw" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a job to make] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [is held up by backlog at] "inspect-"; "3260356" depends on "inspect-" -> not judged
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "inspect-" [is down until recalibration of] "Pin gage set"; "inspect-" depends on "Pin gage set" -> not judged
- ux-m01: "EPP-D98-1-A" [waits on] "inspect-"; "EPP-D98-1-A" depends on "inspect-" -> not judged
- ux-m01: "EPP-D98-2-B" [waits on] "inspect-"; "EPP-D98-2-B" depends on "inspect-" -> not judged
- ux-m01: "EPP-D98-1-A" [is a part for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "EPP-D98-2-B" [is a part for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-t03: "assembly fixtures" [is to be asked about with] "John Fraley" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-w05: "Exatron backlog" [is a backlog for] "Exatron" -> not judged
- ux-w05: "Lucas Petit" [is on overtime to clear] "Exatron backlog" -> not judged
- ux-w11: "PO 4471" [is an order for] "Toro" -> not judged
- ux-w11: "PO 4471" [is requested rushed ahead of] "3260372" -> not judged
- ux-y02: "HILL" [invoiced] "Pin gage set" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is still waiting on] "inspect-"; "3260357" depends on "inspect-" -> not judged
- ux-z01: "3260357" [is a job for] "Exatron" -> not judged
- ux-z04: "new HILL set" [replaces] "Pin gage set" -> not judged
- ux-z04: "new HILL set" [is in use at] "inspect-" -> not judged
- ux-z04: "new HILL set" [was supplied by] "HILL" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "Toyota forklift" -> not judged
- ux-aa05: "forklift near miss" [is caused by the broken beeper of] "beeper" -> not judged
- ux-aa13: "scrap rate october" [is lower thanks to fewer setup errors on] "Vertical machining center" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega"; "Brian Lowe" depends on "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is fixed by the replacement of] "spindle bearing"; "CNC 2 warm-up problem" depends on "spindle bearing" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "Vertical machining center" -> not judged
- ux-ab05: "Exatron" [placed the repeat order] "3260357" -> not judged
- ux-ab05: "3260357" [needs] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25" -> not judged
- ux-ab06: "second shift hiring" [covers the gap that left idle] "Horizontal machining center" -> not judged
- ux-ab06: "Diep Nguyen" [will train whoever starts first from] "second shift hiring" -> not judged
- ux-ac13: "TI-BAR-1" [is supplied by] "Brightline Medical"; "TI-BAR-1" depends on "Brightline Medical" (Material.Customer of TI-BAR-1 is empty) -> the column is empty
- ux-ad03: "Tomas Reyes" [finished his first week on] "Horizontal machining center" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [is cleared by Diep to run setups on his own from next Monday] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "TI-BAR-1" [is stored on] "Rack C1" -> not judged
- ux-ad15: "AL-6061-BAR-2" [is stored on] "Rack C2" -> not judged
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron" -> not judged
- ux-af04: "no plans for layoffs" [was decided after] "Exatron burr problem" -> not judged
- ux-ag03: "3260410" [is an order from] "Exatron" -> not judged
- ux-ag03: "3260410" [is an order to make 500 of] "EPP-D98-2-B" -> not judged
- ux-ai04: "brightline price hold" [is a price hold for] "Brightline Medical" -> not judged
- ux-ai04: "brightline price hold" [holds the price of] "BL-BLANK-100" -> not judged
- ux-aj02: "floater due date moved" [moved the floater due date for] "Exatron" -> not judged
- ux-aj02: "floater due date moved" [moved the due date for] "EPP-D98-2-B" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift" -> not judged
- ux-aj10: "Tomas 90-day review passed early" [is the passed review of] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [shipped 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "EPP-D98-2-B" [is a part for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-al04: "3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "3260455" [is a job for 2,000 of] "BL-BLANK-100" -> not judged
- ux-am02: "BL-BLANK-100" [is a part for] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp supplied by] "Staffmark" -> not judged
- ux-am06: "andre let go" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [happened to] "Tomas Reyes" -> not judged
- ux-am15: "deburr bench" [is this week's work station for] "Tomas Reyes" -> not judged
- ux-am15: "Hyd-Mech band saw" [is the station Tomas is off this week] "Tomas Reyes" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [sets the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [is a price increase for] "Exatron" -> not judged
- ux-an15: "Kayla" [is a person who wants a certification for] "first floaters shipped" -> not judged
- ux-ao04: "Kayla temp assignment extended" [is the extended temp assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute with] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "Turning center with bar feeder" (through Time_Punch 1) -> agrees
- ux-aq07: "Band saw blade stock" [is saw blades for] "Hyd-Mech band saw" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-aq10: "layoff plan" [is a layoff contingency for] "Exatron" -> not judged
- ux-aq10: "layoff plan" [replaces] "no plans for layoffs" -> not judged
- ux-ar02: "Corvane Medical" [wants] "20 sample parts" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla accepted" [was decided by] "Kayla" -> not judged

Phrases used (66):

- is supplied by (4)
- is a job for (4)
- is a part for (4)
- is a problem on (3)
- covers setups on (2)
- waits on (2)
- replaces (2)
- is stored on (2)
- is quoted cheaper than (2)
- belongs to work center (1)
- is acquisition talks to buy (1)
- is covered on setups by (1)
- goes back to for resharpening (1)
- is a blade on (1)
- is a job to make (1)
- is held up by backlog at (1)
- wants the next batch of (1)
- is checking material for (1)
- is down until recalibration of (1)
- is to be asked about with (1)
- is a backlog for (1)
- is on overtime to clear (1)
- is an order for (1)
- is requested rushed ahead of (1)
- invoiced (1)
- is still waiting on (1)
- is in use at (1)
- was supplied by (1)
- is a near miss on (1)
- is caused by the broken beeper of (1)
- is lower thanks to fewer setup errors on (1)
- covers shipping sign-off for (1)
- is fixed by the replacement of (1)
- placed the repeat order (1)
- needs (1)
- covers the gap that left idle (1)
- will train whoever starts first from (1)
- finished his first week on (1)
- is cleared by diep to run setups on his own from next monday (1)
- is a problem for (1)
- was decided after (1)
- is an order from (1)
- is an order to make 500 of (1)
- is a price hold for (1)
- holds the price of (1)
- moved the floater due date for (1)
- moved the due date for (1)
- is the passed review of (1)
- shipped 250 of (1)
- is a job for 2,000 of (1)
- is a temp supplied by (1)
- ends the assignment of (1)
- happened to (1)
- is this week's work station for (1)
- is the station tomas is off this week (1)
- sets the price of (1)
- is a price increase for (1)
- is a person who wants a certification for (1)
- is the extended temp assignment of (1)
- is a dispute with (1)
- is running (1)
- is saw blades for (1)
- is a layoff contingency for (1)
- wants (1)
- is posted next to (1)
- was decided by (1)

Dependencies (13):

- marker-3: "TI-BAR-1" [is supplied by] "Kvouskirk Metals"; "TI-BAR-1" depends on "Kvouskirk Metals"
- marker-3: "AL-6061-BAR-2" [is supplied by] "Kvouskirk Metals"; "AL-6061-BAR-2" depends on "Kvouskirk Metals"
- marker-3: "4140-BAR-1.25" [is supplied by] "Kvouskirk Metals"; "4140-BAR-1.25" depends on "Kvouskirk Metals"
- marker-5: "Band saw blade stock" [goes back to for resharpening] "Breskund"; "Band saw blade stock" depends on "Breskund"
- ux-note 13: "3260356" [is held up by backlog at] "inspect-"; "3260356" depends on "inspect-"
- ux-m01: "inspect-" [is down until recalibration of] "Pin gage set"; "inspect-" depends on "Pin gage set"
- ux-m01: "EPP-D98-1-A" [waits on] "inspect-"; "EPP-D98-1-A" depends on "inspect-"
- ux-m01: "EPP-D98-2-B" [waits on] "inspect-"; "EPP-D98-2-B" depends on "inspect-"
- ux-z01: "3260357" [is still waiting on] "inspect-"; "3260357" depends on "inspect-"
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega"; "Brian Lowe" depends on "Marisol Vega"
- ux-ab02: "CNC 2 warm-up problem" [is fixed by the replacement of] "spindle bearing"; "CNC 2 warm-up problem" depends on "spindle bearing"
- ux-ab05: "3260357" [needs] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25"
- ux-ac13: "TI-BAR-1" [is supplied by] "Brightline Medical"; "TI-BAR-1" depends on "Brightline Medical"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (1):

- ux-y02: "HILL" [invoiced] "Pin gage set" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (1):

- ux-ac13: "TI-BAR-1" [is supplied by] "Brightline Medical"; "TI-BAR-1" depends on "Brightline Medical" (Material.Customer of TI-BAR-1 is empty)

Relationships a third table could hold, with no such row (6):

- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega"; "Brian Lowe" depends on "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "Horizontal machining center" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [is cleared by Diep to run setups on his own from next Monday] "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Hyd-Mech band saw" [is the station Tomas is off this week] "Tomas Reyes" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (13):

- ux-t03: "assembly fixtures" [is to be asked about with] "John Fraley"
- ux-aa05: "forklift near miss" [is caused by the broken beeper of] "beeper"
- ux-ab02: "CNC 2 warm-up problem" [is fixed by the replacement of] "spindle bearing"; "CNC 2 warm-up problem" depends on "spindle bearing"
- ux-ad15: "TI-BAR-1" [is stored on] "Rack C1"
- ux-ad15: "AL-6061-BAR-2" [is stored on] "Rack C2"
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron"
- ux-af04: "no plans for layoffs" [was decided after] "Exatron burr problem"
- ux-ai04: "brightline price hold" [is a price hold for] "Brightline Medical"
- ux-ai04: "brightline price hold" [holds the price of] "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift"
- ux-am12: "tomas injury" [happened to] "Tomas Reyes"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (14):

- marker-5: created dbo_Maintenance 3, filed on "Band saw blade stock" (machine): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "inspect-" (machine): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (customer order): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 4, filed on "Vertical machining center" (machine): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "beeper" (resource): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "Vertical machining center" (machine): the node's own row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "Vertical machining center" (machine): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "3260357" (customer order): no node stands for that row
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140-BAR-1.25" (material): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "floater due date moved" (decision): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "floater due date moved" (decision): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (6):

- ux-note 13: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect-" (likely production)
- ux-m01: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect-" (likely production)
- ux-w11: mssql:dbo_Sales_Order:51007 is named by "PO 4471" (likely trade)
- ux-z04: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect-" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-am15: mssql:dbo_Work_Center:DEBURR is named by "deburr bench" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (7):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely trade)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely trade)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely trade)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely trade)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely trade)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely trade)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (no relationship to an oracle)

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (10):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-aa14: mssql:dbo_Employee:VEGM
- ux-aa14: mssql:dbo_Employee:LOWB
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-am06: mssql:dbo_Vendor:STAFFMRK
- ux-an02: mssql:dbo_Customer:EXATRON
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "Hyd-Mech band saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (16):

- "year-end bonus pool" (decision): the bonus pool
- "break room fridge" (machine): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (machine): assembly fixtures
- "thanksgiving closure" (event): the note's own event
- "beeper" (resource): the forklift's backup beeper
- "spindle bearing" (part): the spindle bearing
- "Rack C1" (machine): rack C1
- "Rack C2" (machine): rack C2
- "Exatron burr problem" (problem): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "tomas injury" (event): the note's own event
- "holiday schedule" (event): holiday schedule
- "time clock" (machine): time clock
- "break room coffee maker" (machine): coffee maker

Unlabelled nodes (21):

- "Skanduzz acquisition talks" (event, from marker-1)
- "Exatron backlog" (commitment, from ux-w05)
- "forklift near miss" (problem, from ux-aa05)
- "the thing from Tuesday" (commitment, from ux-aa11)
- "scrap rate october" (event, from ux-aa13)
- "second shift hiring" (action, from ux-ab06)
- "coolant dosing" (decision, from ux-ae15)
- "no plans for layoffs" (decision, from ux-af04)
- "floater due date moved" (decision, from ux-aj02)
- "Tomas 90-day review passed early" (action, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "andre let go" (decision, from ux-am06)
- "exatron price increase" (decision, from ux-an02)
- "Kayla temp assignment extended" (event, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker broken" (problem, from ux-at03)
- "Kayla accepted" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (company; likely trade)
- "Traernax Lindqvist" (person; likely people)
- "Grazzalt" (person; likely people)
- "Breskund" (company; likely trade)
- "Glioxiomb Instruments" (company; likely trade)
- "Darrin S." (person; likely people)
- "new HILL set" (machine; likely production)
- "Andre" (person; likely people)
- "Kayla" (person; likely people)
- "Corvane Medical" (company; likely trade)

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

Nodes that have a row and sit at a class above its own (15):

- "Aetrium" is an instance of company (counterpart of Organization); its row customer:aetrium is of Customer
- "Brightline Medical" is an instance of company (counterpart of Organization); its row customer:brightline is of Customer
- "BSE" is an instance of company (counterpart of Organization); its row customer:bse is of Customer
- "Cohu" is an instance of company (counterpart of Organization); its row customer:cohu-ca is of Customer
- "Exatron" is an instance of company (counterpart of Organization); its row customer:exatron is of Customer
- "Montana Instruments" is an instance of company (counterpart of Organization); its row customer:montana is of Customer
- "Toro" is an instance of company (counterpart of Organization); its row customer:toro is of Customer
- "Blaser" is an instance of company (counterpart of Organization); its row vendor:blaser is of Vendor
- "Hangsterfer's" is an instance of company (counterpart of Organization); its row vendor:hangster is of Vendor
- "HILL" is an instance of company (counterpart of Organization); its row vendor:hill is of Vendor
- "Hyd-Mech" is an instance of company (counterpart of Organization); its row vendor:hydmech is of Vendor
- "John Henry Foster" is an instance of company (counterpart of Organization); its row vendor:johnh is of Vendor
- "Master Fluid" is an instance of company (counterpart of Organization); its row vendor:masterfl is of Vendor
- "Metal Supply Co" is an instance of company (counterpart of Organization); its row vendor:metalsup is of Vendor
- "Staffmark" is an instance of company (counterpart of Organization); its row vendor:staffmrk is of Vendor

Nodes that have a row and sit under another class (10):

- "Hyster forklift" is an instance of machine (counterpart of Work Center); its row equipment:fl-hyster is of Equipment
- "Toyota forklift" is an instance of machine (counterpart of Work Center); its row equipment:fl-toyota is of Equipment
- "Pin gage set" is an instance of machine (counterpart of Work Center); its row equipment:gage-pin-old is of Equipment
- "Band saw blade stock" is an instance of machine (counterpart of Work Center); its row equipment:saw-blade is of Equipment
- "3260356" is an instance of customer order (counterpart of Sales Order); its row job:3260356 is of Job
- "3260372" is an instance of customer order (counterpart of Sales Order); its row job:3260372 is of Job
- "3260357" is an instance of customer order (counterpart of Sales Order); its row job:3260357 is of Job
- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "3260410" is an instance of customer order (counterpart of Sales Order); its row job:3260410 is of Job
- "3260455" is an instance of customer order (counterpart of Sales Order); its row job:3260455 is of Job

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (5):

- ux-note 13 "3260356" (customer order): related trade by score (production 0.18, people 0, trade 0.64); true production
- ux-t06 "3260372" (customer order): related trade by score (production 0.2, people 0, trade 0.8); true production
- ux-z01 "3260357" (customer order): related trade by score (production 0.21, people 0, trade 0.75); true production
- ux-ag03 "3260410" (customer order): related trade by score (production 0.4, people 0, trade 0.97); true production
- ux-al04 "3260455" (customer order): related none by score (production 0.13, people 0, trade 0.45); true production

Oracle scoring: nodes with a row and a wrong-oracle relationship (4):

- ux-note 13 "3260356" (customer order): related trade by score (production 0.18, people 0, trade 0.64); true production
- ux-t06 "3260372" (customer order): related trade by score (production 0.2, people 0, trade 0.8); true production
- ux-z01 "3260357" (customer order): related trade by score (production 0.21, people 0, trade 0.75); true production
- ux-ag03 "3260410" (customer order): related trade by score (production 0.4, people 0, trade 0.97); true production

Oracle scoring: nodes with no row that were related to an oracle (21):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (company): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (person): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (person): related people by the class node (); valid without a row
- marker-5 "Breskund" (company): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (company): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (machine): related production by the class node (); unwanted
- ux-t03 "assembly fixtures" (machine): related production by the class node (); unwanted
- ux-z04 "new HILL set" (machine): related production by the class node (); valid without a row
- ux-aa05 "beeper" (resource): related production by score (people 0.04, production 0.64, trade 0.08); unwanted
- ux-ab02 "spindle bearing" (part): related production by the class node (); unwanted
- ux-ad15 "Rack C1" (machine): related production by the class node (); unwanted
- ux-ad15 "Rack C2" (machine): related production by the class node (); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (person): related people by the class node (); valid without a row
- ux-an15 "Kayla" (person): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by the class node (); valid without a row
- ux-as08 "time clock" (machine): related production by the class node (); unwanted
- ux-at03 "break room coffee maker" (machine): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (16):

- marker-5: created dbo_Maintenance 3, named i16: filed on i16 "Band saw blade stock" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i53: filed on i53 "inspect-" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i52: filed on i52 "3260356" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i17: filed on i17 "Vertical machining center" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i65: filed on i65 "beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i68: filed on i68 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i18: filed on i18 "Vertical machining center" (the row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i18: filed on i18 "Vertical machining center" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i61: filed on i61 "3260357" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i10: filed on i10 "4140-BAR-1.25" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i78: filed on i78 "floater due date moved" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i78: filed on i78 "floater due date moved" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i79: filed on i79 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i81: filed on i81 "first floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, no node named: unattached
- ux-at03: created dbo_Maintenance 7, no node named: unattached

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (2):

- created trade dbo_Purchase_Order 4 {"Amount":null,"Description":"Saw blades for Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Vendor":"META
- created production dbo_Maintenance 7 {"Description":"Break room coffee maker quit working (broken again).","Opened":"2026-11-26","Status":"Open"}

New nodes with a likely relationship the caller never came back for (64):

- "Alexander Ruiz" (person, from undefined; has a row)
- "John Fraley" (person, from undefined; has a row)
- "Karl Moberg" (person, from undefined; has a row)
- "Brian Lowe" (person, from undefined; has a row)
- "Lucas Petit" (person, from undefined; has a row)
- "Diep Nguyen" (person, from undefined; has a row)
- "Diep Nguyen" (person, from undefined; has a row)
- "Tomas Reyes" (person, from undefined; has a row)
- "Marisol Vega" (person, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "Hyster forklift" (machine, from undefined; has a row)
- "Toyota forklift" (machine, from undefined; has a row)
- "Pin gage set" (machine, from undefined; has a row)
- "Horizontal machining center" (machine, from undefined; has a row)
- "Turning center" (machine, from undefined; has a row)
- "Turning center with bar feeder" (machine, from undefined; has a row)
- "Hyd-Mech band saw" (machine, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Aetrium" (company, from undefined; has a row)
- "Brightline Medical" (company, from undefined; has a row)
- "BSE" (company, from undefined; has a row)
- "Cohu" (company, from undefined; has a row)
- "Exatron" (company, from undefined; has a row)
- "Montana Instruments" (company, from undefined; has a row)
- "Toro" (company, from undefined; has a row)
- "Blaser" (company, from undefined; has a row)
- "Hangsterfer's" (company, from undefined; has a row)
- "HILL" (company, from undefined; has a row)
- "Hyd-Mech" (company, from undefined; has a row)
- "John Henry Foster" (company, from undefined; has a row)
- "Master Fluid" (company, from undefined; has a row)
- "Metal Supply Co" (company, from undefined; has a row)
- "Staffmark" (company, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (company, from marker-3; valid without a row)
- "Traernax Lindqvist" (person, from marker-4; valid without a row)
- "Grazzalt" (person, from marker-4; valid without a row)
- "Breskund" (company, from marker-5; valid without a row)
- "Glioxiomb Instruments" (company, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (machine, from ux-t01; unwanted)
- "assembly fixtures" (machine, from ux-t03; unwanted)
- "3260372" (customer order, from ux-t06; has a row)
- "PO 4471" (customer order, from ux-w11; has a row)
- "new HILL set" (machine, from ux-z04; valid without a row)
- "forklift near miss" (problem, from ux-aa05; unlabelled)
- "spindle bearing" (part, from ux-ab02; unwanted)
- "Rack C1" (machine, from ux-ad15; unwanted)
- "Rack C2" (machine, from ux-ad15; unwanted)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "3260410" (customer order, from ux-ag03; has a row)
- "Andre" (person, from ux-am06; valid without a row)
- "deburr bench" (machine, from ux-am15; has a row)
- "Kayla" (person, from ux-an15; valid without a row)
- "Corvane Medical" (company, from ux-aq12; valid without a row)
- "time clock" (machine, from ux-as08; unwanted)
- "break room coffee maker" (machine, from ux-at03; unwanted)
- "coffee maker broken" (problem, from ux-at03; unlabelled)

Rows changed that match a labelled source piece (6):

- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Beeper on Toyota forklift not working; forklift backed up at the dock without backup alarm (near miss, nobody hurt). Beeper tagged out until replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Root cause: worn spindle bearing, not the warm-up routine. Grinding heard at low RPM. Replacement bearing on order from the machine builder, about 10 days out; run CNC 2 at reduced speed until then." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"METALSUP","Description":"Saw blades for Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until GAGE-PIN-OLD (pin gage set) is recalibrated" [the label: filed, current] (EXTRA COLUMNS)
- ux-z01: updated Job 3260356: Shipped_Quantity 0 -> 800, Status "Active" -> "Complete" [the label: filed, change] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (7):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the blade on the Hyd-Mech band saw; the old blade goes back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until spindle bearing is replaced — bearing on order from the machine builder, about 10 days out"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"79140","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire.","Status":"Open"}
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit working (broken again).","Status":"Open"}

Labelled source pieces not written (6):

- ux-t06: Job 3260372 (Certs_Required) [the label: filed]
- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (3):

- graph_relate {"a":"i49","b":"i48","dependency":"none","how":"covers setups for"} -> i49 and i48 are already related in this note
- graph_new_instance {"classes":["part"],"name":"beeper"} -> the class part is not among this note's candidate classes
- graph_relate {"a":"i77","b":"i24","how":"is conditional on delivering","dependency":"a depends on b"} -> i77 and i24 are already related in this note

Caller calls refused (14):

- trade_create_record {"entity":"dbo_Vendor","data":{"Vendor":"KVOUSKIRK","Name":"Kvouskirk Metals","Status":"Active","Supplies":"bar stock: 4140, titanium, aluminum"},"node":"i47"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Swapped the blade on the Hyd-Mech band saw; the old blade goes back to Breskund for resharpening.","Equipment":"SAW-BLADE","Status":"Closed"},"nod -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed","Work_Center":"CNC -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Beeper on Toyota forklift not working; forklift backed up at the dock without backup alarm (near miss, nobody hurt). Beeper tagged out until repla -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, from the machine builder; expected about 10 days out (~2026-11-20)","Order_Date":"2026-11-10","Status":"Ope -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_read_records {"entity":"dbo_Sales_Order","orderby":["Sales_Order desc"],"first":1,"after":"W3siRW50aXR5TmFtZSI6ImRib19TYWxlc19PcmRlciIsIkZpZWxkTmFtZSI6IlNhbGVzX09yZGVyIiwiRmllbGRWYWx1 -> Could not match order by column Sales_Order with a column in the pagination token with the same name and direction.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"Rack C1"},"node":"i12"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"AL-6061-BAR-2"},"fields":{"Location":"Rack C2"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51031,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i76"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"3260410","Order_Date":"2026-11-15","Sales_Order":51031,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i76"} -> Error: Violation of PRIMARY KEY constraint \u0027PK__Sales_Or__0B4C5279BCB35E1B\u0027. Cannot insert duplicate key in object \u0027dbo.Sales
- production_read_records {"entity":"dbo_Job","filter":"Customer eq 'EXATRON' and Part_Number eq 'EPP-D98-2-B'","first":10,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Customer eq 'EXATRON'","first":10,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- production_create_record {"data":{"Description":"Break room coffee maker quit working (broken again)."},"entity":"dbo_Maintenance"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## bare-on-1

New nodes made with no search for that name before it (1):

- ux-ac13: "C2" (searched for "rack", "Brightline", "titanium bar", "rack C", "C1", "rack")

Expected links to an existing node, (a), not linked (1):

- ux-aj02: mssql:dbo_Customer:EXATRON (existing i33 "EXATRON"): not linked

Expected links to an existing node, (b), not linked (6):

- ux-note 13: mssql:dbo_Customer:EXATRON (existing i33 "EXATRON"): not linked; searches: "Alexander", "Exatron", "inspect", "3260356", "EPP-D98-1-A"
- ux-note 13: mssql:dbo_Employee:ALEXR (existing i1 "ALEXR"): not linked; searches: "Alexander", "Exatron", "inspect", "3260356", "EPP-D98-1-A"
- ux-ac13: mssql:dbo_Material:TI-BAR-1 (existing i12 "Brightline titanium bar"): not linked; searches: "rack", "Brightline", "titanium bar", "rack C", "C1", "rack"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i11 "AL-6061-BAR-2"): not linked; searches: "rack", "Brightline", "titanium bar", "rack C", "C1", "rack"
- ux-am06: mssql:dbo_Vendor:STAFFMRK (existing i43 "STAFFMRK"): not linked; searches: "Andre", "Staffmark"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i39 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blades"

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i87 "3260455"): not linked; searches: "Brightline blanks", "Brightline"

Where the recurring names landed (17):

- "Vertical machining center" under machine (has a row)
- "Vertical machining center" under machine (has a row)
- "CNC 2 warm-up problem" under problem (has a row)
- "run CNC 2 at reduced speed" under decision (unlabelled)
- "Rack C" under machine (unwanted)
- "C1" under machine (unwanted)
- "C2" under machine (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "brightline price hold" under commitment (unwanted)
- "tomas injury" under event (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under person (valid without a row)
- "Kayla's temp assignment" under commitment (unlabelled)
- "Ordered three saw blades" under vendor order (unlabelled)
- "Corvane Medical" under company (valid without a row)
- "Kayla accepted the permanent job" under decision (unlabelled)
- "diep lifting limit" under event (unlabelled)

Re-flagged nodes (1):

- marker-6 "Trirniox" (decision): none by score; true no row

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (1):

- "floater" i82 (material:epp-d98-2-b) after i27 (seeded)

Links to a seeded node the key does not expect (14):

- marker-4: "Horizontal machining center" (work_center:cnc 3)
- marker-4: "Turning center with bar feeder" (work_center:cnc 5)
- marker-5: "Band saw blade stock" (equipment:saw-blade)
- marker-5: "Hyd-Mech band saw" (work_center:saw)
- ux-m01: "Pin gage set" (equipment:gage-pin-old)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "Pin gage set" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "Hyd-Mech band saw" (work_center:saw)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (59):

- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in company (1 matches): plain rank 1, jev rank -
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in person (1 matches): plain rank 1, jev rank -
- ux-note 14 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (4 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" in company (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" in person (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F" (2 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in company (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" in company (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" in company (1 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Work_Center:INSPECT-2: search "INSPECT-2" (4 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota" (1 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in person (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in person (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" (4 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in machine (5 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (5 matches): plain rank 3, jev rank -
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (5 matches): plain rank 5, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" in person (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in machine (5 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" in company (1 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline blanks" (4 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-an02 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (7 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (3 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (3 matches): plain rank 3, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blades" (2 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC" (7 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 2

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (6):

- ux-note 13 "3260356" (customer order): flagged trade by class node, score; true production; scores production 0.19, people 0, trade 0.7; evidence production 0, people 0, trade 0
- ux-t06 "3260372" (customer order): flagged trade by class node, score; true production; scores production 0.22, people 0, trade 0.86; evidence production 0, people 0, trade 0
- ux-z01 "3260357" (customer order): flagged trade by class node, score; true production; scores production 0.22, people 0, trade 0.68; evidence production 0, people 0, trade 0
- ux-ag03 "3260410" (customer order): flagged trade by class node, score; true production; scores production 0.48, people 0, trade 0.97; evidence production 0, people 0, trade 0
- ux-aj02 "floater" (customer order): flagged trade by class node, score; true production; scores production 0.31, people 0, trade 0.82; evidence production 0, people 0, trade 0
- ux-al04 "3260455" (customer order): flagged trade by class node, score; true production; scores production 0.09, people 0, trade 0.72; evidence production 0, people 0, trade 0

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (54):

- "Alexander Ruiz" is under person; its row employee:alexr wants Employee
- "John Fraley" is under person; its row employee:fraj wants Employee
- "Karl Moberg" is under person; its row employee:karlm wants Employee
- "Brian Lowe" is under person; its row employee:lowb wants Employee
- "Lucas Petit" is under person; its row employee:lucasp wants Employee
- "Diep Nguyen" is under person; its row employee:ngdt wants Employee
- "Diep Nguyen" is under person; its row employee:ngud wants Employee
- "Tomas Reyes" is under person; its row employee:reyt wants Employee
- "Marisol Vega" is under person; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "Hyster forklift" is under machine; its row equipment:fl-hyster wants Equipment
- "Toyota forklift" is under machine; its row equipment:fl-toyota wants Equipment
- "Pin gage set" is under machine; its row equipment:gage-pin-old wants Equipment
- "Band saw blade stock" is under machine; its row equipment:saw-blade wants Equipment
- "Vertical machining center" is under machine; its row work_center:cnc 1 wants Work Center
- "Vertical machining center" is under machine; its row work_center:cnc 2 wants Work Center
- "Horizontal machining center" is under machine; its row work_center:cnc 3 wants Work Center
- "Turning center" is under machine; its row work_center:cnc 4 wants Work Center
- "Turning center with bar feeder" is under machine; its row work_center:cnc 5 wants Work Center
- "Hyd-Mech band saw" is under machine; its row work_center:saw wants Work Center
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "Aetrium" is under company; its row customer:aetrium wants Customer
- "Brightline Medical" is under company; its row customer:brightline wants Customer
- "BSE" is under company; its row customer:bse wants Customer
- "Cohu" is under company; its row customer:cohu-ca wants Customer
- "Exatron" is under company; its row customer:exatron wants Customer
- "Montana Instruments" is under company; its row customer:montana wants Customer
- "Toro" is under company; its row customer:toro wants Customer
- "Blaser" is under company; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under company; its row vendor:hangster wants Vendor
- "HILL" is under company; its row vendor:hill wants Vendor
- "Hyd-Mech" is under company; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under company; its row vendor:johnh wants Vendor
- "Master Fluid" is under company; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under company; its row vendor:metalsup wants Vendor
- "Staffmark" is under company; its row vendor:staffmrk wants Vendor
- "3260356" is under customer order; its row job:3260356 wants Job
- "INSPECT-2" is under machine; its row work_center:inspect-2 wants Work Center
- "3260372" is under customer order; its row job:3260372 wants Job
- "PO 4471" is under customer order; its row sales_order:51007 wants Sales Order
- "3260357" is under customer order; its row job:3260357 wants Job
- "FINAL INSP" is under machine; its row work_center:final insp wants Work Center
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "3260410" is under customer order; its row job:3260410 wants Job
- "floater" is under customer order; its row material:epp-d98-2-b wants Material
- "3260455" is under customer order; its row job:3260455 wants Job
- "the deburr bench" is under machine; its row work_center:deburr wants Work Center

Notes where the worker made no call (0):

- none

Nodes by class: agent 0, commitment 3, event 5, resource 0, decision 10, action 4, person 14, company 21, machine 22, material 3, part 6, customer order 7, vendor order 3, work done 0, problem 7.

The class tree bare-on-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - person: 14
    - company: 21
- commitment: 3
    - customer order: 7
    - vendor order: 3
- event: 5
    - decision: 10
    - action: 4
    - work done: 0
    - problem: 7
- resource: 0
    - machine: 22
    - material: 3
    - part: 6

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

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (83):

- exploration: "Band saw blade stock" [belongs to work center] "Hyd-Mech band saw" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-3: "4140-BAR-1.25" [is supplied by] "Kvouskirk Metals"; "4140-BAR-1.25" depends on "Kvouskirk Metals" -> not judged
- marker-3: "AL-6061-BAR-2" [is supplied by] "Kvouskirk Metals"; "AL-6061-BAR-2" depends on "Kvouskirk Metals" -> not judged
- marker-3: "TI-BAR-1" [is supplied by] "Kvouskirk Metals"; "TI-BAR-1" depends on "Kvouskirk Metals" -> not judged
- marker-4: "Grazzalt" [covers setups for] "Traernax Lindqvist" -> not judged
- marker-5: "Band saw blade stock" [is a blade on] "Hyd-Mech band saw" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-5: "Band saw blade stock" [is sent back to for resharpening] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "EPP-D98-1-A"; "3260356" depends on "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [is an order for] "Exatron" -> not judged
- ux-note 13: "3260356" [is reported by] "Alexander Ruiz" -> not judged
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [is made for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "INSPECT-2" [is down until] "Pin gage set"; "INSPECT-2" depends on "Pin gage set" -> not judged
- ux-m01: "EPP-D98-1-A" [waits at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" -> not judged
- ux-m01: "EPP-D98-2-B" [waits at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" -> not judged
- ux-m03: "Karl Moberg" [thinks we lose money on jobs for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t03: "assembly fixtures" [is a question for] "John Fraley" -> not judged
- ux-t06: "3260372" [is an order for] "BSE" -> not judged
- ux-v02: "compressor quote" [is a quote from] "John Henry Foster" -> not judged
- ux-w05: "lucas overtime" [is overtime worked by] "Lucas Petit" -> not judged
- ux-w05: "lucas overtime" [is overtime to clear the backlog for] "Exatron" -> not judged
- ux-w11: "PO 4471" [is an order for] "Toro" -> not judged
- ux-w11: "PO 4471" [is asked to be run ahead of] "BSE" -> not judged
- ux-y02: "HILL" [invoiced at the old price] "Pin gage set" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is a job for] "Exatron" -> not judged
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "INSPECT-2" [is being replaced by] "the new HILL set"; "the new HILL set" depends on "INSPECT-2" -> not judged
- ux-z04: "the new HILL set" [is a pin gage set supplied by] "HILL"; "the new HILL set" depends on "HILL" -> not judged
- ux-z04: "Pin gage set" [is replaced by] "the new HILL set" -> not judged
- ux-z04: "Pin gage set" [is a pin gauge set on] "INSPECT-2" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "Vertical machining center" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "Toyota forklift" -> not judged
- ux-aa07: "diep pay rate" [sets the starting pay rate for] "Diep Nguyen" -> not judged
- ux-aa13: "diep pay rate" [improved the scrap rate on] "Vertical machining center"; "diep pay rate" depends on "Vertical machining center" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off while "Marisol Vega" is out] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "Vertical machining center" -> not judged
- ux-ab02: "Replacement bearing" [is a replacement bearing for] "Vertical machining center" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [waits on the arrival of] "Replacement bearing"; "run CNC 2 at reduced speed" depends on "Replacement bearing" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [was heard grinding by] "Diep Nguyen" -> not judged
- ux-ab05: "3260357" [is an order for] "Exatron" -> not judged
- ux-ab05: "buy 4140 bar" [is a vendor order for] "4140-BAR-1.25" -> not judged
- ux-ab06: "second shift hiring" [is hiring to cover the gap at] "Horizontal machining center" -> not judged
- ux-ab06: "second shift hiring" [is hiring whose trainee is trained by] "Diep Nguyen"; "second shift hiring" depends on "Diep Nguyen" -> not judged
- ux-ac13: "C1" [is one of the two racks Rack C was split into] "Rack C" -> not judged
- ux-ac13: "C2" [is one of the two racks Rack C was split into] "Rack C" -> not judged
- ux-ac13: "TI-BAR-1" [is stored on] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "Horizontal machining center" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-ae15: "coolant dosing" [doses the coolant in] "coolant concentration" -> not judged
- ux-af04: "Exatron burr problem" [is the burr problem at] "Exatron" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron"; "3260410" depends on "Exatron" -> not judged
- ux-ai04: "brightline price hold" [is a price hold agreed with] "Brightline Medical" -> not judged
- ux-ai04: "brightline price hold" [holds price through Q2 if shop delivers the blanks by March] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-aj02: "floater" [is an order for] "Exatron" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift" -> not judged
- ux-aj10: "Tomas 90-day review" [is the 90-day review passed by] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [ships the first 250 of] "floater" -> not judged
- ux-al04: "3260455" [is an order for] "Brightline Medical" -> not judged
- ux-al04: "3260455" [is an order for 2,000 of] "BL-BLANK-100" -> not judged
- ux-am06: "Andre" [is a temp placed by] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is a back strain injury suffered by] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on for the week] "the deburr bench" -> not judged
- ux-am15: "Tomas Reyes" [is off this week instead of] "Hyd-Mech band saw" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [is a price increase for] "floater" -> not judged
- ux-an15: "Kayla" [wants certification to operate] "Toyota forklift" -> not judged
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla"; "Kayla" depends on "Kayla's temp assignment" -> not judged
- ux-ao12: "exatron dispute" [is a dispute by] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [runs] "Turning center with bar feeder" (through Time_Punch 1) -> agrees
- ux-aq07: "Ordered three saw blades" [is a vendor order for] "Hyd-Mech band saw" -> not judged
- ux-aq07: "Ordered three saw blades" [is placed with] "Hyd-Mech"; "Ordered three saw blades" depends on "Hyd-Mech" -> not judged
- ux-aq10: "layoff plan" [is a layoff plan triggered by a volume drop at] "Exatron" -> not judged
- ux-as08: "holiday schedule posted" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is the acceptance of the permanent job by] "Kayla" -> not judged
- ux-au04: "Kayla accepted the permanent job" [ends] "Kayla's temp assignment" -> not judged
- ux-au13: "the new mats at CNC 3" [helps work at] "Horizontal machining center" -> not judged
- ux-aw10: "diep lifting limit" [limits the lifting of] "Diep Nguyen" -> not judged

Phrases used (66):

- is an order for (6)
- is a problem on (4)
- is supplied by (3)
- is a job for (3)
- waits at (2)
- is a vendor order for (2)
- is one of the two racks rack c was split into (2)
- holds (2)
- quoted coolant cheaper than (2)
- belongs to work center (1)
- is in early talks to buy (1)
- covers setups for (1)
- is a blade on (1)
- is sent back to for resharpening (1)
- is reported by (1)
- wants the next batch of (1)
- is checking material for (1)
- is made for (1)
- is down until (1)
- thinks we lose money on jobs for (1)
- is a question for (1)
- is a quote from (1)
- is overtime worked by (1)
- is overtime to clear the backlog for (1)
- is asked to be run ahead of (1)
- invoiced at the old price (1)
- is waiting on (1)
- is being replaced by (1)
- is a pin gage set supplied by (1)
- is replaced by (1)
- is a pin gauge set on (1)
- is a near miss on (1)
- sets the starting pay rate for (1)
- improved the scrap rate on (1)
- covers shipping sign-off while "marisol vega" is out (1)
- is a replacement bearing for (1)
- waits on the arrival of (1)
- was heard grinding by (1)
- is hiring to cover the gap at (1)
- is hiring whose trainee is trained by (1)
- is stored on (1)
- finished his first week on (1)
- is cleared by to run setups on his own (1)
- doses the coolant in (1)
- is the burr problem at (1)
- is a price hold agreed with (1)
- holds price through q2 if shop delivers the blanks by march (1)
- is the 90-day review passed by (1)
- ships the first 250 of (1)
- is an order for 2,000 of (1)
- is a temp placed by (1)
- is a back strain injury suffered by (1)
- is on for the week (1)
- is off this week instead of (1)
- is a price increase for (1)
- wants certification to operate (1)
- is the temp assignment of (1)
- is a dispute by (1)
- runs (1)
- is placed with (1)
- is a layoff plan triggered by a volume drop at (1)
- is posted next to (1)
- is the acceptance of the permanent job by (1)
- ends (1)
- helps work at (1)
- limits the lifting of (1)

Dependencies (18):

- marker-3: "4140-BAR-1.25" [is supplied by] "Kvouskirk Metals"; "4140-BAR-1.25" depends on "Kvouskirk Metals"
- marker-3: "AL-6061-BAR-2" [is supplied by] "Kvouskirk Metals"; "AL-6061-BAR-2" depends on "Kvouskirk Metals"
- marker-3: "TI-BAR-1" [is supplied by] "Kvouskirk Metals"; "TI-BAR-1" depends on "Kvouskirk Metals"
- ux-note 13: "3260356" [is a job for] "EPP-D98-1-A"; "3260356" depends on "EPP-D98-1-A"
- ux-m01: "INSPECT-2" [is down until] "Pin gage set"; "INSPECT-2" depends on "Pin gage set"
- ux-m01: "EPP-D98-1-A" [waits at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-z04: "INSPECT-2" [is being replaced by] "the new HILL set"; "the new HILL set" depends on "INSPECT-2"
- ux-z04: "the new HILL set" [is a pin gage set supplied by] "HILL"; "the new HILL set" depends on "HILL"
- ux-aa13: "diep pay rate" [improved the scrap rate on] "Vertical machining center"; "diep pay rate" depends on "Vertical machining center"
- ux-ab02: "run CNC 2 at reduced speed" [waits on the arrival of] "Replacement bearing"; "run CNC 2 at reduced speed" depends on "Replacement bearing"
- ux-ab06: "second shift hiring" [is hiring whose trainee is trained by] "Diep Nguyen"; "second shift hiring" depends on "Diep Nguyen"
- ux-ag03: "3260410" [is a job for] "Exatron"; "3260410" depends on "Exatron"
- ux-ai04: "brightline price hold" [holds price through Q2 if shop delivers the blanks by March] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-am06: "Andre" [is a temp placed by] "Staffmark"; "Andre" depends on "Staffmark"
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla"; "Kayla" depends on "Kayla's temp assignment"
- ux-aq07: "Ordered three saw blades" [is placed with] "Hyd-Mech"; "Ordered three saw blades" depends on "Hyd-Mech"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (2):

- ux-m03: "Karl Moberg" [thinks we lose money on jobs for] "Aetrium" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced at the old price] "Pin gage set" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (6):

- ux-aa14: "Brian Lowe" [covers shipping sign-off while "Marisol Vega" is out] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "Horizontal machining center" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own] "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is off this week instead of] "Hyd-Mech band saw" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (18):

- ux-t03: "assembly fixtures" [is a question for] "John Fraley"
- ux-ab02: "Replacement bearing" [is a replacement bearing for] "Vertical machining center"
- ux-ab02: "run CNC 2 at reduced speed" [waits on the arrival of] "Replacement bearing"; "run CNC 2 at reduced speed" depends on "Replacement bearing"
- ux-ac13: "C1" [is one of the two racks Rack C was split into] "Rack C"
- ux-ac13: "C2" [is one of the two racks Rack C was split into] "Rack C"
- ux-ac13: "TI-BAR-1" [is stored on] "C1"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-af04: "Exatron burr problem" [is the burr problem at] "Exatron"
- ux-ai04: "brightline price hold" [is a price hold agreed with] "Brightline Medical"
- ux-ai04: "brightline price hold" [holds price through Q2 if shop delivers the blanks by March] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-aj02: "floater" [is an order for] "Exatron"
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift"
- ux-ak03: "first floaters shipped" [ships the first 250 of] "floater"
- ux-am12: "tomas injury" [is a back strain injury suffered by] "Tomas Reyes"
- ux-an02: "exatron price increase" [is a price increase for] "floater"
- ux-as08: "holiday schedule posted" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"

Notes where the worker used an instance only the sideways hop brought in (1):

- ux-au04: "Kayla's temp assignment"

Receipts filed on a named node (15):

- marker-5: created dbo_Maintenance 3, filed on "Band saw blade stock" (machine): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (machine): no node stands for that row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (customer order): no node stands for that row [ANOTHER CLASS]
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (customer order): no node stands for that row [ANOTHER CLASS]
- ux-z04: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (machine): no node stands for that row
- ux-aa03: created dbo_Maintenance 4, filed on "coolant concentration" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "forklift near miss" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "run CNC 2 at reduced speed" (decision): the row's node is "Vertical machining center", not related to it [ANOTHER CLASS]
- ux-ag03: created dbo_Sales_Order 51041, filed on "3260410" (customer order): no node stands for that row
- ux-aj02: updated dbo_Job 3260357, filed on "floater" (customer order): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "floater" (customer order): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 3, filed on "Ordered three saw blades" (vendor order): no node stands for that row
- ux-at03: created dbo_Maintenance 7, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (6):

- ux-m01: mssql:dbo_Work_Center:INSPECT-2 is named by "INSPECT-2" (likely production)
- ux-w11: mssql:dbo_Sales_Order:51007 is named by "PO 4471" (likely trade)
- ux-z01: mssql:dbo_Work_Center:FINAL INSP is named by "FINAL INSP" (likely production)
- ux-z04: mssql:dbo_Work_Center:INSPECT-2 is named by "INSPECT-2" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-am15: mssql:dbo_Work_Center:DEBURR is named by "the deburr bench" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (7):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely trade)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely trade)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely trade)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely trade)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely trade)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely trade)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely trade)

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (11):

- ux-note 13: mssql:dbo_Work_Center:INSPECT-2
- ux-note 13: mssql:dbo_Customer:EXATRON
- ux-note 13: mssql:dbo_Employee:ALEXR
- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:TI-BAR-1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-aj02: mssql:dbo_Customer:EXATRON
- ux-am02: mssql:dbo_Job:3260455
- ux-am06: mssql:dbo_Vendor:STAFFMRK
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "Hyd-Mech band saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (16):

- "Trirniox" (decision): Trirniox
- "break room fridge" (machine): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (machine): assembly fixtures
- "thanksgiving closure" (event): the note's own event
- "Replacement bearing" (vendor order): the spindle bearing
- "Rack C" (machine): rack C
- "C1" (machine): rack C1
- "C2" (machine): rack C2
- "Exatron burr problem" (problem): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "floater" (customer order): a second node for material:epp-d98-2-b, which i27 already stands for
- "forklift tire leak" (problem): the note's own event
- "tomas injury" (event): the note's own event
- "time clock" (machine): time clock
- "break room coffee maker" (machine): coffee maker

Unlabelled nodes (25):

- "Skanduzz" (company, from marker-1)
- "compressor quote" (commitment, from ux-v02)
- "lucas overtime" (action, from ux-w05)
- "coolant concentration" (problem, from ux-aa03)
- "forklift near miss" (problem, from ux-aa05)
- "diep pay rate" (decision, from ux-aa07)
- "run CNC 2 at reduced speed" (decision, from ux-ab02)
- "buy 4140 bar" (vendor order, from ux-ab05)
- "second shift hiring" (action, from ux-ab06)
- "coolant dosing" (decision, from ux-ae15)
- "overtime pay rate" (decision, from ux-ai06)
- "Tomas 90-day review" (event, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "exatron price increase" (decision, from ux-an02)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "exatron dispute" (problem, from ux-ao12)
- "Ordered three saw blades" (vendor order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "holiday schedule posted" (action, from ux-as08)
- "coffee maker broken" (problem, from ux-at03)
- "Kayla accepted the permanent job" (decision, from ux-au04)
- "the new mats at CNC 3" (machine, from ux-au13)
- "owner retiring" (decision, from ux-av06)
- "diep lifting limit" (event, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (company; likely trade)
- "Traernax Lindqvist" (person; likely people)
- "Grazzalt" (person; likely people)
- "Breskund" (company; likely trade)
- "Glioxiomb Instruments" (company; likely trade)
- "Darrin S." (person; likely people)
- "the new HILL set" (machine; likely production)
- "Andre" (person; likely people)
- "Kayla" (person; likely people)
- "Corvane Medical" (company; likely trade)

Two nodes for one row (1):

- material:epp-d98-2-b: "EPP-D98-2-B" i27 (resolved) and "floater" i82

Resolved keys that are no row (0):

- none

Key and name disagree (0):

- none

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (15):

- "Aetrium" is an instance of company (counterpart of Organization); its row customer:aetrium is of Customer
- "Brightline Medical" is an instance of company (counterpart of Organization); its row customer:brightline is of Customer
- "BSE" is an instance of company (counterpart of Organization); its row customer:bse is of Customer
- "Cohu" is an instance of company (counterpart of Organization); its row customer:cohu-ca is of Customer
- "Exatron" is an instance of company (counterpart of Organization); its row customer:exatron is of Customer
- "Montana Instruments" is an instance of company (counterpart of Organization); its row customer:montana is of Customer
- "Toro" is an instance of company (counterpart of Organization); its row customer:toro is of Customer
- "Blaser" is an instance of company (counterpart of Organization); its row vendor:blaser is of Vendor
- "Hangsterfer's" is an instance of company (counterpart of Organization); its row vendor:hangster is of Vendor
- "HILL" is an instance of company (counterpart of Organization); its row vendor:hill is of Vendor
- "Hyd-Mech" is an instance of company (counterpart of Organization); its row vendor:hydmech is of Vendor
- "John Henry Foster" is an instance of company (counterpart of Organization); its row vendor:johnh is of Vendor
- "Master Fluid" is an instance of company (counterpart of Organization); its row vendor:masterfl is of Vendor
- "Metal Supply Co" is an instance of company (counterpart of Organization); its row vendor:metalsup is of Vendor
- "Staffmark" is an instance of company (counterpart of Organization); its row vendor:staffmrk is of Vendor

Nodes that have a row and sit under another class (11):

- "Hyster forklift" is an instance of machine (counterpart of Work Center); its row equipment:fl-hyster is of Equipment
- "Toyota forklift" is an instance of machine (counterpart of Work Center); its row equipment:fl-toyota is of Equipment
- "Pin gage set" is an instance of machine (counterpart of Work Center); its row equipment:gage-pin-old is of Equipment
- "Band saw blade stock" is an instance of machine (counterpart of Work Center); its row equipment:saw-blade is of Equipment
- "3260356" is an instance of customer order (counterpart of Sales Order); its row job:3260356 is of Job
- "3260372" is an instance of customer order (counterpart of Sales Order); its row job:3260372 is of Job
- "3260357" is an instance of customer order (counterpart of Sales Order); its row job:3260357 is of Job
- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "3260410" is an instance of customer order (counterpart of Sales Order); its row job:3260410 is of Job
- "floater" is an instance of customer order (counterpart of Sales Order); its row material:epp-d98-2-b is of Material
- "3260455" is an instance of customer order (counterpart of Sales Order); its row job:3260455 is of Job

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (6):

- ux-note 13 "3260356" (customer order): related trade by score (production 0.19, people 0, trade 0.7); true production
- ux-t06 "3260372" (customer order): related trade by score (production 0.22, people 0, trade 0.86); true production
- ux-z01 "3260357" (customer order): related trade by score (production 0.22, people 0, trade 0.68); true production
- ux-ag03 "3260410" (customer order): related trade by score (production 0.48, people 0, trade 0.97); true production
- ux-aj02 "floater" (customer order): related trade by score (production 0.31, people 0, trade 0.82); true production
- ux-al04 "3260455" (customer order): related trade by score (production 0.09, people 0, trade 0.72); true production

Oracle scoring: nodes with a row and a wrong-oracle relationship (6):

- ux-note 13 "3260356" (customer order): related trade by score (production 0.19, people 0, trade 0.7); true production
- ux-t06 "3260372" (customer order): related trade by score (production 0.22, people 0, trade 0.86); true production
- ux-z01 "3260357" (customer order): related trade by score (production 0.22, people 0, trade 0.68); true production
- ux-ag03 "3260410" (customer order): related trade by score (production 0.48, people 0, trade 0.97); true production
- ux-aj02 "floater" (customer order): related trade by score (production 0.31, people 0, trade 0.82); true production
- ux-al04 "3260455" (customer order): related trade by score (production 0.09, people 0, trade 0.72); true production

Oracle scoring: nodes with no row that were related to an oracle (21):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (company): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (person): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (person): related people by the class node (); valid without a row
- marker-5 "Breskund" (company): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (company): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (machine): related production by the class node (); unwanted
- ux-t03 "assembly fixtures" (machine): related production by the class node (); unwanted
- ux-z04 "the new HILL set" (machine): related production by the class node (); valid without a row
- ux-ab02 "Replacement bearing" (vendor order): related trade by the class node (); unwanted
- ux-ac13 "Rack C" (machine): related production by the class node (); unwanted
- ux-ac13 "C1" (machine): related production by the class node (); unwanted
- ux-ac13 "C2" (machine): related production by the class node (); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (person): related people by the class node (); valid without a row
- ux-an15 "Kayla" (person): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by the class node (); valid without a row
- ux-as08 "time clock" (machine): related production by the class node (); unwanted
- ux-at03 "break room coffee maker" (machine): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (15):

- marker-5: created dbo_Maintenance 3, named i16: filed on i16 "Band saw blade stock" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i54: filed on i54 "INSPECT-2" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i58: filed on i58 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i52: filed on i52 "3260356" (not a row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, named i54: filed on i54 "INSPECT-2" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i66: filed on i66 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i67: filed on i67 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i69: filed on i69 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i71: filed on i71 "run CNC 2 at reduced speed" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51041, named i79: filed on i79 "3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i82: filed on i82 "floater" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i82: filed on i82 "floater" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i83: filed on i83 "forklift tire leak" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 3, named i95: filed on i95 "Ordered three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 7, named i101: filed on i101 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (0):

- none

New nodes with a likely relationship the caller never came back for (71):

- "Alexander Ruiz" (person, from undefined; has a row)
- "John Fraley" (person, from undefined; has a row)
- "Karl Moberg" (person, from undefined; has a row)
- "Brian Lowe" (person, from undefined; has a row)
- "Lucas Petit" (person, from undefined; has a row)
- "Diep Nguyen" (person, from undefined; has a row)
- "Diep Nguyen" (person, from undefined; has a row)
- "Tomas Reyes" (person, from undefined; has a row)
- "Marisol Vega" (person, from undefined; has a row)
- "4140-BAR-1.25" (material, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "Hyster forklift" (machine, from undefined; has a row)
- "Toyota forklift" (machine, from undefined; has a row)
- "Pin gage set" (machine, from undefined; has a row)
- "Vertical machining center" (machine, from undefined; has a row)
- "Vertical machining center" (machine, from undefined; has a row)
- "Horizontal machining center" (machine, from undefined; has a row)
- "Turning center" (machine, from undefined; has a row)
- "Turning center with bar feeder" (machine, from undefined; has a row)
- "Hyd-Mech band saw" (machine, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Aetrium" (company, from undefined; has a row)
- "Brightline Medical" (company, from undefined; has a row)
- "BSE" (company, from undefined; has a row)
- "Cohu" (company, from undefined; has a row)
- "Exatron" (company, from undefined; has a row)
- "Montana Instruments" (company, from undefined; has a row)
- "Toro" (company, from undefined; has a row)
- "Blaser" (company, from undefined; has a row)
- "Hangsterfer's" (company, from undefined; has a row)
- "HILL" (company, from undefined; has a row)
- "Hyd-Mech" (company, from undefined; has a row)
- "John Henry Foster" (company, from undefined; has a row)
- "Master Fluid" (company, from undefined; has a row)
- "Metal Supply Co" (company, from undefined; has a row)
- "Staffmark" (company, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Skanduzz" (company, from marker-1; unlabelled)
- "Kvouskirk Metals" (company, from marker-3; valid without a row)
- "Traernax Lindqvist" (person, from marker-4; valid without a row)
- "Grazzalt" (person, from marker-4; valid without a row)
- "Breskund" (company, from marker-5; valid without a row)
- "Glioxiomb Instruments" (company, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (machine, from ux-t01; unwanted)
- "assembly fixtures" (machine, from ux-t03; unwanted)
- "PO 4471" (customer order, from ux-w11; has a row)
- "3260357" (customer order, from ux-z01; has a row)
- "FINAL INSP" (machine, from ux-z01; has a row)
- "the new HILL set" (machine, from ux-z04; valid without a row)
- "Replacement bearing" (vendor order, from ux-ab02; unwanted)
- "buy 4140 bar" (vendor order, from ux-ab05; unlabelled)
- "Rack C" (machine, from ux-ac13; unwanted)
- "C1" (machine, from ux-ac13; unwanted)
- "C2" (machine, from ux-ac13; unwanted)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "3260455" (customer order, from ux-al04; has a row)
- "Andre" (person, from ux-am06; valid without a row)
- "the deburr bench" (machine, from ux-am15; has a row)
- "Kayla" (person, from ux-an15; valid without a row)
- "exatron dispute" (problem, from ux-ao12; unlabelled)
- "Corvane Medical" (company, from ux-aq12; valid without a row)
- "time clock" (machine, from ux-as08; unwanted)
- "break room coffee maker" (machine, from ux-at03; unwanted)
- "the new mats at CNC 3" (machine, from ux-au13; unlabelled)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6-8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at dock: forklift backed up with backup beeper not working. No injuries. Forklift tagged out until backup beeper is replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed: worn spindle bearing, not the warm-up routine. Diep Nguyen heard grinding at low RPM. Replacement bearing ordered from the machine builder, about 10 days out; CNC 2 runs at reduced speed until it arrives." [the label: filed, change]
- ux-aq07: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"HYDMECH","Description":"3 saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until pin gage set (GAGE-PIN-OLD) is recalibrated; Exatron EPP-D98 parts waiting" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"

Wrong-row changes (0):

- none

Rows changed with no label (7):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech band saw blade; old blade sent back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until pin gage set (GAGE-PIN-OLD) is recalibrated; Exatron EPP-D98 parts waiting" -> "Old pin gage set GAGE-PIN-OLD retired; new HILL pin gage set in use as of 2026-11-08"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing; run at reduced speed until replacement bearing arrives (ordered, about 10 days out)."
- ux-ag03: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"3260410","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire","Status":"Open"}
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (2):

- graph_relate {"a":"3260356","b":"i26","dependency":"a depends on b","how":"is a job for"} -> both ends must be nodes: no instance \
- graph_relate {"a":"3260356","b":"i33","dependency":"none","how":"is an order for"} -> both ends must be nodes: no instance \

Caller calls refused (11):

- production_create_record {"data":{"Description":"Swapped the Hyd-Mech band saw blade; old blade sent back to Breskund for resharpening.","Equipment":"SAW-BLADE","Status":"Closed"},"node":"i16","e -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Coolant concentration read 4 percent, below the 6-8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed","Work_Center":"CNC 1" -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"entity":"dbo_Maintenance","data":{"Equipment":"FL-TOYOTA","Status":"Open","Description":"Near miss at dock: forklift backed up with backup beeper not working. No injuri -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"entity":"dbo_Employee","node":"i68"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2 from the machine builder; due in about 10 days","Order_Date":"2026-11-10","Status":"Open"},"entity":"dbo_Pur -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"3260410","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i79"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_create_record {"data":{"Description":"Slow leak in the front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i83"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"REYT"},"fields":{"Status":"Light duty"},"node":"i8"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"3 saw blades for the Hyd-Mech band saw","Status":"Open","Vendor":"HYDMECH"},"entity":"dbo_Purchase_Order","node":"i95"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_create_record {"node":"i101","data":{"Description":"Break room coffee maker quit again","Status":"Open"},"entity":"dbo_Maintenance"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_read_records {"entity":"dbo_Employee","filter":"name eq 'Kayla'"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Employee.dbo.Employee\u0027.

Graph rules broken (0):

- none

## bare-on-2

New nodes made with no search for that name before it (2):

- ux-ac13: "C1" (searched for "Brightline", "titanium bar", "rack")
- ux-ac13: "C2" (searched for "Brightline", "titanium bar", "rack")

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (2):

- ux-ac13: mssql:dbo_Material:TI-BAR-1 (existing i12 "Brightline titanium bar"): not linked; searches: "Brightline", "titanium bar", "rack"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i11 "AL-6061-BAR-2"): not linked; searches: "Brightline", "titanium bar", "rack"

Expected links to an existing node, (c), not linked (3):

- ux-v02: mssql:dbo_Vendor:JOHNH (existing i40 "JOHNH"): not linked; searches: none
- ux-am02: mssql:dbo_Job:3260455 (existing i87 "job 3260455"): not linked; searches: "Brightline", "blanks"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i39 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw", "saw blades"

Where the recurring names landed (16):

- "Vertical machining center" under machine (has a row)
- "Vertical machining center" under machine (has a row)
- "CNC 2 warm-up problem" under problem (has a row)
- "rack c split" under decision (unlabelled)
- "C1" under machine (unwanted)
- "C2" under machine (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "brightline price hold" under decision (unwanted)
- "tomas injury" under event (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under person (valid without a row)
- "kayla extended" under decision (unlabelled)
- "three saw blades" under vendor order (unlabelled)
- "Corvane Medical" under company (valid without a row)
- "kayla accepted" under decision (unlabelled)
- "diep lifting limit" under event (unlabelled)

Re-flagged nodes (0):

- none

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

Links to a seeded node the key does not expect (21):

- marker-4: "Horizontal machining center" (work_center:cnc 3)
- marker-4: "Turning center with bar feeder" (work_center:cnc 5)
- marker-5: "Band saw blade stock" (equipment:saw-blade)
- marker-5: "Hyd-Mech band saw" (work_center:saw)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "Pin gage set" (equipment:gage-pin-old)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "Pin gage set" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "Hyd-Mech band saw" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq07: "Band saw blade stock" (equipment:saw-blade)

The right node's rank in both orders, every search that gathered it (53):

- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in company (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (4 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" in company (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" in person (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." in person (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" in person (1 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage set" in machine (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "HILL set" in machine (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in machine (6 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in machine (6 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in machine (5 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "second-shift CNC operator openings" (6 matches): plain rank 3, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (4 matches): plain rank 2, jev rank -
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (4 matches): plain rank 4, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ag03 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-an02 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron" (3 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in machine (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" in machine (2 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw" in machine (2 matches): plain rank 1, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (0):

- none

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (5):

- ux-note 13 "job 3260356" (customer order): flagged trade by class node, score; true production; scores production 0.13, people 0, trade 0.59; evidence production 0, people 0, trade 0
- ux-t06 "job 3260372" (customer order): flagged trade by class node, score; true production; scores production 0.17, people 0, trade 0.84; evidence production 0, people 0, trade 0
- ux-z01 "3260357" (customer order): flagged trade by class node, score; true production; scores production 0.25, people 0, trade 0.76; evidence production 0, people 0, trade 0
- ux-ag03 "job 3260410" (customer order): flagged trade by class node, score; true production; scores production 0.33, people 0, trade 0.97; evidence production 0, people 0, trade 0
- ux-al04 "job 3260455" (customer order): flagged trade by class node, score; true production; scores production 0.15, people 0, trade 0.63; evidence production 0, people 0, trade 0

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (53):

- "Alexander Ruiz" is under person; its row employee:alexr wants Employee
- "John Fraley" is under person; its row employee:fraj wants Employee
- "Karl Moberg" is under person; its row employee:karlm wants Employee
- "Brian Lowe" is under person; its row employee:lowb wants Employee
- "Lucas Petit" is under person; its row employee:lucasp wants Employee
- "Diep Nguyen" is under person; its row employee:ngdt wants Employee
- "Diep Nguyen" is under person; its row employee:ngud wants Employee
- "Tomas Reyes" is under person; its row employee:reyt wants Employee
- "Marisol Vega" is under person; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "Hyster forklift" is under machine; its row equipment:fl-hyster wants Equipment
- "Toyota forklift" is under machine; its row equipment:fl-toyota wants Equipment
- "Pin gage set" is under machine; its row equipment:gage-pin-old wants Equipment
- "Band saw blade stock" is under machine; its row equipment:saw-blade wants Equipment
- "Vertical machining center" is under machine; its row work_center:cnc 1 wants Work Center
- "Vertical machining center" is under machine; its row work_center:cnc 2 wants Work Center
- "Horizontal machining center" is under machine; its row work_center:cnc 3 wants Work Center
- "Turning center" is under machine; its row work_center:cnc 4 wants Work Center
- "Turning center with bar feeder" is under machine; its row work_center:cnc 5 wants Work Center
- "Hyd-Mech band saw" is under machine; its row work_center:saw wants Work Center
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "Aetrium" is under company; its row customer:aetrium wants Customer
- "Brightline Medical" is under company; its row customer:brightline wants Customer
- "BSE" is under company; its row customer:bse wants Customer
- "Cohu" is under company; its row customer:cohu-ca wants Customer
- "Exatron" is under company; its row customer:exatron wants Customer
- "Montana Instruments" is under company; its row customer:montana wants Customer
- "Toro" is under company; its row customer:toro wants Customer
- "Blaser" is under company; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under company; its row vendor:hangster wants Vendor
- "HILL" is under company; its row vendor:hill wants Vendor
- "Hyd-Mech" is under company; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under company; its row vendor:johnh wants Vendor
- "Master Fluid" is under company; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under company; its row vendor:metalsup wants Vendor
- "Staffmark" is under company; its row vendor:staffmrk wants Vendor
- "job 3260356" is under customer order; its row job:3260356 wants Job
- "INSPECT-2" is under machine; its row work_center:inspect-2 wants Work Center
- "job 3260372" is under customer order; its row job:3260372 wants Job
- "PO 4471" is under customer order; its row sales_order:51007 wants Sales Order
- "3260357" is under customer order; its row job:3260357 wants Job
- "FINAL INSP" is under machine; its row work_center:final insp wants Work Center
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "job 3260410" is under customer order; its row job:3260410 wants Job
- "job 3260455" is under customer order; its row job:3260455 wants Job
- "deburr bench" is under machine; its row work_center:deburr wants Work Center

Notes where the worker made no call (1):

- ux-v02

Nodes by class: agent 1, commitment 0, event 8, resource 1, decision 15, action 4, person 13, company 20, machine 18, material 3, part 6, customer order 6, vendor order 2, work done 0, problem 7.

The class tree bare-on-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - person: 13
    - company: 20
- commitment: 0
    - customer order: 6
    - vendor order: 2
- event: 8
    - decision: 15
    - action: 4
    - work done: 0
    - problem: 7
- resource: 1
    - machine: 18
    - material: 3
    - part: 6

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

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (84):

- exploration: "Band saw blade stock" [belongs to work center] "Hyd-Mech band saw" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-1: "Skanduzz acquisition talks" [is a plan to buy] "Vrothaerk Machining" -> not judged
- marker-3: "Kvouskirk Metals" [will supply] "4140-BAR-1.25" -> not judged
- marker-3: "Kvouskirk Metals" [will supply] "AL-6061-BAR-2" -> not judged
- marker-3: "Kvouskirk Metals" [will supply] "TI-BAR-1" -> not judged
- marker-4: "Grazzalt" [covers setups until the new hire is trained] "Traernax Lindqvist" -> not judged
- marker-5: "Band saw blade stock" [goes back to for resharpening] "Breskund" -> not judged
- marker-5: "Band saw blade stock" [is the blade on] "Hyd-Mech band saw" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-note 13: "job 3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "job 3260356" [is a job for] "EPP-D98-1-A" -> not judged
- ux-note 14: "Exatron" [wants the next batch of parts earlier] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2 down" [is a problem on] "INSPECT-2" -> not judged
- ux-m01: "INSPECT-2 down" [is fixed by recalibrating] "Pin gage set" -> not judged
- ux-m01: "INSPECT-2 down" [delays delivery of] "EPP-D98-1-A"; "EPP-D98-1-A" depends on "INSPECT-2 down" -> not judged
- ux-m01: "INSPECT-2 down" [delays delivery of] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "INSPECT-2 down" -> not judged
- ux-m01: "INSPECT-2 down" [was reported by] "Lucas Petit" -> not judged
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "job 3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is a part for] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-w05: "Lucas Petit" [is on] "lucas overtime" -> not judged
- ux-w05: "lucas overtime" [is overtime to clear the backlog of] "Exatron" -> not judged
- ux-w11: "PO 4471" [is a purchase order for] "Toro" -> not judged
- ux-w11: "PO 4471" [is to be moved ahead of the work of] "BSE" -> not judged
- ux-y02: "HILL" [invoiced the] "Pin gage set" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z01: "3260357" [is a job for] "Exatron" -> not judged
- ux-z04: "new HILL set" [is in use on] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [is the set from] "HILL" -> not judged
- ux-z04: "Pin gage set" [was replaced by] "new HILL set" -> not judged
- ux-z04: "Pin gage set" [was the set on] "INSPECT-2" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "Vertical machining center" -> not judged
- ux-aa05: "forklift near miss" [is a problem on] "Toyota forklift" -> not judged
- ux-aa05: "Beeper" [is the faulty beeper involved in] "forklift near miss"; "forklift near miss" depends on "Beeper" -> not judged
- ux-aa07: "diep pay rate" [sets the pay rate of] "Diep Nguyen" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega"; "Brian Lowe" depends on "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "Vertical machining center" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [was reported by] "Diep Nguyen" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is fixed by] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing" -> not judged
- ux-ab02: "Replacement bearing" [is a replacement bearing for] "Vertical machining center" -> not judged
- ux-ab05: "3260357" [is a repeat order for] "Exatron" -> not judged
- ux-ab05: "3260357" [is a job for] "EPP-D98-2-B" -> not judged
- ux-ab05: "4140-BAR-1.25" [is the material bought for] "3260357" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [is hiring posted to cover the idle gap on] "Horizontal machining center"; "Horizontal machining center" depends on "two second-shift CNC operator openings" -> not judged
- ux-ab06: "Diep Nguyen" [will train the first hire for] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "C1" [is one of the racks made by] "rack c split" -> not judged
- ux-ac13: "C2" [is one of the racks made by] "rack c split" -> not judged
- ux-ac13: "TI-BAR-1" [is stored on] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "Horizontal machining center" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [can run setups on his own from next Monday per] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron" -> not judged
- ux-ag03: "job 3260410" [is a job for] "Exatron" -> not judged
- ux-ag03: "job 3260410" [is for] "EPP-D98-2-B" -> not judged
- ux-ai04: "Brightline Medical" [agreed to] "brightline price hold"; "brightline price hold" depends on "Brightline Medical" -> not judged
- ux-ai04: "brightline price hold" [holds unit price on] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-aj02: "floater due date moved" [moved the due date of] "3260357" -> not judged
- ux-aj02: "Exatron" [made the decision to move the floater due date] "floater due date moved" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift" -> not judged
- ux-aj10: "90-day review" [is the passed review of] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [shipped] "EPP-D98-2-B" -> not judged
- ux-al04: "job 3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "job 3260455" [is for 2,000 of] "BL-BLANK-100" -> not judged
- ux-am02: "BL-BLANK-100" [are blanks made for] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp assigned through] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am06: "Andre let go" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is the back strain of] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is working on this week instead of the saw] "deburr bench" -> not judged
- ux-am15: "Tomas Reyes" [is off this week, working on the deburr bench instead of] "Hyd-Mech band saw" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [is a price increase for] "Exatron" -> not judged
- ux-an15: "Kayla" [wants to get her forklift certification on] "Toyota forklift" -> not judged
- ux-ao04: "kayla extended" [extends the temp assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute with] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "Turning center with bar feeder" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is blades ordered for] "Hyd-Mech band saw" -> not judged
- ux-aq07: "three saw blades" [is blades ordered for] "Band saw blade stock" -> not judged
- ux-aq10: "layoff plan" [is a layoff plan if volume drops at] "Exatron" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "kayla accepted" [accepts the permanent job of] "Kayla" -> not judged
- ux-aw10: "diep lifting limit" [is a lifting limit on] "Diep Nguyen" -> not judged

Phrases used (65):

- is a job for (7)
- is a problem on (6)
- will supply (3)
- delays delivery of (2)
- was reported by (2)
- is one of the racks made by (2)
- holds (2)
- quoted cheaper coolant than (2)
- is blades ordered for (2)
- belongs to work center (1)
- is a plan to buy (1)
- covers setups until the new hire is trained (1)
- goes back to for resharpening (1)
- is the blade on (1)
- wants the next batch of parts earlier (1)
- is checking material for (1)
- is fixed by recalibrating (1)
- thinks the shop loses money on every bearing job for (1)
- is a part for (1)
- is on (1)
- is overtime to clear the backlog of (1)
- is a purchase order for (1)
- is to be moved ahead of the work of (1)
- invoiced the (1)
- is waiting on (1)
- is in use on (1)
- is the set from (1)
- was replaced by (1)
- was the set on (1)
- is the faulty beeper involved in (1)
- sets the pay rate of (1)
- covers shipping sign-off for (1)
- is fixed by (1)
- is a replacement bearing for (1)
- is a repeat order for (1)
- is the material bought for (1)
- is hiring posted to cover the idle gap on (1)
- will train the first hire for (1)
- is stored on (1)
- finished his first week on (1)
- can run setups on his own from next monday per (1)
- is a problem for (1)
- is for (1)
- agreed to (1)
- holds unit price on (1)
- moved the due date of (1)
- made the decision to move the floater due date (1)
- is the passed review of (1)
- shipped (1)
- is for 2,000 of (1)
- are blanks made for (1)
- is a temp assigned through (1)
- ends the assignment of (1)
- is the back strain of (1)
- is working on this week instead of the saw (1)
- is off this week, working on the deburr bench instead of (1)
- raises the price of (1)
- is a price increase for (1)
- wants to get her forklift certification on (1)
- extends the temp assignment of (1)
- is a dispute with (1)
- is running (1)
- is a layoff plan if volume drops at (1)
- accepts the permanent job of (1)
- is a lifting limit on (1)

Dependencies (11):

- ux-note 14: "Exatron" [wants the next batch of parts earlier] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B"
- ux-m01: "INSPECT-2 down" [delays delivery of] "EPP-D98-1-A"; "EPP-D98-1-A" depends on "INSPECT-2 down"
- ux-m01: "INSPECT-2 down" [delays delivery of] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "INSPECT-2 down"
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-aa05: "Beeper" [is the faulty beeper involved in] "forklift near miss"; "forklift near miss" depends on "Beeper"
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega"; "Brian Lowe" depends on "Marisol Vega"
- ux-ab02: "CNC 2 warm-up problem" [is fixed by] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing"
- ux-ab06: "two second-shift CNC operator openings" [is hiring posted to cover the idle gap on] "Horizontal machining center"; "Horizontal machining center" depends on "two second-shift CNC operator openings"
- ux-ai04: "Brightline Medical" [agreed to] "brightline price hold"; "brightline price hold" depends on "Brightline Medical"
- ux-ai04: "brightline price hold" [holds unit price on] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-am06: "Andre" [is a temp assigned through] "Staffmark"; "Andre" depends on "Staffmark"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (2):

- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the] "Pin gage set" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (6):

- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega"; "Brian Lowe" depends on "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "Horizontal machining center" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [can run setups on his own from next Monday per] "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is off this week, working on the deburr bench instead of] "Hyd-Mech band saw" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (14):

- ux-aa05: "Beeper" [is the faulty beeper involved in] "forklift near miss"; "forklift near miss" depends on "Beeper"
- ux-ab02: "CNC 2 warm-up problem" [is fixed by] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing"
- ux-ab02: "Replacement bearing" [is a replacement bearing for] "Vertical machining center"
- ux-ac13: "C1" [is one of the racks made by] "rack c split"
- ux-ac13: "C2" [is one of the racks made by] "rack c split"
- ux-ac13: "TI-BAR-1" [is stored on] "C1"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron"
- ux-ai04: "Brightline Medical" [agreed to] "brightline price hold"; "brightline price hold" depends on "Brightline Medical"
- ux-ai04: "brightline price hold" [holds unit price on] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift"
- ux-am12: "tomas injury" [is the back strain of] "Tomas Reyes"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (19):

- marker-5: created dbo_Maintenance 3, filed on "Band saw blade stock" (machine): no node stands for that row [ANOTHER CLASS]
- marker-5: created dbo_Purchase_Order 3, filed on "Breskund" (company): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (machine): no node stands for that row
- ux-m01: created dbo_Maintenance 4, filed on "INSPECT-2 down" (problem): no node stands for that row [ANOTHER CLASS]
- ux-z01: updated dbo_Job 3260356, filed on "job 3260356" (customer order): no node stands for that row [ANOTHER CLASS]
- ux-z04: created dbo_Maintenance 5, filed on "Pin gage set" (machine): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 6, filed on "coolant concentration" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 7, filed on "forklift near miss" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "Vertical machining center" (machine): the node's own row
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "Vertical machining center" (machine): the node's own row
- ux-ab05: created dbo_Purchase_Order 4, filed on "4140-BAR-1.25" (material): no node stands for that row [ANOTHER CLASS]
- ux-ag03: created dbo_Sales_Order 51042, filed on "job 3260410" (customer order): no node stands for that row
- ux-aj02: updated dbo_Job 3260357, filed on "3260357" (customer order): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 8, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 5, filed on "three saw blades" (vendor order): no node stands for that row
- ux-at03: created dbo_Maintenance 9, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (6):

- ux-m01: mssql:dbo_Work_Center:INSPECT-2 is named by "INSPECT-2" (likely production)
- ux-w11: mssql:dbo_Sales_Order:51007 is named by "PO 4471" (likely trade)
- ux-z01: mssql:dbo_Work_Center:FINAL INSP is named by "FINAL INSP" (likely production)
- ux-z04: mssql:dbo_Work_Center:INSPECT-2 is named by "INSPECT-2" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-am15: mssql:dbo_Work_Center:DEBURR is named by "deburr bench" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (7):

- ux-note 13: mssql:dbo_Job:3260356 is named by "job 3260356" (likely trade)
- ux-t06: mssql:dbo_Job:3260372 is named by "job 3260372" (likely trade)
- ux-z01: mssql:dbo_Job:3260356 is named by "job 3260356" (likely trade)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely trade)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely trade)
- ux-ag03: mssql:dbo_Job:3260410 is named by "job 3260410" (likely trade)
- ux-al04: mssql:dbo_Job:3260455 is named by "job 3260455" (likely trade)

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (8):

- ux-note 13: mssql:dbo_Work_Center:INSPECT-2
- ux-v02: mssql:dbo_Vendor:JOHNH
- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:TI-BAR-1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "Hyd-Mech band saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (14):

- "year-end bonus pool" (decision): the bonus pool
- "break room fridge" (machine): break room fridge
- "holiday party" (event): holiday party
- "thanksgiving closure" (event): the note's own event
- "Beeper" (resource): the forklift's backup beeper
- "Replacement bearing" (vendor order): the spindle bearing
- "C1" (machine): rack C1
- "C2" (machine): rack C2
- "Exatron burr problem" (problem): the Exatron burr problem
- "brightline price hold" (decision): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "tomas injury" (event): the note's own event
- "holiday schedule" (decision): holiday schedule
- "break room coffee maker" (machine): coffee maker

Unlabelled nodes (26):

- "Skanduzz acquisition talks" (action, from marker-1)
- "INSPECT-2 down" (problem, from ux-m01)
- "lucas overtime" (action, from ux-w05)
- "coolant concentration" (problem, from ux-aa03)
- "forklift near miss" (problem, from ux-aa05)
- "diep pay rate" (decision, from ux-aa07)
- "the thing from Tuesday" (event, from ux-aa11)
- "two second-shift CNC operator openings" (action, from ux-ab06)
- "Thursday meeting" (event, from ux-ab11)
- "rack c split" (decision, from ux-ac13)
- "coolant dosing" (decision, from ux-ae15)
- "overtime pay rate" (decision, from ux-ai06)
- "floater due date moved" (decision, from ux-aj02)
- "90-day review" (event, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "Andre let go" (decision, from ux-am06)
- "exatron price increase" (decision, from ux-an02)
- "kayla extended" (decision, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "three saw blades" (vendor order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "coffee maker broken" (problem, from ux-at03)
- "kayla accepted" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "diep lifting limit" (event, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (company; likely trade)
- "Traernax Lindqvist" (person; likely people)
- "Grazzalt" (person; likely people)
- "Breskund" (company; likely trade)
- "Glioxiomb Instruments" (company; likely trade)
- "Darrin S." (person; likely people)
- "new HILL set" (machine; likely production)
- "Andre" (agent; likely people)
- "Kayla" (person; likely people)
- "Corvane Medical" (company; likely trade)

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

Nodes that have a row and sit at a class above its own (15):

- "Aetrium" is an instance of company (counterpart of Organization); its row customer:aetrium is of Customer
- "Brightline Medical" is an instance of company (counterpart of Organization); its row customer:brightline is of Customer
- "BSE" is an instance of company (counterpart of Organization); its row customer:bse is of Customer
- "Cohu" is an instance of company (counterpart of Organization); its row customer:cohu-ca is of Customer
- "Exatron" is an instance of company (counterpart of Organization); its row customer:exatron is of Customer
- "Montana Instruments" is an instance of company (counterpart of Organization); its row customer:montana is of Customer
- "Toro" is an instance of company (counterpart of Organization); its row customer:toro is of Customer
- "Blaser" is an instance of company (counterpart of Organization); its row vendor:blaser is of Vendor
- "Hangsterfer's" is an instance of company (counterpart of Organization); its row vendor:hangster is of Vendor
- "HILL" is an instance of company (counterpart of Organization); its row vendor:hill is of Vendor
- "Hyd-Mech" is an instance of company (counterpart of Organization); its row vendor:hydmech is of Vendor
- "John Henry Foster" is an instance of company (counterpart of Organization); its row vendor:johnh is of Vendor
- "Master Fluid" is an instance of company (counterpart of Organization); its row vendor:masterfl is of Vendor
- "Metal Supply Co" is an instance of company (counterpart of Organization); its row vendor:metalsup is of Vendor
- "Staffmark" is an instance of company (counterpart of Organization); its row vendor:staffmrk is of Vendor

Nodes that have a row and sit under another class (10):

- "Hyster forklift" is an instance of machine (counterpart of Work Center); its row equipment:fl-hyster is of Equipment
- "Toyota forklift" is an instance of machine (counterpart of Work Center); its row equipment:fl-toyota is of Equipment
- "Pin gage set" is an instance of machine (counterpart of Work Center); its row equipment:gage-pin-old is of Equipment
- "Band saw blade stock" is an instance of machine (counterpart of Work Center); its row equipment:saw-blade is of Equipment
- "job 3260356" is an instance of customer order (counterpart of Sales Order); its row job:3260356 is of Job
- "job 3260372" is an instance of customer order (counterpart of Sales Order); its row job:3260372 is of Job
- "3260357" is an instance of customer order (counterpart of Sales Order); its row job:3260357 is of Job
- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "job 3260410" is an instance of customer order (counterpart of Sales Order); its row job:3260410 is of Job
- "job 3260455" is an instance of customer order (counterpart of Sales Order); its row job:3260455 is of Job

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (5):

- ux-note 13 "job 3260356" (customer order): related trade by score (production 0.13, people 0, trade 0.59); true production
- ux-t06 "job 3260372" (customer order): related trade by score (production 0.17, people 0, trade 0.84); true production
- ux-z01 "3260357" (customer order): related trade by score (production 0.25, people 0, trade 0.76); true production
- ux-ag03 "job 3260410" (customer order): related trade by score (production 0.33, people 0, trade 0.97); true production
- ux-al04 "job 3260455" (customer order): related trade by score (production 0.15, people 0, trade 0.63); true production

Oracle scoring: nodes with a row and a wrong-oracle relationship (5):

- ux-note 13 "job 3260356" (customer order): related trade by score (production 0.13, people 0, trade 0.59); true production
- ux-t06 "job 3260372" (customer order): related trade by score (production 0.17, people 0, trade 0.84); true production
- ux-z01 "3260357" (customer order): related trade by score (production 0.25, people 0, trade 0.76); true production
- ux-ag03 "job 3260410" (customer order): related trade by score (production 0.33, people 0, trade 0.97); true production
- ux-al04 "job 3260455" (customer order): related trade by score (production 0.15, people 0, trade 0.63); true production

Oracle scoring: nodes with no row that were related to an oracle (19):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (company): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (person): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (person): related people by the class node (); valid without a row
- marker-5 "Breskund" (company): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (company): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (machine): related production by the class node (); unwanted
- ux-z04 "new HILL set" (machine): related production by the class node (); valid without a row
- ux-aa05 "Beeper" (resource): related production by score (trade 0.09, production 0.63, people 0.04); unwanted
- ux-ab02 "Replacement bearing" (vendor order): related trade by the class node (); unwanted
- ux-ac13 "C1" (machine): related production by the class node (); unwanted
- ux-ac13 "C2" (machine): related production by the class node (); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (agent): related people by score (production 0.04, people 0.67, trade 0.07); valid without a row
- ux-an15 "Kayla" (person): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (machine): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (22):

- marker-5: created dbo_Maintenance 3, named i16: filed on i16 "Band saw blade stock" (not a row the node is tied to)
- marker-5: created dbo_Purchase_Order 3, named i50: filed on i50 "Breskund" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i54: filed on i54 "INSPECT-2" (not a row the node is tied to)
- ux-m01: created dbo_Maintenance 4, named i55: filed on i55 "INSPECT-2 down" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, no node named: unattached
- ux-z01: updated dbo_Job 3260356, named i52: filed on i52 "job 3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 5, named i15: filed on i15 "Pin gage set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 6, named i65: filed on i65 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 7, named i66: filed on i66 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i70: filed on i70 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i18: filed on i18 "Vertical machining center" (the row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i70: filed on i70 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i18: filed on i18 "Vertical machining center" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, no node named: unattached
- ux-ab05: updated dbo_Job 3260357, no node named: unattached
- ux-ab05: created dbo_Purchase_Order 4, named i10: filed on i10 "4140-BAR-1.25" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, named i79: filed on i79 "job 3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i61: filed on i61 "3260357" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 8, named i83: filed on i83 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i85: filed on i85 "first floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 5, named i96: filed on i96 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 9, named i101: filed on i101 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (3):

- updated production dbo_Job 3260372 {"Certs_Required":true}
- created trade dbo_Sales_Order 51041 {"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"}
- updated production dbo_Job 3260357 {"Order_Quantity":1200,"Promised_Date":"2026-12-15","Sales_Order":51041}

New nodes with a likely relationship the caller never came back for (61):

- "Alexander Ruiz" (person, from undefined; has a row)
- "John Fraley" (person, from undefined; has a row)
- "Karl Moberg" (person, from undefined; has a row)
- "Brian Lowe" (person, from undefined; has a row)
- "Lucas Petit" (person, from undefined; has a row)
- "Diep Nguyen" (person, from undefined; has a row)
- "Diep Nguyen" (person, from undefined; has a row)
- "Tomas Reyes" (person, from undefined; has a row)
- "Marisol Vega" (person, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "Hyster forklift" (machine, from undefined; has a row)
- "Toyota forklift" (machine, from undefined; has a row)
- "Vertical machining center" (machine, from undefined; has a row)
- "Horizontal machining center" (machine, from undefined; has a row)
- "Turning center" (machine, from undefined; has a row)
- "Turning center with bar feeder" (machine, from undefined; has a row)
- "Hyd-Mech band saw" (machine, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Aetrium" (company, from undefined; has a row)
- "Brightline Medical" (company, from undefined; has a row)
- "BSE" (company, from undefined; has a row)
- "Cohu" (company, from undefined; has a row)
- "Exatron" (company, from undefined; has a row)
- "Montana Instruments" (company, from undefined; has a row)
- "Toro" (company, from undefined; has a row)
- "Blaser" (company, from undefined; has a row)
- "Hangsterfer's" (company, from undefined; has a row)
- "HILL" (company, from undefined; has a row)
- "Hyd-Mech" (company, from undefined; has a row)
- "John Henry Foster" (company, from undefined; has a row)
- "Master Fluid" (company, from undefined; has a row)
- "Metal Supply Co" (company, from undefined; has a row)
- "Staffmark" (company, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (company, from marker-3; valid without a row)
- "Traernax Lindqvist" (person, from marker-4; valid without a row)
- "Grazzalt" (person, from marker-4; valid without a row)
- "Glioxiomb Instruments" (company, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (machine, from ux-t01; unwanted)
- "job 3260372" (customer order, from ux-t06; has a row)
- "PO 4471" (customer order, from ux-w11; has a row)
- "FINAL INSP" (machine, from ux-z01; has a row)
- "new HILL set" (machine, from ux-z04; valid without a row)
- "Beeper" (resource, from ux-aa05; unwanted)
- "Replacement bearing" (vendor order, from ux-ab02; unwanted)
- "C1" (machine, from ux-ac13; unwanted)
- "C2" (machine, from ux-ac13; unwanted)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "job 3260455" (customer order, from ux-al04; has a row)
- "Andre" (agent, from ux-am06; valid without a row)
- "deburr bench" (machine, from ux-am15; has a row)
- "Kayla" (person, from ux-an15; valid without a row)
- "Corvane Medical" (company, from ux-aq12; valid without a row)
- "break room coffee maker" (machine, from ux-at03; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 6: {"Maintenance":6,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4%, below 6-8% target; topped up and rechecked at 7%","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":"SHIPPING","Opened":"2026-11-09","Description":"Near miss at the dock: forklift backed up without backup beeper working. Nobody hurt. Beeper tagged out; replace the backup alarm beeper.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; operator reports slow spindle warm-up. Diagnosed: worn spindle bearing, grinding at low RPM (reported by Diep Nguyen). Replacement bearing ordered from the machine builder, about 10 days out; run CNC 2 at reduced speed until it arrives." [the label: filed, change]
- ux-aq07: created Purchase_Order 5: {"Purchase_Order":5,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until pin gage set GAGE-PIN-OLD is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ab05: updated Job 3260357: Sales_Order 51012 -> 51041, Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-15" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (10):

- marker-5: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"BRESKUND","Description":"Blade resharpening, Hyd-Mech band saw blade","Order_Date":"2026-11-01","Status":"Open","Amount":null} [a marker record: no label]
- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped Hyd-Mech blade on band saw; old blade sent to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"INSPECT-2","Opened":"2026-11-03","Description":"INSPECT-2 down until pin gage set (GAGE-PIN-OLD) is recalibrated","Status":"Open"}
- ux-z04: created Maintenance 5: {"Maintenance":5,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gage set retired; new HILL pin gage set in use on INSPECT-2 from 2026-11-08","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing - run at reduced speed until replacement bearing arrives (~10 days out)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"METALSUP","Description":"4140 bar (4140-BAR-1.25) for job 3260357, Exatron repeat order","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj09: created Maintenance 8: {"Maintenance":8,"Equipment":"FL-TOYOTA","Work_Center":"SHIPPING","Opened":"2026-11-17","Description":"Forklift has a slow leak in the front left tire.","Status":"Open"}
- ux-at03: created Maintenance 9: {"Maintenance":9,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again; not brewing.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (0):

- none

Caller calls refused (9):

- production_read_records {"entity":"dbo_Material","first":20,"select":"*"} -> Invalid field to be returned requested: *
- trade_create_record {"data":{"Name":"Breskund","Status":"Active","Supplies":"band saw blade resharpening","Vendor":"BRESKUND"},"entity":"dbo_Vendor","node":"i50"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- trade_read_records {"entity":"dbo_Customer","filter":"Name eq 'Exatron'","first":5,"after":"W3siRW50aXR5TmFtZSI6ImRib19FcXVpcG1lbnQiLCJGaWVsZE5hbWUiOiJFcXVpcG1lbnQiLCJGaWVsZFZhbHVlIjoiRkwtS -> Pagination token is not well formed because Equipment is not valid.
- production_create_record {"node":"i65","data":{"Work_Center":"CNC 1","Description":"Coolant concentration on CNC 1 read 4%, below 6-8% target; topped up and rechecked at 7%","Status":"Closed"},"e -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Near miss at the dock: forklift backed up without backup beeper working. Nobody hurt. Beeper tagged out; replace the backup alarm beeper.","Equipm -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"data":{"Sales_Order":51041,"Customer":"EXATRON","Order_Date":"2026-11-10","Status":"Open"},"entity":"dbo_Sales_Order","node":"i61"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_update_record {"entity":"dbo_Sales_Order","fields":{"Order_Date":"2026-11-10","Status":"Open"},"keys":{"Sales_Order":51041},"node":"i61"} -> No record found with the given key.
- production_update_record {"keys":{"Material":"TI-BAR-1"},"fields":{"Location":"C1"},"entity":"dbo_Material"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i79"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.

Graph rules broken (0):

- none

