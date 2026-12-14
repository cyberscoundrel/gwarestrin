# December build: deploy into the application and the live life cycle (status)

2026-12-14, just after midnight US Eastern (about 05:30 UTC). Branch `claude/dec-app`. The task: deploy `c81b2c5`
into `~/gwarestrin` and run the life cycle once from an empty graph, every model call on GLM 5.3 Flash
(`z-ai/glm-5.3-flash` on OpenRouter) with zero data retention if it can be had (the user: "yes, the inference
server is not running a model at the moment so glm 5.3 flash zdr if possible").

**State: stopped after step 1, before anything in the application was touched.** `~/gwarestrin`, its containers,
images, `.env`, litellm config and providers.json are as they were at the start (the application still runs
`c3f6c24`, deployed 2026-12-13 22:38 UTC). Reason: the "Blocker" section below.

## Step 1: zero data retention, proven on gwnext's litellm (done)

OpenRouter's provider routing (openrouter.ai/docs/features/provider-routing): `provider.zdr: true` routes only to
zero-data-retention endpoints; `provider.data_collection: "deny"` only to providers that do not collect data;
`provider.ignore` skips the named providers. Public lists read without a key: `/api/v1/models/z-ai/glm-5.3-flash/endpoints`
(46 endpoints) and `/api/v1/endpoints/zdr` (1063 ZDR endpoints): GLM 5.3 Flash has about 40 ZDR endpoints (Wafer,
BaseTen, Fireworks, Together, DeepInfra, Friendli, Mistral, Nebius, ...). Darkbloom is not among them; OpenInference
is not listed for the model at all. `sentence-transformers/all-minilm-l6-v2` has a ZDR endpoint (DeepInfra, us).

On gwnext (`litellm-config/litellm-config.yaml`, gitignored; backup `.pre-zdr` beside it), `glm-5.3-flash` and
`grader` now carry

    extra_body:
      provider:
        ignore: ["OpenInference", "Darkbloom"]
        zdr: true
        data_collection: deny

and three probe aliases were added: `embed-minilm-zdr` (all-minilm-l6-v2, zdr + deny), `zdr-probe-none`
(cohere/command-r7b-12-2024, no ZDR endpoint, zdr) and `embed-zdr-probe-none` (mongodb/voyage-4-lite, no ZDR
endpoint, zdr). gwnext litellm restarted. One-word synthetic calls through :4102:

| alias | result |
|---|---|
| glm-5.3-flash | "ready", served by Wafer (a ZDR endpoint) |
| grader | "ready", served by BaseTen (a ZDR endpoint) |
| zdr-probe-none | 404 "No endpoints found matching your data policy (Zero data retention)", failed step "Filter by Data Policy": the preference is sent |
| embed-minilm-zdr | 384-dim vector |
| embed-zdr-probe-none | the same 404: litellm forwards the preference on embeddings too |

So ZDR can be had for GLM 5.3 Flash and for the embedding model, through litellm, as configured above.

## Blocker: the restrict-only check sends every section's text to another model (not GLM)

graph-rag's typed check (`graph-rag/src/check.js`, `decisions.js`, called from `floor.js` at every write) posts each
section's text (heading plus up to 6000 characters, with the recorder's position and those above it) straight to
OpenRouter's decisions API, outside litellm: `DECISION_URL=https://openrouter.ai/api/alpha/decisions`,
`DECISION_MODEL=~typesafe/jev-latest` (TypeSafe's Jev; today `typesafe/jev-1.14-20261014`), key
`DECISION_API_KEY=${OPENROUTER_API_KEY}` (compose). The live graph-rag has all three set (key present), and so does
gwnext. In the life cycle every filed note, explored note and instance section would go there: real shop data to a
model that is not GLM 5.3 Flash, which the brief rules out.

Checked on gwnext with a synthetic one-line entry and gwnext's own key, inside its container:
- the decisions API honours provider preferences (`provider.only: ["NoSuchProvider"]` gives 404 "No allowed providers");
- Jev accepts `provider: {zdr: true}` (200): OpenRouter lists `typesafe/zdr` endpoints for jev-1.13 and jev-1.14;
- GLM cannot be the decision model: `z-ai/glm-5.3-flash` gives 400 "does not exist" on the decisions API.

The choices, for the user (none taken):
1. Keep the check on Jev, as the application has run it since November, and make it zero-retention: a two-line
   change in `decisions.js` (send `provider: {zdr: true, data_collection: "deny"}`), proven on gwnext first. Shop
   text then goes to GLM (ZDR) and Jev (ZDR).
2. Switch the check off for the run: `DECISION_URL` in `.env` set to an address that refuses (the compose default
   `:-` treats empty as unset, so it cannot be blanked). Then no check answers and, by design, every section goes to
   the root (admins only, "admin-only until checked") and is flagged: filing workers at Operations would not see
   explored instances, alice would see only her own notes. The life cycle would run but its audience results would
   be meaningless.
3. Replace the check's model with GLM through litellm: a real code change (a decision-style answer with
   probabilities from a chat model), not a small fix, and not proven tonight.

