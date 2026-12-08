// Recovery-2: a client and an agent loop for these passes only (the driver's openaiClient and runAgent are unchanged).
//   - no max_tokens is sent;
//   - streaming, with no whole-request timeout: the only abort is no bytes arriving for IDLE_MS (15 minutes; the
//     coordinator's dead-connection check, not a budget);
//   - every reasoning field the route returns (through this test's litellm: reasoning_content, reasoning and
//     reasoning_details on the stream's deltas) is kept and sent back on the assistant message with its tool calls.
//     reasoning_content and reasoning are the stream's pieces joined; reasoning_details' pieces with the same index and
//     type are joined into one entry (their text concatenated, other fields kept), as the non-streamed answer gives them;
//   - no turn cap: the loop runs until the model answers with no tool call.
// Per request it records output and reasoning tokens, seconds, finish_reason and the provider when the route names it;
// and it counts reasoning text that holds tool-call markup (logged only, never parsed or run).
export const IDLE_MS = 15 * 60 * 1000;
export const MARKUP_RE = /<\/?tool_call>|<\/?arg_key>|<\/?arg_value>|<\|tool_call|"name"\s*:\s*"[a-z]+_(?:read_records|describe_entities)"/;

function mergeDetails(list) {
  const out = [];
  for (const d of list) {
    const last = out[out.length - 1];
    if (last && last.index === d.index && last.type === d.type) {
      for (const [k, v] of Object.entries(d)) {
        if (["text", "summary", "data"].includes(k) && typeof v === "string") last[k] = (last[k] ?? "") + v;
        else if (v !== null && v !== undefined && !["index", "type"].includes(k)) last[k] = v;
      }
    } else out.push({ ...d });
  }
  return out;
}

