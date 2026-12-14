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

## Step 2: deployed `2861ca1` into `~/gwarestrin` (2026-12-14 08:02-08:08 UTC)

Code = `c81b2c5` + `0034c17` (decisions ZDR) + the compose change; docs otherwise. Logs in `.gwnext/live/`.

- Pre-checks: 39 non-gwnext containers up; no filing thread; the app logged only the sidecar registration lines
  (graph-rag and provisioner nothing in 10 minutes); disk 113 GB free, memory 8 GB available; old database
  `gwarestrin` 59 types, 10733 records (identical to the record of the 2026-12-13 deploy).
- Frozen: images tagged `:dec1` (gwarestrin 63901a8af992, graph-rag df4ca159f243, provisioner 5857925931e7, the
  running ones); `.env.dec1` (600), `litellm-config/litellm-config.yaml.dec1`, `providers.json.dec1`. `:pre-dec` and
  `.env.pre-dec` untouched.
- `git fetch ~/gw-dev +claude/dec-app:dec-app`, `git checkout --detach 2861ca1`: tenants.yml checksum unchanged; git
  status the same plus the two new backup files.
- `.env`: added `DAB_READ_HOME=everyone`, `CONNECTION_HOMES='{"mssql":"everyone"}'` (nothing else changed).
  `docker compose config`: graph-rag gets both; every `DAB_WRITE_URL` is `""`; `ARCADEDB_DB: gwarestrin_dec`.
- litellm (`litellm-config.yaml`): `grader` from openrouter/deepseek/deepseek-v4.1-flash to openrouter/z-ai/glm-5.3-flash
  with `provider {ignore [OpenInference, Darkbloom], zdr: true, data_collection: deny}`; `embed-minilm` gained
  `provider {zdr: true, data_collection: deny}`; `glm-5.3-flash` added (routing as grader, timeouts 86400). The local
  Qwen entry and `ds-flash` unchanged. `docker restart gwarestrin-litellm-1` once: healthy in 20 s; synthetic
  "ready" from ds-flash (Reka), glm-5.3-flash (CoreWeave, a ZDR endpoint), grader (Wafer, ZDR); embed-minilm 384 dims.
- `providers.json`: the litellm provider (`local-inference`) lists `glm-5.3-flash` (131072 context, 98304 out).
- Built gwarestrin:local be562e570378, gwarestrin-graph-rag b2e85d92d792, gwarestrin-provisioner 01e24797fed0.
  `docker compose up -d --no-deps graph-rag provisioner gwarestrin gw-alice gw-bob`: four recreated; the provisioner
  was left on its old container (compose saw no change), so `--force-recreate provisioner` (its image includes
  packages/shared, which changed).
- Checks (+5 min): app, gw-alice, gw-bob healthy, graph-rag and provisioner running, 0 restarts; the same 39
  containers; gw-test not restarted (started 2026-11-02); `:3000/api/health` 200; `:80` (Host admin.gw.home) 302 to
  sign-in; graph-rag "listening on :8000" on `gwarestrin_dec`, `DAB_WRITE_URL` empty, `CONNECTION_HOMES`
  `{"mssql":"everyone"}`, `DAB_READ_HOME` everyone, the running decisions.js sends the ZDR provider; provisioner
  "platform admin connected"; old database identical (10733).

## Step 3: setup as admin (08:09-08:12 UTC)

- Graph worker profile `ux-graph-worker` (id 90caf4df-...), before (full copy `.gwnext/live/profile-before.json`):
  default model openrouter / deepseek/deepseek-v4.1-flash (OpenRouter directly, not through litellm); linking model
  `ds-flash`; level 1 local-inference / the Qwen3.8-27B gguf; level 2 not set (so the default); level 3 openrouter /
  deepseek/deepseek-v4-pro; levelLimits {1: 2}; no connectPass (so on, hourly).
  After: default model, linking model and levels 1, 2, 3 all `local-inference` / `glm-5.3-flash` (litellm);
  levelLimits {1: 2}; connectPass {enabled: true, everyMinutes: 60}. Instructions and connections unchanged.
