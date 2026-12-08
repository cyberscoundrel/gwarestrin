# Discovery-6: one plain agent builds the class tree

**Takeaway.** One plain agent on GLM 5.3 Flash builds a tree that matches the merged pipeline downstream, and beats it on kinds found and on mixed classes. It finds none of the four kinds no table holds.

| tree | classes | kinds of 12 | temp worker / storage / department / customer PO | table mirrors | record-named | invented | mixed "order" / "machine" |
|---|--:|--:|---|--:|---|--:|---|
| one-1 | 15 | 9 | none | 9 | time punch | 0 | no / no |
| one-2 | 19 | 11 | none | 11 | time punch | 0 | no / no |
| one-3 | 22 | 11 | none | 10 | time punch | 0 | no / no |
| one-4 | 19 | 10 | none | 11 | – | 0 | no / no |
| one-5 | 20 | 11 | none | 9 | time punch | 0 | no / no |
| merge-D1-1 | 22 | 9 | all four | 8 | customer PO | 0 | yes / no |
| baseline (b) | 23 | 11 | all four | 9 | customer PO, maintenance ticket | 0 | yes / no |

Reading the table:
- "Kinds of 12" is the coordinator's yardstick.
- "Invented": classes with no source are containers (Company, Material, Problem, Decision, …), read by hand.
- **Agreement:** 15 names in at least 4 of the 5 runs (customer, vendor, work center, equipment, material, job, sales order, purchase order, job operation, time punch, problem, and the four roots); 28 distinct names in all.
- **Per run:** 4–6 turns, 15–30 reads, 10–18k output tokens, 60–221 s; all finished "stop", none retried.

**Downstream, on one-1** (the first run, decided beforehand):

| | merged-1 / merged-2 | one-run-1 / one-run-2 |
|---|---|---|
| links by key or name, of 82 | 73 / 72 | 73 / 73 |
| oracle flags right / wrong | 7/0 / 7/0 | 8/0 / 7/0 |
| lacked kinds placed right | 6 / 6 | 7 / 6 |
| wrong-row links | 2 / 2 | 2 / 2 |
| doubled rows | 2 / 1 | 0 / 0 |
| Diep right, of 6 | 6 / 6 | 6 / 5 |

**Final prompt:** graph-rag/eval/discovery-6/out/prompt-final.md (the coordinator's text: prompt-one.md).
- I cut the format section's "proposals" line: proposals only made sense with the old step 4.
- I left in the format's example "for example Our people", and it misled every run. The agents wrote their own outline_line labels ("Our people", "Work we owe"), so the code matched no outline line and every populate mark came out false.
- For downstream I used each class's *stated* populate mark (agents and resources true, exactly what the outline says). That is a departure. Without it nothing would be explored.

**What the conversations show:**
- one-1 explored widely and systematically: it described all three sources twice and read every one of the 12 tables at least once, most twice.
- It then reasoned carefully about the outline: "Problem vs Maintenance naming — the system entity is Maintenance; class named Problem per the shop's framing".
- It never looked for kinds the data names but holds no table for. Nothing in the prompt asked it to.

**Spend:** $0.83 (126.968 → 127.798). The five tree runs cost about $0.02, and the rest went to exploration and the two ingestion runs. About $7.20 is left.

**Commits** on claude/oracle-signals: a24ef06 (freeze), plus the results commit. Nothing pushed.

The ingestion runs used 68 notes, as merged-1/2 did, not the 62 the brief named. The scoring is the code and hand rules of discovery-5; Jev only flags and descends.
