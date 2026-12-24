/**
 * Standing instructions every agent with the knowledge graph gets on every
 * turn (graph-context injects <home>/standing-instructions.md). Tool
 * descriptions alone aren't enough: pi-mcp-adapter lists a server's tools
 * only when the agent asks, so an agent can't follow steps it never saw.
 *
 * The text is ./instructions/chat.ts. An agent another service made has that
 * service's own instructions instead, word for word (host-spec.ts).
 */
import { buildChatInstructions } from "./instructions/chat.js";
import type { SourceInfo } from "./instructions/types.js";

export { RECORD_INSTRUCTIONS, SHARING_INSTRUCTIONS, buildChatInstructions } from "./instructions/chat.js";
export type { SourceInfo } from "./instructions/types.js";

/** a chat agent's standing instructions: its sources in order, its profile, the knowledge-graph procedures */
export function buildStandingInstructions(input: { graph: boolean; connections: SourceInfo[]; profileInstructions?: string | undefined }): string {
  return buildChatInstructions(input);
}
