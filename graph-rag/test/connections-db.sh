#!/usr/bin/env bash
# Runs test/connections.db.test.js (or the db test files given, e.g. test/analysis.db.test.js) against a throwaway ArcadeDB (container gwnext-graph-adb-<pid>), then takes it down.
set -euo pipefail
cd "$(dirname "$0")/.."
NAME="gwnext-graph-adb-$$"
PORT="${PORT:-24891}"
docker run -d --name "$NAME" -p "127.0.0.1:$PORT:2480" -e ARCADEDB_OPTS_MEMORY="-Xms256m -Xmx512m" \
  -e ARCADEDB_SETTINGS="-Darcadedb.server.rootPassword=test-only-pw -Darcadedb.server.defaultDatabases=gwtest[root]" arcadedata/arcadedb:latest >/dev/null
trap 'docker rm -f "$NAME" >/dev/null 2>&1 || true' EXIT
for _ in $(seq 1 60); do curl -sf "http://127.0.0.1:$PORT/api/v1/ready" >/dev/null && break; sleep 2; done
GR_TEST_ARCADEDB=1 ARCADEDB_URL="http://127.0.0.1:$PORT" ARCADEDB_DB=gwtest ARCADEDB_PASSWORD=test-only-pw \
  POSITION_MAP_PATH="$PWD/test/fixtures/positions.json" LITELLM_BASE_URL="http://127.0.0.1:9/v1" EMBED_TIMEOUT_MS=500 \
  node --test --test-concurrency=1 "${@:-test/connections.db.test.js}"
