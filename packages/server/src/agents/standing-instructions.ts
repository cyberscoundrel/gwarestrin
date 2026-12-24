/**
 * An agent's standing instructions, on every turn (the standing-instructions extension injects
 * <home>/standing-instructions.md): what its sources are, what its profile says it's for, and what each attached MCP
 * server says about using it. The servers' own words go in because the MCP adapter lists a server's tools only when
 * the agent asks, so an agent can't follow steps it never saw.
 *
 * An agent another service made has that service's instructions instead, word for word (host-spec.ts).
 */

/** a source an agent can answer from: one of its tool connections */
export interface SourceInfo {
  name: string;
  /** the organization's words for what it's for (Workspaces), if written */
  description?: string | undefined;
  /** for databases: its tables and fields */
  digest?: string | null | undefined;
  /** the server's own instructions */
  instructions?: string | null | undefined;
}

const indent = (text: string) => text.split("\n").map((l) => `   ${l}`).join("\n");

/** how a server's own names for its tools are called here (pi's MCP adapter) */
const callingNote = (name: string) =>
  `What ${name} says about using it. It names its tools plainly; call them through the mcp tool with the connection's name in front, for example its tool "search" as {"tool": "${name}_search", "args": {...}}.`;

export function buildStandingInstructions({ connections, profileInstructions }: { connections: SourceInfo[]; profileInstructions?: string | undefined }): string {
  const parts: string[] = [];
  // the ones that say how to use them first: what they hold is not in their tools' names alone
  const ordered = [...connections.filter((c) => c.instructions), ...connections.filter((c) => !c.instructions)];
  if (ordered.length) {
    const lines = ["Your sources", "", "You work for one person in an organization. Answer from these, in this order:"];
    ordered.forEach((c, i) => {
      const about = c.description ?? (c.instructions ? "see what it says about itself below" : "(your organization hasn't described this connection; its tools say what they do)");
      lines.push(`${i + 1}. ${c.name}: ${about}`);
      if (c.digest) lines.push(`   What it holds:\n${indent(c.digest)}`);
    });
    if (ordered.some((c) => !c.instructions)) {
      lines.push("   For a connected system: look up what you need directly, with a filter (a customer code, a job number, a name). Never read a whole table to search it, and don't page through tables to see what's there.");
    }
    parts.push(lines.join("\n"));
  }
  if (profileInstructions?.trim()) parts.push(`What you're for (from your profile)\n\n${profileInstructions.trim()}`);
  for (const c of ordered) if (c.instructions) parts.push(`${callingNote(c.name)}\n\n${c.instructions}`);
  return parts.join("\n\n");
}
