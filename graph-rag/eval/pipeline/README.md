# The write pipeline (an experiment)

A different way to file a record than the agent loops graph-rag runs today. The orchestrator and its workers are
replaced by short fixed steps: code does everything computable, and the model only picks from choices it is handed.
It runs on GLM 5.3 Flash alone (the user, 2026-11-16: "no frontier models glm 5.3 flash only"). The results are in
[REPORT-pipeline.md](REPORT-pipeline.md).

Nothing in `graph-rag/src` was changed. The pipeline is a driver beside the filing evaluation's own
(`graph-rag/eval/driver`), using the same stack: a fresh synthetic database, a throwaway ArcadeDB, a graph-rag built
from the checkout, and the evaluation's litellm.

This experiment departs from the rulings on purpose in one place: graph writes carry no read-permission decision
(`~/reviews/design-rulings.md` homes every node and link). That is the user's instruction for this experiment only.

## The steps

| step | what | where |
|---|---|---|
| 1 intake | one model call splits the record into pieces; after that the orchestrator is a queue | `prompts.mjs` splitPrompt, `pipeline.mjs` fileRecord, runQueue |
| 2 find candidates | code searches the source tables and the graph for every name, number and id in a piece | `candidates.mjs` |
| 3 choose | the model picks from the shortlist (or none, or can't tell), and where the piece goes | `prompts.mjs` choosePrompt |
| 4 fill a form | a form made from the table's shape; for a graph note, a class and its content | `forms.mjs` sourceForm, checkAnswer; `prompts.mjs` fillPrompt |
| 5 validate | the row is named or the only match; every value is in the note; the row is unchanged | `forms.mjs` validateUpdate, validateAdd (both call `src/model/write-conditions.js`); `proposals.mjs` execute |
| 6 write | a graph write lands directly; a source write is stored as a proposal and executed by reference under the writer's rights | `graph.mjs`, `proposals.mjs` |
| 7 second opinion | steps 3 and 4 are answered twice; a disagreement becomes a question to the writer | `agree.mjs` |

Model answers are one JSON object each, checked in code against the question's fixed choices (`llm.mjs`). No tool is
offered to the model and no tool call is read from it.

## Running it

```
graph-rag/eval/pipeline/run.sh --models fake                                   # the dry run: fake answers, no key
graph-rag/eval/pipeline/run.sh --models real --env-file ~/gwsynth-models.env   # GLM 5.3 Flash, and nothing else
node --test graph-rag/test/pipeline.test.js                                    # the code-only steps
node --env-file=$HOME/gwsynth-models.env graph-rag/eval/pipeline/credits.mjs   # the account's two totals
node graph-rag/eval/pipeline/score.mjs <run dir>                               # a run's reports again, from its snapshot
```

`run.sh` starts its own stack under the compose project `gwsynth-eval-p` and containers named `gr-pipe-<pid>-*`, and
removes all of it when the run ends. A run's directory holds `summary.md` (the pipeline's own measures and every
record), `report.md` (the filing evaluation's report, by its own scorer), and the run's data as JSON.

## Files

- `pipeline.mjs` the queue and the steps in order; `candidates.mjs`, `forms.mjs`, `agree.mjs`, `proposals.mjs` the
  code-only steps; `prompts.mjs` the three questions, each in two wordings; `llm.mjs` the model call.
- `graph.mjs` the graph side against a graph-rag, with the stub class tree; `fakes.mjs` the dry run's stand-ins.
- `run.sh`, `run.mjs` one run; `score.mjs` its reports; `credits.mjs` the balance check.
- `runs/` the runs the report is written from.
