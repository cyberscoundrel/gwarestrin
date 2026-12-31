# The decoupled build on port 3000: deploy of 2026-12-28 (UTC)

Branch `claude/dec-app` at `46ab7cd` onto `~/gwarestrin`, which ran `f224c2e`. Evidence: `.gwnext/live/deploy-20261228/`
(not in git). This part was written before anything was changed.

## Going back (written before the deploy; not rehearsed)

    cd ~/gwarestrin
    S=~/gw-dev/.claude/worktrees/dec-app/.gwnext/live/deploy-20261228
    git checkout --detach f224c2e          # traefik/dynamic/tenants.yml keeps its local change
    docker tag gwarestrin:predeploy-20261228 gwarestrin:local
    docker tag gwarestrin-graph-rag:predeploy-20261228 gwarestrin-graph-rag:latest
    docker tag gwarestrin-provisioner:predeploy-20261228 gwarestrin-provisioner:latest
    docker tag gwarestrin-agent:predeploy-20261228 gwarestrin-agent:dec
    # the agent image the sandboxes are made from, in the registry (the old one was kept under its own tag)
    docker run --rm --network gwarestrin_backend -v "$PWD/openshell/pki/ca.crt:/ca.crt:ro" -e SSL_CERT_FILE=/ca.crt gcr.io/go-containerregistry/crane:latest copy registry:5443/gwarestrin-agent:dec-predeploy-20261228 registry:5443/gwarestrin-agent:dec
    rm -f graph-rag-config/profile-placements.import.json
    # the profiles as they were: the new app drops the Graph worker profile's own settings when it saves
    docker cp $S/state/admin.profiles.json gwarestrin-gwarestrin-1:/var/lib/gwarestrin/profiles.json
    docker compose up -d --no-deps --no-build provisioner graph-rag gwarestrin gw-alice gw-bob
    # after the old provisioner runs, so nothing writes them again
    cp -p $S/traefik-dynamic/tenants.yml $S/traefik-dynamic/authentik.yml traefik/dynamic/
    rm -f traefik/dynamic/graph-pages.yml
    curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3000/api/health

The old provisioner writes each workspace's old-style graph token back into its metadata within its first pass. The orchestrator
switch was on before and the new build stores it off: turn it on again in the Graph worker panel. New keys in
`token-map.json`, the two new files under `instances/`, and new database types stay, unused.

## Before and after

| | before | after |
|---|---|---|
| commit in `~/gwarestrin` | `f224c2e` detached | `46ab7cd` detached (`traefik/dynamic/tenants.yml` keeps its local change, same checksum) |
| gwarestrin, gw-alice, gw-bob | `gwarestrin:local` 0e5df698526a | 25b7086244d5 |
| graph-rag | 689339a0c7ae | c2dd641564a9 |
| provisioner | 01e24797fed0 | 4ca896629130 |
| agent image, registry tag `dec` | sha256:066b5f5454c1 (kept as `dec-predeploy-20261228`) | sha256:5c73d097206e |

All old images are tagged `predeploy-20261228`. The other 53 of 58 containers have the same id and start time as before.
`.env` was not opened or edited; no variable was needed (filtered comparison of both commits' services: five new graph-rag
variables, two new labels, all with defaults).

## Steps (UTC)

- 04:24 before-state: no agent running on any instance, no job open. 04:26:55 images tagged, 04:26:57 placements and checkout.
- **Placements: none.** All 6 profiles (admin 4, alice 1, bob 1) had no positions, so the import file is `[]`.
- 04:27:05-04:28:15 built. 04:28:29 agent image published. 04:28:34 provisioner started; it issued the agent-host token, the
  pages secret and a signing key for admin, alice, bob and test, and wrote `graph-pages.yml`.
- 04:29:03 the other four started together, all healthy by 04:29:16.
- 04:30:27 pool settings saved through the admin's page route: as before (on, `ux-graph-worker`, `glm-5.3-flash`, size 4, 5000 a day,
  60 minutes, 14 days, connecting pass hourly, GLM at all levels, at most 2 at level 1). The orchestrator was on before and is gone.

## Verified (invented notes only)

- The door (`b6-door.txt`): `/graph/` without a session is sent to the sign-in, also with a forged name and secret (it was a 302
  before the deploy too, from the workspace's own route); 8001 without or with a wrong secret 401, not published; 8000 ignores the
  name header; alice and bob get 403 on the worker and approval routes; an agent credential of the admin gets 403 on approve,
  worker settings and policy, 401 on 8001. Traefik reaches 8001 and logged no error.
- Filing (`runs/`, `jobs.txt`): one GLM chat agent each for admin, alice and bob used `file_note`. The two queued notes were approved
  as admin at 04:31:28. Three workers that graph-rag started on the admin's instance filed them, done 04:31:56, 04:32:13 and
  04:32:26 (about 54, 44 and 54 s from job to done). Each chat agent then read `note_result`: filed.
- Who sees what (`c2-see.txt`): admin all three notes, alice hers and bob's, bob only his. Leak check: 0 notes bob can't open.
- Unchanged (`c2-compare.txt`): classes admin 36, alice 29, bob 26; all 36 class homes. Three notes and three instances were added.
- An earlier `e2e-test` note was answered correctly by the admin's chat agent (`c4.txt`).
- The connecting pass ran by itself at 04:38: 3 notes visited, 1 connection added.

## Left behind

- The notes `deploy-test 20261228 admin`, `alice`, `bob`, with one instance each and the one connection.
- On the admin instance: the 3 worker agents that filed them and the new connecting-pass agent (graph-rag deletes its own finished
  workers after 14 days), and 61 old ones to delete by hand: 30 workers, 24 explorers, 2 discovery, 1 each of orchestrator,
  handler, liaison, analyst and connecting pass.
- 2 approvals waiting since 2026-12-14, not touched. 20 old held questions, no longer shown anywhere.
- New database types `JobWrite` and `ProfilePlacement`.

## What gw-test lost

`gw-test` (user "test", an app build from October) uses this graph-rag. Its container was not touched, but the provisioner rewrites
`instances/test.json` for every workspace, and gw-test applied it at 04:28:53: the graph token that build reads is no longer in it. Read
in its code, not tried: its agents reach graph-rag without a credential and are refused, and its graph panels no longer work.
SQL and its other features don't use that token. `test.gw.home/graph` now also leads to the graph pages. Going back restores the token.

## Not verified

- No real sign-in through authentik, so nobody has opened `/graph/` through the proxy after signing in; pages were not seen in a browser.
- Placements on this stack: no profile has one, so the placed-profile check was not run.
- An agent made before this deploy, started again. Its sandbox must be made anew from the new image; the app does that when the old
  microVM is gone, and none was running on the gateway, but none was started to see.
- Discovery, exploration, class analysis, confirming a share, a policy change and a resumed thread were not tried here.
- Going back was not rehearsed.
