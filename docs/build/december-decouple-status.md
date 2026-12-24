# Decoupling the instance application from graph-rag: status

Branch `claude/dec-app`, stage 1 of 3: done. Built and tested on gwnext only; nothing deployed.

The owner's direction: "there is as little to no functionality in the instance application that is dependent on the graph
rag service mcp ... the two should be decoupled completely on the instance application side, the graph rag service depends
on being able to run agents on the instance itself for the graph rag service to do agentic work on the graph, and that
dependency of the graph rag service on the instance app should remain".

Stage 1 turns the seam around: graph-rag runs its own agents by calling a generic API on the admin's instance.

## The agent-host API (instance, `packages/server/src/http/agent-host.ts`)

All under `/api/agent-host`, all needing `Authorization: Bearer <service token>`:

| call | what |
|---|---|
| `GET /` | the most agents the workspace runs, how many run, its profiles with the model each starts on |
| `GET /agents`, `POST /agents`, `GET /agents/:id` | list; create (id?, name, profileId, model?, instructions, mcpServers with url and headers, tools?, scripting?, allowedHosts?, labels?); one |
| `PUT /agents/:id/setup` | new instructions, servers and credentials for a stopped agent |
| `POST /agents/:id/messages` | send a message (timeoutMs?, repeatLimit?); starts the agent if needed; answers at once |
| `GET /agents/:id/turn?waitMs=` | the latest turn: its final text and how it ended (`done`, `model_unavailable`, `model_error`, `cut_off`, `stopped`, `repeated_call`, `timeout`, `agent_stopped`, `start_failed`, `no_capacity`, `error`) |
| `POST /agents/:id/compact`, `POST /agents/:id/stop`, `DELETE /agents/:id?purge=true` | |

It reaches only agents made through it. An agent's credentials are in `host-spec.json` in its state directory (mode 0600,
outside what the agent can see), never on its record; inside the sandbox they are placeholders, as for every connection.
The workspace's own limits still apply: which tool connections and models are allowed, the most agents at once.

## Decisions

Lead's defaults (from the brief):

- A generic API on the instance; the caller passes the model when it wants another than the profile's; no levels there.
- The pool loop, the role instructions and the role tokens are graph-rag's.
- Only the December roles were carried over (filing worker, discovery, explorer, analyst, connector).
- One instruction set for the filing worker (audit C1, C5).
- The web panels and their proxies stay for now, except those whose other end is gone.

Builder's choices within them:

- **Who may call (B).** The instance has no authentication of its own (the edge does it; anything on the backend network
  can call `/api/*`), so the new routes always ask for a service token. The provisioner makes one
  (`instances/.agent-host-token`, 0600), puts it in the admin workspace's metadata only (`values.agentHost.token`, a
  private path: nothing substitutes it into agent config) and writes it to `graph-rag-config/agent-host-token` for
  graph-rag (the same mode as `token-map.json` beside it, in a 0700 directory). No token in the metadata: every call is
  refused (403). No existing check was changed.
- graph-rag's side is `AGENT_HOST_URL`, `AGENT_HOST_TOKEN_FILE` (or `AGENT_HOST_TOKEN`) and `AGENT_GRAPH_MCP_URL` (graph-rag
  as the agents reach it). No URL: graph-rag starts no agents and its queue waits.
- With an agent host, `POST /api/classes/discovery` (with `outline`), `/api/classes/discovery/:run/explore` and
  `/api/classes/analysis` on graph-rag start the work themselves. Without one they answer the briefs, as before, for the
  evals. The claim, agent, release and finish endpoints stay for the evals and e2e too.
- A turn lost to a restart of the instance goes back to the queue without spending a try; a long job carries on.
- When graph-rag restarts, its agents still running are stopped, filing threads go back to the queue keeping their tries,
  and discovery, exploration and analysis runs it left are marked failed ("graph-rag restarted while it ran").
- A resumed thread whose conversation is gone gets its brief again (from BriefLog), recorded as that agent's read, so its
  writes stay bounded by it. Before, it got only the answer, and nothing was recorded.
- The connecting pass no longer waits for ever on signals meant for the orchestrator that nobody reads.

## The filing worker's one instruction set (F)

