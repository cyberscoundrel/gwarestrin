// Prints only the two totals of the OpenRouter account the env file's key belongs to. Never prints the key.
//   node --env-file=$HOME/gwsynth-models.env graph-rag/eval/pipeline/credits.mjs
const key = process.env.OPENROUTER_API_KEY;
if (!key) {
  console.error("no OPENROUTER_API_KEY in the environment (pass the env file by path: node --env-file=...)");
  process.exit(2);
}
const r = await fetch("https://openrouter.ai/api/v1/credits", { headers: { authorization: `Bearer ${key}` } });
if (!r.ok) {
  console.error(`credits: HTTP ${r.status}`);
  process.exit(1);
}
const d = (await r.json()).data ?? {};
const total = Number(d.total_credits ?? 0);
const used = Number(d.total_usage ?? 0);
console.log(JSON.stringify({ total_credits: total, total_usage: used, remaining: Number((total - used).toFixed(4)), at: new Date().toISOString() }));
