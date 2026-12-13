# December graph build: status (branch claude/dec-graph)

The contract is docs/build/december.md (tool names, arguments, results, routes, what the app side must do).
Code: graph-rag/src/connections.js holds every December call; wiring in worker-tools.js (worker), server.js
(open_node, search_graph neighbourhood, connector role tools), delegation.js (r: "connector"), routes.js
(/api/connect-passes...), search.js (neighbourhood; its 1-hop hides replaced and higher-homed edges), instances.js
(read_dependencies hides replaced), ingest.js (_filed_at), model/schema.js (RELATES_TO, ConnectPass, properties).
graph-rag starts and prompts no agent and makes no model call for any of it.

## How to test
- `cd graph-rag && node --test test/*.test.js` (unit; the DB file skips itself)
- `graph-rag/test/connections-db.sh` (throwaway ArcadeDB container gwnext-graph-adb-<pid> on 127.0.0.1:24891; 12 tests)
- `E2E_NET=gwnext-graph-e2e graph-rag/e2e/e2e.sh` (replay; containers gwnext-graph-e2e-*; ONLY=december for ours)

## Done and tested
- schema: RELATES_TO (how, dependency, home, by_kind, source, rests_on, pass, replaced_*), ABOUT to a class with
  words, DEPENDS_ON to a class and replaced, ConnectPass, section _filed_at/_text_now/_history/_changed_at
- worker: relate_section (instance or class + words), add_class, relate, replace_relationship, search_notes,
  read_note, list_notes, link_note, update_note (DB tests and e2e)
- file_to_source unregistered for workers, its import gone from worker-tools.js; the brief (pool.js) no longer names it
- open_node; neighbourhood with a bound and a plain cut note; search_graph carries it by default (DB tests and e2e)
- the pass: pass_sections, pass_connect, pass_finish (MCP, role connector); GET /api/connect-passes,
  GET /api/connect-passes/pending, POST /api/connect-passes/:id/finish, POST /api/connect-passes/:id/undo (DB + e2e)
- the audience scenario (e2e/run.mjs) probes the December worker calls: something above the audience answers as
  nothing does

## Changed scenarios
- e2e/scenarios-filing.mjs: six scenarios where a worker wrote a source row (Filed; Proposed and approved; R16;
  I-50; R19; R17) are replaced by one that checks a worker writes to no source. Kept/account, R15, section names,
  handles and the filing-log scenario now Hold where they Filed. I-41 no longer lists file_to_source.

## Replay
- full run before the last fix: 76/78; both failures were in scenarios-december.mjs (bob wrote the ops note
  himself, so he saw it; notes made by SQL had no embedding). Both fixed; ONLY=december 4/4.
- pass_sections and /pending list only notes whose filing is finished (a done review Job covers them, none still open)
- final full run with that change: 78/78 scenarios passed. Earlier at 703f0b4: 78/78. Unit: 409 pass (the 12 DB tests skip there). DB: 12/12.

## Known limits
- (fixed) search_notes matches the whole text of a note: _text_full is stored at ingest; notes filed before this change match only their preview
- the filing code that writes to sources (filing.js fileToSource and its tests) stays, reachable by no worker
