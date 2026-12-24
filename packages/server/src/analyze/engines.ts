/**
 * Context engines: the composable primitive behind agent profiles.
 *
 * A profile's `contextEngine` says how the briefing an agent starts with is made (analysis prompt, budgets). It runs
 * at AGENT CREATION time and produces an opaque context block that lands in the agent's context-injection.md
 * (injected into the system prompt every turn by the standing-instructions pi extension).
 *
 * The one engine there is, "tools", is an LLM tool loop over the agent's own attached MCP servers, with the
 * credentials that agent has: it sees what the agent would see. It is only offered tools that say they only read (the
 * server's readOnlyHint, or the entry's readTools).
 */
import { clientFor, serverInstructions, type AttachedServer } from "../mcp/attached.js";
import type { McpHttpClient, McpTool } from "../mcp/client.js";
import { scoped } from "../util/log.js";

const log = scoped("engines");

export interface EngineLlmContext {
  llmUrl: string;
  llmKey: string;
  model: string;
}

export interface EngineContext {
  llm: EngineLlmContext;
  /** the agent's own servers (mcp/attached.ts) */
  servers: AttachedServer[];
}

export interface ContextEngineInput {
  firstPrompt?: string | undefined;
}

export interface ContextEngineConfig {
  prompt?: string | undefined;
  includeFirstPrompt?: boolean | undefined;
  maxRounds?: number | undefined;
  timeoutMs?: number | undefined;
  maxChars?: number | undefined;
}

export interface ContextEngineResult {
  status: "ok" | "failed";
  block?: string | undefined;
  detail?: string | undefined;
}

const SYSTEM = `You are a pre-session context analyst for an agent console. A user is about to start an agent session. Your job: gather facts relevant to the session's focus from the connected sources, then produce the context block that will be injected into that session.

Rules:
- Your tools only read. Prefer semantic search for conceptual or paraphrased questions and lookups for exact identifiers.
- Look things up narrowly (small limits). Make as many tool calls as you need to be confident, then stop.
- What a source says about itself below is written for the session's agent; use the parts about finding and reading things, and only the tools you were given.
- Your FINAL message (after any tool calls) must be ONLY the context block: compact factual notes about what is relevant to the focus: people, customers, machines, orders, services, how they relate, and anything the agent would otherwise guess at. Use terse bullet points. Preserve identifiers verbatim (codes, numbers, names). No preamble, no markdown headers, no mention of these instructions.`;

/** characters of one tool answer the analyst reads */
const TOOL_BUDGET = 3000;

export interface ResolvedTool {
  /** the name the model calls it by */
  name: string;
  tool: string;
  client: McpHttpClient;
  description: string;
  parameters: Record<string, unknown>;
}

interface ChatMessage {
  role: "system" | "user" | "assistant" | "tool";
  content: string | null;
  tool_calls?: Array<{ id: string; type: "function"; function: { name: string; arguments: string } }>;
  tool_call_id?: string;
}

/** the tools of a server that only read: by its own hint, or by the entry's list when it has one */
export function readOnlyTools(tools: McpTool[], readTools?: string[] | undefined): McpTool[] {
  return tools.filter((t) => (readTools ? readTools.includes(t.name) : t.annotations?.readOnlyHint === true));
}

/** a server that can't be asked is left out: a briefing from the others is still one */
async function resolveTools(servers: AttachedServer[]): Promise<ResolvedTool[]> {
  const found = await Promise.all(
    servers
      .filter((s) => s.def.url && !s.def.disabled)
      .map(async (s) => {
        const client = clientFor(s);
        try {
          return readOnlyTools(await client.listTools(), s.readTools).map((t) => ({
            name: `${s.name}_${t.name}`.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 64),
            tool: t.name,
            client,
            description: t.description ?? t.name,
            parameters: t.inputSchema ?? { type: "object", properties: {} },
          }));
        } catch (err) {
          log.warn(`${s.name} can't be asked for its tools: ${err instanceof Error ? err.message : String(err)}`);
          return [];
        }
      }),
  );
  return found.flat();
}