## Found for step 2 (read only; nothing changed)

- graph-rag knows one connection: `DAB_SYSTEM=mssql` (compose), the `dab` service, whose MCP label name is also
  `mssql`. Its `dab-config.json` (the sandbox database) loads the other three as data-source files
  (`dab-config-tcminventory.json`, `dab-config-INTEGRATIONS.json`, `dab-config-stockcount.json`): the four databases
  are served by that one connection. The new graph has no stored `sources` declaration. So
  `CONNECTION_HOMES={"mssql":"everyone"}` and `DAB_READ_HOME=everyone` cover every connection the application has.
- `GRADER_MODEL` is fixed to `grader` in docker-compose.yml (not read from `.env`): graph-rag cannot be pointed at
  another grader by a setting, so the plan is to change the application's `grader` alias to GLM 5.3 Flash with the
  routing above. The grader is used for end dates of questions (`requests.js`); `models.js chat` (extraction) falls
  back to it.
- `EMBED_MODEL` is likewise fixed (`embed-minilm`). The ZDR routing works on the embedding model (above); since
  the alias name is fixed in compose, using it means adding the routing to the existing `embed-minilm` entry, not
  a new alias (or a compose change). What reaches it: the text of every section graph-rag writes or searches
  (notes, instance and class texts, search queries).
- The application's litellm today: the local Qwen (full gguf path), `grader` and `ds-flash` on
  deepseek/deepseek-v4.1-flash, `embed-minilm` on all-minilm-l6-v2; no provider preferences on any entry.
- No other direct model call in graph-rag or the server besides litellm and the decisions API (the server's provider
  registry has openai/anthropic entries, used only if providers.json names them).

## Coordinator's decision (after step 1) and the change it needed

The coordinator chose option 1: the check stays on Jev, made zero-retention; shop text reaches two models, GLM 5.3
Flash and Jev, both zero-retention.

- `0034c17` graph-rag `decisions.js`: every decisions call sends `provider: {zdr: true, data_collection: "deny"}`
  (`DECISION_PROVIDER`); a refused call throws (no answer: admin-only until checked), never retried without it. New
  `test/decisions.test.js` (3 tests). graph-rag unit tests: 419 pass, 0 fail, 18 skipped.
- gwnext's graph-rag rebuilt and recreated (only it). Inside it, the rebuilt module sent
  `{"zdr":true,"data_collection":"deny"}` to `~typesafe/jev-latest` and got 200 (typesafe/jev-1.14-20261014).
- A synthetic note by alice on gwnext ("bench vise at station 6", 07:57 UTC), approved by admin: checked at
  approval with a real answer (home Operations, its writer's position; not marked unchecked), filed by a worker at
  08:01:01. graph-rag logged no "gave no answer" line.
- Found while preparing step 2: the main `docker-compose.yml` did not pass `DAB_READ_HOME` or `CONNECTION_HOMES` to
  graph-rag (only gwnext's override file sets them), so `.env` alone could not set them. Fixed: graph-rag's
  environment takes both from `.env`, empty by default (empty reads as unset in graph-rag: `|| null`, `if (!raw)`).
  Proven with `docker compose config graph-rag` against a placeholder env: set -> `'{"mssql":"everyone"}'` and
  `everyone`; unset -> `""` (and `DAB_WRITE_URL` empty when `.env` says so).
