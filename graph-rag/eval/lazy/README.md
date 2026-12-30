# The lazy probes (three experiments)

Three small experiments on the "lazy" redesign of graph-rag, where the graph never connects to a source database. It
holds one **source node** per source table (what the table holds, which MCP and entity, the columns, the row key,
query hints, worked examples), and the caller agent reads and changes the source itself. The results are in
[REPORT-lazy.md](REPORT-lazy.md).

Nothing in `graph-rag/src` is used or changed. Every model call is GLM 5.3 Flash (`z-ai/glm-5.3-flash`, litellm alias
`glm-5.3-flash`, OpenInference excluded) through the probes' own litellm; the embedding model is the project's
`embed-minilm` alias. Only the synthetic database (`test-sql/data.mjs`) is touched.

## Frozen inputs (committed before any run)

| file | what |
|---|---|
| `source-nodes.txt` | the 12 real source nodes, written once by hand; probes 1 and 3 use this text as it is, probe 2 its "Holds" lines |
| `p1-tasks.json` | probe 1: 40 lookups and 20 changes with their keys |
| `decoys.mjs`, `render-decoys.mjs`, `decoy-nodes.txt` | probe 3: 102 decoy source nodes in the same layout |
| `p3-questions.json` | probe 3: 60 answerable questions with their table(s), 15 that no source answers |
| `p2-records.json` | probe 2: the pipeline probe's 68 records (a copy of its `runs/P-3-all68/records.json`); the key is `eval/labels.mjs`, label set r19 |

## Running

```
graph-rag/eval/lazy/stack.sh up                                   # SQL Server + one DAB + litellm, project gwsynth-eval-lazy
graph-rag/eval/lazy/p1-all.sh                                     # probe 1: A-1, B-1, A-2, B-2, a fresh database each
graph-rag/eval/lazy/stack.sh run p2-all68-1 p2-run.mjs --run 1 --set all68     # probe 2 (also --set first22)
graph-rag/eval/lazy/stack.sh run p3-full-1 p3-run.mjs --embed full --rep 1     # probe 3 (also --embed holds|head, --from all)
node graph-rag/eval/lazy/p1-score.mjs                             # scores again from the runs' files; no network
node graph-rag/eval/lazy/p2-score.mjs
node graph-rag/eval/lazy/p3-score.mjs graph-rag/eval/lazy/runs/p3-full-1
graph-rag/eval/lazy/stack.sh down                                 # every container, network and volume of the project
```

The OpenRouter key stays in the user's env file (`~/gwsynth-models.env`). `stack.sh` hands it to litellm by path
(compose `env_file`) and to the balance check by path (`node --env-file`); nothing reads, prints or copies it. The
drivers only hold the stack's own throwaway litellm key (`.run/`, untracked).

## Files

- `stack.sh`, `compose.yml`, `render-dab.mjs`: the throwaway stack. One DAB endpoint with all 12 tables readable and
  create/update where `test-sql/data.mjs WRITABLE` allows them (never delete).
- `lib.mjs`: the node files' parser, a pool, the environment.
- `p1-run.mjs`, `p1-score.mjs`, `p1-all.sh`: probe 1. The agent loop and model client are `eval/driver/agent.mjs` and
  `eval/driver/models.mjs`, unchanged.
- `p2-run.mjs`, `p2-score.mjs`, `p2-audit.mjs`, `p2-adjudication.json`: probe 2 (the audit prints every entity beside the row the scorer says it stands for; the adjudication file holds the hand rulings). The model call is `eval/pipeline/llm.mjs`, unchanged.
- `p3-run.mjs`, `p3-score.mjs`, `p3-more.sh`: probe 3.
- `explore.mjs`: the scratch look at the DAB's tools and query behaviour that the source nodes' hints were written from.
- `runs/`: every run's raw files and scores.

## Round two

Three reruns after round one was read: probe 2 with every note kept as a node and the writer out of the prompt, probe
3 by a catalogue of every source node with no embedding search, and probe 1 chained through that catalogue (arm C)
beside arm B on nodes with two more hint lines. Results are in the "Round two" section of
[REPORT-lazy.md](REPORT-lazy.md). Round one's files and runs are as they were; everything new carries `r2`.

| file | what |
|---|---|
| `make-r2-inputs.mjs` | makes the two derived inputs below from round one's frozen files |
| `source-nodes-v2.txt` | the 12 nodes with two more hint lines each (`after`, `select`); frozen |
| `catalogue-r2.txt`, `catalogue-r2.mjs` | the catalogue (114 entries: name and "Holds" paragraph) and the one-call pick, in two wordings; frozen |
| `p3r2-questions.json` | 38 held-out questions for probe 3; frozen |
| `p2r2-run.mjs`, `p3r2-run.mjs`, `p1r2-run.mjs` | the runners; `p1r2-all.sh`, `p3r2-all.sh`, `r2-freeze-and-start.sh` start them |
| `p2r2-score.mjs`, `p2r2-audit.mjs` | round one's probe 2 scorer and audit with file names changed (made by `make-p2r2-score.mjs`) |
| `p2r2-adjudication.json` | hand rulings for entity names new in round two |
| `p3r2-score.mjs`, `p1r2-score.mjs`, `r2-facts.mjs` | the other scorers, and a few counts the report quotes |

```
graph-rag/eval/lazy/stack.sh up
graph-rag/eval/lazy/p1r2-all.sh                                                  # B-1, C-1, B-2, C-2, a fresh database each
graph-rag/eval/lazy/stack.sh run p2r2-all68-1 p2r2-run.mjs --run 1 --set all68   # also --set first22
graph-rag/eval/lazy/p3r2-all.sh                                                  # held-out twice, round one's 75 twice
node graph-rag/eval/lazy/p1r2-score.mjs; node graph-rag/eval/lazy/p2r2-score.mjs; node graph-rag/eval/lazy/p3r2-score.mjs
graph-rag/eval/lazy/stack.sh down
```
