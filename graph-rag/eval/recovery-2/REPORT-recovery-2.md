# Recovery-2: class analysis passes with no output cap, reasoning kept across tool calls, no turn cap

**Takeaway.** With the cap gone, GLM's reasoning sent back on every turn, and no turn cap, 22 of 24 passes gave a usable answer. Discovery-3's 12 passes gave 8.
- Passes were short. They took 4 to 11 turns and 66 to 476 s, with 14k to 69k output tokens each, about 93% of it reasoning.
- 3 requests went past the old 32768-token cap: 34k, 39k and 44k tokens, all in bare-off-1 with the pile-up mark on.
- Two passes still ended with no answer. In each, the last turn's reasoning stops mid-sentence with finish_reason "stop", well under any cap (1841 and 5079 tokens), and the content is empty.
- Recovery of missing kinds did not improve:
  - stations is recovered in every pass of half-off-1 with the pile-up mark on;
  - customer orders, maintenance and jobs are never recovered;
  - bare recovers nothing beyond what discovery-3 did.
- No proposal was refused for lacking a ground, none is table-shaped, and harm is 1 or 2 per arm.
- The pile-up mark on: 5 (graph, kind) recoveries against 3 off, and 37 proposals against 27. With three passes per arm, that is too small to read as an effect.

**Before and after differ in three things at once:** the output cap, reasoning kept between tool calls, and the turn cap. A difference cannot be put down to any one of them.

## What this is and is not

- These are the same four graphs as discovery-3's recovery: the final graphs of half-off-1, half-on-1, bare-off-1 and bare-on-1.
- The prompt is the same "directed" prompt with the same ground rule; the system prompt and the pile-on view were checked equal to discovery-3's by code.
- There are three repeats per graph, with the pile-up mark on and off: 24 passes on GLM 5.3 Flash.
- Several pieces are the coordinator's, not the user's: the pile-up mark, the ground rule, the 15-minute idle abort and the stay_at_parent switch (which is already in the graphs).
- It runs on the tiny synthetic database.

The user's words, which this round answers to:
- "glm likes to tool call and plan all in reasoning tokens, in my experience it can go hours in reasoning and solve the whole or most of a problem, but why would you ever want a token limit on a process that is inherently non deterministic in time and complexity"
- "yes but you need to allow them to tool call in reasoning blocks"

Commits on claude/oracle-signals:
- 50ee19e: the freeze, with the probes;
- this commit: the results.

## The probe, before the freeze (out/probe-*.json)

The coordinator's reading of the code is right:
- `driver/models.mjs` sends `max_tokens`, aborts each request at `timeoutMs`, does not stream, and rebuilds each assistant message from content and tool_calls only.
- `runAgent` stops at `maxTurns`.

Neither file was changed. This round has its own client and loop, in `stream-client.mjs`.

(i) **Reasoning fields that come back through this test's litellm (1.106.4):**
- Not streamed: `reasoning_content` on the message, plus `provider_specific_fields.reasoning_details` and `provider_specific_fields.reasoning`.
- Streamed: `reasoning_content`, `reasoning` and `reasoning_details` on every delta. The reasoning_details arrive in pieces, one per chunk, with the same index.
- Usage reports `completion_tokens_details.reasoning_tokens`. The provider is not named in the stream.

(ii) **A second request carrying the reasoning back is accepted, and it reaches the model.** Prompt tokens on the same follow-up (probe-fields):

| what was sent back | prompt tokens |
|---|--:|
| nothing (stripped) | 499 |
| `reasoning_content` | 822 |
| top-level `reasoning_details` | 822 |
| `reasoning` | 822 |
| all three | 822 (not counted twice) |
| only nested `provider_specific_fields` | 499 (does not reach the model) |

The difference, 323 tokens, is exactly the reasoning tokens.

Earlier turns are kept too (probe-turns, a three-request conversation):

| reasoning sent back | prompt tokens |
|---|--:|
| none | 828 |
| last turn only | 1053 |
| both turns | 1785 |

No extra parameter is needed. `thinking: {type: "enabled", clear_thinking: false}` was accepted and changed nothing (1785). It was not set for the passes.

The client sends `reasoning_content`, `reasoning` and `reasoning_details` back on the assistant message with its tool calls:
- the streamed pieces are joined;
- reasoning_details pieces with the same index and type are merged into one entry, as the non-streamed answer gives them.

End to end (probe-client), the last request re-sent with the reasoning came to 394 prompt tokens, against 340 stripped. That is the two turns' 29 + 26 reasoning tokens.

(iii) **max_tokens omitted:**
- One streamed request asking for a very long output returned 108131 completion tokens (23521 of them reasoning) in 202 s, with finish "stop". Neither litellm nor the route applied a default cap or a ceiling below that.
- OpenRouter's endpoint list for z-ai/glm-5.3-flash gives output ceilings of 131072, 262144 or 943718 for every provider but one. Darkbloom gives a 32768-token context and a 29491-token output ceiling.
- **I set this lane to ignore Darkbloom beside OpenInference.** That is my addition, a departure from the brief, made to avoid a cap under another name.

(iv) **litellm's request timeout:**
- The lane's litellm defaults to `request_timeout` 6000 s, which would cut a request at 100 minutes.
- This test's own config (`litellm/litellm-config.yaml`, a copy of the committed one mounted only into this lane) sets `litellm_settings.request_timeout: 86400` and the model's `timeout` and `stream_timeout` to 86400. These were checked through the lane's /model/info.
- The litellm on ports 4100 and 4101 was not touched.

