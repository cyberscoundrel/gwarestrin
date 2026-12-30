// Discovery-7 part 3: a thin adapter so the note worker's loop (driver/agent.mjs runAgent, unchanged) runs on
// recovery-2's stream client: no max_tokens, no whole-request timeout, the 15-minute idle abort only. runAgent keeps an
// assistant message as { content, toolCalls }, which drops reasoning; the adapter keeps every reasoning field the route
// returned (reasoning_content, reasoning, reasoning_details) by the turn's first tool-call id and puts them back,
// unchanged, on that assistant message whenever the conversation is sent again. Tool arguments get the same repairs as
// the old client (models.mjs cutDsml, repairArgMarkup).
import { cutDsml, repairArgMarkup } from "../driver/models.mjs";

const REASONING = ["reasoning_content", "reasoning", "reasoning_details"];
export function workerStreamClient(sc) {
  const kept = new Map();
  return {
    model: sc.model,
    async complete({ system, messages, tools }) {
      const wire = [
        { role: "system", content: system },
        ...messages.map((m) => {
          if (m.role === "tool") return { role: "tool", tool_call_id: m.toolCallId, content: m.content };
          if (m.role !== "assistant") return { role: "user", content: m.content };
          const tc = m.toolCalls ?? [];
          return { role: "assistant", content: m.content || null, ...(tc.length ? { tool_calls: tc.map((t) => ({ id: t.id, type: "function", function: { name: t.name, arguments: t.raw ?? JSON.stringify(t.args ?? {}) } })) } : {}), ...(tc.length ? kept.get(tc[0].id) ?? {} : {}) };
        }),
      ];
      const wt = tools.map((t) => ({ type: "function", function: { name: t.name, description: String(t.description).slice(0, 1024), parameters: t.schema } }));
      const r = await sc.complete({ messages: wire, tools: wt });
      const msg = r.message;
      const toolCalls = (msg.tool_calls ?? []).map((t) => {
        let args = {};
        try { args = JSON.parse(t.function?.arguments || "{}"); } catch { args = { _unparsed: String(t.function?.arguments ?? "").slice(0, 500) }; }
        const { args: clean, cut } = cutDsml(args);
        const { args: fixed, repaired } = repairArgMarkup(clean);
        return { id: t.id, name: t.function?.name, args: fixed, raw: t.function?.arguments ?? null, ...(cut.length ? { dsml: cut } : {}), ...(repaired.length ? { markup: repaired } : {}) };
      });
      if (toolCalls.length) kept.set(toolCalls[0].id, Object.fromEntries(REASONING.filter((k) => msg[k] !== undefined).map((k) => [k, msg[k]])));
      return { text: msg.content ?? "", toolCalls, finish: r.finish, provider: r.provider, usage: { input: r.usage.input, output: r.usage.output, reasoning: r.usage.reasoning, seconds: r.seconds } };
    },
  };
}
