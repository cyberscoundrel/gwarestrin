# December graph build: status (branch claude/dec-graph)

The contract is docs/build/december.md. Code: graph-rag/src/connections.js (all December calls), wired in
worker-tools.js (worker), server.js (open_node, search_graph neighbourhood, connector role tools), delegation.js
(r: "connector"), routes.js (/api/connect-passes), search.js (neighbourhood; 1-hop hides replaced and higher-homed
edges), instances.js (readDependencies hides replaced), ingest.js (_filed_at), model/schema.js (RELATES_TO etc.).

Tests: `node --test test/*.test.js` (unit, no DB); `test/connections-db.sh` (starts a throwaway ArcadeDB container
gwnext-graph-adb-<pid> on 127.0.0.1:24891, runs test/connections.db.test.js, removes it).

## Done and tested
- schema: RELATES_TO, ABOUT to a class with words, DEPENDS_ON to a class and replaced, ConnectPass, section props
- worker: relate_section (instance or class + words), add_class, relate, replace_relationship, search_notes,
  read_note, list_notes, link_note, update_note (DB-tested)
- file_to_source unregistered for workers; brief text in pool.js no longer names it (unit-tested)
- open_node, neighbourhood (bound, cut note), search_graph neighbourhood (DB-tested)
- pass: pass_sections, pass_connect, pass_finish, undoPass (DB-tested); the HTTP routes are not yet run

## In progress
- e2e replay harness (graph-rag/e2e/e2e.sh): scenarios that make a worker call file_to_source must change

## Known broken / limits
- search_notes matches on the stored preview (text_identity, 400 chars) and the updated text, not the full text
