# gwarestrin RUNBOOK

Operator guide for deploying and running gwarestrin on a KVM-capable Linux
host (the reference host is an Ubuntu 24.04 ThinkCentre on a tailnet).

## 0. Prerequisites

- Docker with the compose plugin.
- KVM: `ls /dev/kvm` must exist. Add yourself for host-side testing:
  `sudo usermod -aG kvm $USER` (re-login).
- Node 22.x (only for host-side dev/e2e; the container brings its own).
  **Do not** use Node ≥ 24.17 — gondolin's QEMU HTTP bridge breaks
  (upstream earendil-works/gondolin#134). pi requires ≥ 22.19.
- Network: outbound HTTPS for model providers and the first gondolin
  guest-asset download (~200MB into the `gondolin-cache` volume).

## 1. From scratch

```bash
git clone <repo> ~/gwarestrin && cd ~/gwarestrin

cp .env.example .env
#   - put every provider key referenced by providers.json apiKeyEnv
#   - KVM_GID=$(getent group kvm | cut -d: -f3)

cp providers.example.json providers.json
#   - edit topology: baseUrls, apiKeyEnv names, static models, autoDiscover

docker compose build
docker compose up -d
docker compose logs -f gwarestrin     # wait for "listening on 0.0.0.0:3000"
curl -s localhost:3000/api/health
```

Open `http://<host>:3000`, create an agent, start it, send a prompt. First VM
boot per fresh `gondolin-cache` volume downloads guest assets — the first
`bash` tool call can take a minute; later boots are seconds.

## 2. Updating

```bash
cd ~/gwarestrin
git pull
# if package-lock.json fights you (npm rewrite on host): git checkout -- package-lock.json
docker compose build && docker compose up -d
```

State (`agents.json`, workspaces, sessions, `mcp-registry.json`) lives in the
`gwarestrin-state` volume and survives rebuilds. Running agents are stopped by
the recreate; restart them from the UI (sessions resume).

## 3. Day to day

- **Providers**: edit `providers.json` on the host (mounted ro) →
  `docker compose restart gwarestrin`. Keys come from `.env` only; they never
  appear in generated files or API responses.
- **MCP servers**: UI → agent → `mcp` panel → `+ add` (stdio command or http
  url + optional bearer env var). Bearer/env values are read from the pi child
  env, i.e. ultimately from `.env`. Checking a server for an agent rewrites its
  `.mcp.json` and restarts that agent.

## 3a. SQL MCP Server (Data API builder)

DAB runs as an **HTTP sidecar** (`dab` compose service, own image in `./dab/`)
serving streamable-HTTP MCP at `http://dab:5000/mcp` on a private backend
subnet — the base gwarestrin image carries no .NET. Setup on the deploy host:

```bash
mkdir -p ~/gwarestrin/dab-config
cp dab-config.example/dab-config.json dab-config/
cp dab-config.example/dab-config-mydb.json dab-config/dab-config-<dbname>.json
# one child file per database; edit connection strings (or generate from dbcreds.json)
chmod 600 dab-config/*.json   # contains credentials; bind-mounted ro
```

Register once (server registry): `PUT /api/mcp/mssql` with
`{"url":"http://dab:5000/mcp","headers":{"X-MS-API-ROLE":"anonymous"},"auth":false,"description":"Microsoft SQL MCP Server (DAB)"}`
— or `mcp` panel → `+ add` (http transport) with those values. Then tick
`mssql` per agent.

Tools are the DAB DML surface (`describe_entities`, `read_records`,
`create_record`, `update_record`, `delete_record`, `aggregate_records`,
`execute_entity`) scoped by `autoentities` patterns and role permissions in the
child configs. Restrict actions (e.g. drop `delete`) per child config. PK-less
tables/views are excluded — see `docs/dab-pkless-workaround.md` for the
designated-key read-only pattern (deferred).

Sidecar ops: `docker compose logs dab`, `docker compose restart dab` after
config edits; `dab validate --config /etc/dab/dab-config.json` inside the
container checks configs. If it exits silently, rerun with `--LogLevel Debug` —
default log level hides the real error.

## 3b. ArcadeDB knowledge graph (replaced neo4j 2026-09)

ArcadeDB (Apache-2.0, multi-model: graph + document + vector + full-text)
replaced neo4j + the neo4j-mcp sidecar. Runs as the `arcadedb` compose service
(image `arcadedata/arcadedb:latest`, backend subnet, data volume
`arcadedb-data`, Studio + HTTP API published at **`http://<host>:2480`** —
login root / `ARCADEDB_ROOT_PASSWORD` from `.env`).

Root password delivery: secret FILE (`arcadedb-config/root-pw`, 600,
host-generated from `.env` — regenerate after rotating the password) mounted
to `/run/secrets/adb-root-pw` and passed as
`-Darcadedb.server.rootPasswordPath=...`. NEVER pass it as a `-D` setting
(plaintext in process args) and never mount the whole config dir read-only
(setting the password persists `server-users.jsonl` into it — the dir must
stay writable). Studio note: writes from Studio bypass graph-rag facet
conventions; run `embed_backfill` (or wait for the identity sweep) after
manual graph edits.

MCP: ArcadeDB ships a built-in MCP server at `POST /api/v1/mcp` (Basic auth;
config `arcadedb-config/mcp-config.json` — rag profile, reads/inserts/updates
on). NOTE: pi-mcp-adapter cannot send auth headers, so agents do NOT talk to
it directly — the `graph-rag` sidecar holds credentials and fronts it (§3d).

Agents' graph tools (via graph-rag): `query_graph` (read cypher/sql),
`execute_graph` (writes), `schema_graph`, `search_graph`, `upsert_entities`,
`embed_backfill`. Cypher is openCypher TCK v9 ~98%: no APOC (use
`schema_graph` / `get_schema`), identifiers case-insensitive, string literals
single-quoted, `datetime()` (not `sysdate()`), `LIMIT` needs integer params.
Undeclared properties are writable but invisible to SQL WHERE — upsert
declares them automatically.

Neo4j containers/volumes are retired (stopped, kept on disk):
`~/neo4j-compose`, the `neo4j` container, and the old
`neo4j/seed-homelab.cypher` (successor: `graph/seed-homelab.cypher`, applied
with `node scripts/seed-arcadedb.mjs`).

## 3c. LiteLLM gateway

One OpenAI-compatible endpoint (chat + embeddings) in front of the local
llama.cpp box and hosted providers. Runs as the `litellm` compose service
(`ghcr.io/berriai/litellm:main-stable`), backend subnet `172.31.99.12`,
published as `4100:4000` (host :4000 is taken; LAN reach:
`http://<host>:4100/v1`, key required; containers use `http://litellm:4000/v1`).

Key convention: `LITELLM_MASTER_KEY` is **the same value as
`LOCAL_INFERENCE_API_KEY`** (compose maps it directly). Existing clients keep
sending the llama.cpp key and pass LiteLLM's check; upstream llama.cpp calls
carry the same value. `OPENROUTER_API_KEY` must also be in `.env` (used by
`openrouter/*` models).

Config: `~/gwarestrin/litellm-config/litellm-config.yaml` (host-generated from
`litellm-config.example/`, 600 perms, gitignored). Model aliases so far:
- `/media/cyber/.../Qwen3.8-27B-UD-Q8_K_XL.gguf` → llama.cpp
- `embed-minilm` → `openrouter/sentence-transformers/all-minilm-l6-v2` (384-dim)

Naming conventions the server relies on:
- **Embedding models must be aliased `embed-*`** — LiteLLM's `/models` carries
  no modality metadata, so autoDiscover filters `embed-*` out of every chat
  model picker (create modal, ModelBar). Chat aliases should NOT start with
  `embed-` or they'll vanish from selection.

`providers.json` `local-inference.baseUrl` = `http://litellm:4000/v1`
(resolved via the `litellm:172.31.99.12` extra_hosts entry — the container's
DNS override bypasses docker's resolver, hence static hosts entries).

Verify:

```bash
K=$(grep -oP 'LOCAL_INFERENCE_API_KEY=\K.*' ~/gwarestrin/.env)
curl -s http://localhost:4100/health/liveliness
curl -s http://localhost:4100/v1/models -H "Authorization: Bearer $K" | head -c 300
curl -s http://localhost:4100/v1/chat/completions -H "Authorization: Bearer $K" \
  -H content-type:application/json \
  -d '{"model":"qwen3.8-27b","messages":[{"role":"user","content":"say ok"}],"max_tokens":10}'
curl -s http://localhost:4100/v1/embeddings -H "Authorization: Bearer $K" \
  -H content-type:application/json \
  -d '{"model":"embed-minilm","input":["hello"]}' | python3 -c "import json,sys; d=json.load(sys.stdin); print(len(d['data'][0]['embedding']))"
```

Adding a model = one `model_list` entry in the config (`docker compose restart
litellm` to apply; config is volume-mounted, no rebuild) + optional
`providers.json` entry for agent-visible models. Chat models appear in the
create modal + ModelBar automatically on the next agent start (autoDiscover);
prefix embedding models `embed-` per the convention above.

- **Files**: `files` panel — upload/download/delete inside the agent workspace.
  `.pi/` is hidden and `.mcp.json` is read-only through the API (server-generated).
- **Concurrency**: max 4 running agents (`GWARESTRIN_MAX_AGENTS`). Each running
  agent = 1 pi child + 1 QEMU microvm (default 512MB).

## 3d. graph-rag MCP sidecar (facet vector retrieval)

Semantic retrieval over the knowledge graph, backed by ArcadeDB (§3b). The
`graph-rag` compose service (backend `172.31.99.13`, `http://graph-rag:8000/mcp`)
exposes:

- `search_graph({query, facets?, k?, temporal_filter?})` — embeds the query via
  the litellm gateway (`embed-minilm`, 384-dim) and scores every node's facet
  vectors client-side (brute-force cosine — version-proof; this ArcadeDB build's
  HNSW query API (`vector.neighbors`/`vector_search`) lags the docs), merging
  best-score-per-node + 1-hop relationships. `temporal_filter:
  {property, after?, before?}` rides in the SQL WHERE (string-date comparison).
  Lexical fallback when the embedding backend fails.
- `upsert_entities({entities: [{name, labels?, properties?, facets?}]})` —
  MERGE by name; facet texts are **model-authored at call time** and embedded
  into per-facet indexes (`n.embed_<facet>`, `n.text_<facet>`). Unknown facet
  names are allowed — indexes are created lazily (e.g. "procurement").
- `embed_backfill({limit?})` — embeds the deterministic identity facet
  (labels + name + props) for nodes written via raw cypher.

Advertised facets: `identity`, `location`, `state`, `temporal`, `relations`.

A periodic sweep (every 10 min, `SWEEP_INTERVAL_MS`) runs the identity backfill
automatically — raw-cypher writes become identity-searchable without manual
steps; model-authored facets are never synthesized server-side.

Registered in the MCP registry → included in `defaultMcpServers` for NEW
agents; existing agents opt in via the MCP panel. The pre-session analysis
agent uses it as its 2nd read-only tool (`search_graph` next to `cypher_read`).

Verify with `node scripts/embed-probe.mjs` (8 checks: embeddings, facets,
temporal filter hit/exclude, backfill).

Changing `EMBED_MODEL`/`EMBED_DIM` = drop all `Entity[embed_*]` indexes and
re-embed (sweep covers identity only; other facets need upsert re-runs).

## 3d-2. Identity + capability gating (graph-rag)

Identity tokens are issued by the surrounding infrastructure and mapped to
capabilities in `graph-rag-config/token-map.json` (600, infra-authored,
hot-reloaded every 5s):

```json
{"tokens": [{"token": "<secret>", "user": "alice",
  "caps": {"read": true, "write": "queued", "approve": false}}]}
```

- `read`: query_graph / search_graph / schema_graph
- `write`: `direct` (execute) | `queued` (store as PendingWrite for review) | `deny`
- `approve`: list_pending_writes / approve_write / reject_write + the
  /api/queue HTTP surface (review UIs)

No token map configured = open mode (full caps, anonymous) — standalone
deployments. gwarestrin instances receive their token via instance metadata
(`values.graph.token`); it is injected into the graph MCP def headers at agent
spawn and used server-side for the analysis agent. The review panel in the web
UI appears when instance metadata carries `presentation.queue` and proxies to
graph-rag's /api/queue via the server (tokens never reach the browser).

Queued-write verification: `node scripts/queue-verify.mjs` (requires a
queued-cap token). Write attempts with a queued-cap identity are stored, not
executed; approve_write executes the stored cypher; reject discards.

## 3e. Adding an MCP sidecar (labeled auto-discovery)

The gwarestrin server watches the docker cluster through a read-only
socket-proxy (`docker-proxy` service, `CONTAINERS=1` only) and auto-registers
any container labeled as an MCP sidecar. Onboarding:

```yaml
  whatever-mcp:
    image: whatever/mcp:latest
    labels:
      gwarestrin.mcp.enable: "true"
      gwarestrin.mcp.port: "8000"
      gwarestrin.mcp.path: "/mcp"
      gwarestrin.mcp.description: "whatever tools"
      # optional: registry key (default = compose service name)
      gwarestrin.mcp.name: "whatever"
      # optional auth (token value must exist in the server env, e.g. .env)
      gwarestrin.mcp.auth: "bearer"
      gwarestrin.mcp.bearer-env: "WHATEVER_TOKEN"
    networks:
      - backend
```

`docker compose up -d whatever-mcp` — registered within ~30s, included for
new agents automatically. Backend service names resolve natively (docker
embedded DNS) — no static IPs or extra_hosts. Non-MCP sidecars can carry
`gwarestrin.net: "true"` for documentation.

Behavior: adopts hand-registered entries whose url points at the same service;
never clobbers entries resolving elsewhere; keeps (but degrades) entries whose
container disappears. Poll every 30s; disable by unsetting `DOCKER_PROXY_URL`.

## 3f. Authentik SSO + Traefik edge (identity tier)

Stack: `authentik-server` / `authentik-worker` / `authentik-postgres` /
`authentik-redis` + `traefik` (all containerized, backend network). Objects are
provisioned by blueprint `authentik/blueprints/gw.yaml` — groups `gw-admin` /
`gw-user`, users `admin` / `alice` / `bob` (passwords `<name>-pass-1`), three
`forward_single` proxy providers, three applications, membership policies
bound to the applications, and the embedded outpost bound to all providers.

Subdomains → instances (Traefik file provider, `traefik/traefik.yml`):

| host | backend | tier |
|------|---------|------|
| `admin.gw.home` | `gwarestrin:3000` | `gw-admin` group, direct writes + approve |
| `alice.gw.home` | `gw-alice:3000` | `gw-user`, writes queued |
| `bob.gw.home` | `gw-bob:3000` | `gw-user`, writes queued |
| `auth.gw.home` | `authentik-server:9000` | login UI |

Notes learned the hard way:
- **2026.8 auth/traefik endpoint**: forwardAuth = `authentik-server:9000/outpost.goauthentik.io/auth/traefik` (the old `/auth/simple` is gone; port `9300` is metrics).
- **external_host must include any non-standard port** — the outpost matches the request Host header exactly (browsers send `host:port`). The edge now runs on standard `:80` so this is moot; Pi-hole's web UI moved to `:8080`.
- **`access_policy_expression` is gone** in 2026.8 — create explicit `expressionpolicy` entries + `policybinding` entries targeting the **application** (providers no longer extend PolicyBindingModel). Membership check: `request.user.ak_groups.filter(name="gw-admin").exists()`.
- **outpost `authentik_host`** lives inside the `config` object, and must be the public URL (`http://auth.gw.home`) or redirects go to `localhost`.
- The embedded outpost serves on 9000 with the server; its provider assignment (`providers: [...]`) is required — empty assignment = auth endpoints 404.
- Blueprint edits: apply with `docker exec -w / gwarestrin-authentik-worker-1 sh -c "PYTHONPATH=/ /ak-root/.venv/bin/python scripts/bp-apply-sync.py"` (or restart the worker). Failed applies are auto-deleted by `clear_failed_blueprints` — errors show in worker logs only during apply.
- API auth: password basic-auth is removed; use `Authorization: Bearer $AUTHENTIK_BOOTSTRAP_TOKEN` (from `.env`).
- Mac DNS: `*.gw.home` via `/etc/hosts` → `100.96.0.10` (hosts bypass WARP DNS; Pi-hole listens on `:5300` so Local-Domain-Fallback can't target it).

## 3g. Instance metadata + review panel

Per-instance config (`instances/<name>.json`, host-local, gitignored):
`{version: 1, instance: {name}, owner, values: {graph: {token}},
presentation: {queue: {label, url: "http://graph-rag:8000/api/queue", tokenRef: "values.graph.token"}}}`.
Mounted read-only at `/etc/gwarestrin/instance.json`; hot-reloaded (2s watch);
absent = legacy open mode. `${values...}` substitution applies to MCP def
headers/env at agent spawn (fail-closed). `presentation.queue` gives the UI a
review panel (proxied through the instance server, tokens never reach the
browser). graph-rag's `token-map.json` maps tokens → caps
(`read` / `write: direct|queued|deny` / `approve`); the queue URL must include
the `/api/queue` path.

## 3h. UX tests (headless browser container)

`ux-test` service (`--profile ux`, on-demand): Playwright + Chromium, backend
network, `*.gw.home` → host-gateway. Everything lives in `ux-tests/`
(gitignored artifacts + node_modules).

```sh
docker compose --profile ux build ux-test
docker compose --profile ux up -d ux-test
docker exec gwarestrin-ux-test-1 node /tests/id-flow-test.mjs admin admin-pass-1 admin.gw.home          # login e2e
docker exec gwarestrin-ux-test-1 node /tests/id-flow-test.mjs alice alice-pass-1 admin.gw.home deny-login  # policy denial
docker exec gwarestrin-ux-test-1 node /tests/queue-e2e-test.mjs   # queued write -> panel -> approve
```

Screenshots land in the `ux-tests/artifacts/` bind mount.

## 3i. Tenant provisioner (roles -> per-user instances)

The `provisioner` service turns authentik into the tenant control plane. Every
30s it reads membership of the tier groups (`gw-admin`, `gw-user` via
`TIER_GROUPS`) and reconciles one gwarestrin instance per user:

- **grant** (user added to a tier group): tenant authentik objects (group
  `gw-<user>`, expression policy, proxy provider, application, binding,
  outpost attachment), a graph-rag token (caps by tier), `instances/<user>.json`,
  a docker container `gw-<user>` (own state + gondolin volumes, kvm) and a
  traefik route (`<user>.gw.home`, written to `traefik/dynamic/tenants.yml`).
- **revoke** (role removed): access cut everywhere — container **stopped**
  (state preserved), graph token caps denied, tenant group emptied. Traefik
  route stays (authentik denies).
- **re-grant**: same container restarted, same token, same data.

Notes:
- Seed tenants (`SEED_TENANTS`, default `admin,alice,bob`) are compose-managed:
  the provisioner only starts/stops them and manages tokens — it never creates
  their objects or containers.
- The provisioner writes `traefik/dynamic/tenants.yml`; the file provider hot-
  reloads routes. Do not hand-edit that file.
- Container writes go through `docker-proxy-write` (scoped POST: start/stop);
  the read-only `docker-proxy` keeps serving the server's discovery client.
- Create a user via the authentik admin UI or blueprint, set a password, then
  add them to a tier group — provisioning is automatic within ~30s. The Mac
  needs a `/etc/hosts` line per new tenant (`100.96.0.10 <user>.gw.home`).
- Provisioner state ledger: `instances/.provisioner-state.json` (gitignored).

## 3i-2. Agent profiles + context engines + shared /tools

**Profiles** (`<stateDir>/profiles.json`, seeded with `default` on boot, edited
via the UI or `PUT /api/profiles/:id`) drive agent creation:

```json
{
  "id": "ops-analyst",
  "name": "ops-analyst",
  "defaults": { "tier": "cloud", "model": null, "namePrefix": "sql-" },
  "mcpServers": ["graph-rag", "mssql"],
  "contextEngine": {
    "type": "graph-rag",
    "prompt": "what the engine should analyze",
    "maxRounds": 8, "timeoutMs": 300000, "maxChars": 4000
  },
  "sharedTools": true
}
```

- Create resolution order: explicit create input > selected profile > default
  profile > server defaults. `mcpServers: "all"` = every registered server.
- `contextEngine` runs at AGENT CREATION (blocking spinner in the UI) and
  writes `<agentDir>/home/context-injection.md`, injected every turn by the
  graph-context extension. `default` omits it (instant create).
- Engine types: `graph-rag` (LLM tool-loop; tools resolve LIVE from the MCP
  server's `tools/list`, so no schema duplication — per-tool write-guards for
  query_graph) and `lexical` (deterministic graph summary, no LLM). A profile
  prompt runs even without a user firstPrompt.
- Engine LLM calls are deadline-aware: set `timeoutMs` generously when the
  local 27B is loaded (it can take minutes per round).

**Shared `/tools` filesystem**: `<stateDir>/shared-tools` is mounted RW into
every agent VM at `/tools` (gondolin sandboxfs bind — same mechanism as
/workspace). Sibling agents within an instance share scripts; shell/python
run from the mount, binaries must be copied to /tmp (no mmap-exec on FUSE).
`profile.sharedTools: false` disables the mount for that profile's agents.
UI/API surface: `/api/shared-tools` (list/download/upload/delete/mkdir).

UI: sidebar shows profiles with their agents nested (profile name opens the
editor in the main area); the create dialog has a profile selector with MCP
chips and only shows the analyzing spinner for engine profiles.

## 3i-3. The oracle layer (data source nodes + typed edges)

Merged 2026-12-30 from `claude/oracle-signals` (the Organization Model build + the December eval harness; verified pre-merge: graph-rag 398/398 + selftests in `npm test`, server vitest 189/189, e2e replay 69/69). Then built on top:

- **Oracles** = Entity vertices `_kind = 'oracle'` standing for a data source; declared by the environment at boot from the source declarations (`seedOraclesFromSources`, provenance "environment"; mutate capability only when the source takes writes) and by agents via `declare_oracle`/`declare_source` (any worker, the master, a person at the console; never a chat agent/handler/liaison — R5's shape).
- **Typed edges** over oracle vertices: `SOURCED_FROM` (class → oracle: collection + typed views enumerate/lookup/search/reconcile, replaced per (class, oracle)), `LIKELY_IN` (instance → oracle: "probably there", carries tried-and-empty reads as `failed_views` = the durable hint-miss record), `RESOLVED_IN` (instance → oracle: identity `system:collection:handle` via model/schema parseKey, the call-as-ran `view`, quality exact|superset, receipts). One identity, one node: `resolveIn` returns a twin pointer, never a second node.
- **No scope policing** (owner ruling): a hint that misses is recorded (`source_miss` tool → failed_views + track dent) and returned as feedback; oracle `track = { hints_worked, hints_missed }` ranks what agents see. No source-side write guard: gating lives in the agent-facing interface layer.
- **Reconcile**: `rerunView` re-runs a stored view and grades exact / superset / gone (gone = hint-miss on the oracle).
- **ArcadeDB gotchas learned live**: `:by` collides with the BY keyword (use `:who`/`:by_user`); `AS by` in a SELECT alias fails the same way; bound LIST params work in both CREATE VERTEX SET and UPDATE (production precedent `_keys = :keys`); **edge endpoint filters/projections on bare `out`/`in` silently return null — query edges via `expand(outE/inE(...))` and project/filter `@out`/`@in`** (search.js's own pattern); **`FROM [rid,…]` projections zero underscore-prefixed props — use `WHERE @rid IN […]`**; boot seeding is fail-soft — a seed error logs and skips, never takes the service down. A params-dropping wrapper around `adbCommand` makes ArcadeDB create vertices with null props and no error — always pass `(sql, "sql", params)` through.
- **Replies surface the edges** (retrieval sources oracle edges, per the owner's ruling): `aboutThing` carries the full per-node payload (line, view, quality, receipts, hint-misses, the oracle's live track) and `search` results carry compact oracle lines; the discovery part brief tells workers to declare oracles and class sources (they hold the tools through the worker path). Operator endpoints, root-only: `GET /api/oracles`, `POST /api/oracles/rescan`.
- Code: `graph-rag/src/model/oracle.js` (pure), `graph-rag/src/oracles.js` (store, db-first), `graph-rag/src/oracle-tools.js` (MCP tools + boot seed); tests `test/model-oracle.test.js`, `test/oracles.test.js`, `test/oracle-tools.test.js` (suite 416/416 + selftests). Live-verified on the dev graph: declare → flag → hint-miss → resolve → twin-pointer → payload with track, and the amend cycle at boot.
- Connector registry: `model/sources.js SOURCE_VIA = ["dab-mcp", "mcp-generic", "http-rest"]` — dab-mcp is the transport that speaks today; the others accept declarations (R2) pending adapters.
- The homelab host carried 114 unpushed commits on its deploy checkout (the December app line: gwnext test stack, december.md tool tables, December graph tools, provisioner changes). Preserved as branch **`host/december-line`** @ 31efcb3 on the host — NOT yet reconciled with main; that reconciliation is its own pass (it touches graph-rag/src areas the oracle-signals merge also changed).

## 3i-4. graph-rag owns the pool; the instance hosts agents (the runner)

Since the december-line merge (2026-12-31): **graph-rag is responsible for agent pooling and execution** — its `runner.js` claims threads from its own `worker-pool`, decides turns, and drives agent lifecycle **through** the admin instance's generic agent-host API (`/api/agent-host/*`). The instance is the execution substrate only: it creates the agent under the graph worker profile, provisions the OpenShell sandbox, runs turns, and "knows nothing of the work".

- **Token flow**: the provisioner issues `instances/.agent-host-token` (0600) once, writes it into the admin instance's metadata (`values.agentHost.token`) and into graph-rag's config (`/app/config/agent-host-token`, mounted; `AGENT_HOST_TOKEN_FILE`) at every start. Bearer-authed, timing-safe, ≥32 chars.
- **Semantics**: `AGENT_HOST_URL` empty = graph-rag starts no agents, the queue waits; on restart `recover()` requeues running threads and closes cut-short runs. Host unreachable mid-turn = the turn counts as lost (the conversation is kept on the instance).
- **The instance-side graph worker pool is gone**: `packages/server/src/agents/graph-pool.ts` deleted; `http/agent-host.ts` + `agents/turns.ts` in its place. graph-rag keeps a root-only `/api/worker/threads/claim` for compatibility only — nothing claims from it.
- **Verified live**: hosted agents ("graph · 1 section at …") filed instances and links on the dev graph (e.g. "Velkomar press brake" by `admin/worker:768e0202`) with `ds-flash` via OpenRouter in OpenShell sandboxes.
- **The write guard is a worker setting** (off by default): `writeGuard` in the worker policy (PUT /api/worker; the pages' Worker settings switch). It gates graph-worker text (note updates, link/relationship words, instance names, the report) that would carry names/codes/numbers its readers can't see from their positions — the confused-deputy hole of admin-reading workers. The read memory (FilingRead rows, watched tool results) accrues whether it's on or off, so turning it on later is seamless. It is graph-internal: OpenShell/MCP/account-level/interface gating are separate layers and unaffected.
- **Orphaned sandboxes**: none — the old pool's "gave back N sandboxes" were capacity slots (agent records), not gateway state; the gateway holds no stale VMs.

## 3j. Mac → homelab access (WARP-to-WARP) troubleshooting

Path: Mac WARP client → Cloudflare → homelab WARP client (`100.96.0.10`,
CloudflareWARP iface) → homelab firewall → containers.

- DNS: `*.gw.home` via `/etc/hosts` on the Mac (hosts bypass WARP DNS);
  re-add after network changes: `100.96.0.10 admin alice bob auth` `.gw.home`.
- **Symptom "only :22 reachable, everything else times out"** (UI dead, ping
  + ssh fine): the MAC-side WARP fabric is wedged. The homelab side is fine —
  verify with tcpdump on CloudflareWARP (SYNs arrive) and
  `curl -H "Host: auth.gw.home" http://localhost/` on the homelab (302 = edge
  healthy). **Fix: bounce the Mac's WARP client**
  (`warp-cli disconnect && warp-cli connect`) — proven 2026-09-27 after two
  crash cycles.
- Homelab firewall: warp-svc installs `inet cloudflare-warp` (input/output
  policy drop; `iif CloudflareWARP accept` lets tunnel traffic in; host
  replies accept via the `tun` chain saddr rule; published-port replies ride
  the FORWARD chain, policy accept). `/usr/local/bin/warp-nft-assert.sh`
  re-asserts 100.64/10 range accepts idempotently — appended to the
  minute-fire `docker-warp-bypass.sh` (needs one sudo to wire if missing).
- Don't hand-edit iptables/nft while diagnosing: warp-svc reacts to firewall
  changes by resetting the tunnel (kills established ssh). Use tcpdump +
  nft counters passively first.
- **Symptom "host-process ports (22, gateway) work, every docker-published port
  (80/3000/…) times out over WARP"** (2026-10-05): `docker-warp-bypass` marks all
  bridge ingress (0x99 -> table 200, default via wlp2s0), so container *replies*
  to a WARP peer (100.96.x) leave over wifi instead of the tunnel. Fix (persisted
  in `/usr/local/bin/docker-warp-bypass.sh` after the `default via` line):
  `ip route replace 100.64.0.0/10 dev CloudflareWARP table 200`. Check with
  `ip route get 100.96.0.5 mark 0x99` -> must say `dev CloudflareWARP`.
  The script's units are `docker-warp-bypass.service` and
  `docker-warp-bypass-assert.timer` (not `warp-nft-assert.timer`).
- The wired NIC's gateway ARP is dead (see the bypass script header), so all
  container egress depends on wlp2s0: don't disable wifi as a freeze fix until
  wired networking works.
- Fallback when WARP-to-WARP misbehaves: ssh port-forward over the proven
  :22 path — `ssh -L 8080:localhost:80 cyber@100.96.0.10`, then browse
  `http://admin.gw.home:8080`-style via a hosts override or
  `--host-resolver-rules` (or forward per-port).
### graph-rag agent auth + context debug (profiles era)

- Agents reach graph-rag with a **per-instance bearer token**: the server
  injects `GWARESTRIN_GRAPH_TOKEN` (from instance metadata
  `values.graph.token`) into every pi process env, and the graph-rag registry
  def (discovery labels `gwarestrin.mcp.auth: bearer` +
  `gwarestrin.mcp.bearer-env: GWARESTRIN_GRAPH_TOKEN` on the compose service)
  carries `bearerTokenEnv: GWARESTRIN_GRAPH_TOKEN` into each agent's
  `.mcp.json`. 401 from graph-rag for an agent = metadata missing or the
  def unauthenticated — check `agents/<id>/workspace/.mcp.json` for the
  `auth`/`bearerTokenEnv` pair and the pi env for the token.
- **Debug generated context**: `GET /api/agents/:id/context` returns the
  profile, engine config, generation status and the full block; the web UI
  exposes it as the `context` drawer in the chat header.

## 3k. OpenShell runtime

Agents can run as OpenShell microVMs instead of host pi + gondolin
(`GWARESTRIN_RUNTIME=openshell`). Deployment, architecture and server settings:
[`openshell/README.md`](../openshell/README.md). The gateway + registry are
their own compose project (`gwarestrin-openshell`) on the external
`gwarestrin_backend` network; tenants opt in from the main stack.

```bash
cd ~/gwarestrin
openshell/scripts/pki.sh                     # first time; later runs only add missing certs
docker compose -f openshell/compose.yml up -d openshell-gateway openshell-registry
openshell/scripts/publish-agent.sh dev       # after changing the agent image stage
docker compose up -d provisioner gwarestrin gw-alice gw-bob
```

- **Tenancy:** each tenant on this runtime has its own gateway identity and
  workspace `gw-<tenant>`; another tenant's sandboxes, providers and policy are
  invisible to it. The provisioner manages it all (it is the gateway's Platform
  Admin): authentik service accounts `gw-<tenant>-osh`, the `openshell` OAuth2
  provider, and the workspaces. A tenant opts in by being in
  `OPENSHELL_TENANTS` (provisioner) and getting the `x-openshell-tenant-env`
  settings + `openshell-pki` mounts (compose seeds) — provisioner-created
  tenants get them automatically and are recreated when their runtime changes.
  Revoking a tenant deactivates its account and removes its membership.
- **Moving a tenant from gondolin:** its agents keep their records; the first
  start of each creates its sandbox and copies the agent's existing workspace
  files in (once, up to 256 MB). Conversation history from the local runtime
  is not resumed (host session files), so agents start a fresh session.
- **All tenants (admin, alice, bob) run on OpenShell since 2026-10-06**; the
  gondolin volumes are kept for rollback.
- **Identity checks:** the provisioner log shows `openshell: platform admin
  connected` and one `admin membership granted` per tenant; the tenant server
  logs `workspace gw-<tenant> … auth oidc` on its first agent start. A tenant
  whose metadata lost its secret gets a rotated one on the next pass (30 s).
- **Inspect sandboxes / audit log:** the gateway isn't published and only
  accepts authentik tokens. Ops calls go through the provisioner's Platform
  Admin identity (`instances/.openshell-platform.json`, root-only) with the
  SDK from inside the provisioner container; `openshell logs <sandbox>` style
  OCSF review needs the same identity
  (`OPENSHELL_OIDC_CLIENT_SECRET` = that file's `secret`).
- **Gateway restart:** VMs are restored from `/state` (volume
  `gwarestrin-openshell_openshell-state`); running pi sessions drop and the
  server's crash handling restarts the agent (workspace and sessions survive).
- **Per-agent cost:** idle VM ~260 MB (`mem_mib` in `openshell/gateway/gateway.toml`
  is a ceiling); first boot of a new image ~30-45 s (image prep, cached after),
  then ~6 s.
- **Credentials:** model keys and MCP bearer tokens are OpenShell providers
  (`gw-<instance>-llm-<id>`, `gw-<instance>-mcp-<server>`); sandboxes only ever
  see placeholders.
- **Retired 2026-10-06:** the host-installed Docker-driver gateway (systemd user
  unit removed; its state `~/.local/state/openshell/gateway` and PKI
  `~/.local/state/openshell/pki` are kept for rollback, providers deleted), and
  the `gw-osh` trial instance (volume `gw-osh-state` kept; its sandbox and
  providers in the `default` workspace deleted).

## 3l. Knowledge-graph positions

Who sees what in the knowledge graph follows the position tree
([`docs/DATA-SCOPING.md`](DATA-SCOPING.md)).

- **Define positions** in authentik: a group with attributes
  `{"gw_position": true, "description": "what this position's work covers"}`,
  its parent set to the position above it (default: under `org`). Add people as
  members. The provisioner picks changes up within 30 s.
- **Who holds what:** `python3 -c 'import json;…'` on
  `graph-rag-config/token-map.json` (`positions` per tenant) and
  `graph-rag-config/position-map.json`; graph-rag logs `position map loaded`.
- **Legacy entities** (written before positions) are root-only. Release them
  with `set_home` from an admin agent, or the review queue approves the
  queued widening.
- A tenant whose user holds no position sees nothing in the graph and cannot
  write to it.
- **Entity grants follow the entry, not its record id** (ArcadeDB reuses ids
  after a delete): a grant shows a record only while it holds the granted
  name (and origin). Grants on deleted entries are revoked
  (`revoked_by: graph-rag: entry deleted`) right after an `execute_graph`
  delete, and by the minute-by-minute grant refresh whatever deleted them.
- **Workspaces** (admin's rail): per workspace, the agent limit, the tool
  connections its agents may use (e.g. which DAB) and the model providers
  (e.g. local inference only). The provisioner stores them
  (`instances/.instance-settings.json`, log `.instance-settings-log.jsonl`)
  and writes them into each instance's metadata (`settings`); servers apply
  them within seconds: agents on a provider no longer allowed are stopped,
  agents with a connection no longer allowed restart without it. The
  provisioner's ops API (`:8081`, backend network only) needs the token in
  `instances/.ops-token`, which only admin-tier instances receive
  (`values.ops`). Runtime, tier and positions stay deploy-time.
- **Organization settings** (admin's rail): share limits, standing shares,
  people sharing directly or through review, grading on/off and confidence,
  the derived-data window. Stored in ArcadeDB (`OrgPolicy`, changes in
  `PolicyChange`), refreshed by graph-rag every minute; `GET /api/policy`
  shows the current values and defaults.
- **Semantic grading**: graph-rag's `GRADER_MODEL` (compose: `grader`, a
  litellm alias in `litellm-config/litellm-config.yaml`; after editing,
  `docker compose restart litellm`). graph-rag logs `semantic grading: on`.
  Each approved/direct write reports where grading placed it (`placed`);
  grader proposals appear in Approvals as "graph-rag grader". If the grader
  is down, new entries are held one level up and queued for review.

## 4. Troubleshooting

| Symptom | Check |
|---|---|
| agent start fails, VM errors | `docker compose logs gwarestrin`; `/dev/kvm` present? `KVM_GID` matches `getent group kvm`? |
| first bash tool call hangs | guest assets still downloading; watch `du -sh` on the `gondolin-cache` volume |
| provider `degraded` in UI | autoDiscover probe failed (baseUrl reachable from the container? key valid?); static models still work |
| tools run on host, not VM | agent `gondolin.enabled=false` (dev mode); extension fails *closed* — a VM boot failure never falls back to host |
| MCP server not connecting | `mcp` panel status dot; command must exist inside the container (`npx`/`node` do); http servers must be reachable from the container (`host.docker.internal` works for host services) |
| DNS failures inside container | the compose file pins `dns: 1.1.1.1/1.0.0.1` and `build.network: host` because the host's DHCP-inherited isp resolvers refuse queries sourced from this network (wifi gateway ≠ isp). the docker bridge/WARP bypass service must also be up: `systemctl status docker-warp-bypass`; fallback: `network_mode: host` in compose (drop the ports mapping) |
| WARP nftables firewall kills host↔container TCP | Cloudflare WARP applies an nft table (`inet cloudflare-warp`) with input/output `policy drop`. ICMP passes (explicit accept) so pings lie; TCP handshakes die, docker-proxy replies never return. The `warp-nft-assert.timer` systemd unit re-asserts docker/LAN accepts every minute; check `nft list chain inet cloudflare-warp output` contains `172.16.0.0/12 accept`. Also note `/dev/tcp` tests through `sh` are false negatives — dash doesn't support it, use `bash -c` or a real client |
| sidecars can't reach other compose projects via host.docker.internal | published ports get DNAT'd to the target container, and cross-bridge FORWARD traffic is dropped by docker isolation. Fix: attach the backend network to the service's own compose project (see `neo4j-compose`'s `networks: backend: {name: gwarestrin_backend, external: true}`) and connect by container name (`bolt://neo4j:7687`). Host-networked containers (mssql-server) are reachable via `host.docker.internal` — different path, works |
| dab sidecar restart-loops | check `docker logs gwarestrin-dab-1`: "Unable to find the specified file" = cwd issue (compose sets `working_dir: /etc/dab`); SQL connect errors = mssql down (`docker ps` — mssql-server needs its `--restart unless-stopped` policy, now set) |
| OpenShell agent start: `unauthenticated` / `permission_denied` | tenant missing from `OPENSHELL_TENANTS`, or no `values.openshell` in `instances/<tenant>.json` yet (provisioner log); authentik must serve the deployment-CA cert on `authentik-server:9443` (brand `authentik-server`) |
| container restarts loop | `docker compose logs --tail 200 gwarestrin` |

## 5. Host-side e2e (verification without the UI)

```bash
# mock provider on :8995 + server on :3100 with scratch state, then:
node packages/server/scripts/e2e-m3.mjs http://localhost:3100   # VM tool execution
node packages/server/scripts/e2e-m5.mjs http://localhost:3100   # MCP round-trip
```

## 6. Backup

`docker run --rm -v gwarestrin_gwarestrin-state:/data -v $PWD:/b alpine tar czf /b/gwarestrin-state.tgz -C /data .`
