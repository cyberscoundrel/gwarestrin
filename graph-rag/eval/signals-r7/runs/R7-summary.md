# The seventh round: the closing ingestion run

## Round seven's measures

| | closing-1 | closing-2 | seeded-on-1 | seeded-on-2 | seeded-off-1 | seeded-off-2 | plain-1 (round six) | plain-2 (round six) | guard-off-1 (round five, unseeded) | guard-off-2 (round five, unseeded) | hand-one-1 (round four) | hand-one-2 (round four) |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Arm; nodes seeded | plain; 0 | plain; 0 | plain; 410 | plain; 410 | plain; 410 | plain; 410 | plain; 410 | plain; 410 | (round five); 0 | (round five); 0 | (round five); 0 | (round five); 0 |
| **1.** Expected links made, of 82 (the five name-only ones counted) | 61 | 70 | 77 | 73 | 67 | 65 | 67 | 71 | 69 | 69 | 71 | 75 |
| Links to a wrong row (of them to a seeded node) | 2 (0) | 2 (0) | 3 (3) | 2 (2) | 6 (6) | 8 (8) | 8 (8) | 8 (8) | 2 (0) | 3 (0) | 6 (0) | 2 (0) |
| Links to a seeded node the key does not expect for the note (of them in a table the note expects) | 0 (0) | 0 (0) | 24 (3) | 19 (2) | 23 (6) | 26 (8) | 29 (8) | 27 (8) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Duplicates (a worker's node for a row an older node stands for; of them of a seeded node) | 1 (0) | 0 (0) | 2 (2) | 2 (2) | 1 (1) | 1 (1) | 3 (3) | 1 (1) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Nodes the worker made; unwanted (by ruling); unlabelled | 90; 14; 17 | 94; 17; 22 | 50; 18; 15 | 51; 16; 18 | 52; 14; 22 | 44; 17; 14 | 54; 14; 23 | 61; 15; 31 | 93; 17; 21 | 96; 19; 22 | 87; 16; 13 | 84; 14; 14 |
| **2.** Expected links to an existing node, (a) in context (an example; for full and round four, the candidate list): links; linked / a new node instead / neither | 14; 12 / 0 / 2 | 15; 15 / 0 / 0 | 14; 13 / 0 / 1 | 14; 13 / 0 / 1 | 12; 12 / 0 / 0 | 11; 8 / 0 / 3 | 11; 11 / 0 / 0 | 12; 12 / 0 / 0 | 28; 26 / 0 / 2 | 29; 26 / 0 / 3 | 34; 32 / 0 / 2 | 34; 33 / 0 / 1 |
| **2.** Expected links to an existing node, (b) returned by a search or a list: links; linked / a new node instead / neither | 16; 15 / 0 / 1 | 17; 15 / 0 / 2 | 63; 58 / 1 / 4 | 63; 54 / 1 / 8 | 64; 48 / 1 / 15 | 64; 51 / 1 / 12 | 64; 50 / 1 / 13 | 63; 52 / 1 / 10 | 6; 3 / 0 / 3 | 5; 5 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 |
| **2.** Expected links to an existing node, (c) never shown: links; linked / a new node instead / neither | 2; 1 / 0 / 1 | 2; 1 / 0 / 1 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 1; 1 / 0 / 0 | 2; 0 / 0 / 2 | 2; 0 / 0 / 2 | 2; 1 / 0 / 1 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 |
| Searches that gathered the right node (its first 30 by code) | 22 | 26 | 86 | 84 | 87 | 86 | 80 | 86 | 0 | 0 | - | - |
| plain order: first / top 3 / top 10 / left out of the 10 | 21 / 22 / 22 / 0 | 25 / 25 / 26 / 0 | 67 / 79 / 86 / 0 | 63 / 77 / 84 / 0 | 62 / 83 / 87 / 0 | 61 / 79 / 86 / 0 | 59 / 77 / 80 / 0 | 60 / 80 / 86 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | - | - |
| jev order: first / top 3 / top 10 / left out of the 10 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 65 / 78 / 80 / 0 | 69 / 86 / 86 / 0 | - | - | - | - |
| **3.** graph_search_instances a note: median; largest; notes with none; in all | 2; 6; 1; 169 | 3; 7; 1; 199 | 3; 8; 1; 212 | 3; 11; 0; 208 | 3; 11; 1; 206 | 2; 8; 3; 195 | 2; 8; 1; 193 | 3; 7; 0; 207 | 2; 5; 3; 149 | 2; 7; 4; 156 | - | - |
| **3.** graph_list_instances a note: median; largest; notes with none; in all | 0; 4; 40; 36 | 0; 4; 43; 39 | 0; 4; 56; 21 | 0; 6; 56; 26 | 0; 3; 61; 16 | 0; 5; 56; 21 | 0; 3; 56; 21 | 0; 3; 59; 18 | 0; 4; 45; 32 | 0; 3; 50; 26 | - | - |
| **3.** graph_get_instance a note: median; largest; notes with none; in all | 0; 4; 58; 21 | 0; 4; 51; 24 | 0; 5; 47; 42 | 0; 6; 47; 40 | 0; 6; 52; 33 | 0; 6; 49; 38 | 0; 4; 53; 28 | 0; 3; 52; 27 | 0; 2; 59; 13 | 0; 3; 66; 4 | - | - |
| Notes with none of the three calls | 1 | 1 | 1 | 0 | 1 | 3 | 1 | 0 | 2 | 4 | - | - |
| New nodes made with no search for that name before it | 4 of 90 | 2 of 94 | 3 of 50 | 3 of 51 | 0 of 52 | 1 of 44 | 0 of 54 | 3 of 61 | 4 of 93 | 6 of 96 | - | - |
| **4.** Pool a note: median; largest | 49; 88 | 51; 93 | 422; 451 | 419; 451 | 420; 454 | 420; 446 | 417; 452 | 420; 463 | 47; 92 | 50; 94 | 52; 86 | 46; 84 |
| Pool, median by thirds | 22 / 47 / 75 | 26 / 51 / 82 | 420 / 427 / 440 | 419 / 423 / 366 | 420 / 428 / 371 | 420 / 424 / 359 | 418 / 340 / 369 | 420 / 428 / 376 | 23 / 46 / 76 | 23 / 48 / 82 | 24 / 50 / 79 | 22 / 44 / 74 |
| Example instances shown a note: median; largest | 9; 10 | 10; 10 | 10; 10 | 10; 10 | 10; 10 | 10; 10 | 10; 10 | 10; 10 | 22; 38 | 22; 39 | (every candidate shown) | (every candidate shown) |
| Worker's first message, characters, median by thirds | 3789 / 3562 / 3831 | 3942 / 3881 / 3629 | 3673 / 3835 / 3534 | 3902 / 3878 / 4258 | 3871 / 4004 / 3785 | 3789 / 3683 / 3671 | 3706 / 3777 / 3840 | 3747 / 3883 / 3893 | 5096 / 6501 / 7317 | 4895 / 6013 / 7084 | 4964 / 9584 / 15162 | 4955 / 9098 / 14209 |
| Worker turns a note: median; largest | 4; 9 | 5; 9 | 4; 9 | 4; 12 | 4; 10 | 4; 9 | 4; 11 | 4; 9 | 4; 7 | 4; 8 | 3; 6 | 3; 6 |
| Worker turns, median by thirds | 5 / 4 / 4 | 5 / 5 / 5 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 5 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 3 / 3 / 2 | 3 / 3 / 3 |
| Worker input tokens a note, summed over its requests: median; largest | 12305; 33044 | 13181; 33215 | 13136; 35856 | 12826; 61548 | 12780; 43786 | 11421; 42205 | 12638; 47161 | 12995; 38240 | 16146; 27105 | 14177; 32871 | 11115; 25061 | 11366; 29964 |
| the same, median by thirds | 12520 / 13012 / 11519 | 13181 / 13000 / 13745 | 11163 / 13338 / 13322 | 11873 / 12660 / 13179 | 13635 / 12780 / 12543 | 11350 / 10990 / 12664 | 10525 / 13633 / 13312 | 11986 / 16112 / 12995 | 13462 / 16820 / 17498 | 13508 / 14322 / 17596 | 6244 / 10583 / 12312 | 6451 / 11859 / 13467 |
| Largest single worker request a note, input tokens: median; largest | 3098; 4092 | 3141; 5097 | 3406; 5680 | 3427; 6506 | 3371; 6331 | 3231; 7144 | 3372; 6541 | 3392; 5889 | 3946; 5497 | 3730; 5370 | not logged | not logged |
| the same, median by thirds | 3071 / 3113 / 3098 | 3212 / 3248 / 2952 | 3434 / 3611 / 3153 | 3320 / 3556 / 3415 | 3331 / 3528 / 3170 | 3305 / 3211 / 3056 | 3243 / 3724 / 3232 | 3231 / 3570 / 3241 | 3523 / 3813 / 4281 | 3504 / 3856 / 4280 | not logged | not logged |
| Seconds a note, descent: mean (median) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 24.4 (15.9) | 24.7 (15.6) | 22 (17.4) | 21.8 (16.5) | 23.2 (13.6) | 26.4 (16.1) | 21.5 (14.2) | 32.1 (18.7) | 29.9 (18.2) | 24.9 (18.7) | 15 (10.8) | 15.9 (11.9) |
| Seconds a note, flagging: mean (median) | 0.2 (0) | 0.2 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.2 (0.3) | 0.2 (0.3) | 0.1 (0) | 0.1 (0) |
| Seconds a note, caller: mean (median) | 22 (17.5) | 21.5 (14.9) | 27.7 (18.3) | 30.4 (16.4) | 23.8 (15.4) | 20.8 (12.1) | 23.1 (15.3) | 30.2 (17.6) | 27.2 (15.5) | 20.6 (14.8) | 20.1 (14.9) | 19.8 (15.7) |
| Seconds a note, whole note: mean (median) | 47.3 (39.7) | 47.1 (35.6) | 50.6 (38.9) | 53 (42.4) | 47.9 (35.6) | 48 (34.7) | 45.5 (32) | 63.2 (51.7) | 58 (39) | 46.5 (37.4) | 36 (28.8) | 36.6 (28.7) |
| Seconds a note, Jev ranking (inside the worker's): mean (median) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0.5 (0.4) | 0.5 (0.5) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Seconds a note, the worker without the ranking: mean (median) | 24.4 (15.9) | 24.7 (15.6) | 22 (17.4) | 21.8 (16.5) | 23.2 (13.6) | 26.4 (16.1) | 21.1 (13.9) | 31.6 (18.4) | 29.9 (18.2) | 24.9 (18.7) | 15 (10.8) | 15.9 (11.9) |
| Jev ranking calls a note; searches whose ranking failed | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 7.1; 0 | 8.2; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker requests that failed (for length or otherwise) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **5.** New nodes with a row: right oracle / a wrong one only / none | 48 / 0 / 1 of 49 | 43 / 0 / 1 of 44 | 6 / 0 / 0 of 6 | 6 / 0 / 0 of 6 | 5 / 0 / 0 of 5 | 3 / 0 / 0 of 3 | 6 / 0 / 0 of 6 | 4 / 0 / 0 of 4 | 43 / 1 / 0 of 44 | 42 / 1 / 0 of 43 | 46 / 0 / 0 of 46 | 45 / 0 / 0 of 45 |
| **6.** Worker calls refused by code; malformed; out of turns | 2; 0; 0 | 7; 0; 0 | 2; 0; 0 | 2; 0; 1 | 4; 0; 0 | 2; 0; 0 | 2; 0; 0 | 8; 0; 0 | 3; 0; 0 | 7; 0; 0 | 3; 0; 1 | 4; 0; 0 |
| Notes where the worker made no call | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 2 | 1 |
| Spend: Jev reported (of it the ranking); GLM at list price | $0.0211 ($0); $0.1589 | $0.0214 ($0); $0.1596 | $0.0198 ($0); $0.1674 | $0.0199 ($0); $0.1684 | $0.0201 ($0); $0.1487 | $0.0197 ($0); $0.1517 | $0.0305 ($0.0105); $0.1505 | $0.0326 ($0.0122); $0.1641 | $0.0222 ($0); $0.1624 | $0.0222 ($0); $0.1373 | $0.0205 ($0); $0.1338 | $0.0205 ($0); $0.1278 |
| **B.** Re-flagged (matched, no oracle): scored; got a flag; with a row: right / wrong | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 1; 0; 0 / 0 of 0 | 2; 1; 0 / 0 of 0 | 1; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 |
| Worker's nodes with a row still unflagged at the end | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **C.** Relationships listed in the reply a note: median; largest; notes with one | 2; 6; 45 | 2; 10; 48 | 2; 8; 47 | 2; 8; 47 | 2; 10; 48 | 2; 10; 42 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 |
| Caller: source rows changed; receipts posted; reads handed back | 20; 20; 60 | 18; 18; 69 | 21; 21; 81 | 15; 15; 70 | 18; 18; 62 | 18; 18; 63 | 17; 17; 58 | 19; 19; 67 | 21; 22; 55 | 14; 14; 52 | 17; 17; 63 | 16; 17; 59 |
| Caller calls refused: on the sources; on the graph | 15; 13 | 10; 5 | 13; 1 | 13; 0 | 10; 0 | 11; 0 | 19; 3 | 12; 2 | 19; 3 | 5; 0 | 9; 4 | 11; 1 |
| Caller tool calls; GLM calls a note for the caller | 414; 4.6 | 388; 4.2 | 418; 4.2 | 379; 4 | 315; 3.7 | 322; 3.9 | 317; 3.9 | 371; 4.1 | 350; 4 | 280; 3.4 | 353; 4 | 325; 3.8 |
| **D.** Hand-backs refused by the key check; judged right | 13; 0 | 1; 1 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker's nodes tied to a key that is no row or a row of another class; wrong-row links from them | 4; 0 | 1; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 1; 0 | 0; 0 | 3; 0 | 2; 0 | 3; 3 | 0; 0 |
| **E.** Same name: links marked; settled (moved); settled to the expected row; unsettled with the right link | 0; 0 (0); 0; 0 | 0; 0 (0); 0; 0 | 11; 9 (1); 9; 1 | 9; 8 (0); 8; 1 | - | - | - | - | - | - | - | - |
| Diep (NGUD) expected links: right / to the other Diep Nguyen (NGDT), of | 4 / 0 of 6 | 6 / 0 of 6 | 6 / 1 of 6 | 6 / 0 of 6 | 2 / 4 of 6 | 0 / 6 of 6 | 0 / 6 of 6 | 2 / 5 of 6 | 5 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 |

## Round four's measures, counted the same way

| | closing-1 | closing-2 | seeded-on-1 | seeded-on-2 | seeded-off-1 | seeded-off-2 | plain-1 (round six) | plain-2 (round six) | guard-off-1 (round five, unseeded) | guard-off-2 (round five, unseeded) | hand-one-1 (round four) | hand-one-2 (round four) |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Tree; evidence rule applied | hand; one | hand; one | hand; one | hand; one | hand; one | hand; one | hand; one | hand; one | hand; one | hand; one | hand; one | hand; one |
| Expected links made, of 82 | 61 | 70 | 77 | 73 | 67 | 65 | 67 | 71 | 69 | 69 | 71 | 75 |
| of them the name-only expectations met, of the five | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 |
| Links to a wrong row; two nodes for one row | 2; 1 | 2; 0 | 3; 0 | 2; 0 | 6; 0 | 8; 0 | 8; 0 | 8; 0 | 2; 0 | 3; 0 | 6; 0 | 2; 0 |
| Nodes made; unwanted; unlabelled | 90; 15; 17 | 94; 17; 22 | 50; 18; 15 | 51; 16; 18 | 52; 14; 22 | 44; 17; 14 | 54; 14; 23 | 61; 15; 31 | 93; 17; 21 | 96; 19; 22 | 87; 16; 13 | 84; 14; 14 |
| New nodes with a row: flagged to the right oracle / to a wrong one only / to none | 48 / 0 / 1 of 49 | 43 / 0 / 1 of 44 | 6 / 0 / 0 of 6 | 6 / 0 / 0 of 6 | 5 / 0 / 0 of 5 | 3 / 0 / 0 of 3 | 6 / 0 / 0 of 6 | 4 / 0 / 0 of 4 | 43 / 1 / 0 of 44 | 42 / 1 / 0 of 43 | 46 / 0 / 0 of 46 | 45 / 0 / 0 of 45 |
| the same, decided by class evidence | 37 / 0 / 0 | 33 / 0 / 0 | 6 / 0 / 0 | 6 / 0 / 0 | 5 / 0 / 0 | 3 / 0 / 0 | 5 / 0 / 0 | 4 / 0 / 0 | 26 / 1 / 0 | 27 / 1 / 0 | 35 / 0 / 0 | 35 / 0 / 0 |
| the same, decided by the score | 11 / 0 / 1 | 10 / 0 / 1 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 1 / 0 / 0 | 0 / 0 / 0 | 17 / 0 / 0 | 15 / 0 / 0 | 11 / 0 / 0 | 10 / 0 / 0 |
| Wrong-oracle relationships on those nodes; right with a wrong one too | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 1; 0 | 1; 0 | 0; 0 | 0; 0 |
| Jev scoring calls a note the applied setting needed; made in all (the rest are for the other setting) | 1.8; 1.8 | 2; 2 | 1; 1 | 1.1; 1.1 | 1.2; 1.2 | 1; 1 | 1.2; 1.2 | 1.5; 1.5 | 2.4; 2.4 | 2.5; 2.5 | 1.5; 1.5 | 1.4; 1.4 |
| Paired: new nodes; class evidence pointing to more than one oracle; where the two settings differ | 90; 0; 0 | 94; 0; 0 | 50; 0; 0 | 51; 0; 0 | 52; 0; 0 | 44; 0; 0 | 54; 0; 0 | 61; 0; 0 | 93; 4; 0 | 96; 6; 0 | 87; 2; 0 | 84; 0; 0 |
| Paired, nodes with a row: exactly right under r3 / under one | 48 / 48 of 49 | 43 / 43 of 44 | 6 / 6 of 6 | 6 / 6 of 6 | 5 / 5 of 5 | 3 / 3 of 3 | 6 / 6 of 6 | 4 / 4 of 4 | 43 / 43 of 44 | 42 / 42 of 43 | 46 / 46 of 46 | 45 / 45 of 45 |
| Paired, nodes with a row where they differ: only r3 right / only one right / neither | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 |
| Nodes with a row under an accepted class | 44 of 49 | 43 of 44 | 414 of 414 | 414 of 414 | 414 of 414 | 412 of 412 | 412 of 413 | 413 of 413 | 42 of 44 | 41 of 43 | 45 of 46 | 45 of 45 |
| Nodes sitting at a root: all nodes; nodes with a row | 15 of 90; 1 of 49 | 14 of 94; 0 of 44 | 11 of 458; 0 of 414 | 15 of 459; 0 of 414 | 12 of 461; 0 of 414 | 11 of 453; 0 of 412 | 10 of 461; 0 of 413 | 17 of 470; 0 of 413 | 18 of 93; 0 of 44 | 11 of 96; 0 of 43 | 14 of 87; 0 of 46 | 11 of 84; 0 of 45 |
| Classes a node; nodes with more than one class | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 |
| Candidate classes shown a note: median; largest | 13; 18 | 13; 18 | 13; 18 | 13; 18 | 13; 18 | 13; 18 | 13; 18 | 13; 18 | 13; 18 | 13; 18 | 13; 18 | 13; 18 |
| Candidate instances shown a note: median; largest | 49; 88 | 51; 93 | 422; 451 | 419; 451 | 420; 454 | 420; 446 | 417; 452 | 420; 463 | 47; 92 | 50; 94 | 52; 86 | 46; 84 |
| Candidate instances, median in the first / middle / last third of the notes | 22 / 47 / 75 | 26 / 51 / 82 | 420 / 427 / 440 | 419 / 423 / 366 | 420 / 428 / 371 | 420 / 424 / 359 | 418 / 340 / 369 | 420 / 428 / 376 | 23 / 46 / 76 | 23 / 48 / 82 | 24 / 50 / 79 | 22 / 44 / 74 |
| Worker input tokens a note: median; largest; mean | 12305; 33044; 12940 | 13181; 33215; 14367 | 13136; 35856; 14730 | 12826; 61548; 14971 | 12780; 43786; 14271 | 11421; 42205; 13081 | 12638; 47161; 14165 | 12995; 38240; 14143 | 16146; 27105; 16010 | 14177; 32871; 15227 | 11115; 25061; 11320 | 11366; 29964; 11327 |
| Worker input tokens, median in the first / middle / last third | 12520 / 13012 / 11519 | 13181 / 13000 / 13745 | 11163 / 13338 / 13322 | 11873 / 12660 / 13179 | 13635 / 12780 / 12543 | 11350 / 10990 / 12664 | 10525 / 13633 / 13312 | 11986 / 16112 / 12995 | 13462 / 16820 / 17498 | 13508 / 14322 / 17596 | 6244 / 10583 / 12312 | 6451 / 11859 / 13467 |
| Seconds a note, descent: mean (median) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 24.4 (15.9) | 24.7 (15.6) | 22 (17.4) | 21.8 (16.5) | 23.2 (13.6) | 26.4 (16.1) | 21.5 (14.2) | 32.1 (18.7) | 29.9 (18.2) | 24.9 (18.7) | 15 (10.8) | 15.9 (11.9) |
| Seconds a note, flagging: mean (median) | 0.2 (0) | 0.2 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.2 (0.3) | 0.2 (0.3) | 0.1 (0) | 0.1 (0) |
| Seconds a note, caller: mean (median) | 22 (17.5) | 21.5 (14.9) | 27.7 (18.3) | 30.4 (16.4) | 23.8 (15.4) | 20.8 (12.1) | 23.1 (15.3) | 30.2 (17.6) | 27.2 (15.5) | 20.6 (14.8) | 20.1 (14.9) | 19.8 (15.7) |
| Seconds a note, whole note: mean (median) | 47.3 (39.7) | 47.1 (35.6) | 50.6 (38.9) | 53 (42.4) | 47.9 (35.6) | 48 (34.7) | 45.5 (32) | 63.2 (51.7) | 58 (39) | 46.5 (37.4) | 36 (28.8) | 36.6 (28.7) |
| Worker calls the code refused; malformed; out of turns | 2; 0; 0 | 7; 0; 0 | 2; 0; 0 | 2; 0; 1 | 4; 0; 0 | 2; 0; 0 | 2; 0; 0 | 8; 0; 0 | 3; 0; 0 | 7; 0; 0 | 3; 0; 1 | 4; 0; 0 |
| Notes where the worker made no call | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 2 | 1 |
| Caller calls refused: on the sources; on the graph | 15; 13 | 10; 5 | 13; 1 | 13; 0 | 10; 0 | 11; 0 | 19; 3 | 12; 2 | 19; 3 | 5; 0 | 9; 4 | 11; 1 |
| Receipts posted; keys set by a receipt; unattached at the end | 20; 0; 1 | 18; 0; 0 | 21; 0; 1 | 15; 0; 1 | 18; 0; 1 | 18; 0; 1 | 17; 0; 2 | 19; 0; 2 | 22; 0; 2 | 14; 0; 1 | 17; 0; 1 | 17; 0; 2 |
| Relationships between instances stated | 68 | 78 | 73 | 80 | 85 | 68 | 80 | 89 | 76 | 82 | 70 | 61 |

## Every measure of the earlier rounds, counted the same way

Hand rulings behind the labels and the "names the row" counts: 67 (57 from the lazy probe, 10 written for this probe before any run). A link itself is counted by resolved key alone.

| | closing-1 | closing-2 | seeded-on-1 | seeded-on-2 | seeded-off-1 | seeded-off-2 | plain-1 (round six) | plain-2 (round six) | guard-off-1 (round five, unseeded) | guard-off-2 (round five, unseeded) | hand-one-1 (round four) | hand-one-2 (round four) |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Records; run finished | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes |
| Expected links made (by resolved key) | 61 of 82 | 70 of 82 | 77 of 82 | 73 of 82 | 67 of 82 | 65 of 82 | 67 of 82 | 71 of 82 | 69 of 82 | 69 of 82 | 71 of 82 | 75 of 82 |
| the first 22 notes | 26 of 31 | 26 of 31 | 30 of 31 | 29 of 31 | 26 of 31 | 29 of 31 | 28 of 31 | 28 of 31 | 28 of 31 | 27 of 31 | 27 of 31 | 29 of 31 |
| of them resting on a relationship a signal made, not the scoring (an addition) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| of them resting on a key that came from a write receipt | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Expected links with the right oracle relationship, the node naming the row, and no resolved key | 8 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 2 | 0 |
| Expected links whose node names the row but has no relationship to the right oracle | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Expected links whose node names more than one row | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| Expected links missing altogether | 11 | 11 | 5 | 9 | 15 | 17 | 15 | 11 | 13 | 12 | 8 | 7 |
| Links to a wrong row | 2 | 2 | 3 | 2 | 6 | 8 | 8 | 8 | 2 | 3 | 6 | 2 |
| Links the key forbids | 0 | 0 | 1 | 0 | 3 | 4 | 4 | 3 | 0 | 0 | 0 | 0 |
| Nodes made; merged on identity; at the end | 90; 0; 90 | 94; 0; 94 | 50; 2; 458 | 51; 2; 459 | 52; 1; 461 | 44; 1; 453 | 54; 3; 461 | 61; 1; 470 | 93; 0; 93 | 96; 0; 96 | 87; 0; 87 | 84; 0; 84 |
| At the end: with a resolved key / likely only / no relationship to an oracle | 40 / 26 / 24 | 43 / 25 / 26 | 414 / 22 / 22 | 414 / 20 / 25 | 414 / 22 / 25 | 412 / 19 / 22 | 413 / 21 / 27 | 413 / 24 / 33 | 43 / 24 / 26 | 42 / 26 / 28 | 44 / 26 / 17 | 45 / 24 / 15 |
| By label: has a row / valid without one / unwanted / names more than one row / unlabelled | 48 / 9 / 15 / 1 / 17 | 44 / 11 / 17 / 0 / 22 | 4 / 11 / 18 / 0 / 15 | 4 / 11 / 16 / 0 / 18 | 4 / 11 / 14 / 0 / 22 | 2 / 10 / 17 / 0 / 14 | 3 / 11 / 14 / 0 / 23 | 3 / 11 / 15 / 0 / 31 | 44 / 11 / 17 / 0 / 21 | 43 / 11 / 19 / 1 / 22 | 46 / 11 / 16 / 1 / 13 | 45 / 11 / 14 / 0 / 14 |
| Two nodes for one row (by key or by name) | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Two nodes with one resolved key | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Resolved keys that are no row; key and name disagree; key shares no word with the name | 0; 3; 1 | 0; 0; 0 | 0; 32; 0 | 0; 32; 0 | 0; 32; 0 | 0; 32; 0 | 0; 32; 0 | 0; 32; 0 | 1; 0; 0 | 0; 0; 0 | 2; 0; 0 | 0; 0; 0 |
| Deepest-class violations rejected; nodes with more than one class | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Nodes that have a row: at the class of their row (or its grown counterpart) / under a grown subclass of it / at a class above it / under another class | 44 / 0 / 0 / 5 | 43 / 0 / 0 / 1 | 414 / 0 / 0 / 0 | 414 / 0 / 0 / 0 | 414 / 0 / 0 / 0 | 412 / 0 / 0 / 0 | 412 / 0 / 0 / 1 | 413 / 0 / 0 / 0 | 42 / 0 / 0 / 2 | 41 / 0 / 0 / 2 | 45 / 0 / 0 / 1 | 45 / 0 / 0 / 0 |
| Relationships between instances stated; refused; notes that state one; distinct pairs | 68; 2; 45; 68 | 78; 7; 48; 75 | 73; 0; 47; 73 | 80; 2; 47; 79 | 85; 3; 48; 83 | 68; 1; 42; 68 | 80; 2; 48; 77 | 89; 5; 52; 88 | 76; 3; 49; 75 | 82; 7; 53; 81 | 70; 2; 40; 67 | 61; 4; 40; 58 |
| Distinct phrases; dependencies | 61; 20 | 66; 14 | 58; 13 | 68; 16 | 69; 19 | 56; 9 | 68; 15 | 77; 13 | 63; 19 | 69; 16 | 59; 22 | 49; 14 |
| Both ends have a resolved key: agrees with the source (of those, through a third table) / contradicts it / its column is empty / a third table could hold it and has no such row / the source cannot hold it | 14 (3) / 0 / 0 / 5 / 6 of 25 | 22 (4) / 2 / 0 / 7 / 4 of 35 | 17 (4) / 0 / 0 / 9 / 6 of 32 | 19 (4) / 0 / 2 / 7 / 7 of 35 | 22 (4) / 2 / 0 / 7 / 4 of 35 | 18 (3) / 1 / 0 / 8 / 4 of 31 | 19 (3) / 2 / 1 / 7 / 6 of 35 | 16 (1) / 1 / 1 / 6 / 4 of 28 | 14 (3) / 2 / 1 / 7 / 4 of 28 | 20 (4) / 2 / 0 / 5 / 4 of 31 | 19 (3) / 2 / 0 / 6 / 3 of 30 | 17 (3) / 1 / 0 / 7 / 6 of 31 |
| Relationships not judged (an end has no resolved key); with an unwanted node at an end | 43; 13 | 43; 15 | 41; 17 | 45; 15 | 50; 15 | 37; 14 | 45; 13 | 61; 14 | 48; 13 | 51; 17 | 40; 13 | 30; 11 |
| Sideways hop: instances brought in; notes with one; used by the worker; notes where one was used | 251; 25; 0; 0 | 328; 26; 0; 0 | 307; 24; 0; 0 | 303; 26; 0; 0 | 355; 26; 0; 0 | 285; 25; 0; 0 | 289; 27; 0; 0 | 336; 26; 0; 0 | 286; 23; 0; 0 | 294; 25; 0; 0 | 299; 27; 0; 0 | 287; 26; 0; 0 |
| Subclass requests; admitted / use an existing class / refused by the agent / refused by code (of those, the name was already a class) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) |
| Instances moved down on admission | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Classes at the start; at the end; deepest level | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 |
| Grown classes with one instance or none; all classes with one instance or none | 0 of 0; 6 | 0 of 0; 4 | 0 of 0; 1 | 0 of 0; 3 | 0 of 0; 2 | 0 of 0; 1 | 0 of 0; 3 | 0 of 0; 2 | 0 of 0; 7 | 0 of 0; 6 | 0 of 0; 6 | 0 of 0; 6 |
| Hand classes with a grown counterpart; grown classes with no counterpart; hand classes with two or more | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 |
| Descent: classes reached a note (mean) | 12.3 | 12.2 | 12.4 | 12.3 | 12.3 | 12.3 | 12.2 | 12.2 | 12.4 | 12.3 | 12.3 | 12.3 |
| Keys from a read signal; from a write receipt | 40; 0 | 43; 0 | 4; 0 | 4; 0 | 4; 0 | 2; 0 | 3; 0 | 3; 0 | 44; 0 | 42; 0 | 46; 0 | 45; 0 |
| Oracle scoring: new nodes; scorings skipped (node matched an existing instance) | 90; 45 | 94; 50 | 50; 101 | 51; 93 | 52; 92 | 44; 91 | 54; 96 | 61; 99 | 93; 50 | 96; 49 | 87; 56 | 84; 53 |
| New nodes decided by class evidence (no call) / by the decision model | 50 / 40 | 48 / 46 | 27 / 23 | 26 / 25 | 26 / 26 | 22 / 22 | 26 / 28 | 28 / 33 | 39 / 54 | 39 / 57 | 53 / 34 | 52 / 32 |
| Oracle relationships by maker: class evidence / the decision model / a signal (an addition) | 50 / 16 / 0 | 48 / 19 / 1 | 27 / 1 / 0 | 26 / 0 / 0 | 26 / 1 / 0 | 22 / 0 / 0 | 26 / 1 / 0 | 28 / 0 / 0 | 39 / 28 / 2 | 39 / 29 / 1 | 53 / 17 / 2 | 52 / 17 / 0 |
| New nodes with no row that got related: valid without a row / unwanted | 8 of 9 / 9 of 14 | 10 of 11 / 10 of 17 | 10 of 11 / 11 of 18 | 10 of 11 / 10 of 16 | 10 of 11 / 8 of 14 | 9 of 10 / 9 of 17 | 10 of 11 / 9 of 14 | 10 of 11 / 9 of 15 | 10 of 11 / 10 of 17 | 10 of 11 / 13 of 19 | 10 of 11 / 11 of 16 | 10 of 11 / 9 of 14 |
| Decision-model scoring calls a note | 1.8 | 2 | 1 | 1.1 | 1.2 | 1 | 1.2 | 1.5 | 2.4 | 2.5 | 1.5 | 1.4 |
| New nodes that have a row: the right oracle related / not related | 48 / 1 of 49 | 43 / 1 of 44 | 6 / 0 of 6 | 6 / 0 of 6 | 5 / 0 of 5 | 3 / 0 of 3 | 6 / 0 of 6 | 4 / 0 of 4 | 43 / 1 of 44 | 42 / 1 of 43 | 46 / 0 of 46 | 45 / 0 of 45 |
| of those, tied to their row by the caller afterwards: the related / the not related | 40 of 48 / 0 of 1 | 42 of 43 / 1 of 1 | 6 of 6 / 0 of 0 | 6 of 6 / 0 of 0 | 5 of 5 / 0 of 0 | 3 of 3 / 0 of 0 | 6 of 6 / 0 of 0 | 4 of 4 / 0 of 0 | 42 of 43 / 1 of 1 | 41 of 42 / 1 of 1 | 44 of 46 / 0 of 0 | 45 of 45 / 0 of 0 |
| Wrong-oracle relationships made on those nodes | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 |
| New nodes with no row (valid or unwanted): none related / some related | 6 / 17 of 23 | 8 / 20 of 28 | 8 / 21 of 29 | 7 / 20 of 27 | 7 / 18 of 25 | 9 / 18 of 27 | 6 / 19 of 25 | 7 / 19 of 26 | 8 / 20 of 28 | 7 / 23 of 30 | 6 / 21 of 27 | 6 / 19 of 25 |
| New nodes whose label is unknown (unlabelled or ambiguous name) | 18 | 22 | 15 | 18 | 22 | 14 | 23 | 31 | 21 | 23 | 14 | 14 |
| Stored views; return exactly the row their key names when run again | 53; 48 | 52; 45 | 59; 57 | 62; 60 | 55; 51 | 51; 48 | 54; 51 | 57; 52 | 54; 47 | 46; 38 | 58; 48 | 56; 45 |
| Stored views that do not: not a call as stored (of which the text filters on the key) / more rows, the keyed row among them / no row with the key / other | 0 (0) / 5 / 0 / 0 | 0 (0) / 7 / 0 / 0 | 0 (0) / 2 / 0 / 0 | 0 (0) / 2 / 0 / 0 | 0 (0) / 4 / 0 / 0 | 0 (0) / 2 / 1 / 0 | 0 (0) / 3 / 0 / 0 | 0 (0) / 5 / 0 / 0 | 0 (0) / 6 / 1 / 0 | 0 (0) / 8 / 0 / 0 | 0 (0) / 8 / 2 / 0 | 0 (0) / 11 / 0 / 0 |
| Stored views with no filter (whole-table reads); with a filter and still not exactly their row | 5; 0 | 6; 1 | 2; 0 | 2; 0 | 0; 4 | 2; 1 | 0; 3 | 1; 5 | 6; 1 | 8; 0 | 9; 1 | 10; 1 |
| Nodes that have a row; with a stored view; of those, no stored example in the reply | 49; 40; 38 | 44; 43; 41 | 414; 48; 44 | 414; 48; 45 | 414; 42; 38 | 412; 43; 39 | 413; 44; 40 | 413; 44; 42 | 44; 43; 41 | 43; 42; 39 | 46; 44; 40 | 45; 45; 41 |
| A stored view run again by a later caller; the same view handed back again | 9; 7 | 21; 17 | 25; 22 | 12; 8 | 10; 7 | 15; 12 | 8; 4 | 11; 10 | 8; 1 | 9; 6 | 13; 5 | 5; 3 |
| Classes with two or more views; whose views differ only in the key | 8; 0 | 9; 1 | 9; 0 | 9; 1 | 9; 0 | 8; 0 | 9; 1 | 8; 1 | 8; 0 | 9; 0 | 9; 0 | 8; 1 |
| Write receipts posted; attached at once; attached later; unattached at the end | 20; 19; 0; 1 | 18; 18; 0; 0 | 21; 20; 0; 1 | 15; 14; 0; 1 | 18; 17; 0; 1 | 18; 17; 0; 1 | 17; 15; 0; 2 | 19; 17; 0; 2 | 22; 20; 0; 2 | 14; 13; 0; 1 | 17; 16; 0; 1 | 17; 15; 0; 2 |
| Receipts filed by the node argument / by key at once / by key later / unattached at the end | 19 / 0 / 0 / 1 | 18 / 0 / 0 / 0 | 16 / 4 / 0 / 1 | 12 / 2 / 0 / 1 | 15 / 2 / 0 / 1 | 16 / 1 / 0 / 1 | 12 / 3 / 0 / 2 | 14 / 3 / 0 / 2 | 20 / 0 / 0 / 2 | 13 / 0 / 0 / 1 | 15 / 1 / 0 / 1 | 14 / 1 / 0 / 2 |
| Receipts filed on a named node: a row of the node's own class (of those, the node is tied to that row) / a row of another class | 11 (3) / 8 | 12 (5) / 6 | 13 (7) / 3 | 10 (3) / 2 | 13 (5) / 2 | 11 (6) / 5 | 10 (5) / 2 | 11 (4) / 3 | 13 (4) / 7 | 8 (3) / 5 | 8 (3) / 7 | 8 (3) / 6 |
| A row of another class: no node stands for the row / its node is related to the named node / its node is not related | 2 / 0 / 6 | 4 / 0 / 2 | 2 / 1 / 0 | 2 / 0 / 0 | 1 / 0 / 1 | 5 / 0 / 0 | 1 / 0 / 1 | 1 / 0 / 2 | 4 / 0 / 3 | 3 / 0 / 2 | 6 / 0 / 1 | 4 / 1 / 1 |
| Reads handed back and refused because the node already had another key | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 2 | 0 | 0 | 1 | 0 |
| Created rows: receipts; named a node; filed by key; unattached when posted | 10; 9; 0; 1 | 9; 9; 0; 0 | 9; 8; 0; 1 | 9; 8; 0; 1 | 9; 8; 0; 1 | 10; 9; 0; 1 | 8; 8; 0; 2 | 9; 7; 0; 2 | 13; 12; 0; 1 | 7; 6; 0; 1 | 10; 9; 0; 1 | 8; 7; 0; 1 |
| Updated rows: receipts; named a node; filed by key; unattached when posted | 10; 10; 0; 0 | 9; 9; 0; 0 | 12; 8; 4; 0 | 6; 4; 2; 0 | 9; 7; 2; 0 | 8; 7; 1; 0 | 9; 6; 3; 0 | 10; 7; 3; 0 | 9; 8; 0; 1 | 7; 7; 0; 0 | 7; 6; 1; 0 | 9; 7; 1; 1 |
| Write calls naming a node, refused ones included: create / update | 15 of 17 / 11 of 13 | 13 of 13 / 10 of 11 | 14 of 16 / 8 of 12 | 12 of 14 / 5 of 7 | 13 of 16 / 9 of 11 | 15 of 17 / 9 of 12 | 15 of 19 / 7 of 12 | 11 of 15 / 7 of 11 | 22 of 26 / 9 of 12 | 9 of 10 / 8 of 8 | 15 of 16 / 7 of 8 | 12 of 14 / 10 of 12 |
| Reads that worked; read signals handed back | 179; 60 | 172; 69 | 176; 81 | 161; 70 | 130; 62 | 130; 63 | 126; 58 | 151; 67 | 143; 55 | 115; 52 | 147; 63 | 135; 59 |
| Records with a working read; of them with a read signal handed back | 52; 36 | 50; 39 | 54; 42 | 56; 41 | 53; 38 | 50; 38 | 51; 35 | 54; 40 | 50; 36 | 48; 32 | 56; 40 | 55; 39 |
| Not-found notes (an addition) | 29 | 24 | 26 | 21 | 23 | 25 | 30 | 26 | 28 | 31 | 31 | 26 |
| Relationships made by a signal (an addition); by a score | 0; 16 | 1; 19 | 0; 1 | 0; 0 | 0; 1 | 0; 0 | 0; 1 | 0; 0 | 2; 28 | 1; 29 | 2; 17 | 0; 17 |
| New nodes the scoring related: got a read signal / a receipt only / a not-found note / nothing (the caller never came back) | 40 / 2 / 22 / 2 of 66 | 42 / 5 / 19 / 1 of 67 | 50 / 3 / 20 / 365 of 438 | 50 / 2 / 18 / 366 of 436 | 43 / 3 / 18 / 373 of 437 | 44 / 2 / 18 / 368 of 432 | 47 / 3 / 19 / 368 of 437 | 45 / 5 / 21 / 367 of 438 | 43 / 6 / 16 / 2 of 67 | 42 / 3 / 21 / 2 of 68 | 44 / 3 / 21 / 2 of 70 | 45 / 3 / 21 / 0 of 69 |
| Source rows changed | 20 | 18 | 21 | 15 | 18 | 18 | 17 | 19 | 21 | 14 | 17 | 16 |
| matching a labelled source piece (with extra columns) | 6 (1) | 7 (1) | 7 (1) | 7 (1) | 7 (2) | 7 (1) | 6 (1) | 7 (1) | 7 (2) | 7 (1) | 7 (1) | 7 (2) |
| on a row or table the key says must not change | 2 | 2 | 3 | 1 | 3 | 3 | 2 | 3 | 2 | 1 | 2 | 2 |
| the wrong row of a labelled table | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| with no label for it | 12 | 9 | 11 | 7 | 8 | 8 | 9 | 9 | 12 | 6 | 8 | 7 |
| Labelled source pieces not written | 6 | 5 | 5 | 5 | 5 | 5 | 6 | 5 | 5 | 5 | 5 | 5 |
| Descent: records with every expected class reached | 51 of 52 | 51 of 52 | 51 of 52 | 52 of 52 | 52 of 52 | 52 of 52 | 52 of 52 | 51 of 52 | 52 of 52 | 51 of 52 | 52 of 52 | 52 of 52 |
| Decision-model calls a record (descent + oracle scoring) | 18 (16.2 + 1.8) | 18.1 (16.1 + 2) | 17.3 (16.2 + 1) | 17.3 (16.2 + 1.1) | 17.4 (16.2 + 1.2) | 17.2 (16.2 + 1) | 17.3 (16.1 + 1.2) | 17.6 (16.1 + 1.5) | 18.7 (16.4 + 2.4) | 18.7 (16.1 + 2.5) | 17.6 (16.1 + 1.5) | 17.6 (16.2 + 1.4) |
| Decision-model cost; descent wall ms; oracle scoring wall ms | $0.0211; 714; 190 | $0.0214; 707; 216 | $0.0198; 714; 185 | $0.0199; 708; 190 | $0.0201; 701; 203 | $0.0197; 719; 189 | $0.02; 702; 205 | $0.0204; 722; 210 | $0.0222; 696; 243 | $0.0222; 733; 238 | $0.0205; 722; 152 | $0.0204; 737; 152 |
| GLM calls a record (worker + admitting agent + caller) | 9 (4.4 + 0 + 4.6) | 9 (4.8 + 0 + 4.2) | 8.8 (4.6 + 0 + 4.2) | 8.5 (4.5 + 0 + 4) | 8.1 (4.4 + 0 + 3.7) | 8 (4.1 + 0 + 3.9) | 8.3 (4.4 + 0 + 3.9) | 8.5 (4.4 + 0 + 4.1) | 8.3 (4.3 + 0 + 4) | 7.6 (4.2 + 0 + 3.4) | 6.8 (2.7 + 0 + 4) | 6.5 (2.8 + 0 + 3.8) |
| Admitting agent: calls; asked again; no usable answer; tokens in / out | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 |
| Worker tokens in / out; caller tokens in / out | 879899 / 268797; 2096612 / 242674 | 976989 / 283049; 1943793 / 265692 | 1001625 / 261049; 2108420 / 291043 | 1017999 / 287806; 1987959 / 330297 | 970430 / 260769; 1727703 / 263138 | 889475 / 310772; 1824003 / 243187 | 963196 / 250584; 1802321 / 262090 | 961749 / 333408; 1925735 / 290178 | 1088677 / 343888; 1733699 / 291741 | 1035448 / 287048; 1398948 / 224996 | 769728 / 198487; 1727856 / 236849 | 770218 / 191215; 1600983 / 231730 |
| Worker: tool calls; refused by the graph; malformed; out of turns | 501; 2; 0; 0 | 565; 7; 0; 0 | 543; 2; 0; 0 | 555; 2; 0; 1 | 538; 4; 0; 0 | 499; 2; 0; 0 | 521; 2; 0; 0 | 553; 8; 0; 0 | 494; 3; 0; 0 | 481; 7; 0; 0 | 252; 3; 0; 1 | 256; 4; 0; 0 |
| Caller, on the sources: calls; refused; of those another oracle's table | 312; 15 (4.8%); 2 | 290; 10 (3.4%); 0 | 301; 13 (4.3%); 0 | 280; 13 (4.6%); 0 | 230; 10 (4.3%); 0 | 234; 11 (4.7%); 0 | 226; 19 (8.4%); 0 | 276; 12 (4.3%); 0 | 264; 19 (7.2%); 0 | 197; 5 (2.5%); 0 | 255; 9 (3.5%); 0 | 239; 11 (4.6%); 1 |
| Caller, on the graph: calls; refused; malformed; out of turns | 102; 13; 0; 4 | 98; 5; 0; 1 | 117; 1; 0; 3 | 99; 0; 0; 1 | 85; 0; 0; 1 | 88; 0; 0; 1 | 91; 3; 0; 1 | 95; 2; 0; 1 | 86; 3; 0; 2 | 83; 0; 0; 0 | 98; 4; 0; 0 | 86; 1; 0; 0 |
| GLM tokens in / out; cost at list price | 2976511 / 511471; $0.1589 | 2920782 / 548741; $0.1596 | 3110045 / 552092; $0.1674 | 3005958 / 618103; $0.1684 | 2698133 / 523907; $0.1487 | 2713478 / 553959; $0.1517 | 2765517 / 512674; $0.1505 | 2887484 / 623586; $0.1641 | 2822376 / 635629; $0.1624 | 2434396 / 512044; $0.1373 | 2497584 / 435336; $0.1338 | 2371201 / 422945; $0.1278 |
| Seconds a record; minutes | 47.3; 53.6 | 47.1; 53.4 | 50.6; 57.3 | 53; 60.1 | 47.9; 54.3 | 48; 54.5 | 45.5; 51.6 | 63.2; 71.6 | 58; 65.7 | 46.5; 52.7 | 36; 40.8 | 36.6; 41.4 |
| Sections related to nothing; graph rules found broken | 0; 0 | 1; 0 | 2; 0 | 1; 0 | 0; 0 | 2; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 2; 0 | 1; 0 |

## closing-1

New nodes made with no search for that name before it (4):

- marker-3: "Kvouskirk Metals" (no search in the note)
- ux-note 13: "inspect" (searched for "Alexander", "Exatron", "3260356", "EPP-D98-1-A")
- ux-aa05: "Beeper" (searched for "Toyota forklift", "near miss")
- ux-ac13: "C2" (searched for "rack", "C1", "Brightline titanium bar", "titanium")

Expected links to an existing node, (a), not linked (2):

- ux-ad03: mssql:dbo_Employee:NGUD (existing i43 "Diep"): not linked
- ux-aw10: mssql:dbo_Employee:NGUD (existing i43 "Diep"): not linked

Expected links to an existing node, (b), not linked (1):

- ux-aq07: mssql:dbo_Work_Center:SAW (existing i75 "the saw"): not linked; searches: "Hyd-Mech", "saw blades"

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i65 "3260455"): not linked; searches: "Brightline", "blanks", "Brightline blanks", "blank"

