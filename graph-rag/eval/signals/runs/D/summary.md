# Part D: three fixes to the oracle score, offline

The score answers: is this kind of data held in this source. It does not answer whether this row exists; only a read can, and the signals record that. A case's label is the oracle its kind belongs in, or none.

96 cases: part A's 77 and 19 added from the signals runs. Labelled by a resolved key 57, by hand ruling 39 (16 of them marked unsure before scoring). Has a row 58; kind belongs, no row yet 23; graph only 15. Tune 51, held out 45. Class evidence was available at the time for 60 of 96 cases (held out: 28 of 45).

1440 calls to the decision model, median 160 ms, $0.03157. Median call by question text: plain 159 ms, context 160 ms, kind 160 ms, context-ev 160 ms, kind-ev 159 ms.

Names on both sides of the split (all from part A's own split, which is kept): corvanemedical.

**Combined variant chosen: kind-ev + evidence by code, top score, min 0.5, margin 0.2.** Best of all thirty on the tune half: kind-ev + evidence by code, fixed 0.5.

## Held-out half

| variant | setting | exactly right | right oracle related | a wrong oracle related | nothing related when one was due | Vendor | Customer | has a row | kind belongs, no row yet | graph only | Jev calls a node |
|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Baseline, as the runs scored: context text, fixed 0.5 | context, fixed 0.5 | 36 of 45 | 29 of 36 | 2 | 7 | 0 of 1 | 3 of 5 | 20 of 26 | 7 of 10 | 9 of 9 | 3 |
| Part A's plain text, fixed 0.5 | plain, fixed 0.5 | 27 of 45 | 29 of 36 | 11 | 7 | 0 of 1 | 3 of 5 | 13 of 26 | 6 of 10 | 8 of 9 | 3 |
| Fix 1 alone: the kind text, fixed 0.5 | kind, fixed 0.5 | 37 of 45 | 32 of 36 | 5 | 3 | 0 of 1 | 3 of 5 | 19 of 26 | 10 of 10 | 8 of 9 | 3 |
| Fix 2 (a) alone: context text, class evidence decides by code, fixed 0.5 | context + evidence by code, fixed 0.5 | 45 of 45 | 36 of 36 | 0 | 0 | 1 of 1 | 5 of 5 | 26 of 26 | 10 of 10 | 9 of 9 | 1.13 |
| Fix 2 (b) alone: context text with the evidence in it, fixed 0.5 | context-ev, fixed 0.5 | 38 of 45 | 29 of 36 | 0 | 7 | 0 of 1 | 4 of 5 | 21 of 26 | 8 of 10 | 9 of 9 | 3 |
| Fix 3 (b) alone: context text, top score with a minimum and a margin | context, top score, min 0.25, margin 0.05 | 40 of 45 | 33 of 36 | 3 | 2 | 0 of 1 | 4 of 5 | 24 of 26 | 9 of 10 | 7 of 9 | 3 |
| Fix 3 (c) alone: context text, a threshold per oracle | context, per oracle production 0.45, people 0.4, trade 0.35 | 33 of 45 | 30 of 36 | 6 | 6 | 0 of 1 | 4 of 5 | 16 of 26 | 8 of 10 | 9 of 9 | 3 |
| Combined (chosen on the tune half) | kind-ev + evidence by code, top score, min 0.5, margin 0.2 | 45 of 45 | 36 of 36 | 0 | 0 | 1 of 1 | 5 of 5 | 26 of 26 | 10 of 10 | 9 of 9 | 1.13 |
| Best of all thirty on the tune half | kind-ev + evidence by code, fixed 0.5 | 45 of 45 | 36 of 36 | 0 | 0 | 1 of 1 | 5 of 5 | 26 of 26 | 10 of 10 | 9 of 9 | 1.13 |

Vendor, Customer and the three label types show cases exactly right.

## Tune half (the numbers were set here)

| variant | setting | exactly right | right oracle related | a wrong oracle related | nothing related when one was due | Vendor | Customer | has a row | kind belongs, no row yet | graph only | Jev calls a node |
|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Baseline, as the runs scored: context text, fixed 0.5 | context, fixed 0.5 | 34 of 51 | 29 of 45 | 2 | 15 | 3 of 7 | 3 of 5 | 22 of 32 | 6 of 13 | 6 of 6 | 3 |
| Part A's plain text, fixed 0.5 | plain, fixed 0.5 | 33 of 51 | 37 of 45 | 14 | 4 | 4 of 7 | 4 of 5 | 21 of 32 | 9 of 13 | 3 of 6 | 3 |
| Fix 1 alone: the kind text, fixed 0.5 | kind, fixed 0.5 | 41 of 51 | 37 of 45 | 5 | 5 | 5 of 7 | 3 of 5 | 26 of 32 | 9 of 13 | 6 of 6 | 3 |
| Fix 2 (a) alone: context text, class evidence decides by code, fixed 0.5 | context + evidence by code, fixed 0.5 | 44 of 51 | 39 of 45 | 1 | 6 | 6 of 7 | 4 of 5 | 27 of 32 | 12 of 13 | 5 of 6 | 1.12 |
| Fix 2 (b) alone: context text with the evidence in it, fixed 0.5 | context-ev, fixed 0.5 | 35 of 51 | 33 of 45 | 4 | 12 | 4 of 7 | 3 of 5 | 24 of 32 | 6 of 13 | 5 of 6 | 3 |
| Fix 3 (b) alone: context text, top score with a minimum and a margin | context, top score, min 0.25, margin 0.05 | 46 of 51 | 42 of 45 | 3 | 2 | 7 of 7 | 4 of 5 | 30 of 32 | 12 of 13 | 4 of 6 | 3 |
| Fix 3 (c) alone: context text, a threshold per oracle | context, per oracle production 0.45, people 0.4, trade 0.35 | 42 of 51 | 39 of 45 | 4 | 5 | 6 of 7 | 4 of 5 | 28 of 32 | 9 of 13 | 5 of 6 | 3 |
| Combined (chosen on the tune half) | kind-ev + evidence by code, top score, min 0.5, margin 0.2 | 50 of 51 | 45 of 45 | 1 | 0 | 7 of 7 | 5 of 5 | 32 of 32 | 13 of 13 | 5 of 6 | 1.12 |
| Best of all thirty on the tune half | kind-ev + evidence by code, fixed 0.5 | 50 of 51 | 45 of 45 | 1 | 0 | 7 of 7 | 5 of 5 | 32 of 32 | 13 of 13 | 5 of 6 | 1.12 |

Vendor, Customer and the three label types show cases exactly right.

## All thirty variants

| question text | evidence by code | rule and its tuned numbers | tune: exactly right | held out: exactly right | held out: right oracle related | held out: a wrong oracle related | held out, sure cases only: exactly right | held out: Jev calls a node |
|---|---|---|--:|--:|--:|--:|--:|--:|
| plain | no | fixed 0.5 | 33 of 51 | 27 of 45 | 29 of 36 | 11 | 24 of 38 | 3 |
| plain | no | top score, min 0.3, margin 0 | 38 of 51 | 35 of 45 | 30 of 36 | 10 | 31 of 38 | 3 |
| plain | no | per oracle production 0.6, people 0.7, trade 0.35 | 36 of 51 | 22 of 45 | 27 of 36 | 15 | 20 of 38 | 3 |
| plain | yes | fixed 0.5 | 41 of 51 | 42 of 45 | 35 of 36 | 2 | 36 of 38 | 1.13 |
| plain | yes | top score, min 0.5, margin 0.05 | 43 of 51 | 42 of 45 | 34 of 36 | 2 | 36 of 38 | 1.13 |
| plain | yes | per oracle production 0.6, people 0.7, trade 0.7 | 45 of 51 | 41 of 45 | 33 of 36 | 2 | 35 of 38 | 1.13 |
| context | no | fixed 0.5 | 34 of 51 | 36 of 45 | 29 of 36 | 2 | 31 of 38 | 3 |
| context | no | top score, min 0.25, margin 0.05 | 46 of 51 | 40 of 45 | 33 of 36 | 3 | 36 of 38 | 3 |
| context | no | per oracle production 0.45, people 0.4, trade 0.35 | 42 of 51 | 33 of 45 | 30 of 36 | 6 | 28 of 38 | 3 |
| context | yes | fixed 0.5 | 44 of 51 | 45 of 45 | 36 of 36 | 0 | 38 of 38 | 1.13 |
| context | yes | top score, min 0.25, margin 0.05 | 48 of 51 | 43 of 45 | 36 of 36 | 2 | 38 of 38 | 1.13 |
| context | yes | per oracle production 0.6, people 0.4, trade 0.3 | 47 of 51 | 44 of 45 | 35 of 36 | 0 | 37 of 38 | 1.13 |
| kind | no | fixed 0.5 | 41 of 51 | 37 of 45 | 32 of 36 | 5 | 31 of 38 | 3 |
| kind | no | top score, min 0.2, margin 0.1 | 45 of 51 | 39 of 45 | 33 of 36 | 4 | 35 of 38 | 3 |
| kind | no | per oracle production 0.5, people 0.6, trade 0.5 | 42 of 51 | 37 of 45 | 32 of 36 | 5 | 31 of 38 | 3 |
| kind | yes | fixed 0.5 | 48 of 51 | 43 of 45 | 35 of 36 | 1 | 37 of 38 | 1.13 |
| kind | yes | top score, min 0.5, margin 0.1 | 48 of 51 | 43 of 45 | 35 of 36 | 1 | 37 of 38 | 1.13 |
| kind | yes | per oracle production 0.7, people 0.7, trade 0.5 | 48 of 51 | 44 of 45 | 35 of 36 | 0 | 37 of 38 | 1.13 |
| context-ev | no | fixed 0.5 | 35 of 51 | 38 of 45 | 29 of 36 | 0 | 33 of 38 | 3 |
| context-ev | no | top score, min 0.25, margin 0 | 47 of 51 | 41 of 45 | 34 of 36 | 2 | 36 of 38 | 3 |
| context-ev | no | per oracle production 0.4, people 0.45, trade 0.3 | 44 of 51 | 37 of 45 | 31 of 36 | 4 | 33 of 38 | 3 |
| context-ev | yes | fixed 0.5 | 43 of 51 | 44 of 45 | 35 of 36 | 0 | 37 of 38 | 1.13 |
| context-ev | yes | top score, min 0.3, margin 0.02 | 47 of 51 | 44 of 45 | 36 of 36 | 1 | 38 of 38 | 1.13 |
| context-ev | yes | per oracle production 0.5, people 0.45, trade 0.3 | 48 of 51 | 44 of 45 | 35 of 36 | 0 | 37 of 38 | 1.13 |
| kind-ev | no | fixed 0.5 | 50 of 51 | 45 of 45 | 36 of 36 | 0 | 38 of 38 | 3 |
| kind-ev | no | top score, min 0.5, margin 0.2 | 50 of 51 | 45 of 45 | 36 of 36 | 0 | 38 of 38 | 3 |
| kind-ev | no | per oracle production 0.7, people 0.7, trade 0.7 | 50 of 51 | 44 of 45 | 35 of 36 | 0 | 37 of 38 | 3 |
| kind-ev | yes | fixed 0.5 | 50 of 51 | 45 of 45 | 36 of 36 | 0 | 38 of 38 | 1.13 |
| kind-ev | yes | top score, min 0.5, margin 0.2 | 50 of 51 | 45 of 45 | 36 of 36 | 0 | 38 of 38 | 1.13 |
| kind-ev | yes | per oracle production 0.7, people 0.7, trade 0.7 | 50 of 51 | 44 of 45 | 35 of 36 | 0 | 37 of 38 | 1.13 |

## Held out, by class: cases exactly right

| variant | Customer | Employee | Equipment | Job | Maintenance Issue | Material | Purchase Order | Vendor | Work Center | action | decision | event | resource |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Baseline, as the runs scored: context text, fixed 0.5 | 3 of 5 | 7 of 8 | 2 of 3 | 5 of 7 | 3 of 4 | 4 of 4 | 1 of 1 | 0 of 1 | 2 of 3 | 1 of 1 | 2 of 2 | 4 of 4 | 2 of 2 |
| Part A's plain text, fixed 0.5 | 3 of 5 | 5 of 8 | 1 of 3 | 3 of 7 | 2 of 4 | 2 of 4 | 0 of 1 | 0 of 1 | 3 of 3 | 0 of 1 | 2 of 2 | 4 of 4 | 2 of 2 |
| Fix 1 alone: the kind text, fixed 0.5 | 3 of 5 | 8 of 8 | 3 of 3 | 4 of 7 | 3 of 4 | 4 of 4 | 1 of 1 | 0 of 1 | 3 of 3 | 0 of 1 | 2 of 2 | 4 of 4 | 2 of 2 |
| Fix 2 (a) alone: context text, class evidence decides by code, fixed 0.5 | 5 of 5 | 8 of 8 | 3 of 3 | 7 of 7 | 4 of 4 | 4 of 4 | 1 of 1 | 1 of 1 | 3 of 3 | 1 of 1 | 2 of 2 | 4 of 4 | 2 of 2 |
| Fix 2 (b) alone: context text with the evidence in it, fixed 0.5 | 4 of 5 | 7 of 8 | 2 of 3 | 7 of 7 | 2 of 4 | 4 of 4 | 1 of 1 | 0 of 1 | 2 of 3 | 1 of 1 | 2 of 2 | 4 of 4 | 2 of 2 |
| Fix 3 (b) alone: context text, top score with a minimum and a margin | 4 of 5 | 8 of 8 | 2 of 3 | 7 of 7 | 4 of 4 | 4 of 4 | 1 of 1 | 0 of 1 | 3 of 3 | 0 of 1 | 1 of 2 | 4 of 4 | 2 of 2 |
| Fix 3 (c) alone: context text, a threshold per oracle | 4 of 5 | 7 of 8 | 2 of 3 | 4 of 7 | 3 of 4 | 1 of 4 | 1 of 1 | 0 of 1 | 2 of 3 | 1 of 1 | 2 of 2 | 4 of 4 | 2 of 2 |
| Combined (chosen on the tune half) | 5 of 5 | 8 of 8 | 3 of 3 | 7 of 7 | 4 of 4 | 4 of 4 | 1 of 1 | 1 of 1 | 3 of 3 | 1 of 1 | 2 of 2 | 4 of 4 | 2 of 2 |
| Best of all thirty on the tune half | 5 of 5 | 8 of 8 | 3 of 3 | 7 of 7 | 4 of 4 | 4 of 4 | 1 of 1 | 1 of 1 | 3 of 3 | 1 of 1 | 2 of 2 | 4 of 4 | 2 of 2 |

## Held out, by label type: right oracle related, and a wrong oracle related

| variant | has a row: right related | has a row: a wrong one related | kind belongs, no row yet: right related | kind belongs, no row yet: a wrong one related | graph only: any related |
|---|--:|--:|--:|--:|--:|
| Baseline, as the runs scored: context text, fixed 0.5 | 22 of 26 | 2 | 7 of 10 | 0 | 0 of 9 |
| Part A's plain text, fixed 0.5 | 22 of 26 | 9 | 7 of 10 | 1 | 1 of 9 |
| Fix 1 alone: the kind text, fixed 0.5 | 22 of 26 | 4 | 10 of 10 | 0 | 1 of 9 |
| Fix 2 (a) alone: context text, class evidence decides by code, fixed 0.5 | 26 of 26 | 0 | 10 of 10 | 0 | 0 of 9 |
| Fix 2 (b) alone: context text with the evidence in it, fixed 0.5 | 21 of 26 | 0 | 8 of 10 | 0 | 0 of 9 |
| Fix 3 (b) alone: context text, top score with a minimum and a margin | 24 of 26 | 1 | 9 of 10 | 0 | 2 of 9 |
| Fix 3 (c) alone: context text, a threshold per oracle | 22 of 26 | 6 | 8 of 10 | 0 | 0 of 9 |
| Combined (chosen on the tune half) | 26 of 26 | 0 | 10 of 10 | 0 | 0 of 9 |
| Best of all thirty on the tune half | 26 of 26 | 0 | 10 of 10 | 0 | 0 of 9 |

## Held-out cases not exactly right: Baseline, as the runs scored: context text, fixed 0.5

- c35 ux-z01 "FINAL INSP" (Work Center; has a row): due production, related none; scores production 0.34, people 0.09, trade 0.27
- c52 ux-ag03 "3260410" (Job; has a row): due production, related production, trade; scores production 0.82, people 0.03, trade 0.51
- c61 ux-am06 "Andre" (Employee; kind belongs, no row yet; unsure): due people, related none; scores production 0.05, people 0.38, trade 0.07
- c62 ux-am06 "Staffmark" (Vendor; has a row): due trade, related none; scores production 0.06, people 0.32, trade 0.17
- c74 ux-ar02 "Corvane Medical" (Customer; kind belongs, no row yet): due trade, related none; scores production 0.1, people 0.03, trade 0.41
- c76 ux-at03 "break room coffee maker" (Equipment; kind belongs, no row yet; unsure): due production, related none; scores production 0.19, people 0.03, trade 0.04
- d4 ux-w14 "Montana" (Customer; has a row): due trade, related none; scores production 0.11, people 0.08, trade 0.11
- d10 ux-ag03 "job 3260410" (Job; has a row): due production, related production, trade; scores production 0.86, people 0.04, trade 0.63
- d19 ux-at03 "coffee maker broken" (Maintenance Issue; has a row): due production, related none; scores production 0.32, people 0.04, trade 0.03

## Held-out cases not exactly right: Combined (chosen on the tune half)

- none

