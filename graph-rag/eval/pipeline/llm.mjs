// The write pipeline's model access: one question, one JSON object back. No tools are offered to the model and no
// tool call is ever read from it: the answer is the reply's text, parsed as JSON and checked against the question's
// fixed choices in code. An answer that isn't JSON, or that steps outside the choices, is asked again once with what
// was wrong; a second failure is counted and the caller treats the question as unanswered.
//
//   chatClient   an OpenAI-compatible chat-completions endpoint (the evaluation's own litellm). The key is read once
//                from the environment and kept in this closure; nothing here prints or logs it.
//   fakeClient   the dry run's stand-in: a fixed policy that reads only the question's choices (the prompt's `meta`),
//                never the labels or anything a report scores.
//   ask          the question, its one retry, and the counting.

/** the JSON object in a reply's text: the whole text, or what a code fence or the outermost braces hold */
export function parseJson(text) {
  const s = String(text ?? "").trim();
  if (!s) return { ok: false, error: "the reply was empty" };
  const tries = [s];
  const fence = /```(?:json)?\s*([\s\S]*?)```/i.exec(s);
  if (fence) tries.push(fence[1].trim());
  const a = s.indexOf("{");
  const b = s.lastIndexOf("}");
  if (a >= 0 && b > a) tries.push(s.slice(a, b + 1));
  for (const t of tries) {
    try {
      const v = JSON.parse(t);
      if (v && typeof v === "object" && !Array.isArray(v)) return { ok: true, value: v, exact: t === s };
    } catch {}
  }
  return { ok: false, error: "the reply was not a JSON object" };
}

export function chatClient({ baseUrl, apiKey, model, maxTokens = 4096, responseFormat = "json_object", fetch: f = globalThis.fetch, timeoutMs = 180_000 }) {
  if (!baseUrl || !model) throw new Error("a model client needs a base URL and a model");
  if (!apiKey) throw new Error(`no API key for ${model}`);
  const url = `${String(baseUrl).replace(/\/$/, "")}/chat/completions`;
  return {
    model,
    async chat({ messages }) {
      const body = { model, max_tokens: maxTokens, messages, ...(responseFormat === "json_object" ? { response_format: { type: "json_object" } } : {}) };
      let res = null;
      let httpRetries = 0;
      let lastError = null;
      const t0 = Date.now();
      for (let attempt = 0; attempt < 4; attempt++) {
        try {
          res = await f(url, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` }, body: JSON.stringify(body), signal: AbortSignal.timeout(timeoutMs) });
          if (res.status !== 429 && res.status < 500) break;
          lastError = `HTTP ${res.status}`;
        } catch (e) {
          lastError = String(e?.message ?? e).slice(0, 200);
          res = null;
        }
        httpRetries++;
        await new Promise((r) => setTimeout(r, 1500 * 2 ** attempt));
      }
      if (!res) throw new Error(`${model}: no answer (${lastError})`);
      const text = await res.text();
      if (!res.ok) throw new Error(`${model}: ${res.status} ${text.slice(0, 300)}`);
      const j = JSON.parse(text);
      const msg = j.choices?.[0]?.message ?? {};
      return { text: msg.content ?? "", finish: j.choices?.[0]?.finish_reason ?? null, provider: j.provider ?? null, usage: { input: j.usage?.prompt_tokens ?? 0, output: j.usage?.completion_tokens ?? 0 }, ms: Date.now() - t0, httpRetries, toolCalls: (msg.tool_calls ?? []).length };
    },
  };
}

/** a client from a policy: (meta, messages) -> the answer object, or a string to send as it is */
export function fakeClient(policy, model = "fake") {
  return {
    model,
    async chat({ messages, meta }) {
      const v = policy(meta, messages);
      return { text: typeof v === "string" ? v : JSON.stringify(v), finish: "stop", provider: "fake", usage: { input: 0, output: 0 }, ms: 0, httpRetries: 0, toolCalls: 0 };
    },
  };
}

export const newStats = () => ({ calls: 0, questions: 0, unparseable: 0, outside_choices: 0, retries: 0, unanswered: 0, http_retries: 0, failed_calls: 0, input: 0, output: 0, ms: 0, providers: {}, by_step: {} });

/**
 * Ask one question. `prompt`: { system, user, check, meta } (prompts.mjs); `extra`: messages after the first answer
 * (a form's one correction). Returns { ok, value, attempts, text } and adds to `stats`; `log(event)` gets every reply.
 */
export async function ask({ client, prompt, stats, log = () => {}, where = {}, history = null }) {
  const messages = history ?? [{ role: "system", content: prompt.system }, { role: "user", content: prompt.user }];
  const step = prompt.meta?.step ?? "question";
  const s = (stats.by_step[step] ??= { calls: 0, unparseable: 0, outside_choices: 0, retries: 0, unanswered: 0 });
  stats.questions++;
  for (let attempt = 1; attempt <= 2; attempt++) {
    let r;
    try {
      r = await client.chat({ messages, meta: prompt.meta });
    } catch (e) {
      stats.failed_calls++;
      log({ ...where, step, attempt, failed: String(e?.message ?? e).slice(0, 300) });
      if (attempt === 2) break;
      stats.retries++;
      s.retries++;
      continue;
    }
    stats.calls++;
    s.calls++;
    stats.input += r.usage.input;
    stats.output += r.usage.output;
    stats.ms += r.ms;
    stats.http_retries += r.httpRetries;
    if (r.provider) stats.providers[r.provider] = (stats.providers[r.provider] ?? 0) + 1;
    const parsed = parseJson(r.text);
    const problems = parsed.ok ? prompt.check(parsed.value) : [parsed.error];
    log({ ...where, step, attempt, provider: r.provider, finish: r.finish, ms: r.ms, tokens: r.usage, reply: String(r.text).slice(0, 4000), ...(r.toolCalls ? { tool_calls: r.toolCalls } : {}), ...(problems.length ? { problems } : {}) });
    if (!problems.length) return { ok: true, value: parsed.value, attempts: attempt, messages: [...messages, { role: "assistant", content: r.text }] };
    if (parsed.ok) (stats.outside_choices++, s.outside_choices++);
    else (stats.unparseable++, s.unparseable++);
    if (attempt === 2) break;
    stats.retries++;
    s.retries++;
    messages.push({ role: "assistant", content: r.text || "(empty)" }, { role: "user", content: `That answer can't be used: ${problems.slice(0, 6).join("; ")}. Answer again with one JSON object and nothing else, using only the choices given.` });
  }
  stats.unanswered++;
  s.unanswered++;
  return { ok: false, value: null, attempts: 2, messages };
}