Re-flagged nodes (0):

- none

Worker's nodes with a row still unflagged at the end (1):

- "deliver the blanks by March" (commitment; material:bl-blank-100)

Hand-backs refused by the key check (13):

- ux-v02: "John Henry Foster" (Vendor) offered dbo_Vendor JOHNH; class tied in dbo_Purchase_Order: wrong (the read was the node's own row)
- ux-v02: "John Henry Foster" (Vendor) offered dbo_Vendor JOHNH; class tied in dbo_Purchase_Order: wrong (the read was the node's own row)
- ux-v02: "John Henry Foster" (Vendor) offered dbo_Vendor JOHNH; class tied in dbo_Purchase_Order: wrong (the read was the node's own row)
- ux-y02: "HILL" (Vendor) offered dbo_Vendor HILL; class tied in dbo_Purchase_Order: wrong (the node's class is accepted for that table)
- ux-y02: "gage pins" (Equipment) offered dbo_Equipment GAGE-PIN-OLD; class tied in dbo_Maintenance: wrong (the node's class is accepted for that table)
- ux-z04: "old pin gauge set" (Equipment) offered dbo_Equipment GAGE-PIN-OLD; class tied in dbo_Maintenance: wrong (the node's class is accepted for that table)
- ux-aa05: "Toyota forklift" (Equipment) offered dbo_Equipment FL-TOYOTA; class tied in dbo_Maintenance: wrong (the read was the node's own row)
- ux-aj09: "Toyota forklift" (Equipment) offered dbo_Equipment FL-TOYOTA; class tied in dbo_Maintenance: wrong (the read was the node's own row)
- ux-am06: "Staffmark" (Vendor) offered dbo_Vendor STAFFMRK; class tied in dbo_Purchase_Order: wrong (the read was the node's own row)
- ux-am10: "Master Fluid" (Vendor) offered dbo_Vendor MASTERFL; class tied in dbo_Purchase_Order: wrong (the read was the node's own row)
- ux-am10: "Blaser" (Vendor) offered dbo_Vendor BLASER; class tied in dbo_Purchase_Order: wrong (the read was the node's own row)
- ux-am10: "Hangsterfer's" (Vendor) offered dbo_Vendor HANGSTER; class tied in dbo_Purchase_Order: wrong (the read was the node's own row)
- ux-am10: "Master Fluid" (Vendor) offered dbo_Vendor MASTERFL; class tied in dbo_Purchase_Order: wrong (the read was the node's own row)

Worker's nodes tied to a key that is no row or a row of another class (4):

- "Hyd-Mech blade" (Equipment) tied to maintenance:3
- "Breskund" (Vendor) tied to purchase_order:3
- "HILL" (Vendor) tied to purchase_order:1
- "old pin gauge set" (Equipment) tied to maintenance:4

Same-name marks (0):

- none

Duplicates (1):

- "Brightline blanks" i66 (material:bl-blank-100) after i60

Links to a seeded node the key does not expect (0):

- none

The right node's rank in both orders, every search that gathered it (22):

- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (6 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC" (4 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Work Center (4 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC operator openings" (5 matches): plain rank 3, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (6 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline blanks" (4 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (6 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blades" (2 matches): plain rank 1, jev rank -
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (6 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (1 matches): plain rank 1, jev rank -

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 2

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (1):

- ux-ai04 "deliver the blanks by March" (commitment): flagged none by score; true production; scores production 0.18, people 0.05, trade 0.15; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (5):

- "Hyd-Mech blade" is under Equipment; its row maintenance:3 wants Maintenance Issue
- "Breskund" is under Vendor; its row purchase_order:3 wants Purchase Order
- "HILL" is under Vendor; its row purchase_order:1 wants Purchase Order
- "old pin gauge set" is under Equipment; its row maintenance:4 wants Maintenance Issue
- "deliver the blanks by March" is under commitment; its row material:bl-blank-100 wants Material

Notes where the worker made no call (0):

- none

Nodes by class: agent 0, commitment 5, event 8, resource 2, decision 7, action 1, Organization 2, Customer 7, Vendor 8, Employee 13, Job 5, Job Operation 0, Sales Order 1, Purchase Order 1, Maintenance Issue 4, Time Punch 0, Equipment 12, Material 6, Work Center 8.

The class tree closing-1 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - Organization: 2
        - Customer: 7
        - Vendor: 8
    - Employee: 13
- commitment: 5
    - Job: 5
        - Job Operation: 0
    - Sales Order: 1
    - Purchase Order: 1
- event: 8
    - decision: 7
    - action: 1
    - Maintenance Issue: 4
    - Time Punch: 0
- resource: 2
    - Equipment: 12
    - Material: 6
    - Work Center: 8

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

Relationships between instances, each with how it stands against the source (68):

- marker-1: "Skanduzz acquisition talks" [is acquisition talks about] "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [covers setups until] "Traernax Lindqvist" -> not judged
- marker-5: "Hyd-Mech blade" [is sent back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" (no column and no table joins maintenance and purchase_order) -> the source cannot hold it
- ux-note 13: "3260356" [is a job for] "Exatron"; "3260356" depends on "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is a job for part] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "3260356" [is delayed by a backup at] "inspect"; "3260356" depends on "inspect" (through Job_Operation 5) -> agrees
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [waits on] "inspect"; "EPP-D98-1-A" depends on "inspect" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "inspect"; "EPP-D98-2-B" depends on "inspect" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "Aetrium" [thinks the shop loses money on every bearing job for] "Karl" (no column and no table joins customer and employee) -> the source cannot hold it
- ux-t03: "John F." [is the one to ask about] "assembly fixtures" -> not judged
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE" -> not judged
- ux-v02: "John Henry Foster" [quoted quarterly service for] "compressor" -> not judged
- ux-w05: "Lucas" [is working overtime to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "PO 4471" [is to be rushed ahead of] "3260372" -> not judged
- ux-y02: "HILL" [invoiced] "gage pins" -> not judged
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z04: "gage pins" [is in use on] "inspect" -> not judged
- ux-z04: "old pin gauge set" [is retired from] "inspect" (Maintenance.Work_Center of 4 is INSPECT-2) -> agrees
- ux-aa05: "forklift near miss" [was a near miss on] "Toyota forklift" -> not judged
- ux-aa05: "forklift near miss" [was caused by a fault on the] "Beeper" -> not judged
- ux-aa05: "Toyota forklift" [is missing its beeper while] "Beeper" -> not judged
- ux-aa14: "Brian" [covers shipping sign-off for while on vacation] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "replacement bearing" [is a replacement bearing for] "CNC 2" -> not judged
- ux-ab02: "replacement bearing" [is the fix for] "CNC 2 warm-up problem" -> not judged
- ux-ab05: "3260357" [is a repeat order from] "Exatron"; "3260357" depends on "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab05: "3260357" [needs 1,200 pieces made from] "4140 bar"; "3260357" depends on "4140 bar" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [is meant to fill the gap that left] "CNC 3" -> not judged
- ux-ab06: "Diep" [will train whoever starts first from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "C1" [holds] "Brightline titanium bar" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep" [says can run setups on his own] "Tomas Reyes" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "C2" [holds] "Brightline titanium bar" -> not judged
- ux-af04: "the Exatron burr problem" [is a problem with parts for] "Exatron" -> not judged
- ux-ag03: "3260410" [is a new order from] "Exatron"; "3260410" depends on "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is 500 pieces of] "EPP-D98-2-B"; "3260410" depends on "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "Brightline price hold" [is a price hold Brightline made] "Brightline"; "Brightline price hold" depends on "Brightline" -> not judged
- ux-ai04: "Brightline price hold" [is agreed on condition that we deliver] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March" -> not judged
- ux-aj02: "moved the floater due date to December 12" [moves the due date of] "EPP-D98-2-B" -> not judged
- ux-aj02: "moved the floater due date to December 12" [was made by] "Exatron" -> not judged
- ux-aj09: "slow leak in the front left tire" [is a problem on] "Toyota forklift" -> not judged
- ux-ak03: "shipped the first 250 Exatron floaters" [shipped] "EPP-D98-2-B" -> not judged
- ux-ak03: "shipped the first 250 Exatron floaters" [shipped floaters for] "Exatron" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline"; "3260455" depends on "Brightline" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-al04: "3260455" [is priced at] "Brightline price hold" -> not judged
- ux-am02: "Brightline" [sells the shop its blanks] "Brightline blanks" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp worker placed by] "Staffmark" -> not judged
- ux-am06: "ending Andre's assignment Friday" [is ending the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper coolant than] "Hangsterfer's" -> not judged
- ux-am10: "Blaser" [quoted cheaper coolant than] "Hangsterfer's" -> not judged
- ux-am12: "Tomas strained his back" [is an injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is assigned to this week] "deburr bench" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week instead of] "the saw" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "raised Exatron's floater price to 15.10 from January" [is a price raise for] "Exatron" -> not judged
- ux-an02: "raised Exatron's floater price to 15.10 from January" [is a price raise on] "EPP-D98-2-B" -> not judged
- ux-ao04: "Kayla's temp assignment" [is a temp assignment for] "Kayla"; "Kayla's temp assignment" depends on "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute with] "Exatron" -> not judged
- ux-aq01: "Diep" [is running this afternoon] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is an order of saw blades for] "Hyd-Mech blade" (no column and no table joins purchase_order and maintenance) -> the source cannot hold it
- ux-as08: "holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "the permanent job" [is a permanent job for] "Kayla"; "the permanent job" depends on "Kayla" -> not judged
- ux-au04: "the permanent job" [starts as permanent when] "Kayla's temp assignment" -> not judged
- ux-au13: "new mats at CNC 3" [help work at] "CNC 3" -> not judged
- ux-aw10: "diep lifting limit" [is about] "Diep"; "diep lifting limit" depends on "Diep" -> not judged

Phrases used (61):

- is a job for (3)
- is a problem on (3)
- waits on (2)
- holds (2)
- quoted cheaper coolant than (2)
- is acquisition talks about (1)
- covers setups until (1)
- is sent back to for resharpening (1)
- is a job for part (1)
- is delayed by a backup at (1)
- wants the next batch of (1)
- is checking material for (1)
- thinks the shop loses money on every bearing job for (1)
- is the one to ask about (1)
- quoted quarterly service for (1)
- is working overtime to clear the backlog for (1)
- is an order for (1)
- is to be rushed ahead of (1)
- invoiced (1)
- is waiting on (1)
- is in use on (1)
- is retired from (1)
- was a near miss on (1)
- was caused by a fault on the (1)
- is missing its beeper while (1)
- covers shipping sign-off for while on vacation (1)
- is a replacement bearing for (1)
- is the fix for (1)
- is a repeat order from (1)
- needs 1,200 pieces made from (1)
- is meant to fill the gap that left (1)
- will train whoever starts first from (1)
- finished his first week on (1)
- says can run setups on his own (1)
- is a problem with parts for (1)
- is a new order from (1)
- is 500 pieces of (1)
- is a price hold brightline made (1)
- is agreed on condition that we deliver (1)
- moves the due date of (1)
- was made by (1)
- shipped (1)
- shipped floaters for (1)
- is priced at (1)
- sells the shop its blanks (1)
- is a temp worker placed by (1)
- is ending the assignment of (1)
- is an injury to (1)
- is assigned to this week (1)
- is off this week instead of (1)
- is a price raise for (1)
- is a price raise on (1)
- is a temp assignment for (1)
- is a dispute with (1)
- is running this afternoon (1)
- is an order of saw blades for (1)
- is posted next to (1)
- is a permanent job for (1)
- starts as permanent when (1)
- help work at (1)
- is about (1)

Dependencies (20):

- marker-5: "Hyd-Mech blade" [is sent back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "3260356" [is a job for] "Exatron"; "3260356" depends on "Exatron"
- ux-note 13: "3260356" [is delayed by a backup at] "inspect"; "3260356" depends on "inspect"
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B"
- ux-m01: "EPP-D98-1-A" [waits on] "inspect"; "EPP-D98-1-A" depends on "inspect"
- ux-m01: "EPP-D98-2-B" [waits on] "inspect"; "EPP-D98-2-B" depends on "inspect"
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE"
- ux-w05: "Lucas" [is working overtime to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas"
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab05: "3260357" [is a repeat order from] "Exatron"; "3260357" depends on "Exatron"
- ux-ab05: "3260357" [needs 1,200 pieces made from] "4140 bar"; "3260357" depends on "4140 bar"
- ux-ag03: "3260410" [is a new order from] "Exatron"; "3260410" depends on "Exatron"
- ux-ag03: "3260410" [is 500 pieces of] "EPP-D98-2-B"; "3260410" depends on "EPP-D98-2-B"
- ux-ai04: "Brightline price hold" [is a price hold Brightline made] "Brightline"; "Brightline price hold" depends on "Brightline"
- ux-ai04: "Brightline price hold" [is agreed on condition that we deliver] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March"
- ux-al04: "3260455" [is a job for] "Brightline"; "3260455" depends on "Brightline"
- ux-ao04: "Kayla's temp assignment" [is a temp assignment for] "Kayla"; "Kayla's temp assignment" depends on "Kayla"
- ux-au04: "the permanent job" [is a permanent job for] "Kayla"; "the permanent job" depends on "Kayla"
- ux-aw10: "diep lifting limit" [is about] "Diep"; "diep lifting limit" depends on "Diep"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (6):

- marker-5: "Hyd-Mech blade" [is sent back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" (no column and no table joins maintenance and purchase_order)
- ux-m01: "EPP-D98-1-A" [waits on] "inspect"; "EPP-D98-1-A" depends on "inspect" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "inspect"; "EPP-D98-2-B" depends on "inspect" (no column and no table joins material and work_center)
- ux-m03: "Aetrium" [thinks the shop loses money on every bearing job for] "Karl" (no column and no table joins customer and employee)
- ux-w05: "Lucas" [is working overtime to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas" (no column and no table joins employee and customer)
- ux-aq07: "three saw blades" [is an order of saw blades for] "Hyd-Mech blade" (no column and no table joins purchase_order and maintenance)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (5):

- ux-aa14: "Brian" [covers shipping sign-off for while on vacation] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Diep" [says can run setups on his own] "Tomas Reyes" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is assigned to this week] "deburr bench" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week instead of] "the saw" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (13):

- ux-t03: "John F." [is the one to ask about] "assembly fixtures"
- ux-v02: "John Henry Foster" [quoted quarterly service for] "compressor"
- ux-ab02: "replacement bearing" [is a replacement bearing for] "CNC 2"
- ux-ab02: "replacement bearing" [is the fix for] "CNC 2 warm-up problem"
- ux-ac13: "C1" [holds] "Brightline titanium bar"
- ux-ad15: "C2" [holds] "Brightline titanium bar"
- ux-ai04: "Brightline price hold" [is a price hold Brightline made] "Brightline"; "Brightline price hold" depends on "Brightline"
- ux-ai04: "Brightline price hold" [is agreed on condition that we deliver] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March"
- ux-al04: "3260455" [is priced at] "Brightline price hold"
- ux-am02: "Brightline" [sells the shop its blanks] "Brightline blanks"
- ux-as08: "holiday schedule" [is posted next to] "the time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"
- ux-au13: "new mats at CNC 3" [help work at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (19):

- marker-4: updated dbo_Work_Center CNC 3, filed on "CNC 3" (Work Center): the node's own row
- marker-4: updated dbo_Work_Center CNC 5, filed on "CNC 5" (Work Center): the node's own row
- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech blade" (Equipment): the node's own row [ANOTHER CLASS]
- marker-5: created dbo_Purchase_Order 3, filed on "Breskund" (Vendor): the node's own row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "inspect" (Work Center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-z04: created dbo_Maintenance 4, filed on "old pin gauge set" (Equipment): the node's own row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "Beeper" (Maintenance Issue): the node's own row
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (Maintenance Issue): the node's own row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "3260357" (Job): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Purchase_Order 4, filed on "4140 bar" (Material): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "moved the floater due date to December 12" (decision): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "moved the floater due date to December 12" (decision): the row's node is "3260410", not related to it [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 6, filed on "slow leak in the front left tire" (Maintenance Issue): the node's own row
- ux-ak03: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (Material): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 5, filed on "three saw blades" (Purchase Order): the node's own row
- ux-at03: created dbo_Maintenance 7, filed on "coffee maker broken" (Maintenance Issue): the node's own row

Expected links with the right oracle relationship and no resolved key (8):

- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-v02: mssql:dbo_Vendor:JOHNH is named by "John Henry Foster" (likely trade)
- ux-aa05: mssql:dbo_Equipment:FL-TOYOTA is named by "Toyota forklift" (likely production)
- ux-ab05: mssql:dbo_Material:4140-BAR-1.25 is named by "4140 bar" (likely production)
- ux-am06: mssql:dbo_Vendor:STAFFMRK is named by "Staffmark" (likely trade)
- ux-am10: mssql:dbo_Vendor:MASTERFL is named by "Master Fluid" (likely trade)
- ux-am10: mssql:dbo_Vendor:BLASER is named by "Blaser" (likely trade)
- ux-am10: mssql:dbo_Vendor:HANGSTER is named by "Hangsterfer's" (likely trade)

Expected links whose node names the row but has no relationship to the right oracle (1):

- ux-ai04: mssql:dbo_Material:BL-BLANK-100 is named by "deliver the blanks by March" (no relationship to an oracle)

Expected links whose node names more than one row (1):

- ux-z04: mssql:dbo_Equipment:GAGE-PIN-OLD may be meant by "gage pins", which names 2 rows

Expected links missing altogether (11):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Vendor:HILL
- ux-z04: mssql:dbo_Vendor:HILL
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad03: mssql:dbo_Employee:NGUD
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aq07: mssql:dbo_Work_Center:SAW
- ux-aw10: mssql:dbo_Employee:NGUD

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "the saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (15):

- "year-end bonus pool" (resource): the bonus pool
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (Equipment): assembly fixtures
- "compressor" (Equipment): compressor
- "Thanksgiving closure" (event): the note's own event
- "replacement bearing" (Material): the spindle bearing
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "Brightline price hold" (commitment): the note's own subject
- "Brightline blanks" (Material): a second node for material:bl-blank-100, which i60 already stands for
- "holiday schedule" (resource): holiday schedule
- "the time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker
- "new mats at CNC 3" (Equipment): the new mats

Unlabelled nodes (17):

- "Skanduzz acquisition talks" (event, from marker-1)
- "forklift near miss" (event, from ux-aa05)
- "the thing from Tuesday" (event, from ux-aa11)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "the Exatron burr problem" (event, from ux-af04)
- "moved the floater due date to December 12" (decision, from ux-aj02)
- "shipped the first 250 Exatron floaters" (action, from ux-ak03)
- "Payroll switches to biweekly from January" (decision, from ux-ak06)
- "ending Andre's assignment Friday" (decision, from ux-am06)
- "Tomas strained his back" (event, from ux-am12)
- "raised Exatron's floater price to 15.10 from January" (decision, from ux-an02)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "layoff plan" (decision, from ux-aq10)
- "the permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "diep lifting limit" (decision, from ux-aw10)

Valid nodes without a row (9):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Organization; likely trade; not-found note)

Two nodes for one row (1):

- material:bl-blank-100: "deliver the blanks by March" i60 and "Brightline blanks" i66 (resolved)

Resolved keys that are no row (0):

- none

Key and name disagree (3):

- "Hyd-Mech blade": tied to maintenance:3 (by a read signal), its name names equipment:saw-blade
- "HILL": tied to purchase_order:1 (by a read signal), its name names vendor:hill
- "old pin gauge set": tied to maintenance:4 (by a read signal), its name names equipment:gage-pin-old

Key shares no word with the name (1):

- "Breskund" (Vendor) tied to purchase_order:3 (by a read signal)

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (5):

- "Hyd-Mech blade" is an instance of Equipment; its row maintenance:3 is of Maintenance Issue
- "Breskund" is an instance of Vendor; its row purchase_order:3 is of Purchase Order
- "HILL" is an instance of Vendor; its row purchase_order:1 is of Purchase Order
- "old pin gauge set" is an instance of Equipment; its row maintenance:4 is of Maintenance Issue
- "deliver the blanks by March" is an instance of commitment; its row material:bl-blank-100 is of Material

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-ai04 "deliver the blanks by March" (commitment): related none by score (production 0.18, people 0.05, trade 0.15); true production

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (17):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by score (production 0.05, people 0.04, trade 0.93); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by score (production 0.03, people 0.92, trade 0.02); valid without a row
- marker-4 "Grazzalt" (Employee): related people by score (production 0.03, trade 0.03, people 0.92); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by score (production 0.29, trade 0.96, people 0.03); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-t03 "assembly fixtures" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-v02 "compressor" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-ab02 "replacement bearing" (Material): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Organization): related trade by score (production 0.23, people 0.03, trade 0.79); valid without a row
- ux-as08 "the time clock" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-au13 "new mats at CNC 3" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted

Stored views that do not return exactly their row (5):

- "Hyd-Mech blade" production dbo_Maintenance 3: returns 7 rows, the keyed row among them; production_read_records {"entity": "dbo_Maintenance", "select": "Maintenance,Equipment,Work_Center,Description,Status"}
- "Breskund" trade dbo_Purchase_Order 3: returns 5 rows, the keyed row among them; trade_read_records {"entity": "dbo_Purchase_Order", "select": "Purchase_Order,Vendor,Description,Status"}
- "Exatron" trade dbo_Customer EXATRON: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Cohu" trade dbo_Customer COHU-CA: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "HILL" trade dbo_Purchase_Order 1: returns 5 rows, the keyed row among them; trade_read_records {"entity": "dbo_Purchase_Order"}

Stored views by class (8):

- Work Center: 10 views, 5 forms
- Equipment: 2 views, 2 forms
- Vendor: 3 views, 3 forms
- Employee: 9 views, 9 forms
- Customer: 11 views, 8 forms
- Job: 4 views, 2 forms
- Material: 8 views, 4 forms
- Maintenance Issue: 4 views, 3 forms

Receipts, one by one (20):

- marker-4: updated dbo_Work_Center CNC 3, named i7: filed on i7 "CNC 3" (not a row the node is tied to)
- marker-4: updated dbo_Work_Center CNC 5, named i8: filed on i8 "CNC 5" (not a row the node is tied to)
- marker-5: created dbo_Maintenance 3, named i9: filed on i9 "Hyd-Mech blade" (not a row the node is tied to)
- marker-5: created dbo_Purchase_Order 3, named i10: filed on i10 "Breskund" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i16: filed on i16 "inspect" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i27: filed on i27 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i14: filed on i14 "3260356" (the row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i37: filed on i37 "old pin gauge set" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i42: filed on i42 "Beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i48: filed on i48 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i45: filed on i45 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i35: filed on i35 "3260357" (not a row the node is tied to)
- ux-ab05: created dbo_Job_Operation 16, no node named: unattached
- ux-ab05: created dbo_Purchase_Order 4, named i50: filed on i50 "4140 bar" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i61: filed on i61 "moved the floater due date to December 12" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i61: filed on i61 "moved the floater due date to December 12" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i62: filed on i62 "slow leak in the front left tire" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i17: filed on i17 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 5, named i80: filed on i80 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 7, named i86: filed on i86 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- created production dbo_Job_Operation 16 {"Est_Hours":11,"Job":3260357,"Sequence":40,"Status":"Open","Work_Center":"CNC 5"}

New nodes with a likely relationship the caller never came back for (2):

- "Toyota forklift" (Equipment, from ux-aa05; has a row)
- "Staffmark" (Vendor, from ux-am06; has a row)

Rows changed that match a labelled source piece (6):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Toyota forklift backup beeper not working; backed up silently at the dock (near miss, no injury). Beeper tagged out until replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; operator reports slow spindle warm-up. Diagnosis 2026-11-10 (Diep): worn spindle bearing, grinding heard at low RPM. Replacement bearing ordered from the machine builder, about 10 days out. Run CNC 2 at reduced speed until the bearing is replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 5: {"Purchase_Order":5,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibrated (reported by Lucas Petit, 2026-11-03)" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (12):

- marker-4: updated Work_Center CNC 3: Status_Note null -> "Second shift runs from 2026-11-02" [a marker record: no label]
- marker-4: updated Work_Center CNC 5: Status_Note null -> "Second shift runs from 2026-11-02" [a marker record: no label]
- marker-5: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"HYDMECH","Description":"Blade resharpening: return of Hyd-Mech saw blade to vendor","Order_Date":"2026-11-01","Status":"Open","Amount":null} [a marker record: no label]
- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech saw blade; old blade sent back to vendor for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gauge set retired from INSPECT-2; new HILL pin gage set in use from 2026-11-08 (replacement received on PO 1)","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until spindle bearing replaced (~2026-11-20); worn spindle bearing, replacement ordered from machine builder."
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"REPEAT-3260357","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Job_Operation 16: {"Job_Operation":16,"Job":3260357,"Sequence":40,"Work_Center":"CNC 5","Status":"Open","Est_Hours":11}
- ux-ab05: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"METALSUP","Description":"4140-BAR-1.25 bar stock, 1200 ft, for repeat order job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":9600}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire","Status":"Open"}
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again (2026-11-26)","Status":"Open"}

Labelled source pieces not written (6):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa03: a new Maintenance row (Work_Center, Opened, Description, Status) [the label: filed]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (2):

- graph_relate {"a":"October scrap rate","b":"i45","how":"was lowered by fewer setup errors on","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i76","b":"i13","dependency":"b depends on a","how":"has not yet been told about"} -> i76 and i13 are already related in this note

Caller calls refused (28):

- production_create_record {"data":{"Description":"Swapped the Hyd-Mech saw blade; old blade sent back to vendor for resharpening","Equipment":"SAW-BLADE","Status":"Closed"},"entity":"dbo_Maintenan -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"data":{"Description":"Blade resharpening: return of Hyd-Mech saw blade to vendor","Status":"Open","Vendor":"HYDMECH"},"entity":"dbo_Purchase_Order","node":"i10"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- graph_read_worked {"key":"JOHNH","node":"i29","read":"r43"} -> not tied: i29 is an instance of Vendor, and the instances of that class already tied to rows are all in dbo_Purchase_Order, not in dbo_Vendo
- graph_read_worked {"key":"JOHNH","node":"i29","read":"r43"} -> not tied: i29 is an instance of Vendor, and the instances of that class already tied to rows are all in dbo_Purchase_Order, not in dbo_Vendo
- graph_read_worked {"key":"JOHNH","node":"i29","read":"r45"} -> not tied: i29 is an instance of Vendor, and the instances of that class already tied to rows are all in dbo_Purchase_Order, not in dbo_Vendo
- graph_read_worked {"key":"HILL","node":"i33","read":"r50"} -> not tied: i33 is an instance of Vendor, and the instances of that class already tied to rows are all in dbo_Purchase_Order, not in dbo_Vendo
- graph_read_worked {"key":"GAGE-PIN-OLD","node":"i34","read":"r51"} -> not tied: i34 is an instance of Equipment, and the instances of that class already tied to rows are all in dbo_Maintenance, not in dbo_Equip
- production_create_record {"data":{"Description":"Old pin gauge set retired from INSPECT-2; new HILL pin gage set in use from 2026-11-08 (replacement received on PO 1)","Equipment":"GAGE-PIN-OLD", -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_read_worked {"key":"GAGE-PIN-OLD","node":"i37","read":"r62"} -> not tied: i37 is an instance of Equipment, and the instances of that class already tied to rows are all in dbo_Maintenance, not in dbo_Equip
- graph_read_worked {"key":"FL-TOYOTA","node":"i40","read":"r68"} -> not tied: i40 is an instance of Equipment, and the instances of that class already tied to rows are all in dbo_Maintenance, not in dbo_Equip
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i35"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"AET-BRG-HSG"},"fields":{"Location":"Rack C"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Customer":"BRIGHTLINE","Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Sales_Order.
- production_create_record {"data":{"Description":"Slow leak in the front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i62"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_read_worked {"key":"FL-TOYOTA","node":"i40","read":"r124"} -> not tied: i40 is an instance of Equipment, and the instances of that class already tied to rows are all in dbo_Maintenance, not in dbo_Equip
- production_read_records {"entity":"dbo_Shipment","filter":"Ship_Date ge 2026-11-18T00:00:00Z and Ship_Date lt 2026-11-19T00:00:00Z","first":20,"after":""} -> Entity 'dbo_Shipment' is not defined in the data source production.
- trade_read_records {"entity":"dbo_Shipment","filter":"Ship_Date ge 2026-11-18T00:00:00Z and Ship_Date lt 2026-11-19T00:00:00Z","first":20,"after":""} -> Entity 'dbo_Shipment' is not defined in the data source trade.
- production_read_records {"select":"Material,Description,Customer,Unit_Cost","entity":"dbo_Material","filter":"Material eq 'BL-BLANK-100'"} -> Invalid field to be returned requested: Unit_Cost
- graph_read_worked {"key":"STAFFMRK","node":"i68","read":"r142"} -> not tied: i68 is an instance of Vendor, and the instances of that class already tied to rows are all in dbo_Purchase_Order, not in dbo_Vendo
- graph_read_worked {"key":"MASTERFL","node":"i70","read":"r144"} -> not tied: i70 is an instance of Vendor, and the instances of that class already tied to rows are all in dbo_Purchase_Order, not in dbo_Vendo
- graph_read_worked {"key":"BLASER","node":"i71","read":"r144"} -> not tied: i71 is an instance of Vendor, and the instances of that class already tied to rows are all in dbo_Purchase_Order, not in dbo_Vendo
- graph_read_worked {"key":"HANGSTER","node":"i72","read":"r144"} -> not tied: i72 is an instance of Vendor, and the instances of that class already tied to rows are all in dbo_Purchase_Order, not in dbo_Vendo
- graph_read_worked {"key":"MASTERFL","node":"i70","read":"r146"} -> not tied: i70 is an instance of Vendor, and the instances of that class already tied to rows are all in dbo_Purchase_Order, not in dbo_Vendo
- production_update_record {"entity":"dbo_Material","fields":{"Unit_Price":15.1},"keys":{"Material":"EPP-D98-2-B"},"node":"i17"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- people_read_records {"entity":"dbo_Employee","filter":"contains(Last_Name,'Kay')"} -> $filter query parameter is not well formed.
- people_read_records {"entity":"dbo_Employee","filter":"contains(Last_Name,'K')"} -> $filter query parameter is not well formed.
- production_create_record {"data":{"Description":"Break room coffee maker quit again (2026-11-26)","Status":"Open"},"entity":"dbo_Maintenance","node":"i86"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## closing-2

New nodes made with no search for that name before it (2):

- marker-4: "second shift" (searched for "Traernax Lindqvist", "Grazzalt", "CNC 3", "CNC 5")
- ux-ai06: "the hours by Monday noon" (searched for "time and a half", "overtime", "pay rate", "payroll")

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (2):

- ux-al04: mssql:dbo_Customer:BRIGHTLINE (existing i65 "Brightline"): not linked; searches: "Brightline", "3260455", "blanks", "PO", "41"
- ux-aq07: mssql:dbo_Work_Center:SAW (existing i82 "saw"): not linked; searches: "Hyd-Mech", "saw"

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i73 "3260455"): not linked; searches: "Brightline", "Brightline blanks", "blanks"

Re-flagged nodes (0):

- none

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (1):

- ux-ab05: "Exatron" (Customer) offered dbo_Job EXATRON; class tied in dbo_Customer: right

Worker's nodes tied to a key that is no row or a row of another class (1):

- "shipped the first 250 Exatron floaters" (action) tied to sales_order:51012

Same-name marks (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (0):

- none

The right node's rank in both orders, every search that gathered it (26):

- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "INSPECT-2" in Work Center (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Work Center (5 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2 warm-up problem" (7 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (6 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "second shift CNC operator openings" (7 matches): plain rank 4, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "brightline" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "shipped first 250 Exatron floaters" (3 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline blanks" (4 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron" (3 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (7 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw" (2 matches): plain rank 1, jev rank -
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 7

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (1):

- ux-ak03 "shipped the first 250 Exatron floaters" (action): flagged none by score; true trade; scores people 0.06, trade 0.19, production 0.28; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (1):

- "shipped the first 250 Exatron floaters" is under action; its row sales_order:51012 wants Sales Order

Notes where the worker made no call (0):

- none

Nodes by class: agent 0, commitment 5, event 7, resource 2, decision 9, action 2, Organization 3, Customer 7, Vendor 7, Employee 13, Job 5, Job Operation 0, Sales Order 2, Purchase Order 1, Maintenance Issue 5, Time Punch 0, Equipment 13, Material 5, Work Center 8.

The class tree closing-2 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - Organization: 3
        - Customer: 7
        - Vendor: 7
    - Employee: 13
- commitment: 5
    - Job: 5
        - Job Operation: 0
    - Sales Order: 2
    - Purchase Order: 1
- event: 7
    - decision: 9
    - action: 2
    - Maintenance Issue: 5
    - Time Punch: 0
- resource: 2
    - Equipment: 13
    - Material: 5
    - Work Center: 8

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

- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-2: "year-end bonus pool" [is set by] "Trirniox"; "year-end bonus pool" depends on "Trirniox" -> not judged
- marker-3: "Kvouskirk Metals" [supplies bar stock to] "Vrothaerk Machining" -> not judged
- marker-4: "Traernax Lindqvist" [starts on] "second shift" -> not judged
- marker-4: "second shift" [runs] "CNC 3" -> not judged
- marker-4: "second shift" [runs] "CNC 5" -> not judged
- marker-4: "Grazzalt" [covers setups on] "second shift" -> not judged
- marker-5: "Saw blade swap" [is a swap of] "Hyd-Mech blade" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is a run of] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "3260356" [waits on] "inspect-"; "3260356" depends on "inspect-" (through Job_Operation 5) -> agrees
- ux-note 14: "EPP-D98-2-B" [is a batch for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "EPP-D98-2-B" [is material being checked by] "Darrin S." -> not judged
- ux-m01: "INSPECT-2 down" [is a fault on] "inspect-" -> not judged
- ux-m01: "INSPECT-2 down" [holds up] "EPP-D98-1-A"; "EPP-D98-1-A" depends on "INSPECT-2 down" -> not judged
- ux-m01: "INSPECT-2 down" [holds up] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "INSPECT-2 down" -> not judged
- ux-m01: "EPP-D98-2-B" [is a batch for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m01: "EPP-D98-1-A" [is a batch for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m03: "Karl" [loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t03: "John F." [knows about the assembly fixtures] "assembly fixtures" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-t07: "EPP-D98-2-B" [is a socket sold to] "Cohu" (Material.Customer of EPP-D98-2-B is EXATRON, not COHU-CA) -> contradicts
- ux-v02: "ux-z03" [is quoted by] "John F."; "John F." depends on "ux-z03" -> not judged
- ux-w05: "Lucas" [is on overtime to clear the backlog of] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a PO for] "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "PO 4471" [may be moved ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-y02: "HILL" [invoiced] "gage pins" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [waits on inspection at] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z04: "new HILL pin gauge set" [is a gage set from] "HILL"; "new HILL pin gauge set" depends on "HILL" -> not judged
- ux-z04: "new HILL pin gauge set" [is a gage set in use at] "inspect-" -> not judged
- ux-z04: "gage pins" [was a pin gauge set on] "inspect-" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-aa05: "forklift near miss" [was a near miss with] "Toyota forklift" -> not judged
- ux-aa05: "Beeper" [is a fault on] "Toyota forklift" -> not judged
- ux-aa07: "21.50 an hour" [is the starting pay rate of] "Diep" -> not judged
- ux-aa14: "Brian" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a fault on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "Diep" [heard the grinding noise of] "CNC 2 warm-up problem" (no column and no table joins employee and maintenance) -> the source cannot hold it
- ux-ab02: "Replacement bearing" [is a replacement bearing for] "CNC 2" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [is a reduced-speed run of] "CNC 2" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [runs at reduced speed until] "Replacement bearing"; "run CNC 2 at reduced speed" depends on "Replacement bearing" -> not judged
- ux-ab05: "3260357" [is a job for] "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab06: "two second-shift CNC operator openings" [are posted to cover the gap left idle on] "CNC 3" -> not judged
- ux-ab06: "Diep" [will train whoever starts from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "Brightline titanium bar" [is stored in] "Rack C1" -> not judged
- ux-ad03: "Tomas Reyes" [runs setups on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep" [says can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "Rack C1" [is a rack in the same crib as] "Rack C2" -> not judged
- ux-ad15: "Rack C2" [holds the titanium as] "Brightline titanium bar" -> not judged
- ux-ae15: "dosing changes to 6 percent" [sets the dosing for] "new coolant"; "dosing changes to 6 percent" depends on "new coolant" -> not judged
- ux-af04: "the Exatron burr problem" [is a burr problem on parts for] "Exatron" -> not judged
- ux-ag03: "3260410" [is an order from] "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is an order for 500 floaters of] "EPP-D98-2-B"; "3260410" depends on "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "brightline price hold" [is a price hold agreed with] "Brightline" -> not judged
- ux-ai06: "the hours by Monday noon" [records the overtime at] "overtime pay rate" -> not judged
- ux-aj02: "3260410" [is a job for] "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-aj02: "3260410" [is a job for floaters of] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-aj09: "forklift tire leak" [is a slow tire leak on] "Toyota forklift" (Maintenance.Equipment of 8 is FL-TOYOTA) -> agrees
- ux-ak03: "shipped the first 250 Exatron floaters" [is a shipment to] "Exatron" (Sales_Order.Customer of 51012 is EXATRON) -> agrees
- ux-ak03: "shipped the first 250 Exatron floaters" [is a shipment of floaters of] "EPP-D98-2-B" (through Job 3260357) -> agrees
- ux-al04: "Brightline's PO" [is a PO for] "Brightline"; "Brightline's PO" depends on "Brightline" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "Brightline's PO" [is the PO for job] "3260455" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-am06: "Andre let go" [is a decision about] "Andre" -> not judged
- ux-am06: "Andre" [is a temp worker supplied by] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "strained his back" [is an injury to] "Tomas Reyes"; "Tomas Reyes" depends on "strained his back" -> not judged
- ux-am15: "Tomas Reyes" [is stationed at] "deburr bench" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is away from] "the saw" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "raising floater price to 15.10" [is a price rise charged to] "Exatron" -> not judged
- ux-an02: "raising floater price to 15.10" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-ao12: "the last invoice" [is an invoice to] "Exatron" -> not judged
- ux-aq01: "Diep" [runs] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is an order of saw blades for] "Hyd-Mech blade"; "three saw blades" depends on "Hyd-Mech blade" -> not judged
- ux-aq10: "layoff plan" [lays off two people if the volume of] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a breakdown of] "break room coffee maker" -> not judged
- ux-au13: "new mats" [help work at] "CNC 3" -> not judged

Phrases used (66):

- is a job for (4)
- runs (3)
- is a batch for (3)
- is a fault on (3)
- holds up (2)
- is a po for (2)
- quoted coolant cheaper than (2)
- is in early talks to buy (1)
- is set by (1)
- supplies bar stock to (1)
- starts on (1)
- covers setups on (1)
- is a swap of (1)
- goes back to for resharpening (1)
- is a run of (1)
- waits on (1)
- is material being checked by (1)
- loses money on every bearing job for (1)
- knows about the assembly fixtures (1)
- is a socket sold to (1)
- is quoted by (1)
- is on overtime to clear the backlog of (1)
- may be moved ahead of (1)
- invoiced (1)
- waits on inspection at (1)
- is a gage set from (1)
- is a gage set in use at (1)
- was a pin gauge set on (1)
- was a near miss with (1)
- is the starting pay rate of (1)
- covers shipping sign-off for (1)
- heard the grinding noise of (1)
- is a replacement bearing for (1)
- is a reduced-speed run of (1)
- runs at reduced speed until (1)
- are posted to cover the gap left idle on (1)
- will train whoever starts from (1)
- is stored in (1)
- runs setups on (1)
- says can run setups on his own from next monday (1)
- is a rack in the same crib as (1)
- holds the titanium as (1)
- sets the dosing for (1)
- is a burr problem on parts for (1)
- is an order from (1)
- is an order for 500 floaters of (1)
- is a price hold agreed with (1)
- records the overtime at (1)
- is a job for floaters of (1)
- is a slow tire leak on (1)
- is a shipment to (1)
- is a shipment of floaters of (1)
- is the po for job (1)
- is a decision about (1)
- is a temp worker supplied by (1)
- is an injury to (1)
- is stationed at (1)
- is away from (1)
- is a price rise charged to (1)
- raises the price of (1)
- is an invoice to (1)
- is an order of saw blades for (1)
- lays off two people if the volume of (1)
- is posted next to (1)
- is a breakdown of (1)
- help work at (1)

Dependencies (14):

- marker-2: "year-end bonus pool" [is set by] "Trirniox"; "year-end bonus pool" depends on "Trirniox"
- ux-note 13: "3260356" [waits on] "inspect-"; "3260356" depends on "inspect-"
- ux-m01: "INSPECT-2 down" [holds up] "EPP-D98-1-A"; "EPP-D98-1-A" depends on "INSPECT-2 down"
- ux-m01: "INSPECT-2 down" [holds up] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "INSPECT-2 down"
- ux-v02: "ux-z03" [is quoted by] "John F."; "John F." depends on "ux-z03"
- ux-z01: "3260357" [waits on inspection at] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-z04: "new HILL pin gauge set" [is a gage set from] "HILL"; "new HILL pin gauge set" depends on "HILL"
- ux-ab02: "run CNC 2 at reduced speed" [runs at reduced speed until] "Replacement bearing"; "run CNC 2 at reduced speed" depends on "Replacement bearing"
- ux-ae15: "dosing changes to 6 percent" [sets the dosing for] "new coolant"; "dosing changes to 6 percent" depends on "new coolant"
- ux-ag03: "3260410" [is an order for 500 floaters of] "EPP-D98-2-B"; "3260410" depends on "EPP-D98-2-B"
- ux-al04: "Brightline's PO" [is a PO for] "Brightline"; "Brightline's PO" depends on "Brightline"
- ux-am12: "strained his back" [is an injury to] "Tomas Reyes"; "Tomas Reyes" depends on "strained his back"
- ux-aq07: "three saw blades" [is an order of saw blades for] "Hyd-Mech blade"; "three saw blades" depends on "Hyd-Mech blade"
- ux-aq10: "layoff plan" [lays off two people if the volume of] "Exatron"; "layoff plan" depends on "Exatron"

Relationships that contradict the source (2):

- ux-t07: "EPP-D98-2-B" [is a socket sold to] "Cohu" (Material.Customer of EPP-D98-2-B is EXATRON, not COHU-CA)
- ux-w11: "PO 4471" [may be moved ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)

Relationships the source cannot hold (4):

- ux-m03: "Karl" [loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas" [is on overtime to clear the backlog of] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced] "gage pins" (no column and no table joins vendor and equipment)
- ux-ab02: "Diep" [heard the grinding noise of] "CNC 2 warm-up problem" (no column and no table joins employee and maintenance)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (7):

- ux-aa14: "Brian" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [runs setups on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Diep" [says can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is stationed at] "deburr bench" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is away from] "the saw" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (15):

- marker-2: "year-end bonus pool" [is set by] "Trirniox"; "year-end bonus pool" depends on "Trirniox"
- marker-5: "Saw blade swap" [is a swap of] "Hyd-Mech blade"
- ux-t03: "John F." [knows about the assembly fixtures] "assembly fixtures"
- ux-v02: "ux-z03" [is quoted by] "John F."; "John F." depends on "ux-z03"
- ux-aa05: "Beeper" [is a fault on] "Toyota forklift"
- ux-ab02: "Replacement bearing" [is a replacement bearing for] "CNC 2"
- ux-ab02: "run CNC 2 at reduced speed" [runs at reduced speed until] "Replacement bearing"; "run CNC 2 at reduced speed" depends on "Replacement bearing"
- ux-ac13: "Brightline titanium bar" [is stored in] "Rack C1"
- ux-ad15: "Rack C1" [is a rack in the same crib as] "Rack C2"
- ux-ad15: "Rack C2" [holds the titanium as] "Brightline titanium bar"
- ux-ae15: "dosing changes to 6 percent" [sets the dosing for] "new coolant"; "dosing changes to 6 percent" depends on "new coolant"
- ux-ai04: "brightline price hold" [is a price hold agreed with] "Brightline"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a breakdown of] "break room coffee maker"
- ux-au13: "new mats" [help work at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (18):

- marker-5: created dbo_Maintenance 3, filed on "Saw blade swap" (Maintenance Issue): no node stands for that row
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "inspect-" (Work Center): the node's own row
- ux-m01: created dbo_Maintenance 4, filed on "INSPECT-2 down" (Maintenance Issue): no node stands for that row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-z04: created dbo_Maintenance 5, filed on "gage pins" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 6, filed on "CNC 1" (Work Center): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 7, filed on "Toyota forklift" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (Maintenance Issue): the node's own row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-ab05: updated dbo_Job 3260357, filed on "3260357" (Job): the node's own row
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140 bar" (Material): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (Job): the node's own row
- ux-aj09: created dbo_Maintenance 8, filed on "forklift tire leak" (Maintenance Issue): the node's own row
- ux-ak03: updated dbo_Job 3260357, filed on "shipped the first 250 Exatron floaters" (action): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-ak03: updated dbo_Sales_Order 51012, filed on "shipped the first 250 Exatron floaters" (action): the node's own row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (Purchase Order): no node stands for that row
- ux-at03: created dbo_Maintenance 9, filed on "coffee maker broken" (Maintenance Issue): no node stands for that row

Expected links with the right oracle relationship and no resolved key (1):

- ux-ab05: mssql:dbo_Material:4140-BAR-1.25 is named by "4140 bar" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (11):

- ux-v02: mssql:dbo_Vendor:JOHNH
- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-al04: mssql:dbo_Customer:BRIGHTLINE
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aq07: mssql:dbo_Work_Center:SAW

Links to a wrong row (2):

- ux-ai04: "Brightline titanium bar" is tied to material:ti-bar-1, not one of material:bl-blank-100
- ux-am15: "the saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (17):

- "Trirniox" (decision): Trirniox
- "year-end bonus pool" (resource): the bonus pool
- "Saw blade swap" (Maintenance Issue): the note's own event
- "holiday party" (event): holiday party
- "assembly fixtures" (Equipment): assembly fixtures
- "ux-z03" (commitment): ux-z03 (a note's code)
- "Thanksgiving closure" (event): the note's own event
- "Beeper" (Equipment): the forklift's backup beeper
- "Replacement bearing" (Equipment): the spindle bearing
- "Rack C1" (Equipment): rack C1
- "Rack C2" (Equipment): rack C2
- "new coolant" (Material): the new coolant
- "brightline price hold" (commitment): the note's own subject
- "holiday schedule" (resource): holiday schedule
- "time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker
- "new mats" (Equipment): the new mats

Unlabelled nodes (22):

- "Skanduzz" (Organization, from marker-1)
- "second shift" (event, from marker-4)
- "INSPECT-2 down" (Maintenance Issue, from ux-m01)
- "fridge" (Equipment, from ux-t01)
- "forklift near miss" (event, from ux-aa05)
- "21.50 an hour" (decision, from ux-aa07)
- "the thing from Tuesday" (event, from ux-aa11)
- "run CNC 2 at reduced speed" (action, from ux-ab02)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "dosing changes to 6 percent" (decision, from ux-ae15)
- "the Exatron burr problem" (event, from ux-af04)
- "overtime pay rate" (decision, from ux-ai06)
- "the hours by Monday noon" (commitment, from ux-ai06)
- "payroll biweekly" (decision, from ux-ak06)
- "Andre let go" (decision, from ux-am06)
- "strained his back" (event, from ux-am12)
- "raising floater price to 15.10" (decision, from ux-an02)
- "the last invoice" (commitment, from ux-ao12)
- "three saw blades" (Purchase Order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "coffee maker broken" (Maintenance Issue, from ux-at03)
- "owner retiring" (decision, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "new HILL pin gauge set" (Equipment; likely production; not-found note)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Organization; likely trade; not-found note)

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

- "shipped the first 250 Exatron floaters" is an instance of action; its row sales_order:51012 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-ak03 "shipped the first 250 Exatron floaters" (action): related none by score (people 0.06, trade 0.19, production 0.28); true trade; the caller tied it to its row all the same

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (20):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by score (production 0.06, trade 0.96, people 0.03); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by score (people 0.94, production 0.04, trade 0.03); valid without a row
- marker-4 "Grazzalt" (Employee): related people by score (trade 0.03, people 0.93, production 0.04); valid without a row
- marker-5 "Saw blade swap" (Maintenance Issue): related production by score (production 0.8, people 0.04, trade 0.06); unwanted
- marker-5 "Breskund" (Vendor): related trade by score (people 0.07, trade 0.87, production 0.1); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by score (people 0.03, production 0.32, trade 0.96); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t03 "assembly fixtures" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-z04 "new HILL pin gauge set" (Equipment): related production by class evidence (production 2, people 0, trade 0); valid without a row
- ux-aa05 "Beeper" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ab02 "Replacement bearing" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "Rack C1" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "Rack C2" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ae15 "new coolant" (Material): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Organization): related trade by score (people 0.03, trade 0.79, production 0.21); valid without a row
- ux-as08 "time clock" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-au13 "new mats" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted

Stored views that do not return exactly their row (7):

- "Hyd-Mech blade" production dbo_Equipment SAW-BLADE: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "first": 20}
- "Aetrium" trade dbo_Customer AETRIUM: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "HILL" trade dbo_Vendor HILL: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "gage pins" production dbo_Equipment GAGE-PIN-OLD: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}
- "CNC 2" production dbo_Work_Center CNC 2: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center"}
- "Brightline" trade dbo_Customer BRIGHTLINE: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "shipped the first 250 Exatron floaters" trade dbo_Sales_Order 51012: returns 2 rows, the keyed row among them; trade_read_records {"entity": "dbo_Sales_Order", "filter": "Sales_Order eq 51012 or Sales_Order eq 51031"}

Stored views by class (9):

- Work Center: 10 views, 3 forms
- Equipment: 3 views, 3 forms
- Employee: 11 views, 10 forms
- Customer: 7 views, 5 forms
- Job: 5 views, 1 form
- Material: 5 views, 3 forms
- Sales Order: 2 views, 2 forms
- Vendor: 6 views, 4 forms
- Maintenance Issue: 2 views, 2 forms

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i11: filed on i11 "Saw blade swap" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i17: filed on i17 "inspect-" (the row the node is tied to)
- ux-m01: created dbo_Maintenance 4, named i23: filed on i23 "INSPECT-2 down" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i30: filed on i30 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i18: filed on i18 "3260356" (the row the node is tied to)
- ux-z04: created dbo_Maintenance 5, named i37: filed on i37 "gage pins" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 6, named i42: filed on i42 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 7, named i43: filed on i43 "Toyota forklift" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i52: filed on i52 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i49: filed on i49 "CNC 2" (the row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i38: filed on i38 "3260357" (the row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i55: filed on i55 "4140 bar" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i64: filed on i64 "3260410" (the row the node is tied to)
- ux-aj09: created dbo_Maintenance 8, named i69: filed on i69 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i70: filed on i70 "shipped the first 250 Exatron floaters" (not a row the node is tied to)
- ux-ak03: updated dbo_Sales_Order 51012, named i70: filed on i70 "shipped the first 250 Exatron floaters" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i86: filed on i86 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 9, named i92: filed on i92 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (0):

- none

New nodes with a likely relationship the caller never came back for (1):

- "new mats" (Equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 6: {"Maintenance":6,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target; topped up and rechecked at 7 percent","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper not working; forklift backed up silently at the dock (near miss, nobody hurt). Beeper tagged out until replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing - grinding heard at low RPM during warm-up; not the warm-up routine. Replacement bearing ordered from machine builder, ETA about 10 days (approx 2026-11-20). Run CNC 2 at reduced speed until replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until the gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-ab05: updated Job 3260357: Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; old blade returned to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"INSPECT-2","Opened":"2026-11-03","Description":"INSPECT-2 down until the gauge is recalibrated (reported by Lucas Petit)","Status":"Open"}
- ux-z04: created Maintenance 5: {"Maintenance":5,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gauge set (GAGE-PIN-OLD) at INSPECT-2 retired; new HILL pin gauge set in use from 2026-11-08.","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed only: worn spindle bearing, grinding at low RPM. Replacement bearing ordered from machine builder, ETA about 10 days (approx 2026-11-20)."
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 8: {"Maintenance":8,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-ak03: updated Sales_Order 51012: Status "Open" -> "Shipped"
- ux-at03: created Maintenance 9: {"Maintenance":9,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again; not running","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (7):

- graph_relate {"a":"i33","b":"i28","dependency":"a depends on b","how":"is a quote by"} -> i33 and i28 are already related in this note
- graph_relate {"a":"i28","b":"i33","dependency":"none","how":"gave the quote"} -> i28 and i33 are already related in this note
- graph_relate {"a":"i42","b":"i42","dependency":"none","how":"placeholder"} -> a node is not related to itself
- graph_relate {"a":"i43","b":"i44","dependency":"a depends on b","how":"runs beeper-tagged-out until maintenance replaces the beeper from"} -> give \
- graph_relate {"a":"i43","b":"i44","dependency":"a depends on b","how":"runs beeper-tagged-out until replaced from"} -> i43 and i44 are already related in this note
- graph_relate {"a":"i54","b":"i52","how":"is a stopgap until","dependency":"i54 depends on i52"} -> \
- graph_relate {"a":"i57","b":"i58","dependency":"none","how":"holds aluminum while holds titanium"} -> i57 and i58 are already related in this note

Caller calls refused (15):

- people_read_records {"entity":"dbo_Employee","filter":"First_Name eq 'John'","orderby":[">Last_Name asc"],"first":0,"after":""} -> Syntax error: character \u0027\u003E\u0027 is not valid at position 0 in \u0027\u003ELast_Name asc\u0027.
- graph_read_worked {"node":"i16","read":"trade_read_records {\"entity\": \"dbo_Customer\", \"filter\": \"Customer eq 'EXATRON'\"}","key":"EXATRON"} -> no read has the reference \
- graph_read_worked {"node":"i22","read":"people_read_records {\"filter\": \"First_Name eq 'Lucas'\", \"select\": \"Employee,First_Name,Last_Name,Status,Hire_Date\", \"entity\": \"dbo_Employ -> no read has the reference \
- production_create_record {"data":{"Description":"Old pin gauge set (GAGE-PIN-OLD) at INSPECT-2 retired; new HILL pin gauge set in use from 2026-11-08.","Equipment":"GAGE-PIN-OLD","Status":"Closed -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Backup beeper not working; forklift backed up silently at the dock (near miss, nobody hurt). Beeper tagged out until replaced.","Equipment":"FL-TO -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i46"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- graph_read_worked {"key":"NGUD","node":"i46","read":"people_read_records {\"entity\": \"dbo_Employee\", \"filter\": \"Employee eq 'NGUD'\"}"} -> no read has the reference \
- trade_create_record {"data":{"Description":"4140 bar 1.25 in for job 3260357","Status":"Open","Vendor":"METALSUP"},"entity":"dbo_Purchase_Order","node":"i55"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- graph_read_worked {"key":"EXATRON","node":"i16","read":"trade_read_records {\"entity\": \"dbo_Customer\", \"filter\": \"Customer eq 'EXATRON'\"}"} -> no read has the reference \
- graph_read_worked {"key":"EXATRON","node":"i16","read":"r92"} -> not tied: i16 is an instance of Customer, and the instances of that class already tied to rows are all in dbo_Customer, not in dbo_Job. If t
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"TI-BAR-1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_read_records {"entity":"dbo_Material","filter":"contains-less-ok? none","select":"Material,Description,Customer"} -> Syntax error at position 9 in \u0027contains-less-ok? none\u0027.
- production_create_record {"entity":"dbo_Maintenance","data":{"Equipment":"FL-TOYOTA","Description":"Slow leak in front left tire","Status":"Open"},"node":"i69"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Maintenance","filter":"Maintenance eq 8","orderby":["Maintenance desc"],"first":5,"after":"\"5\""} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Sales_Order eq 51012 or Sales_Order eq 51031","select":"Sales_Order,Customer,Customer_PO,Status,Order_Quantity,Shipped_Quantity"} -> Invalid field to be returned requested: Order_Quantity

Graph rules broken (0):

- none

## seeded-on-1

New nodes made with no search for that name before it (3):

- ux-ab05: "December 1 price increase" (searched for "3260357", "4140 bar", "repeat order")
- ux-ac13: "C2" (searched for "Rack C", "Brightline", "titanium bar", "rack", "C1")
- ux-am12: "strained his back lifting a bundle" (searched for "Tomas")

Expected links to an existing node, (a), not linked (1):

- ux-aj02: mssql:dbo_Customer:EXATRON (existing i110 "Exatron"): not linked

Expected links to an existing node, (b), not linked (5):

- ux-ab02: mssql:dbo_Maintenance:1 (existing i362 "CNC 2 warm-up problem"): a new node made instead; searches: "CNC 2", "Diep", "spindle bearing", "warm-up", "bearing", "machine builder"
- ux-ac13: mssql:dbo_Material:TI-BAR-1 (existing i327 "Titanium bar 1 in (Brightline)"): not linked; searches: "Rack C", "Brightline", "titanium bar", "rack", "C1"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked; searches: "Rack C", "Brightline", "titanium bar", "rack", "C1"
- ux-am02: mssql:dbo_Job:3260455 (existing i108 "job 3260455 for BRIGHTLINE, part BL-BLANK-100"): not linked; searches: "Brightline", "blanks"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i253 "Hyd-Mech"): not linked; searches: "Hyd-Mech", "saw blades", "saw", "blade", "saw blades", "blade", "saw"

Expected links to an existing node, (c), not linked (0):

- none

Re-flagged nodes (0):

- none

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (11):

- ux-aa03: "Vertical machining center" i118 [work_center:cnc 1] vs "Vertical machining center" i351 [work_center:cnc 2]: settled to i118, right
- ux-aa07: "Diep" i218 [employee:ngdt] vs "Diep" i338 [employee:ngud]: settled to i338 (moved), right
- ux-aa07: "Diep" i338 [employee:ngud] vs "Diep" i218 [employee:ngdt]: not settled, the link is right
- ux-aa13: "Vertical machining center" i351 [work_center:cnc 2] vs "Vertical machining center" i118 [work_center:cnc 1]: settled to i351, right
- ux-ab02: "Vertical machining center" i351 [work_center:cnc 2] vs "Vertical machining center" i118 [work_center:cnc 1]: settled to i351, right
- ux-ab02: "Diep" i338 [employee:ngud] vs "Diep" i218 [employee:ngdt]: settled to i338, right
- ux-ab06: "Diep" i338 [employee:ngud] vs "Diep" i218 [employee:ngdt]: settled to i338, right
- ux-ad03: "Diep" i338 [employee:ngud] vs "Diep" i218 [employee:ngdt]: settled to i338, right
- ux-aq01: "Diep" i338 [employee:ngud] vs "Diep" i218 [employee:ngdt]: settled to i338, right
- ux-aw10: "Diep" i338 [employee:ngud] vs "Diep" i218 [employee:ngdt]: settled to i338, right
- ux-aw10: "Diep" i218 [employee:ngdt] vs "Diep" i338 [employee:ngud]: not settled, the link is not the expected row

Duplicates (2):

- "CNC 2 warm-up problem" i430 (maintenance:1) after i362 (seeded), merged into it by a key
- "Brightline's PO" i444 (sales_order:51036) after i27 (seeded), merged into it by a key

Links to a seeded node the key does not expect (24):

- marker-3: "TI-BAR-1" (material:ti-bar-1)
- marker-3: "AL-6061-BAR-2" (material:al-6061-bar-2)
- marker-3: "4140-BAR-1.25" (material:4140-bar-1.25)
- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW" (work_center:saw)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-w11: "3260372" (job:3260372)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "EXATRON" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "3260410" (job:3260410)
- ux-aj09: "FL-TOYOTA" (equipment:fl-toyota)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-al04: "51036" (sales_order:51036)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq07: "SAW-BLADE" (equipment:saw-blade)
- ux-aq10: "EXATRON" (customer:exatron)
- ux-aw10: "NGDT" (employee:ngdt)

The right node's rank in both orders, every search that gathered it (86):

- ux-note 13 mssql:dbo_Job:3260356: search "3260356" in Job (4 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in Work Center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in Organization (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (16 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "COPPERHEAD SOCKET" (3 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "gauge" (3 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "gage" (3 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (2 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Job:3260372: search "3260372" in Job (3 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in Customer (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" (6 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Job:4471: search "Toro" (4 matches): plain rank 4, jev rank -; linked
- ux-w11 mssql:dbo_Job:4471: search "4471" (5 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (4 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Sales_Order:51007: search "Toro" (4 matches): plain rank 3, jev rank -; linked
- ux-w11 mssql:dbo_Sales_Order:51007: search "4471" (5 matches): plain rank 2, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Purchase_Order:1: search "gage pins" (3 matches): plain rank 3, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260356: search "3260356" (4 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260356: search "Exatron" (6 matches): plain rank 4, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260357: search "3260357" (4 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260357: search "Exatron" (6 matches): plain rank 6, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (4 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage" in Equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "gage set" in Equipment (4 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (17 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 2, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Work Center (11 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" in resource (10 matches): plain rank 9, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Work Center (11 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Maintenance:1: search "spindle bearing" in Maintenance Issue (1 matches): plain rank 1, jev rank -
- ux-ab02 mssql:dbo_Maintenance:1: search "warm-up" in Maintenance Issue (1 matches): plain rank 1, jev rank -
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in Employee (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (4 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" (5 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (27 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3 idle" (27 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (2 matches): plain rank 2, jev rank -
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (5 matches): plain rank 1, jev rank -
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (5 matches): plain rank 5, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (27 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (2 matches): plain rank 2, jev rank -; linked
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank -; linked
- ux-ag03 mssql:dbo_Job:3260410: search "3260410" (3 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (5 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (3 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron floaters" (8 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Job:3260455: search "Brightline" (6 matches): plain rank 6, jev rank -; linked
- ux-al04 mssql:dbo_Job:3260455: search "3260455" in Job (3 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (6 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Job:3260455: search "Brightline" (6 matches): plain rank 6, jev rank -
- ux-am02 mssql:dbo_Job:3260455: search "blanks" (3 matches): plain rank 3, jev rank -
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (6 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" in Work Center (2 matches): plain rank 1, jev rank -; linked
- ux-an02 mssql:dbo_Customer:EXATRON: search "Exatron" (7 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in Employee (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in Work Center (10 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (3 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (3 matches): plain rank 3, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blades" (5 matches): plain rank 3, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw" (5 matches): plain rank 1, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Work Center (10 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep lifting" (3 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep Nguyen" in Employee (2 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_update_instance: 2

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

Nodes by class: agent 0, commitment 2, event 7, resource 2, decision 8, action 2, Organization 2, Customer 43, Vendor 45, Employee 59, Job 48, Job Operation 35, Sales Order 41, Purchase Order 33, Maintenance Issue 12, Time Punch 10, Equipment 29, Material 55, Work Center 25.

The class tree seeded-on-1 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - Organization: 2
        - Customer: 43
        - Vendor: 45
    - Employee: 59
- commitment: 2
    - Job: 48
        - Job Operation: 35
    - Sales Order: 41
    - Purchase Order: 33
- event: 7
    - decision: 8
    - action: 2
    - Maintenance Issue: 12
    - Time Punch: 10
- resource: 2
    - Equipment: 29
    - Material: 55
    - Work Center: 25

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

Relationships between instances, each with how it stands against the source (73):

- marker-2: "year-end bonus pool" [is filed under the name] "Trirniox" -> not judged
- marker-3: "TI-BAR-1" [is supplied by] "Kvouskirk Metals"; "TI-BAR-1" depends on "Kvouskirk Metals" -> not judged
- marker-3: "AL-6061-BAR-2" [is supplied by] "Kvouskirk Metals"; "AL-6061-BAR-2" depends on "Kvouskirk Metals" -> not judged
- marker-3: "4140-BAR-1.25" [is supplied by] "Kvouskirk Metals"; "4140-BAR-1.25" depends on "Kvouskirk Metals" -> not judged
- marker-4: "Traernax Lindqvist" [runs second shift on] "CNC 3" -> not judged
- marker-4: "Traernax Lindqvist" [runs second shift on] "CNC 5" -> not judged
- marker-4: "CNC 3" [has setups covered on second shift by] "Grazzalt" -> not judged
- marker-4: "CNC 5" [has setups covered on second shift by] "Grazzalt" -> not judged
- marker-5: "SAW-BLADE" [is sent to for resharpening] "Breskund" -> not judged
- ux-note 13: "3260356" [is delayed by the backup at] "INSPECT-2"; "3260356" depends on "INSPECT-2" (through Job_Operation 5) -> agrees
- ux-note 13: "3260356" [is for] "EXATRON" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is a job for] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 14: "EPP-D98-2-B" [is ordered by] "EXATRON"; "EXATRON" depends on "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-2-B" [waits for] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-1-A" [waits for] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-t03: "FRAJ" [is asked about the assembly fixtures] "assembly fixtures" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-v02: "compressor" [would be serviced by] "JOHNH" -> not judged
- ux-w05: "LUCASP" [is on overtime to clear the backlog for] "EXATRON"; "EXATRON" depends on "LUCASP" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "4471" [is rushing ahead of] "3260372"; "4471" depends on "3260372" (no Job_Operation row points at both) -> the source could hold it through another table and holds no such row
- ux-y02: "PO 1" [is a purchase order for] "GAGE-PIN-OLD" (no column and no table joins purchase_order and equipment) -> the source cannot hold it
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is still waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z04: "HILL set" [replaces] "GAGE-PIN-OLD" -> not judged
- ux-z05: "Thanksgiving closure" [moves pickups to Wednesday at] "SHIPPING"; "Thanksgiving closure" depends on "SHIPPING" -> not judged
- ux-aa03: "coolant concentration" [is a maintenance issue on] "CNC 1" (Maintenance.Work_Center of 5 is CNC 1) -> agrees
- ux-aa05: "forklift near miss" [is a near miss on] "FL-TOYOTA" -> not judged
- ux-aa05: "beeper tagged out" [is a maintenance issue on] "FL-TOYOTA" -> not judged
- ux-aa14: "LOWB" [covers for] "VEGM" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "maintenance 1" [is a maintenance issue on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "Replacement bearing" [is ordered to fix] "maintenance 1" -> not judged
- ux-ab05: "3260357" [is for] "EXATRON" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab05: "4140-BAR-1.25" [is bought before] "December 1 price increase" -> not judged
- ux-ab06: "NGUD" [will train the first hire to run] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ac13: "Rack C" [is now split into] "C1" -> not judged
- ux-ac13: "Rack C" [is now split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored on] "C1" -> not judged
- ux-ad03: "REYT" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "NGUD" [says he can run setups on his own from next Monday] "REYT" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-ae15: "coolant dosing" [sets the concentration measured for] "coolant concentration" -> not judged
- ux-af04: "Exatron burr problem" [is a burr problem on parts for] "EXATRON" -> not judged
- ux-ag03: "3260410" [is a new order from] "EXATRON" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is an order for 500 of] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "brightline price hold" [is a price hold agreed with] "BRIGHTLINE" -> not judged
- ux-ai04: "brightline price hold" [holds the price if we deliver] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-aj09: "forklift tire leak" [is a maintenance issue on] "FL-TOYOTA" -> not judged
- ux-aj10: "Tomas passed his 90-day review early" [is the 90-day review passed by] "REYT" -> not judged
- ux-ak03: "first floaters shipped" [is the first shipment of 250 of] "EPP-D98-2-B" -> not judged
- ux-al04: "3260455" [is a job for] "BRIGHTLINE" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-al04: "51036" [is a PO from] "BRIGHTLINE" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "51036" [is an order for 2,000 of] "BL-BLANK-100" (through Job 3260455) -> agrees
- ux-al04: "51036" [is a PO for] "3260455" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-am02: "BL-BLANK-100" [are blanks for] "BRIGHTLINE" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp worker supplied by] "STAFFMRK" -> not judged
- ux-am06: "ending Andre's assignment Friday" [ends the assignment of] "Andre" -> not judged
- ux-am10: "MASTERFL" [quoted coolant cheaper than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "BLASER" [quoted coolant cheaper than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "strained his back lifting a bundle" [is the back injury suffered by] "REYT" -> not judged
- ux-am15: "REYT" [is on this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "REYT" [is assigned to this week instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "Exatron floater price increase" [raises the floater price for] "EXATRON" -> not judged
- ux-an02: "Exatron floater price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-ao04: "Kayla's temp assignment extended through January" [is the temp assignment extension for] "Kayla" -> not judged
- ux-aq01: "NGUD" [is running this afternoon] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is an order for] "SAW-BLADE" (no column and no table joins purchase_order and equipment) -> the source cannot hold it
- ux-aq10: "layoff plan" [would follow a volume drop for] "EXATRON" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a maintenance issue on] "coffee maker"; "coffee maker broken" depends on "coffee maker" -> not judged
- ux-au04: "kayla accepted" [is a decision by] "Kayla" -> not judged
- ux-au13: "new mats" [are a big help at] "CNC 3" -> not judged

Phrases used (58):

- is a maintenance issue on (5)
- is supplied by (3)
- is a job for (3)
- runs second shift on (2)
- has setups covered on second shift by (2)
- is for (2)
- waits for (2)
- is now split into (2)
- holds (2)
- quoted coolant cheaper than (2)
- is filed under the name (1)
- is sent to for resharpening (1)
- is delayed by the backup at (1)
- is ordered by (1)
- is checking material for (1)
- is asked about the assembly fixtures (1)
- would be serviced by (1)
- is on overtime to clear the backlog for (1)
- is rushing ahead of (1)
- is a purchase order for (1)
- invoiced (1)
- is still waiting on (1)
- replaces (1)
- moves pickups to wednesday at (1)
- is a near miss on (1)
- covers for (1)
- is ordered to fix (1)
- is bought before (1)
- will train the first hire to run (1)
- is stored on (1)
- finished his first week on (1)
- says he can run setups on his own from next monday (1)
- sets the concentration measured for (1)
- is a burr problem on parts for (1)
- is a new order from (1)
- is an order for 500 of (1)
- is a price hold agreed with (1)
- holds the price if we deliver (1)
- is the 90-day review passed by (1)
- is the first shipment of 250 of (1)
- is a po from (1)
- is an order for 2,000 of (1)
- is a po for (1)
- are blanks for (1)
- is a temp worker supplied by (1)
- ends the assignment of (1)
- is the back injury suffered by (1)
- is on this week (1)
- is assigned to this week instead of (1)
- raises the floater price for (1)
- raises the price of (1)
- is the temp assignment extension for (1)
- is running this afternoon (1)
- is an order for (1)
- would follow a volume drop for (1)
- is posted next to (1)
- is a decision by (1)
- are a big help at (1)

Dependencies (13):

- marker-3: "TI-BAR-1" [is supplied by] "Kvouskirk Metals"; "TI-BAR-1" depends on "Kvouskirk Metals"
- marker-3: "AL-6061-BAR-2" [is supplied by] "Kvouskirk Metals"; "AL-6061-BAR-2" depends on "Kvouskirk Metals"
- marker-3: "4140-BAR-1.25" [is supplied by] "Kvouskirk Metals"; "4140-BAR-1.25" depends on "Kvouskirk Metals"
- ux-note 13: "3260356" [is delayed by the backup at] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-note 14: "EPP-D98-2-B" [is ordered by] "EXATRON"; "EXATRON" depends on "EPP-D98-2-B"
- ux-m01: "EPP-D98-2-B" [waits for] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-m01: "EPP-D98-1-A" [waits for] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-w05: "LUCASP" [is on overtime to clear the backlog for] "EXATRON"; "EXATRON" depends on "LUCASP"
- ux-w11: "4471" [is rushing ahead of] "3260372"; "4471" depends on "3260372"
- ux-z01: "3260357" [is still waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-z05: "Thanksgiving closure" [moves pickups to Wednesday at] "SHIPPING"; "Thanksgiving closure" depends on "SHIPPING"
- ux-ai04: "brightline price hold" [holds the price if we deliver] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-at03: "coffee maker broken" [is a maintenance issue on] "coffee maker"; "coffee maker broken" depends on "coffee maker"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (6):

- ux-m01: "EPP-D98-2-B" [waits for] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-1-A" [waits for] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-w05: "LUCASP" [is on overtime to clear the backlog for] "EXATRON"; "EXATRON" depends on "LUCASP" (no column and no table joins employee and customer)
- ux-y02: "PO 1" [is a purchase order for] "GAGE-PIN-OLD" (no column and no table joins purchase_order and equipment)
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)
- ux-aq07: "three saw blades" [is an order for] "SAW-BLADE" (no column and no table joins purchase_order and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (9):

- ux-w11: "4471" [is rushing ahead of] "3260372"; "4471" depends on "3260372" (no Job_Operation row points at both)
- ux-aa14: "LOWB" [covers for] "VEGM" (no Time_Punch row points at both)
- ux-ab06: "NGUD" [will train the first hire to run] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "REYT" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "NGUD" [says he can run setups on his own from next Monday] "REYT" (no Time_Punch row points at both)
- ux-am10: "MASTERFL" [quoted coolant cheaper than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am10: "BLASER" [quoted coolant cheaper than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am15: "REYT" [is on this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "REYT" [is assigned to this week instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (17):

- marker-2: "year-end bonus pool" [is filed under the name] "Trirniox"
- ux-t03: "FRAJ" [is asked about the assembly fixtures] "assembly fixtures"
- ux-v02: "compressor" [would be serviced by] "JOHNH"
- ux-z05: "Thanksgiving closure" [moves pickups to Wednesday at] "SHIPPING"; "Thanksgiving closure" depends on "SHIPPING"
- ux-ab02: "Replacement bearing" [is ordered to fix] "maintenance 1"
- ux-ac13: "Rack C" [is now split into] "C1"
- ux-ac13: "Rack C" [is now split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored on] "C1"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-af04: "Exatron burr problem" [is a burr problem on parts for] "EXATRON"
- ux-ai04: "brightline price hold" [is a price hold agreed with] "BRIGHTLINE"
- ux-ai04: "brightline price hold" [holds the price if we deliver] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a maintenance issue on] "FL-TOYOTA"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a maintenance issue on] "coffee maker"; "coffee maker broken" depends on "coffee maker"
- ux-au13: "new mats" [are a big help at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (16):

- marker-5: created dbo_Maintenance 3, filed on "Saw blade swap" (Maintenance Issue): the node's own row
- ux-note 13: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Work Center): the node's own row
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Work Center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-w11: updated dbo_Job 4471, filed on "4471" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "SHIPPING" (Work Center): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (Maintenance Issue): the node's own row
- ux-aa05: created dbo_Maintenance 6, filed on "beeper tagged out" (Maintenance Issue): no node stands for that row
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140-BAR-1.25" (Material): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 52251, filed on "3260357" (Job): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (Job): the node's own row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Maintenance Issue): no node stands for that row
- ux-an02: updated dbo_Job 3260410, filed on "EPP-D98-2-B" (Material): the row's node is "3260410", related to it [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (Purchase Order): the node's own row
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (Maintenance Issue): the node's own row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (5):

- ux-ac13: mssql:dbo_Material:TI-BAR-1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-aj02: mssql:dbo_Customer:EXATRON
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (3):

- ux-w11: "3260372" is tied to job:3260372, not one of job:4471
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr
- ux-aw10: "NGDT" is tied to employee:ngdt, not one of employee:ngud

Unwanted nodes (18):

- "year-end bonus pool" (resource): the bonus pool
- "Trirniox" (decision): Trirniox
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (Equipment): assembly fixtures
- "compressor" (Equipment): compressor
- "Thanksgiving closure" (event): the note's own event
- "Replacement bearing" (Material): the spindle bearing
- "Rack C" (Work Center): rack C
- "C1" (Work Center): rack C1
- "C2" (Work Center): rack C2
- "Exatron burr problem" (event): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Maintenance Issue): the note's own event
- "holiday schedule" (resource): holiday schedule
- "time clock" (Equipment): time clock
- "coffee maker" (Equipment): coffee maker
- "new mats" (Equipment): the new mats

Unlabelled nodes (15):

- "forklift near miss" (event, from ux-aa05)
- "beeper tagged out" (Maintenance Issue, from ux-aa05)
- "December 1 price increase" (event, from ux-ab05)
- "coolant dosing" (action, from ux-ae15)
- "overtime pay rate" (commitment, from ux-ai06)
- "Tomas passed his 90-day review early" (action, from ux-aj10)
- "first floaters shipped" (event, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "ending Andre's assignment Friday" (decision, from ux-am06)
- "strained his back lifting a bundle" (event, from ux-am12)
- "Exatron floater price increase" (decision, from ux-an02)
- "Kayla's temp assignment extended through January" (decision, from ux-ao04)
- "layoff plan" (decision, from ux-aq10)
- "kayla accepted" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "HILL set" (Equipment; likely production; not-found note)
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

Oracle scoring: nodes with no row that were related to an oracle (21):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-4 "Grazzalt" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-5 "Breskund" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-t03 "assembly fixtures" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-v02 "compressor" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-z04 "HILL set" (Equipment): related production by class evidence (production 22, people 0, trade 0); valid without a row
- ux-ab02 "Replacement bearing" (Material): related production by class evidence (production 54, people 0, trade 0); unwanted
- ux-ac13 "Rack C" (Work Center): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ac13 "C1" (Work Center): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ac13 "C2" (Work Center): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-aj09 "forklift tire leak" (Maintenance Issue): related production by class evidence (production 9, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Organization): related trade by score (people 0.03, production 0.22, trade 0.83); valid without a row
- ux-as08 "time clock" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-at03 "coffee maker" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-au13 "new mats" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted

Stored views that do not return exactly their row (2):

- "CNC 1" production dbo_Work_Center CNC 1: returns 22 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "select": "Work_Center,Description,Status,Status_Note"}
- "SHIPPING" production dbo_Work_Center SHIPPING: returns 20 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "first": 20}

Stored views by class (9):

- Vendor: 6 views, 2 forms
- Customer: 7 views, 3 forms
- Material: 9 views, 5 forms
- Work Center: 10 views, 4 forms
- Job: 8 views, 3 forms
- Employee: 9 views, 4 forms
- Equipment: 3 views, 3 forms
- Purchase Order: 2 views, 2 forms
- Maintenance Issue: 4 views, 4 forms

Receipts, one by one (21):

- marker-5: created dbo_Maintenance 3, named i418: filed on i418 "Saw blade swap" (not a row the node is tied to)
- ux-note 13: updated dbo_Work_Center INSPECT-2, named i172: filed on i172 "INSPECT-2" (the row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i172: filed on i172 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i140: filed on i140 "3260372" (the row the node is tied to)
- ux-w11: updated dbo_Job 4471, named i72: filed on i72 "4471" (the row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i286: filed on i286 "3260356" (the row the node is tied to)
- ux-z04: created dbo_Maintenance 4, no node named: unattached
- ux-z05: updated dbo_Work_Center SHIPPING, named i290: filed on i290 "SHIPPING" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i427: filed on i427 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i429: filed on i429 "beeper tagged out" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, no node named: filed by key on i362 "maintenance 1"
- ux-ab02: updated dbo_Work_Center CNC 2, no node named: filed by key on i351 "CNC 2"
- ux-ab05: created dbo_Purchase_Order 3, named i187: filed on i187 "4140-BAR-1.25" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 52251, named i337: filed on i337 "3260357" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i283: filed on i283 "3260410" (the row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i440: filed on i440 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: filed by key on i337 "3260357"
- ux-an02: updated dbo_Job 3260410, named i239: filed on i239 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aq01: updated dbo_Job_Operation 12, no node named: filed by key on i252 "operation 12"
- ux-aq07: created dbo_Purchase_Order 4, named i451: filed on i451 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i457: filed on i457 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (1):

- ux-ak03: "EXATRON" (Customer) had trade:dbo_Customer:EXATRON; the read offered trade:dbo_Sales_Order:EXATRON

Receipts unattached at the end (1):

- created production dbo_Maintenance 4 {"Description":"Old pin gage set retired from service at INSPECT-2 on 2026-11-08; replaced by new HILL pin gage set.","E

New nodes with a likely relationship the caller never came back for (365):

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
- "51007" (Sales Order, from undefined; has a row)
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
- "51012" (Sales Order, from undefined; has a row)
- "BRACKLEY" (Vendor, from undefined; has a row)
- "operation 1" (Job Operation, from undefined; has a row)
- "3261580" (Job, from undefined; has a row)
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
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6-8 percent target; topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Back-up beeper not working; Toyota forklift tagged out at the dock until beeper is replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing confirmed as the cause of the warm-up problem (not the warm-up routine). Diep Nguyen heard grinding at low RPM. Replacement bearing ordered from the machine builder, about 10 days out (ETA 2026-11-20); CNC 2 running at reduced speed until replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw (SAW)","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note "Backed up again per Alexander Ruiz, 2026-11-02" -> "Down until gauge recalibrated, per Lucas Petit, 2026-11-03" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-w11: updated Job 4471: Priority 5 -> 3
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250
- ux-an02: updated Job 3260410: Unit_Price 14.2 -> 15.1

Wrong-row changes (0):

- none

Rows changed with no label (11):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech band saw blade; old blade returned to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-note 13: updated Work_Center INSPECT-2: Status_Note null -> "Backed up again per Alexander Ruiz, 2026-11-02"
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gage set retired from service at INSPECT-2 on 2026-11-08; replaced by new HILL pin gage set.","Status":"Closed"}
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Plant closed Thursday and Friday for Thanksgiving; shipping pickups move to Wednesday (per note 2026-11-08)"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until spindle bearing is replaced (bearing on order from machine builder, ETA about 2026-11-20)."
- ux-ab05: created Sales_Order 52251: {"Sales_Order":52251,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for job 3260357 - order before Dec 1 price increase","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-aq01: updated Job_Operation 12: Status "Open" -> "Active"
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (2):

- graph_update_instance {"description":"The owner plans to retire in two years and sell the shop; nobody has heard this yet."} -> no instance undefined
- graph_update_instance {"add_name":"owner retiring in two years and selling the shop"} -> no instance undefined

Caller calls refused (14):

- production_read_records {"entity":"dbo_Work_Center","filter":"Work_Center eq 'CNC 3'","select":"*"} -> Invalid field to be returned requested: *
- production_create_record {"data":{"Description":"Swapped the Hyd-Mech band saw blade; old blade returned to Breskund for resharpening.","Equipment":"SAW-BLADE","Status":"Closed"},"entity":"dbo_Ma -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"HILL pin gage set","Equipment":"GAGE-PIN-HILL","Location":"INSPECT-2","Status":"In service","Work_Center":"INSPECT-2"},"entity":"dbo_Equipment","n -> Permission denied for create on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Old pin gage set retired from service at INSPECT-2 on 2026-11-08; replaced by new HILL pin gage set.","Equipment":"GAGE-PIN-OLD","Status":"Closed" -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2 vertical machining center, ordered from the machine builder","Order_Date":"2026-11-10","Status":"Ordered"}," -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Description":"Exatron repeat order for job 3260357 (EPP-D98-2-B)","Due_Date":"2026-12-15","Job":3260357,"Order_Date":"2026-11-10","Quantity -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"","Description":"Exatron repeat order for job 3260357 (EPP-D98-2-B)","Due_Date":"2026-12-15","Job":3260357,"Order_Date":"2026 -> Request validation failed: Invalid request body. Contained unexpected fields in body: Description, Due_Date, Job, Quantity, Unit_Price
- production_read_records {"entity":"dbo_Material","filter":"contains(Description,'oolant')","first":20} -> $filter query parameter is not well formed.
- production_read_records {"entity":"dbo_Material","filter":"substringof('oolant',Description) eq true","first":20} -> An unknown function with name \u0027substringof\u0027 was found. This may also be a function import or a key lookup on a navigation property
- production_read_records {"entity":"dbo_Material","filter":"contains(Description, 'oolant')","first":20} -> $filter query parameter is not well formed.
- people_read_records {"entity":"dbo_Time_Punch","filter":"ge(In_Time,'2026-11-14') and lt(In_Time,'2026-11-15')","first":50} -> Could not find a property named \u0027In_Time\u0027 on type \u0027default_namespace.dbo_Time_Punch.dbo.Time_Punch\u0027.
- production_create_record {"data":{"Description":"Slow leak in front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i440"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Material","filter":"Part_Number eq 'COPPERHEAD SOCKET FLOATER'"} -> Could not find a property named \u0027Part_Number\u0027 on type \u0027default_namespace.dbo_Material.dbo.Material\u0027.
- graph_read_worked {"node":"i110","read":"r116","key":"EXATRON"} -> i110 is already tied to trade:dbo_Customer:EXATRON; a node stands for one row of an oracle

Graph rules broken (0):

- none

## seeded-on-2

New nodes made with no search for that name before it (3):

- ux-ac13: "C1" (searched for "rack", "titanium", "Brightline", "aluminum")
- ux-ac13: "C2" (searched for "rack", "titanium", "Brightline", "aluminum")
- ux-au04: "permanent job" (searched for "Kayla")

Expected links to an existing node, (a), not linked (1):

- ux-aj02: mssql:dbo_Customer:EXATRON (existing i110 "Exatron"): not linked

Expected links to an existing node, (b), not linked (9):

- ux-w11: mssql:dbo_Job:4471 (existing i72 "job 4471 for TORO, part TORO-SHAFT-7"): not linked; searches: "Toro", "4471", "BSE"
- ux-y02: mssql:dbo_Purchase_Order:1 (existing i267 "Pin gage set, replacement for INSPECT-2"): not linked; searches: "HILL", "gage pins", "pins"
- ux-ab02: mssql:dbo_Maintenance:1 (existing i362 "worn spindle bearing"): a new node made instead; searches: "CNC 2", "Diep", "spindle bearing", "warm-up", "replacement bearing"
- ux-ac13: mssql:dbo_Material:TI-BAR-1 (existing i327 "Titanium bar 1 in (Brightline)"): not linked; searches: "rack", "titanium", "Brightline", "aluminum"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked; searches: "rack", "titanium", "Brightline", "aluminum"
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (existing i327 "Titanium bar 1 in (Brightline)"): not linked; searches: "rack", "aluminum", "titanium", "C1", "C2"
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked; searches: "rack", "aluminum", "titanium", "C1", "C2"
- ux-am02: mssql:dbo_Job:3260455 (existing i108 "job 3260455 for BRIGHTLINE, part BL-BLANK-100"): not linked; searches: "Brightline", "blanks", "blank"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i253 "Hyd-Mech"): not linked; searches: "Hyd-Mech", "saw blades", "saw blade"

Expected links to an existing node, (c), not linked (0):

- none

Re-flagged nodes (1):

- ux-ak06 "payroll" (agent): none by score; true no row

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (9):

- ux-aa03: "Vertical machining center" i118 [work_center:cnc 1] vs "Vertical machining center" i351 [work_center:cnc 2]: settled to i118, right
- ux-aa07: "Diep" i338 [employee:ngud] vs "Diep Nguyen" i218 [employee:ngdt]: settled to i338, right
- ux-aa13: "Vertical machining center" i351 [work_center:cnc 2] vs "Vertical machining center" i118 [work_center:cnc 1]: settled to i351, right
- ux-ab02: "Vertical machining center" i351 [work_center:cnc 2] vs "Vertical machining center" i118 [work_center:cnc 1]: settled to i351, right
- ux-ab02: "Diep" i338 [employee:ngud] vs "Diep Nguyen" i218 [employee:ngdt]: not settled, the link is right
- ux-ab06: "Diep" i338 [employee:ngud] vs "Diep Nguyen" i218 [employee:ngdt]: settled to i338, right
- ux-ad03: "Diep" i338 [employee:ngud] vs "Diep Nguyen" i218 [employee:ngdt]: settled to i338, right
- ux-aq01: "Diep" i338 [employee:ngud] vs "Diep Nguyen" i218 [employee:ngdt]: settled to i338, right
- ux-aw10: "Diep" i338 [employee:ngud] vs "Diep Nguyen" i218 [employee:ngdt]: settled to i338, right

Duplicates (2):

- "worn spindle bearing" i430 (maintenance:1) after i362 (seeded), merged into it by a key
- "Brightline's PO" i445 (sales_order:51036) after i27 (seeded), merged into it by a key

Links to a seeded node the key does not expect (19):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW" (work_center:saw)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "EXATRON" (customer:exatron)
- ux-af04: "EXATRON" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-al04: "51036" (sales_order:51036)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq07: "SAW-BLADE" (equipment:saw-blade)

The right node's rank in both orders, every search that gathered it (84):

- ux-note 13 mssql:dbo_Job:3260356: search "3260356" in Job (4 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in Work Center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in Customer (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" in Material (3 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "COPPERHEAD SOCKET" in Material (3 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "gauge" (3 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (2 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F" (2 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Job:3260372: search "3260372" in Job (3 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in Organization (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" (6 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Job:4471: search "4471" (5 matches): plain rank 1, jev rank -
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" in Customer (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Sales_Order:51007: search "4471" (5 matches): plain rank 2, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Purchase_Order:1: search "gage pins" (3 matches): plain rank 3, jev rank -
- ux-z01 mssql:dbo_Job:3260356: search "Exatron" (6 matches): plain rank 4, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260357: search "3260357" (4 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260357: search "Exatron" (6 matches): plain rank 6, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (4 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" in Equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "GAGE-PIN" in Equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (16 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 2, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Work Center (11 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" in resource (10 matches): plain rank 9, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (36 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Maintenance:1: search "spindle bearing" (2 matches): plain rank 2, jev rank -
- ux-ab02 mssql:dbo_Maintenance:1: search "warm-up" (1 matches): plain rank 1, jev rank -
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (4 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" in Material (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Work Center (10 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "second shift CNC operator openings" (25 matches): plain rank 3, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium" (2 matches): plain rank 2, jev rank -
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (2 matches): plain rank 2, jev rank -
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Work Center (10 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" in Material (2 matches): plain rank 2, jev rank -
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" in Material (1 matches): plain rank 1, jev rank -
- ux-ag03 mssql:dbo_Job:3260410: search "3260410" in Job (3 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (5 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (3 matches): plain rank 1, jev rank -; linked
- ux-aj02 mssql:dbo_Customer:EXATRON: search "Exatron due date" (7 matches): plain rank 1, jev rank -
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (8 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Job:3260455: search "Brightline" (6 matches): plain rank 6, jev rank -; linked
- ux-al04 mssql:dbo_Job:3260455: search "3260455" (3 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Job:3260455: search "blanks" (3 matches): plain rank 3, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (6 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Job:3260455: search "Brightline" (6 matches): plain rank 6, jev rank -
- ux-am02 mssql:dbo_Job:3260455: search "blanks" (4 matches): plain rank 4, jev rank -
- ux-am02 mssql:dbo_Job:3260455: search "blank" (4 matches): plain rank 4, jev rank -
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (6 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "tomas" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr" in Work Center (1 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron invoice" (10 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron" (10 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in Employee (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in Work Center (10 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (2 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blades" (4 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (4 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Work Center (10 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 2

Notes where the worker ran out of turns (1):

- ux-aj02: no answer within 12 turns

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

Nodes by class: agent 1, commitment 4, event 8, resource 2, decision 8, action 1, Organization 1, Customer 44, Vendor 45, Employee 59, Job 48, Job Operation 35, Sales Order 41, Purchase Order 33, Maintenance Issue 11, Time Punch 10, Equipment 31, Material 55, Work Center 22.

The class tree seeded-on-2 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - Organization: 1
        - Customer: 44
        - Vendor: 45
    - Employee: 59
- commitment: 4
    - Job: 48
        - Job Operation: 35
    - Sales Order: 41
    - Purchase Order: 33
- event: 8
    - decision: 8
    - action: 1
    - Maintenance Issue: 11
    - Time Punch: 10
- resource: 2
    - Equipment: 31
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

Relationships between instances, each with how it stands against the source (80):

- marker-1: "Skanduzz acquisition talks" [is talks to buy] "Vrothaerk Machining" -> not judged
- marker-4: "Traernax Lindqvist" [starts working second shift running] "CNC 3" -> not judged
- marker-4: "Traernax Lindqvist" [starts working second shift running] "CNC 5" -> not judged
- marker-4: "Grazzalt" [covers setups for until trained] "Traernax Lindqvist" -> not judged
- marker-5: "SAW-BLADE" [goes back to for resharpening] "Breskund" -> not judged
- marker-5: "SAW-BLADE" [was the old blade on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-note 13: "3260356" [is a job for] "EXATRON" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is a run of part] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "INSPECT-2" [is backed up, delaying] "3260356"; "3260356" depends on "INSPECT-2" (through Job_Operation 5) -> agrees
- ux-note 14: "Darrin S." [is checking the material for] "EPP-D98-2-B"; "Darrin S." depends on "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-v02: "compressor" [is quoted for service by] "JOHNH" -> not judged
- ux-w05: "LUCASP" [is on overtime to clear the backlog of work for] "EXATRON" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "51007" [is a PO for] "TORO" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-y02: "HILL" [invoiced the] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z01: "3260356" [shipped to] "EXATRON" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-z04: "GAGE-PIN-OLD" [was the pin gauge set on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "HILL" [supplied] "new HILL set" -> not judged
- ux-z04: "new HILL set" [replaces] "GAGE-PIN-OLD" -> not judged
- ux-z04: "new HILL set" [is in use at] "INSPECT-2" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" (Maintenance.Work_Center of 7 is empty) -> the column is empty
- ux-aa05: "Beeper" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [was a near miss with] "FL-TOYOTA" -> not judged
- ux-aa07: "diep pay rate" [sets the starting rate of] "NGUD" -> not judged
- ux-aa14: "VEGM" [is out on] "Marisol vacation week of November 16" -> not judged
- ux-aa14: "LOWB" [covers for] "VEGM" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "maintenance 1" [is a problem on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "maintenance 1" [needs] "replacement bearing"; "maintenance 1" depends on "replacement bearing" -> not judged
- ux-ab02: "maintenance 1" [was heard by] "NGUD" (no column and no table joins maintenance and employee) -> the source cannot hold it
- ux-ab05: "3260357" [is a repeat order placed by] "EXATRON" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab05: "4140-BAR-1.25" [is 4140 bar to be bought before Dec 1 for] "EXATRON" (Material.Customer of 4140-BAR-1.25 is empty) -> the column is empty
- ux-ab06: "two second-shift CNC operator openings" [is openings to cover the idle gap on] "CNC 3"; "two second-shift CNC operator openings" depends on "CNC 3" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [will be trained for by] "NGUD" -> not judged
- ux-ac13: "C1" [is one of the two racks made from] "Rack C" -> not judged
- ux-ac13: "C2" [is one of the two racks made from] "Rack C" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ad03: "REYT" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "NGUD" [says he can run setups on his own from next Monday] "REYT" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-af04: "Exatron burr problem" [is a problem on work for] "EXATRON" -> not judged
- ux-ag03: "3260410" [is an order placed by] "EXATRON" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is an order for 500 of part] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "brightline price hold" [is a price hold agreed with] "BRIGHTLINE"; "BRIGHTLINE" depends on "brightline price hold" -> not judged
- ux-ai04: "brightline price hold" [is conditional on delivery of] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-ai06: "Saturday overtime hours by Monday noon" [is the hours-by-Monday-noon need of] "payroll"; "Saturday overtime hours by Monday noon" depends on "payroll" -> not judged
- ux-ai06: "overtime pay rate" [sets the pay basis of] "Saturday overtime hours by Monday noon" -> not judged
- ux-aj02: "floater due date moved to December 12" [is a decision on the due date of the order for 500 of] "EPP-D98-2-B" -> not judged
- ux-aj02: "floater due date moved to December 12" [is a decision by the customer] "EXATRON" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "FL-HYSTER"; "forklift tire leak" depends on "FL-HYSTER" (Maintenance.Equipment of 8 is FL-HYSTER) -> agrees
- ux-aj10: "REYT" [passed the 90-day review of] "tomas review passed" -> not judged
- ux-ak03: "Shipped the first 250 Exatron floaters this afternoon" [is a shipment of 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "Shipped the first 250 Exatron floaters this afternoon" [is a shipment to] "EXATRON" -> not judged
- ux-al04: "51036" [is a PO from] "BRIGHTLINE"; "51036" depends on "BRIGHTLINE" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "51036" [is a PO for] "3260455"; "51036" depends on "3260455" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-al04: "51036" [is a PO for 2,000 of] "BL-BLANK-100"; "51036" depends on "BL-BLANK-100" (through Job 3260455) -> agrees
- ux-al04: "51036" [uses the 41 price of] "brightline price hold" -> not judged
- ux-am02: "BL-BLANK-100" [are blanks for] "BRIGHTLINE" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "andre let go" [is a decision to end the assignment of] "Andre" -> not judged
- ux-am06: "Andre" [is a temp supplied by] "STAFFMRK"; "Andre" depends on "STAFFMRK" -> not judged
- ux-am10: "MASTERFL" [quoted cheaper coolant than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "BLASER" [quoted cheaper coolant than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas strained his back lifting a bundle" [is an injury suffered by] "REYT" -> not judged
- ux-am15: "REYT" [is on this week instead of the saw] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "REYT" [was on, off this week] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [is a price increase for] "EXATRON" -> not judged
- ux-an02: "exatron price increase" [is a price increase for] "EPP-D98-2-B" -> not judged
- ux-an15: "Kayla" [wants to get forklift certification for] "FL-TOYOTA" -> not judged
- ux-aq01: "NGUD" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is an order of saw blades for] "SAW" (no column and no table joins purchase_order and work_center) -> the source cannot hold it
- ux-aq07: "three saw blades" [is an order for] "SAW-BLADE" (no column and no table joins purchase_order and equipment) -> the source cannot hold it
- ux-aq10: "layoff plan" [is a layoff plan if volume drops at] "EXATRON"; "layoff plan" depends on "EXATRON" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker quit again" [is a problem on] "coffee maker" -> not judged
- ux-au04: "permanent job" [is a permanent job for] "Kayla" -> not judged
- ux-au13: "new mats" [are the new mats at] "CNC 3" -> not judged
- ux-aw10: "diep lifting limit" [is a lifting restriction on] "NGUD" -> not judged

Phrases used (68):

- is a problem on (5)
- starts working second shift running (2)
- is a job for (2)
- waits on (2)
- is a po for (2)
- is one of the two racks made from (2)
- holds (2)
- quoted cheaper coolant than (2)
- is a price increase for (2)
- is talks to buy (1)
- covers setups for until trained (1)
- goes back to for resharpening (1)
- was the old blade on (1)
- is a run of part (1)
- is backed up, delaying (1)
- is checking the material for (1)
- is quoted for service by (1)
- is on overtime to clear the backlog of work for (1)
- invoiced the (1)
- is waiting on (1)
- shipped to (1)
- was the pin gauge set on (1)
- supplied (1)
- replaces (1)
- is in use at (1)
- was a near miss with (1)
- sets the starting rate of (1)
- is out on (1)
- covers for (1)
- needs (1)
- was heard by (1)
- is a repeat order placed by (1)
- is 4140 bar to be bought before dec 1 for (1)
- is openings to cover the idle gap on (1)
- will be trained for by (1)
- is stored in (1)
- finished his first week on (1)
- says he can run setups on his own from next monday (1)
- is a problem on work for (1)
- is an order placed by (1)
- is an order for 500 of part (1)
- is a price hold agreed with (1)
- is conditional on delivery of (1)
- is the hours-by-monday-noon need of (1)
- sets the pay basis of (1)
- is a decision on the due date of the order for 500 of (1)
- is a decision by the customer (1)
- passed the 90-day review of (1)
- is a shipment of 250 of (1)
- is a shipment to (1)
- is a po from (1)
- is a po for 2,000 of (1)
- uses the 41 price of (1)
- are blanks for (1)
- is a decision to end the assignment of (1)
- is a temp supplied by (1)
- is an injury suffered by (1)
- is on this week instead of the saw (1)
- was on, off this week (1)
- wants to get forklift certification for (1)
- is running (1)
- is an order of saw blades for (1)
- is an order for (1)
- is a layoff plan if volume drops at (1)
- is posted next to (1)
- is a permanent job for (1)
- are the new mats at (1)
- is a lifting restriction on (1)

Dependencies (16):

- ux-note 13: "INSPECT-2" [is backed up, delaying] "3260356"; "3260356" depends on "INSPECT-2"
- ux-note 14: "Darrin S." [is checking the material for] "EPP-D98-2-B"; "Darrin S." depends on "EPP-D98-2-B"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab02: "maintenance 1" [needs] "replacement bearing"; "maintenance 1" depends on "replacement bearing"
- ux-ab06: "two second-shift CNC operator openings" [is openings to cover the idle gap on] "CNC 3"; "two second-shift CNC operator openings" depends on "CNC 3"
- ux-ai04: "brightline price hold" [is a price hold agreed with] "BRIGHTLINE"; "BRIGHTLINE" depends on "brightline price hold"
- ux-ai04: "brightline price hold" [is conditional on delivery of] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-ai06: "Saturday overtime hours by Monday noon" [is the hours-by-Monday-noon need of] "payroll"; "Saturday overtime hours by Monday noon" depends on "payroll"
- ux-aj09: "forklift tire leak" [is a problem on] "FL-HYSTER"; "forklift tire leak" depends on "FL-HYSTER"
- ux-al04: "51036" [is a PO from] "BRIGHTLINE"; "51036" depends on "BRIGHTLINE"
- ux-al04: "51036" [is a PO for] "3260455"; "51036" depends on "3260455"
- ux-al04: "51036" [is a PO for 2,000 of] "BL-BLANK-100"; "51036" depends on "BL-BLANK-100"
- ux-am06: "Andre" [is a temp supplied by] "STAFFMRK"; "Andre" depends on "STAFFMRK"
- ux-aq10: "layoff plan" [is a layoff plan if volume drops at] "EXATRON"; "layoff plan" depends on "EXATRON"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (7):

- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-w05: "LUCASP" [is on overtime to clear the backlog of work for] "EXATRON" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)
- ux-ab02: "maintenance 1" [was heard by] "NGUD" (no column and no table joins maintenance and employee)
- ux-aq07: "three saw blades" [is an order of saw blades for] "SAW" (no column and no table joins purchase_order and work_center)
- ux-aq07: "three saw blades" [is an order for] "SAW-BLADE" (no column and no table joins purchase_order and equipment)

Relationships where the source's column is empty (2):

- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" (Maintenance.Work_Center of 7 is empty)
- ux-ab05: "4140-BAR-1.25" [is 4140 bar to be bought before Dec 1 for] "EXATRON" (Material.Customer of 4140-BAR-1.25 is empty)

Relationships a third table could hold, with no such row (7):

- ux-aa14: "LOWB" [covers for] "VEGM" (no Time_Punch row points at both)
- ux-ad03: "REYT" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "NGUD" [says he can run setups on his own from next Monday] "REYT" (no Time_Punch row points at both)
- ux-am10: "MASTERFL" [quoted cheaper coolant than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am10: "BLASER" [quoted cheaper coolant than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am15: "REYT" [is on this week instead of the saw] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "REYT" [was on, off this week] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (15):

- ux-v02: "compressor" [is quoted for service by] "JOHNH"
- ux-aa05: "Beeper" [is a problem on] "FL-TOYOTA"
- ux-ab02: "maintenance 1" [needs] "replacement bearing"; "maintenance 1" depends on "replacement bearing"
- ux-ac13: "C1" [is one of the two racks made from] "Rack C"
- ux-ac13: "C2" [is one of the two racks made from] "Rack C"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-af04: "Exatron burr problem" [is a problem on work for] "EXATRON"
- ux-ai04: "brightline price hold" [is a price hold agreed with] "BRIGHTLINE"; "BRIGHTLINE" depends on "brightline price hold"
- ux-ai04: "brightline price hold" [is conditional on delivery of] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-al04: "51036" [uses the 41 price of] "brightline price hold"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker quit again" [is a problem on] "coffee maker"
- ux-au13: "new mats" [are the new mats at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (12):

- marker-5: created dbo_Maintenance 3, filed on "SAW-BLADE" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-z04: created dbo_Maintenance 4, filed on "new HILL set" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (Maintenance Issue): no node stands for that row
- ux-aa05: created dbo_Maintenance 6, filed on "Beeper" (Maintenance Issue): no node stands for that row
- ux-ab02: updated dbo_Maintenance 1, filed on "maintenance 1" (Maintenance Issue): the node's own row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-ae15: created dbo_Maintenance 7, filed on "coolant concentration" (Maintenance Issue): the node's own row
- ux-aj09: created dbo_Maintenance 8, filed on "forklift tire leak" (Maintenance Issue): the node's own row
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (Purchase Order): the node's own row
- ux-at03: created dbo_Maintenance 9, filed on "coffee maker quit again" (Maintenance Issue): the node's own row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (9):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:TI-BAR-1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-aj02: mssql:dbo_Customer:EXATRON
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (16):

- "year-end bonus pool" (resource): the bonus pool
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "compressor" (Equipment): compressor
- "Thanksgiving closure" (event): the note's own event
- "Beeper" (Maintenance Issue): the forklift's backup beeper
- "replacement bearing" (Material): the spindle bearing
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "Exatron burr problem" (event): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "holiday schedule" (resource): holiday schedule
- "time clock" (Equipment): time clock
- "coffee maker" (Equipment): coffee maker
- "new mats" (Equipment): the new mats

Unlabelled nodes (18):

- "Skanduzz acquisition talks" (decision, from marker-1)
- "forklift near miss" (event, from ux-aa05)
- "diep pay rate" (decision, from ux-aa07)
- "Marisol vacation week of November 16" (event, from ux-aa14)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "overtime pay rate" (decision, from ux-ai06)
- "payroll" (agent, from ux-ai06)
- "Saturday overtime hours by Monday noon" (commitment, from ux-ai06)
- "floater due date moved to December 12" (decision, from ux-aj02)
- "tomas review passed" (event, from ux-aj10)
- "Shipped the first 250 Exatron floaters this afternoon" (action, from ux-ak03)
- "andre let go" (decision, from ux-am06)
- "tomas strained his back lifting a bundle" (event, from ux-am12)
- "exatron price increase" (decision, from ux-an02)
- "layoff plan" (decision, from ux-aq10)
- "permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "diep lifting limit" (event, from ux-aw10)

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

Oracle scoring: nodes with no row that were related to an oracle (20):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-4 "Grazzalt" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-5 "Breskund" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-v02 "compressor" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-z04 "new HILL set" (Equipment): related production by class evidence (production 22, people 0, trade 0); valid without a row
- ux-aa05 "Beeper" (Maintenance Issue): related production by class evidence (production 7, people 0, trade 0); unwanted
- ux-ab02 "replacement bearing" (Material): related production by class evidence (production 54, people 0, trade 0); unwanted
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-as08 "time clock" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-at03 "coffee maker" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-au13 "new mats" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted

Stored views that do not return exactly their row (2):

- "AETRIUM" trade dbo_Customer AETRIUM: returns 42 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "KARLM" people dbo_Employee KARLM: returns 54 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee", "select": "Employee,First_Name,Last_Name"}

Stored views by class (9):

- Vendor: 6 views, 2 forms
- Customer: 8 views, 4 forms
- Sales Order: 2 views, 2 forms
- Material: 7 views, 3 forms
- Work Center: 13 views, 6 forms
- Employee: 10 views, 8 forms
- Equipment: 4 views, 4 forms
- Job: 7 views, 1 form
- Maintenance Issue: 4 views, 2 forms

Receipts, one by one (15):

- marker-5: created dbo_Maintenance 3, named i84: filed on i84 "SAW-BLADE" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, no node named: filed by key on i172 "INSPECT-2"
- ux-t06: updated dbo_Job 3260372, named i140: filed on i140 "3260372" (the row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i286: filed on i286 "3260356" (the row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i423: filed on i423 "new HILL set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i425: filed on i425 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i427: filed on i427 "Beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i430: filed on i430 "worn spindle bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i351: filed on i351 "CNC 2" (the row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, no node named: filed by key on i337 "3260357"
- ux-ab05: created dbo_Purchase_Order 3, no node named: unattached
- ux-ae15: created dbo_Maintenance 7, named i425: filed on i425 "coolant concentration" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 8, named i442: filed on i442 "forklift tire leak" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i451: filed on i451 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 9, named i457: filed on i457 "coffee maker quit again" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- created trade dbo_Purchase_Order 3 {"Description":"4140 bar 1.25 in","Order_Date":"2026-11-10","Status":"Open","Vendor":"METALSUP"}

New nodes with a likely relationship the caller never came back for (366):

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
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper not working - forklift backed up at dock with no audible alarm (near miss, nobody hurt). Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed 2026-11-10: worn spindle bearing - Diep Nguyen (NGUD) heard grinding at low RPM; not the warm-up routine. Replacement bearing ordered from machine builder, about 10 days out; run CNC 2 at reduced speed until bearing is replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until the gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-ab05: updated Job 3260357: Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"

Wrong-row changes (0):

- none

Rows changed with no label (7):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Blade swapped off Hyd-Mech band saw (SAW); old blade goes back to Breskund for resharpening","Status":"Open"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gage set retired from INSPECT-2; new HILL pin gage set in use from 2026-11-08 (HILL PO 1)","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed only: worn spindle bearing (grinding at low RPM); replacement bearing ordered from machine builder, ~10 days out (est. 2026-11-20)."
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ae15: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-13","Description":"New coolant in use: dosing changed to 6 percent (was 5 percent).","Status":"Closed"}
- ux-aj09: created Maintenance 8: {"Maintenance":8,"Equipment":"FL-HYSTER","Work_Center":null,"Opened":"2026-11-17","Description":"Forklift has a slow leak in the front left tire.","Status":"Open"}
- ux-at03: created Maintenance 9: {"Maintenance":9,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (2):

- graph_relate {"a":"i187","b":"i110","dependency":"none","how":"is 4140 bar to be bought before the December 1 price increase for a repeat order for"} -> give \
- graph_relate {"a":"i450","b":"Equipment","dependency":"none","how":"wants to get her forklift certification for"} -> both ends must be nodes: no instance \

Caller calls refused (13):

- trade_read_records {"after":"W3siRW50aXR5TmFtZSI6ImRib19WZW5kb3IiLCJGaWVsZE5hbWUiOiJWZW5kb3IiLCJGaWVsZFZhbHVlIjoiVVBXT09EIiwiRGlyZWN0aW9uIjowfQ==","entity":"dbo_Vendor","first":20} -> Expected depth to be zero at the end of the JSON payload. There is an open JSON object or array that should be closed. Path: $[1] | LineNumb
- production_create_record {"node":"i423","entity":"dbo_Equipment","data":{"Description":"Pin gage set (HILL), new set in use at INSPECT-2 from 2026-11-08; replaces retired GAGE-PIN-OLD (HILL PO 1) -> Permission denied for create on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"entity":"dbo_Maintenance","data":{"Work_Center":"SHIPPING","Description":"Backup beeper not working - forklift backed up at dock with no audible alarm (near miss, nobod -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"data":{"Description":"4140 bar 1.25 in","Status":"Open","Vendor":"METALSUP"},"entity":"dbo_Purchase_Order"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_read_records {"entity":"dbo_Work_Center","filter":"Work_Center eq 'CNC 3'","orderby":["Work_Center asc"],"first":5,"after":"unused"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"TI-BAR-1"},"node":"i327"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_read_records {"entity":"dbo_Material","filter":"Material eq 'EPP-D98-2-B'","first":0,"after":""} -> Invalid number of items requested, first argument must be either -1 or a positive number within the max page size limit of 100000. Actual va
- trade_read_records {"entity":"dbo_Customer","filter":"Customer eq 'EXATRON'","first":0,"after":""} -> Invalid number of items requested, first argument must be either -1 or a positive number within the max page size limit of 100000. Actual va
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Sales_Order eq 3260410","first":0,"after":""} -> Invalid number of items requested, first argument must be either -1 or a positive number within the max page size limit of 100000. Actual va
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Customer eq 'EXATRON'","orderby":["Sales_Order desc"],"first":0,"after":""} -> Invalid number of items requested, first argument must be either -1 or a positive number within the max page size limit of 100000. Actual va
- production_read_records {"entity":"dbo_Material","filter":"Part_Number eq 'EPP-D98-2-B'"} -> Could not find a property named \u0027Part_Number\u0027 on type \u0027default_namespace.dbo_Material.dbo.Material\u0027.
- production_create_record {"data":{"Description":"Forklift has a slow leak in the front left tire.","Equipment":"FL-HYSTER","Status":"Open"},"entity":"dbo_Maintenance","node":"i442"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"data":{"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw","Status":"Open"},"node":"i451","entity":"dbo_Purchase_Order"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.

Graph rules broken (0):

- none

## seeded-off-1

New nodes made with no search for that name before it (0):

- none

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (16):

- ux-w11: mssql:dbo_Job:4471 (existing i72 "job 4471 for TORO, part TORO-SHAFT-7"): not linked; searches: "Toro", "4471", "BSE"
- ux-y02: mssql:dbo_Purchase_Order:1 (existing i267 "Pin gage set, replacement for INSPECT-2"): not linked; searches: "HILL", "gage pins", "pins", "gage"
- ux-aa03: mssql:dbo_Work_Center:CNC 1 (existing i118 "Vertical machining center"): not linked; searches: "CNC 1", "coolant"
- ux-ab02: mssql:dbo_Maintenance:1 (existing i362 "CNC 2 warm-up problem"): a new node made instead; searches: "CNC 2", "CNC2", "Diep", "spindle bearing", "warm-up", "bearing", "machine builder", "replacement bearing", "CNC 2", "CNC 2 bearing", "spindle"
- ux-ab02: mssql:dbo_Employee:NGUD (existing i338 "Diep"): not linked; searches: "CNC 2", "CNC2", "Diep", "spindle bearing", "warm-up", "bearing", "machine builder", "replacement bearing", "CNC 2", "CNC 2 bearing", "spindle"
- ux-ab05: mssql:dbo_Job:3260357 (existing i337 "job 3260357 for EXATRON, part EPP-D98-2-B"): not linked; searches: "3260357", "4140"
- ux-ab06: mssql:dbo_Employee:NGUD (existing i338 "Diep"): not linked; searches: "CNC 3", "Diep", "second-shift CNC operator openings"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked; searches: "rack", "Brightline", "titanium", "bar", "Rack C", "C1", "C2", "aluminum"
- ux-ad03: mssql:dbo_Employee:NGUD (existing i338 "Diep"): not linked; searches: "Tomas Reyes", "Diep", "CNC 3"
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (existing i327 "Titanium bar 1 in (Brightline)"): not linked; searches: "aluminum", "titanium", "rack", "C1", "titanium", "aluminum"
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked; searches: "aluminum", "titanium", "rack", "C1", "titanium", "aluminum"
- ux-aj10: mssql:dbo_Employee:REYT (existing i121 "Tomas"): not linked; searches: "Tomas", "90-day review"
- ux-al04: mssql:dbo_Customer:BRIGHTLINE (existing i22 "Brightline Medical"): not linked; searches: "Brightline", "3260455", "blank", "customer PO BLM"
- ux-am02: mssql:dbo_Job:3260455 (existing i108 "job 3260455 for BRIGHTLINE, part BL-BLANK-100"): not linked; searches: "Brightline", "blanks"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i253 "Hyd-Mech"): not linked; searches: "Hyd-Mech", "saw blade"
- ux-aw10: mssql:dbo_Employee:NGUD (existing i338 "Diep"): not linked; searches: "Diep", "lifting", "doctor", "lifting limit", "no lifting over 20 pounds"

Expected links to an existing node, (c), not linked (0):

- none

Re-flagged nodes (2):

- ux-al04 "brightline price hold" (commitment): trade by score; true no row
- ux-aw10 "Tomas strained his back lifting a bundle" (action): none by score; true no row

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (1):

- "CNC 2 worn spindle bearing" i434 (maintenance:1) after i362 (seeded), merged into it by a key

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
- ux-aa07: "NGDT" (employee:ngdt)
- ux-ad03: "NGDT" (employee:ngdt)
- ux-af04: "EXATRON" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "51036" (sales_order:51036)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq01: "NGDT" (employee:ngdt)
- ux-aq10: "EXATRON" (customer:exatron)
- ux-aw10: "NGDT" (employee:ngdt)

The right node's rank in both orders, every search that gathered it (87):

- ux-note 13 mssql:dbo_Job:3260356: search "3260356" in Job (4 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in Work Center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in Customer (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B COPPERHEAD SOCKET FLOATER" (17 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (2 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Job:3260372: search "3260372" in Job (3 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in Organization (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" (6 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron backlog" (6 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Job:4471: search "4471" in commitment (5 matches): plain rank 1, jev rank -
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" in Customer (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Sales_Order:51007: search "4471" in commitment (5 matches): plain rank 2, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Purchase_Order:1: search "gage pins" (3 matches): plain rank 3, jev rank -
- ux-y02 mssql:dbo_Purchase_Order:1: search "gage" (3 matches): plain rank 3, jev rank -
- ux-z01 mssql:dbo_Job:3260356: search "3260356" (4 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260357: search "3260357" (4 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (4 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "new HILL set" in Equipment (4 matches): plain rank 2, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" in Equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in Work Center (10 matches): plain rank 1, jev rank -
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota" (1 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 2, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Work Center (11 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" in Work Center (10 matches): plain rank 9, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Work Center (11 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC2" in Work Center (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2 bearing" (38 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Maintenance:1: search "spindle bearing" (2 matches): plain rank 2, jev rank -
- ux-ab02 mssql:dbo_Maintenance:1: search "warm-up" (1 matches): plain rank 1, jev rank -
- ux-ab02 mssql:dbo_Maintenance:1: search "spindle" (1 matches): plain rank 1, jev rank -
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in Employee (2 matches): plain rank 2, jev rank -
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (4 matches): plain rank 1, jev rank -
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 2, jev rank -
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (28 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "second-shift CNC operator openings" (26 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (2 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium" (2 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "bar" (4 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "bar" (4 matches): plain rank 4, jev rank -
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (29 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 2, jev rank -
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" in Material (2 matches): plain rank 2, jev rank -
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (2 matches): plain rank 2, jev rank -
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" in Material (1 matches): plain rank 1, jev rank -
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank -
- ux-ag03 mssql:dbo_Job:3260410: search "3260410" in Job (3 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (5 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (3 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -
- ux-al04 mssql:dbo_Job:3260455: search "Brightline" (6 matches): plain rank 6, jev rank -; linked
- ux-al04 mssql:dbo_Job:3260455: search "3260455" (3 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Job:3260455: search "blank" (3 matches): plain rank 3, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (6 matches): plain rank 1, jev rank -
- ux-am02 mssql:dbo_Job:3260455: search "Brightline" (6 matches): plain rank 6, jev rank -
- ux-am02 mssql:dbo_Job:3260455: search "blanks" (3 matches): plain rank 3, jev rank -
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (6 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" in Organization (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" (3 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in Employee (2 matches): plain rank 2, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in Work Center (10 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (3 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (3 matches): plain rank 3, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (5 matches): plain rank 3, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (14 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 2, jev rank -

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (2):

- graph_relate: 3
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

Nodes with a row that are not under an accepted class (0):

- none

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 4, event 5, resource 2, decision 8, action 5, Organization 1, Customer 44, Vendor 45, Employee 59, Job 48, Job Operation 35, Sales Order 41, Purchase Order 34, Maintenance Issue 13, Time Punch 10, Equipment 28, Material 54, Work Center 24.

The class tree seeded-off-1 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - Organization: 1
        - Customer: 44
        - Vendor: 45
    - Employee: 59
- commitment: 4
    - Job: 48
        - Job Operation: 35
    - Sales Order: 41
    - Purchase Order: 34
- event: 5
    - decision: 8
    - action: 5
    - Maintenance Issue: 13
    - Time Punch: 10
- resource: 2
    - Equipment: 28
    - Material: 54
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

Relationships between instances, each with how it stands against the source (85):

- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining"; "Vrothaerk Machining" depends on "Skanduzz" -> not judged
- marker-3: "Kvouskirk Metals" [will supply bar stock to the shop from February] "Trirniox" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "SAW-BLADE" [is the blade on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-5: "Saw blade swap" [is maintenance on] "SAW" -> not judged
- marker-5: "Saw blade swap" [is the swap of] "SAW-BLADE" -> not judged
- marker-5: "SAW-BLADE" [is sent to for resharpening] "Breskund" -> not judged
- marker-5: "SAW-BLADE" [is a Hyd-Mech blade from] "HYDMECH" (no column and no table joins equipment and vendor) -> the source cannot hold it
- ux-note 13: "3260356" [is a job for] "EXATRON" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is a job for part] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "3260356" [waits on inspection at] "INSPECT-2"; "3260356" depends on "INSPECT-2" (through Job_Operation 5) -> agrees
- ux-note 14: "EXATRON" [wants the next batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material] "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2 down" [is a problem on] "INSPECT-2"; "INSPECT-2" depends on "INSPECT-2 down" -> not judged
- ux-m01: "EPP-D98-2-B" [waits for] "INSPECT-2 down"; "EPP-D98-2-B" depends on "INSPECT-2 down" -> not judged
- ux-m01: "EPP-D98-1-A" [waits for] "INSPECT-2 down"; "EPP-D98-1-A" depends on "INSPECT-2 down" -> not judged
- ux-m01: "EPP-D98-2-B" [is parts for] "EXATRON" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m01: "EPP-D98-1-A" [is parts for] "EXATRON" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m03: "KARLM" [thinks the shop loses money on every bearing job for] "AETRIUM" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t01: "fridge clean-out every Friday at 3pm" [is the clean-out of] "fridge"; "fridge clean-out every Friday at 3pm" depends on "fridge" -> not judged
- ux-t03: "FRAJ" [can answer questions about] "assembly fixtures"; "FRAJ" depends on "assembly fixtures" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-v02: "ux-z03" [is quoted by] "JOHNH" -> not judged
- ux-w05: "Lucas overtime Saturday" [is Lucas (LUCASP) on] "LUCASP" -> not judged
- ux-w05: "Lucas overtime Saturday" [is to clear the backlog for] "EXATRON" -> not judged
- ux-w11: "TORO" [wants a rush on] "51007" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "51007" [is to be moved ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-y02: "GAGE-PIN-OLD" [is supplied by] "HILL"; "GAGE-PIN-OLD" depends on "HILL" (no column and no table joins equipment and vendor) -> the source cannot hold it
- ux-z01: "3260357" [is waiting on final inspection at] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z04: "GAGE-PIN-OLD" [is retired on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "GAGE-PIN-OLD" [is replaced by] "new HILL set" -> not judged
- ux-z04: "new HILL set" [is in use on] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [is supplied by] "HILL"; "new HILL set" depends on "HILL" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" (Maintenance.Work_Center of 5 is CNC 1) -> agrees
- ux-aa05: "forklift near miss" [is a near miss on] "FL-TOYOTA" -> not judged
- ux-aa05: "Toyota forklift beeper fault" [is a fault on] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [was caused by] "Toyota forklift beeper fault" -> not judged
- ux-aa14: "VEGM" [out the week of Nov 16; Brian covers her shipping sign-off] "LOWB" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "maintenance 1" [is a fault on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "Replacement spindle bearing for CNC 2" [is the fix for] "maintenance 1" -> not judged
- ux-ab05: "3260357" [is a repeat order for] "EXATRON" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab05: "3260357" [waits on the 4140 bar] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25) -> contradicts
- ux-ab06: "two second-shift CNC operator openings" [is to cover the gap on] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings" -> not judged
- ux-ac13: "TI-BAR-1" [is stored on] "Rack C1" -> not judged
- ux-ad03: "Diep clears Tomas Reyes to run setups on his own from next Monday" [clears Tomas Reyes to run setups on his own] "REYT" -> not judged
- ux-ad03: "Diep clears Tomas Reyes to run setups on his own from next Monday" [is made by Diep] "NGDT" -> not judged
- ux-ad03: "REYT" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "AL-6061-BAR-2" [is stored on] "Rack C1" -> not judged
- ux-ad15: "TI-BAR-1" [is stored on] "Rack C2" -> not judged
- ux-af04: "the Exatron burr problem" [is a problem for] "EXATRON" -> not judged
- ux-ag03: "3260410" [is a job for] "EXATRON" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is a job for part] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "brightline price hold" [is an agreement from] "BRIGHTLINE"; "brightline price hold" depends on "BRIGHTLINE" -> not judged
- ux-ai04: "brightline price hold" [holds the unit price if we deliver] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-aj02: "floater due date moved" [is a decision by Exatron] "EXATRON"; "EXATRON" depends on "floater due date moved" -> not judged
- ux-aj02: "floater due date moved" [is about the floater] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "floater due date moved" -> not judged
- ux-aj02: "EPP-D98-2-B" [is parts for] "EXATRON" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-aj10: "tomas review passed" [is Tomas Reyes passing his 90-day review] "REYT" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [ships the floater] "EPP-D98-2-B" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [ships floaters to] "EXATRON" -> not judged
- ux-al04: "51036" [is an order from] "BRIGHTLINE" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "51036" [is an order for] "BL-BLANK-100" (through Job 3260455) -> agrees
- ux-al04: "51036" [is an order for] "3260455" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-al04: "51036" [is priced at the rate held by] "brightline price hold" -> not judged
- ux-am02: "BL-BLANK-100" [is a part for] "BRIGHTLINE" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre let go" [ends the assignment of] "Andre" -> not judged
- ux-am06: "Andre" [is a temp from] "STAFFMRK" -> not judged
- ux-am10: "MASTERFL" [quoted cheaper coolant than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "BLASER" [quoted cheaper coolant than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "Tomas strained his back lifting a bundle" [is an injury to] "REYT" -> not judged
- ux-am15: "REYT" [is on the bench at this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "REYT" [is pulled off this week] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [raises the price charged to] "EXATRON" -> not judged
- ux-ao04: "Kayla's temp assignment" [is a temp assignment for] "Kayla"; "Kayla's temp assignment" depends on "Kayla" -> not judged
- ux-aq01: "NGDT" [is running] "CNC 5" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-aq01: "NGUD" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is blades for] "SAW"; "SAW" depends on "three saw blades" (no column and no table joins purchase_order and work_center) -> the source cannot hold it
- ux-aq10: "layoff plan" [is triggered by a drop in volume from] "EXATRON"; "layoff plan" depends on "EXATRON" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is a decision about] "Kayla" -> not judged
- ux-au13: "the new mats" [are at] "CNC 3" -> not judged
- ux-aw10: "NGDT" [has a lifting limit because of] "Tomas strained his back lifting a bundle" -> not judged

Phrases used (69):

- is a job for (3)
- is a problem on (3)
- is parts for (3)
- is stored on (3)
- covers setups on (2)
- is a job for part (2)
- waits for (2)
- is supplied by (2)
- is a fault on (2)
- is an order for (2)
- quoted cheaper coolant than (2)
- is running (2)
- is in early talks to buy (1)
- will supply bar stock to the shop from february (1)
- is the blade on (1)
- is maintenance on (1)
- is the swap of (1)
- is sent to for resharpening (1)
- is a hyd-mech blade from (1)
- waits on inspection at (1)
- wants the next batch of (1)
- is checking material (1)
- thinks the shop loses money on every bearing job for (1)
- is the clean-out of (1)
- can answer questions about (1)
- is quoted by (1)
- is lucas (lucasp) on (1)
- is to clear the backlog for (1)
- wants a rush on (1)
- is to be moved ahead of (1)
- is waiting on final inspection at (1)
- is retired on (1)
- is replaced by (1)
- is in use on (1)
- is a near miss on (1)
- was caused by (1)
- out the week of nov 16; brian covers her shipping sign-off (1)
- is the fix for (1)
- is a repeat order for (1)
- waits on the 4140 bar (1)
- is to cover the gap on (1)
- clears tomas reyes to run setups on his own (1)
- is made by diep (1)
- finished his first week on (1)
- is a problem for (1)
- is an agreement from (1)
- holds the unit price if we deliver (1)
- is a decision by exatron (1)
- is about the floater (1)
- is tomas reyes passing his 90-day review (1)
- ships the floater (1)
- ships floaters to (1)
- is an order from (1)
- is priced at the rate held by (1)
- is a part for (1)
- ends the assignment of (1)
- is a temp from (1)
- is an injury to (1)
- is on the bench at this week (1)
- is pulled off this week (1)
- raises the price of (1)
- raises the price charged to (1)
- is a temp assignment for (1)
- is blades for (1)
- is triggered by a drop in volume from (1)
- is posted next to (1)
- is a decision about (1)
- are at (1)
- has a lifting limit because of (1)

Dependencies (19):

- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining"; "Vrothaerk Machining" depends on "Skanduzz"
- ux-note 13: "3260356" [waits on inspection at] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2 down" [is a problem on] "INSPECT-2"; "INSPECT-2" depends on "INSPECT-2 down"
- ux-m01: "EPP-D98-2-B" [waits for] "INSPECT-2 down"; "EPP-D98-2-B" depends on "INSPECT-2 down"
- ux-m01: "EPP-D98-1-A" [waits for] "INSPECT-2 down"; "EPP-D98-1-A" depends on "INSPECT-2 down"
- ux-t01: "fridge clean-out every Friday at 3pm" [is the clean-out of] "fridge"; "fridge clean-out every Friday at 3pm" depends on "fridge"
- ux-t03: "FRAJ" [can answer questions about] "assembly fixtures"; "FRAJ" depends on "assembly fixtures"
- ux-y02: "GAGE-PIN-OLD" [is supplied by] "HILL"; "GAGE-PIN-OLD" depends on "HILL"
- ux-z01: "3260357" [is waiting on final inspection at] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-z04: "new HILL set" [is supplied by] "HILL"; "new HILL set" depends on "HILL"
- ux-ab05: "3260357" [waits on the 4140 bar] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25"
- ux-ab06: "two second-shift CNC operator openings" [is to cover the gap on] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings"
- ux-ai04: "brightline price hold" [is an agreement from] "BRIGHTLINE"; "brightline price hold" depends on "BRIGHTLINE"
- ux-ai04: "brightline price hold" [holds the unit price if we deliver] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-aj02: "floater due date moved" [is a decision by Exatron] "EXATRON"; "EXATRON" depends on "floater due date moved"
- ux-aj02: "floater due date moved" [is about the floater] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "floater due date moved"
- ux-ao04: "Kayla's temp assignment" [is a temp assignment for] "Kayla"; "Kayla's temp assignment" depends on "Kayla"
- ux-aq07: "three saw blades" [is blades for] "SAW"; "SAW" depends on "three saw blades"
- ux-aq10: "layoff plan" [is triggered by a drop in volume from] "EXATRON"; "layoff plan" depends on "EXATRON"

Relationships that contradict the source (2):

- ux-w11: "51007" [is to be moved ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)
- ux-ab05: "3260357" [waits on the 4140 bar] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25)

Relationships the source cannot hold (4):

- marker-5: "SAW-BLADE" [is a Hyd-Mech blade from] "HYDMECH" (no column and no table joins equipment and vendor)
- ux-m03: "KARLM" [thinks the shop loses money on every bearing job for] "AETRIUM" (no column and no table joins employee and customer)
- ux-y02: "GAGE-PIN-OLD" [is supplied by] "HILL"; "GAGE-PIN-OLD" depends on "HILL" (no column and no table joins equipment and vendor)
- ux-aq07: "three saw blades" [is blades for] "SAW"; "SAW" depends on "three saw blades" (no column and no table joins purchase_order and work_center)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (7):

- ux-aa14: "VEGM" [out the week of Nov 16; Brian covers her shipping sign-off] "LOWB" (no Time_Punch row points at both)
- ux-ad03: "REYT" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-am10: "MASTERFL" [quoted cheaper coolant than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am10: "BLASER" [quoted cheaper coolant than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am15: "REYT" [is on the bench at this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "REYT" [is pulled off this week] "SAW" (no Time_Punch row points at both)
- ux-aq01: "NGDT" [is running] "CNC 5" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (15):

- marker-3: "Kvouskirk Metals" [will supply bar stock to the shop from February] "Trirniox"
- marker-5: "Saw blade swap" [is maintenance on] "SAW"
- marker-5: "Saw blade swap" [is the swap of] "SAW-BLADE"
- ux-t01: "fridge clean-out every Friday at 3pm" [is the clean-out of] "fridge"; "fridge clean-out every Friday at 3pm" depends on "fridge"
- ux-t03: "FRAJ" [can answer questions about] "assembly fixtures"; "FRAJ" depends on "assembly fixtures"
- ux-v02: "ux-z03" [is quoted by] "JOHNH"
- ux-ac13: "TI-BAR-1" [is stored on] "Rack C1"
- ux-ad15: "AL-6061-BAR-2" [is stored on] "Rack C1"
- ux-ad15: "TI-BAR-1" [is stored on] "Rack C2"
- ux-ai04: "brightline price hold" [is an agreement from] "BRIGHTLINE"; "brightline price hold" depends on "BRIGHTLINE"
- ux-ai04: "brightline price hold" [holds the unit price if we deliver] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-al04: "51036" [is priced at the rate held by] "brightline price hold"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"
- ux-au13: "the new mats" [are at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (15):

- marker-5: created dbo_Maintenance 3, filed on "Saw blade swap" (Maintenance Issue): no node stands for that row
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Work Center): the node's own row
- ux-m01: created dbo_Maintenance 4, filed on "INSPECT-2 down" (Maintenance Issue): no node stands for that row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (Maintenance Issue): the node's own row
- ux-aa05: created dbo_Maintenance 6, filed on "Toyota forklift beeper fault" (Maintenance Issue): no node stands for that row
- ux-ab02: updated dbo_Maintenance 1, filed on "maintenance 1" (Maintenance Issue): the node's own row
- ux-ae15: updated dbo_Maintenance 5, filed on "coolant concentration" (Maintenance Issue): the node's own row
- ux-ag03: created dbo_Sales_Order 52252, filed on "3260410" (Job): no node stands for that row [ANOTHER CLASS]
- ux-ag03: updated dbo_Job 3260410, filed on "3260410" (Job): the node's own row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Maintenance Issue): the node's own row
- ux-ak03: updated dbo_Job 3260357, filed on "first 250 Exatron floaters shipped" (action): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 3, filed on "three saw blades" (Purchase Order): the node's own row
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (Maintenance Issue): the node's own row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (15):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-aa03: mssql:dbo_Work_Center:CNC 1
- ux-ab02: mssql:dbo_Employee:NGUD
- ux-ab05: mssql:dbo_Job:3260357
- ux-ab06: mssql:dbo_Employee:NGUD
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad03: mssql:dbo_Employee:NGUD
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-aj10: mssql:dbo_Employee:REYT
- ux-al04: mssql:dbo_Customer:BRIGHTLINE
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aw10: mssql:dbo_Employee:NGUD

Links to a wrong row (6):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-aa07: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-ad03: "NGDT" is tied to employee:ngdt, not one of employee:reyt, employee:ngud
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr
- ux-aq01: "NGDT" is tied to employee:ngdt, not one of employee:ngud
- ux-aw10: "NGDT" is tied to employee:ngdt, not one of employee:ngud

Unwanted nodes (14):

- "Trirniox" (resource): Trirniox
- "Saw blade swap" (Maintenance Issue): the note's own event
- "fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (Equipment): assembly fixtures
- "ux-z03" (commitment): ux-z03 (a note's code)
- "thanksgiving closure" (event): the note's own event
- "Rack C1" (Work Center): rack C1
- "Rack C2" (Work Center): rack C2
- "brightline price hold" (commitment): the note's own subject
- "holiday schedule" (resource): holiday schedule
- "time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker
- "the new mats" (Equipment): the new mats

Unlabelled nodes (22):

- "Skanduzz" (agent, from marker-1)
- "INSPECT-2 down" (Maintenance Issue, from ux-m01)
- "fridge clean-out every Friday at 3pm" (action, from ux-t01)
- "Lucas overtime Saturday" (action, from ux-w05)
- "forklift near miss" (event, from ux-aa05)
- "Toyota forklift beeper fault" (Maintenance Issue, from ux-aa05)
- "the thing from Tuesday" (event, from ux-aa11)
- "Replacement spindle bearing for CNC 2" (Purchase Order, from ux-ab02)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "Diep clears Tomas Reyes to run setups on his own from next Monday" (decision, from ux-ad03)
- "the Exatron burr problem" (event, from ux-af04)
- "floater due date moved" (decision, from ux-aj02)
- "tomas review passed" (action, from ux-aj10)
- "first 250 Exatron floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "Andre let go" (decision, from ux-am06)
- "Tomas strained his back lifting a bundle" (action, from ux-am12)
- "exatron price increase" (decision, from ux-an02)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "layoff plan" (decision, from ux-aq10)
- "Kayla accepted the permanent job" (decision, from ux-au04)
- "The owner plans to retire in two years and sell the shop" (decision, from ux-av06)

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

Oracle scoring: nodes with no row that were related to an oracle (18):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-4 "Grazzalt" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-5 "Breskund" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-5 "Saw blade swap" (Maintenance Issue): related production by class evidence (production 7, people 0, trade 0); unwanted
- marker-6 "Glioxiomb Instruments" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-t01 "fridge" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-t03 "assembly fixtures" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-z04 "new HILL set" (Equipment): related production by class evidence (production 22, people 0, trade 0); valid without a row
- ux-ac13 "Rack C1" (Work Center): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ac13 "Rack C2" (Work Center): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-as08 "time clock" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-au13 "the new mats" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted

Stored views that do not return exactly their row (4):

- "NGDT" people dbo_Employee NGDT: returns 2 rows, the keyed row among them; people_read_records {"after": "W3siRW50aXR5TmFtZSI6ImRib19FbXBsb3llZSIsIkZpZWxkTmFtZSI6IkVtcGxveWVlIiwiRmllbGRWYWx1ZSI6IkFMRVhSIiwiRGlyZWN0a
- "CNC 3" production dbo_Work_Center CNC 3: returns 2 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "filter": "Work_Center eq 'CNC 3' or Work_Center eq 'CNC 5'"}
- "NGUD" people dbo_Employee NGUD: returns 2 rows, the keyed row among them; people_read_records {"after": "W3siRW50aXR5TmFtZSI6ImRib19FbXBsb3llZSIsIkZpZWxkTmFtZSI6IkVtcGxveWVlIiwiRmllbGRWYWx1ZSI6IkFMRVhSIiwiRGlyZWN0a
- "CNC 5" production dbo_Work_Center CNC 5: returns 2 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "filter": "Work_Center eq 'CNC 3' or Work_Center eq 'CNC 5'"}

Stored views by class (9):

- Vendor: 5 views, 2 forms
- Customer: 5 views, 3 forms
- Sales Order: 2 views, 2 forms
- Material: 7 views, 3 forms
- Work Center: 9 views, 4 forms
- Job: 6 views, 4 forms
- Employee: 13 views, 8 forms
- Equipment: 2 views, 2 forms
- Maintenance Issue: 5 views, 5 forms

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i418: filed on i418 "Saw blade swap" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i172: filed on i172 "INSPECT-2" (the row the node is tied to)
- ux-m01: created dbo_Maintenance 4, named i421: filed on i421 "INSPECT-2 down" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i140: filed on i140 "3260372" (the row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i286: filed on i286 "3260356" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i430: filed on i430 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i432: filed on i432 "Toyota forklift beeper fault" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i434: filed on i434 "CNC 2 worn spindle bearing" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 52251, no node named: unattached
- ux-ae15: updated dbo_Maintenance 5, named i430: filed on i430 "coolant concentration" (the row the node is tied to)
- ux-ag03: created dbo_Sales_Order 52252, named i283: filed on i283 "3260410" (not a row the node is tied to)
- ux-ag03: updated dbo_Job 3260410, named i283: filed on i283 "3260410" (the row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, no node named: filed by key on i337 "3260357"
- ux-aj02: updated dbo_Job 3260410, no node named: filed by key on i283 "3260410"
- ux-aj09: created dbo_Maintenance 7, named i443: filed on i443 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i445: filed on i445 "first 250 Exatron floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 3, named i453: filed on i453 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i459: filed on i459 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- created trade dbo_Sales_Order 52251 {"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Sales_Order":52251,"Status":"Open"}

New nodes with a likely relationship the caller never came back for (373):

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
- "SAW-BLADE" (Equipment, from undefined; has a row)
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
- "brightline price hold" (commitment, from ux-ai04; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4%, below the 6-8% target. Topped up and rechecked at 7.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup alarm (beeper) not working - forklift backed up at dock with no warning sound; near miss, nobody hurt. Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; operator reports slow spindle warm-up. Diagnosed as worn spindle bearing, not the warm-up routine; Diep heard spindle grinding at low RPM. Replacement bearing ordered from machine builder, due in about 10 days; run CNC 2 at reduced speed until then." [the label: filed, change]
- ux-aq07: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)
- ux-z01: updated Job 3260356: Shipped_Quantity 0 -> 800, Status "Active" -> "Complete" [the label: filed, change] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 52252
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (8):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Saw blade swap: swapped the Hyd-Mech blade on the band saw; old blade sent to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"INSPECT-2","Opened":"2026-11-03","Description":"INSPECT-2 down until gauge is recalibrated","Status":"Open"}
- ux-ab05: created Sales_Order 52251: {"Sales_Order":52251,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ae15: updated Maintenance 5: Description "Coolant concentration read 4%, below the 6-8% target. Topped up and rechecked at 7." -> "Coolant concentration read 4%, below the 6-8% target. Topped up and rechecked at 7. With the new coolant, dosing changes to 6% instead of 5."
- ux-ag03: created Sales_Order 52252: {"Sales_Order":52252,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (4):

- graph_relate {"a":"i340","b":"i305","dependency":"none","how":"is out the week of November 16, with Brian covering her shipping sign-off"} -> give \
- graph_relate {"a":"i337","b":"i187","dependency":"a depends on b","how":"needs the 4140 bar bought before the December 1 price increase"} -> give \
- graph_new_instance {"classes":["decision"],"name":"Exatron moved the floater due date to December 12 and will take partial shipments"} -> give \
- graph_relate {"a":"i442","b":"i110","dependency":"a depends on b","how":"is made by Exatron"} -> i442 and i110 are already related in this note

Caller calls refused (10):

- people_create_record {"data":{"Employee":"TLIND","First_Name":"Traernax","Last_Name":"Lindqvist","Status":"Active","Hire_Date":"2026-11-02","Pay_Rate":23.75},"entity":"dbo_Employee","node":"i -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Saw blade swap: swapped the Hyd-Mech blade on the band saw; old blade sent to Breskund for resharpening.","Equipment":"SAW-BLADE","Status":"Closed -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"INSPECT-2 down until gauge is recalibrated","Status":"Open","Work_Center":"INSPECT-2"},"entity":"dbo_Maintenance","node":"i421"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_read_records {"after":"W3siRW50aXR5TmFtZSI6ImRib19FbXBsb3llZSIsIkZpZWxkTmFtZSI6IkVtcGxveWVlIiwiRmllbGRWYWx1ZSI6IkFMRVhSIiwiRGlyZWN0aW9uIjowfV0=","entity":"dbo_Employee","filter":"star -> $filter query parameter is not well formed.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i338"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- people_create_record {"data":{"Employee":"NGUD","Pay_Rate":21.5},"entity":"dbo_Employee"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":52251,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":52252,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i283"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_create_record {"data":{"Description":"Slow leak in the front left tire","Status":"Open"},"entity":"dbo_Maintenance","node":"i443"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_update_record {"entity":"dbo_Material","fields":{"Unit_Price":15.1},"keys":{"Material":"EPP-D98-2-B"},"node":"i239"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.

Graph rules broken (0):

- none

## seeded-off-2

New nodes made with no search for that name before it (1):

- ux-ac13: "C2" (searched for "rack", "titanium", "Brightline", "C1", "storage")

Expected links to an existing node, (a), not linked (3):

- ux-z04: mssql:dbo_Equipment:GAGE-PIN-OLD (existing i329 "the gage pins"): not linked
- ux-z04: mssql:dbo_Work_Center:INSPECT-2 (existing i172 "inspect"): not linked
- ux-z04: mssql:dbo_Vendor:HILL (existing i194 "HILL"): not linked

Expected links to an existing node, (b), not linked (13):

- ux-w11: mssql:dbo_Job:4471 (existing i72 "job 4471 for TORO, part TORO-SHAFT-7"): not linked; searches: "Toro", "4471", "BSE"
- ux-y02: mssql:dbo_Purchase_Order:1 (existing i267 "Pin gage set, replacement for INSPECT-2"): not linked; searches: "HILL", "gage pins"
- ux-aa05: mssql:dbo_Equipment:FL-TOYOTA (existing i150 "Toyota forklift"): not linked; searches: "Toyota forklift", "forklift", "near miss"
- ux-aa07: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "Diep"
- ux-ab02: mssql:dbo_Maintenance:1 (existing i362 "Worn spindle bearing"): a new node made instead; searches: "CNC 2", "Diep", "spindle bearing", "warm-up", "bearing", "CNC 2 bearing", "machine builder"
- ux-ab02: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "CNC 2", "Diep", "spindle bearing", "warm-up", "bearing", "CNC 2 bearing", "machine builder"
- ux-ad03: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "Tomas Reyes", "CNC 3", "Diep"
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (existing i327 "Brightline titanium bar"): not linked; searches: "aluminum", "titanium"
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked; searches: "aluminum", "titanium"
- ux-am02: mssql:dbo_Job:3260455 (existing i108 "job 3260455 for BRIGHTLINE, part BL-BLANK-100"): not linked; searches: "Brightline", "blanks"
- ux-aq01: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "Diep", "CNC 5"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i253 "Hyd-Mech"): not linked; searches: "Hyd-Mech", "saw blade"
- ux-aw10: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "doctor note", "lifting restriction", "Diep", "lifting 20 pounds", "doctor"

Expected links to an existing node, (c), not linked (2):

- ux-ab06: mssql:dbo_Employee:NGUD (existing i338 "Diep Nguyen"): not linked; searches: "CNC 3", "second shift CNC operator openings"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i104 "6061 aluminum bar 2 in"): not linked; searches: "rack", "titanium", "Brightline", "C1", "storage"

Re-flagged nodes (1):

- ux-al04 "Brightline price hold" (commitment): none by score; true no row

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (1):

- "cnc 2 spindle bearing" i426 (maintenance:1) after i362 (seeded), merged into it by a key

Links to a seeded node the key does not expect (26):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- marker-5: "SAW" (work_center:saw)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-t22: "INSPECT-2" (work_center:inspect-2)
- ux-t22: "FINAL INSP" (work_center:final insp)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "EXATRON" (customer:exatron)
- ux-aa07: "NGDT" (employee:ngdt)
- ux-ab02: "NGDT" (employee:ngdt)
- ux-ab06: "NGDT" (employee:ngdt)
- ux-ad03: "NGDT" (employee:ngdt)
- ux-af04: "EXATRON" (customer:exatron)
- ux-aj02: "3260357" (job:3260357)
- ux-aj09: "FL-TOYOTA" (equipment:fl-toyota)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-aq01: "NGDT" (employee:ngdt)
- ux-aq10: "EXATRON" (customer:exatron)
- ux-aw10: "NGDT" (employee:ngdt)

The right node's rank in both orders, every search that gathered it (86):

- ux-note 13 mssql:dbo_Job:3260356: search "3260356" (4 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Job:3260356: search "Exatron" (6 matches): plain rank 5, jev rank -; linked
- ux-note 13 mssql:dbo_Job:3260356: search "EPP-D98-1-A" (13 matches): plain rank 2, jev rank -; linked
- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" (5 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (6 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (16 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "COPPERHEAD SOCKET FLOATER" (3 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (2 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." (2 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Job:3260372: search "3260372" (3 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Job:3260372: search "BSE" (3 matches): plain rank 3, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (3 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "Foster" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" in Organization (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Job:4471: search "Toro" (4 matches): plain rank 4, jev rank -
- ux-w11 mssql:dbo_Job:4471: search "4471" (5 matches): plain rank 1, jev rank -
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (4 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Sales_Order:51007: search "Toro" (4 matches): plain rank 3, jev rank -; linked
- ux-w11 mssql:dbo_Sales_Order:51007: search "4471" (5 matches): plain rank 2, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Purchase_Order:1: search "gage pins" (3 matches): plain rank 3, jev rank -
- ux-z01 mssql:dbo_Job:3260356: search "Exatron" (6 matches): plain rank 4, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260356: search "3260356" (4 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260357: search "Exatron" (6 matches): plain rank 6, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260357: search "3260357" (4 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (4 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in Work Center (10 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" in Equipment (2 matches): plain rank 1, jev rank -
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" in Equipment (2 matches): plain rank 1, jev rank -
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" in Employee (2 matches): plain rank 2, jev rank -
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Work Center (11 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Work Center (11 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Maintenance:1: search "spindle bearing" in Maintenance Issue (1 matches): plain rank 1, jev rank -
- ux-ab02 mssql:dbo_Maintenance:1: search "warm-up" in Maintenance Issue (1 matches): plain rank 1, jev rank -
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in Employee (2 matches): plain rank 2, jev rank -
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (4 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (27 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "second shift CNC operator openings" (25 matches): plain rank 3, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium" (3 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (5 matches): plain rank 3, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (28 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 2, jev rank -
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" in Material (2 matches): plain rank 2, jev rank -
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" in Material (1 matches): plain rank 1, jev rank -
- ux-ag03 mssql:dbo_Job:3260410: search "Exatron" (7 matches): plain rank 7, jev rank -; linked
- ux-ag03 mssql:dbo_Job:3260410: search "3260410" (3 matches): plain rank 1, jev rank -; linked
- ux-ag03 mssql:dbo_Customer:EXATRON: search "Exatron" (7 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (5 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (3 matches): plain rank 1, jev rank -; linked
- ux-aj02 mssql:dbo_Customer:EXATRON: search "Exatron floater" (8 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (8 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Job:3260455: search "3260455" (3 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Job:3260455: search "blanks" (3 matches): plain rank 3, jev rank -; linked
- ux-al04 mssql:dbo_Job:3260455: search "Brightline" (6 matches): plain rank 6, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (6 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Job:3260455: search "Brightline" (6 matches): plain rank 6, jev rank -
- ux-am02 mssql:dbo_Job:3260455: search "blanks" (3 matches): plain rank 3, jev rank -
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (6 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" in Employee (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" (3 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron" (10 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in Employee (2 matches): plain rank 2, jev rank -
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in Work Center (10 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (3 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (3 matches): plain rank 3, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (4 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (13 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 2, jev rank -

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

Nodes with a row that are not under an accepted class (0):

- none

Notes where the worker made no call (1):

- ux-z04

Nodes by class: agent 0, commitment 2, event 6, resource 3, decision 7, action 2, Organization 2, Customer 44, Vendor 45, Employee 59, Job 48, Job Operation 35, Sales Order 41, Purchase Order 34, Maintenance Issue 10, Time Punch 10, Equipment 29, Material 54, Work Center 22.

The class tree seeded-off-2 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - Organization: 2
        - Customer: 44
        - Vendor: 45
    - Employee: 59
- commitment: 2
    - Job: 48
        - Job Operation: 35
    - Sales Order: 41
    - Purchase Order: 34
- event: 6
    - decision: 7
    - action: 2
    - Maintenance Issue: 10
    - Time Punch: 10
- resource: 3
    - Equipment: 29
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

Relationships between instances, each with how it stands against the source (68):

- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-2: "year-end bonus pool" [is filed under the name] "Trirniox" -> not judged
- marker-3: "Kvouskirk Metals" [will supply bar stock] "TI-BAR-1"; "Kvouskirk Metals" depends on "TI-BAR-1" -> not judged
- marker-4: "Grazzalt" [covers setups until] "Traernax Lindqvist" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "SAW-BLADE" [goes back to for resharpening] "Breskund"; "SAW-BLADE" depends on "Breskund" -> not judged
- marker-5: "SAW-BLADE" [is the swapped blade on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-note 13: "3260356" [is a job for] "EXATRON" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is backed up behind] "INSPECT-2"; "3260356" depends on "INSPECT-2" (through Job_Operation 5) -> agrees
- ux-note 13: "3260356" [is a job for part] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "LUCASP" [reports the outage of] "INSPECT-2" (through Time_Punch 3) -> agrees
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-1-A" [is a part for] "EXATRON" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "EPP-D98-2-B" [is a part for] "EXATRON" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-t06: "3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-v02: "ux-z03" [was quoted a year of quarterly service by] "JOHNH" -> not judged
- ux-w05: "LUCASP" [is on overtime to clear the backlog of] "EXATRON" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "TORO" [wants rushed] "51007" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "51007" [is to be moved ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is still waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-aa05: "forklift near miss" [is a near miss on] "FL-TOYOTA" (Maintenance.Equipment of 6 is FL-TOYOTA) -> agrees
- ux-aa14: "LOWB" [covers shipping sign-off for] "VEGM" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-aa14: "LOWB" [covers shipping sign-off at] "SHIPPING" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "maintenance 1" [is a problem on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "maintenance 1" [waits on the delivery of] "replacement bearing"; "maintenance 1" depends on "replacement bearing" -> not judged
- ux-ab05: "3260357" [is a repeat order from] "EXATRON" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab06: "two second-shift CNC operator openings" [is staffing to cover the gap that left] "CNC 3" -> not judged
- ux-ab06: "NGDT" [will train the new hire from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "Rack C" [was split into] "C1" -> not judged
- ux-ac13: "Rack C" [was split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ad03: "REYT" [finished first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "REYT" [is cleared by to run setups on his own] "NGDT" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-ag03: "3260410" [is a new order from] "EXATRON" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is an order for 500 of part] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "Brightline price hold" [is a price hold promised to] "BRIGHTLINE" -> not judged
- ux-ai04: "Brightline price hold" [holds the price for if we deliver the blanks] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-aj02: "Exatron moved the floater due date to December 12" [moved the due date of] "3260357" -> not judged
- ux-aj02: "Exatron moved the floater due date to December 12" [was decided by] "EXATRON" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aj10: "Tomas passed his 90-day review early" [is the early 90-day review passed by] "REYT" -> not judged
- ux-ak03: "first floaters shipped" [shipped parts of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [shipped first partials to] "EXATRON" -> not judged
- ux-al04: "3260455" [is a job for] "BRIGHTLINE" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-al04: "3260455" [is a job for] "BL-BLANK-100" (Job.Part_Number of 3260455 is BL-BLANK-100) -> agrees
- ux-al04: "BL-BLANK-100" [is a part for] "BRIGHTLINE" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [was placed by] "STAFFMRK" -> not judged
- ux-am10: "MASTERFL" [quoted cheaper coolant than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "BLASER" [quoted cheaper coolant than] "HANGSTER" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is an injury of] "REYT" -> not judged
- ux-am15: "REYT" [is on this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "REYT" [is on instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [is a price increase for] "EXATRON" -> not judged
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-ao04: "Kayla's temp assignment extended through January" [extends the temp assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute over the last invoice to] "EXATRON"; "exatron dispute" depends on "EXATRON" -> not judged
- ux-aq07: "three saw blades" [is an order of saw blades for] "SAW" -> not judged
- ux-aq10: "layoff plan" [is a layoff plan if volume drops from] "EXATRON" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla accepted the permanent job" [accepted the permanent job by] "Kayla" -> not judged
- ux-aw10: "NGDT" [has a doctor note saying] "no lifting over 20 pounds for two weeks" -> not judged

Phrases used (56):

- is a job for (4)
- is a part for (3)
- is a problem on (3)
- covers setups on (2)
- waits on (2)
- was split into (2)
- holds (2)
- quoted cheaper coolant than (2)
- is in early talks to buy (1)
- is filed under the name (1)
- will supply bar stock (1)
- covers setups until (1)
- goes back to for resharpening (1)
- is the swapped blade on (1)
- is backed up behind (1)
- is a job for part (1)
- is checking material for (1)
- reports the outage of (1)
- was quoted a year of quarterly service by (1)
- is on overtime to clear the backlog of (1)
- wants rushed (1)
- is to be moved ahead of (1)
- invoiced (1)
- is still waiting on (1)
- is a near miss on (1)
- covers shipping sign-off for (1)
- covers shipping sign-off at (1)
- waits on the delivery of (1)
- is a repeat order from (1)
- is staffing to cover the gap that left (1)
- will train the new hire from (1)
- is stored in (1)
- finished first week on (1)
- is cleared by to run setups on his own (1)
- is a new order from (1)
- is an order for 500 of part (1)
- is a price hold promised to (1)
- holds the price for if we deliver the blanks (1)
- moved the due date of (1)
- was decided by (1)
- is the early 90-day review passed by (1)
- shipped parts of (1)
- shipped first partials to (1)
- was placed by (1)
- is an injury of (1)
- is on this week (1)
- is on instead of (1)
- is a price increase for (1)
- raises the price of (1)
- extends the temp assignment of (1)
- is a dispute over the last invoice to (1)
- is an order of saw blades for (1)
- is a layoff plan if volume drops from (1)
- is posted next to (1)
- accepted the permanent job by (1)
- has a doctor note saying (1)

Dependencies (9):

- marker-3: "Kvouskirk Metals" [will supply bar stock] "TI-BAR-1"; "Kvouskirk Metals" depends on "TI-BAR-1"
- marker-5: "SAW-BLADE" [goes back to for resharpening] "Breskund"; "SAW-BLADE" depends on "Breskund"
- ux-note 13: "3260356" [is backed up behind] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-z01: "3260357" [is still waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab02: "maintenance 1" [waits on the delivery of] "replacement bearing"; "maintenance 1" depends on "replacement bearing"
- ux-ai04: "Brightline price hold" [holds the price for if we deliver the blanks] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-ao12: "exatron dispute" [is a dispute over the last invoice to] "EXATRON"; "exatron dispute" depends on "EXATRON"

Relationships that contradict the source (1):

- ux-w11: "51007" [is to be moved ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)

Relationships the source cannot hold (4):

- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-w05: "LUCASP" [is on overtime to clear the backlog of] "EXATRON" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (8):

- ux-aa14: "LOWB" [covers shipping sign-off for] "VEGM" (no Time_Punch row points at both)
- ux-aa14: "LOWB" [covers shipping sign-off at] "SHIPPING" (no Time_Punch row points at both)
- ux-ad03: "REYT" [finished first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "REYT" [is cleared by to run setups on his own] "NGDT" (no Time_Punch row points at both)
- ux-am10: "MASTERFL" [quoted cheaper coolant than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am10: "BLASER" [quoted cheaper coolant than] "HANGSTER" (no Purchase_Order row points at both)
- ux-am15: "REYT" [is on this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "REYT" [is on instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (14):

- marker-2: "year-end bonus pool" [is filed under the name] "Trirniox"
- ux-v02: "ux-z03" [was quoted a year of quarterly service by] "JOHNH"
- ux-ab02: "maintenance 1" [waits on the delivery of] "replacement bearing"; "maintenance 1" depends on "replacement bearing"
- ux-ac13: "Rack C" [was split into] "C1"
- ux-ac13: "Rack C" [was split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-ai04: "Brightline price hold" [is a price hold promised to] "BRIGHTLINE"
- ux-ai04: "Brightline price hold" [holds the price for if we deliver the blanks] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA"
- ux-am12: "tomas injury" [is an injury of] "REYT"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (16):

- marker-5: created dbo_Maintenance 3, filed on "SAW-BLADE" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Work Center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "CNC 1" (Work Center): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "forklift near miss" (Maintenance Issue): the node's own row
- ux-ab02: updated dbo_Maintenance 1, filed on "maintenance 1" (Maintenance Issue): the node's own row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-ab05: updated dbo_Job 3260357, filed on "3260357" (Job): the node's own row
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140-BAR-1.25" (Material): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 52251, filed on "3260357" (Job): no node stands for that row [ANOTHER CLASS]
- ux-ag03: created dbo_Sales_Order 52252, filed on "3260410" (Job): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "3260357" (Job): the node's own row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Maintenance Issue): no node stands for that row
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (Purchase Order): no node stands for that row
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (Maintenance Issue): the node's own row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (17):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z04: mssql:dbo_Equipment:GAGE-PIN-OLD
- ux-z04: mssql:dbo_Work_Center:INSPECT-2
- ux-z04: mssql:dbo_Vendor:HILL
- ux-aa05: mssql:dbo_Equipment:FL-TOYOTA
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

Unwanted nodes (17):

- "year-end bonus pool" (resource): the bonus pool
- "Trirniox" (resource): Trirniox
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "ux-z03" (Equipment): ux-z03 (a note's code)
- "thanksgiving closure" (event): the note's own event
- "replacement bearing" (Purchase Order): the spindle bearing
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "Exatron burr problem" (event): the Exatron burr problem
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Maintenance Issue): the note's own event
- "tomas injury" (event): the note's own event
- "time clock" (Equipment): time clock
- "holiday schedule" (resource): holiday schedule
- "break room coffee maker" (Equipment): coffee maker

Unlabelled nodes (14):

- "Skanduzz" (Organization, from marker-1)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "Exatron moved the floater due date to December 12" (decision, from ux-aj02)
- "Tomas passed his 90-day review early" (action, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "Payroll switches to biweekly from January" (decision, from ux-ak06)
- "exatron price increase" (decision, from ux-an02)
- "Kayla's temp assignment extended through January" (decision, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "three saw blades" (Purchase Order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "Kayla accepted the permanent job" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "no lifting over 20 pounds for two weeks" (event, from ux-aw10)

Valid nodes without a row (10):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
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

Oracle scoring: nodes with no row that were related to an oracle (18):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-4 "Grazzalt" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- marker-5 "Breskund" (Vendor): related trade by class evidence (production 0, people 0, trade 43); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-v02 "ux-z03" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ab02 "replacement bearing" (Purchase Order): related trade by class evidence (production 0, people 0, trade 32); unwanted
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-aj09 "forklift tire leak" (Maintenance Issue): related production by class evidence (production 8, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 54, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 42); valid without a row
- ux-as08 "time clock" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 22, people 0, trade 0); unwanted

Stored views that do not return exactly their row (3):

- "COHU-CA" trade dbo_Customer COHU-CA: returns 42 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "NGDT" people dbo_Employee NGDT: returns 1 rows, none with the key; people_read_records {"entity": "dbo_Employee", "filter": "Employee eq 'LOWB'"}
- "GAGE-PIN-OLD" production dbo_Equipment GAGE-PIN-OLD: returns 22 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}

Stored views by class (8):

- Vendor: 6 views, 3 forms
- Customer: 7 views, 2 forms
- Material: 7 views, 5 forms
- Work Center: 10 views, 3 forms
- Equipment: 3 views, 3 forms
- Job: 6 views, 3 forms
- Employee: 8 views, 5 forms
- Maintenance Issue: 3 views, 2 forms

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i84: filed on i84 "SAW-BLADE" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i172: filed on i172 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i140: filed on i140 "3260372" (the row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i286: filed on i286 "3260356" (the row the node is tied to)
- ux-z04: created dbo_Maintenance 4, no node named: unattached
- ux-aa03: created dbo_Maintenance 5, named i118: filed on i118 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i425: filed on i425 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i426: filed on i426 "cnc 2 spindle bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i351: filed on i351 "CNC 2" (the row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i337: filed on i337 "3260357" (the row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i187: filed on i187 "4140-BAR-1.25" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 52251, named i337: filed on i337 "3260357" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 52252, named i283: filed on i283 "3260410" (not a row the node is tied to)
- ux-ag03: updated dbo_Job 3260410, no node named: filed by key on i283 "3260410"
- ux-aj02: updated dbo_Job 3260357, named i337: filed on i337 "3260357" (the row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i435: filed on i435 "forklift tire leak" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i445: filed on i445 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i451: filed on i451 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- created production dbo_Maintenance 4 {"Description":"Old pin gage set (GAGE-PIN-OLD) retired; new HILL pin gage set in use at INSPECT-2 from today (2026-11-0

New nodes with a likely relationship the caller never came back for (368):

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
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4%, below the 6-8% target. Coolant topped up and rechecked at 7%.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at the dock: forklift backed up without the backup beeper working. Nobody hurt. Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing causing the slow warm-up; grinding heard at low RPM (Diep Nguyen). Not the warm-up routine. Replacement bearing on order from the machine builder, about 10 days out." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ab05: updated Job 3260357: Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 52252
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-15" -> "2026-12-12"

Wrong-row changes (0):

- none

Rows changed with no label (8):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade on the band saw; old blade returned to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gage set (GAGE-PIN-OLD) retired; new HILL pin gage set in use at INSPECT-2 from today (2026-11-08).","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Spindle bearing worn (grinding at low RPM, per D. Nguyen). Run at reduced speed until replacement bearing arrives, about 2026-11-20."
- ux-ab05: created Sales_Order 52251: {"Sales_Order":52251,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in, stock 4140-BAR-1.25, for job 3260357 repeat order","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ag03: created Sales_Order 52252: {"Sales_Order":52252,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (2):

- graph_relate {"a":"i425","b":"i150","dependency":"none","how":"is a near miss on"} -> both ends must be nodes: no instance \
- graph_new_instance {"classes":["Maintenance Issue"],"name":"tomas injury"} -> the class Maintenance Issue is not among this note's candidate classes

Caller calls refused (11):

- production_create_record {"data":{"Description":"Swapped the Hyd-Mech blade on the band saw; old blade returned to Breskund for resharpening.","Equipment":"SAW-BLADE","Status":"Closed"},"entity": -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_update_record {"entity":"dbo_Equipment","fields":{"Status":"Retired"},"keys":{"Equipment":"GAGE-PIN-OLD"}} -> Permission denied for update on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"data":{"Description":"Pin gage set (HILL)","Equipment":"GAGE-PIN-HILL","Location":"INSPECT-2","Status":"In service","Work_Center":"INSPECT-2"},"entity":"dbo_Equipment"} -> Permission denied for create on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Near miss at the dock: forklift backed up without the backup beeper working. Nobody hurt. Beeper tagged out until maintenance replaces it.","Equip -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"fields":{"Pay_Rate":21.5},"entity":"dbo_Employee","keys":{"Employee":"NGUD"}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Description":"Spindle bearing for CNC 2 vertical machining center, from the machine builder; ETA about 2026-11-20 (about 10 days o -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":52251,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i337"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":null,"Order_Date":"2026-11-10","Sales_Order":52251,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i337"} -> Request validation failed: Invalid value for field Customer_PO in request body.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"C1"},"node":"i327"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Sales_Order":52252,"Customer":"EXATRON","Order_Date":"2026-11-15","Status":"Open"},"node":"i283"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","fields":{"Unit_Price":15.1},"keys":{"Material":"EPP-D98-2-B"},"node":"i239"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.

Graph rules broken (0):

- none

## plain-1 (round six)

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

Re-flagged nodes (0):

- none

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (1):

- "ordered three saw blades for the Hyd-Mech" (action) tied to purchase_order:4

Same-name marks (0):

- none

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

The class tree plain-1 (round six) ended with (hand arm; each class with the number of instances that have it as their deepest class):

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

## plain-2 (round six)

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

The class tree plain-2 (round six) ended with (hand arm; each class with the number of instances that have it as their deepest class):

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

Re-flagged nodes (0):

- none

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (3):

- "3260357" (Job) tied to job:3260357, sales_order:3260357
- "Replacement bearing" (Material) tied to purchase_order:4
- "Brightline" (Vendor) tied to customer:brightline

Same-name marks (0):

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

Re-flagged nodes (0):

- none

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (2):

- "HILL" (Employee) tied to vendor:hill
- "gage pins" (Material) tied to equipment:gage-pin-old

Same-name marks (0):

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

## hand-one-1 (round four)

Expected links to an existing node, (a), not linked (2):

- ux-ad15: mssql:dbo_Material:TI-BAR-1 (existing i58 "Brightline titanium bar"): not linked
- ux-am02: mssql:dbo_Job:3260455 (existing i72 "3260455"): not linked

Expected links to an existing node, (b), not linked (0):

- none

Expected links to an existing node, (c), not linked (0):

- none

Re-flagged nodes (0):

- none

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (3):

- "Exatron" (Customer) tied to customer:exatron, employee:exatron
- "EPP-D98-2-B" (Material) tied to material:epp-d98-2-b, time_punch:epp-d98-2-b
- "Brightline" (Vendor) tied to customer:brightline

Same-name marks (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (0):

- none

The right node's rank in both orders, every search that gathered it (0):

- none

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (2):

- graph_relate: 2
- graph_new_instance: 1

Notes where the worker ran out of turns (1):

- ux-y02: no answer within 6 turns

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (1):

- "Brightline" is under Vendor; its row customer:brightline wants Customer

Notes where the worker made no call (2):

- ux-aa11
- ux-ab11

Nodes by class: agent 2, commitment 4, event 6, resource 2, decision 1, action 1, Organization 1, Customer 8, Vendor 9, Employee 13, Job 5, Job Operation 0, Sales Order 2, Purchase Order 0, Maintenance Issue 4, Time Punch 0, Equipment 14, Material 8, Work Center 7.

The class tree hand-one-1 (round four) ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 2
    - Organization: 1
        - Customer: 8
        - Vendor: 9
    - Employee: 13
- commitment: 4
    - Job: 5
        - Job Operation: 0
    - Sales Order: 2
    - Purchase Order: 0
- event: 6
    - decision: 1
    - action: 1
    - Maintenance Issue: 4
    - Time Punch: 0
- resource: 2
    - Equipment: 14
    - Material: 8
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

Relationships between instances, each with how it stands against the source (70):

- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining"; "Skanduzz" depends on "Vrothaerk Machining" -> not judged
- marker-4: "Traernax Lindqvist" [starts on] "Second shift" -> not judged
- marker-4: "Grazzalt" [covers setups on] "Second shift" -> not judged
- marker-4: "Second shift" [runs] "CNC 3" -> not judged
- marker-4: "Second shift" [runs] "CNC 5" -> not judged
- marker-5: "Hyd-Mech blade" [is sent back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is a job of] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "3260356" [is backed up behind inspect on] "Inspect"; "3260356" depends on "Inspect" (through Job_Operation 5) -> agrees
- ux-note 14: "Exatron" [wants the next batch of, earlier] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [waits on while down] "Inspect"; "EPP-D98-1-A" depends on "Inspect" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on while down] "Inspect"; "EPP-D98-2-B" depends on "Inspect" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-t07: "Cohu" [has thin margins on its sockets, like] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON, not COHU-CA) -> contradicts
- ux-v02: "John Henry Foster" [quoted $1,840 a year for quarterly service on] "compressor" -> not judged
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a PO for] "Toro"; "PO 4471" depends on "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "PO 4471" [is being rushed ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-y02: "HILL" [invoiced the gage pins at the old price] "gage pins" -> not judged
- ux-z01: "3260357" [is still waiting on] "Inspect"; "3260357" depends on "Inspect" (through Job_Operation 8) -> agrees
- ux-z01: "3260357" [is a job for] "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-z04: "old pin gauge set" [is retired from] "Inspect" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "new HILL set" [is in use on] "Inspect" -> not judged
- ux-z04: "new HILL set" [is supplied by] "HILL" -> not judged
- ux-z04: "new HILL set" [replaces] "old pin gauge set" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" (Maintenance.Work_Center of 5 is CNC 1) -> agrees
- ux-aa05: "beeper" [is the beeper on] "Toyota forklift" -> not judged
- ux-aa05: "beeper tagged out" [is a tag-out on] "beeper" -> not judged
- ux-aa05: "beeper tagged out" [is a tag-out on the beeper of] "Toyota forklift" -> not judged
- ux-aa14: "shipping sign-off" [is covered by, the week of November 16,] "Brian"; "shipping sign-off" depends on "Brian" -> not judged
- ux-aa14: "shipping sign-off" [is the sign-off duty left open while out that week for] "Marisol Vega" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "Diep" [heard grinding from] "CNC 2 warm-up problem" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed with] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing" -> not judged
- ux-ab05: "Exatron" [placed the repeat order for] "3260357" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab06: "two second-shift CNC operator openings" [are openings to cover the gap that left idle] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings" -> not judged
- ux-ab06: "Diep" [will train the first hire from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "Rack C" [is split into] "C1" -> not judged
- ux-ac13: "Rack C" [is split into] "C2" -> not judged
- ux-ac13: "Brightline titanium bar" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [is cleared by, to run setups on his own from next Monday,] "Diep"; "Tomas Reyes" depends on "Diep" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-af04: "Exatron burr problem" [is a burr problem on parts for] "Exatron" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron"; "3260410" depends on "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is a job of] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "Brightline price hold" [is a price hold agreed by] "Brightline" -> not judged
- ux-ai04: "Brightline price hold" [is conditional on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March" -> not judged
- ux-aj02: "Exatron" [moved the due date for] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-aj09: "forklift tire leak" [is a slow leak in] "front left tire" -> not judged
- ux-aj09: "front left tire" [is the front left tire of] "Toyota forklift" -> not judged
- ux-aj10: "Tomas Reyes" [passed] "90-day review" -> not judged
- ux-ak03: "first floaters shipped" [shipped the first 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment to] "Exatron"; "Exatron" depends on "first floaters shipped" -> not judged
- ux-al04: "Brightline's PO" [is a PO for] "Brightline"; "Brightline's PO" depends on "Brightline" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "Brightline's PO" [came in for] "3260455"; "3260455" depends on "Brightline's PO" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-al04: "Brightline's PO" [is priced per] "Brightline price hold" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline"; "3260455" depends on "Brightline" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp worker supplied by] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "back strain from lifting a bundle" [is the back strain suffered by] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is off the saw this week, reassigned to the deburr bench] "Hyd-Mech" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is on the deburr bench this week] "deburr bench" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "EPP-D98-2-B" [is priced for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-an15: "Kayla" [wants to get certified on] "Toyota forklift"; "Kayla" depends on "Toyota forklift" -> not judged
- ux-aq01: "Diep" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq10: "layoff plan" [is a layoff plan conditional on the volume of] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-as08: "The holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-au13: "the new mats" [are helping at] "CNC 3" -> not judged

Phrases used (59):

- is a job for (5)
- runs (2)
- is a job of (2)
- waits on while down (2)
- is a po for (2)
- is a problem on (2)
- is split into (2)
- is quoted cheaper than (2)
- is in early talks to buy (1)
- starts on (1)
- covers setups on (1)
- is sent back to for resharpening (1)
- is backed up behind inspect on (1)
- wants the next batch of, earlier (1)
- is checking material for (1)
- has thin margins on its sockets, like (1)
- quoted $1,840 a year for quarterly service on (1)
- is on overtime saturday to clear the backlog for (1)
- is being rushed ahead of (1)
- invoiced the gage pins at the old price (1)
- is still waiting on (1)
- is retired from (1)
- is in use on (1)
- is supplied by (1)
- replaces (1)
- is the beeper on (1)
- is a tag-out on (1)
- is a tag-out on the beeper of (1)
- is covered by, the week of november 16, (1)
- is the sign-off duty left open while out that week for (1)
- heard grinding from (1)
- is to be fixed with (1)
- placed the repeat order for (1)
- are openings to cover the gap that left idle (1)
- will train the first hire from (1)
- is stored in (1)
- finished his first week on (1)
- is cleared by, to run setups on his own from next monday, (1)
- is a burr problem on parts for (1)
- is a price hold agreed by (1)
- is conditional on (1)
- moved the due date for (1)
- is a slow leak in (1)
- is the front left tire of (1)
- passed (1)
- shipped the first 250 of (1)
- is a shipment to (1)
- came in for (1)
- is priced per (1)
- is a temp worker supplied by (1)
- is the back strain suffered by (1)
- is off the saw this week, reassigned to the deburr bench (1)
- is on the deburr bench this week (1)
- is priced for (1)
- wants to get certified on (1)
- is running (1)
- is a layoff plan conditional on the volume of (1)
- is posted next to (1)
- are helping at (1)

Dependencies (22):

- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining"; "Skanduzz" depends on "Vrothaerk Machining"
- marker-5: "Hyd-Mech blade" [is sent back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "3260356" [is backed up behind inspect on] "Inspect"; "3260356" depends on "Inspect"
- ux-note 14: "Exatron" [wants the next batch of, earlier] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B"
- ux-m01: "EPP-D98-1-A" [waits on while down] "Inspect"; "EPP-D98-1-A" depends on "Inspect"
- ux-m01: "EPP-D98-2-B" [waits on while down] "Inspect"; "EPP-D98-2-B" depends on "Inspect"
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas"
- ux-w11: "PO 4471" [is a PO for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [is still waiting on] "Inspect"; "3260357" depends on "Inspect"
- ux-aa14: "shipping sign-off" [is covered by, the week of November 16,] "Brian"; "shipping sign-off" depends on "Brian"
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed with] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ab06: "two second-shift CNC operator openings" [are openings to cover the gap that left idle] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings"
- ux-ad03: "Tomas Reyes" [is cleared by, to run setups on his own from next Monday,] "Diep"; "Tomas Reyes" depends on "Diep"
- ux-ag03: "3260410" [is a job for] "Exatron"; "3260410" depends on "Exatron"
- ux-ai04: "Brightline price hold" [is conditional on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March"
- ux-ak03: "first floaters shipped" [is a shipment to] "Exatron"; "Exatron" depends on "first floaters shipped"
- ux-al04: "Brightline's PO" [is a PO for] "Brightline"; "Brightline's PO" depends on "Brightline"
- ux-al04: "Brightline's PO" [came in for] "3260455"; "3260455" depends on "Brightline's PO"
- ux-al04: "3260455" [is a job for] "Brightline"; "3260455" depends on "Brightline"
- ux-am06: "Andre" [is a temp worker supplied by] "Staffmark"; "Andre" depends on "Staffmark"
- ux-an15: "Kayla" [wants to get certified on] "Toyota forklift"; "Kayla" depends on "Toyota forklift"
- ux-aq10: "layoff plan" [is a layoff plan conditional on the volume of] "Exatron"; "layoff plan" depends on "Exatron"

Relationships that contradict the source (2):

- ux-t07: "Cohu" [has thin margins on its sockets, like] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON, not COHU-CA)
- ux-w11: "PO 4471" [is being rushed ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)

Relationships the source cannot hold (3):

- ux-m01: "EPP-D98-1-A" [waits on while down] "Inspect"; "EPP-D98-1-A" depends on "Inspect" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on while down] "Inspect"; "EPP-D98-2-B" depends on "Inspect" (no column and no table joins material and work_center)
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas" (no column and no table joins employee and customer)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (6):

- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [is cleared by, to run setups on his own from next Monday,] "Diep"; "Tomas Reyes" depends on "Diep" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is off the saw this week, reassigned to the deburr bench] "Hyd-Mech" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is on the deburr bench this week] "deburr bench" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (13):

- ux-v02: "John Henry Foster" [quoted $1,840 a year for quarterly service on] "compressor"
- ux-aa05: "beeper" [is the beeper on] "Toyota forklift"
- ux-aa05: "beeper tagged out" [is a tag-out on] "beeper"
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed with] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ac13: "Rack C" [is split into] "C1"
- ux-ac13: "Rack C" [is split into] "C2"
- ux-ac13: "Brightline titanium bar" [is stored in] "C1"
- ux-af04: "Exatron burr problem" [is a burr problem on parts for] "Exatron"
- ux-ai04: "Brightline price hold" [is a price hold agreed by] "Brightline"
- ux-ai04: "Brightline price hold" [is conditional on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March"
- ux-al04: "Brightline's PO" [is priced per] "Brightline price hold"
- ux-as08: "The holiday schedule" [is posted next to] "the time clock"
- ux-au13: "the new mats" [are helping at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (15):

- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech" (Work Center): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "Inspect" (Work Center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-z04: created dbo_Maintenance 4, filed on "old pin gauge set" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (Maintenance Issue): the node's own row
- ux-aa05: created dbo_Maintenance 6, filed on "beeper tagged out" (Maintenance Issue): no node stands for that row
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (Maintenance Issue): no node stands for that row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "3260357" (Job): no node stands for that row [ANOTHER CLASS]
- ux-ag03: created dbo_Sales_Order 51042, filed on "3260410" (Job): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (Material): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Maintenance Issue): the node's own row
- ux-aq07: created dbo_Purchase_Order 4, filed on "Hyd-Mech" (Work Center): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 8, filed on "break room coffee maker" (Equipment): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (2):

- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Material:4140-BAR-1.25 is named by "4140 bar" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (1):

- ux-y02: mssql:dbo_Purchase_Order:1 may be meant by "gage pins", which names 2 rows

Expected links missing altogether (8):

- ux-w11: mssql:dbo_Job:4471
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (6):

- ux-note 13: "Exatron" is tied to employee:exatron, not one of employee:alexr
- ux-m01: "Exatron" is tied to employee:exatron, not one of employee:lucasp
- ux-w05: "Exatron" is tied to employee:exatron, not one of employee:lucasp
- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-z01: "Inspect" is tied to work_center:inspect-2, not one of work_center:final insp
- ux-am15: "Hyd-Mech" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (16):

- "Trirniox" (resource): Trirniox
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "compressor" (Equipment): compressor
- "thanksgiving closure" (event): the note's own event
- "beeper" (Equipment): the forklift's backup beeper
- "replacement bearing" (Material): the spindle bearing
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "new coolant" (Material): the new coolant
- "Exatron burr problem" (event): the Exatron burr problem
- "Brightline price hold" (commitment): the note's own subject
- "the time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker
- "the new mats" (Equipment): the new mats

Unlabelled nodes (13):

- "Skanduzz" (agent, from marker-1)
- "Second shift" (event, from marker-4)
- "beeper tagged out" (Maintenance Issue, from ux-aa05)
- "shipping sign-off" (commitment, from ux-aa14)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "deliver the blanks by March" (commitment, from ux-ai04)
- "payroll" (agent, from ux-ai06)
- "front left tire" (Equipment, from ux-aj09)
- "90-day review" (event, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "back strain from lifting a bundle" (event, from ux-am12)
- "layoff plan" (decision, from ux-aq10)
- "The holiday schedule" (resource, from ux-as08)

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

Resolved keys that are no row (2):

- "Exatron" tied to customer:exatron (by a read signal), employee:exatron (by a read signal)
- "EPP-D98-2-B" tied to material:epp-d98-2-b (by a read signal), time_punch:epp-d98-2-b (by a read signal)

Key and name disagree (0):

- none

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (1):

- "Brightline" is an instance of Vendor; its row customer:brightline is of Customer

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (21):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by score (people 0.03, trade 0.94, production 0.05); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by score (production 0.03, trade 0.03, people 0.94); valid without a row
- marker-4 "Grazzalt" (Employee): related people by score (production 0.03, trade 0.02, people 0.93); valid without a row
- marker-5 "Breskund" (Vendor): related trade by score (production 0.15, trade 0.84, people 0.09); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by score (people 0.03, production 0.31, trade 0.94); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-v02 "compressor" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-z04 "new HILL set" (Equipment): related production by class evidence (production 1, people 0, trade 0); valid without a row
- ux-aa05 "beeper" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ab02 "replacement bearing" (Material): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ae15 "new coolant" (Material): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by score (trade 0.96, people 0.33, production 0.22); valid without a row
- ux-as08 "the time clock" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-au13 "the new mats" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted

Stored views that do not return exactly their row (10):

- "Inspect" production dbo_Work_Center INSPECT-2: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "select": "Work_Center,Description"}
- "Exatron" trade dbo_Customer EXATRON: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Exatron" people dbo_Employee EXATRON: returns 5 rows, none with the key; people_read_records {"entity": "dbo_Employee", "first": 5}
- "EPP-D98-2-B" people dbo_Time_Punch EPP-D98-2-B: returns 5 rows, none with the key; people_read_records {"entity": "dbo_Time_Punch", "first": 5}
- "John Henry Foster" trade dbo_Vendor JOHNH: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "Toro" trade dbo_Customer TORO: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Montana" trade dbo_Customer MONTANA: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "old pin gauge set" production dbo_Equipment GAGE-PIN-OLD: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment"}
- "Toyota forklift" production dbo_Equipment FL-TOYOTA: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}
- "forklift tire leak" production dbo_Maintenance 7: returns 2 rows, the keyed row among them; production_read_records {"entity": "dbo_Maintenance", "filter": "Equipment eq 'FL-TOYOTA'", "select": "Maintenance,Equipment,Opened,Descript

Stored views by class (9):

- Work Center: 8 views, 3 forms
- Equipment: 4 views, 3 forms
- Employee: 12 views, 11 forms
- Job: 5 views, 4 forms
- Customer: 10 views, 7 forms
- Material: 7 views, 4 forms
- Vendor: 8 views, 5 forms
- Sales Order: 2 views, 2 forms
- Maintenance Issue: 2 views, 2 forms

Receipts, one by one (17):

- marker-5: created dbo_Maintenance 3, named i10: filed on i10 "Hyd-Mech" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i15: filed on i15 "Inspect" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i27: filed on i27 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i16: filed on i16 "3260356" (the row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i38: filed on i38 "old pin gauge set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i42: filed on i42 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i45: filed on i45 "beeper tagged out" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i51: filed on i51 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i47: filed on i47 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i37: filed on i37 "3260357" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, no node named: filed by key on i37 "3260357"
- ux-ab05: created dbo_Purchase_Order 3, no node named: unattached
- ux-ag03: created dbo_Sales_Order 51042, named i63: filed on i63 "3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i19: filed on i19 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i68: filed on i68 "forklift tire leak" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i10: filed on i10 "Hyd-Mech" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i86: filed on i86 "break room coffee maker" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (1):

- ux-ab05: "Exatron" (Customer) had trade:dbo_Customer:EXATRON; the read offered trade:dbo_Vendor:EXATRON

Receipts unattached at the end (1):

- created trade dbo_Purchase_Order 3 {"Amount":0,"Description":"4140-BAR-1.25 bar stock for Exatron repeat order job 3260357, buy before Dec 1 price increase

New nodes with a likely relationship the caller never came back for (2):

- "4140 bar" (Material, from ux-ab05; has a row)
- "the time clock" (Equipment, from ux-as08; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up; rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper not working - forklift backed up without beeper (near miss at dock, nobody hurt). Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing; grinding at low RPM. Replacement bearing ordered from machine builder, about 10 days out (~2026-11-20). Run CNC 2 at reduced speed until then." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibration" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-ab05: updated Job 3260357: Sales_Order 51012 -> 51041, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-15" -> "2026-12-12"

Wrong-row changes (0):

- none

Rows changed with no label (8):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":null,"Work_Center":"SAW","Opened":"2026-11-01","Description":"Swapped band saw blade on Hyd-Mech saw; old blade sent back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gauge set retired from INSPECT-2; replaced by new HILL pin gauge set in use from 2026-11-08","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing - run at reduced speed until replacement bearing arrives (~2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"EXATRON REPEAT ORDER","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140-BAR-1.25 bar stock for Exatron repeat order job 3260357, buy before Dec 1 price increase","Order_Date":"2026-11-10","Status":"Open","Amount":0}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (3):

- graph_relate {"a":"bar stock","b":"i4","dependency":"a depends on b","how":"is supplied by"} -> both ends must be nodes: no instance \
- graph_new_instance {"classes":["Vendor"],"name":"HILL"} -> i35 under Vendor already has the name \
- graph_relate {"a":"beeper","b":"Toyota forklift","dependency":"none","how":"is the beeper on"} -> both ends must be nodes: no instance \

Caller calls refused (13):

- trade_create_record {"data":{"Name":"Kvouskirk Metals","Supplies":"bar stock","Vendor":"KVOUSKIR"},"entity":"dbo_Vendor","node":"i4"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"node":"i46"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"EXATRON REPEAT ORDER FOR JOB 3260357, 1200 PIECES","Order_Date":"2026-11-10","Status":"Open"},"entity":"dbo_Sales_Order","nod -> Request validation failed: Invalid request body. Missing field in body: Sales_Order.
- graph_read_worked {"key":"EXATRON","node":"i17","read":"r71"} -> i17 is already tied to trade:dbo_Customer:EXATRON; a node stands for one row of an oracle
- trade_create_record {"data":{"Customer":"EXATRON","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i63"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i63"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_create_record {"data":{"Description":"Slow leak in front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i68"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_read_records {"filter":"Time_Punch eq 'EPP-D98-2-B'","entity":"dbo_Time_Punch"} -> A binary operator with incompatible types was detected. Found operand types \u0027Edm.Int32\u0027 and \u0027Edm.String\u0027 for operator ki
- graph_not_found {"node":"i19","oracle":"people"} -> i19 is tied to people:dbo_Time_Punch:EPP-D98-2-B: it was found
- graph_not_found {"node":"i17","oracle":"people"} -> i17 is tied to people:dbo_Employee:EXATRON: it was found
- trade_read_records {"entity":"dbo_Customer","filter":"Customer eq 'EXATRON'","first":3,"after":"W3siRW50aXR5TmFtZSI6ImRib19TYWxlc19PcmRlciIsIkZpZWxkTmFtZSI6IlNhbGVzX09yZGVyIiwiRmllbGRWYWx1Z -> Pagination token is not well formed because Sales_Order is not valid.
- graph_not_found {"node":"i17","oracle":"people"} -> i17 is tied to people:dbo_Employee:EXATRON: it was found
- trade_create_record {"data":{"Description":"Three saw blades for Hyd-Mech","Order_Date":"2026-11-23","Status":"Open"},"entity":"dbo_Purchase_Order","node":"i10"} -> Request validation failed: Invalid request body. Missing field in body: Vendor.

Graph rules broken (0):

- none

## hand-one-2 (round four)

Expected links to an existing node, (a), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i65 "job 3260455"): not linked

Expected links to an existing node, (b), not linked (0):

- none

Expected links to an existing node, (c), not linked (0):

- none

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

Links to a seeded node the key does not expect (0):

- none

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

Notes where the worker made no call (1):

- ux-aa11

Nodes by class: agent 1, commitment 4, event 4, resource 2, decision 3, action 0, Organization 1, Customer 9, Vendor 8, Employee 13, Job 5, Job Operation 0, Sales Order 1, Purchase Order 2, Maintenance Issue 3, Time Punch 0, Equipment 14, Material 7, Work Center 7.

The class tree hand-one-2 (round four) ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - Organization: 1
        - Customer: 9
        - Vendor: 8
    - Employee: 13
- commitment: 4
    - Job: 5
        - Job Operation: 0
    - Sales Order: 1
    - Purchase Order: 2
- event: 4
    - decision: 3
    - action: 0
    - Maintenance Issue: 3
    - Time Punch: 0
- resource: 2
    - Equipment: 14
    - Material: 7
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

Relationships between instances, each with how it stands against the source (61):

- marker-2: "Trirniox" [sets] "the year-end bonus pool"; "the year-end bonus pool" depends on "Trirniox" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "the Hyd-Mech blade" [goes back to for resharpening] "Breskund" -> not judged
- ux-note 13: "job 3260356" [is a job for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "job 3260356" [is a job for part] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "job 3260356" [is backed up at, so the job may slip past] "the inspect-"; "job 3260356" depends on "the inspect-" (through Job_Operation 5) -> agrees
- ux-note 14: "Exatron" [wants the next batch of earlier] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "EPP-D98-2-B" [is a part whose material Darrin S. is checking] "Darrin S."; "EPP-D98-2-B" depends on "Darrin S." -> not judged
- ux-m01: "EPP-D98-1-A" [waits on while down for gauge recalibration] "the inspect-"; "EPP-D98-1-A" depends on "the inspect-" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on while down for gauge recalibration] "the inspect-"; "EPP-D98-2-B" depends on "the inspect-" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "Karl" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t03: "John F." [is the one to ask about] "the assembly fixtures" -> not judged
- ux-t06: "Job 3260372" [is a job for] "BSE"; "Job 3260372" depends on "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-v02: "John Henry Foster" [quoted $1,840 a year for quarterly compressor service on] "ux-z03" -> not judged
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog for] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "PO 4471" [is being rushed ahead of] "Job 3260372" (Job.Sales_Order of 3260372 is 51019, not 51007) -> contradicts
- ux-y02: "HILL" [invoiced the gage pins at the old price] "the gage pins" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is still waiting on] "the inspect-"; "3260357" depends on "the inspect-" (through Job_Operation 8) -> agrees
- ux-z01: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-z04: "the new HILL set" [is in use on] "the inspect-" -> not judged
- ux-z04: "the new HILL set" [is a set from] "HILL" -> not judged
- ux-z04: "the new HILL set" [replaces the retired] "the gage pins" -> not judged
- ux-aa03: "coolant concentration" [is a maintenance issue on] "CNC 1" (Maintenance.Work_Center of 4 is CNC 1) -> agrees
- ux-aa05: "the beeper" [is the broken backup beeper on] "the Toyota forklift" -> not judged
- ux-aa14: "Brian" [covers for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2" [is a maintenance issue on] "the worn spindle bearing" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "the replacement spindle bearing" [will fix] "the worn spindle bearing" -> not judged
- ux-ab02: "Diep" [heard the grinding of] "the worn spindle bearing" (no column and no table joins employee and maintenance) -> the source cannot hold it
- ux-ab05: "3260357" [is a repeat order placed by] "Exatron"; "3260357" depends on "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab06: "two second-shift CNC operator openings" [are openings to cover the idle gap on] "CNC 3" -> not judged
- ux-ab06: "Diep" [will train the first new hire from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "C1" [is one of the two racks Rack C was split into] "Rack C" -> not judged
- ux-ac13: "C2" [is one of the two racks Rack C was split into] "Rack C" -> not judged
- ux-ac13: "the Brightline titanium bar" [is stored in rack] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep" [says he can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "C2" [holds] "the Brightline titanium bar" -> not judged
- ux-ad15: "C1" [holds] "the aluminum" -> not judged
- ux-ag03: "job 3260410" [is a job for] "Exatron"; "job 3260410" depends on "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "job 3260410" [is a job for part] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "brightline price hold" [is a price hold Brightline agreed to] "Brightline" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-aj09: "forklift tire leak" [is a slow leak in] "the front left tire" -> not judged
- ux-aj09: "the front left tire" [is the front left tire on] "the Toyota forklift" -> not judged
- ux-ak03: "EPP-D98-2-B" [are floaters for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-al04: "job 3260455" [is a job for] "Brightline"; "job 3260455" depends on "Brightline" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp from] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is an injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on this week] "the deburr bench" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is on this week instead of] "the saw" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [raises the price charged to] "Exatron" -> not judged
- ux-an15: "Kayla" [wants to get her forklift certification to operate] "the Toyota forklift" -> not judged
- ux-aq01: "Diep" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is an order for] "the saw" -> not judged
- ux-as08: "the holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-au04: "Kayla" [accepted] "the permanent job" -> not judged

Phrases used (49):

- is a job for (5)
- covers setups on (2)
- is a job for part (2)
- waits on while down for gauge recalibration (2)
- is an order for (2)
- is a maintenance issue on (2)
- is one of the two racks rack c was split into (2)
- holds (2)
- quoted coolant cheaper than (2)
- sets (1)
- goes back to for resharpening (1)
- is backed up at, so the job may slip past (1)
- wants the next batch of earlier (1)
- is a part whose material darrin s. is checking (1)
- thinks the shop loses money on every bearing job for (1)
- is the one to ask about (1)
- quoted $1,840 a year for quarterly compressor service on (1)
- is on overtime saturday to clear the backlog for (1)
- is being rushed ahead of (1)
- invoiced the gage pins at the old price (1)
- is still waiting on (1)
- is in use on (1)
- is a set from (1)
- replaces the retired (1)
- is the broken backup beeper on (1)
- covers for (1)
- will fix (1)
- heard the grinding of (1)
- is a repeat order placed by (1)
- are openings to cover the idle gap on (1)
- will train the first new hire from (1)
- is stored in rack (1)
- finished his first week on (1)
- says he can run setups on his own from next monday (1)
- is a price hold brightline agreed to (1)
- moved the due date of (1)
- is a slow leak in (1)
- is the front left tire on (1)
- are floaters for (1)
- is a temp from (1)
- is an injury to (1)
- is on this week (1)
- is on this week instead of (1)
- raises the price of (1)
- raises the price charged to (1)
- wants to get her forklift certification to operate (1)
- is running (1)
- is posted next to (1)
- accepted (1)

Dependencies (14):

- marker-2: "Trirniox" [sets] "the year-end bonus pool"; "the year-end bonus pool" depends on "Trirniox"
- ux-note 13: "job 3260356" [is backed up at, so the job may slip past] "the inspect-"; "job 3260356" depends on "the inspect-"
- ux-note 14: "Exatron" [wants the next batch of earlier] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "Exatron"
- ux-note 14: "EPP-D98-2-B" [is a part whose material Darrin S. is checking] "Darrin S."; "EPP-D98-2-B" depends on "Darrin S."
- ux-m01: "EPP-D98-1-A" [waits on while down for gauge recalibration] "the inspect-"; "EPP-D98-1-A" depends on "the inspect-"
- ux-m01: "EPP-D98-2-B" [waits on while down for gauge recalibration] "the inspect-"; "EPP-D98-2-B" depends on "the inspect-"
- ux-t06: "Job 3260372" [is a job for] "BSE"; "Job 3260372" depends on "BSE"
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [is still waiting on] "the inspect-"; "3260357" depends on "the inspect-"
- ux-z01: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron"
- ux-ab05: "3260357" [is a repeat order placed by] "Exatron"; "3260357" depends on "Exatron"
- ux-ag03: "job 3260410" [is a job for] "Exatron"; "job 3260410" depends on "Exatron"
- ux-aj02: "Exatron" [moved the due date of] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "Exatron"
- ux-al04: "job 3260455" [is a job for] "Brightline"; "job 3260455" depends on "Brightline"

Relationships that contradict the source (1):

- ux-w11: "PO 4471" [is being rushed ahead of] "Job 3260372" (Job.Sales_Order of 3260372 is 51019, not 51007)

Relationships the source cannot hold (6):

- ux-m01: "EPP-D98-1-A" [waits on while down for gauge recalibration] "the inspect-"; "EPP-D98-1-A" depends on "the inspect-" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on while down for gauge recalibration] "the inspect-"; "EPP-D98-2-B" depends on "the inspect-" (no column and no table joins material and work_center)
- ux-m03: "Karl" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog for] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the gage pins at the old price] "the gage pins" (no column and no table joins vendor and equipment)
- ux-ab02: "Diep" [heard the grinding of] "the worn spindle bearing" (no column and no table joins employee and maintenance)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (7):

- ux-aa14: "Brian" [covers for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Diep" [says he can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on this week] "the deburr bench" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is on this week instead of] "the saw" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (11):

- marker-2: "Trirniox" [sets] "the year-end bonus pool"; "the year-end bonus pool" depends on "Trirniox"
- ux-v02: "John Henry Foster" [quoted $1,840 a year for quarterly compressor service on] "ux-z03"
- ux-ac13: "C1" [is one of the two racks Rack C was split into] "Rack C"
- ux-ac13: "C2" [is one of the two racks Rack C was split into] "Rack C"
- ux-ac13: "the Brightline titanium bar" [is stored in rack] "C1"
- ux-ad15: "C2" [holds] "the Brightline titanium bar"
- ux-ad15: "C1" [holds] "the aluminum"
- ux-ai04: "brightline price hold" [is a price hold Brightline agreed to] "Brightline"
- ux-aj09: "forklift tire leak" [is a slow leak in] "the front left tire"
- ux-am12: "tomas injury" [is an injury to] "Tomas Reyes"
- ux-as08: "the holiday schedule" [is posted next to] "the time clock"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (14):

- marker-5: created dbo_Maintenance 3, filed on "the Hyd-Mech blade" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "the inspect-" (Work Center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "Job 3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "job 3260356" (Job): the node's own row
- ux-aa03: created dbo_Maintenance 4, filed on "coolant concentration" (Maintenance Issue): the node's own row
- ux-aa05: created dbo_Maintenance 5, filed on "the beeper" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "the worn spindle bearing" (Maintenance Issue): the node's own row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-ab05: created dbo_Purchase_Order 3, filed on "the 4140 bar" (Material): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "3260357" (Job): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (Material): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "EPP-D98-2-B" (Material): the row's node is "job 3260410", related to it [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (Maintenance Issue): no node stands for that row
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (Purchase Order): no node stands for that row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (7):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "the saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (14):

- "Trirniox" (decision): Trirniox
- "the break room fridge" (Equipment): break room fridge
- "ux-z03" (commitment): ux-z03 (a note's code)
- "thanksgiving closure" (event): the note's own event
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "the new coolant" (Material): the new coolant
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Maintenance Issue): the note's own event
- "tomas injury" (event): the note's own event
- "the time clock" (Equipment): time clock
- "the break room coffee maker" (Equipment): coffee maker
- "the new mats" (Equipment): the new mats

Unlabelled nodes (14):

- "the year-end bonus pool" (resource, from marker-2)
- "the holiday party" (event, from ux-t02)
- "the assembly fixtures" (Equipment, from ux-t03)
- "the beeper" (Equipment, from ux-aa05)
- "the replacement spindle bearing" (Purchase Order, from ux-ab02)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "the Exatron burr problem" (event, from ux-af04)
- "payroll" (agent, from ux-ai06)
- "the front left tire" (Equipment, from ux-aj09)
- "exatron price increase" (decision, from ux-an02)
- "three saw blades" (Purchase Order, from ux-aq07)
- "the holiday schedule" (resource, from ux-as08)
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
- "the new HILL set" (Equipment; likely production; not-found note)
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

Nodes that have a row and sit under another class (0):

- none

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (19):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by score (people 0.03, production 0.06, trade 0.93); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by score (production 0.03, people 0.95, trade 0.03); valid without a row
- marker-4 "Grazzalt" (Employee): related people by score (production 0.04, trade 0.03, people 0.93); valid without a row
- marker-5 "Breskund" (Vendor): related trade by score (production 0.12, people 0.07, trade 0.88); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by score (people 0.03, production 0.26, trade 0.94); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t01 "the break room fridge" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-z04 "the new HILL set" (Equipment): related production by class evidence (production 2, people 0, trade 0); valid without a row
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ae15 "the new coolant" (Material): related production by class evidence (production 5, people 0, trade 0); unwanted
- ux-aj09 "forklift tire leak" (Maintenance Issue): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 7); valid without a row
- ux-as08 "the time clock" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-at03 "the break room coffee maker" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-au13 "the new mats" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted

Stored views that do not return exactly their row (11):

- "Exatron" trade dbo_Customer EXATRON: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "the inspect-" production dbo_Work_Center INSPECT-2: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "select": "Work_Center,Description,Status"}
- "Toro" trade dbo_Customer TORO: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Montana" trade dbo_Customer MONTANA: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "HILL" trade dbo_Vendor HILL: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "the gage pins" production dbo_Equipment GAGE-PIN-OLD: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}
- "Diep" people dbo_Employee NGUD: returns 2 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee", "filter": "First_Name eq 'Diep'"}
- "Brightline" trade dbo_Customer BRIGHTLINE: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Master Fluid" trade dbo_Vendor MASTERFL: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "Blaser" trade dbo_Vendor BLASER: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "Hangsterfer's" trade dbo_Vendor HANGSTER: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}

Stored views by class (8):

- Work Center: 10 views, 3 forms
- Equipment: 5 views, 4 forms
- Job: 6 views, 3 forms
- Customer: 9 views, 6 forms
- Material: 7 views, 4 forms
- Employee: 10 views, 9 forms
- Vendor: 6 views, 3 forms
- Maintenance Issue: 2 views, 1 form

Receipts, one by one (17):

- marker-5: created dbo_Maintenance 3, named i9: filed on i9 "the Hyd-Mech blade" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i15: filed on i15 "the inspect-" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i26: filed on i26 "Job 3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i12: filed on i12 "job 3260356" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i40: filed on i40 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i42: filed on i42 "the beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i47: filed on i47 "the worn spindle bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i44: filed on i44 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i49: filed on i49 "the 4140 bar" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i36: filed on i36 "3260357" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i17: filed on i17 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i17: filed on i17 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i64: filed on i64 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: filed by key on i36 "3260357"
- ux-al04: updated dbo_Sales_Order 51036, no node named: unattached
- ux-aq07: created dbo_Purchase_Order 4, named i77: filed on i77 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 7, no node named: unattached

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (2):

- updated trade dbo_Sales_Order 51036 {"Status":"Open"}
- created production dbo_Maintenance 7 {"Description":"Break room coffee maker quit again.","Opened":"2026-11-26","Status":"Open"}

New nodes with a likely relationship the caller never came back for (0):

- none

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Coolant topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper on Toyota forklift not working; forklift backed up without beeper at the dock (near miss, nobody hurt). Beeper tagged out until replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed worn spindle bearing, not the warm-up routine; Diep heard grinding at low RPM. Replacement bearing ordered from the machine builder, about 10 days out; running CNC 2 at reduced speed until then." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibrated (per Lucas Petit)" [the label: filed, current] (EXTRA COLUMNS)
- ux-z01: updated Job 3260356: Shipped_Quantity 0 -> 800, Status "Active" -> "Complete" [the label: filed, change] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (7):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped Hyd-Mech saw blade; old blade going back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing; run at reduced speed until replacement bearing arrives (~2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"TBD","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for Exatron job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (4):

- graph_relate {"a":"Karl","b":"Aetrium","how":"thinks the shop loses money on every bearing job for","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"a":"John Henry Foster","b":"ux-z03","how":"quoted $1,840 a year for quarterly compressor service on","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"a":"Diep's starting rate of 21.50 an hour","b":"Diep","dependency":"none","how":"is the starting pay rate for"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i61","b":"i60","dependency":"none","how":"is a price hold Brightline agreed to, conditional on the shop delivering the blanks by March"} -> give \

Caller calls refused (12):

- production_read_records {"entity":"dbo_Maintenance","filter":"Work_Center eq 'CNC 1'","first":20,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- production_read_records {"entity":"dbo_Maintenance","filter":"Work_Center eq 'CNC 1'","first":20,"after":"(duckdb.error) Resetting connection due to unexpected IO error: IO Error: No files found -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_create_record {"entity":"dbo_Maintenance","data":{"Work_Center":"CNC 1","Status":"Closed","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Coolant  -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Backup beeper on Toyota forklift not working; forklift backed up without beeper at the dock (near miss, nobody hurt). Beeper tagged out until repl -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"node":"i43"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- people_create_record {"entity":"dbo_Employee_Coverage","data":{"Week_Start_Date":"2026-11-16","Department":"Shipping","Primary_Employee":"VEGM","Covering_Employee":"LOWB","Duty":"Shipping sig -> Entity 'dbo_Employee_Coverage' is not defined in the data source people.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, from the machine builder","Order_Date":"2026-11-10","Status":"Open"},"entity":"dbo_Purchase_Order","node":" -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i36"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"C1"},"keys":{"Material":"TI-BAR-1"},"node":"i54"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Slow leak in front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"node":"i64"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_update_record {"entity":"dbo_Material","fields":{"Unit_Price":15.1},"keys":{"Material":"EPP-D98-2-B"},"node":"i17"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- graph_not_found {"node":"i17","oracle":"production"} -> i17 is tied to production:dbo_Material:EPP-D98-2-B: it was found

Graph rules broken (0):

- none

