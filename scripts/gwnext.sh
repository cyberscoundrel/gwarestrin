#!/usr/bin/env bash
# The gwnext test stack (docker-compose.gwnext.yml): this build beside the application, synthetic data only.
#   scripts/gwnext.sh up        synthetic SQL (gwnext-sql), the stack, its gateway + registry, the agent image
#   scripts/gwnext.sh dc ARGS   docker compose for project gwnext (env files by path)
#   scripts/gwnext.sh check     every container on the host and whether it is up
#   scripts/gwnext.sh down      stop gwnext (volumes kept); "down -v" removes its volumes too
# Secrets stay in files: .env (copied from ~/gwarestrin/.env, OpenRouter key from ~/gwsynth-models.env),
# test-sql/.env.gwsynth (made by test-sql/up.sh). Nothing here prints them.
set -euo pipefail
cd "$(dirname "$0")/.."
dc() { docker compose -p gwnext --env-file .env --env-file test-sql/.env.gwsynth -f docker-compose.yml -f docker-compose.gwnext.yml "$@"; }
osh() { docker compose --env-file .env -f openshell/compose.yml -f openshell/compose.gwnext.yml "$@"; }
case "${1:-}" in
  dc) shift; dc "$@" ;;
  osh) shift; osh "$@" ;;
  up)
    docker ps -q --filter name=^gwnext-sql-sql-1$ | grep -q . || { GWSYNTH_PROJECT=gwnext-sql test-sql/up.sh; docker stop gwnext-sql-dab-read-1 gwnext-sql-dab-write-1 >/dev/null; }
    dc build gwarestrin graph-rag provisioner
    dc up -d arcadedb litellm authentik-postgres authentik-redis authentik-server authentik-worker docker-proxy docker-proxy-write traefik dab dab-write graph-rag provisioner
    osh up -d openshell-gateway openshell-registry
    OPENSHELL_NETWORK=gwnext_backend openshell/scripts/publish-agent.sh gwnext
    for i in $(seq 60); do [ -s instances/admin.json ] && [ -s instances/alice.json ] && [ -s instances/bob.json ] && break; sleep 5; done
    dc up -d gwarestrin gw-alice gw-bob
    ;;
  check)
    docker ps -a --format '{{.Names}}\t{{.Status}}' | sort
    echo "running: $(docker ps -q | wc -l), not running: $(docker ps -aq --filter status=exited --filter status=created | wc -l)"
    ;;
  down) shift; dc down "$@"; osh down "$@" ;;
  *) echo "usage: gwnext.sh up | dc ARGS | osh ARGS | check | down [-v]" >&2; exit 2 ;;
esac
