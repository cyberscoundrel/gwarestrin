#!/usr/bin/env node
// Recovery-2 probe 2 (before the freeze): does the reasoning sent back reach the model? The same first answer (non-
// streamed) is sent back five ways and the second request's prompt_tokens compared: stripped (content and tool calls
// only, as models.mjs does), with reasoning_content only, with reasoning_details only (top level), with
// provider_specific_fields only (as litellm returned it), and with all of them. Writes out/probe-fields.json.
import { writeFileSync } from "node:fs";
const url = `${process.env.ORACLE_LITELLM_URL}/chat/completions`;
const key = process.env.ORACLE_LITELLM_KEY;
const tools = [{ type: "function", function: { name: "lookup_part", description: "Look up a machine-shop part number and return its description and stock.", parameters: { type: "object", properties: { part: { type: "string" } }, required: ["part"] } } }];
const sys = "You help a machine shop. Before any tool call, think at length: list at least ten considerations about what could differ between the parts, then call the tool.";
const user = "Is part TORO-SHAFT-7 in stock, and is it the same as part TORO-SHAFT-8? Check both, then answer in one sentence.";
const post = async (body) => { const t0 = Date.now(); const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${key}` }, body: JSON.stringify(body) }); const text = await res.text(); let j = null; try { j = JSON.parse(text); } catch {} return { status: res.status, ms: Date.now() - t0, j, text: j ? null : text.slice(0, 2000) }; };
const base = { model: process.env.ORACLE_MODEL, messages: [{ role: "system", content: sys }, { role: "user", content: user }], tools };
const r1 = await post(base);
const m = r1.j.choices[0].message;
const out = { first: { status: r1.status, usage: r1.j.usage, message: m }, variants: {} };
const strip = { role: "assistant", content: m.content ?? null, tool_calls: m.tool_calls.map(({ index, ...t }) => t) };
const rd = m.provider_specific_fields?.reasoning_details;
const variants = {
  stripped: strip,
  reasoning_content: { ...strip, reasoning_content: m.reasoning_content },
  reasoning_details: { ...strip, reasoning_details: rd },
  reasoning: { ...strip, reasoning: m.provider_specific_fields?.reasoning },
  provider_specific_fields: { ...strip, provider_specific_fields: m.provider_specific_fields },
  all: { ...strip, reasoning_content: m.reasoning_content, reasoning_details: rd, reasoning: m.provider_specific_fields?.reasoning, provider_specific_fields: m.provider_specific_fields },
};
const toolMsgs = m.tool_calls.map((tc) => ({ role: "tool", tool_call_id: tc.id, content: JSON.stringify({ part: JSON.parse(tc.function.arguments || "{}").part, description: "4140 steel shaft", on_hand: 12 }) }));
for (const [k, msg] of Object.entries(variants)) {
  const r = await post({ ...base, messages: [...base.messages, msg, ...toolMsgs], max_tokens: 1 });
  out.variants[k] = { status: r.status, prompt_tokens: r.j?.usage?.prompt_tokens ?? null, error: r.text };
  console.log(k, r.status, r.j?.usage?.prompt_tokens ?? r.text?.slice(0, 200));
}
console.log("first answer reasoning tokens", r1.j.usage?.completion_tokens_details?.reasoning_tokens, "chars", String(m.reasoning_content ?? "").length);
writeFileSync(new URL("./out/probe-fields.json", import.meta.url), JSON.stringify(out, null, 1));