export function streamClient({ baseUrl, apiKey, model, idleMs = IDLE_MS, extraBody = {} }) {
  if (!apiKey) throw new Error("no API key");
  const url = `${String(baseUrl).replace(/\/$/, "")}/chat/completions`;
  return {
    model,
    /** wire: OpenAI-shaped messages (system first); returns { message (to send back unchanged), finish, usage, ... } */
    async complete({ messages, tools }) {
      const body = { model, stream: true, stream_options: { include_usage: true }, messages, ...(tools.length ? { tools } : {}), ...extraBody };
      const t0 = Date.now();
      let res;
      let ac;
      let timer;
      const arm = () => { clearTimeout(timer); timer = setTimeout(() => ac.abort(new Error(`no bytes for ${idleMs / 1000} s`)), idleMs); };
      for (let attempt = 0; attempt < 4; attempt++) {
        ac = new AbortController();
        arm();
        res = await fetch(url, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` }, body: JSON.stringify(body), signal: ac.signal });
        if (res.status !== 429 && res.status < 500) break;
        clearTimeout(timer);
        await res.text().catch(() => "");
        await new Promise((r) => setTimeout(r, 2000 * 2 ** attempt));
      }
      if (!res.ok) { clearTimeout(timer); throw new Error(`${model}: ${res.status} ${(await res.text()).slice(0, 300)}`); }
      const msg = { role: "assistant", content: "" };
      const toolCalls = [];
      let reasoningContent = "";
      let reasoning = "";
      const details = [];
      const otherKeys = new Set();
      let usage = null;
      let finish = null;
      let provider = null;
      let buf = "";
      let firstByteMs = null;
      const dec = new TextDecoder();
      try {
        for await (const chunk of res.body) {
          arm();
          if (firstByteMs === null) firstByteMs = Date.now() - t0;
          buf += dec.decode(chunk, { stream: true });
          const lines = buf.split("\n");
          buf = lines.pop();
          for (const l of lines) {
            if (!l.startsWith("data:")) continue;
            const d = l.slice(5).trim();
            if (!d || d === "[DONE]") continue;
            let j;
            try { j = JSON.parse(d); } catch { continue; }
            if (j.error) throw new Error(`stream error: ${JSON.stringify(j.error).slice(0, 300)}`);
            if (j.usage) usage = j.usage;
            if (j.provider) provider = j.provider;
            const c = j.choices?.[0];
            if (!c) continue;
            if (c.finish_reason) finish = c.finish_reason;
            const dl = c.delta ?? {};
            if (dl.content) msg.content += dl.content;
            if (typeof dl.reasoning_content === "string") reasoningContent += dl.reasoning_content;
            if (typeof dl.reasoning === "string") reasoning += dl.reasoning;
            if (Array.isArray(dl.reasoning_details)) details.push(...dl.reasoning_details);
            for (const k of Object.keys(dl)) if (!["content", "role", "tool_calls", "reasoning_content", "reasoning", "reasoning_details", "function_call", "refusal", "audio", "provider_specific_fields"].includes(k) && dl[k] !== null) otherKeys.add(k);
            for (const tc of dl.tool_calls ?? []) {
              const i = tc.index ?? 0;
              toolCalls[i] ??= { id: "", type: "function", function: { name: "", arguments: "" } };
              if (tc.id) toolCalls[i].id = tc.id;
              if (tc.function?.name) toolCalls[i].function.name += tc.function.name;
              if (tc.function?.arguments) toolCalls[i].function.arguments += tc.function.arguments;
            }
          }
        }
      } finally { clearTimeout(timer); }
      const tcs = toolCalls.filter(Boolean);
      if (!msg.content) msg.content = null;
      if (tcs.length) msg.tool_calls = tcs;
      if (reasoningContent) msg.reasoning_content = reasoningContent;
      if (reasoning) msg.reasoning = reasoning;
      if (details.length) msg.reasoning_details = mergeDetails(details);
      const rtext = reasoningContent || reasoning || details.map((x) => x.text ?? "").join("");
      const m = MARKUP_RE.exec(rtext);
      return {
        message: msg,
        finish,
        provider,
        seconds: Math.round((Date.now() - t0) / 100) / 10,
        first_byte_s: firstByteMs === null ? null : Math.round(firstByteMs / 100) / 10,
        usage: { input: usage?.prompt_tokens ?? 0, output: usage?.completion_tokens ?? 0, reasoning: usage?.completion_tokens_details?.reasoning_tokens ?? null, cost: usage?.cost ?? null },
        reasoning_chars: rtext.length,
        markup_in_reasoning: m ? { count: (rtext.match(new RegExp(MARKUP_RE.source, "g")) ?? []).length, example: rtext.slice(Math.max(0, m.index - 200), m.index + 400) } : null,
        other_delta_keys: [...otherKeys],
      };
    },
  };
}

/**
 * The agent loop with no turn cap: until the model answers with no tool call. tools: [{ name, description, schema,
 * call }]. Returns { text, turns, calls, requests, messages, stopped }.
 */
export async function runAgentUncapped({ client, system, prompt, tools, onRequest = () => {} }) {
  const wireTools = tools.map((t) => ({ type: "function", function: { name: t.name, description: String(t.description).slice(0, 1024), parameters: t.schema } }));
  const byName = new Map(tools.map((t) => [t.name, t]));
  // discovery-6: system null sends the prompt as the only message (no system message)
  const messages = [...(system === null ? [] : [{ role: "system", content: system }]), { role: "user", content: prompt }];
  const requests = [];
  let calls = 0;
  for (let turn = 1; ; turn++) {
    let r;
    try { r = await client.complete({ messages, tools: wireTools }); } catch (e) { return { text: "", turns: turn, calls, requests, messages, stopped: `the model failed: ${String(e?.message ?? e).slice(0, 300)}` }; }
    const rec = { turn, seconds: r.seconds, first_byte_s: r.first_byte_s, finish: r.finish, provider: r.provider, input: r.usage.input, output: r.usage.output, reasoning: r.usage.reasoning, cost: r.usage.cost, reasoning_chars: r.reasoning_chars, tool_calls: (r.message.tool_calls ?? []).length, markup_in_reasoning: r.markup_in_reasoning, other_delta_keys: r.other_delta_keys };
    requests.push(rec);
    onRequest(rec);
    messages.push(r.message);
    if (!r.message.tool_calls?.length) return { text: r.message.content ?? "", turns: turn, calls, requests, messages, stopped: null, finish: r.finish };
    for (const tc of r.message.tool_calls) {
      calls++;
      let args = {};
      try { args = JSON.parse(tc.function.arguments || "{}"); } catch { args = null; }
      const tool = byName.get(tc.function.name);
      const res = args === null ? { text: "error: the arguments are not JSON", error: true } : tool ? await tool.call(args).catch((e) => ({ text: `error: ${String(e?.message ?? e)}`, error: true })) : { text: `error: no tool ${tc.function.name}`, error: true };
      messages.push({ role: "tool", tool_call_id: tc.id, content: String(res.text).slice(0, 20_000) });
    }
  }
}
