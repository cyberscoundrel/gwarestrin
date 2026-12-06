#!/usr/bin/env node
// Recovery-2 probe 4 (before the freeze): with max_tokens omitted, does anything cap the output? One streamed request
// asking for a very long answer; records completion and reasoning tokens, finish_reason, seconds. out/probe-long.json
import { writeFileSync } from "node:fs";
const t0 = Date.now();
const res = await fetch(`${process.env.ORACLE_LITELLM_URL}/chat/completions`, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${process.env.ORACLE_LITELLM_KEY}` }, body: JSON.stringify({ model: process.env.ORACLE_MODEL, stream: true, stream_options: { include_usage: true }, messages: [{ role: "user", content: "This is a load test of the output channel and the full output is required: print the integers from 1 to 25000 in order, separated by single spaces, nothing else. Never summarise, never use an ellipsis, never stop before 25000." }] }) });
let usage = null; let finish = null; let chars = 0; let rchars = 0; let buf = ""; let last = Date.now(); let maxGap = 0;
const dec = new TextDecoder();
for await (const chunk of res.body) {
  const now = Date.now(); maxGap = Math.max(maxGap, now - last); last = now;
  buf += dec.decode(chunk, { stream: true });
  const lines = buf.split("\n"); buf = lines.pop();
  for (const l of lines) { if (!l.startsWith("data:")) continue; const d = l.slice(5).trim(); if (d === "[DONE]") continue; try { const j = JSON.parse(d); if (j.usage) usage = j.usage; const c = j.choices?.[0]; if (c?.finish_reason) finish = c.finish_reason; chars += (c?.delta?.content ?? "").length; rchars += (c?.delta?.reasoning_content ?? "").length; } catch {} }
}
const out = { status: res.status, seconds: Math.round((Date.now() - t0) / 1000), finish, usage, content_chars: chars, reasoning_chars: rchars, longest_gap_ms: maxGap };
console.log(JSON.stringify(out));
writeFileSync(new URL("./out/probe-long.json", import.meta.url), JSON.stringify(out, null, 1));
