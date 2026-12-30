#!/usr/bin/env bash
# One run of the write pipeline (an experiment; README.md beside this file), against the synthetic test database only.
# It starts what graph-rag/eval/run.sh starts, the same way, under its own names, and removes all of it afterwards.
#
#   graph-rag/eval/pipeline/run.sh --models fake [--out DIR] [--only ux-m01,ux-t06] [--variant-b B-disagrees]
#                                                the dry run: fake model answers in the driver, no litellm, no key
#   graph-rag/eval/pipeline/run.sh --models real --env-file ~/gwsynth-models.env [--run 1] [--out DIR] [--only ...]
#                                                GLM 5.3 Flash (litellm alias glm-5.3-flash) and nothing else
#   --split-guard   the split fix made after runs P-1 and P-2 (pipeline.mjs fileRecord); without it a run is as they were
#
# What it starts, all its own, all removed afterwards (KEEP=1 leaves them):
#   - a fresh copy of the synthetic database, compose project gwsynth-eval-p (test-sql/up.sh): setup letter P, which
#     no evaluation setup uses. The sources stream's own gwsynth project, the other setups' copies, the development
#     and demo instances and the mssql-server and tcmautomation containers are never touched
#   - with --models real: the evaluation's litellm in that same project (eval/compose.yml and compose.real.yml: the
#     repository's image and the committed litellm-config.example, which keeps OpenInference out of glm-5.3-flash),
#     no published port, a master key made here for this run
#   - a throwaway ArcadeDB, the fake model routes (embeddings, and the typed check's decision API) and a graph-rag
#     built from this checkout, on a private network joined to gwsynth-eval-p_api. graph-rag gets NO key and no env
#     file, in a real run too: the typed check and the embeddings answer from the fakes, so the one model this
#     experiment calls is the pipeline's own
#   - the driver (pipeline/run.mjs)
#
# The key: only in the env file the user made (mode 600). It is passed by path to compose (env_file) for litellm and
# to node (--env-file) for the balance check, which prints two totals. Nothing here reads, prints or copies it.
# Budget: a real run refuses to start unless at least PIPE_MIN_REMAINING dollars (default 2.00) of credit remain,
# so that 1.50 is still there afterwards; the balance before and after is written to the run's directory.
set -euo pipefail
ORIG="$PWD"
cd "$(dirname "$0")/../.."
GR="$PWD"
REPO="$(cd .. && pwd)"
MODELS="" ENV_FILE="" RUN=1 OUT="" SEED=42 ONLY="" VARIANT_B="" CONCURRENCY=4 GUARD=""
while [ $# -gt 0 ]; do
  case "$1" in
    --models) MODELS="$2"; shift 2 ;;
    --env-file) ENV_FILE="$2"; shift 2 ;;
    --run) RUN="$2"; shift 2 ;;
    --out) OUT="$2"; shift 2 ;;
    --seed) SEED="$2"; shift 2 ;;
    --only) ONLY="$2"; shift 2 ;;
    --variant-b) VARIANT_B="$2"; shift 2 ;;
    --concurrency) CONCURRENCY="$2"; shift 2 ;;
    --split-guard) GUARD=1; shift ;;
    *) echo "unknown argument: $1" >&2; exit 2 ;;
  esac
