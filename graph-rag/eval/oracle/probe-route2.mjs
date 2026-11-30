// Second capability check: with log-probabilities asked for, how often does the route return them (it routes to many
// providers), where is the answer's token, and is P(yes) graded or all-or-nothing after the mandatory reasoning?
// Made-up sentences only.   stack.sh run probe2 - probe-route2.mjs
const url = `${process.env.ORACLE_LITELLM_URL}/chat/completions`;
const key = process.env.ORACLE_LITELLM_KEY;
const model = process.env.ORACLE_MODEL;
if (model !== "glm-5.3-flash") throw new Error("glm-5.3-flash only");
const cases = [
  ["clear yes", "The lathe in bay 2 is leaking oil.", "a machine"],
  ["clear no", "The lathe in bay 2 is leaking oil.", "a customer's order"],
  ["borderline", "Pat said the Acme parts might be late if the lathe stays down.", "a promise to deliver something"],
  ["borderline", "Pat said the Acme parts might be late if the lathe stays down.", "a person"],
];
const one = async ([kind, sentence, what], extra, label) => {
  const t0 = Date.now();
  const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${key}` }, body: JSON.stringify({ model, max_tokens: 2000, messages: [{ role: "system", content: "Answer with one word: yes or no." }, { role: "user", content: `Does this sentence involve ${what}? "${sentence}"` }], ...extra }), signal: AbortSignal.timeout(120000) }).catch((e) => ({ ok: false, status: 0, text: async () => String(e) }));
  const text = await res.text();
  if (!res.ok) return `${label} ${kind} / ${what}: HTTP ${res.status} ${text.slice(0, 120)}`;
  const j = JSON.parse(text);
  const c = j.choices?.[0] ?? {};
  const lp = c.logprobs?.content ?? null;
  let p = null;
  let at = null;
  if (lp) {
    // the answer's token: the last token that is yes or no in any letter case
    for (let i = lp.length - 1; i >= 0; i--) if (/^\s*(yes|no)\s*$/i.test(lp[i].token)) { at = i; break; }
    if (at !== null) {
      const tops = lp[at].top_logprobs ?? [];
      const mass = (re) => tops.filter((t) => re.test(t.token)).reduce((s, t) => s + Math.exp(t.logprob), 0);
      const y = mass(/^\s*yes\s*$/i), n = mass(/^\s*no\s*$/i);
      p = `P(yes) ${(y / (y + n || 1)).toFixed(4)} from ${JSON.stringify(tops.map((t) => [t.token, Number(Math.exp(t.logprob).toFixed(4))]))}`;
    }
  }
  return `${label} ${kind} / ${what}: ${Date.now() - t0} ms, ${j.provider ?? "?"}, said ${JSON.stringify(String(c.message?.content ?? "").trim().slice(0, 12))}, out tokens ${j.usage?.completion_tokens}, logprobs ${lp ? `${lp.length} tokens, answer at ${at}; ${p}` : "none"}`;
};
const jobs = [];
for (let rep = 0; rep < 4; rep++) for (const c of cases) jobs.push(one(c, { logprobs: true, top_logprobs: 5, reasoning: { effort: "low" } }, "lp+low"));
for (const c of cases) jobs.push(one(c, { logprobs: true, top_logprobs: 5, reasoning: { effort: "low" }, provider: { require_parameters: true, ignore: ["OpenInference"] } }, "lp+low+require"));
for (const line of await Promise.all(jobs)) console.log(line);