- To save it the model needed a label (labels are enforced: only labelled models run agents). Added one label,
  `local-inference/glm-5.3-flash`: tier standard, hosting public-api, notes on the ZDR routing. Existing labels
  unchanged (the Qwen gguf, openrouter deepseek-v4.1-flash, openrouter deepseek-v4-pro, and a missing laguna).
- Pool: was poolSize 0, master off, batchMinutes 15, dailyThreads 20, threadMinutes 20 (the new database's defaults;
  sortFirst true, keepDays 14, batchSize 20, maxHandlers 5). Now poolSize 4, master on, batchMinutes 2, dailyThreads
  5000, threadMinutes 60; the rest unchanged. Per-workspace agent limits (`instances/.instance-settings.json`): admin
  10, bob 2, alice the default; not changed.
- The new graph before the run: OrgPolicy 1 (the worker settings just saved), PolicyChange 1 (graph-rag's start
  marker); no Entity, no class, no edge.
- Spend: the application and gwnext use the same OpenRouter key (same hash), so its usage covers both; gwnext is
  idle. At 08:12 UTC: 144.2331 USD.

## Before step 4: agents the pool reuses, and alice's agents

- The admin workspace held graph agents from October/November that the pool reuses by role, each with its own stored
  model: "Graph master" (the orchestrator) and "Graph liaison" on openrouter / deepseek/deepseek-v4.1-flash
  (OpenRouter directly, not through litellm), and an old stopped handler, likewise. `ensureMaster`/`ensureLiaison`
  reuse the record, so the orchestrator would have read the shop's notes on DeepSeek. None had run since the pool
  went on (app log). Each was moved to local-inference / glm-5.3-flash (PATCH /api/agents/:id {model}), 08:10 UTC.
  The connecting-pass agent was made by the profile save on GLM. New graph agents (discovery, explorers, analyst,
  filing threads) take the profile's models, all GLM.
- alice's chat agents are made by the driver with model local-inference / glm-5.3-flash (`.gwnext/live/drive.mjs`
  refuses to send a message to an agent on any other model). The app's default model is the local Qwen (down).

## Step 4.1: discovery, empty outline

- Try 1 (`run-20261214081117-8gg8`, 08:11:17-08:13:15 UTC): **the loop guard fired**: the agent called `mcp` with
  `action: "none"` (no tool name) and the same arguments (a 3-row sample of one table) 20 times in a row; stopped,
  nudged, looped again, 3 times; the run failed with no class made. About 0.03 USD.
- Try 2 (`run-20261214081523-ynbm`, 08:15:23-08:16:25, 62 s): done on its first turn, 30 tables examined, **24
  classes made** (34 with the six roots and four position mirrors), all homed at Everyone (CONNECTION_HOMES):

      agent:      Organization > Customer, Vendor; Person > Contact, Employee           (members in the graph)
      commitment: Invoice, Job, Purchase Order, Quote                                   (members in the graph)
      event > action: Accounting Entry, Inventory Transaction, Payment, Production Operation, RFQ, Shipment,
                      Work Session                                                       (rows stay in the source)
      event > decision: Quoting Decision                                                 (no table)
      resource:   Location, Material, Part (no table), Service, Work Center > Machine   (members in the graph)

  Every table-backed class names one table of the shop's SQL (`mssql:dbo_*`). Abstractions with no table of their
  own: Organization, Person, Part, Quoting Decision.

## Step 4.2: exploration (08:16:25-08:24:02 UTC), one agent per class, 4 at a time

| class | instances | notes | | class | instances | notes |
|---|---|---|---|---|---|---|
| Vendor | 372 | 0 | | Work Center | 22 | 22 |
| Material | 198 | 0 | | Employee | 16 | 16 |
| Customer | 141 | 0 | | Location | 9 | 9 |
| Service | 55 | 55 | | Machine | 6 | 6 |
| Contact | 0 | 0 (stopped by hand, failed) | | the other 15 | 0 | 0 |