- The brief carries each section's whole current text (`sectionText`: updated text, else as filed), not `text_identity`
  (400 characters), and nothing cuts it at 4000 any more.
- The first message says what the standing instructions say: link generously with the linking tools, state relationships,
  update what the note makes out of date, Kept or Held, the account. No orchestrator, no source writes.
- Standing step 8 no longer sends conflicts to the orchestrator: such a piece is held with a question. The `request` tool
  is offered only when the orchestrator runs, so never now. Refusals that said "request a class" say what a worker can do.

What "done" means and the visibility floor are unchanged (stage 2).

## Removed from the instance

- `agents/graph-pool.ts`; `agents/instructions/{worker,discovery,connector,graph-roles,master,handler,liaison}.ts`;
  `GraphRole`, `WorkerLevel` and `graphRole` everywhere; the role branches of `graph-token.ts`; `readTools` in
  `connection-digest.ts` (only the liaison and handlers used it).
- Proxies `/api/graph-worker/threads`, `/discovery`, `/exploration`, `/analysis`, and in the Graph worker panel: starting
  and following discovery, exploration and class analysis, the list of recent threads, the orchestrator switch.

**Until stage 3 an admin has no button for discovery, exploration or class analysis**: they start over graph-rag's own HTTP.

## Dead in graph-rag, for a later removal

The switch `pool.master` is forced off whatever is stored or sent (`worker-pool.js withoutMaster`), so nothing reaches:
`orchestrator.js`, `master-tools.js` (its tools, batches, signals, handlers and liaison), the November discovery parts,
`requestOrchestrator`/`answerRequest`/`kickBack` in `filing.js`, `signalsMessage`/`handlerBrief`/`firstJob`'s intake in
`pool.js`, the `master`, `handler` and `liaison` tokens without a discovery claim in `delegation.js`, and the signals and
handlers routes. Notes left in the orchestrator's intake become ordinary filing threads at the next start.
`eval/driver/run.mjs` turns the orchestrator on, so it can't run its November setup against this build.

## What a deploy needs

1. Rebuild provisioner, graph-rag and the app together. The provisioner issues the token at its start; graph-rag reads the
   file at each call, so the order doesn't matter.
2. Nothing in `.env` (compose defaults: `http://gwarestrin:3000`, `/app/config/agent-host-token`). `AGENT_HOST_URL=` set
   empty keeps graph-rag from starting agents.
3. Re-save the Graph worker profile once: that pushes the profile's id, connecting-pass settings and level models to
   graph-rag. Until then graph-rag finds the profile by its name, runs the pass hourly, and uses the profile's own model.
4. Old worker, orchestrator, handler and liaison agents stay in the admin's list as ordinary agents under the Graph worker
   profile (still held to its tools; their tokens no longer carry a role) and are no longer deleted after keepDays: delete
   them by hand. A new agent whose name one of them holds gets a suffix.

## For the owner, or stage 2

- A filing worker that ends with sections it left without an entry still sends a request to the orchestrator
  (`kickBack`, R15), and nobody answers it now. Before this change it was the same whenever the orchestrator was off.
- An MCP connection's `bearerTokenEnv` on the instance can name any variable in the server's environment (existing). The
  agent-host token is therefore in the metadata, not in the environment.
- The seeded instance "Orchestrator" (`model/classes.js`) is still mirrored into the graph.
- Agent tokens carry no expiry (existing); those of hosted agents now lie in the admin instance's state directory
  (`host-spec.json`) until the agent is deleted.

## Still graph-aware in the instance

Stage 2 and 3 material: `graph-token.ts` (chat tokens), `record-gate.ts` and the on-record parts of `manager.ts`,
`condenser.ts`, `instructions/chat.ts`, `http/knowledge.ts` (proxies: positions, grants, requests, held questions, policy,
worker pool settings, questions, proposals, handlers, survey, passes, class tree and homes, pruned), `http/graph-queue.ts`,
`analyze/engines.ts` and `lexical.ts` (briefings), the `graphWorker` profile settings and the restrictions they carry
(`profiles.ts`, `http/agents.ts`, `scaffold.ts`, `manager.ts`, shared `api-types.ts`), `GWARESTRIN_GRAPH_TOKEN`, the
`graph-context` extension; web: `GraphWorkerPanel`, `GraphQueuePanel`, `GrantsPanel`, `RecordToggle`, `OrgSettingsPanel`,
`ProfileEditor`, `ContextPanel`, `AgentHeader`, `NewChat`, `tool-renderers.ts`, `api.ts`.

