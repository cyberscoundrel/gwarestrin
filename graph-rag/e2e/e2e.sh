#!/usr/bin/env bash
# The replay harness: a throwaway ArcadeDB, graph-rag built from this
# checkout, fake models (fake-models.mjs) and a fake test source
# (fake-source.mjs: S0 from eval/s0.mjs, behind two DAB-shaped endpoints) on a
# private Docker network;
# then the scenarios (run.mjs, plus every stream's scenarios-<stream>.mjs: see
# SCENARIOS.md). Nothing touches a running stack, and nothing calls a real
# model. Needs only Docker.
#
#   graph-rag/e2e/e2e.sh                 run every scenario
#   KEEP=1 graph-rag/e2e/e2e.sh          leave the containers up afterwards
#   ONLY=condenser graph-rag/e2e/e2e.sh  only the scenarios whose name, file or stream matches
set -euo pipefail
cd "$(dirname "$0")/.."
NET="${E2E_NET:-gr-e2e-$$}"
CFG="$(mktemp -d)"
ADB_IMAGE="${ADB_IMAGE:-arcadedata/arcadedb:latest}"
NODE="node:22-alpine"
# per run: sessions running the harness side by side must not run each other's build
GR_IMAGE="graph-rag:e2e-$$"
# CLOCK_SHIFT_DAYS=30: graph-rag and the scenarios run with their clock that many days ahead (shift-clock.mjs)
CLOCK_ENV=()
CLOCK_MOUNT=()
if [ -n "${CLOCK_SHIFT_DAYS:-}" ]; then
  CLOCK_ENV=(-e "CLOCK_SHIFT_DAYS=$CLOCK_SHIFT_DAYS")
  CLOCK_MOUNT=(-v "$PWD/e2e:/e2e:ro" -e "NODE_OPTIONS=--import /e2e/shift-clock.mjs")
fi

cleanup() {
  if [ "${KEEP:-}" != "1" ]; then
    docker rm -f "$NET-gr" "$NET-adb" "$NET-models" "$NET-source" >/dev/null 2>&1 || true
    docker network rm "$NET" >/dev/null 2>&1 || true
    docker rmi "$GR_IMAGE" >/dev/null 2>&1 || true
    rm -rf "$CFG"
  else
    echo "kept: containers $NET-{gr,adb,models,source} on network $NET"
  fi
}
trap cleanup EXIT

cat >"$CFG/positions.json" <<'EOF'
{ "root": "org", "positions": {
  "org": { "name": "org", "description": "The whole organization" },
  "ops": { "name": "Operations", "parent": "org", "description": "orders, suppliers, staffing" },
  "floor": { "name": "Production floor", "parent": "ops", "description": "work orders, machines, maintenance" } } }
EOF
cat >"$CFG/tokens.json" <<'EOF'
{ "tokens": [
  { "token": "e2e-admin", "user": "admin", "caps": { "read": true, "write": "direct", "approve": true, "raw": true }, "positions": ["org"], "delegationKey": "e2e-delegation-key-0123456789abcdef" },
  { "token": "e2e-alice", "user": "alice", "caps": { "read": true, "write": "direct" }, "positions": ["ops"], "delegationKey": "e2e-delegation-key-0123456789abcdef" },
  { "token": "e2e-bob", "user": "bob", "caps": { "read": true, "write": "direct" }, "positions": ["floor"], "delegationKey": "e2e-delegation-key-0123456789abcdef" },
  { "token": "e2e-carol", "user": "carol", "caps": { "read": true, "write": "direct" }, "positions": ["ops"] },
  { "token": "e2e-dana", "user": "dana", "caps": { "read": true, "write": "queued" }, "positions": ["floor"] } ] }
EOF
chmod -R a+rX "$CFG"

docker network create "$NET" >/dev/null
docker run -d --name "$NET-adb" --network "$NET" --network-alias arcadedb \
  -e ARCADEDB_OPTS_MEMORY="-Xms256m -Xmx512m" \
  -e ARCADEDB_SETTINGS="-Darcadedb.server.rootPassword=e2e-password -Darcadedb.server.defaultDatabases=gwarestrin[root]" \
  "$ADB_IMAGE" >/dev/null
