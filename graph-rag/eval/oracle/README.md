# The oracle probe

A build and test of the "oracle" write design, in a harness, on the synthetic database. The results are in
[REPORT-oracle.md](REPORT-oracle.md).

The design in one paragraph. The graph holds classes in a tree, and one **oracle** node that stands in for a data
source. The oracle has no address and no credentials: a node that has a "represented in" link to it stands for data
in that source, and the link carries views (the source's own call forms, with a blank for the row key) that whoever
holds the source's tools can run. A note is written in three moves. A **descent** scores the note against the classes
from the roots down and yields candidates. A **write worker** with no source access links the note's section to what
exists and may only stage what is new. The **caller**, which holds the source's tools, looks up each staged
instance, hands its key back, and makes whatever source changes the note states.

Models: the descent's classifier is the decision model (`~typesafe/jev-latest`). The worker and the caller are GLM 5.3
Flash through the probe's own litellm (OpenInference excluded). No embedding model.

## The model on disk

| file | what |
|---|---|
| `model/classes.json` | 19 classes: four roots, decision and action under event, the 13 of the pipeline probe's tree. The 12 table-backed ones carry a "represented in" link with an identity name and read and write views |
| `model/oracle.json` | the one oracle node: a description, its interface names, and a sparse tree of conventions (source, interface, entity, field) |
| `model/outline.json` | a column outline per entity, used only by part C's second arm |
| `model/tree-c2.json` | the 32-class tree of run C-2, for the second descent arm |
| `keys/keys.json`, `hand-rulings.json` | the answer keys (derived by code from `eval/labels.mjs`) and the few hand rulings |

`make-model.mjs` and `make-keys.mjs` wrote these once; they were committed before any model run.

## Code

- `graph.mjs`: the graph and its rules (instance states, merge on identity, what the worker may do). No source client.
- `descent.mjs`: the four descent variants and the scorers. `agents.mjs`: the worker's and the caller's prompts and tools.
- `a-scores.mjs`, `a-eval.mjs`: part A (scores once, then the sweep offline). `flow-run.mjs`: one end-to-end run.
  `b-score.mjs`: parts B and C. `selftest.mjs`: the rules and the variants checked with no model.
- `stack.sh`, `compose.yml`, `render-dab.mjs`: the throwaway stack `gwsynth-eval-oracle` (one SQL Server with four
  copies of the data, a DAB per copy, litellm).

## Running

```
graph-rag/eval/oracle/stack.sh up
graph-rag/eval/oracle/stack.sh run a1 - a-scores.mjs --tree hand --scorer jev      # also --tree c2; --scorer rating|pyes
node graph-rag/eval/oracle/a-eval.mjs                                              # the sweep and the choice
graph-rag/eval/oracle/stack.sh run B-1 a flow-run.mjs --name B-1                   # lane a; B-2 on lane b
graph-rag/eval/oracle/stack.sh run C-out-1 d flow-run.mjs --name C-out-1 --set first22 --context outline
node graph-rag/eval/oracle/b-score.mjs
graph-rag/eval/oracle/stack.sh down
```

The OpenRouter key stays in the user's env file. `stack.sh` hands the file by path to litellm (compose `env_file`),
to the driver container (docker `--env-file`, for the decision model) and to the balance check (`node --env-file`).
Nothing reads, prints or copies it.
