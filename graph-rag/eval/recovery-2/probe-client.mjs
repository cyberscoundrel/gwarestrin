#!/usr/bin/env node
// Recovery-2 probe 5 (before the freeze): the new client end to end. A short agent with one tool, run by
// runAgentUncapped; then the last request is sent again stripped of reasoning (max_tokens 1) to show that the
// client's sent-back reasoning reached the model (prompt tokens differ). Writes out/probe-client.json.
import { writeFileSync } from "node:fs";
import { runAgentUncapped, streamClient } from "./stream-client.mjs";
const client = streamClient({ baseUrl: process.env.ORACLE_LITELLM_URL, apiKey: process.env.ORACLE_LITELLM_KEY, model: process.env.ORACLE_MODEL });
const tools = [{ name: "lookup_part", description: "Look up ONE machine-shop part number.", schema: { type: "object", properties: { part: { type: "string" } }, required: ["part"] }, call: async (a) => ({ text: JSON.stringify({ part: a.part, description: "4140 steel shaft", on_hand: a.part.endsWith("7") ? 12 : 0 }) }) }];
const r = await runAgentUncapped({ client, system: "You help a machine shop. Call the tool for one part at a time, never two in one turn. Think at length before each call.", prompt: "Is TORO-SHAFT-7 in stock, and TORO-SHAFT-8? Check them one at a time, then answer in one sentence.", tools });
const strip = r.messages.map((m) => (m.role === "assistant" ? { role: "assistant", content: m.content ?? null, ...(m.tool_calls ? { tool_calls: m.tool_calls } : {}) } : m)).slice(0, -1);
const kept = r.messages.slice(0, -1);
const wt = [{ type: "function", function: { name: "lookup_part", description: "x", parameters: tools[0].schema } }];
const post = async (messages) => { const res = await fetch(`${process.env.ORACLE_LITELLM_URL}/chat/completions`, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${process.env.ORACLE_LITELLM_KEY}` }, body: JSON.stringify({ model: process.env.ORACLE_MODEL, messages, tools: wt, max_tokens: 1 }) }); return (await res.json()).usage?.prompt_tokens; };
const out = { turns: r.turns, stopped: r.stopped, requests: r.requests, assistant_keys: r.messages.filter((m) => m.role === "assistant").map((m) => Object.keys(m)), details_entries: r.messages.filter((m) => m.role === "assistant").map((m) => (m.reasoning_details ?? []).length), last_request_again_prompt_tokens: { with_reasoning: await post(kept), stripped: await post(strip) } };
console.log(JSON.stringify(out, null, 1).slice(0, 3000));
writeFileSync(new URL("./out/probe-client.json", import.meta.url), JSON.stringify(out, null, 1));