docker run -d --name "$NET-models" --network "$NET" --network-alias models -v "$PWD/e2e:/e2e:ro" "$NODE" node /e2e/fake-models.mjs >/dev/null
# the fake source reads eval/s0.mjs, so it gets the checkout (read-only), as the runner does
# its rows are test-sql/data.mjs (the synthetic database's own), reached from /gr/eval/s0.mjs as /test-sql
docker run -d --name "$NET-source" --network "$NET" --network-alias source -v "$PWD:/gr:ro" -v "$PWD/../test-sql:/test-sql:ro" "$NODE" node /gr/e2e/fake-source.mjs >/dev/null
echo "building graph-rag from this checkout"
docker build -q -t "$GR_IMAGE" . >/dev/null

echo "waiting for ArcadeDB"
docker run --rm --network "$NET" "$NODE" node -e '
  const end = Date.now() + 120000;
  (async () => {
    while (Date.now() < end) {
      try { if ((await fetch("http://arcadedb:2480/api/v1/ready")).status < 500) process.exit(0); } catch {}
      await new Promise((r) => setTimeout(r, 2000));
    }
    process.exit(1);
  })();'

# R18, R19: the tables' shapes the source declaration gives graph-rag, from the test database's own definition
SHAPES="$(docker run --rm -v "$PWD/../test-sql:/test-sql:ro" "$NODE" node --input-type=module -e 'const m = await import("/test-sql/data.mjs"); console.log(JSON.stringify(m.shapes()))')"
docker run -d --name "$NET-gr" --network "$NET" --network-alias graph-rag -v "$CFG:/cfg:ro" "${CLOCK_ENV[@]}" "${CLOCK_MOUNT[@]}" \
  -e ARCADEDB_URL=http://arcadedb:2480 -e ARCADEDB_DB=gwarestrin -e ARCADEDB_USER=root -e ARCADEDB_PASSWORD=e2e-password \
  -e LITELLM_BASE_URL=http://models:4000/v1 -e LITELLM_API_KEY=e2e \
  -e EMBED_MODEL=embed -e GRADER_MODEL=grader -e WORKER_MODEL=ds-flash \
  -e DECISION_URL=http://models:4000/decisions -e DECISION_API_KEY=e2e \
  -e TOKEN_MAP_PATH=/cfg/tokens.json -e POSITION_MAP_PATH=/cfg/positions.json \
  -e SWEEP_INTERVAL_MS=5000 -e DOC_STORE=fs:/tmp/documents \
  -e DAB_SYSTEM=mssql -e DAB_READ_URL=http://source:5000/mcp -e DAB_WRITE_URL=http://source:5001/mcp \
  -e DAB_READ_HOME=everyone -e DAB_WRITE_TABLES=dbo_Job,dbo_Job_Operation,dbo_Work_Center,dbo_Sales_Order,dbo_Purchase_Order,dbo_Maintenance \
  -e DAB_WRITE_ACTIONS=create,update,delete -e "DAB_TABLE_SHAPES=$SHAPES" \
  -e DAB_GUARD_SERVER=gr-e2e-fake -e DAB_GUARD_DATABASE=S0Fake \
  "$GR_IMAGE" >/dev/null

status=0
# the whole checkout, read-only: scenario files reach test/fixtures and src/model through run.mjs
docker run --rm --network "$NET" -v "$PWD:/gr:ro" -v "$PWD/../test-sql:/test-sql:ro" "${CLOCK_ENV[@]}" ${CLOCK_SHIFT_DAYS:+-e NODE_OPTIONS="--import /gr/e2e/shift-clock.mjs"} -e ONLY="${ONLY:-}" "$NODE" node /gr/e2e/run.mjs || status=$?
# AFTER: a command run on this host against the live stack (e2e/adapter-check.mts, the agent's real MCP client, is the one that needs it)
if [ -n "${AFTER:-}" ]; then
  GR_URL="http://$(docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' "$NET-gr"):8000" bash -c "$AFTER" || status=$?
fi
if [ "$status" -ne 0 ]; then
  echo "--- graph-rag log (last 60 lines) ---"
  docker logs "$NET-gr" 2>&1 | grep -v LSMVector | tail -60
fi
exit "$status"
