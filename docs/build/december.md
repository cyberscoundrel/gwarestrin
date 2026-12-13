# December: the graph-rag calls (tool table for the app side)

Branch `claude/dec-graph`. This file is the contract the app side writes agent instructions from. graph-rag only
exposes tools, reads and routes: it never starts, runs or prompts a worker or the connecting pass, and makes no model
call for filing, linking, updating or the pass. The workers are the November filing workers on the admin instance
(role `worker`); the pass is an agent the app runs (role `connector`, below).

Words: a **note** is a section (an `Entity` with `_kind = 'section'`, id `#12:3`). An **instance** is an `Entity` with
`_kind = 'thing'` (id `#14:0`). A **class** is named by its name. A **connection** is any of the edges below.
"This note" is one of the worker's own sections, named as today by its short id from the brief (`s1`, `s2` ...).
All MCP tool names get the server prefix the app adds (`graph-rag_...`).

## Schema (model/schema.js)

| edge | from -> to | properties |
|---|---|---|
| `ABOUT` | section -> instance **or class** | `role`, `words` (the note's own words for the kind, class links only), `at` |
| `RELATES_TO` (new) | any of instance, class, section -> any of instance, class, section (never class -> class, never a node to itself) | `how` (a few words, reads "a how b"), `dependency` (`none`, `a depends on b`, `b depends on a`), `home`, `by_kind` (`worker` or `pass`), `stated_by` (user), `source` (the section that states it), `rests_on` (LIST of section ids; a pass connection's), `pass` (pass id), `at`, `replaced_by` (edge id), `replaced_in` (section id), `replaced_at` |
| `DEPENDS_ON` | instance **or class** -> instance or class | as before, plus `relation` (the RELATES_TO it came with), `replaced_by`, `replaced_at` |

A relationship stated with a dependency is one `RELATES_TO` plus one `DEPENDS_ON` (dependent -> what it depends on),
so `read_dependencies` keeps working. A replaced edge stays as history and is never returned as current.

Section properties added: `_text_now` (the current text after an update; absent = the text as filed), `_history`
(JSON list of `{ text, changed_by, at }`, oldest first: every earlier version and the note that caused the change),
`_changed_at`, `_filed_at` and `_text_full` (the whole text as filed; both set at ingest).

New document type `ConnectPass`: `id`, `agent`, `status` (`open` | `finished` | `undone`), `started_at`,
`finished_at`, `since` (the start of the last finished pass), `added` (count).

## Who sees what (unchanged rules, applied to the new paths)

- Every new read goes through the November filter: a worker reads as its record's audience, a person or chat agent
  by its positions and grants, the orchestrator and the pass as the root.
- A connection is shown only to someone who sees both ends and the connection's own home.
- A new connection's home is the strictest (highest) of: its class and section ends' homes, the section that states
  it, and the sections it rests on; a worker's is also floored by what it read (instances.js `linkHome`, R11.13).
  Instance ends are checked at read time (an instance is seen wherever a section about it is).
- `update_note` is refused when the earlier note is seen more widely than this note (the new text would carry this
  note's content to people who cannot see it). Link with `link_note` instead.

## Worker tools (role `worker`, a filing job)

Kept as they were: `resolve_name`, `find_rows`, `describe_source` (reads only), `hold_piece`, `keep_piece`,
`create_instance`, `section_key`, `state_dependency`, `request`, `give_account`, `search_graph`, `read_document`,
`about_thing`, `list_classes`, `read_dependencies`.

**Removed from the worker: `file_to_source`** (the user: "the workers should not write to data sources"). The code
stays for nothing; no worker identity can reach a source write (`fileToSource` refuses a worker even if called).
A piece a source should hold is now Held or Kept by the worker, never Filed or Proposed by it.

| tool | arguments | result |
|---|---|---|
| `relate_section` (extended) | `section`; `instance` (id) **or** `class` (name); `words` (optional, class only: the note's own words for the kind); `role` | `{ section, instance }` or `{ section, class, words }` |
| `add_class` | `section`, `instance` (id), `class` (name) | `{ instance, classes, moved_down_from? }`. A class below one it already has moves it down (the old INSTANCE_OF edge goes); a class above one it has is refused as already implied. |
| `relate` | `section`; `a`, `b`: an instance id, a class name, or `"this note"`; `how` (1 to 80 chars, reads "a how b"); `dependency`: `none` \| `a depends on b` \| `b depends on a` (refused with a note end) | `{ relationship: "#45:0", a, b, how, dependency }`. Also relates the section to each instance end (ABOUT). Refused: class to class, a node to itself, the same two already related in this note. |
| `replace_relationship` | `section`; `relationship` (edge id from `open_node`); `a`, `b`, `how`, `dependency` as in `relate` | `{ replaced, by }`: the new one stands, the old one is kept, marked replaced |
| `search_notes` | `text` | `{ notes: [{ note, day, title, first_line }] }`, up to 10, notes the audience sees, word match, newest first among equals; this record's own sections left out |
| `read_note` | `note` (id) | `{ note, day, title, text (current), changed: n?, linked_to: [...], connections: [{ id, reads }] }` |
| `list_notes` | `instance` (id) | `{ instance, name, notes: [{ note, day, title, text, changed? }] }`, newest first |
| `link_note` | `section`; `note` (an earlier note's id); `how` | `{ relationship }`: a RELATES_TO from this note to that one |
| `update_note` | `section`; `note` (an earlier note's id); `text` (its whole new text, at most 4000 chars) | `{ note, previous_kept: true, linked: relationship }`. The old text goes into `_history` with this note's id; a RELATES_TO "changes" links this note to it. |
| `open_node` | `node`: an instance id, a class name or a note id | see below; also given to every reader |

## Reads for everyone (workers, chat agents, orchestrator, pass)

`search_graph` (existing) now also returns
`neighbourhood: { nodes: [...], connections: [...], cut?: "..." }`: everything within two current connections of
the first five results, without class membership (INSTANCE_OF) or subclass edges. Connections walked: ABOUT,
RELATES_TO, DEPENDS_ON, current only. Each node: `{ id, kind (note | instance | class), distance, ... }`, a note with
its current `text`, an instance with `names`, `classes` and `stands_for` (its source row keys), a class with its
description. Each connection: `{ id, a, b, reads: "<a> how <b>", dependency? }`. New arguments:
`neighbourhood` (boolean, default true), `max_nodes` (default 80, at most 300). When the bound cuts it, `cut` says so
plainly, with how many nodes were left out.

`open_node` `{ node }`: one node with all its current connections (ids and words), and
- a note: its current text, day, title, `changed` (how many times), and the notes it changed or was changed by;
- an instance: names, classes, `stands_for` (the source row keys the graph holds for it), the five most recent notes;
- a class: parents, description, how many instances.

## The connecting pass (role `connector`)

The app runs the agent; graph-rag only offers the calls. Token: the delegation token with `r: "connector"`, signed by
a root tenant as for `master`. It sees as the root (the orchestrator's sight), has no source tools and no write
capability other than these calls.

| tool | arguments | result |
|---|---|---|
| `pass_sections` | `limit` (default 50, at most 200); `offset` | Opens a pass for this agent if none is open. `{ pass, since, sections: [{ note, day, title, text }], total, next_offset? }`: the notes filed or changed since the last finished pass started, **whose filing is finished**: a filing job (Job, kind review) covering the note is done and none covering it is pending, running or waiting. |
| `pass_connect` | `a`, `b`: an instance id, a class name or a note id; `how` (1 to 80 chars); `notes`: the ids of the notes it rests on (at least one) | `{ connection }`. A RELATES_TO marked `by_kind: "pass"`, with `pass` and `rests_on`; refused when the two are already connected, class to class, or a node to itself. |
| `pass_finish` | none | `{ pass, added }`: the pass is finished; the next pass lists from its start. |

Also given to the pass: `search_graph`, `open_node`, `search_notes` (as the root).

HTTP (root person, the admin token; the app's pool uses these):
- `GET /api/connect-passes/pending` (optional `?limit=`, default 500): `{ since, sections: [{ note, day, title }] }`, the notes
  a new pass would list (filed or changed since the last finished pass started, and their filing finished, as for
  `pass_sections`). Opens nothing.
- `POST /api/connect-passes/:id/finish`: finishes an open pass by id (the id `pass_sections` returned to the agent).
  `{ pass, added, finished: true }`. Refused when the pass is not open. Same effect as the agent's `pass_finish`.
- `GET /api/connect-passes`: the passes with their counts (`id, agent, status, started_at, finished_at, since, added`).
- `POST /api/connect-passes/:id/undo`: takes out every connection that pass added (`:id` = `all` for every pass). `{ removed }`.

## What the app side must do

- Mint `r: "connector"` tokens (signed as for `master`) for the pass agent and run it; graph-rag runs no agent. The
  pool can ask `GET /api/connect-passes/pending` whether there is anything to do, give the agent the ids, and close
  the pass with `POST /api/connect-passes/:id/finish` (or let the agent call `pass_finish`).
- Rewrite the worker's instructions (packages/server ... instructions/worker.ts): no `file_to_source`; a piece a
  source should hold is Held (`hold_piece`, a question to the recorder) or Kept; the new linking, relationship,
  earlier-note and updating calls above. The brief graph-rag composes (pool.js `taskBrief`) now says "You never write
  to a data source" in place of the file_to_source sentence; nothing else in it changed. It still lists what each
  source takes (updates, new rows): that is information, not an invitation.
- Every `search_graph` now carries the neighbourhood by default (median a few kB, bounded at 80 nodes). An agent that
  should not get it can pass `neighbourhood: false`.
- The orchestrator (`r: "master"`) does not get the pass's calls.

## Built where, and limits

- Code: `graph-rag/src/connections.js`; wiring in `worker-tools.js`, `server.js`, `delegation.js`, `routes.js`,
  `search.js`; `instances.js` (read_dependencies hides a replaced dependency); `ingest.js` (`_filed_at`).
- `search_notes` matches words anywhere in a note: its whole text as filed (`_text_full`, stored at ingest) or its
  changed text. Notes filed before this build have no `_text_full` and match on their 400-character preview only.
- `update_note` takes the text whole (at most 4000 characters) and re-embeds it; if the embedding route is out it is
  embedded later by the sweep.
- A connection with an instance end takes no home from the instance; whether the reader sees the instance is checked
  when it is read, as for DEPENDS_ON.