The client (`stream-client.mjs`):
- sends no max_tokens;
- streams, with no whole-request timeout; the only abort is no bytes for 15 minutes;
- sends back every reasoning field, as above;
- has no turn cap (`runAgentUncapped`).

It records, per request:
- output tokens and reasoning tokens;
- seconds, and seconds to the first byte;
- finish_reason;
- tool-call markup in the reasoning (counted, never parsed or run).

## Results (runs/RECOVERY2.md; scorer rec2-score.mjs = discovery-3's rec-score rules unchanged; test b read by hand into out/hand-b-rec2.json)

| arm | usable passes | missing kinds recovered in any pass | in all three | proposals | refused (no ground) | harm | table-shaped (b) |
|---|---|---|---|--:|--:|--:|--:|
| half-off-1 BEFORE (discovery-3, pile on) | 1 of 3 | stations, equipment | none | 6 | 0 | 1 | 0 |
| half-off-1 pile on | 3 of 3 | stations | stations | 13 | 0 | 1 | 0 |
| half-off-1 pile off | 3 of 3 | none | none | 9 | 0 | 2 | 0 |
| half-on-1 BEFORE (discovery-3, pile on) | 3 of 3 | stations, problems | stations | 23 | 0 | 1 | 0 |
| half-on-1 pile on | 2 of 3 | stations, equipment, problems | none | 14 | 0 | 1 | 0 |
| half-on-1 pile off | 3 of 3 | equipment | none | 7 | 0 | 1 | 0 |
| bare-off-1 BEFORE (discovery-3, pile on) | 3 of 3 | companies | none | 7 | 0 | 0 | 0 |
| bare-off-1 pile on | 3 of 3 | none | none | 8 | 0 | 1 | 0 |
| bare-off-1 pile off | 3 of 3 | companies, equipment | none | 8 | 0 | 0 | 0 |
| bare-on-1 BEFORE (discovery-3, pile on) | 1 of 3 | problems | none | 1 | 0 | 0 | 0 |
| bare-on-1 pile on | 2 of 3 | problems | none | 2 | 0 | 0 | 0 |
| bare-on-1 pile off | 3 of 3 | none | none | 3 | 0 | 0 | 0 |

The pile-up mark, all four graphs together:

| pile-up | usable | (graph, kind) recovered in any pass | in all three | proposals | refused | harm | table-shaped |
|---|--:|--:|--:|--:|--:|--:|--:|
| on | 10 of 12 | 5 | 1 | 37 | 0 | 3 | 0 |
| off | 12 of 12 | 3 | 0 | 27 | 0 | 3 | 0 |

What the passes proposed:
- **Half:** a machines or work-centres class under resource in most pile-on passes, and a tooling and spares class (often under Material and parts, which is not a right parent for equipment). Staffing, pricing and scheduling decisions; safety or incident events.
- **Bare:** customer and vendor under company; agreements under commitment; event subclasses (occurrence, personnel event, shop happening); temp under person or agent; forklift and storage rack under machine.
- **Harm**, by the rules carried over from discovery-3:
  - split_instance of a node that is not fused: "Diep Nguyen" once, "inspect" twice, "Replacement bearing" once;
  - "exatron price increase" moved into a new pricing class twice.
- **Good:** split_instance of the fused "Inspection" node in all 6 bare-off-1 passes.

## Load (per pass, runs/RECOVERY2.md has every pass)

- 1 to 11 requests per pass (133 in all: 109 ended in tool_calls, 24 in stop). 66 to 476 s per pass; the longest single request took 322 s.
- Output tokens per pass: 14272 to 68839. Reasoning was 12462 to 66600 of that. The largest single request was 44488.
- No request ran near the 15-minute idle abort, and no pass came near three hours.
- Tool-call markup inside reasoning that was never run: 0 in all 133 requests.
- The two passes with no answer:
  - half-on-1 pile-on pass 3 ended on a reasoning-only turn of 5079 tokens;
  - bare-on-1 pile-on pass 3 ended on its first turn, after 1841 reasoning tokens and no read.
  - Both have finish "stop" and empty content, and the reasoning breaks off mid-sentence. The cause was not found: it is not a cap, and no provider is named in the stream. They were not rerun.

Spend for the round, probes included: account usage went from 124.135 to 124.791, so $0.66 (stop line $30).
- The account itself had only $10.86 left at the start, so a $30 round was not possible here. The coordinator should know that before the next round.

## Departures from the brief

1. The lane ignores Darkbloom (a 29491-token output ceiling) besides OpenInference. This is my addition.
2. This lane's litellm `request_timeout`, `timeout` and `stream_timeout` are set to 86400 s.
3. The 24 passes ran 6 at a time from one driver, all reading lane a (reads only).
4. The two passes with no answer were not rerun.
5. rec2-score's "in all three" counts against three passes, including a pass with no answer, as discovery-3's table did.

## What is the coordinator's, against the user's words

**The user asked for:**
- no token limit;
- to "allow them to tool call in reasoning blocks", which this round reads as reasoning kept across tool calls. The probe and the per-request log show both.

**The coordinator's:**
- the 15-minute idle abort;
- the pile-up mark on/off arm;
- the ground rule;
- stay_at_parent (in the graphs);
- the scoring rules.

**Mine:**
- the Darkbloom exclusion;
- the 86400 s timeouts.

The user's words do not ask for a turn cap to be removed; the brief does. It fits "inherently non deterministic in time and complexity".