## Tests

graph-rag 471 pass, 0 fail, 23 skipped (450/0/23 before); server 189 pass (214 before); web 7; provisioner 6; type checks clean.
Vitest sometimes also reports one unhandled `write EPIPE` from a helper in `test/openshell-fs.test.ts`; it did before too.

- Server, removed with the code they tested: `graph-pool`, `connect-pass`, `discovery-routes`, `worker-instructions`; the role
  parts of `graph-token`, `graph-worker-tools` and `condenser`. Added: `agent-host.test.ts`. What they checked of the pool,
  instructions and tokens is now in graph-rag's `runner`, `agent-host` and `instructions` tests.
- graph-rag, rewritten: the brief's sources and wording (`pool.test.js`) and two refusal texts (`filing.test.js`), because the
  first message no longer names the orchestrator or source writes. Added: a brief carries a section's whole current text.

## Proof on gwnext (2026-12-23 evening host time, GLM 5.3 flash, empty graph, invented note)

Evidence in the worktree's `.gwnext/logs/dcp1/` (gitignored).

- **Filing**: alice (not an admin) put a 955-character note on record; admin approved it; graph-rag started agent `ca3c073a`
  on the admin's instance, sent a brief of 3479 characters with the whole note (its preview is 400), and the thread ended
  done: 7 instances, 6 relationships, 7 pieces Kept. `brief-sent.txt`, `session-ca3c073a.jsonl`, `graph-rag-1.log`.
- **Class analysis** `an-20261224010217-xa2s`: done, two classes added. `analysis.json`.
- **Discovery** `run-20261224010900-k8mq`: done, 15 classes; exploration of 17 classes, 16 done, one ("Finished Part") failed:
  the model repeated one call and was stopped after three nudges. `discovery.json`.
- **Restart**: graph-rag restarted during a second try at that class: its agent was stopped on the instance and the class
  marked failed with the reason. It was not explored again.
- **Connecting pass**: failed at first (an agent from before held its name; fixed), then ran by itself, 1 note visited,
  1 connection added. `graph-rag-2.log`.
- Not tried live: a resumed thread, models and limits per level, a model outage, the instance restarting during a turn, a full
  workspace. Unit tests cover them.

# Stage 2: no questions or cards, one way to put a note on the graph

Built and tested on gwnext only; nothing deployed. Where this section and stage 1's text above differ, this one holds.

## The owner's words it implements

- 2026-12-23: "there should no longer be special functionality for questions or cards for that matter, a calling agent should be able to know it can call a worker to put a note on the graph if information it needs is not available in the graph or in external data sources if it asks the user if it should ask others, and other instances on that graph will pick up on that note at some later time that is a different mechanism to polish later". How other instances pick a note up was not designed or built.
- 2026-12: "all that matters on immediate ingestion is that the new or existing node gets relationships to the proper classes and instances that exist in the current structure ... and then respond with what was created to the caller".
- 2026-12-14: "Linking workers should run admin for full link".
- 2026-12-10: "the workers should not write to data sources"; "you want the graph to be as interconnected as possible".
- 2026-12-23: the instance application must end with no functionality that depends on the graph service, "like cards and data structures specifically for the graph rag mcp".

## For the owner

1. **The build on port 3000 (c7f7163) has a leak that this branch fixes.** `open_node` on an instance returned the first line
   (up to 180 characters) of up to five notes about it, whatever the reader's position. Fixed in 758d7b8. Seen in the code
   and by a test here; not tried against the running application.
2. **A thing first named in a higher note stays hidden from people below, even when they name it themselves.** On gwnext the
   admin's note made the instance "Ferrowick mill"; bob's own notes about that mill are linked to it, but bob sees neither
   the instance nor those links, and `about_thing "Ferrowick mill"` tells him nothing is known (search does find his notes).
   One chat agent answered that nothing was known about the mill for this reason. `LINKS_WIDEN=on` makes such a thing
   visible to the lower note's readers; it is off, because it also shows them that thing's name as the higher note wrote it.
