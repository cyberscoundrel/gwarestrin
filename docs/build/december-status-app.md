# December build, app side: status

Branch `claude/dec-app` (worktree `~/gw-dev/.claude/worktrees/dec-app` on the host). Integrator for `claude/dec-graph`.
Deadline: ready to go into the application by the morning of 2026-12-14 (US Eastern).

## The gwnext test stack

- Compose project `gwnext`: `docker-compose.yml` + `docker-compose.gwnext.yml`, driven by `scripts/gwnext.sh`
  (`up`, `dc ...`, `osh ...`, `check`, `down`). App :3200, litellm :4102, traefik :8082, ArcadeDB 127.0.0.1:2482,
  backend 172.31.97.0/24. Images `gwnext-app:local`, `gwnext-graph-rag`, `gwnext-provisioner`; agent image
  `registry:5443/gwarestrin-agent:gwnext` in its own registry.
- Gateway + registry: compose project `gwnext-openshell` (`openshell/compose.gwnext.yml`) on `gwnext_backend`,
  reusing the image `gwarestrin-openshell-gateway:local`.
- Synthetic data: test-sql as compose project `gwnext-sql` (`GWSYNTH_PROJECT=gwnext-sql test-sql/up.sh`); gwnext's
  `dab` / `dab-write` services run the `gwsynth-dab:2.0.12` image against it (network `gwnext-sql_db`). Its own
  dab-read/dab-write containers are stopped (not needed).
- Config in the worktree, gitignored, never printed: `.env` (copy of `~/gwarestrin/.env`, OpenRouter key replaced by
  the one in `~/gwsynth-models.env`, WORKER_DAILY_CALLS=100000), `providers.json` (one provider: litellm,
  model `glm-5.3-flash`), `litellm-config/` (from `graph-rag/eval/connect-1/litellm`, local Qwen removed, grader on
  GLM 5.3 Flash; OpenInference and Darkbloom ignored), `arcadedb-config/` (root-pw, mcp-config from ~/gwarestrin),
  `openshell/pki/` (copied from ~/gwarestrin without the CA key), `.gwnext/traefik/` (traefik dynamic dir).

## Done
- Stack config written (above).
- Provisioner fix: it listed every `gwarestrin.tenant` container on the host and could start/stop another
  project's tenants. It now only counts its own (`com.docker.compose.project` = COMPOSE_PROJECT, or label
  `gwarestrin.project`), and takes TENANT_IMAGE / TENANT_CONTAINER_PREFIX.

## In progress
- Step zero: first build and bring-up.

## Known broken
- (none yet)

## Boundary (user, via coordinator)
- No test harness code in the project: workers and the connecting pass are agents on the admin instance run by the
  November machinery (graph pool, worker profile, instructions). Only wording and behaviour come from `graph-rag/eval/`.