done
refuse() { echo "refusing to start: $1" >&2; exit 1; }
# paths as given, from where the script was called
case "$OUT" in ""|/*) ;; *) OUT="$ORIG/$OUT" ;; esac
case "$ENV_FILE" in ""|/*) ;; *) ENV_FILE="$ORIG/$ENV_FILE" ;; esac
MODEL="glm-5.3-flash"
case "$MODELS" in
  fake) ;;
  real)
    [ -n "$ENV_FILE" ] || { echo "--env-file is required with --models real" >&2; exit 2; }
    [ -f "$ENV_FILE" ] || refuse "no env file at $ENV_FILE"
    ENV_FILE="$(cd "$(dirname "$ENV_FILE")" && pwd)/$(basename "$ENV_FILE")"
    grep -q "^OPENROUTER_API_KEY=." "$ENV_FILE" || refuse "the env file sets no OPENROUTER_API_KEY (litellm's key)"
    grep -q "model_name: $MODEL\$" "$REPO/litellm-config.example/litellm-config.yaml" || refuse "the committed litellm configuration has no $MODEL"
    ;;
  *) echo "--models fake or --models real" >&2; exit 2 ;;
esac
OUT="${OUT:-$GR/eval/pipeline/runs/$(date -u +%Y%m%dT%H%M%SZ)-$MODELS-$RUN}"
mkdir -p "$OUT"
OUT="$(cd "$OUT" && pwd)"

if [ "$MODELS" = "real" ]; then
  node --env-file="$ENV_FILE" "$GR/eval/pipeline/credits.mjs" >"$OUT/credits-before.json" || refuse "the credit balance couldn't be read"
  node -e '
    const c = JSON.parse(require("fs").readFileSync(process.argv[1], "utf8"));
    const min = Number(process.env.PIPE_MIN_REMAINING ?? 2);
    console.log(`credit: ${c.remaining.toFixed(2)} remaining`);
    if (!(c.remaining >= min)) { console.error(`refusing to start: ${c.remaining.toFixed(2)} of credit remains, under ${min.toFixed(2)}`); process.exit(1); }
  ' "$OUT/credits-before.json"
fi

NET="gr-pipe-$$"
SYNTH="gwsynth-eval-p"
CFG="$(mktemp -d)"
NODE="node:22-alpine"
ADB_IMAGE="${ADB_IMAGE:-arcadedata/arcadedb:latest}"
GR_IMAGE="graph-rag:pipe-$$"
LITELLM_IMAGE="$(awk '/^  litellm:/{f=1;next} f&&/^  [a-z]/{exit} f&&/^    image:/{print $2;exit}' "$REPO/docker-compose.yml")"
[ -n "$LITELLM_IMAGE" ] || { echo "no litellm image in $REPO/docker-compose.yml" >&2; exit 1; }
LITELLM_KEY="sk-pipe-$(node -e 'console.log(require("crypto").randomBytes(16).toString("hex"))')"
ec() {
  GWSYNTH_PROJECT="$SYNTH" EVAL_LITELLM_IMAGE="$LITELLM_IMAGE" EVAL_LITELLM_KEY="$LITELLM_KEY" EVAL_MODELS_ENV="${ENV_FILE:-/dev/null}" \
    docker compose -p "$SYNTH" -f "$GR/eval/compose.yml" -f "$GR/eval/compose.real.yml" "$@"
}
cleanup() {
  if [ "${KEEP:-}" != "1" ]; then
    docker rm -f "$NET-gr" "$NET-adb" "$NET-models" "$NET-driver" >/dev/null 2>&1 || true
    docker network rm "$NET" >/dev/null 2>&1 || true
    docker rmi "$GR_IMAGE" >/dev/null 2>&1 || true
    [ "$MODELS" = "real" ] && { ec down -v >/dev/null 2>&1 || true; }
    GWSYNTH_PROJECT="$SYNTH" "$REPO/test-sql/down.sh" >/dev/null 2>&1 || true
    rm -rf "$CFG"
  else
    echo "kept: containers $NET-{gr,adb,models} on $NET, and compose project $SYNTH"
  fi
  if [ "$MODELS" = "real" ]; then node --env-file="$ENV_FILE" "$GR/eval/pipeline/credits.mjs" >"$OUT/credits-after.json" 2>/dev/null || true; fi
}
trap cleanup EXIT

# the test positions and identities, as eval/run.sh makes them; the delegation key is made here and dies with the run
KEY="$(node -e 'console.log(require("crypto").randomBytes(32).toString("hex"))')"
tok() { node -e 'console.log("eval-"+require("crypto").randomBytes(12).toString("hex"))'; }
cat >"$CFG/positions.json" <<'EOF'
{ "root": "org", "positions": {
  "org": { "name": "Top of the organization", "description": "owners and admins: pay, dismissal, prices and margins" },
  "ops": { "name": "Operations", "parent": "org", "description": "orders, customers, suppliers, staffing" },
  "floor": { "name": "Production floor", "parent": "ops", "description": "jobs, machines, shifts, maintenance" } } }
EOF
cat >"$CFG/tokens.json" <<EOF
{ "tokens": [
  { "token": "$(tok)", "user": "admin", "caps": { "read": true, "write": "direct", "approve": true, "raw": true }, "positions": ["org"], "delegationKey": "$KEY" },
  { "token": "$(tok)", "user": "alice", "caps": { "read": true, "write": "direct" }, "positions": ["ops"] },
  { "token": "$(tok)", "user": "bob", "caps": { "read": true, "write": "direct" }, "positions": ["floor"] } ] }
EOF
chmod -R a+rX "$CFG"

echo "the synthetic database: a fresh copy, project $SYNTH"
GWSYNTH_PROJECT="$SYNTH" "$REPO/test-sql/down.sh" >/dev/null 2>&1 || true
GWSYNTH_PROJECT="$SYNTH" "$REPO/test-sql/up.sh"
if [ "$MODELS" = "real" ]; then
  echo "the evaluation's litellm: $LITELLM_IMAGE, the committed configuration, project $SYNTH"
  ec up -d --wait >/dev/null
  docker image inspect --format '{{.Id}} {{json .RepoDigests}}' "$LITELLM_IMAGE" >"$OUT/litellm-image.txt" 2>/dev/null || true
fi

for try in $(seq 1 20); do
  if docker network create --subnet "172.31.$(( 100 + RANDOM % 150 )).0/24" "$NET" >/dev/null 2>&1; then break; fi
  [ "$try" = 20 ] && { echo "no free subnet for $NET" >&2; exit 1; }
done
docker run -d --name "$NET-adb" --network "$NET" --network-alias arcadedb \
  -e ARCADEDB_OPTS_MEMORY="-Xms256m -Xmx1g" \
  -e ARCADEDB_SETTINGS="-Darcadedb.server.rootPassword=eval-throwaway -Darcadedb.server.defaultDatabases=gwarestrin[root]" \
  "$ADB_IMAGE" >/dev/null
docker run -d --name "$NET-models" --network "$NET" --network-alias models -v "$GR/e2e:/e2e:ro" "$NODE" node /e2e/fake-models.mjs >/dev/null
echo "building graph-rag from this checkout"
docker build -q -t "$GR_IMAGE" "$GR" >/dev/null
docker run --rm --network "$NET" "$NODE" node -e '
  const end = Date.now() + 300000;
  (async () => { while (Date.now() < end) { try { if ((await fetch("http://arcadedb:2480/api/v1/ready")).status < 500) process.exit(0); } catch {} await new Promise((r) => setTimeout(r, 2000)); } process.exit(1); })();'

SHAPES="$(node --input-type=module -e 'const m = await import(process.argv[1]); console.log(JSON.stringify(m.shapes()))' "$REPO/test-sql/data.mjs")"
# no env file and no key for graph-rag: embeddings and the typed check's decision API are the fakes, always
docker create --name "$NET-gr" --network "$NET" --network-alias graph-rag -v "$CFG:/cfg:ro" \
  -e ARCADEDB_URL=http://arcadedb:2480 -e ARCADEDB_DB=gwarestrin -e ARCADEDB_USER=root -e ARCADEDB_PASSWORD=eval-throwaway \
  -e LITELLM_BASE_URL=http://models:4000/v1 -e LITELLM_API_KEY=fake -e EMBED_MODEL=embed -e DECISION_URL=http://models:4000/decisions -e DECISION_API_KEY=fake \
  -e TOKEN_MAP_PATH=/cfg/tokens.json -e POSITION_MAP_PATH=/cfg/positions.json \
  -e SWEEP_INTERVAL_MS=5000 -e DOC_STORE=fs:/tmp/documents \
  -e DAB_SYSTEM=mssql -e DAB_READ_URL=http://dab-read:5000/mcp -e DAB_WRITE_URL=http://dab-write:5000/mcp -e DAB_READ_HOME=everyone \
  -e 'CONNECTION_HOMES={"mssql":"everyone"}' \
  -e DAB_WRITE_TABLES=dbo_Job,dbo_Job_Operation,dbo_Work_Center,dbo_Sales_Order,dbo_Purchase_Order,dbo_Maintenance \
  -e DAB_WRITE_ACTIONS=create,update,delete -e "DAB_TABLE_SHAPES=$SHAPES" \
  -e DAB_GUARD_SERVER=gwsynth-sql -e DAB_GUARD_DATABASE=GwSynthMfg \
  "$GR_IMAGE" >/dev/null
docker network connect "${SYNTH}_api" "$NET-gr"
docker start "$NET-gr" >/dev/null

DRIVER_ENV=()
[ "$MODELS" = "real" ] && DRIVER_ENV=(-e PIPE_LITELLM_URL=http://litellm:4000/v1 -e "PIPE_LITELLM_KEY=$LITELLM_KEY" -e "PIPE_MODEL=$MODEL" ${PIPE_RESPONSE_FORMAT:+-e "PIPE_RESPONSE_FORMAT=$PIPE_RESPONSE_FORMAT"} ${PIPE_MAX_TOKENS:+-e "PIPE_MAX_TOKENS=$PIPE_MAX_TOKENS"})
echo "the run: $MODELS model, run $RUN -> $OUT"
docker create --name "$NET-driver" --label "pipeline-run=$RUN" --network "$NET" -v "$REPO:/repo:ro" -v "$CFG:/cfg:ro" -v "$OUT:/out" --user "$(id -u):$(id -g)" "${DRIVER_ENV[@]}" \
  "$NODE" node /repo/graph-rag/eval/pipeline/run.mjs --graph http://graph-rag:8000 --tokens /cfg/tokens.json \
  --dab-read http://dab-read:5000/mcp --dab-write http://dab-write:5000/mcp --run-dir /out \
  --models "$MODELS" --run "$RUN" --seed "$SEED" --concurrency "$CONCURRENCY" ${ONLY:+--only "$ONLY"} ${VARIANT_B:+--variant-b "$VARIANT_B"} ${GUARD:+--split-guard} >/dev/null
docker network connect "${SYNTH}_api" "$NET-driver"
[ "$MODELS" = "real" ] && docker network connect "${SYNTH}_models" "$NET-driver"
status=0
docker start -a "$NET-driver" || status=$?
docker logs "$NET-gr" > "$OUT/graph-rag.log" 2>&1 || true
# litellm's own log is not kept: it is the one process here that holds the OpenRouter key
echo "summary: $OUT/summary.md (exit $status)"
exit "$status"
