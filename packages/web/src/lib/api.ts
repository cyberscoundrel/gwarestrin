import type { AgentRecord, AgentRuntimeSummary, ModelLabel, ModelView, ProfileRecord, ProviderView, UpsertProfileInput } from "@gwarestrin/shared";
import type { McpServerDef } from "@gwarestrin/shared";

export type { McpServerDef };

async function json<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? `${res.status} ${res.statusText}`);
  }
  return (await res.json()) as T;
}

export interface AgentWithRuntime extends AgentRecord {
  runtime?: AgentRuntimeSummary | undefined;
}

export interface WorkspaceSettings {
  maxAgents: number;
  mcp: "all" | string[];
  providers: "all" | string[];
}

export interface WorkspaceView {
  name: string;
  tier: string;
  status: string;
  runtime: string;
  container: string;
  managedBy: string;
  settings: WorkspaceSettings;
}

export interface WorkspacesView {
  enabled?: boolean;
  instances: WorkspaceView[];
  defaults?: WorkspaceSettings;
  choices?: { providers: string[]; mcp: string[] };
  /** what each tool connection is for (organization-wide) */
  connections?: Record<string, string>;
  history?: Array<{ at: string; by: string; name: string; prev?: WorkspaceSettings; next?: WorkspaceSettings; connections?: string[] }>;
}

/** every model the providers offer, with the organization's labels (admins) */
export interface ModelCatalog {
  /** false: this workspace's metadata carries no labels yet, so none are enforced */
  enforced: boolean;
  providers: Array<{
    id: string;
    description: string | null;
    tier: "local" | "cloud";
    degraded: boolean;
    models: Array<{ key: string; id: string; name: string; contextWindow: number; source: string; label: ModelLabel | null }>;
  }>;
  /** labeled, but no provider offers it right now */
  missing: Array<{ key: string; label: ModelLabel }>;
}
export type LabelInput = Pick<ModelLabel, "tier" | "hosting" | "notes">;

export const api = {
  async me(): Promise<{ username: string; authed: boolean }> {
    return json(await fetch("/api/me"));
  },
  async listAgents(): Promise<AgentWithRuntime[]> {
    const r = await json<{ agents: AgentWithRuntime[] }>(await fetch("/api/agents"));
    return r.agents;
  },
  async createAgent(input: {
    name: string;
    profileId?: string;
    model?: { provider: string; modelId: string } | null;
    mcpServers?: string[];
    firstPrompt?: string;
  }): Promise<{ agent: AgentWithRuntime; runtime?: AgentRuntimeSummary; analysis?: string }> {
    return json(
      await fetch("/api/agents", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(input),
      }),
    );
  },
  exportUrl(id: string): string {
    return `/api/agents/${id}/export`;
  },
  async patchAgent(
    id: string,
    patch: Partial<{
      name: string;
      model: { provider: string; modelId: string } | null;
      providers: string[];
      enabledModels: string[];
      thinkingLevel: string;
      mcpServers: string[];
    }>,
  ): Promise<AgentWithRuntime> {
    const r = await json<{ agent: AgentWithRuntime }>(
      await fetch(`/api/agents/${id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(patch),
      }),
    );
    return r.agent;
  },
  async deleteAgent(id: string, purge: boolean): Promise<void> {
    const res = await fetch(`/api/agents/${id}?purge=${purge}`, { method: "DELETE" });
    if (!res.ok && res.status !== 204) {
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(body.error ?? `delete failed: ${res.status}`);
    }
  },
  async startAgent(id: string): Promise<AgentRuntimeSummary> {
    const r = await json<{ runtime: AgentRuntimeSummary }>(await fetch(`/api/agents/${id}/start`, { method: "POST" }));
    return r.runtime;
  },
  async stopAgent(id: string): Promise<void> {
    await fetch(`/api/agents/${id}/stop`, { method: "POST" });
  },
  async providers(): Promise<{ providers: ProviderView[]; defaultProvider: string | null; defaultModel: string | null }> {
    return json(await fetch("/api/providers"));
  },
  async modelsFor(provider: ProviderView): Promise<ModelView[]> {
    return provider.models;
  },
  async saveConnections(notes: Record<string, string>): Promise<{ connections: Record<string, string> }> {
    return json(await fetch("/api/instances/connections", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(notes) }));
  },
  /** every model the providers offer, with labels (admins only: 404 elsewhere) */
  async modelCatalog(): Promise<ModelCatalog> {
    return json(await fetch("/api/models/catalog"));
  },
  /** label models ({key: label}) or remove labels ({key: null}) */
  async saveModelLabels(changes: Record<string, LabelInput | null>): Promise<{ models: Record<string, ModelLabel> }> {
    return json(await fetch("/api/models/labels", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(changes) }));
  },
  /** the organization's workspaces (admins only; enabled: false elsewhere) */
  async workspaces(): Promise<WorkspacesView> {
    return json(await fetch("/api/instances"));
  },
  async saveWorkspace(name: string, changes: Partial<WorkspaceSettings>): Promise<{ name: string; settings: WorkspaceSettings }> {
    return json(
      await fetch(`/api/instances/${encodeURIComponent(name)}/settings`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(changes),
      }),
    );
  },
  // ---------- agent profiles ----------
  async listProfiles(): Promise<ProfileRecord[]> {
    const r = await json<{ profiles: ProfileRecord[] }>(await fetch("/api/profiles"));
    return r.profiles;
  },
  async saveProfile(id: string, input: UpsertProfileInput): Promise<ProfileRecord> {
    const r = await json<{ profile: ProfileRecord }>(
      await fetch(`/api/profiles/${encodeURIComponent(id)}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(input),
      }),
    );
    return r.profile;
  },
  async deleteProfile(id: string): Promise<void> {
    const res = await fetch(`/api/profiles/${encodeURIComponent(id)}`, { method: "DELETE" });
    if (!res.ok && res.status !== 204) await json(res);
  },
};

