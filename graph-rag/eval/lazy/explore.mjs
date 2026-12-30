// A scratch look at the throwaway DAB: its tools as it lists them, and how it answers a few query forms.
// Used once to write accurate query hints into the source nodes; not part of any measurement.
import { mcpSession } from "../driver/agent.mjs";
const s = mcpSession(process.env.LAZY_DAB_URL);
const mode = process.argv[2] ?? "tools";
if (mode === "tools") {
  for (const t of await s.list()) console.log(JSON.stringify(t, null, 1));
} else {
  const calls = JSON.parse(process.argv[3]);
  for (const [name, args] of calls) {
    const r = await s.call(name, args);
    console.log(`\n>>> ${name} ${JSON.stringify(args)}\n${r.error ? "ERROR " : ""}${String(r.text).slice(0, Number(process.argv[4] ?? 700))}`);
  }
}
