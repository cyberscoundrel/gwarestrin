# The seventh round: the closing ingestion run

## Round seven's measures

| | outline-2-hb | outline-2-nh | outline-3-hb | outline-3-nh | ingest-1-hb | ingest-1-nh | closing-1 | closing-2 | seeded-on-1 | seeded-on-2 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Arm; nodes seeded | plain; 46 | plain; 46 | plain; 47 | plain; 47 | plain; 47 | plain; 47 | plain; 0 | plain; 0 | plain; 410 | plain; 410 |
| **1.** Expected links made, of 82 (the five name-only ones counted) | 74 | 67 | 71 | 64 | 74 | 66 | 61 | 70 | 77 | 73 |
| Expected links made by key or by the name labels, of 82 | 74 | 76 | 71 | 72 | 74 | 75 | 70 | 71 | 77 | 73 |
| Caller's graph calls a note; its seconds a note, mean | 1.3; 22.6 (15) | 0; 13.4 (7.6) | 1.7; 26.7 (16.9) | 0; 20.1 (11.1) | 1.4; 20.9 (14.5) | 0; 11.7 (7.4) | 1.5; 22 (17.5) | 1.4; 21.5 (14.9) | 1.7; 27.7 (18.3) | 1.5; 30.4 (16.4) |
| Pre-built nodes (explored, or seeded) | 46 | 46 | 47 | 47 | 47 | 47 | 0 | 0 | 410 | 410 |
| Links to a wrong row (of them to a seeded node) | 2 (2) | 2 (2) | 1 (1) | 1 (1) | 2 (2) | 2 (2) | 2 (0) | 2 (0) | 3 (3) | 2 (2) |
| Links to a seeded node the key does not expect for the note (of them in a table the note expects) | 23 (2) | 19 (2) | 20 (1) | 17 (1) | 22 (2) | 23 (2) | 0 (0) | 0 (0) | 24 (3) | 19 (2) |
| Duplicates (a worker's node for a row an older node stands for; of them of a seeded node) | 0 (0) | 0 (0) | 2 (2) | 0 (0) | 0 (0) | 0 (0) | 1 (0) | 0 (0) | 2 (2) | 2 (2) |
| Nodes the worker made; unwanted (by ruling); unlabelled | 55; 16; 19 | 61; 17; 25 | 72; 16; 33 | 65; 15; 32 | 47; 17; 12 | 47; 11; 17 | 90; 14; 17 | 94; 17; 22 | 50; 18; 15 | 51; 16; 18 |
| **2.** Expected links to an existing node, (a) in context (an example; for full and round four, the candidate list): links; linked / a new node instead / neither | 14; 13 / 0 / 1 | 17; 17 / 0 / 0 | 17; 15 / 0 / 2 | 17; 17 / 0 / 0 | 18; 15 / 0 / 3 | 17; 16 / 0 / 1 | 14; 12 / 0 / 2 | 15; 15 / 0 / 0 | 14; 13 / 0 / 1 | 14; 13 / 0 / 1 |
| **2.** Expected links to an existing node, (b) returned by a search or a list: links; linked / a new node instead / neither | 53; 49 / 0 / 4 | 49; 47 / 0 / 2 | 48; 44 / 0 / 4 | 46; 42 / 0 / 4 | 49; 47 / 0 / 2 | 48; 45 / 0 / 3 | 16; 15 / 0 / 1 | 17; 15 / 0 / 2 | 63; 58 / 1 / 4 | 63; 54 / 1 / 8 |
| **2.** Expected links to an existing node, (c) never shown: links; linked / a new node instead / neither | 1; 0 / 0 / 1 | 2; 0 / 0 / 2 | 3; 0 / 0 / 3 | 5; 2 / 0 / 3 | 1; 0 / 0 / 1 | 3; 2 / 0 / 1 | 2; 1 / 0 / 1 | 2; 1 / 0 / 1 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 |
| Searches that gathered the right node (its first 30 by code) | 61 | 57 | 60 | 59 | 68 | 54 | 22 | 26 | 86 | 84 |
| plain order: first / top 3 / top 10 / left out of the 10 | 55 / 60 / 61 / 0 | 49 / 54 / 57 / 0 | 53 / 58 / 60 / 0 | 53 / 57 / 59 / 0 | 60 / 65 / 68 / 0 | 50 / 54 / 54 / 0 | 21 / 22 / 22 / 0 | 25 / 25 / 26 / 0 | 67 / 79 / 86 / 0 | 63 / 77 / 84 / 0 |
| jev order: first / top 3 / top 10 / left out of the 10 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 |
| **3.** graph_search_instances a note: median; largest; notes with none; in all | 2; 7; 1; 185 | 2; 6; 0; 184 | 2; 9; 1; 178 | 3; 6; 1; 193 | 2; 8; 1; 187 | 2; 5; 2; 168 | 2; 6; 1; 169 | 3; 7; 1; 199 | 3; 8; 1; 212 | 3; 11; 0; 208 |
| **3.** graph_list_instances a note: median; largest; notes with none; in all | 0; 3; 48; 27 | 0; 2; 45; 25 | 0; 3; 43; 35 | 0; 3; 44; 31 | 0; 3; 41; 34 | 0; 4; 43; 34 | 0; 4; 40; 36 | 0; 4; 43; 39 | 0; 4; 56; 21 | 0; 6; 56; 26 |
| **3.** graph_get_instance a note: median; largest; notes with none; in all | 0; 4; 54; 25 | 0; 4; 59; 14 | 0; 3; 56; 20 | 0; 4; 52; 26 | 0; 2; 54; 16 | 0; 6; 57; 20 | 0; 4; 58; 21 | 0; 4; 51; 24 | 0; 5; 47; 42 | 0; 6; 47; 40 |
| Notes with none of the three calls | 1 | 0 | 1 | 1 | 1 | 2 | 1 | 1 | 1 | 0 |
| New nodes made with no search for that name before it | 2 of 55 | 5 of 61 | 5 of 72 | 2 of 65 | 1 of 47 | 2 of 47 | 4 of 90 | 2 of 94 | 3 of 50 | 3 of 51 |
| **4.** Pool a note: median; largest | 69; 100 | 72; 105 | 78; 116 | 74; 111 | 63; 90 | 65; 91 | 49; 88 | 51; 93 | 422; 451 | 419; 451 |
| Pool, median by thirds | 58 / 69 / 88 | 60 / 72 / 93 | 63 / 78 / 102 | 58 / 73 / 98 | 57 / 64 / 79 | 58 / 65 / 79 | 22 / 47 / 75 | 26 / 51 / 82 | 420 / 427 / 440 | 419 / 423 / 366 |
| Example instances shown a note: median; largest | 10; 10 | 10; 10 | 10; 10 | 10; 10 | 8; 10 | 8; 10 | 9; 10 | 10; 10 | 10; 10 | 10; 10 |
| Worker's first message, characters, median by thirds | 4548 / 4610 / 4251 | 4573 / 4464 / 4363 | 4986 / 4628 / 4058 | 5016 / 4798 / 4304 | 4358 / 3922 / 3825 | 4367 / 3788 / 3899 | 3789 / 3562 / 3831 | 3942 / 3881 / 3629 | 3673 / 3835 / 3534 | 3902 / 3878 / 4258 |
| Worker turns a note: median; largest | 4; 12 | 4; 8 | 4; 7 | 4; 8 | 4; 10 | 4; 7 | 4; 9 | 5; 9 | 4; 9 | 4; 12 |
| Worker turns, median by thirds | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 5 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 5 / 4 / 4 | 5 / 5 / 5 | 4 / 4 / 4 | 4 / 4 / 4 |
| Worker input tokens a note, summed over its requests: median; largest | 13000; 34737 | 13122; 28158 | 13790; 28660 | 13494; 35871 | 12667; 35131 | 12482; 27783 | 12305; 33044 | 13181; 33215 | 13136; 35856 | 12826; 61548 |
| the same, median by thirds | 13250 / 13277 / 11650 | 13473 / 13131 / 12807 | 14126 / 13482 / 13936 | 13080 / 17164 / 12476 | 14198 / 12714 / 11877 | 12279 / 13075 / 11559 | 12520 / 13012 / 11519 | 13181 / 13000 / 13745 | 11163 / 13338 / 13322 | 11873 / 12660 / 13179 |
| Largest single worker request a note, input tokens: median; largest | 3468; 5226 | 3428; 4522 | 3563; 4953 | 3622; 5155 | 3426; 4463 | 3291; 5091 | 3098; 4092 | 3141; 5097 | 3406; 5680 | 3427; 6506 |
| the same, median by thirds | 3464 / 3635 / 3322 | 3421 / 3534 / 3419 | 3678 / 3584 / 3351 | 3454 / 3753 / 3496 | 3519 / 3483 / 3281 | 3323 / 3524 / 3200 | 3071 / 3113 / 3098 | 3212 / 3248 / 2952 | 3434 / 3611 / 3153 | 3320 / 3556 / 3415 |
| Seconds a note, descent: mean (median) | 0.8 (0.8) | 0.8 (0.8) | 0.9 (0.9) | 0.9 (0.9) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 24.7 (19.5) | 22.5 (15.3) | 28.8 (14.5) | 21.9 (17.4) | 17.6 (11.9) | 18.5 (11.8) | 24.4 (15.9) | 24.7 (15.6) | 22 (17.4) | 21.8 (16.5) |
| Seconds a note, flagging: mean (median) | 0.1 (0) | 0.2 (0) | 0.1 (0) | 0.2 (0.3) | 0.1 (0) | 0.1 (0) | 0.2 (0) | 0.2 (0) | 0.1 (0) | 0.1 (0) |
| Seconds a note, caller: mean (median) | 22.6 (15) | 13.4 (7.6) | 26.7 (16.9) | 20.1 (11.1) | 20.9 (14.5) | 11.7 (7.4) | 22 (17.5) | 21.5 (14.9) | 27.7 (18.3) | 30.4 (16.4) |
| Seconds a note, whole note: mean (median) | 48.3 (41.4) | 36.9 (27) | 56.6 (46.4) | 43.1 (31.2) | 39.4 (28.3) | 31 (20.4) | 47.3 (39.7) | 47.1 (35.6) | 50.6 (38.9) | 53 (42.4) |
| Seconds a note, Jev ranking (inside the worker's): mean (median) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Seconds a note, the worker without the ranking: mean (median) | 24.7 (19.5) | 22.5 (15.3) | 28.8 (14.5) | 21.9 (17.4) | 17.6 (11.9) | 18.5 (11.8) | 24.4 (15.9) | 24.7 (15.6) | 22 (17.4) | 21.8 (16.5) |
| Jev ranking calls a note; searches whose ranking failed | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker requests that failed (for length or otherwise) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **5.** New nodes with a row: right oracle / a wrong one only / none | 8 / 0 / 1 of 9 | 8 / 0 / 0 of 8 | 11 / 0 / 1 of 12 | 7 / 0 / 0 of 7 | 8 / 0 / 0 of 8 | 8 / 0 / 0 of 8 | 48 / 0 / 1 of 49 | 43 / 0 / 1 of 44 | 6 / 0 / 0 of 6 | 6 / 0 / 0 of 6 |
| **6.** Worker calls refused by code; malformed; out of turns | 7; 0; 0 | 4; 0; 0 | 3; 0; 0 | 2; 1; 0 | 5; 0; 0 | 1; 0; 0 | 2; 0; 0 | 7; 0; 0 | 2; 0; 0 | 2; 0; 1 |
| Notes where the worker made no call | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Spend: Jev reported (of it the ranking); GLM at list price | $0.0232 ($0); $0.1592 | $0.0239 ($0); $0.1181 | $0.026 ($0); $0.1689 | $0.0262 ($0); $0.1383 | $0.0206 ($0); $0.1461 | $0.0202 ($0); $0.111 | $0.0211 ($0); $0.1589 | $0.0214 ($0); $0.1596 | $0.0198 ($0); $0.1674 | $0.0199 ($0); $0.1684 |
| **B.** Re-flagged (matched, no oracle): scored; got a flag; with a row: right / wrong | 1; 1; 1 / 0 of 1 | 1; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 2; 0; 0 / 0 of 0 | 1; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 1; 0; 0 / 0 of 0 |
| Worker's nodes with a row still unflagged at the end | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| **C.** Relationships listed in the reply a note: median; largest; notes with one | 2; 8; 50 | 2; 12; 50 | 2; 10; 49 | 2; 10; 49 | 2; 10; 44 | 2; 10; 43 | 2; 6; 45 | 2; 10; 48 | 2; 8; 47 | 2; 8; 47 |
| Caller: source rows changed; receipts posted; reads handed back | 18; 18; 63 | 18; 18; 0 | 18; 18; 71 | 17; 18; 0 | 16; 16; 66 | 20; 20; 0 | 20; 20; 60 | 18; 18; 69 | 21; 21; 81 | 15; 15; 70 |
| Caller calls refused: on the sources; on the graph | 14; 2 | 14; 0 | 23; 2 | 25; 0 | 16; 2 | 10; 0 | 15; 13 | 10; 5 | 13; 1 | 13; 0 |
| Caller tool calls; GLM calls a note for the caller | 367; 4.2 | 192; 2.9 | 432; 4.4 | 268; 3.4 | 364; 4 | 200; 2.9 | 414; 4.6 | 388; 4.2 | 418; 4.2 | 379; 4 |
| **D.** Hand-backs refused by the key check; judged right | 0; 0 | 0; 0 | 1; 1 | 0; 0 | 0; 0 | 0; 0 | 13; 0 | 1; 1 | 0; 0 | 0; 0 |
| Worker's nodes tied to a key that is no row or a row of another class; wrong-row links from them | 5; 0 | 0; 0 | 10; 0 | 0; 0 | 8; 0 | 0; 0 | 4; 0 | 1; 0 | 0; 0 | 0; 0 |
| **E.** Same name: links marked; settled (moved); settled to the expected row; unsettled with the right link | 0; 0 (0); 0; 0 | - | 12; 12 (0); 9; 0 | - | 5; 5 (0); 5; 0 | - | 0; 0 (0); 0; 0 | 0; 0 (0); 0; 0 | 11; 9 (1); 9; 1 | 9; 8 (0); 8; 1 |
| Diep (NGUD) expected links: right / to the other Diep Nguyen (NGDT), of | 4 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 5 / 0 of 6 | 6 / 0 of 6 | 4 / 0 of 6 | 6 / 0 of 6 | 6 / 1 of 6 | 6 / 0 of 6 |

## Round four's measures, counted the same way

| | outline-2-hb | outline-2-nh | outline-3-hb | outline-3-nh | ingest-1-hb | ingest-1-nh | closing-1 | closing-2 | seeded-on-1 | seeded-on-2 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Tree; evidence rule applied | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | hand; one | hand; one | hand; one | hand; one |
| Expected links made, of 82 | 74 | 67 | 71 | 64 | 74 | 66 | 61 | 70 | 77 | 73 |
| of them the name-only expectations met, of the five | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 |
| Links to a wrong row; two nodes for one row | 2; 0 | 2; 0 | 1; 0 | 1; 0 | 2; 0 | 2; 0 | 2; 1 | 2; 0 | 3; 0 | 2; 0 |
| Nodes made; unwanted; unlabelled | 55; 16; 19 | 61; 17; 25 | 72; 16; 33 | 65; 15; 32 | 47; 17; 12 | 47; 11; 17 | 90; 15; 17 | 94; 17; 22 | 50; 18; 15 | 51; 16; 18 |
| New nodes with a row: flagged to the right oracle / to a wrong one only / to none | 8 / 0 / 1 of 9 | 8 / 0 / 0 of 8 | 11 / 0 / 1 of 12 | 7 / 0 / 0 of 7 | 8 / 0 / 0 of 8 | 8 / 0 / 0 of 8 | 48 / 0 / 1 of 49 | 43 / 0 / 1 of 44 | 6 / 0 / 0 of 6 | 6 / 0 / 0 of 6 |
| the same, decided by class evidence | 0 / 0 / 0 | 0 / 0 / 0 | 1 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 37 / 0 / 0 | 33 / 0 / 0 | 6 / 0 / 0 | 6 / 0 / 0 |
| the same, decided by the score | 1 / 0 / 1 | 1 / 0 / 0 | 1 / 0 / 1 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 11 / 0 / 1 | 10 / 0 / 1 | 0 / 0 / 0 | 0 / 0 / 0 |
| Wrong-oracle relationships on those nodes; right with a wrong one too | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Jev scoring calls a note the applied setting needed; made in all (the rest are for the other setting) | 1; 1 | 1.5; 1.5 | 1.5; 1.5 | 1.6; 1.6 | 1; 1 | 0.9; 0.9 | 1.8; 1.8 | 2; 2 | 1; 1 | 1.1; 1.1 |
| Paired: new nodes; class evidence pointing to more than one oracle; where the two settings differ | 55; 0; 0 | 61; 0; 0 | 72; 0; 0 | 65; 0; 0 | 47; 0; 0 | 47; 0; 0 | 90; 0; 0 | 94; 0; 0 | 50; 0; 0 | 51; 0; 0 |
| Paired, nodes with a row: exactly right under r3 / under one | 8 / 8 of 9 | 8 / 8 of 8 | 11 / 11 of 12 | 7 / 7 of 7 | 8 / 8 of 8 | 8 / 8 of 8 | 48 / 48 of 49 | 43 / 43 of 44 | 6 / 6 of 6 | 6 / 6 of 6 |
| Paired, nodes with a row where they differ: only r3 right / only one right / neither | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 |
| Nodes with a row under an accepted class | 20 of 55 | 20 of 54 | 0 of 57 | 0 of 54 | 0 of 55 | 0 of 55 | 44 of 49 | 43 of 44 | 414 of 414 | 414 of 414 |
| Nodes sitting at a root: all nodes; nodes with a row | 8 of 101; 0 of 55 | 9 of 107; 0 of 54 | 9 of 117; 0 of 57 | 7 of 112; 0 of 54 | 16 of 94; 0 of 55 | 11 of 94; 0 of 55 | 15 of 90; 1 of 49 | 14 of 94; 0 of 44 | 11 of 458; 0 of 414 | 15 of 459; 0 of 414 |
| Classes a node; nodes with more than one class | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 |
| Candidate classes shown a note: median; largest | 15; 22 | 15; 22 | 17; 24 | 16; 24 | 11; 20 | 11; 19 | 13; 18 | 13; 18 | 13; 18 | 13; 18 |
| Candidate instances shown a note: median; largest | 69; 100 | 72; 105 | 78; 116 | 74; 111 | 63; 90 | 65; 91 | 49; 88 | 51; 93 | 422; 451 | 419; 451 |
| Candidate instances, median in the first / middle / last third of the notes | 58 / 69 / 88 | 60 / 72 / 93 | 63 / 78 / 102 | 58 / 73 / 98 | 57 / 64 / 79 | 58 / 65 / 79 | 22 / 47 / 75 | 26 / 51 / 82 | 420 / 427 / 440 | 419 / 423 / 366 |
| Worker input tokens a note: median; largest; mean | 13000; 34737; 13762 | 13122; 28158; 13538 | 13790; 28660; 14051 | 13494; 35871; 14448 | 12667; 35131; 13569 | 12482; 27783; 12668 | 12305; 33044; 12940 | 13181; 33215; 14367 | 13136; 35856; 14730 | 12826; 61548; 14971 |
| Worker input tokens, median in the first / middle / last third | 13250 / 13277 / 11650 | 13473 / 13131 / 12807 | 14126 / 13482 / 13936 | 13080 / 17164 / 12476 | 14198 / 12714 / 11877 | 12279 / 13075 / 11559 | 12520 / 13012 / 11519 | 13181 / 13000 / 13745 | 11163 / 13338 / 13322 | 11873 / 12660 / 13179 |
| Seconds a note, descent: mean (median) | 0.8 (0.8) | 0.8 (0.8) | 0.9 (0.9) | 0.9 (0.9) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 24.7 (19.5) | 22.5 (15.3) | 28.8 (14.5) | 21.9 (17.4) | 17.6 (11.9) | 18.5 (11.8) | 24.4 (15.9) | 24.7 (15.6) | 22 (17.4) | 21.8 (16.5) |
| Seconds a note, flagging: mean (median) | 0.1 (0) | 0.2 (0) | 0.1 (0) | 0.2 (0.3) | 0.1 (0) | 0.1 (0) | 0.2 (0) | 0.2 (0) | 0.1 (0) | 0.1 (0) |
| Seconds a note, caller: mean (median) | 22.6 (15) | 13.4 (7.6) | 26.7 (16.9) | 20.1 (11.1) | 20.9 (14.5) | 11.7 (7.4) | 22 (17.5) | 21.5 (14.9) | 27.7 (18.3) | 30.4 (16.4) |
| Seconds a note, whole note: mean (median) | 48.3 (41.4) | 36.9 (27) | 56.6 (46.4) | 43.1 (31.2) | 39.4 (28.3) | 31 (20.4) | 47.3 (39.7) | 47.1 (35.6) | 50.6 (38.9) | 53 (42.4) |
| Worker calls the code refused; malformed; out of turns | 7; 0; 0 | 4; 0; 0 | 3; 0; 0 | 2; 1; 0 | 5; 0; 0 | 1; 0; 0 | 2; 0; 0 | 7; 0; 0 | 2; 0; 0 | 2; 0; 1 |
| Notes where the worker made no call | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Caller calls refused: on the sources; on the graph | 14; 2 | 14; 0 | 23; 2 | 25; 0 | 16; 2 | 10; 0 | 15; 13 | 10; 5 | 13; 1 | 13; 0 |
| Receipts posted; keys set by a receipt; unattached at the end | 18; 0; 2 | 18; 0; 3 | 18; 0; 0 | 18; 0; 1 | 16; 0; 1 | 20; 0; 4 | 20; 0; 1 | 18; 0; 0 | 21; 0; 1 | 15; 0; 1 |
| Relationships between instances stated | 78 | 82 | 89 | 91 | 72 | 71 | 68 | 78 | 73 | 80 |

## Every measure of the earlier rounds, counted the same way

Hand rulings behind the labels and the "names the row" counts: 67 (57 from the lazy probe, 10 written for this probe before any run). A link itself is counted by resolved key alone.

| | outline-2-hb | outline-2-nh | outline-3-hb | outline-3-nh | ingest-1-hb | ingest-1-nh | closing-1 | closing-2 | seeded-on-1 | seeded-on-2 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Records; run finished | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes |
| Expected links made (by resolved key) | 74 of 82 | 67 of 82 | 71 of 82 | 64 of 82 | 74 of 82 | 66 of 82 | 61 of 82 | 70 of 82 | 77 of 82 | 73 of 82 |
| the first 22 notes | 29 of 31 | 21 of 31 | 29 of 31 | 20 of 31 | 29 of 31 | 20 of 31 | 26 of 31 | 26 of 31 | 30 of 31 | 29 of 31 |
| of them resting on a relationship a signal made, not the scoring (an addition) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| of them resting on a key that came from a write receipt | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Expected links with the right oracle relationship, the node naming the row, and no resolved key | 0 | 9 | 0 | 8 | 0 | 9 | 8 | 1 | 0 | 0 |
| Expected links whose node names the row but has no relationship to the right oracle | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| Expected links whose node names more than one row | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| Expected links missing altogether | 8 | 6 | 11 | 10 | 8 | 7 | 11 | 11 | 5 | 9 |
| Links to a wrong row | 2 | 2 | 1 | 1 | 2 | 2 | 2 | 2 | 3 | 2 |
| Links the key forbids | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| Nodes made; merged on identity; at the end | 55; 0; 101 | 61; 0; 107 | 72; 2; 117 | 65; 0; 112 | 47; 0; 94 | 47; 0; 94 | 90; 0; 90 | 94; 0; 94 | 50; 2; 458 | 51; 2; 459 |
| At the end: with a resolved key / likely only / no relationship to an oracle | 56 / 24 / 21 | 46 / 35 / 26 | 57 / 31 / 29 | 47 / 37 / 28 | 55 / 18 / 21 | 47 / 29 / 18 | 40 / 26 / 24 | 43 / 25 / 26 | 414 / 22 / 22 | 414 / 20 / 25 |
| By label: has a row / valid without one / unwanted / names more than one row / unlabelled | 9 / 11 / 16 / 0 / 19 | 8 / 11 / 17 / 0 / 25 | 10 / 11 / 16 / 0 / 33 | 7 / 11 / 15 / 0 / 32 | 8 / 10 / 17 / 0 / 12 | 8 / 11 / 11 / 0 / 17 | 48 / 9 / 15 / 1 / 17 | 44 / 11 / 17 / 0 / 22 | 4 / 11 / 18 / 0 / 15 | 4 / 11 / 16 / 0 / 18 |
| Two nodes for one row (by key or by name) | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| Two nodes with one resolved key | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Resolved keys that are no row; key and name disagree; key shares no word with the name | 1; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 3; 1 | 0; 0; 0 | 0; 12; 0 | 0; 12; 0 |
| Deepest-class violations rejected; nodes with more than one class | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Nodes that have a row: at the class of their row (or its grown counterpart) / under a grown subclass of it / at a class above it / under another class | 55 / 0 / 0 / 0 | 53 / 0 / 0 / 1 | 57 / 0 / 0 / 0 | 49 / 0 / 0 / 5 | 48 / 0 / 0 / 7 | 48 / 0 / 0 / 7 | 44 / 0 / 0 / 5 | 43 / 0 / 0 / 1 | 414 / 0 / 0 / 0 | 414 / 0 / 0 / 0 |
| Relationships between instances stated; refused; notes that state one; distinct pairs | 78; 7; 51; 75 | 82; 3; 52; 79 | 89; 3; 50; 87 | 91; 1; 50; 89 | 72; 3; 44; 68 | 71; 0; 43; 68 | 68; 2; 45; 68 | 78; 7; 48; 75 | 73; 0; 47; 73 | 80; 2; 47; 79 |
| Distinct phrases; dependencies | 67; 24 | 67; 22 | 70; 16 | 73; 24 | 57; 9 | 57; 14 | 61; 20 | 66; 14 | 58; 13 | 68; 16 |
| Both ends have a resolved key: agrees with the source (of those, through a third table) / contradicts it / its column is empty / a third table could hold it and has no such row / the source cannot hold it | 24 (4) / 1 / 0 / 8 / 4 of 37 | 7 (1) / 0 / 0 / 8 / 5 of 20 | 21 (4) / 1 / 0 / 6 / 3 of 31 | 5 (1) / 0 / 0 / 5 / 3 of 13 | 24 (4) / 2 / 0 / 7 / 5 of 38 | 10 (1) / 0 / 0 / 7 / 4 of 21 | 14 (3) / 0 / 0 / 5 / 6 of 25 | 22 (4) / 2 / 0 / 7 / 4 of 35 | 17 (4) / 0 / 0 / 9 / 6 of 32 | 19 (4) / 0 / 2 / 7 / 7 of 35 |
| Relationships not judged (an end has no resolved key); with an unwanted node at an end | 41; 16 | 62; 15 | 58; 15 | 78; 16 | 34; 13 | 50; 5 | 43; 13 | 43; 15 | 41; 17 | 45; 15 |
| Sideways hop: instances brought in; notes with one; used by the worker; notes where one was used | 303; 22; 0; 0 | 291; 22; 0; 0 | 274; 20; 0; 0 | 292; 21; 0; 0 | 329; 25; 0; 0 | 331; 26; 0; 0 | 251; 25; 0; 0 | 328; 26; 0; 0 | 307; 24; 0; 0 | 303; 26; 0; 0 |
| Subclass requests; admitted / use an existing class / refused by the agent / refused by code (of those, the name was already a class) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) |
| Instances moved down on admission | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Classes at the start; at the end; deepest level | 22; 22; 3 | 22; 22; 3 | 24; 24; 4 | 24; 24; 4 | 20; 20; 3 | 20; 20; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 |
| Grown classes with one instance or none; all classes with one instance or none | 0 of 0; 7 | 0 of 0; 9 | 0 of 0; 8 | 0 of 0; 6 | 0 of 0; 6 | 0 of 0; 7 | 0 of 0; 6 | 0 of 0; 4 | 0 of 0; 1 | 0 of 0; 3 |
| Hand classes with a grown counterpart; grown classes with no counterpart; hand classes with two or more | 0 of 9; 0; 0 | 0 of 9; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 |
| Descent: classes reached a note (mean) | 14.5 | 14.5 | 15.8 | 15.7 | 11.3 | 11.2 | 12.3 | 12.2 | 12.4 | 12.3 |
| Keys from a read signal; from a write receipt | 10; 0 | 0; 0 | 10; 0 | 0; 0 | 8; 0 | 0; 0 | 40; 0 | 43; 0 | 4; 0 | 4; 0 |
| Oracle scoring: new nodes; scorings skipped (node matched an existing instance) | 55; 92 | 61; 88 | 72; 81 | 65; 86 | 47; 90 | 47; 89 | 90; 45 | 94; 50 | 50; 101 | 51; 93 |
| New nodes decided by class evidence (no call) / by the decision model | 4 / 23 | 0 / 32 | 5 / 34 | 0 / 34 | 0 / 22 | 0 / 20 | 50 / 40 | 48 / 46 | 27 / 23 | 26 / 25 |
| Oracle relationships by maker: class evidence / the decision model / a signal (an addition) | 5 / 1 / 0 | 0 / 6 / 0 | 5 / 4 / 1 | 0 / 6 / 0 | 0 / 1 / 0 | 0 / 2 / 0 | 50 / 16 / 0 | 48 / 19 / 1 | 27 / 1 / 0 | 26 / 0 / 0 |
| New nodes with no row that got related: valid without a row / unwanted | 11 of 11 / 9 of 16 | 11 of 11 / 11 of 17 | 11 of 11 / 10 of 16 | 10 of 11 / 10 of 15 | 10 of 10 / 8 of 17 | 10 of 11 / 7 of 11 | 8 of 9 / 9 of 14 | 10 of 11 / 10 of 17 | 10 of 11 / 11 of 18 | 10 of 11 / 10 of 16 |
| Decision-model scoring calls a note | 1 | 1.5 | 1.5 | 1.6 | 1 | 0.9 | 1.8 | 2 | 1 | 1.1 |
| New nodes that have a row: the right oracle related / not related | 8 / 1 of 9 | 8 / 0 of 8 | 11 / 1 of 12 | 7 / 0 of 7 | 8 / 0 of 8 | 8 / 0 of 8 | 48 / 1 of 49 | 43 / 1 of 44 | 6 / 0 of 6 | 6 / 0 of 6 |
| of those, tied to their row by the caller afterwards: the related / the not related | 8 of 8 / 1 of 1 | 0 of 8 / 0 of 0 | 11 of 11 / 1 of 1 | 0 of 7 / 0 of 0 | 8 of 8 / 0 of 0 | 0 of 8 / 0 of 0 | 40 of 48 / 0 of 1 | 42 of 43 / 1 of 1 | 6 of 6 / 0 of 0 | 6 of 6 / 0 of 0 |
| Wrong-oracle relationships made on those nodes | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| New nodes with no row (valid or unwanted): none related / some related | 7 / 20 of 27 | 6 / 22 of 28 | 6 / 21 of 27 | 6 / 20 of 26 | 9 / 18 of 27 | 5 / 17 of 22 | 6 / 17 of 23 | 8 / 20 of 28 | 8 / 21 of 29 | 7 / 20 of 27 |
| New nodes whose label is unknown (unlabelled or ambiguous name) | 19 | 25 | 33 | 32 | 12 | 17 | 18 | 22 | 15 | 18 |
| Stored views; return exactly the row their key names when run again | 53; 49 | 0; 0 | 59; 55 | 0; 0 | 56; 52 | 0; 0 | 53; 48 | 52; 45 | 59; 57 | 62; 60 |
| Stored views that do not: not a call as stored (of which the text filters on the key) / more rows, the keyed row among them / no row with the key / other | 0 (0) / 3 / 1 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 4 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 4 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 5 / 0 / 0 | 0 (0) / 7 / 0 / 0 | 0 (0) / 2 / 0 / 0 | 0 (0) / 2 / 0 / 0 |
| Stored views with no filter (whole-table reads); with a filter and still not exactly their row | 3; 1 | 0; 0 | 3; 1 | 0; 0 | 4; 2 | 0; 0 | 5; 0 | 6; 1 | 2; 0 | 2; 0 |
| Nodes that have a row; with a stored view; of those, no stored example in the reply | 55; 42; 39 | 54; 0; 0 | 57; 46; 41 | 54; 0; 0 | 55; 42; 40 | 55; 0; 0 | 49; 40; 38 | 44; 43; 41 | 414; 48; 44 | 414; 48; 45 |
| A stored view run again by a later caller; the same view handed back again | 15; 10 | 0; 0 | 16; 12 | 0; 0 | 18; 10 | 0; 0 | 9; 7 | 21; 17 | 25; 22 | 12; 8 |
| Classes with two or more views; whose views differ only in the key | 9; 0 | 0; 0 | 10; 0 | 0; 0 | 8; 0 | 0; 0 | 8; 0 | 9; 1 | 9; 0 | 9; 1 |
| Write receipts posted; attached at once; attached later; unattached at the end | 18; 15; 1; 2 | 18; 15; 0; 3 | 18; 18; 0; 0 | 18; 17; 0; 1 | 16; 15; 0; 1 | 20; 16; 0; 4 | 20; 19; 0; 1 | 18; 18; 0; 0 | 21; 20; 0; 1 | 15; 14; 0; 1 |
| Receipts filed by the node argument / by key at once / by key later / unattached at the end | 14 / 1 / 1 / 2 | 14 / 1 / 0 / 3 | 18 / 0 / 0 / 0 | 17 / 0 / 0 / 1 | 12 / 3 / 0 / 1 | 16 / 0 / 0 / 4 | 19 / 0 / 0 / 1 | 18 / 0 / 0 / 0 | 16 / 4 / 0 / 1 | 12 / 2 / 0 / 1 |
| Receipts filed on a named node: a row of the node's own class (of those, the node is tied to that row) / a row of another class | 8 (5) / 6 | 4 (1) / 10 | 12 (3) / 6 | 1 (1) / 16 | 6 (2) / 6 | 10 (2) / 6 | 11 (3) / 8 | 12 (5) / 6 | 13 (7) / 3 | 10 (3) / 2 |
| A row of another class: no node stands for the row / its node is related to the named node / its node is not related | 5 / 1 / 0 | 10 / 0 / 0 | 3 / 1 / 2 | 16 / 0 / 0 | 4 / 1 / 1 | 6 / 0 / 0 | 2 / 0 / 6 | 4 / 0 / 2 | 2 / 1 / 0 | 2 / 0 / 0 |
| Reads handed back and refused because the node already had another key | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| Created rows: receipts; named a node; filed by key; unattached when posted | 10; 8; 0; 2 | 11; 8; 0; 3 | 10; 10; 0; 0 | 9; 9; 0; 0 | 7; 6; 0; 1 | 10; 8; 0; 2 | 10; 9; 0; 1 | 9; 9; 0; 0 | 9; 8; 0; 1 | 9; 8; 0; 1 |
| Updated rows: receipts; named a node; filed by key; unattached when posted | 8; 6; 1; 1 | 7; 6; 1; 0 | 8; 8; 0; 0 | 9; 8; 0; 1 | 9; 6; 3; 0 | 10; 8; 0; 2 | 10; 10; 0; 0 | 9; 9; 0; 0 | 12; 8; 4; 0 | 6; 4; 2; 0 |
| Write calls naming a node, refused ones included: create / update | 13 of 19 / 8 of 10 | 12 of 17 / 8 of 11 | 16 of 16 / 9 of 11 | 17 of 17 / 12 of 14 | 10 of 13 / 10 of 13 | 16 of 19 / 9 of 11 | 15 of 17 / 11 of 13 | 13 of 13 / 10 of 11 | 14 of 16 / 8 of 12 | 12 of 14 / 5 of 7 |
| Reads that worked; read signals handed back | 157; 63 | 92; 0 | 181; 71 | 123; 0 | 164; 66 | 99; 0 | 179; 60 | 172; 69 | 176; 81 | 161; 70 |
| Records with a working read; of them with a read signal handed back | 53; 40 | 36; 0 | 56; 41 | 39; 0 | 58; 38 | 34; 0 | 52; 36 | 50; 39 | 54; 42 | 56; 41 |
| Not-found notes (an addition) | 22 | 0 | 30 | 0 | 25 | 0 | 29 | 24 | 26 | 21 |
| Relationships made by a signal (an addition); by a score | 0; 1 | 0; 6 | 1; 4 | 0; 6 | 0; 1 | 0; 2 | 0; 16 | 1; 19 | 0; 1 | 0; 0 |
| New nodes the scoring related: got a read signal / a receipt only / a not-found note / nothing (the caller never came back) | 43 / 6 / 18 / 13 of 80 | 0 / 14 / 0 / 67 of 81 | 47 / 4 / 25 / 13 of 89 | 0 / 14 / 0 / 70 of 84 | 42 / 4 / 15 / 12 of 73 | 0 / 14 / 0 / 62 of 76 | 40 / 2 / 22 / 2 of 66 | 42 / 5 / 19 / 1 of 67 | 50 / 3 / 20 / 365 of 438 | 50 / 2 / 18 / 366 of 436 |
| Source rows changed | 18 | 18 | 18 | 17 | 16 | 20 | 20 | 18 | 21 | 15 |
| matching a labelled source piece (with extra columns) | 6 (1) | 7 (1) | 7 (1) | 7 (1) | 6 (2) | 7 (1) | 6 (1) | 7 (1) | 7 (1) | 7 (1) |
| on a row or table the key says must not change | 2 | 0 | 2 | 1 | 2 | 4 | 2 | 2 | 3 | 1 |
| the wrong row of a labelled table | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| with no label for it | 9 | 11 | 9 | 9 | 8 | 9 | 12 | 9 | 11 | 7 |
| Labelled source pieces not written | 6 | 5 | 5 | 5 | 6 | 5 | 6 | 5 | 5 | 5 |
| Descent: records with every expected class reached | 50 of 52 | 47 of 52 | 52 of 52 | 39 of 52 | 31 of 52 | 31 of 52 | 51 of 52 | 51 of 52 | 51 of 52 | 52 of 52 |
| Decision-model calls a record (descent + oracle scoring) | 19.9 (18.9 + 1) | 20.3 (18.8 + 1.5) | 22 (20.5 + 1.5) | 22.1 (20.5 + 1.6) | 17 (16 + 1) | 16.7 (15.8 + 0.9) | 18 (16.2 + 1.8) | 18.1 (16.1 + 2) | 17.3 (16.2 + 1) | 17.3 (16.2 + 1.1) |
| Decision-model cost; descent wall ms; oracle scoring wall ms | $0.0232; 812; 165 | $0.0239; 804; 225 | $0.026; 900; 191 | $0.0262; 914; 211 | $0.0206; 719; 242 | $0.0202; 714; 136 | $0.0211; 714; 190 | $0.0214; 707; 216 | $0.0198; 714; 185 | $0.0199; 708; 190 |
| GLM calls a record (worker + admitting agent + caller) | 8.5 (4.3 + 0 + 4.2) | 7.2 (4.3 + 0 + 2.9) | 8.7 (4.2 + 0 + 4.4) | 7.8 (4.4 + 0 + 3.4) | 8.3 (4.4 + 0 + 4) | 7 (4.1 + 0 + 2.9) | 9 (4.4 + 0 + 4.6) | 9 (4.8 + 0 + 4.2) | 8.8 (4.6 + 0 + 4.2) | 8.5 (4.5 + 0 + 4) |
| Admitting agent: calls; asked again; no usable answer; tokens in / out | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 |
| Worker tokens in / out; caller tokens in / out | 935825 / 325600; 1910024 / 257059 | 920551 / 301658; 1137934 / 156570 | 955462 / 332368; 2001920 / 316687 | 982453 / 336934; 1377105 / 225745 | 922678 / 244636; 1760028 / 252995 | 861393 / 253343; 1121115 / 152881 | 879899 / 268797; 2096612 / 242674 | 976989 / 283049; 1943793 / 265692 | 1001625 / 261049; 2108420 / 291043 | 1017999 / 287806; 1987959 / 330297 |
| Worker: tool calls; refused by the graph; malformed; out of turns | 516; 7; 0; 0 | 515; 4; 0; 0 | 523; 3; 0; 0 | 547; 2; 1; 0 | 511; 5; 0; 0 | 485; 1; 0; 0 | 501; 2; 0; 0 | 565; 7; 0; 0 | 543; 2; 0; 0 | 555; 2; 0; 1 |
| Caller, on the sources: calls; refused; of those another oracle's table | 280; 14 (5%); 0 | 192; 14 (7.3%); 2 | 317; 23 (7.3%); 0 | 268; 25 (9.3%); 0 | 266; 16 (6%); 2 | 200; 10 (5%); 0 | 312; 15 (4.8%); 2 | 290; 10 (3.4%); 0 | 301; 13 (4.3%); 0 | 280; 13 (4.6%); 0 |
| Caller, on the graph: calls; refused; malformed; out of turns | 87; 2; 0; 3 | 0; 0; 0; 1 | 115; 2; 0; 3 | 0; 0; 0; 4 | 98; 2; 0; 2 | 0; 0; 0; 1 | 102; 13; 0; 4 | 98; 5; 0; 1 | 117; 1; 0; 3 | 99; 0; 0; 1 |
| GLM tokens in / out; cost at list price | 2845849 / 582659; $0.1592 | 2058485 / 458228; $0.1181 | 2957382 / 649055; $0.1689 | 2359558 / 562679; $0.1383 | 2682706 / 497631; $0.1461 | 1982508 / 406224; $0.111 | 2976511 / 511471; $0.1589 | 2920782 / 548741; $0.1596 | 3110045 / 552092; $0.1674 | 3005958 / 618103; $0.1684 |
| Seconds a record; minutes | 48.3; 54.7 | 36.9; 41.8 | 56.6; 64.1 | 43.1; 48.8 | 39.4; 44.7 | 31; 35.1 | 47.3; 53.6 | 47.1; 53.4 | 50.6; 57.3 | 53; 60.1 |
| Sections related to nothing; graph rules found broken | 1; 0 | 1; 0 | 2; 0 | 2; 0 | 1; 0 | 0; 0 | 0; 0 | 1; 0 | 2; 0 | 1; 0 |

## outline-2-hb

New nodes made with no search for that name before it (2):

- ux-av06: "owner plans to retire and sell the shop" (no search in the note)
- ux-av06: "the owner" (searched for "shop")

Expected links to an existing node, (a), not linked (1):

- ux-aw10: mssql:dbo_Employee:NGUD (existing i6 "Diep"): not linked

Expected links to an existing node, (b), not linked (4):

- ux-note 14: mssql:dbo_Material:EPP-D98-2-B (existing i44 "Exatron's floater"): not linked; searches: "EPP-D98-2-B", "COPPERHEAD SOCKET FLOATER", "Darrin", "Darrin S"
- ux-ab02: mssql:dbo_Employee:NGUD (existing i6 "Diep"): not linked; searches: "CNC 2", "Diep", "warm-up", "spindle bearing", "machine builder", "spindle", "bearing"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i40 "AL-6061-BAR-2"): not linked; searches: "Rack C", "Brightline titanium bar", "titanium", "rack", "aluminum bar"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i19 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blades"

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i83 "job 3260455"): not linked; searches: "Brightline", "Titanium blank"