export interface FileEntry {
  name: string;
  type: "file" | "dir" | "symlink" | "other";
  size: number;
  mtime: string;
  mode: number;
}

export const filesApi = {
  async list(agentId: string, path = ""): Promise<FileEntry[]> {
    const r = await json<{ entries: FileEntry[] }>(
      await fetch(`/api/agents/${agentId}/files?path=${encodeURIComponent(path)}`),
    );
    return r.entries;
  },
  downloadUrl(agentId: string, path: string): string {
    return `/api/agents/${agentId}/files/download?path=${encodeURIComponent(path)}`;
  },
  async upload(agentId: string, dir: string, files: FileList | File[]): Promise<void> {
    const fd = new FormData();
    for (const f of files) fd.append("file", f, f.name);
    const res = await fetch(`/api/agents/${agentId}/files/upload?path=${encodeURIComponent(dir)}`, {
      method: "POST",
      body: fd,
    });
    await json(res);
  },
  async remove(agentId: string, path: string): Promise<void> {
    const res = await fetch(`/api/agents/${agentId}/files?path=${encodeURIComponent(path)}`, { method: "DELETE" });
    if (res.status !== 204) await json(res);
  },
  async mkdir(agentId: string, path: string): Promise<void> {
    const res = await fetch(`/api/agents/${agentId}/files/mkdir`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ path }),
    });
    await json(res);
  },
};

export const mcpApi = {
  async list(): Promise<Record<string, McpServerDef>> {
    return (await mcpApi.view()).servers;
  },
  /** the connections, and the address of each one's own page for people (where it declares one) */
  async view(): Promise<{ servers: Record<string, McpServerDef>; pages: Record<string, string> }> {
    const r = await json<{ servers: Record<string, McpServerDef>; pages?: Record<string, string> }>(await fetch("/api/mcp"));
    return { servers: r.servers, pages: r.pages ?? {} };
  },
  /** liveness probe per registry server (server-side, so container-network urls work) */
  async status(): Promise<Record<string, { reachable: boolean | null; httpStatus?: number; ms?: number }>> {
    const r = await json<{ servers: Array<{ name: string; reachable: boolean | null; httpStatus?: number; ms?: number }> }>(
      await fetch("/api/mcp/status"),
    );
    return Object.fromEntries(r.servers.map((s) => [s.name, s]));
  },
  async put(name: string, def: McpServerDef): Promise<Record<string, McpServerDef>> {
    const r = await json<{ servers: Record<string, McpServerDef> }>(
      await fetch(`/api/mcp/${encodeURIComponent(name)}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(def),
      }),
    );
    return r.servers;
  },
  async remove(name: string): Promise<Record<string, McpServerDef>> {
    const r = await json<{ servers: Record<string, McpServerDef> }>(
      await fetch(`/api/mcp/${encodeURIComponent(name)}`, { method: "DELETE" }),
    );
    return r.servers;
  },
};
