import { describe, expect, it } from "vitest";
import { sidecarDefFromLabels, syncSidecars, type ContainerSummary } from "../src/discovery/sidecars.js";

/** registry stub (no persistence) */
function stubRegistry(existing: Record<string, { url?: string }> = {}) {
  const store = { ...existing };
  return {
    get: (name: string) => store[name],
    list: () => store,
    put: async (name: string, def: { url: string }) => {
      store[name] = def;
    },
    store,
  };
}

describe("sidecarDefFromLabels", () => {
  it("builds a def from mcp labels", () => {
    const d = sidecarDefFromLabels("my-mcp", {
      "gwarestrin.mcp.enable": "true",
      "gwarestrin.mcp.port": "9000",
      "gwarestrin.mcp.path": "/mcp/",
      "gwarestrin.mcp.description": "test sidecar",
    });
    expect(d).toEqual({
      key: "my-mcp",
      url: "http://my-mcp:9000/mcp/",
      description: "test sidecar (managed)",
    });
  });

  it("honors the name label and bearer auth", () => {
    const d = sidecarDefFromLabels("container-x", {
      "gwarestrin.mcp.enable": "true",
      "gwarestrin.mcp.name": "api-key",
      "gwarestrin.mcp.auth": "bearer",
      "gwarestrin.mcp.bearer-env": "API_KEY",
    });
    expect(d?.key).toBe("api-key");
    expect(d?.auth).toBe("bearer");
    expect(d?.bearerTokenEnv).toBe("API_KEY");
  });

  it("takes the page and the credential's name; the credential wins over an env bearer", () => {
    const labels = { "gwarestrin.mcp.page": "http://${instance.name}.example/x/", "gwarestrin.mcp.credential": "notes", "gwarestrin.mcp.auth": "bearer", "gwarestrin.mcp.bearer-env": "OLD" };
    expect(sidecarDefFromLabels("notes", labels)).toMatchObject({ page: "http://${instance.name}.example/x/", credential: "notes" });
    expect(sidecarDefFromLabels("notes", labels)).not.toHaveProperty("auth");
    expect(sidecarDefFromLabels("notes", { "gwarestrin.mcp.page": "javascript:alert(1)" })).not.toHaveProperty("page");
    expect(sidecarDefFromLabels("notes", { "gwarestrin.mcp.credential": "../x" })).toBeNull();
  });

  it("returns null for bearer auth without an env label", () => {
    const d = sidecarDefFromLabels("c", { "gwarestrin.mcp.enable": "true", "gwarestrin.mcp.auth": "bearer" });
    expect(d).toBeNull();
  });
});

describe("syncSidecars", () => {
  const container = (name: string, labels: Record<string, string>, ip = "172.31.99.50"): ContainerSummary => ({
    Names: [`/${name}`],
    Labels: labels,
    NetworkSettings: { Networks: { backend: { IPAddress: ip } } },
  });

  it("registers labeled mcp containers and skips net-only ones", async () => {
    const reg = stubRegistry();
    await syncSidecars(
      [
        container("a-mcp", { "gwarestrin.mcp.enable": "true", "gwarestrin.mcp.port": "8000" }),
        container("litellm", { "gwarestrin.net": "true" }),
      ],
      reg,
    );
    expect(reg.store["a-mcp"]?.url).toBe("http://a-mcp:8000/mcp");
    expect(reg.store["litellm"]).toBeUndefined();
  });

  it("where another deployment runs a service of the same name, its own counts", async () => {
    const of = (id: string, project: string, service: string, port: string) => ({ ...container(`${project}-${service}-1`, { "com.docker.compose.project": project, "com.docker.compose.service": service, "gwarestrin.mcp.enable": "true", "gwarestrin.mcp.port": port }), Id: id });
    const all = [of("a".repeat(64), "one", "app", "1"), of("b".repeat(64), "one", "notes", "8000"), of("c".repeat(64), "two", "notes", "9000"), of("d".repeat(64), "two", "erp", "5000")];
    const reg = stubRegistry();
    await syncSidecars(all, reg, "a".repeat(12));
    expect(reg.store.notes?.url).toBe("http://notes:8000/mcp");
    // one it has none of itself is still found, as before
    expect(reg.store.erp?.url).toBe("http://erp:5000/mcp");
  });

  it("adopts a matching hand-registered entry but never foreign ones", async () => {
    const reg = stubRegistry({
      notesrv: { url: "http://notes:8000/mcp", description: "hand-made" },
      other: { url: "http://elsewhere:1/x" },
    });
    await syncSidecars(
      [
        container("notes", { "gwarestrin.mcp.enable": "true", "gwarestrin.mcp.port": "8000", "gwarestrin.mcp.name": "notesrv" }),
        container("rogue", { "gwarestrin.mcp.enable": "true", "gwarestrin.mcp.name": "other", "gwarestrin.mcp.port": "1" }),
      ],
      reg,
    );
    expect(reg.store.notesrv?.description).toContain("(managed)");
    // 'other' points at elsewhere:1, not //rogue: — untouched
    expect(reg.store.other?.url).toBe("http://elsewhere:1/x");
  });
});
