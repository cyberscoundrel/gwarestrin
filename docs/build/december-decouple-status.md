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