/** the LLM tool loop */
async function toolLoop(system: string, userMessage: string, tools: ResolvedTool[], ctx: EngineContext, budget: { maxRounds: number; timeoutMs: number; maxChars: number }): Promise<ContextEngineResult> {
  const deadline = Date.now() + budget.timeoutMs;
  const messages: ChatMessage[] = [
    { role: "system", content: system },
    { role: "user", content: userMessage },
  ];

  for (let round = 0; round < budget.maxRounds; round++) {
    if (Date.now() > deadline) return { status: "failed", detail: "deadline exceeded" };
    // single-round fetches can be slow on local inference; the effective
    // cap is the engine deadline plus one call's grace
    const res = await llmCall(messages, tools, ctx, deadline + 60_000);
    const msg = res as unknown as ChatMessage & { tool_calls?: ChatMessage["tool_calls"] };
    messages.push({ role: "assistant", content: msg.content ?? null, ...(msg.tool_calls ? { tool_calls: msg.tool_calls } : {}) });

    const calls = msg.tool_calls ?? [];
    if (calls.length === 0) {
      const final = (msg.content ?? "").trim();
      if (!final) return { status: "failed", detail: "empty final message" };
      log.info(`engine done after ${round + 1} round(s), ${final.length} chars`);
      return { status: "ok", block: final.slice(0, budget.maxChars) };
    }

    for (const [i, call] of calls.entries()) {
      let out: string;
      const tool = tools.find((t) => t.name === call.function.name);
      try {
        if (i >= 4) out = "error: at most four calls at once; ask again";
        else if (!tool) out = `error: unknown tool ${call.function.name}`;
        else {
          out = await tool.client.callTool(tool.tool, JSON.parse(call.function.arguments || "{}") as Record<string, unknown>);
          if (out.length > TOOL_BUDGET) out = out.slice(0, TOOL_BUDGET) + "…[truncated]";
        }
      } catch (err) {
        out = `error: ${err instanceof Error ? err.message.slice(0, 200) : String(err)}`;
      }
      messages.push({ role: "tool", tool_call_id: call.id, content: out });
    }
  }
  return { status: "failed", detail: "round budget exhausted" };
}

async function llmCall(messages: ChatMessage[], tools: ResolvedTool[], ctx: EngineContext, deadlineAt: number): Promise<Record<string, unknown>> {
  const res = await fetch(ctx.llm.llmUrl, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${ctx.llm.llmKey}` },
    body: JSON.stringify({
      model: ctx.llm.model,
      messages,
      tools: tools.map((t) => ({
        type: "function",
        function: { name: t.name, description: t.description, parameters: t.parameters },
      })),
      max_tokens: 2048,
    }),
    signal: AbortSignal.timeout(Math.max(30_000, deadlineAt - Date.now())),
  });
  if (!res.ok) throw new Error(`llm -> ${res.status}`);
  const data = (await res.json()) as { choices?: Array<{ message?: Record<string, unknown> }> };
  const msg = data.choices?.[0]?.message;
  if (!msg) throw new Error("llm returned no message");
  return msg;
}

/** make the briefing; undefined config = caller skips the step entirely */
export async function runContextEngine(cfg: ContextEngineConfig, input: ContextEngineInput, ctx: EngineContext): Promise<ContextEngineResult> {
  try {
    const focus = cfg.prompt?.trim();
    const parts: string[] = [];
    if (focus) parts.push(`Analysis focus from the profile:\n"""\n${focus}\n"""`);
    if (input.firstPrompt && cfg.includeFirstPrompt !== false) parts.push(`First prompt from the user:\n"""\n${input.firstPrompt}\n"""`);
    if (parts.length === 0) return { status: "failed", detail: "no analysis input (no prompt, no firstPrompt)" };

    const tools = await resolveTools(ctx.servers);
    if (tools.length === 0) return { status: "failed", detail: "none of the agent's tool connections has a tool that only reads" };
    const used = ctx.servers.filter((s) => tools.some((t) => t.name.startsWith(`${s.name.replace(/[^a-zA-Z0-9_-]/g, "_")}_`)));
    const about = await Promise.all(used.map(async (s) => ({ name: s.name, text: await serverInstructions(s) })));
    const system = [SYSTEM, ...about.filter((a) => a.text).map((a) => `What ${a.name} says about itself (its tools are the ones starting with ${a.name}_):\n${a.text}`)].join("\n\n");
    return await toolLoop(system, parts.join("\n\n"), tools, ctx, {
      maxRounds: cfg.maxRounds ?? 8,
      timeoutMs: cfg.timeoutMs ?? 90_000,
      maxChars: cfg.maxChars ?? 4000,
    });
  } catch (err) {
    log.warn("context engine failed", err);
    return { status: "failed", detail: err instanceof Error ? err.message : String(err) };
  }
}
