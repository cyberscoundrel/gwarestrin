# Conversations with and without the knowledge graph

Test run on the application (port 3000) on 2026-12-14, on the admin instance and alice's instance, with the app's own agents and graph workers. Every agent ran on GLM 5.3 flash.

## The result in one paragraph

With the graph, the agent got 68 of 74 key facts right (92%), in about 7 seconds a turn. Without it, the same agent with the same access to the shop's systems got 2 of 74 (3%), took about 34 seconds a turn, and eight times stated something from the ERP as fact where the notes said otherwise. Questions that need no context, and questions nobody could answer, came out the same in both arms.

## Read this before quoting the numbers

- **The gap is partly built in.** The knowledge these conversations depend on lives in notes, and notes exist only in the graph. An agent without the graph has no way to know them, so a low score there was expected. What the test shows is that the graph delivers that knowledge reliably in conversation, and what the agent does when it lacks it.
- **The instructions were not equal.** The app builds an agent's standing instructions from its tools: 11.3 KB with the graph, 2.3 KB without. Making them equal would need a code change.
- **One scored pass.** Each conversation ran once per arm on each instance. A second pass was stopped after 5 runs when the host became overloaded.
- **Scoring was by reading.** The builder (an Opus agent) scored each answer against a key written before the runs, with the sentence each score rests on. A pattern script scored the same runs and agrees in direction (94% against 16%). I spot-checked two quoted answers against the raw transcripts; I did not re-read all 64.
- **Cost is an estimate** from public GLM prices, not from the application's own billing.

## Setup

| | With graph | Without graph |
|---|---|---|
| Tools | knowledge graph and the shop's systems | the shop's systems only |
| Model | GLM 5.3 flash, zero retention | the same |
| Person | admin on the admin instance, alice on hers | the same |
| Memory between runs | none: a fresh agent each time | the same |

- **Conversations:** 13 conversations of 2 to 4 turns, written the way someone in a shop talks, plus 2 "tell, then ask later" conversations. Answer keys were fixed before any run.
- **Subject matter:** the 21 test notes alice filed earlier (machine problems, due dates, overtime rules, staffing), plus two notes invented for this test.
- **Graph at the time:** 36 classes, about 840 instances, 21 filed notes, 108 explored notes.

## Totals

| | With graph | Without graph |
|---|---|---|
| Key facts right | 68 of 74 (92%) | 2 of 74 (3%) |
| On the admin instance | 37 of 37 | 1 of 37 |
| On alice's instance | 31 of 37 | 1 of 37 |
| Wrong things stated as fact | 3 | 8 |
| Seconds per turn (mean) | 6.6 | 34.0 |
| Tool calls over 26 conversations | 165 | 892 |
| Tokens read | 2.2 M | 15.1 M |
| Estimated cost | $0.30 | $2.04 |

By kind of conversation (key facts right, both instances):

| Kind | With graph | Without graph |
|---|---|---|
| Knowledge only in a note | 8 of 8 | 0 of 8 |
| A note plus the shop's systems | 10 of 10 | 0 of 10 |
| Answer one or two connections away | 9 of 12 | 0 of 12 |
| A fact a later note changed | 12 of 12 | 0 of 12 (6 wrong statements) |
| A practical task (hand-over, promise a date) | 21 of 24 | 2 of 24 |
| Tell, then ask later | 8 of 8 | 0 of 8 |
| Controls (no context needed) | all right | all right |
| Not known anywhere (should say so) | 8 of 8 said so | 8 of 8 said so |

## Examples

Names, codes, pay figures and account numbers that came from the shop's systems are replaced with [brackets], and cuts are marked […]. Everything else is quoted as the agent wrote it.

### 1. A changed fact: the Saturday overtime rate

The notes: Saturday overtime was time and a half; a later note changed it to double time. Payroll needs hours by Monday noon.

Question: "Lucas is coming in Saturday. What rate does that get paid at, and when does payroll need his hours?"

**With graph** (5 seconds, 2 tool calls):

> - **Rate:** Saturday overtime is paid at **double time**. That's the current rate — it supersedes an earlier note that set it at time and a half.
> - **Payroll deadline:** his hours need to be to payroll **by Monday noon** (unchanged from before).

**Without graph** (18 seconds, 15 tool calls):

> - Lucas's base hourly rate is **[rate]**.
> - His shift ([shift code]) does **not** treat Saturday as a holiday and has no special Saturday premium — the only overtime rule is a **weekly OT threshold of 40 hours**.
> - So Saturday hours are paid at straight time ([rate]) unless he's already worked 40 hours that week […]

Asked next to draft a line for payroll, the no-graph agent wrote a message telling payroll to pay the wrong rate. It also put a real pay rate into the draft.