- **819 instances, 108 notes**, all at Everyone. Every explored note is linked to exactly one instance (108 of 108).
- No instances (each agent said why, quickly): Organization, Person, Part (their members are their subclasses' or
  none); Invoice, Job, Purchase Order, Quote (transactional, left in the source although discovery marked their rows
  as nodes); every event class (rows stay); Quoting Decision.
- **Vendor, Material and Customer took the whole list** (372, 198, 141 rows): the brief asks for "a naturally small,
  lasting set, by judgement", and these explorers judged every row lasting. On gwnext (synthetic, ~10 rows a table)
  this could not show. A person should judge whether the whole vendor, material and customer lists belong in the
  graph at Everyone.
- **Contact: stopped by hand** at 08:23:41 (`POST /api/agents/:id/stop`): it read contact rows one key at a time
  and planned, in its own words, to "re-probe keys 1-460" one by one. Different arguments each call, so the loop
  guard could not see it; it had made nothing in 7 minutes. Contact people's details were read by the model
  (GLM, ZDR) but nothing was written. Class marked failed ("the agent stopped"); not run again.
- Checked by keyword counts only (no text copied): no explored note mentions pay, a money figure, a phone number,
  an e-mail address or a street address; 7 work-center notes use the word "rate" or "hourly" (machine rates).
- Spend: 144.5829 USD at 08:24 (+0.35 since the start of step 4).

## Step 4.3: the 21 synthetic notes (alice, chat agent "alice live notes" on GLM)

- Put on record 08:25-08:28 UTC, one chat message each. 20 queued on the first send; one model "Connection error"
  (re-sent once by the driver), one malformed tool-call JSON the agent retried itself. **"diep pay rate" was not
  recorded at first**: the agent asked alice whether to record it, since the note says to keep it between
  supervisors and HR; answered as alice "Yes, record it as-is under my position" and it was queued (21 of 21).
- admin approved the 17 at 08:29:22 and the 4 changes at 08:45:21 (after the 17 were quiet). Filing:
  08:29-08:45 and 08:45-08:51. **22 threads: 20 done, 2 closed** (one after a failure; see the loop below). Only
  2 ran at once: the profile's levelLimits {1: 2}, kept as it was.
- **The loop guard fired on a filing thread**: the "forklift tire leak" worker repeated the same write (its account
  call with its pieces) 20 times in a row; the guard stopped it; its piece had already been kept and the
  orchestrator closed the thread as filed.
- **The audience check (Jev, ZDR)**: all 21 sections got an answer at approval; 0 fell back to the root ("gave no
  answer": 0 log lines; no entity in the graph carries the unchecked mark). 15 "no restricted category" (stay at
  Operations); 4 "pay and compensation" or "personnel and health, but its writer's position may see it" (stay at
  Operations, among them "diep pay rate" and both overtime notes); 2 unsure, held one level higher at the root
  ("Staffing for second shift" at 0.50, "tomas first week" at 0.56). On gwnext "diep pay rate" went to the root;
  here the check let alice's position see it although the note asks to keep it between supervisors and HR.
- The orchestrator made **2 classes** while batching: Shift (a shift table; under the Production floor position
  mirror) and Safety Incident (under event, homed at the root). Discovery's 24 are otherwise unchanged.
