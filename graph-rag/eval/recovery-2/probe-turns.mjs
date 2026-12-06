#!/usr/bin/env node
// Recovery-2 probe 3 (before the freeze): is the reasoning of EARLIER turns kept, or only the last one's? A three-request
// conversation (two tool rounds); the third request is sent with the reasoning of: none, the last turn only, both turns;
// and both turns with thinking {type: enabled, clear_thinking: false} added. prompt_tokens compared (max_tokens 1).
import { writeFileSync } from "node:fs";
const url = `${process.env.ORACLE_LITELLM_URL}/chat/completions`;
const key = process.env.ORACLE_LITELLM_KEY;
const tools = [{ type: "function", function: { name: "lookup_part", description: "Look up ONE machine-shop part number.", parameters: { type: "object", properties: { part: { type: "string" } }, required: ["part"] } } }];
const sys = "You help a machine shop. Call the tool for one part at a time, never two in one turn. Before each tool call, think at length: list at least eight considerations.";
const user = "Is part TORO-SHAFT-7 in stock, and is it the same as part TORO-SHAFT-8? Check both, one at a time, then answer in one sentence.";
const post = async (body) => { const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${key}` }, body: JSON.stringify(body) }); const t = await res.text(); try { return { status: res.status, j: JSON.parse(t) }; } catch { return { status: res.status, err: t.slice(0, 500) }; } };
const base = { model: process.env.ORACLE_MODEL, tools };
const msgs = [{ role: "system", content: sys }, { role: "user", content: user }];
const turns = [];
for (let k = 0; k < 2; k++) {
  const keep = (x) => x.map((m) => m);
  const r = await post({ ...base, messages: keep(msgs) });
  const m = r.j.choices[0].message;
  const tc = (m.tool_calls ?? []).slice(0, 1).map(({ index, ...t }) => t);
  if (!tc.length) { console.log("no tool call at", k, m.content); break; }
  const full = { role: "assistant", content: m.content ?? null, tool_calls: tc, reasoning_details: m.provider_specific_fields?.reasoning_details };
  turns.push({ reasoning_tokens: r.j.usage?.completion_tokens_details?.reasoning_tokens, full });
  msgs.push(full, { role: "tool", tool_call_id: tc[0].id, content: JSON.stringify({ part: JSON.parse(tc[0].function.arguments).part, description: "4140 steel shaft", on_hand: 12 + k }) });
}
const strip = (m) => (m.role === "assistant" ? { role: "assistant", content: m.content, tool_calls: m.tool_calls } : m);
const asst = msgs.map((m, i) => [m, i]).filter(([m]) => m.role === "assistant").map(([, i]) => i);
const v = {
  none: msgs.map(strip),
  last_only: msgs.map((m, i) => (i === asst[asst.length - 1] ? m : strip(m))),
  both: msgs,
};
const out = { turns: turns.map((t) => t.reasoning_tokens), variants: {} };
for (const [k, m] of Object.entries(v)) { const r = await post({ ...base, messages: m, max_tokens: 1 }); out.variants[k] = r.j?.usage?.prompt_tokens ?? r.err; console.log(k, out.variants[k]); }
const r = await post({ ...base, messages: v.both, max_tokens: 1, thinking: { type: "enabled", clear_thinking: false } });
out.variants.both_with_thinking_param = r.j?.usage?.prompt_tokens ?? r.err; console.log("both + thinking param", out.variants.both_with_thinking_param);
console.log("reasoning tokens per turn", out.turns);
writeFileSync(new URL("./out/probe-turns.json", import.meta.url), JSON.stringify(out, null, 1));