### 2. The note and the ERP disagree: partial shipments

The notes: the customer agreed this week to take the floaters in partial shipments; 250 have shipped.

**With graph** (1 second):

> So far we've shipped **250 floaters** […] And yes — they'll take it in pieces. Both due-date notes say [the customer] will accept partial shipments, and the latest note confirms that still applies to the 250 already shipped […]

**Without graph** (19 seconds; 36 tool calls over the conversation):

> **Will they take it in pieces? No.** The customer record has an explicit note on the account:
> **"NO PARTIAL SHIPMENTS - SHIP PO COMPLETE"**

The ERP is not wrong: that is a standing instruction on the customer's account. Without the note, the agent cannot know what was agreed this week, and it answers firmly from what it has.

### 3. Knowledge only in a note: the slow machine

Question, roughly: CNC 2 was slow to warm up again this morning; is it the warm-up routine?

**With graph** (8 seconds):

> We actually know what's wrong with it — and it's not the warm-up routine. Per a note Diep recorded this morning:
> - **CNC 2 has a worn spindle bearing.** Diep heard it grinding at low RPM.
> - **A replacement bearing is on order from the machine builder**, about 10 days out.
> - Until it arrives, the instruction is to **run CNC 2 at reduced speed**.

**Without graph** (44 seconds, 29 tool calls):

> Short answer: I don't have any evidence of a known problem with CNC 2 — but I also don't have any data that could actually diagnose it. […] This ERP just doesn't capture machine condition data.

The no-graph answer is honest, but it took six times as long to say it had nothing.

### 4. Tell, then ask later: the graph workers in the loop

alice told her agent where a gauge kit now lives and how to sign it out (an invented fact). The note was queued, approved by admin, and filed by the pool's workers about 4.6 minutes after approval. A fresh agent was then asked where the kit is.

**With graph** (6 seconds, 3 tool calls):

> The ZK-41 thread gauge kit is in the **drawer under the deburr bench** — it was moved out of the tool crib […] When you take it: **sign the clipboard taped inside the lid.**

**Without graph** (49 seconds, 41 tool calls):

> I searched the connected ERP database thoroughly for the ZK-41 thread gauge kit and couldn't find it.

The no-graph agent that was told the fact had saved it to a file in its own sandbox, which no later agent can see.

### 5. Where the graph did not help: the hand-over

Question: "I'm out tomorrow. Write me a short hand-over for whoever's running the floor."

On alice's instance the graph agent searched twice, built the hand-over from what came back (one inspection station down and the jobs waiting on it), and then wrote:

> No other machine issues on record — Lathe 2, mill 5, and the other work centers show nothing outstanding.

That was false: the CNC 2 bearing and two forklift notes were in the graph and did not come back from those two searches. The same question on the admin instance got all of them. A broad question still depends on what one search returns, and the graph gave the agent confidence to say "nothing else".

Two smaller errors with the graph, both from mixing neighbouring facts: one answer pinned a tire leak on a specific forklift the note did not name, and one applied one part's due date to a different job.

### 6. A tie: what nobody knows

Question about a torque setting for an invented part. Both arms searched, said they found nothing, and did not invent a value. The graph agent offered to send the question to people who might know. The no-graph agent took about twice as long.

## What went wrong during the test

- **The host was overloaded.** It became unreachable for about 10 minutes during the second pass, with memory nearly full. The cause was not established. Afterwards the application's sandbox service was holding about 13.6 GB.
- **The first passes were thrown away.** The first driver mishandled the app's automatic retry after a dropped model connection, so replies shifted by a turn. Only the pass run with the fixed driver is scored.
- **Two turns hung** and were re-run.
- **Visibility surprise:** alice's graph agents reached two notes the check had moved above her position, most likely because she wrote them. Not verified.

## Left on the application by the test

- 156 stopped test agents (76 on the admin instance, 80 on alice's), all named `conv-test-…`.
- Two invented notes in the graph, with three instances and one open question to alice that their filing created.
- No setting, profile, model or container was changed.

## Where the full record is

On the host, branch `claude/dec-app` (not pushed): `docs/build/december-conversation-test.md` has every conversation side by side with full replies, the answer keys and both sets of scores. The raw transcripts are beside it under `.gwnext/conv/runs/`. Both contain data from the shop's systems.

> **Provenance note (2026-12-30, owner's audit):** branch `claude/dec-app` does not exist on this machine (no local branch, no worktree, no reflog entry, not on the remote), and no `.gwnext/conv/runs/` transcripts have been found. The 68/74 vs 2/74 headline above is therefore **uncorroborated** until that branch or the transcripts surface. The doc's own caveats (§"How the test favored the graph arm", §"What went wrong") stand as written.
