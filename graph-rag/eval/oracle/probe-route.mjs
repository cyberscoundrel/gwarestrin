// A capability check of the stack's litellm route for GLM 5.3 Flash, run once before anything is built on it:
// does it return token log-probabilities, and can the model's reasoning be turned down for a yes/no call?
// It uses one made-up sentence, never a test note. Prints shapes and counts only.
//   stack.sh run probe - probe-route.mjs
const url = `${process.env.ORACLE_LITELLM_URL}/chat/completions`;
const key = process.env.ORACLE_LITELLM_KEY;
const model = process.env.ORACLE_MODEL;
if (model !== "glm-5.3-flash") throw new Error("glm-5.3-flash only");
const messages = [
  { role: "system", content: "Answer with one word: yes or no." },
  { role: "user", content: 'Is this sentence about a machine? "The lathe in bay 2 is leaking oil."' },
];
const variants = {
  plain: {},
  logprobs: { logprobs: true, top_logprobs: 5 },
  "reasoning.enabled=false": { reasoning: { enabled: false } },
  "reasoning.effort=low": { reasoning: { effort: "low" } },
  "reasoning_effort=low": { reasoning_effort: "low" },
  "logprobs + reasoning.enabled=false": { logprobs: true, top_logprobs: 5, reasoning: { enabled: false } },
  "logprobs + reasoning.enabled=false, again": { logprobs: true, top_logprobs: 5, reasoning: { enabled: false } },
  "logprobs + reasoning.enabled=false, a third time": { logprobs: true, top_logprobs: 5, reasoning: { enabled: false } },
};
for (const [name, extra] of Object.entries(variants)) {
  const t0 = Date.now();
  try {
    const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${key}` }, body: JSON.stringify({ model, max_tokens: 4000, messages, ...extra }), signal: AbortSignal.timeout(120000) });
    const text = await res.text();
    if (!res.ok) {
      console.log(`${name}: HTTP ${res.status} ${text.slice(0, 200)}`);
      continue;
    }
    const j = JSON.parse(text);
    const c = j.choices?.[0] ?? {};
    const lp = c.logprobs?.content ?? null;
    console.log(`${name}: ${Date.now() - t0} ms, provider ${j.provider ?? "?"}, content ${JSON.stringify(String(c.message?.content ?? "").slice(0, 40))}, reasoning chars ${String(c.message?.reasoning ?? c.message?.reasoning_content ?? "").length}, tokens in/out ${j.usage?.prompt_tokens}/${j.usage?.completion_tokens}, reasoning tokens ${j.usage?.completion_tokens_details?.reasoning_tokens ?? "?"}, logprobs ${lp ? `${lp.length} tokens; first: ${JSON.stringify((lp[0]?.top_logprobs ?? []).map((t) => [t.token, Number(Math.exp(t.logprob).toFixed(4))]))}` : `none (keys of choice: ${Object.keys(c).join(",")})`}`);
  } catch (e) {
    console.log(`${name}: failed after ${Date.now() - t0} ms: ${String(e?.message ?? e).slice(0, 200)}`);
  }
}
