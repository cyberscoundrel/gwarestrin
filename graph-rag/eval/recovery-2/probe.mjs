#!/usr/bin/env node
// Recovery-2 probe (before the freeze): what this test's own litellm lane passes for GLM 5.3 Flash's reasoning.
//   stack.sh run probe a probe.mjs [--stream] [--case NAME]   writes out/probe-<case>.json (raw responses, never the key)
import { writeFileSync } from "node:fs";
const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };
const CASE = arg("case") ?? "plain";
const url = `${process.env.ORACLE_LITELLM_URL}/chat/completions`;
const key = process.env.ORACLE_LITELLM_KEY;
const tools = [{ type: "function", function: { name: "lookup_part", description: "Look up a machine-shop part number and return its description and stock.", parameters: { type: "object", properties: { part: { type: "string" } }, required: ["part"] } } }];
const sys = "You help a machine shop. Use the tool to check facts before answering. Think it through first.";
const user = "Is part TORO-SHAFT-7 in stock, and is it the same as part TORO-SHAFT-8? Check both, then answer in one sentence.";
const post = async (body, stream) => {
  const t0 = Date.now();
  const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${key}` }, body: JSON.stringify({ ...body, ...(stream ? { stream: true, stream_options: { include_usage: true } } : {}) }) });
  const text = await res.text();
  return { status: res.status, ms: Date.now() - t0, text };
};
// rebuild a message from SSE chunks, keeping every field seen on delta
const fromStream = (text) => {
  const msg = { role: "assistant", content: "", tool_calls: [] };
  const extra = {};
  let usage = null; let finish = null; const keysSeen = new Set(); let chunks = 0;
  for (const line of text.split("\n")) {
    if (!line.startsWith("data:")) continue;
    const d = line.slice(5).trim();
    if (d === "[DONE]") continue;
    let j; try { j = JSON.parse(d); } catch { continue; }
    chunks++;
    if (j.usage) usage = j.usage;
    const ch = j.choices?.[0];
    if (!ch) continue;
    if (ch.finish_reason) finish = ch.finish_reason;
    const dl = ch.delta ?? {};
    for (const k of Object.keys(dl)) keysSeen.add(k);
    if (dl.content) msg.content += dl.content;
    for (const [k, v] of Object.entries(dl)) {
      if (["content", "role", "tool_calls"].includes(k) || v === null || v === undefined) continue;
      if (typeof v === "string") extra[k] = (extra[k] ?? "") + v;
      else if (Array.isArray(v)) extra[k] = [...(extra[k] ?? []), ...v];
      else extra[k] = v;
    }
    for (const tc of dl.tool_calls ?? []) {
      const i = tc.index ?? 0;
      msg.tool_calls[i] ??= { id: "", type: "function", function: { name: "", arguments: "" } };
      if (tc.id) msg.tool_calls[i].id = tc.id;
      if (tc.function?.name) msg.tool_calls[i].function.name += tc.function.name;
      if (tc.function?.arguments) msg.tool_calls[i].function.arguments += tc.function.arguments;
    }
  }
  return { msg: { ...msg, ...extra }, usage, finish, keysSeen: [...keysSeen], chunks };
};
const stream = process.argv.includes("--stream");
const extraBody = CASE === "thinking" ? { thinking: { type: "enabled", clear_thinking: false } } : CASE === "reasoning" ? { reasoning: { enabled: true } } : {};
const out = { case: CASE, stream, extra_body: extraBody, requests: [] };
const body1 = { model: process.env.ORACLE_MODEL, messages: [{ role: "system", content: sys }, { role: "user", content: user }], tools, ...extraBody };
const r1 = await post(body1, stream);
let m1; let u1; let f1; let keys1 = null;
if (stream) { const s = fromStream(r1.text); m1 = s.msg; u1 = s.usage; f1 = s.finish; keys1 = s.keysSeen; out.requests.push({ n: 1, status: r1.status, ms: r1.ms, chunks: s.chunks, delta_keys: keys1, usage: u1, finish: f1, message: m1, raw_head: r1.text.slice(0, 3000), raw_tail: r1.text.slice(-3000) }); }
else { const j = JSON.parse(r1.text); m1 = j.choices?.[0]?.message; u1 = j.usage; f1 = j.choices?.[0]?.finish_reason; out.requests.push({ n: 1, status: r1.status, ms: r1.ms, message_keys: Object.keys(m1 ?? {}), usage: u1, finish: f1, raw: j }); }
console.log("req1", r1.status, r1.ms, f1, JSON.stringify(u1), keys1 ?? Object.keys(m1 ?? {}));
// second request: the assistant message sent back unchanged (all its fields), then the tool results
if (m1?.tool_calls?.length) {
  const back = { ...m1 };
  const toolMsgs = m1.tool_calls.map((tc) => ({ role: "tool", tool_call_id: tc.id, content: JSON.stringify({ part: JSON.parse(tc.function.arguments || "{}").part, description: "4140 steel shaft, 7 in", on_hand: 12 }) }));
  const body2 = { ...body1, messages: [...body1.messages, back, ...toolMsgs] };
  const r2 = await post(body2, stream);
  if (stream) { const s = fromStream(r2.text); out.requests.push({ n: 2, sent_back_keys: Object.keys(back), status: r2.status, ms: r2.ms, delta_keys: s.keysSeen, usage: s.usage, finish: s.finish, message: s.msg, raw_head: r2.text.slice(0, 2000) }); console.log("req2", r2.status, s.finish, JSON.stringify(s.usage), s.keysSeen); }
  else { let j = null; try { j = JSON.parse(r2.text); } catch {} out.requests.push({ n: 2, sent_back_keys: Object.keys(back), status: r2.status, ms: r2.ms, raw: j ?? r2.text.slice(0, 3000) }); console.log("req2", r2.status, j?.choices?.[0]?.finish_reason, JSON.stringify(j?.usage), Object.keys(j?.choices?.[0]?.message ?? {})); }
}
writeFileSync(new URL(`./out/probe-${CASE}${stream ? "-stream" : ""}.json`, import.meta.url), JSON.stringify(out, null, 1));
