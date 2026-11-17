#!/usr/bin/env bash
# The lazy probes' throwaway stack: compose project gwsynth-eval-lazy and nothing else.
#   stack.sh up                 SQL Server (seeded from test-sql/data.mjs), one DAB, litellm
#   stack.sh reset              the database dropped and seeded again, the DAB recreated (a clean start for change tasks)
#   stack.sh run NAME SCRIPT [args...]   node graph-rag/eval/lazy/SCRIPT in a node container on the stack's networks
#   stack.sh credits            the OpenRouter account's two totals (never the key)
#   stack.sh down               every container, network and volume of the project removed
# The OpenRouter key stays in the user's env file (LAZY_MODELS_ENV, default ~/gwsynth-models.env): it is passed by
# path to compose (env_file) and to node (--env-file). Nothing here reads, prints or copies it.
set -euo pipefail
LAZY="$(cd "$(dirname "$0")" && pwd)"
REPO="$(cd "$LAZY/../../.." && pwd)"
PROJECT="gwsynth-eval-lazy"
RUN="$LAZY/.run"
ENVF="$RUN/env"
MODELS_ENV="${LAZY_MODELS_ENV:-$HOME/gwsynth-models.env}"
NODE_IMAGE="node:22-alpine"
LITELLM_IMAGE="$(awk '/^  litellm:/{f=1;next} f&&/^  [a-z]/{exit} f&&/^    image:/{print $2;exit}' "$REPO/docker-compose.yml")"
dc() { LAZY_PROJECT="$PROJECT" LAZY_LITELLM_IMAGE="$LITELLM_IMAGE" LAZY_MODELS_ENV="$MODELS_ENV" docker compose --env-file "$ENVF" -p "$PROJECT" -f "$LAZY/compose.yml" "$@"; }
sqlcmd_sa() { dc exec -T sql /opt/mssql-tools18/bin/sqlcmd -C -S localhost -U sa -b "$@"; }
ensure_env() {
  mkdir -p "$RUN/dab"
  if [ ! -f "$ENVF" ]; then
    (umask 077; node -e '
      const c = require("node:crypto");
      const pw = () => c.randomBytes(24).toString("base64url") + "Aa1";
      process.stdout.write(`GWSYNTH_SA_PASSWORD=${pw()}\nGWSYNTH_READ_PASSWORD=${pw()}\nGWSYNTH_WRITE_PASSWORD=${pw()}\nLAZY_LITELLM_KEY=sk-lazy-${c.randomBytes(16).toString("hex")}\n`);
    ' >"$ENVF")
    # the driver's own env file: the stack's litellm address and its throwaway master key, nothing else
    (umask 077; { echo "LAZY_LITELLM_URL=http://litellm:4000/v1"; grep '^LAZY_LITELLM_KEY=' "$ENVF"; echo "LAZY_MODEL=glm-5.3-flash"; echo "LAZY_EMBED_MODEL=embed-minilm"; echo "LAZY_DAB_URL=http://dab:5000/mcp"; } >"$RUN/driver.env")
  fi
}
seed() {
  node "$REPO/test-sql/seed.mjs" schema | sqlcmd_sa >/dev/null
  node "$REPO/test-sql/seed.mjs" access GwSynthMfg "$RUN/writable.json" | sqlcmd_sa >/dev/null
}
case "${1:-}" in
  up)
    [ -f "$MODELS_ENV" ] || { echo "no env file at $MODELS_ENV" >&2; exit 1; }
    ensure_env
    node "$LAZY/render-dab.mjs" "$RUN"
    dc up -d --wait sql
    seed
    dc up -d --wait --force-recreate dab
    dc up -d --wait litellm
    echo "up: project $PROJECT (sql, dab, litellm)"
    ;;
  reset)
    seed
    dc up -d --wait --force-recreate dab >/dev/null 2>&1
    echo "reset: database seeded again, dab recreated"
    ;;
  run)
    NAME="$2"; SCRIPT="$3"; shift 3
    C="$PROJECT-driver-$NAME"
    docker rm -f "$C" >/dev/null 2>&1 || true
    docker create --name "$C" --network "${PROJECT}_api" --env-file "$RUN/driver.env" --user "$(id -u):$(id -g)" \
      -v "$REPO:/repo:ro" -v "$LAZY:/repo/graph-rag/eval/lazy" -w /repo/graph-rag/eval/lazy \
      "$NODE_IMAGE" node "/repo/graph-rag/eval/lazy/$SCRIPT" "$@" >/dev/null
    docker network connect "${PROJECT}_models" "$C"
    status=0
    docker start -a "$C" || status=$?
    docker rm -f "$C" >/dev/null 2>&1 || true
    exit "$status"
    ;;
  credits)
    node --env-file="$MODELS_ENV" "$REPO/graph-rag/eval/pipeline/credits.mjs"
    ;;
  down)
    for c in $(docker ps -aq --filter "name=^${PROJECT}-driver-"); do docker rm -f "$c" >/dev/null 2>&1 || true; done
    dc down -v --remove-orphans
    ;;
  *) echo "usage: stack.sh up | reset | run NAME SCRIPT [args] | credits | down" >&2; exit 2 ;;
esac
