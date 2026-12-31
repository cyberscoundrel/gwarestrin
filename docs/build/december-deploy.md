# Putting the December build into the application

Not carried out. These are the steps for whoever deploys it into the application at `~/gwarestrin` (compose project
`gwarestrin`, app on :3000), written 2026-12-13 against the application as it then was: commit 0e48d84, images from
early November (`gwarestrin:local` 5b8e2b7cddfe, built 2026-11-02). The build was proven on the `gwnext` test stack
first (docs/build/december-status-app.md).

Settled by the user: the application gets **a new empty graph database beside the old one**. The old database
(`gwarestrin` in ArcadeDB) is left exactly as it is, and going back means pointing at it again.

## What changes

| Part | Change | Restart |
|---|---|---|
| code | `~/gwarestrin` from 0e48d84 to c3f6c24 (branch `claude/dec-app` on the `~/gw-dev` clone; later commits on the branch touch docs only) | |
| image `gwarestrin:local` | rebuilt (server, web, shared) | `gwarestrin`, `gw-alice`, `gw-bob` recreated; `gw-test` (provisioner-made) restarted by hand, see step 7 |
| image `gwarestrin-graph-rag` | rebuilt (December graph-rag: connections, updating, the pass's calls) | `graph-rag` recreated |
| image `gwarestrin-provisioner` | rebuilt (counts only its own project's tenants; never creates the seeds' containers) | `provisioner` recreated |
| agent image | published as `registry:5443/gwarestrin-agent:dec` (new tag; `:dev` stays for going back) | agents get it on their next sandbox |
| `.env` | `GRAPH_DB=gwarestrin_dec`, `OPENSHELL_AGENT_TAG=dec`, `DAB_WRITE_URL=` (empty; from this commit on compose keeps it empty, check with `docker compose config \| grep DAB_WRITE_URL`: every line `""`) | |
| ArcadeDB | a new database `gwarestrin_dec` created in the running server; `gwarestrin` untouched | none |
| unchanged | arcadedb, litellm, authentik (4), traefik, dab, docker-proxy (2), the OpenShell gateway and registry, providers.json, litellm-config, graph-rag-config, instances/ | none |

Not started: the new `dab-write` service. The workers no longer write to any data source, so nothing needs it;
`DAB_WRITE_URL=` (empty) makes graph-rag's leftover source-write path propose instead of apply, and no worker can
call it anyway.

## Steps

Run on the host as `cyber`. Nothing here prints a secret; passwords are read from files by the commands.

1. **Freeze the old images under a name, so going back is a retag** (nothing is removed):
   ```bash
   cd ~/gwarestrin
   docker tag gwarestrin:local gwarestrin:pre-dec
   docker tag gwarestrin-graph-rag:latest gwarestrin-graph-rag:pre-dec
   docker tag gwarestrin-provisioner:latest gwarestrin-provisioner:pre-dec
   cp .env .env.pre-dec
   ```
2. **Fetch and check out the build** (the application's clone does not have the branch; take it from `~/gw-dev`):
   ```bash
   git fetch ~/gw-dev claude/dec-app:dec-app
   git checkout --detach c3f6c24    # keeps the local traefik/dynamic/tenants.yml change; untracked files stay
   ```
3. **`.env`**: add three lines (edit by hand; do not print the file):
   ```
   GRAPH_DB=gwarestrin_dec
   OPENSHELL_AGENT_TAG=dec
   DAB_WRITE_URL=
   ```
4. **Create the new empty database beside the old one** (ArcadeDB is published on the host's loopback only):
   ```bash
   curl -s -u "root:$(cat arcadedb-config/root-pw)" -H 'content-type: application/json' \
     http://127.0.0.1:2480/api/v1/server -d '{"command":"create database gwarestrin_dec"}'
   curl -s -u "root:$(cat arcadedb-config/root-pw)" http://127.0.0.1:2480/api/v1/databases   # lists both
   ```
   graph-rag makes its types and indexes in it on first start.
5. **Build and publish**:
   ```bash
   docker compose build gwarestrin graph-rag provisioner
   openshell/scripts/publish-agent.sh dec       # -> registry:5443/gwarestrin-agent:dec (on gwarestrin_backend)
   ```
6. **Recreate only what changed**:
   ```bash
   docker compose up -d --no-deps graph-rag provisioner gwarestrin gw-alice gw-bob
   ```
   Do not run a bare `docker compose up -d`: it would also start the new `dab-write` service, whose config
   directory (`dab-config-write/`) does not exist here.
7. **`gw-test`** (made by the provisioner, not compose) still runs the old image. To move it: `docker rm -f gw-test`
   and the provisioner makes it again on its next pass (30 s) from `gwarestrin:local`, keeping its volume
   `gw-test-state`. Leave it if it isn't used.
8. **Graph worker settings live in the graph database**, so the new one starts with the pool off. As admin, in the
   web app: open the **Graph worker** profile and save it (pushes its model to graph-rag; set the connecting pass
   switch there, on by default), then in **Graph worker** set the pool as it was (the old database still has the
   old values: poolSize 5, master on, maxHandlers 12, dailyThreads 200 per the November notes). Per-workspace agent
   limits are the provisioner's (`instances/.instance-settings.json`) and carry over.
9. **Check**:
   - `curl -s localhost:3000/api/health`; `docker logs --tail 20 gwarestrin-graph-rag-1` shows `listening on :8000`
     and no ArcadeDB errors; `docker logs --tail 20 gwarestrin-provisioner-1` shows `platform admin connected`.
   - All 39 containers up: `docker ps --format '{{.Names}}' | wc -l`.
   - As a person: put a short note on record, approve it as admin, and see a `graph · file ...` thread finish in
     Graph worker; then the panel's "Connecting pass" line counts a pass after filing goes quiet.

What the new database does not have: everything in the old one (notes, instances, the class tree beyond the six
roots, source declarations, the class map / organization policy, open questions and approvals). Who sees what is
unchanged: positions and tokens come from `graph-rag-config/` (files), not the database.

Proven on gwnext (2026-12-13): `create database` through the server API, graph-rag pointed at the new database by
`GRAPH_DB` (it came up empty, pool settings at their defaults), and pointed back (the 21 notes, 27 instances and
the pool settings were all there again).

The connecting pass runs only while the pool runs (pool size above 0) and filing has been quiet for 5 minutes, at
most hourly unless the profile says otherwise. To keep it off at first, untick "Connecting pass" in the Graph worker profile before step 8's
save.

## Going back

```bash
cd ~/gwarestrin
cp .env.pre-dec .env                     # GRAPH_DB unset -> gwarestrin, agent tag dev, DAB_WRITE_URL default
git checkout main                        # 0e48d84
docker tag gwarestrin:pre-dec gwarestrin:local
docker tag gwarestrin-graph-rag:pre-dec gwarestrin-graph-rag:latest
docker tag gwarestrin-provisioner:pre-dec gwarestrin-provisioner:latest
docker compose up -d --no-deps graph-rag provisioner gwarestrin gw-alice gw-bob
```
The old database was never written by the new build, so the application is back where it was. The new database
`gwarestrin_dec` stays in ArcadeDB until someone drops it (`{"command":"drop database gwarestrin_dec"}`); keep it
if the December build is to be tried again. Agents' conversations made under the new build stay in the app's state
volumes; their graph threads point at jobs the old database doesn't know, and the pool cleans those up after
keepDays.

## Known before deploying

- Models stay the application's own routing. The Graph worker profile ("ux-graph-worker") names the local Qwen for
  level 1 only; level 2, which the orchestrator gave every filing thread on gwnext, runs on the profile's default,
  OpenRouter deepseek-v4.1-flash, and level 3 on deepseek-v4-pro: shop notes would go to a hosted model unless the
  profile is changed. gwnext
  ran on GLM 5.3 Flash; filing and pass turn times on the local model will be longer.
- Recreating the app while a filing thread runs leaves that thread "running" until its lease runs out (November
  behaviour); the connecting pass waits for it. Deploy while Graph worker shows nothing working, or release the
  thread (POST graph-rag /api/worker/threads/:id/release with the admin token).
- Parallel workers can make the same instance twice (seen on gwnext: "CNC 3" twice, "Forklift" and "Toyota forklift").
- See docs/build/december-status-app.md, "Known broken / limits", for the rest.

## Second deploy, 2026-12-14 (US Eastern, just after midnight): the full December build, models on GLM 5.3 Flash

From `c3f6c24` (deployed 2026-12-13 22:38 UTC) to the head of `claude/dec-app`: `c81b2c5`'s code plus `0034c17`
(graph-rag's decisions calls ask OpenRouter for zero-data-retention endpoints only) and the compose change that passes
`DAB_READ_HOME` and `CONNECTION_HOMES` from `.env` to graph-rag (empty by default, as before). Status and results:
docs/build/december-live-run.md. Differences from the steps above:

0. Pre-checks as before: the 39 containers up, no filing thread, the app quiet (only the sidecar registration lines),
   disk and memory, the old database's counts (`.gwnext/deploy/counts.sh gwarestrin`: 59 types, 10733 records).
1. **Freeze tonight's state** (the `:pre-dec` tags and `.env.pre-dec` stay as they are):
   ```bash
   cd ~/gwarestrin
   docker tag gwarestrin:local gwarestrin:dec1
   docker tag gwarestrin-graph-rag:latest gwarestrin-graph-rag:dec1
   docker tag gwarestrin-provisioner:latest gwarestrin-provisioner:dec1
   cp -p .env .env.dec1 && chmod 600 .env.dec1
   cp -p litellm-config/litellm-config.yaml litellm-config/litellm-config.yaml.dec1
   cp -p providers.json providers.json.dec1
   ```
2. `git fetch ~/gw-dev +claude/dec-app:dec-app` and `git checkout --detach <deploy commit>`.
3. `.env`: add `DAB_READ_HOME=everyone` and `CONNECTION_HOMES='{"mssql":"everyone"}'` (`mssql` is graph-rag's only
   connection: the `dab` service, which serves the sandbox database and, as data-source files, INTEGRATIONS,
   stockcount and tcminventory). Check `docker compose config graph-rag`: both set, `DAB_WRITE_URL: ""`.
4. Application litellm (`litellm-config/litellm-config.yaml`), every OpenRouter entry below with
   `extra_body.provider: {ignore: [OpenInference, Darkbloom], zdr: true, data_collection: deny}` (embeddings:
   `{zdr: true, data_collection: deny}`):
   - add `glm-5.3-flash` (openrouter/z-ai/glm-5.3-flash, the application's own OpenRouter key, timeouts as gwnext);
   - `grader` repointed from deepseek-v4.1-flash to GLM 5.3 Flash (compose fixes `GRADER_MODEL=grader`, so no setting
     can point graph-rag elsewhere);
   - `embed-minilm` gets the zero-retention routing (compose fixes `EMBED_MODEL=embed-minilm`);
   - every other entry unchanged. `docker restart gwarestrin-litellm-1` once; check health and that `ds-flash` answers.
5. `providers.json`: `glm-5.3-flash` added to the litellm provider's models; nothing else.
6. Build `gwarestrin graph-rag provisioner` (no new database: `gwarestrin_dec` exists; the agent image `:dec` is
   unchanged), recreate the same five containers, check as before.
7. Life cycle: the new graph `gwarestrin_dec` is emptied first (it holds only what c3f6c24 seeded; see the status file).

### Going back to tonight's earlier state (c3f6c24)
```bash
cd ~/gwarestrin
cp -p .env.dec1 .env
cp -p litellm-config/litellm-config.yaml.dec1 litellm-config/litellm-config.yaml
cp -p providers.json.dec1 providers.json
git checkout --detach c3f6c24
docker tag gwarestrin:dec1 gwarestrin:local
docker tag gwarestrin-graph-rag:dec1 gwarestrin-graph-rag:latest
docker tag gwarestrin-provisioner:dec1 gwarestrin-provisioner:latest
docker compose up -d --no-deps graph-rag provisioner gwarestrin gw-alice gw-bob
docker restart gwarestrin-litellm-1
```
Going back to before December: the same, then the "Going back" steps above (`.env.pre-dec`, `main`, `:pre-dec`); the
litellm config and providers.json from `.dec1` are the pre-December ones too (neither changed on 2026-12-13).
