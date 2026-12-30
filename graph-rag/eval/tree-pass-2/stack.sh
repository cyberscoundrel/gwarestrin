#!/usr/bin/env bash
# Tree pass, research arm: this project's own stack with the 85 standard rows only (no invented rows), used for
# reads; "stack.sh counts LANE" prints the row count of every table, to show before and after that nothing changed.
# Round seven: "stack.sh reset LANE standard" seeds that lane with the 85 standard rows only (the closing runs);
# "reset LANE" and "up" also load the invented rows (the seeded runs).
# Round six: seed() also loads extra/extra-rows.json (invented rows) into each lane after the standard rows.
# The signals probe's throwaway stack: compose project gwsynth-eval-tree-pass-2 and nothing else.
#   stack.sh up                 SQL Server with four copies of the synthetic data (lanes a b c d), a DAB per lane, litellm
#   stack.sh reset LANE         that lane's database dropped and seeded again, its DAB recreated
#   stack.sh run NAME LANE SCRIPT [args...]   node graph-rag/eval/tree-pass-2/SCRIPT in a node container on the stack's
#                               networks; ORACLE_DAB_URL points at the lane's DAB (LANE "-" for a script that needs none)
#   stack.sh credits            the OpenRouter account's two totals (never the key)
#   stack.sh down               every container, network and volume of the project removed
# The OpenRouter key stays in the user's env file (ORACLE_MODELS_ENV, default ~/gwsynth-models.env): it is passed by
# path to compose (env_file) and to node (--env-file). Nothing here reads, prints or copies it.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
REPO="$(cd "$HERE/../../.." && pwd)"
PROJECT="gwsynth-eval-tree-pass-2"
RUN="$HERE/.run"
ENVF="$RUN/env"
MODELS_ENV="${ORACLE_MODELS_ENV:-$HOME/gwsynth-models.env}"
NODE_IMAGE="node:22-alpine"
LANES="a b c d"
LITELLM_IMAGE="$(awk '/^  litellm:/{f=1;next} f&&/^  [a-z]/{exit} f&&/^    image:/{print $2;exit}' "$REPO/docker-compose.yml")"
dc() { ORACLE_PROJECT="$PROJECT" ORACLE_LITELLM_IMAGE="$LITELLM_IMAGE" ORACLE_MODELS_ENV="$MODELS_ENV" docker compose --env-file "$ENVF" -p "$PROJECT" -f "$HERE/compose.yml" "$@"; }
sqlcmd_sa() { dc exec -T sql /opt/mssql-tools18/bin/sqlcmd -C -S localhost -U sa -b "$@"; }
dbname() { echo "GwSynth$(echo "$1" | tr a-z A-Z)"; }
ensure_env() {
  mkdir -p "$RUN/dab"
  if [ ! -f "$ENVF" ]; then
    (umask 077; node -e '
      const c = require("node:crypto");
      const pw = () => c.randomBytes(24).toString("base64url") + "Aa1";
      process.stdout.write(`GWSYNTH_SA_PASSWORD=${pw()}\nGWSYNTH_READ_PASSWORD=${pw()}\nGWSYNTH_WRITE_PASSWORD=${pw()}\nORACLE_LITELLM_KEY=sk-oracle-${c.randomBytes(16).toString("hex")}\n`);
    ' >"$ENVF")
    # the driver's own env file: the stack's litellm address and its throwaway master key, nothing else
    (umask 077; { echo "ORACLE_LITELLM_URL=http://litellm:4000/v1"; grep '^ORACLE_LITELLM_KEY=' "$ENVF"; echo "ORACLE_MODEL=glm-5.3-flash"; } >"$RUN/driver.env")
  fi
}
seed() {
  local db; db="$(dbname "$1")"
  node "$REPO/test-sql/seed.mjs" schema "$db" | sqlcmd_sa >/dev/null
  node "$REPO/test-sql/seed.mjs" access "$db" "$RUN/writable.json" | sqlcmd_sa >/dev/null
  # round six: the invented rows, after the standard ones, in this project's own copy only (not for "standard")
  : # tree pass: the 85 standard rows only, never the invented ones
}
case "${1:-}" in
  up)
    [ -f "$MODELS_ENV" ] || { echo "no env file at $MODELS_ENV" >&2; exit 1; }
    ensure_env
    node "$HERE/render-dab.mjs" "$RUN"
    dc up -d --wait sql
    for l in $LANES; do seed "$l"; done
    dc up -d --wait --force-recreate dab-a dab-b dab-c dab-d
    dc up -d --wait litellm
    echo "up: project $PROJECT (sql, dab-a to dab-d, litellm)"
    ;;
  reset)
    seed "$2" "${3:-}"
    dc up -d --wait --force-recreate "dab-$2" >/dev/null 2>&1
    echo "reset: lane $2 seeded again${3:+ ($3)}, its dab recreated"
    ;;
  run)
    NAME="$2"; LANE="$3"; SCRIPT="$4"; shift 4
    C="$PROJECT-driver-$NAME"
    docker rm -f "$C" >/dev/null 2>&1 || true
    # the user's env file goes to the driver by path as well: the descent's classifier is the decision model, which is
    # called at OpenRouter directly (descent.mjs jevScorer), so the driver also gets a route out and public resolvers
    docker create --name "$C" --network "${PROJECT}_api" --env-file "$RUN/driver.env" --env-file "$MODELS_ENV" --dns 1.1.1.1 --dns 1.0.0.1 -e "ORACLE_DAB_URL=http://dab-$LANE:5000/mcp" --user "$(id -u):$(id -g)" \
      -v "$REPO:/repo:ro" -v "$HERE:/repo/graph-rag/eval/tree-pass-2" -w /repo/graph-rag/eval/tree-pass-2 \
      "$NODE_IMAGE" node "/repo/graph-rag/eval/tree-pass-2/$SCRIPT" "$@" >/dev/null
    docker network connect "${PROJECT}_models" "$C"
    docker network connect "${PROJECT}_egress" "$C"
    status=0
    docker start -a "$C" || status=$?
    docker rm -f "$C" >/dev/null 2>&1 || true
    exit "$status"
    ;;
  counts)
    db="$(dbname "$2")"
    q=""; for t in Customer Vendor Work_Center Employee Equipment Material Sales_Order Job Job_Operation Time_Punch Purchase_Order Maintenance; do q="$q SELECT '$t' AS t, COUNT(*) AS n FROM dbo.$t UNION ALL"; done
    sqlcmd_sa -h -1 -W -Q "SET NOCOUNT ON; USE [$db]; ${q% UNION ALL};"
    ;;
  credits)
    node --env-file="$MODELS_ENV" "$REPO/graph-rag/eval/pipeline/credits.mjs"
    ;;
  down)
    for c in $(docker ps -aq --filter "name=^${PROJECT}-driver-"); do docker rm -f "$c" >/dev/null 2>&1 || true; done
    dc down -v --remove-orphans
    ;;
  *) echo "usage: stack.sh up | reset LANE | run NAME LANE SCRIPT [args] | credits | down" >&2; exit 2 ;;
esac