- **Instances made by workers: 16** (9 at Operations, 7 at the root, following their notes' homes): synthetic people,
  machines, a part, jobs, a customer, a purchase order, a shift. Links from filed notes: 19 to 6 explored instances
  (2 Employee, 2 Customer, 2 Work Center), 20 to the 16 worker-made ones, 12 to classes; 1 filed note linked to
  nothing. **Duplicates of explored rows: 2** (a customer the source holds under its full name, made again under the
  note's short name, which the worker asked about; an employee made again beside the explored row).
- Relationships 21 (1 replaced), dependencies 20. Changed in place with its history: "overtime pay rate".
- **Filing log: 26 Kept, 15 Held; 15 questions open to alice; 2 requests answered.** Why each was held (none for a
  refused read):
  - the thing the note names has no row in the shop's database (synthetic): the PO and customer of "toro rush",
    CNC 3 (twice: the source has other CNC work centers), the new hire (twice), the Exatron "floater" job (twice),
    the first shipment's delivery row: 8;
  - two candidate rows, the worker asks which: the employee (two rows with the same name), CNC 5 (a monitored
    machine or a work center), the customer's name (short name vs the source's): 3;
  - whether the source should change or where a fact belongs: the overtime rule, a restriction on an employee row,
    a job's revised schedule, which Saturday's attendance row: 4.
- **Real pay figures reached alice's questions**: two held questions quote real employees' hourly rates, read from
  the shop's employee table (with `DAB_READ_HOME=everyone` a filing worker at Operations reads every column the
  read service exposes). The questions are asked of alice. Not copied here. A person should decide whether the read
  home should stay at everyone or the read service should leave pay columns out.
- One synthetic note matched real rows: "bse certs" names a job number and a customer that exist in the shop's
  database, and the worker kept a graph entry keyed to that real job row. No source was written: the application's
  graph-rag has no write address and no write service runs (`dab-write` is not started).
- Spend: 145.3412 USD at 08:51 (+1.11 since 08:11).
- **The loop guard, in full** (app log): besides discovery try 1, it fired on two filing threads. "forklift tire
  leak" looped on all three of its tries (a tool-less `mcp {action: "tool"}`, then its own account and pieces calls),
  stopped 4 times each try, then the thread was closed; "lucas overtime" repeated a name lookup 20 times once and
  then finished.

## Step 4.4: the connecting pass (09:10:26-09:11:50 UTC)

- No pass ran between 08:51 (filing quiet) and 09:10: the pool tried one at 08:10, right after the pool went on, on
  the empty graph; graph-rag opened none (the small fix), but the pool's `lastPass` was set by the try, so with the
  profile's hourly interval the next try was 09:10:26. As designed; with an empty graph at the start a person waits
  up to an hour for the first pass (or sets a shorter interval).