Where the recurring names landed (14):

- "CNC 1" under Station (has a row)
- "CNC 2" under Station (has a row)
- "CNC 2 warm-up problem" under Problem (has a row)
- "CNC 2 spindle bearing replacement" under Maintenance work (unlabelled)
- "Rack C1" under Material (unwanted)
- "Rack C2" under Material (unwanted)
- "Exatron burr problem" under Problem (unwanted)
- "brightline price hold" under commitment (unwanted)
- "Exatron price increase" under Decisions (unlabelled)
- "Kayla" under Shop person (valid without a row)
- "kayla extended" under Decisions (unlabelled)
- "Corvane Medical" under Customer (valid without a row)
- "kayla accepted" under Decisions (unlabelled)
- "Diep lifting limit" under event (unlabelled)

Re-flagged nodes (1):

- ux-ae15 "coolant concentration" (Problem): production by class evidence; true production

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (5):

- "Breskund" (Vendor) tied to vendor:breskund
- "PO 4471" (Customer order) tied to sales_order:51007
- "coolant concentration" (Problem) tied to maintenance:4
- "CNC 2 warm-up problem" (Problem) tied to maintenance:1
- "Brightline's PO" (Customer order) tied to sales_order:51036

Same-name marks (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (23):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "Hyd-Mech" (vendor:hydmech)
- marker-5: "Band saw blade stock" (equipment:saw-blade)
- ux-note 13: "COPPERHEAD SOCKET BASE" (material:epp-d98-1-a)
- ux-m01: "COPPERHEAD SOCKET BASE" (material:epp-d98-1-a)
- ux-m01: "COPPERHEAD SOCKET FLOATER" (material:epp-d98-2-b)
- ux-m03: "Bearing housing" (material:aet-brg-hsg)
- ux-t07: "Socket body" (material:coh-skt-220)
- ux-t22: "INSPECT-2" (work_center:inspect-2)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "Pin gage set" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "COPPERHEAD SOCKET FLOATER" (material:epp-d98-2-b)
- ux-aj02: "COPPERHEAD SOCKET FLOATER" (material:epp-d98-2-b)
- ux-ak03: "COPPERHEAD SOCKET FLOATER" (material:epp-d98-2-b)
- ux-al04: "Titanium blank" (material:bl-blank-100)
- ux-am02: "Titanium blank" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "COPPERHEAD SOCKET FLOATER" (material:epp-d98-2-b)
- ux-aq07: "Band saw blade stock" (equipment:saw-blade)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (61):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in Station (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in Customer (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "COPPERHEAD SOCKET FLOATER" (3 matches): plain rank 1, jev rank -
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F" in Shop person (1 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in Shop person (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" in Company (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260356: search "job 3260356" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" in Station (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage set" in Shop equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "HILL set" in Shop equipment (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" in Shop person (1 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in Shop person (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in Shop person (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" in Job (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" in Material and parts (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Employee:NGUD: search "Diep" in Shop person (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Station (5 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline titanium bar" (5 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium" (2 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "aluminum bar" (3 matches): plain rank 3, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "Brightline titanium bar" (5 matches): plain rank 5, jev rank -
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum bar" (3 matches): plain rank 1, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (2 matches): plain rank 2, jev rank -; linked
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" in Material and parts (1 matches): plain rank 1, jev rank -; linked
- ux-aj02 mssql:dbo_Customer:EXATRON: search "December 12 floater Exatron" (3 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" in Company (1 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr" in Station (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (8 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blades" (3 matches): plain rank 3, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep Nguyen" (2 matches): plain rank 1, jev rank -

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 7

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (1):

- ux-aa03 "coolant concentration" (Problem): flagged none by score; true production; scores production 0.45, people 0.05, trade 0.05; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (35):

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
- "coolant concentration" is under Problem; its row maintenance:4 wants Maintenance Issue
- "CNC 2 warm-up problem" is under Problem; its row maintenance:1 wants Maintenance Issue
- "Brightline's PO" is under Customer order; its row sales_order:51036 wants Sales Order

Notes where the worker made no call (1):

- ux-aa11

Nodes by class: agent 2, commitment 2, event 4, resource 0, decision 1, action 1, Shop person 13, Company 1, Customer 9, Vendor 10, Station 10, Shop equipment 9, Material and parts 10, Material 2, Part 0, Job 5, Customer order 2, Purchase 1, Maintenance work 2, Work done 0, Problem 7, Decisions 10.

The class tree outline-2-hb ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 2
    - Shop person: 13
    - Company: 1
        - Customer: 9
        - Vendor: 10
- commitment: 2
    - Job: 5
    - Customer order: 2
    - Purchase: 1
    - Maintenance work: 2
- event: 4
    - decision: 1
        - Decisions: 10
    - action: 1
        - Work done: 0
    - Problem: 7
- resource: 0
    - Station: 10
    - Shop equipment: 9
    - Material and parts: 10
        - Material: 2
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

Relationships between instances, each with how it stands against the source (78):

- exploration: "Toyota forklift" [in service at the same time] "Pin gage set" (no Maintenance row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz owners" [are in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-3: "Metal Supply Co" [is being replaced by] "Kvouskirk Metals" -> not judged
- marker-4: "Grazzalt" [covers setups for] "Traernax Lindqvist" -> not judged
- marker-4: "Traernax Lindqvist" [works second shift on] "CNC 3" -> not judged
- marker-4: "Traernax Lindqvist" [works second shift on] "CNC 5" -> not judged
- marker-5: "Saw blade swap" [was a swap of] "Band saw blade stock" -> not judged
- marker-5: "Band saw blade stock" [goes back to] "Breskund" -> not judged
- ux-note 13: "job 3260356" [is a job for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "job 3260356" [is a run of] "COPPERHEAD SOCKET BASE" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "job 3260356" [is backed up at] "INSPECT-2"; "job 3260356" depends on "INSPECT-2" (through Job_Operation 5) -> agrees
- ux-note 14: "Exatron" [wants the next batch of] "COPPERHEAD SOCKET FLOATER" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "COPPERHEAD SOCKET FLOATER" -> not judged
- ux-m01: "COPPERHEAD SOCKET BASE" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET BASE" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "COPPERHEAD SOCKET FLOATER" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET FLOATER" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "Bearing housing" [is the part behind the bearing jobs quoted for] "Aetrium" (Material.Customer of AET-BRG-HSG is AETRIUM) -> agrees
- ux-t06: "job 3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-t07: "Socket body" [is a part for] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "John Henry Foster" [quoted $1,840 a year for quarterly service of] "compressor" -> not judged
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron"; "Exatron" depends on "Lucas Petit" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "PO 4471" [would move ahead of the job for] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-y02: "HILL" [invoiced the] "Pin gage set" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "job 3260356" [is a job for] "Exatron"; "job 3260356" depends on "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z04: "Pin gage set" [was the pin gauge set on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "new HILL set" [is a set supplied by] "HILL" -> not judged
- ux-z04: "new HILL set" [replaces] "Pin gage set" -> not judged
- ux-z05: "Thanksgiving closure" [moves shipping pickups to] "SHIPPING"; "Thanksgiving closure" depends on "SHIPPING" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" (Maintenance.Work_Center of 4 is CNC 1) -> agrees
- ux-aa05: "forklift near miss" [is a near miss on] "Toyota forklift" -> not judged
- ux-aa05: "Replace forklift beeper" [replaces the beeper on] "Toyota forklift"; "Toyota forklift" depends on "Replace forklift beeper" -> not judged
- ux-aa07: "Diep's starting rate" [sets the starting pay rate of] "Diep Nguyen" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a spindle bearing problem on] "CNC 2"; "CNC 2" depends on "CNC 2 warm-up problem" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "CNC 2 spindle bearing replacement" [replaces the spindle bearing on] "CNC 2"; "CNC 2 spindle bearing replacement" depends on "CNC 2" -> not judged
- ux-ab02: "CNC 2 spindle bearing replacement" [replaces it with] "spindle bearing"; "CNC 2 spindle bearing replacement" depends on "spindle bearing" -> not judged
- ux-ab05: "Exatron" [placed the repeat order for] "3260357" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab06: "second-shift CNC operator openings" [are openings to cover the idle gap on] "CNC 3"; "CNC 3" depends on "second-shift CNC operator openings" -> not judged
- ux-ab06: "Diep Nguyen" [will train the first hire from] "second-shift CNC operator openings" -> not judged
- ux-ac13: "Titanium bar 1 in (Brightline)" [is stored in] "Rack C1" -> not judged
- ux-ac13: "Rack C1" [was split into] "Rack C2" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep Nguyen" [says he can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "Rack C1" [holds] "6061 aluminum bar 2 in"; "6061 aluminum bar 2 in" depends on "Rack C1" -> not judged
- ux-ad15: "Rack C2" [holds] "Titanium bar 1 in (Brightline)"; "Titanium bar 1 in (Brightline)" depends on "Rack C2" -> not judged
- ux-ae15: "CNC 1" [has a coolant concentration problem on] "coolant concentration" (Maintenance.Work_Center of 4 is CNC 1) -> agrees
- ux-af04: "No plans for layoffs" [is the no-layoffs decision made after] "Exatron burr problem" -> not judged
- ux-ag03: "job 3260410" [is a job for] "Exatron"; "job 3260410" depends on "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "job 3260410" [is a run of] "COPPERHEAD SOCKET FLOATER" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "brightline price hold" [is a price hold Brightline agreed to] "Brightline Medical"; "brightline price hold" depends on "Brightline Medical" -> not judged
- ux-ai04: "brightline price hold" [holds the price only if we deliver] "Titanium blank"; "brightline price hold" depends on "Titanium blank" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "job 3260410" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-aj09: "forklift tire leak" [is a slow tire leak on] "Toyota forklift" -> not judged
- ux-al04: "Brightline's PO" [is an order from] "Brightline Medical"; "Brightline's PO" depends on "Brightline Medical" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "Brightline's PO" [is an order for 2,000 of] "Titanium blank" (through Job 3260455) -> agrees
- ux-al04: "job 3260455" [is the job for] "Brightline's PO"; "job 3260455" depends on "Brightline's PO" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-al04: "job 3260455" [is a run of 2,000] "Titanium blank" (Job.Part_Number of 3260455 is BL-BLANK-100) -> agrees
- ux-am02: "Titanium blank" [are blanks for] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp placed by] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "Tomas strained his back lifting a bundle" [is an injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on light duty at this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is on the deburr bench this week instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "Exatron price increase" [raises the floater price of] "COPPERHEAD SOCKET FLOATER" -> not judged
- ux-an15: "Kayla" [wants to get certified to operate] "Toyota forklift" -> not judged
- ux-ao04: "kayla extended" [extends the temp assignment of] "Kayla" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "saw blades ordered" [is an order for three of] "Band saw blade stock"; "saw blades ordered" depends on "Band saw blade stock" -> not judged
- ux-aq07: "saw blades ordered" [is an order for blades for] "SAW" -> not judged
- ux-aq10: "layoff plan" [triggers a layoff plan if the volume of] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"; "coffee maker broken" depends on "break room coffee maker" -> not judged
- ux-au04: "kayla accepted" [promotes] "Kayla" -> not judged
- ux-av06: "owner plans to retire and sell the shop" [is a decision by] "the owner" -> not judged
- ux-av06: "owner plans to retire and sell the shop" [was a swap of] "Saw blade swap" -> not judged
- ux-aw10: "Diep lifting limit" [is a medical note about] "Diep Nguyen" -> not judged

Phrases used (67):

- is a job for (4)
- waits on (3)
- works second shift on (2)
- was a swap of (2)
- is a run of (2)
- is a problem on (2)
- holds (2)
- quoted coolant cheaper than (2)
- in service at the same time (1)
- are in early talks to buy (1)
- is being replaced by (1)
- covers setups for (1)
- goes back to (1)
- is backed up at (1)
- wants the next batch of (1)
- is checking material for (1)
- is the part behind the bearing jobs quoted for (1)
- is a part for (1)
- quoted $1,840 a year for quarterly service of (1)
- is on overtime to clear the backlog of (1)
- is an order for (1)
- would move ahead of the job for (1)
- invoiced the (1)
- was the pin gauge set on (1)
- is a set supplied by (1)
- replaces (1)
- moves shipping pickups to (1)
- is a near miss on (1)
- replaces the beeper on (1)
- sets the starting pay rate of (1)
- covers shipping sign-off for (1)
- is a spindle bearing problem on (1)
- replaces the spindle bearing on (1)
- replaces it with (1)
- placed the repeat order for (1)
- are openings to cover the idle gap on (1)
- will train the first hire from (1)
- is stored in (1)
- was split into (1)
- finished his first week on (1)
- says he can run setups on his own from next monday (1)
- has a coolant concentration problem on (1)
- is the no-layoffs decision made after (1)
- is a price hold brightline agreed to (1)
- holds the price only if we deliver (1)
- moved the due date of (1)
- is a slow tire leak on (1)
- is an order from (1)
- is an order for 2,000 of (1)
- is the job for (1)
- is a run of 2,000 (1)
- are blanks for (1)
- is a temp placed by (1)
- is an injury to (1)
- is on light duty at this week (1)
- is on the deburr bench this week instead of (1)
- raises the floater price of (1)
- wants to get certified to operate (1)
- extends the temp assignment of (1)
- is running (1)
- is an order for three of (1)
- is an order for blades for (1)
- triggers a layoff plan if the volume of (1)
- is posted next to (1)
- promotes (1)
- is a decision by (1)
- is a medical note about (1)

Dependencies (24):

- ux-note 13: "job 3260356" [is backed up at] "INSPECT-2"; "job 3260356" depends on "INSPECT-2"
- ux-m01: "COPPERHEAD SOCKET BASE" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET BASE" depends on "INSPECT-2"
- ux-m01: "COPPERHEAD SOCKET FLOATER" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET FLOATER" depends on "INSPECT-2"
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron"; "Exatron" depends on "Lucas Petit"
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "job 3260356" [is a job for] "Exatron"; "job 3260356" depends on "Exatron"
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-z05: "Thanksgiving closure" [moves shipping pickups to] "SHIPPING"; "Thanksgiving closure" depends on "SHIPPING"
- ux-aa05: "Replace forklift beeper" [replaces the beeper on] "Toyota forklift"; "Toyota forklift" depends on "Replace forklift beeper"
- ux-ab02: "CNC 2 warm-up problem" [is a spindle bearing problem on] "CNC 2"; "CNC 2" depends on "CNC 2 warm-up problem"
- ux-ab02: "CNC 2 spindle bearing replacement" [replaces the spindle bearing on] "CNC 2"; "CNC 2 spindle bearing replacement" depends on "CNC 2"
- ux-ab02: "CNC 2 spindle bearing replacement" [replaces it with] "spindle bearing"; "CNC 2 spindle bearing replacement" depends on "spindle bearing"
- ux-ab06: "second-shift CNC operator openings" [are openings to cover the idle gap on] "CNC 3"; "CNC 3" depends on "second-shift CNC operator openings"
- ux-ad15: "Rack C1" [holds] "6061 aluminum bar 2 in"; "6061 aluminum bar 2 in" depends on "Rack C1"
- ux-ad15: "Rack C2" [holds] "Titanium bar 1 in (Brightline)"; "Titanium bar 1 in (Brightline)" depends on "Rack C2"
- ux-ag03: "job 3260410" [is a job for] "Exatron"; "job 3260410" depends on "Exatron"
- ux-ai04: "brightline price hold" [is a price hold Brightline agreed to] "Brightline Medical"; "brightline price hold" depends on "Brightline Medical"
- ux-ai04: "brightline price hold" [holds the price only if we deliver] "Titanium blank"; "brightline price hold" depends on "Titanium blank"
- ux-al04: "Brightline's PO" [is an order from] "Brightline Medical"; "Brightline's PO" depends on "Brightline Medical"
- ux-al04: "job 3260455" [is the job for] "Brightline's PO"; "job 3260455" depends on "Brightline's PO"
- ux-am06: "Andre" [is a temp placed by] "Staffmark"; "Andre" depends on "Staffmark"
- ux-aq07: "saw blades ordered" [is an order for three of] "Band saw blade stock"; "saw blades ordered" depends on "Band saw blade stock"
- ux-aq10: "layoff plan" [triggers a layoff plan if the volume of] "Exatron"; "layoff plan" depends on "Exatron"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"; "coffee maker broken" depends on "break room coffee maker"

Relationships that contradict the source (1):

- ux-w11: "PO 4471" [would move ahead of the job for] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)

Relationships the source cannot hold (4):

- ux-m01: "COPPERHEAD SOCKET BASE" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET BASE" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "COPPERHEAD SOCKET FLOATER" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET FLOATER" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron"; "Exatron" depends on "Lucas Petit" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the] "Pin gage set" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (8):

- exploration: "Toyota forklift" [in service at the same time] "Pin gage set" (no Maintenance row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Diep Nguyen" [says he can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on light duty at this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is on the deburr bench this week instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (16):

- marker-5: "Saw blade swap" [was a swap of] "Band saw blade stock"
- ux-v02: "John Henry Foster" [quoted $1,840 a year for quarterly service of] "compressor"
- ux-z05: "Thanksgiving closure" [moves shipping pickups to] "SHIPPING"; "Thanksgiving closure" depends on "SHIPPING"
- ux-ab02: "CNC 2 spindle bearing replacement" [replaces it with] "spindle bearing"; "CNC 2 spindle bearing replacement" depends on "spindle bearing"
- ux-ac13: "Titanium bar 1 in (Brightline)" [is stored in] "Rack C1"
- ux-ac13: "Rack C1" [was split into] "Rack C2"
- ux-ad15: "Rack C1" [holds] "6061 aluminum bar 2 in"; "6061 aluminum bar 2 in" depends on "Rack C1"
- ux-ad15: "Rack C2" [holds] "Titanium bar 1 in (Brightline)"; "Titanium bar 1 in (Brightline)" depends on "Rack C2"
- ux-af04: "No plans for layoffs" [is the no-layoffs decision made after] "Exatron burr problem"
- ux-ai04: "brightline price hold" [is a price hold Brightline agreed to] "Brightline Medical"; "brightline price hold" depends on "Brightline Medical"
- ux-ai04: "brightline price hold" [holds the price only if we deliver] "Titanium blank"; "brightline price hold" depends on "Titanium blank"
- ux-aj09: "forklift tire leak" [is a slow tire leak on] "Toyota forklift"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"; "coffee maker broken" depends on "break room coffee maker"
- ux-av06: "owner plans to retire and sell the shop" [is a decision by] "the owner"
- ux-av06: "owner plans to retire and sell the shop" [was a swap of] "Saw blade swap"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (14):

- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Station): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "job 3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "job 3260356" (Job): the node's own row
- ux-z04: created dbo_Maintenance 3, filed on "new HILL set" (Shop equipment): no node stands for that row [ANOTHER CLASS]
- ux-z04: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Station): the node's own row
- ux-aa03: created dbo_Maintenance 4, filed on "CNC 1" (Station): the row's node is "coolant concentration", related to it [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "Replace forklift beeper" (Maintenance work): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Station): the node's own row
- ux-ab02: created dbo_Maintenance 6, filed on "CNC 2 spindle bearing replacement" (Maintenance work): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "Exatron" (Customer): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "job 3260410" (Job): the node's own row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Problem): no node stands for that row
- ux-aq07: created dbo_Purchase_Order 4, filed on "saw blades ordered" (Purchase): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (Problem): no node stands for that row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (8):

- ux-note 14: mssql:dbo_Material:EPP-D98-2-B
- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ab02: mssql:dbo_Employee:NGUD
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aw10: mssql:dbo_Employee:NGUD

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (16):

- "year-end bonus pool" (Decisions): the bonus pool
- "Saw blade swap" (action): the note's own event
- "break room fridge" (Shop equipment): break room fridge
- "holiday party" (event): holiday party
- "compressor" (Shop equipment): compressor
- "Thanksgiving closure" (event): the note's own event
- "spindle bearing" (Material and parts): the spindle bearing
- "Rack C1" (Material): rack C1
- "Rack C2" (Material): rack C2
- "Exatron burr problem" (Problem): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Problem): the note's own event
- "time clock" (Shop equipment): time clock
- "holiday schedule" (event): holiday schedule
- "break room coffee maker" (Shop equipment): coffee maker
- "the owner" (agent): the owner

Unlabelled nodes (19):

- "Skanduzz owners" (agent, from marker-1)
- "forklift near miss" (Problem, from ux-aa05)
- "Replace forklift beeper" (Maintenance work, from ux-aa05)
- "Diep's starting rate" (Decisions, from ux-aa07)
- "CNC 2 spindle bearing replacement" (Maintenance work, from ux-ab02)
- "second-shift CNC operator openings" (commitment, from ux-ab06)
- "No plans for layoffs" (Decisions, from ux-af04)
- "overtime pay rate" (Decisions, from ux-ai06)
- "payroll biweekly" (Decisions, from ux-ak06)
- "Tomas strained his back lifting a bundle" (Problem, from ux-am12)
- "light duty Tomas" (Decisions, from ux-am15)
- "Exatron price increase" (Decisions, from ux-an02)
- "kayla extended" (Decisions, from ux-ao04)
- "saw blades ordered" (Purchase, from ux-aq07)
- "layoff plan" (Decisions, from ux-aq10)
- "coffee maker broken" (Problem, from ux-at03)
- "kayla accepted" (Decisions, from ux-au04)
- "owner plans to retire and sell the shop" (decision, from ux-av06)
- "Diep lifting limit" (event, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Company; likely trade; not-found note)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Shop person; likely people; not-found note)
- "Grazzalt" (Shop person; likely people; not-found note)
- "Breskund" (Vendor; resolved trade)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Shop person; likely people; not-found note)
- "new HILL set" (Shop equipment; likely production)
- "Andre" (Shop person; likely people; not-found note)
- "Kayla" (Shop person; likely people; not-found note)
- "Corvane Medical" (Customer; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (1):

- "Breskund" tied to vendor:breskund (by a read signal)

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

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-aa03 "coolant concentration" (Problem): related none by score (production 0.45, people 0.05, trade 0.05); true production; the caller tied it to its row all the same

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (20):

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
- ux-ab02 "spindle bearing" (Material and parts): related production by the class node (); unwanted
- ux-ac13 "Rack C1" (Material): related production by the class node (); unwanted
- ux-ac13 "Rack C2" (Material): related production by the class node (); unwanted
- ux-af04 "Exatron burr problem" (Problem): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-aj09 "forklift tire leak" (Problem): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-am06 "Andre" (Shop person): related people by the class node (); valid without a row
- ux-an15 "Kayla" (Shop person): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by the class node (); valid without a row
- ux-as08 "time clock" (Shop equipment): related production by the class node (); unwanted
- ux-at03 "break room coffee maker" (Shop equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (4):

- "Toyota forklift" production dbo_Equipment FL-TOYOTA: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "first": 50, "select": "Equipment,Description,Work_Center"}
- "Band saw blade stock" production dbo_Equipment SAW-BLADE: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}
- "Breskund" trade dbo_Vendor BRESKUND: returns 8 rows, none with the key; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name"}
- "CNC 2 warm-up problem" production dbo_Maintenance 1: returns 2 rows, the keyed row among them; production_read_records {"entity": "dbo_Maintenance", "filter": "Work_Center eq 'CNC 2'"}

Stored views by class (9):

- Shop person: 8 views, 4 forms
- Customer: 6 views, 2 forms
- Vendor: 8 views, 4 forms
- Shop equipment: 4 views, 4 forms
- Station: 10 views, 4 forms
- Material and parts: 7 views, 3 forms
- Job: 6 views, 3 forms
- Customer order: 2 views, 2 forms
- Problem: 2 views, 2 forms

Receipts, one by one (18):

- marker-5: created dbo_Purchase_Order 3, no node named: unattached
- ux-m01: updated dbo_Work_Center INSPECT-2, named i35: filed on i35 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i60: filed on i60 "job 3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "job 3260356" (the row the node is tied to)
- ux-z04: created dbo_Maintenance 3, named i64: filed on i64 "new HILL set" (not a row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, named i35: filed on i35 "INSPECT-2" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i28: filed on i28 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i68: filed on i68 "Replace forklift beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i29: filed on i29 "CNC 2" (the row the node is tied to)
- ux-ab02: created dbo_Maintenance 6, named i71: filed on i71 "CNC 2 spindle bearing replacement" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i13: filed on i13 "Exatron" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, no node named: unattached
- ux-ag03: updated dbo_Job 3260410, no node named: unattached
- ux-aj02: updated dbo_Job 3260410, named i78: filed on i78 "job 3260410" (the row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i81: filed on i81 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: filed by key on i63 "3260357"
- ux-aq07: created dbo_Purchase_Order 4, named i91: filed on i91 "saw blades ordered" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i97: filed on i97 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (2):

- ux-aj02: "Exatron" (Customer) had trade:dbo_Customer:EXATRON; the read offered trade:dbo_Sales_Order:EXATRON
- ux-ak03: "COPPERHEAD SOCKET FLOATER" (Material and parts) had production:dbo_Material:EPP-D98-2-B; the read offered production:dbo_Job:EPP-D98-2-B

Receipts unattached at the end (2):

- created trade dbo_Purchase_Order 3 {"Vendor":"BRESKUND","Description":"Hyd-Mech blade returned for resharpening","Status":"Open","Order_Date":"2026-11-01"}
- created trade dbo_Sales_Order 51042 {"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"}

New nodes with a likely relationship the caller never came back for (13):

- "Alexander Ruiz" (Shop person, from undefined; has a row)
- "Karl Moberg" (Shop person, from undefined; has a row)
- "Brian Lowe" (Shop person, from undefined; has a row)
- "Aetrium" (Customer, from undefined; has a row)
- "Montana Instruments" (Customer, from undefined; has a row)
- "Hyd-Mech" (Vendor, from undefined; has a row)
- "Hyster forklift" (Shop equipment, from undefined; has a row)
- "CNC 4" (Station, from undefined; has a row)
- "DEBURR" (Station, from undefined; has a row)
- "SHIPPING" (Station, from undefined; has a row)
- "Bearing housing" (Material and parts, from undefined; has a row)
- "COPPERHEAD SOCKET BASE" (Material and parts, from undefined; has a row)
- "Drive shaft" (Material and parts, from undefined; has a row)

Rows changed that match a labelled source piece (6):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4%, below the 6 to 8 percent target. Topped up and rechecked at 7%.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper not working; tagged out until replaced (near miss at dock)","Status":"Open"} [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw (SAW-BLADE)","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51042
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (1):

- ux-ab02: created Maintenance 6: {"Maintenance":6,"Equipment":null,"Work_Center":"CNC 2","Opened":"2026-11-10","Description":"Replace worn spindle bearing on CNC 2 (warm-up problem diagnosed as bearing, not routine); replacement bearing ordered from machine builder, ETA ~2026-11-20; run at reduced speed until install","Status":"Open"}

Rows changed with no label (9):

- marker-5: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"BRESKUND","Description":"Hyd-Mech blade returned for resharpening","Order_Date":"2026-11-01","Status":"Open","Amount":null} [a marker record: no label]
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until gauge is recalibrated" -> "New HILL pin gage set in use as of 2026-11-08"
- ux-z04: created Maintenance 3: {"Maintenance":3,"Equipment":null,"Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Pin gage set GAGE-PIN-OLD retired; new HILL pin gage set in use on INSPECT-2 from 2026-11-08","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing (grinding at low RPM); run at reduced speed until replacement bearing installed, ETA ~2026-11-20"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (6):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ab02: Maintenance 1 (Description) [the label: filed, accepts held]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (7):

- graph_relate {"a":"Skanduzz owners","b":"i47","dependency":"none","how":"are in early talks to buy"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i10","b":"i79","dependency":"none","how":"will hold the unit price it granted under"} -> i10 and i79 are already related in this note
- graph_relate {"a":"i13","b":"i78","how":"will take partial shipments of","dependency":"none"} -> i13 and i78 are already related in this note
- graph_relate {"a":"i93","b":"Corvane Medical order","dependency":"a depends on b","how":"will meet about a possible order for"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i93","b":"possible order","dependency":"a depends on b","how":"will meet about"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i93","b":"Corvane Medical","dependency":"a depends on b","how":"will meet about a possible order"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i99","b":"i54","dependency":"none","how":"none of these"} -> i99 and i54 are already related in this note

Caller calls refused (16):

- trade_create_record {"entity":"dbo_Vendor","data":{"Vendor":"BRESKUND","Name":"Breskund","Supplies":"Saw blade resharpening"}} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"data":{"Vendor":"HYDMECH","Description":"Hyd-Mech blade returned to Breskund for resharpening"},"entity":"dbo_Purchase_Order"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_update_record {"entity":"dbo_Equipment","fields":{"Status":"Retired"},"keys":{"Equipment":"GAGE-PIN-OLD"},"node":"i26"} -> Permission denied for update on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"data":{"Description":"HILL pin gage set","Equipment":"GAGE-PIN-HILL","Location":"INSPECT-2","Status":"In service","Work_Center":"INSPECT-2"},"entity":"dbo_Equipment","n -> Permission denied for create on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Pin gage set GAGE-PIN-OLD retired; new HILL pin gage set in use on INSPECT-2 from 2026-11-08","Status":"Closed","Work_Center":"INSPECT-2"},"entity -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Coolant concentration read 4%, below the 6 to 8 percent target. Topped up and rechecked at 7%.","Status":"Closed","Work_Center":"CNC 1"},"entity": -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i6"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- production_read_records {"entity":"dbo_Work_Center","filter":"Work_Center eq 'CNC 2'","orderby":["Work_Center asc"],"first":1,"after":"cursor_1"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i13"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- graph_read_worked {"key":"EXATRON","node":"i13","read":"r94"} -> i13 is already tied to trade:dbo_Customer:EXATRON; a node stands for one row of an oracle
- production_create_record {"data":{"Description":"Slow leak in front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i81"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_read_worked {"key":"EPP-D98-2-B","read":"r107","node":"i44"} -> i44 is already tied to production:dbo_Material:EPP-D98-2-B; a node stands for one row of an oracle
- production_read_records {"entity":"dbo_Job_Operation","select":"Job_Operation,Job,Sequence,Work_Center,Status,Est_Hours,Operator","first":5} -> Invalid field to be returned requested: Operator
- people_read_records {"entity":"dbo_Employee","filter":"contains(Last_Name, 'Kayla')","first":5} -> $filter query parameter is not well formed.

Graph rules broken (0):

- none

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

## outline-3-hb

New nodes made with no search for that name before it (5):

- ux-m01: "INSPECT-2 down" (searched for "Lucas", "EPP-D98", "gauge", "gage")
- ux-ac13: "C1" (searched for "titanium bar", "Brightline", "rack")
- ux-ac13: "C2" (searched for "titanium bar", "Brightline", "rack")
- ux-ag03: "job 3260410" (searched for "floaters")
- ux-ao12: "exatron dispute" (no search in the note)

Expected links to an existing node, (a), not linked (2):

- ux-aj02: mssql:dbo_Customer:EXATRON (existing i5 "EXATRON"): not linked
- ux-au13: mssql:dbo_Work_Center:CNC 3 (existing i31 "Horizontal machining center"): not linked

Expected links to an existing node, (b), not linked (4):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i40 "the aluminum"): not linked; searches: "titanium bar", "Brightline", "rack"
- ux-am02: mssql:dbo_Customer:BRIGHTLINE (existing i2 "Brightline's"): not linked; searches: "Brightline", "BL-BLANK"
- ux-am12: mssql:dbo_Employee:REYT (existing i23 "REYT"): not linked; searches: "Tomas", "injury"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i11 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blades", "saw"

Expected links to an existing node, (c), not linked (3):

- ux-am02: mssql:dbo_Job:3260455 (existing i101 "job 3260455"): not linked; searches: "Brightline", "BL-BLANK"
- ux-am15: mssql:dbo_Employee:REYT (existing i23 "REYT"): not linked; searches: none
- ux-am15: mssql:dbo_Work_Center:DEBURR (existing i34 "Deburr bench"): not linked; searches: none

Where the recurring names landed (17):

- "CNC 1" under Stations (has a row)
- "CNC 2" under Stations (has a row)
- "low coolant concentration on CNC 1" under Problems (unlabelled)
- "coolant top-up on CNC 1" under Work done (unlabelled)
- "CNC 2 warm-up problem" under Problems (has a row)
- "C1" under Shop equipment (unwanted)
- "C2" under Shop equipment (unwanted)
- "Exatron burr problem" under Problems (unwanted)
- "Brightline price hold" under Decisions (unwanted)
- "tomas injury" under Problems (unwanted)
- "exatron price increase" under Decisions (unlabelled)
- "Kayla" under Our people (valid without a row)
- "kayla extended" under Decisions (unlabelled)
- "three saw blades" under Purchases (has a row)
- "Corvane Medical" under Customers (valid without a row)
- "meeting with Corvane Medical" under event (unlabelled)
- "diep lifting limit" under Problems (unlabelled)

Re-flagged nodes (0):

- none

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (1):

- ux-aj09: "forklift tire leak" (Problems) offered dbo_Equipment FL-TOYOTA; class tied in dbo_Maintenance: right

Worker's nodes tied to a key that is no row or a row of another class (10):

- "3260356" (Jobs) tied to job:3260356
- "3260372" (Jobs) tied to job:3260372
- "PO 4471" (Customer orders) tied to sales_order:51007
- "3260357" (Jobs) tied to job:3260357
- "CNC 2 warm-up problem" (Problems) tied to maintenance:1
- "job 3260410" (Jobs) tied to job:3260410
- "forklift tire leak" (Problems) tied to maintenance:8
- "Brightline's PO" (Customer orders) tied to sales_order:51036
- "job 3260455" (Jobs) tied to job:3260455
- "three saw blades" (Purchases) tied to purchase_order:4

Same-name marks (12):

- ux-aa03: "Vertical machining center" i29 [work_center:cnc 1] vs "Vertical machining center" i30 [work_center:cnc 2]: settled to i29, right
- ux-aa07: "Diep" i22 [employee:ngud] vs "NGDT" i21 [employee:ngdt]: settled to i22, right
- ux-aa13: "Vertical machining center" i30 [work_center:cnc 2] vs "Vertical machining center" i29 [work_center:cnc 1]: settled to i30, right
- ux-ab02: "Vertical machining center" i30 [work_center:cnc 2] vs "Vertical machining center" i29 [work_center:cnc 1]: settled to i30, right
- ux-ab02: "Diep" i22 [employee:ngud] vs "NGDT" i21 [employee:ngdt]: settled to i22, right
- ux-ab06: "Diep" i22 [employee:ngud] vs "NGDT" i21 [employee:ngdt]: settled to i22, right
- ux-ad03: "Diep" i22 [employee:ngud] vs "NGDT" i21 [employee:ngdt]: settled to i22, right
- ux-ag03: "Exatron floaters" i46 [material:epp-d98-2-b] vs "EPP-D98" i45 [material:epp-d98-1-a]: settled to i46, not the expected row
- ux-ak03: "Exatron floaters" i46 [material:epp-d98-2-b] vs "EPP-D98" i45 [material:epp-d98-1-a]: settled to i46, not the expected row
- ux-an02: "Exatron floaters" i46 [material:epp-d98-2-b] vs "EPP-D98" i45 [material:epp-d98-1-a]: settled to i46, not the expected row
- ux-aq01: "Diep" i22 [employee:ngud] vs "NGDT" i21 [employee:ngdt]: settled to i22, right
- ux-aw10: "Diep" i22 [employee:ngud] vs "NGDT" i21 [employee:ngdt]: settled to i22, right

Duplicates (2):

- "Hyd-Mech blade" i57 (equipment:saw-blade) after i28 (seeded), merged into it by a key
- "Saturday overtime time and a half" i94 (employee:alexr) after i16 (seeded), merged into it by a key

Links to a seeded node the key does not expect (20):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "Hyd-Mech" (vendor:hydmech)
- marker-5: "SAW" (work_center:saw)
- marker-5: "Band saw blade stock" (equipment:saw-blade)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "Pin gage set" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-z05: "SHIPPING" (work_center:shipping)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ai06: "Alexander Ruiz" (employee:alexr)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (60):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "gauge" (2 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "gage" (2 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "cohu pricing" (2 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260356: search "3260356" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "HILL set" in Shop equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" in Shop equipment (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in Stations (5 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (11 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Stations (6 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in Our people (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" (4 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Stations (5 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "second shift CNC operator openings" (10 matches): plain rank 5, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (4 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (4 matches): plain rank 4, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas Reyes" (3 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron floaters" (6 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (4 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" in Vendors (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" in Our people (1 matches): plain rank 1, jev rank -
- ux-ao12 mssql:dbo_Customer:EXATRON: search "exatron dispute" (7 matches): plain rank 2, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (8 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (3 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (3 matches): plain rank 3, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blades" (2 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw" (2 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep lifting" (3 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 3

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (1):

- ux-ai06 "Saturday overtime time and a half" (Decisions): flagged none by score; true people; scores people 0.14, production 0.11, trade 0.07; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (57):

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
- "3260356" is under Jobs; its row job:3260356 wants Job
- "3260372" is under Jobs; its row job:3260372 wants Job
- "PO 4471" is under Customer orders; its row sales_order:51007 wants Sales Order
- "3260357" is under Jobs; its row job:3260357 wants Job
- "CNC 2 warm-up problem" is under Problems; its row maintenance:1 wants Maintenance Issue
- "job 3260410" is under Jobs; its row job:3260410 wants Job
- "forklift tire leak" is under Problems; its row maintenance:8 wants Maintenance Issue
- "Brightline's PO" is under Customer orders; its row sales_order:51036 wants Sales Order
- "job 3260455" is under Jobs; its row job:3260455 wants Job
- "three saw blades" is under Purchases; its row purchase_order:4 wants Purchase Order

Notes where the worker made no call (1):

- ux-am15

Nodes by class: agent 1, commitment 1, event 5, resource 2, decision 1, action 3, Our people 14, Companies we deal with 1, Customers 9, Vendors 11, Stations 10, Shop equipment 12, Material and parts 6, Stock we buy 3, Parts we make for customers 0, Jobs 5, Customer orders 4, Purchases 2, Maintenance work 0, Work done 1, Job steps 0, Time worked 2, Problems 9, Decisions 15.

The class tree outline-3-hb ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - Our people: 14
    - Companies we deal with: 1
        - Customers: 9
        - Vendors: 11
- commitment: 1
    - Jobs: 5
    - Customer orders: 4
    - Purchases: 2
    - Maintenance work: 0
- event: 5
    - decision: 1
        - Decisions: 15
    - action: 3
        - Work done: 1
            - Job steps: 0
            - Time worked: 2
    - Problems: 9
- resource: 2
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

Relationships between instances, each with how it stands against the source (89):

- exploration: "EPP-D98-1-A" [matching Copperhead socket parts for, made with] "EPP-D98-2-B" (no Job row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-2: "Year-end bonus pool" [is filed under the name] "Trirniox" -> not judged
- marker-4: "Traernax Lindqvist" [is hired for] "Second shift staffing plan" -> not judged
- marker-4: "Grazzalt" [is assigned under] "Second shift staffing plan" -> not judged
- marker-4: "Staffing for second shift" [sets the hourly rate for] "Traernax Lindqvist" -> not judged
- marker-5: "Band saw blade stock" [came from] "Hyd-Mech"; "Band saw blade stock" depends on "Hyd-Mech" (no column and no table joins equipment and vendor) -> the source cannot hold it
- marker-5: "Band saw blade stock" [goes back to for resharpening] "Breskund"; "Band saw blade stock" depends on "Breskund" -> not judged
- marker-5: "Band saw blade stock" [is the blade on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-note 13: "Alexander Ruiz" [reported a backup on] "INSPECT-2" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-note 13: "3260356" [is a job for] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "3260356" [is a job for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is delayed by a backup on] "INSPECT-2"; "3260356" depends on "INSPECT-2" (through Job_Operation 5) -> agrees
- ux-note 14: "Exatron" [wants an earlier delivery of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m01: "INSPECT-2 down" [is a problem on] "INSPECT-2" -> not judged
- ux-m01: "EPP-D98-1-A" [waits because of] "INSPECT-2 down"; "EPP-D98-1-A" depends on "INSPECT-2 down" -> not judged
- ux-m01: "EPP-D98-2-B" [waits because of] "INSPECT-2 down"; "EPP-D98-2-B" depends on "INSPECT-2 down" -> not judged
- ux-m01: "EPP-D98-1-A" [is a part for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "EPP-D98-2-B" [is a part for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m03: "aetrium pricing" [is a pricing decision about] "Aetrium" -> not judged
- ux-m03: "aetrium pricing" [was raised by] "Karl Moberg" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-t07: "cohu pricing" [is a pricing decision about] "Cohu" -> not judged
- ux-v02: "compressor" [is serviced by] "John Henry Foster"; "compressor" depends on "John Henry Foster" -> not judged
- ux-w05: "lucas overtime" [is time worked by] "Lucas Petit" -> not judged
- ux-w05: "Exatron backlog" [is cleared by] "lucas overtime"; "Exatron backlog" depends on "lucas overtime" -> not judged
- ux-w05: "Exatron backlog" [is orders from] "Exatron" -> not judged
- ux-w11: "PO 4471" [is orders from] "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "PO 4471" [is to be moved ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-y02: "HILL" [invoiced] "Pin gage set" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260356" [is a job for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z01: "3260357" [is a job for] "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-z04: "Pin gage set" [was on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "HILL set" [is in use on] "INSPECT-2" -> not judged
- ux-z05: "thanksgiving closure" [closes] "the plant" -> not judged
- ux-z05: "thanksgiving closure" [reschedules shipping pickups at] "SHIPPING" -> not judged
- ux-aa03: "low coolant concentration on CNC 1" [is a problem on] "CNC 1" -> not judged
- ux-aa03: "coolant top-up on CNC 1" [fixes] "low coolant concentration on CNC 1" -> not judged
- ux-aa05: "forklift near miss" [is a problem on] "Toyota forklift" -> not judged
- ux-aa07: "diep pay rate" [is a pay decision about] "Diep Nguyen" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega"; "Marisol Vega" depends on "Brian Lowe" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "Diep Nguyen" [heard grinding at low RPM on] "CNC 2" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a worn spindle bearing on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "Replacement bearing" [is a replacement bearing for] "CNC 2"; "CNC 2" depends on "Replacement bearing" -> not judged
- ux-ab02: "Replacement bearing" [is ordered from] "the machine builder" -> not judged
- ux-ab05: "repeat order" [is placed by] "Exatron" -> not judged
- ux-ab05: "repeat order" [is the repeat order for] "3260357" -> not judged
- ux-ab05: "repeat order" [needs the 4140 bar bought before Dec 1 as] "4140-BAR-1.25"; "repeat order" depends on "4140-BAR-1.25" -> not judged
- ux-ab06: "second shift hiring" [covers the idle gap on] "CNC 3"; "second shift hiring" depends on "CNC 3" -> not judged
- ux-ab06: "second shift hiring" [will have Diep train its first starter] "Diep Nguyen" -> not judged
- ux-ac13: "TI-BAR-1" [is stored on] "C1" -> not judged
- ux-ad03: "tomas first week" [is time worked by] "Tomas Reyes" -> not judged
- ux-ad03: "tomas first week" [was worked on] "CNC 3" -> not judged
- ux-ad03: "tomas solo setups" [is a decision about] "Tomas Reyes" -> not judged
- ux-ad03: "tomas solo setups" [was announced by] "Diep Nguyen" -> not judged
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-af04: "Exatron burr problem" [is a problem on parts made for] "Exatron" -> not judged
- ux-af04: "no plans for layoffs" [answers layoff rumors raised after] "Exatron" -> not judged
- ux-ag03: "job 3260410" [is a job for] "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "job 3260410" [is a job for] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-ai04: "Brightline Medical" [agreed to] "Brightline price hold" -> not judged
- ux-aj02: "floater due date moved" [moves the due date for] "EPP-D98-2-B" -> not judged
- ux-aj02: "floater due date moved" [decided by] "Exatron" -> not judged
- ux-aj10: "tomas 90-day review" [is the review passed by] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [shipped] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [shipment delivered to] "Exatron" -> not judged
- ux-al04: "Brightline's PO" [is placed by] "Brightline Medical" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "Brightline's PO" [is an order for] "BL-BLANK-100" (through Job 3260455) -> agrees
- ux-al04: "job 3260455" [is a job for] "Brightline Medical" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-al04: "job 3260455" [is the job for] "Brightline's PO"; "Brightline's PO" depends on "job 3260455" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-am06: "Andre" [is placed by] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is the injury of] "Tomas Reyes" -> not judged
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an15: "forklift certification" [is a certification to be earned by] "Kayla"; "forklift certification" depends on "Kayla" -> not judged
- ux-ao04: "kayla extended" [extends the temp assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute raised by] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is a purchase of saw blades for] "SAW" (no column and no table joins purchase_order and work_center) -> the source cannot hold it
- ux-aq10: "layoff plan" [lays off two people if the volume of] "Exatron" -> not judged
- ux-aq12: "meeting with Corvane Medical" [is a meeting with] "Corvane Medical" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au13: "mats" [helps work on] "CNC 3" -> not judged
- ux-aw10: "diep lifting limit" [is a lifting limit on] "Diep Nguyen" -> not judged

Phrases used (70):

- is a job for (8)
- is a problem on (4)
- is placed by (3)
- waits because of (2)
- is a part for (2)
- is a pricing decision about (2)
- is time worked by (2)
- is orders from (2)
- holds (2)
- quoted cheaper than (2)
- matching copperhead socket parts for, made with (1)
- is in early talks to buy (1)
- is filed under the name (1)
- is hired for (1)
- is assigned under (1)
- sets the hourly rate for (1)
- came from (1)
- goes back to for resharpening (1)
- is the blade on (1)
- reported a backup on (1)
- is delayed by a backup on (1)
- wants an earlier delivery of (1)
- was raised by (1)
- is serviced by (1)
- is cleared by (1)
- is to be moved ahead of (1)
- invoiced (1)
- is waiting on (1)
- was on (1)
- is in use on (1)
- closes (1)
- reschedules shipping pickups at (1)
- fixes (1)
- is a pay decision about (1)
- covers shipping sign-off for (1)
- heard grinding at low rpm on (1)
- is a worn spindle bearing on (1)
- is a replacement bearing for (1)
- is ordered from (1)
- is the repeat order for (1)
- needs the 4140 bar bought before dec 1 as (1)
- covers the idle gap on (1)
- will have diep train its first starter (1)
- is stored on (1)
- was worked on (1)
- is a decision about (1)
- was announced by (1)
- is a problem on parts made for (1)
- answers layoff rumors raised after (1)
- holds the unit price of (1)
- agreed to (1)
- moves the due date for (1)
- decided by (1)
- is the review passed by (1)
- shipped (1)
- shipment delivered to (1)
- is an order for (1)
- is the job for (1)
- is the injury of (1)
- raises the price of (1)
- is a certification to be earned by (1)
- extends the temp assignment of (1)
- is a dispute raised by (1)
- is running (1)
- is a purchase of saw blades for (1)
- lays off two people if the volume of (1)
- is a meeting with (1)
- is posted next to (1)
- helps work on (1)
- is a lifting limit on (1)

Dependencies (16):

- marker-5: "Band saw blade stock" [came from] "Hyd-Mech"; "Band saw blade stock" depends on "Hyd-Mech"
- marker-5: "Band saw blade stock" [goes back to for resharpening] "Breskund"; "Band saw blade stock" depends on "Breskund"
- ux-note 13: "3260356" [is delayed by a backup on] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "EPP-D98-1-A" [waits because of] "INSPECT-2 down"; "EPP-D98-1-A" depends on "INSPECT-2 down"
- ux-m01: "EPP-D98-2-B" [waits because of] "INSPECT-2 down"; "EPP-D98-2-B" depends on "INSPECT-2 down"
- ux-v02: "compressor" [is serviced by] "John Henry Foster"; "compressor" depends on "John Henry Foster"
- ux-w05: "Exatron backlog" [is cleared by] "lucas overtime"; "Exatron backlog" depends on "lucas overtime"
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega"; "Marisol Vega" depends on "Brian Lowe"
- ux-ab02: "Replacement bearing" [is a replacement bearing for] "CNC 2"; "CNC 2" depends on "Replacement bearing"
- ux-ab05: "repeat order" [needs the 4140 bar bought before Dec 1 as] "4140-BAR-1.25"; "repeat order" depends on "4140-BAR-1.25"
- ux-ab06: "second shift hiring" [covers the idle gap on] "CNC 3"; "second shift hiring" depends on "CNC 3"
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-al04: "job 3260455" [is the job for] "Brightline's PO"; "Brightline's PO" depends on "job 3260455"
- ux-am06: "Andre" [is placed by] "Staffmark"; "Andre" depends on "Staffmark"
- ux-an15: "forklift certification" [is a certification to be earned by] "Kayla"; "forklift certification" depends on "Kayla"

Relationships that contradict the source (1):

- ux-w11: "PO 4471" [is to be moved ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)

Relationships the source cannot hold (3):

- marker-5: "Band saw blade stock" [came from] "Hyd-Mech"; "Band saw blade stock" depends on "Hyd-Mech" (no column and no table joins equipment and vendor)
- ux-y02: "HILL" [invoiced] "Pin gage set" (no column and no table joins vendor and equipment)
- ux-aq07: "three saw blades" [is a purchase of saw blades for] "SAW" (no column and no table joins purchase_order and work_center)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (6):

- exploration: "EPP-D98-1-A" [matching Copperhead socket parts for, made with] "EPP-D98-2-B" (no Job row points at both)
- ux-note 13: "Alexander Ruiz" [reported a backup on] "INSPECT-2" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega"; "Marisol Vega" depends on "Brian Lowe" (no Time_Punch row points at both)
- ux-ab02: "Diep Nguyen" [heard grinding at low RPM on] "CNC 2" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)

Relationships with an unwanted node at an end (15):

- marker-2: "Year-end bonus pool" [is filed under the name] "Trirniox"
- ux-v02: "compressor" [is serviced by] "John Henry Foster"; "compressor" depends on "John Henry Foster"
- ux-z05: "thanksgiving closure" [closes] "the plant"
- ux-z05: "thanksgiving closure" [reschedules shipping pickups at] "SHIPPING"
- ux-ab02: "Replacement bearing" [is a replacement bearing for] "CNC 2"; "CNC 2" depends on "Replacement bearing"
- ux-ab02: "Replacement bearing" [is ordered from] "the machine builder"
- ux-ac13: "TI-BAR-1" [is stored on] "C1"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-af04: "Exatron burr problem" [is a problem on parts made for] "Exatron"
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-ai04: "Brightline Medical" [agreed to] "Brightline price hold"
- ux-am12: "tomas injury" [is the injury of] "Tomas Reyes"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (18):

- marker-5: created dbo_Maintenance 3, filed on "Band saw blade stock" (Shop equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Stations): the node's own row
- ux-m01: created dbo_Maintenance 4, filed on "INSPECT-2 down" (Problems): no node stands for that row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Jobs): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Jobs): the node's own row
- ux-z04: created dbo_Maintenance 5, filed on "Pin gage set" (Shop equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 6, filed on "low coolant concentration on CNC 1" (Problems): no node stands for that row
- ux-aa05: created dbo_Maintenance 7, filed on "forklift near miss" (Problems): no node stands for that row
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (Problems): the node's own row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Stations): the node's own row
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140-BAR-1.25" (Stock we buy): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "repeat order" (Customer orders): no node stands for that row
- ux-aj02: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (Material and parts): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "EPP-D98-2-B" (Material and parts): the row's node is "job 3260410", related to it [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 8, filed on "forklift tire leak" (Problems): the node's own row
- ux-ak03: updated dbo_Job 3260357, filed on "first floaters shipped" (action): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (Purchases): the node's own row
- ux-at03: created dbo_Maintenance 9, filed on "coffee maker broken" (Problems): no node stands for that row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (11):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-aj02: mssql:dbo_Customer:EXATRON
- ux-am02: mssql:dbo_Job:3260455
- ux-am02: mssql:dbo_Customer:BRIGHTLINE
- ux-am12: mssql:dbo_Employee:REYT
- ux-am15: mssql:dbo_Employee:REYT
- ux-am15: mssql:dbo_Work_Center:DEBURR
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-au13: mssql:dbo_Work_Center:CNC 3

Links to a wrong row (1):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro

Unwanted nodes (16):

- "Trirniox" (Decisions): Trirniox
- "Year-end bonus pool" (Decisions): the bonus pool
- "break room fridge" (Shop equipment): break room fridge
- "holiday party" (event): holiday party
- "compressor" (Shop equipment): compressor
- "thanksgiving closure" (event): the note's own event
- "Replacement bearing" (Purchases): the spindle bearing
- "the machine builder" (Vendors): the machine builder
- "C1" (Shop equipment): rack C1
- "C2" (Shop equipment): rack C2
- "Exatron burr problem" (Problems): the Exatron burr problem
- "Brightline price hold" (Decisions): the note's own subject
- "tomas injury" (Problems): the note's own event
- "time clock" (Shop equipment): time clock
- "holiday schedule" (resource): holiday schedule
- "break room coffee maker" (Shop equipment): coffee maker

Unlabelled nodes (33):

- "Skanduzz" (agent, from marker-1)
- "Staffing for second shift" (Decisions, from marker-4)
- "Second shift staffing plan" (event, from marker-4)
- "INSPECT-2 down" (Problems, from ux-m01)
- "aetrium pricing" (Decisions, from ux-m03)
- "cohu pricing" (Decisions, from ux-t07)
- "lucas overtime" (Time worked, from ux-w05)
- "Exatron backlog" (Customer orders, from ux-w05)
- "the plant" (resource, from ux-z05)
- "low coolant concentration on CNC 1" (Problems, from ux-aa03)
- "coolant top-up on CNC 1" (Work done, from ux-aa03)
- "forklift near miss" (Problems, from ux-aa05)
- "diep pay rate" (Decisions, from ux-aa07)
- "repeat order" (Customer orders, from ux-ab05)
- "second shift hiring" (action, from ux-ab06)
- "tomas first week" (Time worked, from ux-ad03)
- "tomas solo setups" (Decisions, from ux-ad03)
- "coolant dosing" (Decisions, from ux-ae15)
- "no plans for layoffs" (Decisions, from ux-af04)
- "floater due date moved" (Decisions, from ux-aj02)
- "tomas 90-day review" (action, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (Decisions, from ux-ak06)
- "exatron price increase" (Decisions, from ux-an02)
- "forklift certification" (commitment, from ux-an15)
- "kayla extended" (Decisions, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "layoff plan" (Decisions, from ux-aq10)
- "meeting with Corvane Medical" (event, from ux-aq12)
- "coffee maker broken" (Problems, from ux-at03)
- "mats" (Shop equipment, from ux-au13)
- "owner retiring" (decision, from ux-av06)
- "diep lifting limit" (Problems, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Companies we deal with; likely trade; not-found note)
- "Kvouskirk Metals" (Vendors; likely trade; not-found note)
- "Traernax Lindqvist" (Our people; likely people; not-found note)
- "Grazzalt" (Our people; likely people; not-found note)
- "Breskund" (Vendors; likely trade; not-found note)
- "Glioxiomb Instruments" (Customers; likely trade; not-found note)
- "Darrin S." (Our people; likely people; not-found note)
- "HILL set" (Shop equipment; likely production; not-found note)
- "Andre" (Our people; likely people; not-found note)
- "Kayla" (Our people; likely people; not-found note)
- "Corvane Medical" (Customers; likely trade; not-found note)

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

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-ai06 "Saturday overtime time and a half" (Decisions): related none by score (people 0.14, production 0.11, trade 0.07); true people; the caller tied it to its row all the same

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (21):

- marker-1 "Vrothaerk Machining" (Companies we deal with): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (Vendors): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (Our people): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (Our people): related people by the class node (); valid without a row
- marker-5 "Breskund" (Vendors): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (Customers): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (Our people): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (Shop equipment): related production by the class node (); unwanted
- ux-v02 "compressor" (Shop equipment): related production by the class node (); unwanted
- ux-z04 "HILL set" (Shop equipment): related production by the class node (); valid without a row
- ux-ab02 "Replacement bearing" (Purchases): related trade by the class node (); unwanted
- ux-ab02 "the machine builder" (Vendors): related trade by the class node (); unwanted
- ux-ac13 "C1" (Shop equipment): related production by the class node (); unwanted
- ux-ac13 "C2" (Shop equipment): related production by the class node (); unwanted
- ux-af04 "Exatron burr problem" (Problems): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-am06 "Andre" (Our people): related people by the class node (); valid without a row
- ux-am12 "tomas injury" (Problems): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-an15 "Kayla" (Our people): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (Customers): related trade by the class node (); valid without a row
- ux-as08 "time clock" (Shop equipment): related production by the class node (); unwanted
- ux-at03 "break room coffee maker" (Shop equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (4):

- "Alexander Ruiz" people dbo_Employee ALEXR: returns 2 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee", "first": 2, "select": "Employee,First_Name,Last_Name,Department"}
- "Toyota forklift" production dbo_Equipment FL-TOYOTA: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "first": 100}
- "EPP-D98-2-B" production dbo_Material EPP-D98-2-B: returns 2 rows, the keyed row among them; production_read_records {"entity": "dbo_Material", "filter": "Material eq 'EPP-D98-2-B' or Material eq 'EPP-D98-1-A'", "select": "Material,D
- "forklift tire leak" production dbo_Maintenance 8: returns 9 rows, the keyed row among them; production_read_records {"entity": "dbo_Maintenance", "select": "Maintenance,Equipment,Work_Center,Description,Status"}

Stored views by class (10):

- Customers: 9 views, 3 forms
- Vendors: 6 views, 4 forms
- Our people: 10 views, 8 forms
- Shop equipment: 3 views, 3 forms
- Stations: 10 views, 4 forms
- Stock we buy: 3 views, 2 forms
- Material and parts: 8 views, 5 forms
- Jobs: 5 views, 3 forms
- Customer orders: 2 views, 2 forms
- Problems: 2 views, 2 forms

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i57: filed on i57 "Hyd-Mech blade" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i36: filed on i36 "INSPECT-2" (the row the node is tied to)
- ux-m01: created dbo_Maintenance 4, named i62: filed on i62 "INSPECT-2 down" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i66: filed on i66 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i60: filed on i60 "3260356" (the row the node is tied to)
- ux-z04: created dbo_Maintenance 5, named i27: filed on i27 "Pin gage set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 6, named i76: filed on i76 "low coolant concentration on CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 7, named i78: filed on i78 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i80: filed on i80 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i30: filed on i30 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i39: filed on i39 "4140-BAR-1.25" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i83: filed on i83 "repeat order" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i46: filed on i46 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i46: filed on i46 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 8, named i96: filed on i96 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i98: filed on i98 "first floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i109: filed on i109 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 9, named i116: filed on i116 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (0):

- none

New nodes with a likely relationship the caller never came back for (13):

- "Montana Instruments" (Customers, from undefined; has a row)
- "Metal Supply Co" (Vendors, from undefined; has a row)
- "Staffmark" (Vendors, from undefined; has a row)
- "Diep Nguyen" (Our people, from undefined; has a row)
- "Hyster forklift" (Shop equipment, from undefined; has a row)
- "CNC 4" (Stations, from undefined; has a row)
- "DEBURR" (Stations, from undefined; has a row)
- "FINAL INSP" (Stations, from undefined; has a row)
- "AET-BRG-HSG" (Material and parts, from undefined; has a row)
- "COH-SKT-220" (Material and parts, from undefined; has a row)
- "TORO-SHAFT-7" (Material and parts, from undefined; has a row)
- "Exatron backlog" (Customer orders, from ux-w05; unlabelled)
- "coolant top-up on CNC 1" (Work done, from ux-aa03; unlabelled)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 6: {"Maintenance":6,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4%, below the 6-8% target. Topped up and rechecked at 7%.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at the dock: Toyota forklift backed up without backup beeper working; nobody hurt. Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; operator reports slow spindle warm-up. Diagnosed 2026-11-10: worn spindle bearing - Diep Nguyen heard grinding at low RPM. Replacement bearing ordered from the machine builder, about 10 days out; run CNC 2 at reduced speed until replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibration" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech band saw blade; old blade goes back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"INSPECT-2","Opened":"2026-11-03","Description":"Gauge needs recalibration - INSPECT-2 (in-process inspection, gage bench) down until gauge is recalibrated; reported by Lucas Petit 2026-11-03","Status":"Open"}
- ux-z04: created Maintenance 5: {"Maintenance":5,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gage set (GAGE-PIN-OLD) retired from INSPECT-2; new HILL pin gage set in use from 2026-11-08","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing diagnosed 2026-11-10; run at reduced speed until replacement bearing arrives (~10 days out). See maintenance ticket 1."
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in (4140-BAR-1.25) for Exatron repeat of job 3260357; buy before Dec 1 price increase","Order_Date":"2026-11-10","Status":"Open","Amount":null}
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

- graph_relate {"a":"low coolant concentration","b":"i29","dependency":"none","how":"is a problem on"} -> both ends must be nodes: no instance \
- graph_relate {"a":"coolant top-up","b":"i29","dependency":"none","how":"is done on"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i83","b":"i39","dependency":"a depends on b","how":"needs the 4140 bar bought before the December 1 price increase, as"} -> give \

Caller calls refused (25):

- production_create_record {"data":{"Description":"Swapped the Hyd-Mech band saw blade; old blade goes back to Breskund for resharpening","Equipment":"SAW-BLADE","Status":"Closed"},"entity":"dbo_Ma -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"entity":"dbo_Maintenance","data":{"Work_Center":"INSPECT-2","Status":"Open","Description":"Gauge needs recalibration - INSPECT-2 (in-process inspection, gage bench) dow -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_update_record {"data":{"Status":"Retired"},"entity":"dbo_Equipment","keys":{"Equipment":"GAGE-PIN-OLD"}} -> Missing required argument \u0027fields\u0027.
- production_create_record {"data":{"Description":"HILL pin gage set","Location":"INSPECT-2","Status":"In service","Work_Center":"INSPECT-2"},"entity":"dbo_Equipment","node":"i73"} -> Permission denied for create on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Create operation for this entity.
- production_update_record {"entity":"dbo_Equipment","fields":{"Status":"Retired"},"keys":{"Equipment":"GAGE-PIN-OLD"}} -> Permission denied for update on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i83"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":null,"Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i83"} -> Request validation failed: Invalid value for field Customer_PO in request body.
- graph_settle {"node":"i83","section":"s32"} -> i83 is not marked as the same name as another node in s32
- production_read_records {"entity":"dbo_Work_Center","filter":"Work_Center eq 'CNC 3'","orderby":["Work_Center asc"],"first":5,"after":"none"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"TI-BAR-1"},"node":"i41"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- people_read_records {"entity":"dbo_Time_Punch","filter":"Punch_In ge 2026-11-14T00:00:00 and Punch_In lt 2026-11-15T00:00:00","orderby":"['Punch_In asc']","select":"Employee,Job,Work_Center, -> Unexpected error occurred in ReadRecordsTool.
- people_read_records {"entity":"dbo_Time_Punch","filter":"Punch_In ge '2026-11-14T00:00:00' and Punch_In lt '2026-11-15T00:00:00'","orderby":["Punch_In asc"],"select":"Employee,Job,Work_Cente -> A binary operator with incompatible types was detected. Found operand types \u0027Edm.DateTimeOffset\u0027 and \u0027Edm.String\u0027 for op
- production_read_records {"entity":"dbo_Job","filter":"contains(Part_Number,'FLO')","first":20} -> $filter query parameter is not well formed.
- production_create_record {"data":{"Description":"Slow leak in front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i96"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_read_worked {"key":"FL-TOYOTA","node":"i96","read":"r126"} -> not tied: i96 is an instance of Problems, and the instances of that class already tied to rows are all in dbo_Maintenance, not in dbo_Equipm
- production_read_records {"entity":"dbo_Material","filter":"Material eq 'BL-BLANK-100'","orderby":["Material asc"],"first":5,"after":"[hidden placeholder token - do not use]"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- people_read_records {"entity":"dbo_Employee","filter":"Name eq 'Tomas'"} -> Could not find a property named \u0027Name\u0027 on type \u0027default_namespace.dbo_Employee.dbo.Employee\u0027.
- people_read_records {"select":"Employee,Date,Status","entity":"dbo_Time_Punch","filter":"Employee eq 'REYT'"} -> Invalid field to be returned requested: Date
- people_read_records {"entity":"dbo_Employee","filter":"contains(Last_Name,'Tomas') or contains(First_Name,'Tomas')"} -> $filter query parameter is not well formed.
- people_read_records {"entity":"dbo_Employee","filter":"contains(Last_Name,'Tomas') or contains(First_Name,'Tomas') or contains(Employee,'TOMAS')","first":5} -> $filter query parameter is not well formed.
- people_read_records {"entity":"dbo_Employee","filter":"contains(First_Name,'Tomas')","first":5} -> $filter query parameter is not well formed.
- people_read_records {"entity":"dbo_Employee","filter":"name eq 'Kayla'"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Employee.dbo.Employee\u0027.
- people_read_records {"entity":"dbo_Employee","first":50,"after":"0"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- people_read_records {"entity":"dbo_Employee","filter":"contains(First_Name,'Kay') or contains(Last_Name,'Kay')"} -> $filter query parameter is not well formed.
- people_read_records {"entity":"dbo_Employee","first":1,"select":"*"} -> Invalid field to be returned requested: *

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

## ingest-1-hb

New nodes made with no search for that name before it (1):

- ux-ar02: "20 sample parts" (searched for "Corvane", "Corvane Medical")

Expected links to an existing node, (a), not linked (3):

- ux-m01: mssql:dbo_Customer:EXATRON (existing i5 "EXATRON"): not linked
- ux-au13: mssql:dbo_Work_Center:CNC 3 (existing i18 "CNC 3"): not linked
- ux-aw10: mssql:dbo_Employee:NGUD (existing i45 "Diep"): not linked

Expected links to an existing node, (b), not linked (2):

- ux-am12: mssql:dbo_Employee:REYT (existing i46 "Tomas"): not linked; searches: "Tomas"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i11 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw"

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i79 "3260455"): not linked; searches: "Brightline blanks", "blanks", "Brightline"

Where the recurring names landed (13):

- "CNC 1" under work_center (has a row)
- "CNC 2" under work_center (has a row)
- "cnc 2 spindle bearing" under maintenance_ticket (has a row)
- "C1" under work_center (unwanted)
- "C2" under work_center (unwanted)
- "Exatron burr problem" under event (unwanted)
- "brightline price hold" under commitment (unwanted)
- "tomas injury" under event (unwanted)
- "Kayla" under employee (valid without a row)
- "Kayla's temp assignment" under commitment (unlabelled)
- "Corvane Medical" under trading_partner (valid without a row)
- "Kayla's permanent job" under commitment (unlabelled)
- "diep lifting limit" under decision (unlabelled)

Re-flagged nodes (1):

- ux-ak06 "payroll" (agent): none by score; true no row

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (8):

- "3260356" (production_job) tied to job:3260356
- "3260372" (production_job) tied to job:3260372
- "PO 4471" (sales_order) tied to sales_order:51007
- "3260357" (production_job) tied to job:3260357
- "cnc 2 spindle bearing" (maintenance_ticket) tied to maintenance:1
- "3260410" (production_job) tied to job:3260410
- "Brightline's PO" (sales_order) tied to sales_order:51036
- "3260455" (production_job) tied to job:3260455

Same-name marks (5):

- ux-aa07: "Diep" i45 [employee:ngud] vs "NGDT" i44 [employee:ngdt]: settled to i45, right
- ux-ab02: "Diep" i45 [employee:ngud] vs "NGDT" i44 [employee:ngdt]: settled to i45, right
- ux-ab06: "Diep" i45 [employee:ngud] vs "NGDT" i44 [employee:ngdt]: settled to i45, right
- ux-ad03: "Diep" i45 [employee:ngud] vs "NGDT" i44 [employee:ngdt]: settled to i45, right
- ux-aq01: "Diep" i45 [employee:ngud] vs "NGDT" i44 [employee:ngdt]: settled to i45, right

Duplicates (0):

- none

Links to a seeded node the key does not expect (22):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "Band saw blade stock" (equipment:saw-blade)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "Pin gage set" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-z05: "SHIPPING" (work_center:shipping)
- ux-aa05: "SHIPPING" (work_center:shipping)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq07: "Band saw blade stock" (equipment:saw-blade)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (68):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in work_center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in trading_partner (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B COPPERHEAD SOCKET FLOATER" (6 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "INSPECT-2" (4 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" in employee (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in trading_partner (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "Foster" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in employee (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron backlog" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" in trading_partner (1 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260356: search "3260356" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" in work_center (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "new pin gage set" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "GAGE-PIN-NEW" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "HILL set" (2 matches): plain rank 2, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL set" (2 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in work_center (5 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC" in work_center (5 matches): plain rank 5, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" in equipment (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (5 matches): plain rank 5, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in work_center (6 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in employee (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" (3 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Employee:NGUD: search "Diep" in employee (2 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in work_center (5 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "bar" in raw_material (3 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (4 matches): plain rank 3, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "bar" in raw_material (3 matches): plain rank 3, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (4 matches): plain rank 4, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (2 matches): plain rank 2, jev rank -; linked
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline blanks" (5 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer's" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" in employee (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr" in work_center (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in work_center (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw" (2 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (3):

- graph_relate: 3
- graph_update_instance: 1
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

Nodes with a row that are not under an accepted class (55):

- "Aetrium" is under trading_partner; its row customer:aetrium wants Customer
- "Brightline Medical" is under trading_partner; its row customer:brightline wants Customer
- "BSE" is under trading_partner; its row customer:bse wants Customer
- "Cohu" is under trading_partner; its row customer:cohu-ca wants Customer
- "Exatron" is under trading_partner; its row customer:exatron wants Customer
- "Montana Instruments" is under trading_partner; its row customer:montana wants Customer
- "Toro" is under trading_partner; its row customer:toro wants Customer
- "Blaser" is under trading_partner; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under trading_partner; its row vendor:hangster wants Vendor
- "HILL" is under trading_partner; its row vendor:hill wants Vendor
- "Hyd-Mech" is under trading_partner; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under trading_partner; its row vendor:johnh wants Vendor
- "Master Fluid" is under trading_partner; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under trading_partner; its row vendor:metalsup wants Vendor
- "Staffmark" is under trading_partner; its row vendor:staffmrk wants Vendor
- "CNC 1" is under work_center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under work_center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under work_center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under work_center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under work_center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under work_center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under work_center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under work_center; its row work_center:inspect-2 wants Work Center
- "SAW" is under work_center; its row work_center:saw wants Work Center
- "SHIPPING" is under work_center; its row work_center:shipping wants Work Center
- "4140-BAR-1.25" is under raw_material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under raw_material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under raw_material; its row material:ti-bar-1 wants Material
- "AET-BRG-HSG" is under finished_part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under finished_part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under finished_part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under finished_part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under finished_part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under finished_part; its row material:toro-shaft-7 wants Material
- "Hyster forklift" is under equipment; its row equipment:fl-hyster wants Equipment
- "Toyota forklift" is under equipment; its row equipment:fl-toyota wants Equipment
- "Pin gage set" is under equipment; its row equipment:gage-pin-old wants Equipment
- "Band saw blade stock" is under equipment; its row equipment:saw-blade wants Equipment
- "Alexander Ruiz" is under employee; its row employee:alexr wants Employee
- "John Fraley" is under employee; its row employee:fraj wants Employee
- "Karl Moberg" is under employee; its row employee:karlm wants Employee
- "Brian Lowe" is under employee; its row employee:lowb wants Employee
- "Lucas Petit" is under employee; its row employee:lucasp wants Employee
- "Diep Nguyen" is under employee; its row employee:ngdt wants Employee
- "Diep Nguyen" is under employee; its row employee:ngud wants Employee
- "Tomas Reyes" is under employee; its row employee:reyt wants Employee
- "Marisol Vega" is under employee; its row employee:vegm wants Employee
- "3260356" is under production_job; its row job:3260356 wants Job
- "3260372" is under production_job; its row job:3260372 wants Job
- "PO 4471" is under sales_order; its row sales_order:51007 wants Sales Order
- "3260357" is under production_job; its row job:3260357 wants Job
- "cnc 2 spindle bearing" is under maintenance_ticket; its row maintenance:1 wants Maintenance Issue
- "3260410" is under production_job; its row job:3260410 wants Job
- "Brightline's PO" is under sales_order; its row sales_order:51036 wants Sales Order
- "3260455" is under production_job; its row job:3260455 wants Job

Notes where the worker made no call (0):

- none

Nodes by class: agent 3, commitment 6, event 5, resource 2, decision 4, action 1, employee 12, trading_partner 20, work_center 12, equipment 10, inventory_item 1, raw_material 3, finished_part 6, order 0, sales_order 2, purchase_order 0, production_job 5, job_operation 0, maintenance_ticket 2, time_punch 0.

The class tree ingest-1-hb ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 3
    - employee: 12
    - trading_partner: 20
- commitment: 6
    - order: 0
        - sales_order: 2
        - purchase_order: 0
    - production_job: 5
    - job_operation: 0
    - maintenance_ticket: 2
- event: 5
    - decision: 4
    - action: 1
        - time_punch: 0
- resource: 2
    - work_center: 12
    - equipment: 10
    - inventory_item: 1
        - raw_material: 3
        - finished_part: 6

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

Relationships between instances, each with how it stands against the source (72):

- marker-2: "Bonus pool" [is filed under the name] "Trirniox" -> not judged
- marker-4: "Grazzalt" [covers setups until trained] "Traernax Lindqvist" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "Band saw blade stock" [is supplied by] "Hyd-Mech" (no column and no table joins equipment and vendor) -> the source cannot hold it
- marker-5: "Band saw blade stock" [goes back to for resharpening] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is a job to make] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "3260356" [is delayed by the backup at] "INSPECT-2"; "3260356" depends on "INSPECT-2" (through Job_Operation 5) -> agrees
- ux-note 14: "EPP-D98-2-B" [is wanted earlier by] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m01: "EPP-D98-1-A" [waits for (is down at)] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits for (is down at)] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-t07: "COH-SKT-220" [is a socket part for] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "ux-z03" [is quoted service by] "John Henry Foster" -> not judged
- ux-w05: "Lucas Petit" [is working overtime to clear the backlog for] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a purchase order from] "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "PO 4471" [is to be moved ahead of the work for] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-y02: "Pin gage set" [is supplied by] "HILL" (no column and no table joins equipment and vendor) -> the source cannot hold it
- ux-z01: "3260357" [is waiting on FINAL INSP at] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z01: "3260357" [is a job for] "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-z01: "3260356" [is a job for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-z04: "new HILL set" [is stationed in] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [is a set supplied by] "HILL" -> not judged
- ux-z04: "Pin gage set" [is retired in favor of] "new HILL set" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "Toyota forklift" -> not judged
- ux-aa05: "forklift near miss" [happened at] "SHIPPING" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "cnc 2 spindle bearing" [is a repair of] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab05: "3260357" [is a repeat order placed by] "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab05: "4140-BAR-1.25" [is the stock to buy for] "3260357" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25) -> contradicts
- ux-ab06: "two second-shift CNC operator openings" [is an opening to staff] "CNC 3" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [is an opening the first hire will be trained by] "Diep Nguyen" -> not judged
- ux-ac13: "TI-BAR-1" [is kept in] "C1" -> not judged
- ux-ac13: "AL-6061-BAR-2" [is kept in] "C2" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep Nguyen" [says he can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "AL-6061-BAR-2" [is kept in] "C1" -> not judged
- ux-ad15: "TI-BAR-1" [is kept in] "C2" -> not judged
- ux-af04: "Exatron burr problem" [is a problem at] "Exatron" -> not judged
- ux-ag03: "3260410" [is a job to make] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ag03: "3260410" [is a job for] "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ai04: "brightline price hold" [is a price hold promised by] "Brightline Medical"; "Brightline Medical" depends on "brightline price hold" -> not judged
- ux-ai04: "brightline price hold" [holds the unit price for] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-aj10: "tomas review passed" [is an achievement by] "Tomas Reyes" -> not judged
- ux-ak03: "EPP-D98-2-B" [first 250 were shipped to] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-al04: "Brightline's PO" [is a purchase order from] "Brightline Medical" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "Brightline's PO" [is for 2,000 of] "BL-BLANK-100" (through Job 3260455) -> agrees
- ux-al04: "3260455" [is a job to make] "BL-BLANK-100" (Job.Part_Number of 3260455 is BL-BLANK-100) -> agrees
- ux-al04: "Brightline's PO" [is for the blanks on job] "3260455" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-al04: "3260455" [is a job for] "Brightline Medical" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-am02: "BL-BLANK-100" [are blanks for] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is assigned through] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am06: "ending Andre's assignment" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is an injury of] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on the bench at this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is working at the deburr bench instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "Exatron floater price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "Exatron floater price increase" [is a price increase for] "Exatron" -> not judged
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "Band saw blade stock" [is the blade stock for] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-ar02: "20 sample parts" [is wanted by] "Corvane Medical"; "20 sample parts" depends on "Corvane Medical" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker" [is down in] "break room fridge" -> not judged
- ux-au04: "Kayla's permanent job" [is the permanent job accepted by] "Kayla" -> not judged
- ux-au04: "Kayla's permanent job" [starts after] "Kayla's temp assignment"; "Kayla's temp assignment" depends on "Kayla's permanent job" -> not judged
- ux-au13: "new mats" [are installed at] "CNC 3" -> not judged
- ux-aw10: "diep lifting limit" [restricts the lifting of] "Diep Nguyen" -> not judged

Phrases used (57):

- is a job for (6)
- is kept in (4)
- is a job to make (3)
- covers setups on (2)
- is supplied by (2)
- waits for (is down at) (2)
- is a purchase order from (2)
- is quoted cheaper than (2)
- is filed under the name (1)
- covers setups until trained (1)
- goes back to for resharpening (1)
- is delayed by the backup at (1)
- is wanted earlier by (1)
- is a socket part for (1)
- is quoted service by (1)
- is working overtime to clear the backlog for (1)
- is to be moved ahead of the work for (1)
- is waiting on final insp at (1)
- is stationed in (1)
- is a set supplied by (1)
- is retired in favor of (1)
- is a near miss on (1)
- happened at (1)
- covers shipping sign-off for (1)
- is a repair of (1)
- is a repeat order placed by (1)
- is the stock to buy for (1)
- is an opening to staff (1)
- is an opening the first hire will be trained by (1)
- finished his first week on (1)
- says he can run setups on his own from next monday (1)
- is a problem at (1)
- is a price hold promised by (1)
- holds the unit price for (1)
- moved the due date of (1)
- is an achievement by (1)
- first 250 were shipped to (1)
- is for 2,000 of (1)
- is for the blanks on job (1)
- are blanks for (1)
- is assigned through (1)
- ends the assignment of (1)
- is an injury of (1)
- is on the bench at this week (1)
- is working at the deburr bench instead of (1)
- raises the price of (1)
- is a price increase for (1)
- is the temp assignment of (1)
- is running (1)
- is the blade stock for (1)
- is wanted by (1)
- is posted next to (1)
- is down in (1)
- is the permanent job accepted by (1)
- starts after (1)
- are installed at (1)
- restricts the lifting of (1)

Dependencies (9):

- ux-note 13: "3260356" [is delayed by the backup at] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "EPP-D98-1-A" [waits for (is down at)] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits for (is down at)] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-z01: "3260357" [is waiting on FINAL INSP at] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ai04: "brightline price hold" [is a price hold promised by] "Brightline Medical"; "Brightline Medical" depends on "brightline price hold"
- ux-ai04: "brightline price hold" [holds the unit price for] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-am06: "Andre" [is assigned through] "Staffmark"; "Andre" depends on "Staffmark"
- ux-ar02: "20 sample parts" [is wanted by] "Corvane Medical"; "20 sample parts" depends on "Corvane Medical"
- ux-au04: "Kayla's permanent job" [starts after] "Kayla's temp assignment"; "Kayla's temp assignment" depends on "Kayla's permanent job"

Relationships that contradict the source (2):

- ux-w11: "PO 4471" [is to be moved ahead of the work for] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)
- ux-ab05: "4140-BAR-1.25" [is the stock to buy for] "3260357" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25)

Relationships the source cannot hold (5):

- marker-5: "Band saw blade stock" [is supplied by] "Hyd-Mech" (no column and no table joins equipment and vendor)
- ux-m01: "EPP-D98-1-A" [waits for (is down at)] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits for (is down at)] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-w05: "Lucas Petit" [is working overtime to clear the backlog for] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "Pin gage set" [is supplied by] "HILL" (no column and no table joins equipment and vendor)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (7):

- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Diep Nguyen" [says he can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on the bench at this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is working at the deburr bench instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (13):

- marker-2: "Bonus pool" [is filed under the name] "Trirniox"
- ux-v02: "ux-z03" [is quoted service by] "John Henry Foster"
- ux-ac13: "TI-BAR-1" [is kept in] "C1"
- ux-ac13: "AL-6061-BAR-2" [is kept in] "C2"
- ux-ad15: "AL-6061-BAR-2" [is kept in] "C1"
- ux-ad15: "TI-BAR-1" [is kept in] "C2"
- ux-af04: "Exatron burr problem" [is a problem at] "Exatron"
- ux-ai04: "brightline price hold" [is a price hold promised by] "Brightline Medical"; "Brightline Medical" depends on "brightline price hold"
- ux-ai04: "brightline price hold" [holds the unit price for] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-am12: "tomas injury" [is an injury of] "Tomas Reyes"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker" [is down in] "break room fridge"
- ux-au13: "new mats" [are installed at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (12):

- marker-5: created dbo_Maintenance 3, filed on "Band saw blade stock" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (production_job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (production_job): the node's own row
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "SHIPPING" (work_center): the node's own row
- ux-aa03: created dbo_Maintenance 4, filed on "CNC 1" (work_center): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "forklift near miss" (event): no node stands for that row
- ux-ab02: updated dbo_Maintenance 1, filed on "cnc 2 spindle bearing" (maintenance_ticket): the node's own row
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140-BAR-1.25" (raw_material): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (finished_part): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "EPP-D98-2-B" (finished_part): the row's node is "3260410", related to it [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (maintenance_ticket): no node stands for that row
- ux-at03: created dbo_Maintenance 7, filed on "coffee maker" (equipment): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (8):

- ux-m01: mssql:dbo_Customer:EXATRON
- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-am02: mssql:dbo_Job:3260455
- ux-am12: mssql:dbo_Employee:REYT
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-au13: mssql:dbo_Work_Center:CNC 3
- ux-aw10: mssql:dbo_Employee:NGUD

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (17):

- "Bonus pool" (resource): the bonus pool
- "Trirniox" (agent): Trirniox
- "break room fridge" (equipment): break room fridge
- "holiday party" (event): holiday party
- "ux-z03" (equipment): ux-z03 (a note's code)
- "Thanksgiving closure" (event): the note's own event
- "C1" (work_center): rack C1
- "C2" (work_center): rack C2
- "new coolant" (inventory_item): the new coolant
- "Exatron burr problem" (event): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (maintenance_ticket): the note's own event
- "tomas injury" (event): the note's own event
- "holiday schedule" (resource): holiday schedule
- "time clock" (equipment): time clock
- "coffee maker" (equipment): coffee maker
- "new mats" (equipment): the new mats

Unlabelled nodes (12):

- "forklift near miss" (event, from ux-aa05)
- "the thing from Tuesday" (commitment, from ux-aa11)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "payroll" (agent, from ux-ai06)
- "tomas review passed" (action, from ux-aj10)
- "ending Andre's assignment" (decision, from ux-am06)
- "Exatron floater price increase" (decision, from ux-an02)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "20 sample parts" (commitment, from ux-ar02)
- "Kayla's permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "diep lifting limit" (decision, from ux-aw10)

Valid nodes without a row (10):

- "Vrothaerk Machining" (trading_partner; likely trade; not-found note)
- "Kvouskirk Metals" (trading_partner; likely trade; not-found note)
- "Traernax Lindqvist" (employee; likely people; not-found note)
- "Grazzalt" (employee; likely people; not-found note)
- "Breskund" (trading_partner; likely trade; not-found note)
- "Glioxiomb Instruments" (trading_partner; likely trade)
- "new HILL set" (equipment; likely production; not-found note)
- "Andre" (agent; likely people; not-found note)
- "Kayla" (employee; likely people; not-found note)
- "Corvane Medical" (trading_partner; likely trade; not-found note)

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

Nodes that have a row and sit under another class (7):

- "Aetrium" is an instance of trading_partner (counterpart of Vendor); its row customer:aetrium is of Customer
- "Brightline Medical" is an instance of trading_partner (counterpart of Vendor); its row customer:brightline is of Customer
- "BSE" is an instance of trading_partner (counterpart of Vendor); its row customer:bse is of Customer
- "Cohu" is an instance of trading_partner (counterpart of Vendor); its row customer:cohu-ca is of Customer
- "Exatron" is an instance of trading_partner (counterpart of Vendor); its row customer:exatron is of Customer
- "Montana Instruments" is an instance of trading_partner (counterpart of Vendor); its row customer:montana is of Customer
- "Toro" is an instance of trading_partner (counterpart of Vendor); its row customer:toro is of Customer

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (18):

- marker-1 "Vrothaerk Machining" (trading_partner): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (trading_partner): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (employee): related people by the class node (); valid without a row
- marker-5 "Breskund" (trading_partner): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (trading_partner): related trade by the class node (); valid without a row
- ux-t01 "break room fridge" (equipment): related production by the class node (); unwanted
- ux-v02 "ux-z03" (equipment): related production by the class node (); unwanted
- ux-z04 "new HILL set" (equipment): related production by the class node (); valid without a row
- ux-ac13 "C1" (work_center): related production by the class node (); unwanted
- ux-ac13 "C2" (work_center): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (maintenance_ticket): related production by the class node (); unwanted
- ux-am06 "Andre" (agent): related people by score (people 0.66, production 0.06, trade 0.07); valid without a row
- ux-an15 "Kayla" (employee): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (trading_partner): related trade by the class node (); valid without a row
- ux-as08 "time clock" (equipment): related production by the class node (); unwanted
- ux-at03 "coffee maker" (equipment): related production by the class node (); unwanted
- ux-au13 "new mats" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (4):

- "Toyota forklift" production dbo_Equipment FL-TOYOTA: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment"}
- "Brian Lowe" people dbo_Employee LOWB: returns 2 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee", "filter": "Employee eq 'VEGM' or Employee eq 'LOWB'", "select": "Employee,First_Name,Last_Nam
- "Tomas Reyes" people dbo_Employee REYT: returns 9 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee"}
- "Marisol Vega" people dbo_Employee VEGM: returns 2 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee", "filter": "Employee eq 'VEGM' or Employee eq 'LOWB'", "select": "Employee,First_Name,Last_Nam

Stored views by class (8):

- trading_partner: 14 views, 5 forms
- work_center: 8 views, 3 forms
- raw_material: 4 views, 2 forms
- finished_part: 6 views, 2 forms
- equipment: 3 views, 2 forms
- employee: 12 views, 8 forms
- production_job: 6 views, 3 forms
- sales_order: 2 views, 2 forms

Receipts, one by one (16):

- marker-5: created dbo_Maintenance 3, named i38: filed on i38 "Band saw blade stock" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, no node named: filed by key on i23 "INSPECT-2"
- ux-t06: updated dbo_Job 3260372, named i59: filed on i59 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "3260356" (the row the node is tied to)
- ux-z05: updated dbo_Work_Center SHIPPING, named i25: filed on i25 "SHIPPING" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i16: filed on i16 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i65: filed on i65 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i67: filed on i67 "cnc 2 spindle bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, no node named: filed by key on i17 "CNC 2"
- ux-ab05: created dbo_Purchase_Order 3, named i26: filed on i26 "4140-BAR-1.25" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, no node named: unattached
- ux-aj02: updated dbo_Job 3260357, named i33: filed on i33 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i33: filed on i33 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i76: filed on i76 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: filed by key on i62 "3260357"
- ux-at03: created dbo_Maintenance 7, named i90: filed on i90 "coffee maker" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- created trade dbo_Sales_Order 51041 {"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"}

New nodes with a likely relationship the caller never came back for (12):

- "Montana Instruments" (trading_partner, from undefined; has a row)
- "Toro" (trading_partner, from undefined; has a row)
- "Hyd-Mech" (trading_partner, from undefined; has a row)
- "Metal Supply Co" (trading_partner, from undefined; has a row)
- "CNC 4" (work_center, from undefined; has a row)
- "FINAL INSP" (work_center, from undefined; has a row)
- "AET-BRG-HSG" (finished_part, from undefined; has a row)
- "TORO-SHAFT-7" (finished_part, from undefined; has a row)
- "Hyster forklift" (equipment, from undefined; has a row)
- "Alexander Ruiz" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Glioxiomb Instruments" (trading_partner, from marker-6; valid without a row)

Rows changed that match a labelled source piece (6):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target; topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Beeper tagged out after near miss at dock: Toyota forklift backed up without the backup beeper working. Nobody hurt. Replace the beeper.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed as a worn spindle bearing: operator Diep Nguyen heard grinding at low RPM; not the warm-up routine. Replacement bearing ordered from the machine builder, about 10 days out; run CNC 2 at reduced speed until it arrives." [the label: filed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibrated - Lucas Petit" [the label: filed, current] (EXTRA COLUMNS)
- ux-z01: updated Job 3260356: Shipped_Quantity 0 -> 800, Status "Active" -> "Complete" [the label: filed, change] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (8):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":"SAW","Opened":"2026-11-01","Description":"Hyd-Mech blade swapped out; old blade sent back to Breskund for resharpening","Status":"Open"} [a marker record: no label]
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Plant closed Thu & Fri for Thanksgiving (Nov 26-27); shipping pickups move to Wednesday (Nov 25)."
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until replacement spindle bearing arrives; bearing on order from the machine builder, about 10 days out"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for Exatron repeat order job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":null,"Work_Center":null,"Opened":"2026-11-17","Description":"Forklift: slow leak in the front left tire.","Status":"Open"}
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again - will not run; broken.","Status":"Open"}

Labelled source pieces not written (6):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-aq07: a new Purchase_Order row (Vendor, Description, Order_Date, Status) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (5):

- graph_relate {"a":"i16","b":"i16","dependency":"none","how":"is a problem on"} -> a node is not related to itself
- graph_update_instance {"instance":"i16"} -> give \
- graph_relate {"a":"i16","b":"i16","dependency":"none","how":"is the same as"} -> a node is not related to itself
- graph_relate {"b":"i62","a":"i26","how":"is the 4140 bar to buy before the December 1 price increase for","dependency":"none"} -> give \
- graph_new_instance {"classes":["raw_material"],"name":"new coolant"} -> the class raw_material is not among this note's candidate classes

Caller calls refused (18):

- trade_read_records {"after":"W3siRW50aXR5TmFtZSI6ImRib19DdXN0b21lciIsIkZpZWxkTmFtZSI6IkN1c3RvbWVyIiwiRmllbGRWYWx1ZSI6IkJTRSIsRGlyZWN0aW9uIjowfV0=","entity":"dbo_Customer","first":1,"select" -> \u0027D\u0027 is an invalid start of a property name. Expected a \u0027\u0022\u0027. Path: $[0] | LineNumber: 0 | BytePositionInLine: 72.\n 
- trade_read_records {"after":"W3siRW50aXR5TmFtZSI6ImRib19DdXN0b21lciIsIkZpZWxkTmFtZSI6IkN1c3RvbWVyIiwiRmllbGRWYWx1ZSI6IkJTRSIsIkRpcmVjdGlvbiI6MH1dXQ==","entity":"dbo_Customer","first":1,"sel -> \u0027]\u0027 is invalid after a single JSON value. Expected end of data. Path: $[1] | LineNumber: 0 | BytePositionInLine: 87.\n   at System
- trade_read_records {"entity":"dbo_Material","filter":"Material eq 'EPP-D98-1-A'","select":"Material,Customer"} -> Entity 'dbo_Material' is not defined in the data source trade.
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Customer eq 'EXATRON' and not (Status eq 'Closed')","orderby":["Promised_Date asc"]} -> Could not find a property named \u0027Promised_Date\u0027 on type \u0027default_namespace.dbo_Sales_Order.dbo.Sales_Order\u0027.
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Customer eq 'EXATRON' and not (Status eq 'Closed')'"} -> There is an unterminated string literal at position 51 in \u0027Customer eq \u0027EXATRON\u0027 and not (Status eq \u0027Closed\u0027)\u0027
- production_create_record {"entity":"dbo_Maintenance","data":{"Equipment":"FL-TOYOTA","Description":"Beeper tagged out after near miss at dock: Toyota forklift backed up without the backup beeper  -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"data":{"Pay_Rate":21.5},"entity":"dbo_Employee","node":"i45","keys":{"Employee":"NGUD"}} -> Missing required argument \u0027fields\u0027.
- people_update_record {"entity":"dbo_Employee","node":"i45","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder, about 10 days out","Order_Date":"2026-11-10","Status":"Open"},"entity":"d -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Name":"CNC 2 machine builder","Status":"Active","Supplies":"machine parts (CNC 2)","Vendor":"MACHBLDR"},"entity":"dbo_Vendor"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i5"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- graph_read_worked {"key":"EPP-D98-2-B","node":"i33","read":"production_read_records {\"entity\": \"dbo_Material\", \"filter\": \"Material eq 'EPP-D98-2-B'\", \"select\": \"Material,Descrip -> no read has the reference \
- people_read_records {"entity":"dbo_Employee","filter":"name eq 'Tomas'"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Employee.dbo.Employee\u0027.
- trade_update_record {"entity":"dbo_Customer","keys":{"Customer":"EXATRON"},"fields":{"Floater_Price":15.1,"Floater_Effective":"2027-01-01"},"node":"i83"} -> Permission denied for update on entity \u0027dbo_Customer\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Price":15.1,"Price_Effective":"2027-01-01"},"entity":"dbo_Price_Change","node":"i83"} -> Entity 'dbo_Price_Change' is not defined in the data source trade.
- production_update_record {"entity":"dbo_Material","fields":{"Unit_Price":15.1},"keys":{"Material":"EPP-D98-2-B"},"node":"i83"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- graph_read_worked {"node":"i5","key":"EXATRON","read":"trade_read_records {\"entity\": \"dbo_Customer\", \"filter\": \"Customer eq 'EXATRON'\", \"select\": \"Customer,Name\"}"} -> no read has the reference \
- trade_create_record {"data":{"Description":"Band saw blade stock for the Hyd-Mech (SAW), qty 3","Order_Date":"2026-11-23","Status":"Open"},"entity":"dbo_Purchase_Order","node":"i38"} -> Request validation failed: Invalid request body. Missing field in body: Vendor.

Graph rules broken (0):

- none

## ingest-1-nh

New nodes made with no search for that name before it (2):

- ux-ag03: "a new order" (searched for "floaters", "3260410")
- ux-an02: "raising Exatron's floater price to 15.10 from January" (no search in the note)

Expected links to an existing node, (a), not linked (1):

- ux-au13: mssql:dbo_Work_Center:CNC 3 (existing i18 "CNC 3"): not linked

Expected links to an existing node, (b), not linked (3):

- ux-v02: mssql:dbo_Vendor:JOHNH (existing i12 "JOHNH"): not linked; searches: "John Henry Foster", "compressor", "ux-z03", "ux", "quarterly compressor service"
- ux-z04: mssql:dbo_Vendor:HILL (existing i10 "HILL"): not linked; searches: "HILL"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i11 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade", "band saw"

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i79 "job 3260455"): not linked; searches: "Brightline", "blanks"

Where the recurring names landed (9):

- "CNC 1" under work_center (has a row)
- "CNC 2" under work_center (has a row)
- "CNC 2 warm-up problem" under maintenance_ticket (has a row)
- "the Exatron burr problem" under maintenance_ticket (unlabelled)
- "Kayla" under employee (valid without a row)
- "Kayla's forklift certification" under commitment (unlabelled)
- "Kayla's temp assignment is extended through January" under decision (unlabelled)
- "three saw blades for the Hyd-Mech" under purchase_order (unlabelled)
- "Corvane Medical" under trading_partner (valid without a row)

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

Links to a seeded node the key does not expect (23):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "Band saw blade stock" (equipment:saw-blade)
- marker-5: "Hyd-Mech" (vendor:hydmech)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m01: "Pin gage set" (equipment:gage-pin-old)
- ux-t01: "Alexander Ruiz" (employee:alexr)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "Pin gage set" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-aa05: "SHIPPING" (work_center:shipping)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq07: "Band saw blade stock" (equipment:saw-blade)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (54):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in work_center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in trading_partner (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in employee (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B COPPERHEAD SOCKET FLOATER" (6 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" in employee (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F" in employee (1 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" in work_center (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota" (1 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" in employee (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in employee (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in employee (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in work_center (6 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in employee (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" in raw_material (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in work_center (5 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" in raw_material (3 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" in raw_material (3 matches): plain rank 3, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" in raw_material (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blank" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "first 250 Exatron floaters shipped" (4 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" in trading_partner (1 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" in work_center (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (7 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (1 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (2 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (2 matches): plain rank 2, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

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

Nodes with a row that are not under an accepted class (55):

- "Aetrium" is under trading_partner; its row customer:aetrium wants Customer
- "Brightline Medical" is under trading_partner; its row customer:brightline wants Customer
- "BSE" is under trading_partner; its row customer:bse wants Customer
- "Cohu" is under trading_partner; its row customer:cohu-ca wants Customer
- "Exatron" is under trading_partner; its row customer:exatron wants Customer
- "Montana Instruments" is under trading_partner; its row customer:montana wants Customer
- "Toro" is under trading_partner; its row customer:toro wants Customer
- "Blaser" is under trading_partner; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under trading_partner; its row vendor:hangster wants Vendor
- "HILL" is under trading_partner; its row vendor:hill wants Vendor
- "Hyd-Mech" is under trading_partner; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under trading_partner; its row vendor:johnh wants Vendor
- "Master Fluid" is under trading_partner; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under trading_partner; its row vendor:metalsup wants Vendor
- "Staffmark" is under trading_partner; its row vendor:staffmrk wants Vendor
- "CNC 1" is under work_center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under work_center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under work_center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under work_center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under work_center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under work_center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under work_center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under work_center; its row work_center:inspect-2 wants Work Center
- "SAW" is under work_center; its row work_center:saw wants Work Center
- "SHIPPING" is under work_center; its row work_center:shipping wants Work Center
- "4140-BAR-1.25" is under raw_material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under raw_material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under raw_material; its row material:ti-bar-1 wants Material
- "AET-BRG-HSG" is under finished_part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under finished_part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under finished_part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under finished_part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under finished_part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under finished_part; its row material:toro-shaft-7 wants Material
- "Hyster forklift" is under equipment; its row equipment:fl-hyster wants Equipment
- "Toyota forklift" is under equipment; its row equipment:fl-toyota wants Equipment
- "Pin gage set" is under equipment; its row equipment:gage-pin-old wants Equipment
- "Band saw blade stock" is under equipment; its row equipment:saw-blade wants Equipment
- "Alexander Ruiz" is under employee; its row employee:alexr wants Employee
- "John Fraley" is under employee; its row employee:fraj wants Employee
- "Karl Moberg" is under employee; its row employee:karlm wants Employee
- "Brian Lowe" is under employee; its row employee:lowb wants Employee
- "Lucas Petit" is under employee; its row employee:lucasp wants Employee
- "Diep Nguyen" is under employee; its row employee:ngdt wants Employee
- "Diep Nguyen" is under employee; its row employee:ngud wants Employee
- "Tomas Reyes" is under employee; its row employee:reyt wants Employee
- "Marisol Vega" is under employee; its row employee:vegm wants Employee
- "3260356" is under production_job; its row job:3260356 wants Job
- "3260372" is under production_job; its row job:3260372 wants Job
- "PO 4471" is under sales_order; its row sales_order:51007 wants Sales Order
- "3260357" is under production_job; its row job:3260357 wants Job
- "CNC 2 warm-up problem" is under maintenance_ticket; its row maintenance:1 wants Maintenance Issue
- "job 3260410" is under production_job; its row job:3260410 wants Job
- "Brightline's PO" is under sales_order; its row sales_order:51036 wants Sales Order
- "job 3260455" is under production_job; its row job:3260455 wants Job

Notes where the worker made no call (0):

- none

Nodes by class: agent 3, commitment 2, event 5, resource 1, decision 7, action 1, employee 13, trading_partner 19, work_center 10, equipment 10, inventory_item 1, raw_material 3, finished_part 6, order 0, sales_order 4, purchase_order 1, production_job 5, job_operation 0, maintenance_ticket 3, time_punch 0.

The class tree ingest-1-nh ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 3
    - employee: 13
    - trading_partner: 19
- commitment: 2
    - order: 0
        - sales_order: 4
        - purchase_order: 1
    - production_job: 5
    - job_operation: 0
    - maintenance_ticket: 3
- event: 5
    - decision: 7
    - action: 1
        - time_punch: 0
- resource: 1
    - work_center: 10
    - equipment: 10
    - inventory_item: 1
        - raw_material: 3
        - finished_part: 6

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

Relationships between instances, each with how it stands against the source (71):

- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-3: "Metal Supply Co" [was the supplier for bar stock before] "Kvouskirk Metals" -> not judged
- marker-4: "Grazzalt" [covers setups until is trained] "Traernax Lindqvist" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "Band saw blade stock" [is sent to for resharpening by] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job to make] "EPP-D98-1-A"; "3260356" depends on "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [is waiting on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [is waiting on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "INSPECT-2" [is down until the recalibration of] "Pin gage set"; "INSPECT-2" depends on "Pin gage set" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "EPP-D98-1-A" [is a part made for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "EPP-D98-2-B" [is a part made for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is a part made for] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "ux-z03" [is serviced quarterly by] "John Henry Foster" -> not judged
- ux-w05: "Lucas Petit" [is on overtime Saturday to clear the backlog of] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a PO from] "Toro" -> not judged
- ux-y02: "HILL" [invoiced at the old price] "Pin gage set" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z01: "3260357" [is a job for] "Exatron" -> not judged
- ux-z04: "Pin gage set" [was the pin gauge set stationed on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "the new HILL set" [is the new pin gauge set in use on] "INSPECT-2" -> not judged
- ux-z04: "the new HILL set" [is the HILL pin gauge set supplied by] "HILL" -> not judged
- ux-z05: "SHIPPING" [is affected by] "Thanksgiving closure" -> not judged
- ux-aa05: "Toyota forklift" [had its near miss at] "SHIPPING" (Equipment.Work_Center of FL-TOYOTA is SHIPPING) -> agrees
- ux-aa14: "Marisol Vega" [is covered by] "Brian Lowe"; "Marisol Vega" depends on "Brian Lowe" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [was heard by] "Diep Nguyen" -> not judged
- ux-ab05: "the repeat order" [is a repeat order from] "Exatron" -> not judged
- ux-ab05: "the repeat order" [is the order for] "3260357" -> not judged
- ux-ab05: "3260357" [needs the 4140 bar bought for] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [are to cover the gap on] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings" -> not judged
- ux-ab06: "Diep Nguyen" [will train the first hire from] "two second-shift CNC operator openings" -> not judged
- ux-ad03: "Tomas Reyes" [worked his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [may run setups on his own as judged by] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-af04: "the Exatron burr problem" [is a problem for] "Exatron" -> not judged
- ux-ag03: "a new order" [is an order from] "Exatron" -> not judged
- ux-ag03: "a new order" [is an order for] "EPP-D98-2-B"; "a new order" depends on "EPP-D98-2-B" -> not judged
- ux-ag03: "a new order" [is the order for] "job 3260410"; "job 3260410" depends on "a new order" -> not judged
- ux-ai04: "Brightline Medical" [holds the unit price of if delivered by March] "BL-BLANK-100"; "Brightline Medical" depends on "BL-BLANK-100" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-aj02: "floater due date moved" [is a decision by] "Exatron" -> not judged
- ux-aj02: "floater due date moved" [is a decision about] "EPP-D98-2-B" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment for] "Exatron" -> not judged
- ux-al04: "Brightline's PO" [is a PO from] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is an order for] "BL-BLANK-100"; "Brightline's PO" depends on "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [is the order for] "job 3260455"; "job 3260455" depends on "Brightline's PO" -> not judged
- ux-am02: "BL-BLANK-100" [are blanks for] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp worker placed by] "Staffmark" -> not judged
- ux-am06: "ending Andre's assignment Friday" [is the ending of the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "Tomas strained his back lifting a bundle" [happened to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [works this week at] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week from] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "raising Exatron's floater price to 15.10 from January" [is a price raise for] "Exatron" -> not judged
- ux-an02: "raising Exatron's floater price to 15.10 from January" [is a price increase of] "EPP-D98-2-B" -> not judged
- ux-an15: "Kayla's forklift certification" [is a certification for] "Kayla" -> not judged
- ux-ao04: "Kayla's temp assignment is extended through January" [extends the temp assignment of] "Kayla" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades for the Hyd-Mech" [orders three saw blades from] "Hyd-Mech"; "three saw blades for the Hyd-Mech" depends on "Hyd-Mech" -> not judged
- ux-aq07: "three saw blades for the Hyd-Mech" [orders three saw blades for] "SAW" -> not judged
- ux-aq07: "three saw blades for the Hyd-Mech" [orders three of] "Band saw blade stock" -> not judged
- ux-aq10: "layoff plan" [depends on the volume of] "Exatron" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-au13: "the new mats" [is stationed at] "CNC 3" -> not judged
- ux-av06: "owner retiring" [is a decision by] "Exatron" -> not judged

Phrases used (57):

- is a job for (3)
- is waiting on (3)
- is a part made for (3)
- is the order for (3)
- covers setups on (2)
- is a po from (2)
- is a problem on (2)
- is an order for (2)
- is a decision by (2)
- is quoted cheaper than (2)
- is in early talks to buy (1)
- was the supplier for bar stock before (1)
- covers setups until is trained (1)
- is sent to for resharpening by (1)
- is a job to make (1)
- wants the next batch of (1)
- is checking material for (1)
- is down until the recalibration of (1)
- is serviced quarterly by (1)
- is on overtime saturday to clear the backlog of (1)
- invoiced at the old price (1)
- was the pin gauge set stationed on (1)
- is the new pin gauge set in use on (1)
- is the hill pin gauge set supplied by (1)
- is affected by (1)
- had its near miss at (1)
- is covered by (1)
- was heard by (1)
- is a repeat order from (1)
- needs the 4140 bar bought for (1)
- are to cover the gap on (1)
- will train the first hire from (1)
- worked his first week on (1)
- may run setups on his own as judged by (1)
- is a problem for (1)
- is an order from (1)
- holds the unit price of if delivered by march (1)
- is a decision about (1)
- is a shipment of (1)
- is a shipment for (1)
- are blanks for (1)
- is a temp worker placed by (1)
- is the ending of the assignment of (1)
- happened to (1)
- works this week at (1)
- is off this week from (1)
- is a price raise for (1)
- is a price increase of (1)
- is a certification for (1)
- extends the temp assignment of (1)
- is running (1)
- orders three saw blades from (1)
- orders three saw blades for (1)
- orders three of (1)
- depends on the volume of (1)
- is posted next to (1)
- is stationed at (1)

Dependencies (14):

- ux-note 13: "3260356" [is a job to make] "EPP-D98-1-A"; "3260356" depends on "EPP-D98-1-A"
- ux-m01: "EPP-D98-1-A" [is waiting on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [is waiting on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down until the recalibration of] "Pin gage set"; "INSPECT-2" depends on "Pin gage set"
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-aa14: "Marisol Vega" [is covered by] "Brian Lowe"; "Marisol Vega" depends on "Brian Lowe"
- ux-ab05: "3260357" [needs the 4140 bar bought for] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25"
- ux-ab06: "two second-shift CNC operator openings" [are to cover the gap on] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings"
- ux-ag03: "a new order" [is an order for] "EPP-D98-2-B"; "a new order" depends on "EPP-D98-2-B"
- ux-ag03: "a new order" [is the order for] "job 3260410"; "job 3260410" depends on "a new order"
- ux-ai04: "Brightline Medical" [holds the unit price of if delivered by March] "BL-BLANK-100"; "Brightline Medical" depends on "BL-BLANK-100"
- ux-al04: "Brightline's PO" [is an order for] "BL-BLANK-100"; "Brightline's PO" depends on "BL-BLANK-100"
- ux-al04: "Brightline's PO" [is the order for] "job 3260455"; "job 3260455" depends on "Brightline's PO"
- ux-aq07: "three saw blades for the Hyd-Mech" [orders three saw blades from] "Hyd-Mech"; "three saw blades for the Hyd-Mech" depends on "Hyd-Mech"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (4):

- ux-m01: "EPP-D98-1-A" [is waiting on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [is waiting on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-w05: "Lucas Petit" [is on overtime Saturday to clear the backlog of] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced at the old price] "Pin gage set" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (7):

- ux-aa14: "Marisol Vega" [is covered by] "Brian Lowe"; "Marisol Vega" depends on "Brian Lowe" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [worked his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [may run setups on his own as judged by] "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [works this week at] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week from] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (5):

- ux-v02: "ux-z03" [is serviced quarterly by] "John Henry Foster"
- ux-z05: "SHIPPING" [is affected by] "Thanksgiving closure"
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift"
- ux-as08: "holiday schedule" [is posted next to] "the time clock"
- ux-au13: "the new mats" [is stationed at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (16):

- marker-5: created dbo_Maintenance 3, filed on "Band saw blade stock" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work_center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (production_job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (production_job): no node stands for that row
- ux-z04: created dbo_Maintenance 4, filed on "Pin gage set" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 5, filed on "CNC 1" (work_center): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (maintenance_ticket): no node stands for that row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (work_center): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "the repeat order" (sales_order): no node stands for that row
- ux-ag03: created dbo_Sales_Order 51042, filed on "a new order" (sales_order): no node stands for that row
- ux-ag03: updated dbo_Job 3260410, filed on "job 3260410" (production_job): no node stands for that row
- ux-aj02: updated dbo_Job 3260357, filed on "floater due date moved" (decision): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "floater due date moved" (decision): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (maintenance_ticket): no node stands for that row
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades for the Hyd-Mech" (purchase_order): no node stands for that row
- ux-at03: created dbo_Maintenance 8, filed on "break room coffee maker" (equipment): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (9):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-w11: mssql:dbo_Sales_Order:51007 is named by "PO 4471" (likely trade)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "job 3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "job 3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (7):

- ux-v02: mssql:dbo_Vendor:JOHNH
- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z04: mssql:dbo_Vendor:HILL
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-au13: mssql:dbo_Work_Center:CNC 3

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (11):

- "year-end bonus pool" (resource): the bonus pool
- "break room fridge" (equipment): break room fridge
- "holiday party" (event): holiday party
- "ux-z03" (equipment): ux-z03 (a note's code)
- "Thanksgiving closure" (event): the note's own event
- "the new coolant" (inventory_item): the new coolant
- "forklift tire leak" (maintenance_ticket): the note's own event
- "holiday schedule" (event): holiday schedule
- "the time clock" (equipment): time clock
- "break room coffee maker" (equipment): coffee maker
- "the new mats" (equipment): the new mats

Unlabelled nodes (17):

- "Skanduzz" (agent, from marker-1)
- "the thing from Tuesday" (event, from ux-aa11)
- "the repeat order" (sales_order, from ux-ab05)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "the Exatron burr problem" (maintenance_ticket, from ux-af04)
- "a new order" (sales_order, from ux-ag03)
- "floater due date moved" (decision, from ux-aj02)
- "first floaters shipped" (action, from ux-ak03)
- "payroll switches to biweekly" (decision, from ux-ak06)
- "ending Andre's assignment Friday" (decision, from ux-am06)
- "Tomas strained his back lifting a bundle" (event, from ux-am12)
- "raising Exatron's floater price to 15.10 from January" (decision, from ux-an02)
- "Kayla's forklift certification" (commitment, from ux-an15)
- "Kayla's temp assignment is extended through January" (decision, from ux-ao04)
- "three saw blades for the Hyd-Mech" (purchase_order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "owner retiring" (decision, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (agent; no relationship to an oracle)
- "Kvouskirk Metals" (trading_partner; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (employee; likely people)
- "Breskund" (trading_partner; likely trade)
- "Glioxiomb Instruments" (trading_partner; likely trade)
- "Darrin S." (employee; likely people)
- "the new HILL set" (equipment; likely production)
- "Andre" (agent; likely people)
- "Kayla" (employee; likely people)
- "Corvane Medical" (trading_partner; likely trade)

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

Nodes that have a row and sit under another class (7):

- "Aetrium" is an instance of trading_partner (counterpart of Vendor); its row customer:aetrium is of Customer
- "Brightline Medical" is an instance of trading_partner (counterpart of Vendor); its row customer:brightline is of Customer
- "BSE" is an instance of trading_partner (counterpart of Vendor); its row customer:bse is of Customer
- "Cohu" is an instance of trading_partner (counterpart of Vendor); its row customer:cohu-ca is of Customer
- "Exatron" is an instance of trading_partner (counterpart of Vendor); its row customer:exatron is of Customer
- "Montana Instruments" is an instance of trading_partner (counterpart of Vendor); its row customer:montana is of Customer
- "Toro" is an instance of trading_partner (counterpart of Vendor); its row customer:toro is of Customer

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (17):

- marker-3 "Kvouskirk Metals" (trading_partner): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (employee): related people by the class node (); valid without a row
- marker-5 "Breskund" (trading_partner): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (trading_partner): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (employee): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (equipment): related production by the class node (); unwanted
- ux-v02 "ux-z03" (equipment): related production by the class node (); unwanted
- ux-z04 "the new HILL set" (equipment): related production by the class node (); valid without a row
- ux-ae15 "the new coolant" (inventory_item): related production by score (people 0.03, trade 0.12, production 0.57); unwanted
- ux-aj09 "forklift tire leak" (maintenance_ticket): related production by the class node (); unwanted
- ux-am06 "Andre" (agent): related people by score (production 0.04, trade 0.08, people 0.62); valid without a row
- ux-an15 "Kayla" (employee): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (trading_partner): related trade by the class node (); valid without a row
- ux-as08 "the time clock" (equipment): related production by the class node (); unwanted
- ux-at03 "break room coffee maker" (equipment): related production by the class node (); unwanted
- ux-au13 "the new mats" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (20):

- marker-5: created dbo_Maintenance 3, named i38: filed on i38 "Band saw blade stock" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i23: filed on i23 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i60: filed on i60 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i37: filed on i37 "Pin gage set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i16: filed on i16 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, no node named: unattached
- ux-ab02: updated dbo_Maintenance 1, named i67: filed on i67 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i17: filed on i17 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, no node named: unattached
- ux-ab05: created dbo_Sales_Order 51041, named i68: filed on i68 "the repeat order" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, no node named: unattached
- ux-ag03: created dbo_Sales_Order 51042, named i72: filed on i72 "a new order" (not a row the node is tied to)
- ux-ag03: updated dbo_Job 3260410, named i73: filed on i73 "job 3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i74: filed on i74 "floater due date moved" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i74: filed on i74 "floater due date moved" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i75: filed on i75 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: unattached
- ux-aq07: created dbo_Purchase_Order 4, named i87: filed on i87 "three saw blades for the Hyd-Mech" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i92: filed on i92 "break room coffee maker" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (4):

- created production dbo_Maintenance 6 {"Description":"Back-up beeper not working; forklift backed up without beeper at dock (near miss). Beeper tagged out unt
- created trade dbo_Purchase_Order 3 {"Description":"4140 bar 1.25 in (4140-BAR-1.25) for job 3260357 repeat order - buy before Dec 1 price increase","Order_
- updated production dbo_Job 3260357 {"Order_Quantity":1200,"Promised_Date":"2026-12-15","Sales_Order":51041}
- updated production dbo_Job 3260357 {"Shipped_Quantity":250}

New nodes with a likely relationship the caller never came back for (62):

- "Aetrium" (trading_partner, from undefined; has a row)
- "Brightline Medical" (trading_partner, from undefined; has a row)
- "BSE" (trading_partner, from undefined; has a row)
- "Cohu" (trading_partner, from undefined; has a row)
- "Exatron" (trading_partner, from undefined; has a row)
- "Montana Instruments" (trading_partner, from undefined; has a row)
- "Toro" (trading_partner, from undefined; has a row)
- "Blaser" (trading_partner, from undefined; has a row)
- "Hangsterfer's" (trading_partner, from undefined; has a row)
- "HILL" (trading_partner, from undefined; has a row)
- "Hyd-Mech" (trading_partner, from undefined; has a row)
- "John Henry Foster" (trading_partner, from undefined; has a row)
- "Master Fluid" (trading_partner, from undefined; has a row)
- "Metal Supply Co" (trading_partner, from undefined; has a row)
- "Staffmark" (trading_partner, from undefined; has a row)
- "CNC 3" (work_center, from undefined; has a row)
- "CNC 4" (work_center, from undefined; has a row)
- "CNC 5" (work_center, from undefined; has a row)
- "DEBURR" (work_center, from undefined; has a row)
- "FINAL INSP" (work_center, from undefined; has a row)
- "SAW" (work_center, from undefined; has a row)
- "SHIPPING" (work_center, from undefined; has a row)
- "4140-BAR-1.25" (raw_material, from undefined; has a row)
- "AL-6061-BAR-2" (raw_material, from undefined; has a row)
- "TI-BAR-1" (raw_material, from undefined; has a row)
- "AET-BRG-HSG" (finished_part, from undefined; has a row)
- "BL-BLANK-100" (finished_part, from undefined; has a row)
- "COH-SKT-220" (finished_part, from undefined; has a row)
- "EPP-D98-1-A" (finished_part, from undefined; has a row)
- "EPP-D98-2-B" (finished_part, from undefined; has a row)
- "TORO-SHAFT-7" (finished_part, from undefined; has a row)
- "Hyster forklift" (equipment, from undefined; has a row)
- "Toyota forklift" (equipment, from undefined; has a row)
- "Alexander Ruiz" (employee, from undefined; has a row)
- "John Fraley" (employee, from undefined; has a row)
- "Karl Moberg" (employee, from undefined; has a row)
- "Brian Lowe" (employee, from undefined; has a row)
- "Lucas Petit" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Tomas Reyes" (employee, from undefined; has a row)
- "Marisol Vega" (employee, from undefined; has a row)
- "Kvouskirk Metals" (trading_partner, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (employee, from marker-4; valid without a row)
- "Breskund" (trading_partner, from marker-5; valid without a row)
- "Glioxiomb Instruments" (trading_partner, from marker-6; valid without a row)
- "Darrin S." (employee, from ux-note 14; valid without a row)
- "break room fridge" (equipment, from ux-t01; unwanted)
- "ux-z03" (equipment, from ux-v02; unwanted)
- "PO 4471" (sales_order, from ux-w11; has a row)
- "3260357" (production_job, from ux-z01; has a row)
- "the new HILL set" (equipment, from ux-z04; valid without a row)
- "the new coolant" (inventory_item, from ux-ae15; unwanted)
- "the Exatron burr problem" (maintenance_ticket, from ux-af04; unlabelled)
- "Brightline's PO" (sales_order, from ux-al04; has a row)
- "job 3260455" (production_job, from ux-al04; has a row)
- "Andre" (agent, from ux-am06; valid without a row)
- "Kayla" (employee, from ux-an15; valid without a row)
- "Corvane Medical" (trading_partner, from ux-aq12; valid without a row)
- "the time clock" (equipment, from ux-as08; unwanted)
- "the new mats" (equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6-8 percent target; topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Back-up beeper not working; forklift backed up without beeper at dock (near miss). Beeper tagged out until replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; operator reports slow spindle warm-up. Diagnosed 2026-11-10: worn spindle bearing, not the warm-up routine; Diep heard grinding at low RPM. Replacement bearing ordered from the machine builder, about 10 days out (ETA about 2026-11-20). CNC 2 to run at reduced speed until the bearing is replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until pin gage set GAGE-PIN-OLD is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (4):

- ux-ab05: updated Job 3260357: Sales_Order 51012 -> 51041, Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51042
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-15" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped Hyd-Mech band saw blade; old blade sent to Breskund for resharpening","Status":"Open"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gauge set on INSPECT-2 retired; new HILL pin gauge set in use from 2026-11-08","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing; run at reduced speed until replacement bearing arrives (ETA about 2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"78912","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in (4140-BAR-1.25) for job 3260357 repeat order - buy before Dec 1 price increase","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Forklift has a slow leak in the front left tire.","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":"COFFEE-MAKER","Work_Center":"BREAK-ROOM","Opened":"2026-11-26","Description":"Break room coffee maker quit again. Not fixable on the floor; replacement coffee maker needs to be bought.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (1):

- graph_new_instance {"classes":["raw_material"],"name":"the new coolant"} -> the class raw_material is not among this note's candidate classes

Caller calls refused (10):

- trade_create_record {"data":{"Name":"Kvouskirk Metals","Status":"Active","Supplies":"bar stock"},"entity":"dbo_Vendor","node":"i51"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i45"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, from the machine builder; ETA about 2026-11-20 (about 10 days out)","Order_Date":"2026-11-10","Status":"Ope -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Name":"CNC 2 machine builder","Supplies":"machine parts (spindle bearing)","Vendor":"CNC2BUILDER"},"entity":"dbo_Vendor"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"78912","Order_Date":"2026-11-10","Status":"Open"},"entity":"dbo_Sales_Order","node":"i68"} -> Request validation failed: Invalid request body. Missing field in body: Sales_Order.
- trade_create_record {"data":{"Customer":"EXATRON","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i72"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i72"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_create_record {"entity":"dbo_Maintenance","node":"i75","data":{"Description":"Forklift has a slow leak in the front left tire.","Equipment":"FL-TOYOTA","Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"data":{"Description":"Three saw blades for the Hyd-Mech","Status":"Open","Vendor":"HYDMECH"},"entity":"dbo_Purchase_Order","node":"i87"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- people_create_record {"entity":"dbo_Employee","data":{"Employee":"KAYLA","First_Name":"Kayla","Type":"Permanent","Status":"Active","Hire_Date":"2026-12-01"},"node":"i84"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.

Graph rules broken (0):

- none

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

Where the recurring names landed (12):

- "CNC 1" under Work Center (has a row)
- "CNC 2" under Work Center (has a row)
- "CNC 2 warm-up problem" under Maintenance Issue (has a row)
- "C1" under Equipment (unwanted)
- "C2" under Equipment (unwanted)
- "the Exatron burr problem" under event (unlabelled)
- "Brightline price hold" under commitment (unwanted)
- "Kayla" under Employee (valid without a row)
- "Kayla's temp assignment" under commitment (unlabelled)
- "three saw blades" under Purchase Order (has a row)
- "Corvane Medical" under Organization (valid without a row)
- "diep lifting limit" under decision (unlabelled)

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

Where the recurring names landed (11):

- "CNC 1" under Work Center (has a row)
- "CNC 2" under Work Center (has a row)
- "CNC 2 warm-up problem" under Maintenance Issue (has a row)
- "run CNC 2 at reduced speed" under action (unlabelled)
- "Rack C1" under Equipment (unwanted)
- "Rack C2" under Equipment (unwanted)
- "the Exatron burr problem" under event (unlabelled)
- "brightline price hold" under commitment (unwanted)
- "Kayla" under Employee (valid without a row)
- "three saw blades" under Purchase Order (unlabelled)
- "Corvane Medical" under Organization (valid without a row)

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

Where the recurring names landed (27):

- "operation 115" under Job Operation (has a row)
- "CNC 26" under Work Center (has a row)
- "CNC 1" under Work Center (has a row)
- "CNC 27" under Work Center (has a row)
- "operation 103" under Job Operation (has a row)
- "operation 107" under Job Operation (has a row)
- "CNC 28" under Work Center (has a row)
- "operation 118" under Job Operation (has a row)
- "CNC 24" under Work Center (has a row)
- "CNC 29" under Work Center (has a row)
- "operation 10" under Job Operation (has a row)
- "operation 108" under Job Operation (has a row)
- "CNC 2" under Work Center (has a row)
- "operation 110" under Job Operation (has a row)
- "operation 109" under Job Operation (has a row)
- "operation 116" under Job Operation (has a row)
- "maintenance 1" under Maintenance Issue (has a row)
- "Rack C" under Work Center (unwanted)
- "C1" under Work Center (unwanted)
- "C2" under Work Center (unwanted)
- "Exatron burr problem" under event (unwanted)
- "brightline price hold" under commitment (unwanted)
- "Kayla" under Employee (valid without a row)
- "Kayla's temp assignment extended through January" under decision (unlabelled)
- "three saw blades" under Purchase Order (has a row)
- "Corvane Medical" under Organization (valid without a row)
- "kayla accepted" under decision (unlabelled)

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

Key and name disagree (12):

- "operation 5": tied to job_operation:5 (by a seed), its name names job:3260356
- "operation 7": tied to job_operation:7 (by a seed), its name names job:3260357
- "operation 4": tied to job_operation:4 (by a seed), its name names job:3260356
- "operation 8": tied to job_operation:8 (by a seed), its name names job:3260357
- "operation 6": tied to job_operation:6 (by a seed), its name names job:3260356
- "operation 12": tied to job_operation:12 (by a seed), its name names job:3260410
- "operation 11": tied to job_operation:11 (by a seed), its name names job:3260372
- "operation 15": tied to job_operation:15 (by a seed), its name names job:3260455
- "operation 10": tied to job_operation:10 (by a seed), its name names job:3260372
- "operation 9": tied to job_operation:9 (by a seed), its name names job:3260357
- "operation 13": tied to job_operation:13 (by a seed), its name names job:3260410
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

Where the recurring names landed (26):

- "operation 115" under Job Operation (has a row)
- "CNC 26" under Work Center (has a row)
- "CNC 1" under Work Center (has a row)
- "CNC 27" under Work Center (has a row)
- "operation 103" under Job Operation (has a row)
- "operation 107" under Job Operation (has a row)
- "CNC 28" under Work Center (has a row)
- "operation 118" under Job Operation (has a row)
- "CNC 24" under Work Center (has a row)
- "CNC 29" under Work Center (has a row)
- "operation 10" under Job Operation (has a row)
- "operation 108" under Job Operation (has a row)
- "CNC 2" under Work Center (has a row)
- "operation 110" under Job Operation (has a row)
- "operation 109" under Job Operation (has a row)
- "operation 116" under Job Operation (has a row)
- "Rack C" under Equipment (unwanted)
- "C1" under Equipment (unwanted)
- "C2" under Equipment (unwanted)
- "Exatron burr problem" under event (unwanted)
- "brightline price hold" under commitment (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under Employee (valid without a row)
- "three saw blades" under Purchase Order (has a row)
- "Corvane Medical" under Customer (valid without a row)
- "diep lifting limit" under event (unlabelled)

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

Key and name disagree (12):

- "operation 5": tied to job_operation:5 (by a seed), its name names job:3260356
- "operation 7": tied to job_operation:7 (by a seed), its name names job:3260357
- "operation 4": tied to job_operation:4 (by a seed), its name names job:3260356
- "operation 8": tied to job_operation:8 (by a seed), its name names job:3260357
- "operation 6": tied to job_operation:6 (by a seed), its name names job:3260356
- "operation 12": tied to job_operation:12 (by a seed), its name names job:3260410
- "operation 11": tied to job_operation:11 (by a seed), its name names job:3260372
- "operation 15": tied to job_operation:15 (by a seed), its name names job:3260455
- "operation 10": tied to job_operation:10 (by a seed), its name names job:3260372
- "operation 9": tied to job_operation:9 (by a seed), its name names job:3260357
- "operation 13": tied to job_operation:13 (by a seed), its name names job:3260410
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