3. **Confirming a share an agent proposed.** The chat card is gone, so the person says yes or no under Shared access
   ("Proposed by your agents"). Nothing about who may confirm changed. This is one more panel in the instance that knows the
   graph (stage 3).
4. **The worker's own words often don't reach the caller.** They are returned only when the worker read nothing the note's
   readers can't see. So a person below the top often isn't told what was unclear; the admin sees it on the job.
5. **An empty turn counts as done.** One thread of the last five ended in the middle ("Let me read the relevant earlier
   notes.") and wrote nothing. By the definition of done below it is done, and the caller is told nothing was created.
   Telling such a turn once to carry on would catch it. Not built.

## Lead's defaults (the lead's choices, not the owner's words)

- A worker that can't tell which record a piece means files the note anyway, links what it is sure of, and says what is
  unclear in its report. It asks nobody.
- `file_note` returns at once with a reference; `note_result` gives the result later.
- In place of the on-record switch, the chat instructions tell the agent to record only what the person asks it to keep or
  agrees to when asked.
- A thread is done when its turn ends normally; its result is collected from its writes.
- A link is seen by exactly those who see both its ends; the leak protection sits on what a worker writes.

## The new tools (graph-rag, for chat agents)

- `file_note {note, title?, valid_until?}` returns `{reference, status, title, seen_from, note}`. The note lands at the
  writer's own position. Queued writers go through the approval queue as before. The same words from the same person are the
  same note.
- `note_result {reference}` returns `{reference, title, seen_from, status, instances_created, classes_added, linked_to,
  relationships, earlier_notes_linked, earlier_notes_changed, worker_said?, note?}`, only the lists that hold something, and
  only what the asker sees now. Only for the person who recorded the note and their agents.

## Done, and the result

`finishThread`: a normal end is done; a failure is tried again and has failed after three. Each write function records what it
wrote (`JobWrite`), and the job keeps the list (`Job.result`). `keep_piece`, `hold_piece`, `give_account`, `request` and
`state_dependency` are gone. Builder's choice: a thread stopped for repeating one call tries again with a new agent, because
its three tries went on in one conversation and all looped.

## Links and the write guard (workers graph-rag starts; chat agents keep their rule)

- A link's home comes from its two ends. A relationship between two instances is also hidden from whoever can't see the note
  that states it (builder's choice: its words are that note's). This is narrower than "exactly those who see both ends".
- `update_note` is refused only when a reader of the earlier note can't see this one, or by the guard.
- `write-guard.js` (was `question-guard.js`) refuses text that carries names, numbers, codes, dates or titles the worker found
  above the readers. It matches values, not meaning: a paraphrase passes, in a relationship's words for example.
- Found live and fixed: the worker's words told bob the title and subject of a hidden note. The check on who may see a note
  had raised his note to the top, and the title was ordinary words. Hence point 4 above.
- Not guarded, as before: the words of the connecting pass. Its links are homed by their ends.
- As before: a relationship replaced from a higher note disappears for lower readers; moving an instance to a deeper class
  can narrow who sees its class; an agent placed low still reads everything its own person wrote; `schema_graph` tells
  anyone the total number of records per type.

## Removed

- graph-rag: `needs`, `requests`, `record-state`, `record-tools`, `orchestrator`, `master-tools`, `question-guard`; the tools
  `request_access`, `held_questions`, `answer_held_question`, `record_document`, `record_file`, `upsert_entities`,
  `ingest_document`; the worker tools named above; `/api/requests*`, `/api/filing/held*`, `/api/worker/questions*`,
  `/api/worker/signals*`, `/api/worker/handlers*`, `/api/thread-record`.
- Instance: `record-gate.ts`, `condenser.ts`, the on-record parts of `manager.ts`, `store.ts`, `ws/connection.ts`,
  `openshell-agent.ts` and `files.ts` (an upload is no longer recorded by itself), `/api/agents/:id/record`, the proxies for
  requests, held questions, worker questions and handlers, `RecordToggle`, `request-card`, `share-card`, "Asked of you",
  "Questions about your records", their count in the rail, the questions, orchestrator and "sort first" parts of the Graph
  worker panel, `ThreadRecordState`, `SetThreadRecordInput`, `WsThreadRecord`.

Choosing the position a conversation was recorded under went with the switch: a note is at the writer's own position.

## What a deploy to a live database leaves behind

Nothing is deleted. Unread from then on: `need` entries and their NEAR/ALSO edges, `WorkerQuestion`, `WorkerRequest`,
`ThreadRecord`, `Signal`, `WorkBatch` rows, `threads` in `agents.json`, `on-record.md` files, the orchestrator's pool settings.

- Open questions and requests are never answered. Shares already given for a request stay until their end date.
- Threads waiting on a question become done within about ten minutes. `FilingEntry` stays readable (log and undo).
- Old `FilingRead` rows count as lost memory: a thread going on from before may write only the note's own names and numbers.
- Links homed too high by earlier workers stay hidden; nothing re-homes them.
- graph-rag, the app and the agent image must go together: the chat instructions name the new tools.

Tried on gwnext: the build started on stage 1's data with a `need`, a `WorkerQuestion`, a `WorkerRequest`, a `ThreadRecord` and
a waiting job planted; the job became done, and a search didn't show the `need`.

## What in `packages/` still knows about the graph (stage 3)

Server: `http/knowledge.ts` (positions, grants and proposed shares, policy, worker settings, survey, proposals, passes, classes
and homes, pruned, entities), `http/graph-queue.ts`, `http/agents.ts`, `agents/instructions/chat.ts`, `standing-instructions.ts`,
`graph-token.ts`, `profiles.ts`, `scaffold.ts`, `manager.ts`, `analyze/engines.ts` and `lexical.ts`, `runtime/openshell-agent.ts`,
`index.ts`; `shared/src/api-types.ts` (`graphWorker`); the `graph-context` extension; web: `GrantsPanel`, `GraphQueuePanel`,
`GraphWorkerPanel`, `OrgSettingsPanel`, `ProfileEditor`, `AgentRail`, `AgentHeader`, `NewChat`, `ContextPanel`, `lib/api.ts`.

## Tests

graph-rag 402 pass, 0 fail, 31 skipped (471/0/23 before); the skipped ones need a database and were run on one: visibility 8,
connections 13, analysis 5, all pass. `class-homes.db` fails 4 of 5, the same 4 as at fe51ea8; not touched. Server 171 (189),
web 5 (7), provisioner 6; type checks clean. Gone with their code: `needs`, `ingest-tool`, `question-guard`, `record-gate`,
`condenser`, `held-questions`. New: `note-tools`, `write-guard`, `visibility.db`, `chat-instructions`.

## Proof on gwnext (GLM 5.3 flash, emptied graph, invented notes), `.gwnext/logs/dcp2/`

1. Two positions: `p1-*.txt`. Bob's token gets no trace of the admin's note or its figure, before or after the connecting pass.
   The admin sees both notes joined through the mill; **no worker made a direct link between the two notes**.
2. Asking others: `p2-*.txt`. The agent looked, asked, filed the question on a yes, and later listed what was created. Bob's and
   alice's tokens find it by search. Their own chat agents were not driven: reaching their instances was not permitted to the
   builder, so the chat agents ran on the admin's instance under a profile placed at the Production floor.
3. Five notes: three sets. The first ended 5 of 5 done and showed the leak above; the second 4 of 5 (one looped); the third, after
   both fixes, 5 of 5 done, one of them empty (`p3.txt`, `p3-results.txt`, `p3-writes-per-note.txt`). The guard refused nothing
   live; its refusals are shown by tests only. `bob-sweep.txt`: 65 calls as bob; the one hit is the result stored by the first
   set, before the fix.
4. No switch: `p4-no-switch.txt`; asked to keep it: `p4-asked.txt`; not asked: `p4-not-asked.txt` (it offered, and recorded nothing).

Proposing, listing and declining a share: `share.txt`. The confirm button and the panels were not opened in a browser.

## Left over

`graph-rag/src/MAP.md`, `graph-rag/e2e`, `graph-rag/eval`, `scripts/embed-probe.mjs`, `scripts/make-records.mjs` and a comment in
`docker-compose.yml` still name removed tools. The e2e scenarios for the condenser and records can't run against this build.
The required search finds one line in `packages/`: the English word "held" in `web/UX-AUDIT.md`.