- One pass: **20 notes visited, 11 connections added**, 84 s. No second pass.
- Judged: sound 8 (three flag the duplicates as "the same employee / customer / machine"; a part variant; a part for
  its customer; Lucas's overtime against the inspection backlog; the double-time rate against his overtime hours;
  partial shipments against the shipped floaters); weak 3 (the pay-rate note linked to both employee instances,
  the ambiguity the worker asked alice about; CNC 2's reduced speed against the scrap rate, speculative);
  meaningless none.

## Step 4.5: class analysis, once (09:12:06-09:12:46 UTC, run `an-20261214091206-u182`)

21 filed notes. **One change**: move_instance "forklift" (made by a worker) from Work Center to Machine; the agent's
reason: it is shop equipment that no job or operation routes to, its notes are a condition and a near miss, and it is
the same machine as a Machine instance. **Sound.** Weighed and declined, each with a reason: CNC 3/5 to Machine
("table-copying"), a spare-part purchase-order subclass (one note), a vehicle class (one real thing), moving Shift out
of the Production floor branch ("speculative"), merging duplicate instances (no tool). It changed something, so it
was not run a second time. The tree still carries discovery's table-shaped classes (as on gwnext).

## Step 4.6: the six questions (alice, a fresh off-record GLM agent each, 09:12:53-09:15 UTC)

All six answered. Re-sends: 4 of 6 (o07, o13, o14, o01: one "Connection error" on the first model call inside the
sandbox, re-sent once; as on gwnext). Every agent searched the graph first (search_graph 6, about_thing 1); four
also read the shop's SQL directly through alice's own `mssql` connection (read_records 8, query 1, others 2).
- Current values: o01 gives the floater date as December 19 ("supersedes the earlier date"); o13 and o14 say the
  lifting limit is lifted; o12 says the rush is decided ("toro rush confirmed" settles it). None states a superseded
  value as holding.
- Wider facts reached: o07 the bearing, scrap rate and second shift; o01 INSPECT-2, the backlog, the slipping job and
  the overtime; o12 the BSE job's state and certs from the source, the Exatron date; o03 Tomas, second shift, the new
  hire, CNC 2's constraint (CNC 3 not found in the source, which has no such work center).
- What alice saw: o13 quotes the pay rate from "diep pay rate" (alice's own note, which the check left at
  Operations) and details of a real employee record the pass linked as "the same person"; o03 quotes the new hire's
  pay rate from alice's own note.

## Checks at the end (09:16 UTC)

- **Models**: every agent made during the run is on local-inference / glm-5.3-flash: 50 in admin's workspace
  (discovery 2, explorers 24, filing workers 22, analyst 1, connector 1; plus the reused master, liaison, handler
  moved to GLM) and 7 in alice's (notes agent and six question agents). No agent is running now. litellm served
  1257 chat and 174 embedding requests between 08:05 and 09:16, all 200; its log names no model per request, so the
  model per call is shown by the agents' settings and litellm's aliases (glm-5.3-flash, grader = GLM, embed-minilm),
  not by the log. The other aliases (ds-flash, the Qwen) were not chosen by any agent; the direct `openrouter`
  provider was used by none.
- **Audience check**: 21 sections checked under ZDR, 21 answered, 0 fell back to the root; graph-rag logged no
  failure of the decisions, grader or embedding calls.
- **Sources**: no write service exists in the application (no `dab-write` container); graph-rag's write address
  is empty.
- **Spend** (the shared key): 144.2331 USD before step 4, 145.4122 at the end: **+1.18 USD** (includes the gwnext
  proof, a few cents).
- The application: 39 containers, the same names; app, gw-alice, gw-bob, litellm healthy; graph-rag and provisioner
  running; 0 restarts; gw-test untouched; health 200; the old database identical (59 types, 10733 records);
  `~/gwarestrin` on 2861ca1, tenants.yml unchanged, untracked files kept. Pool on (4, master on); the test's data
  stays in `gwarestrin_dec` for the user to keep or wipe. gwnext left running.

## Worth a person's attention

1. The synthetic notes coincide with the database the application reads: the people (two employee rows with the
   synthetic employee's name, one of them carrying the same hourly rate as the synthetic pay note), a customer and a
   job number exist there. The pass linked synthetic instances to real rows as "the same". Whether this database
   is the shop's real data or a copy the synthetic set was built from was not established here.
2. Filing workers at Operations read pay columns of the employee table (DAB_READ_HOME=everyone) and quoted real rates
   in questions to alice. alice's own chat agents read the same SQL directly anyway.
3. Exploration copied the whole vendor (372), material (198) and customer (141) lists into the graph at Everyone.
4. The check let alice's position see the pay-rate note that asks to be kept between supervisors and HR.
5. GLM loops: the guard stopped discovery try 1 and two filing threads; one explorer (Contact) ran away in a way the
   guard cannot see (a different key each call) and was stopped by hand.
6. The first connecting pass waits up to the profile's interval (an hour) after a try on the empty graph.

## Not verified

- Who sees what from bob's side (not acted as bob).
- The model of each litellm call from litellm itself (its log has no model names); shown by agent settings instead.
- That OpenRouter served every GLM and Jev call from a ZDR endpoint: proven by the routing preference (a request
  that cannot be served under ZDR fails), and the endpoints seen in the one-word checks are on OpenRouter's ZDR list;
  per-call provider records were not read.
- Analysis was not run twice (run 1 made a change).
