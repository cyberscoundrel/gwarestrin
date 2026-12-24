import { createHmac } from "node:crypto";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { AgentRecord, InstanceMetadata } from "@gwarestrin/shared";
import { mcpSecretsFor, scaffoldAgent, STANDING_INSTRUCTIONS_FILE } from "../src/agents/scaffold.js";
import { writeHostSpec } from "../src/agents/host-spec.js";
import { pagesOf } from "../src/http/mcp.js";
import { startInstanceMetadata, substituteInstanceValue } from "../src/instance/metadata.js";
import { attachedServers } from "../src/mcp/attached.js";
import { bearerFor, credentialEnv } from "../src/mcp/credentials.js";
import { McpRegistryStore } from "../src/mcp/registry-store.js";
import { ProviderRegistry } from "../src/providers/registry.js";
import { mockMcp } from "./mock-mcp.js";

const KEY = "k".repeat(64);
const agent = (over: Partial<AgentRecord> = {}): AgentRecord => ({ id: "agent-1", name: "a", createdAt: "", status: "stopped", profileId: "floor", model: null, mcpServers: ["notes", "mail"], gondolin: { allowedHosts: [], secrets: {} }, ...over });
const notes = mockMcp({ instructions: "Search with search before you answer." });
let url = "";
let stateDir = "";
let metadata: InstanceMetadata;

beforeAll(async () => {
  await new Promise((r) => notes.server.listen(0, "127.0.0.1", () => r(undefined)));
  url = `http://127.0.0.1:${(notes.server.address() as AddressInfo).port}/mcp`;
  stateDir = await mkdtemp(path.join(tmpdir(), "gw-attached-"));
  metadata = {
    version: 1,
    instance: { name: "alice" },
    values: { credentials: { notes: { url: new URL(url).origin, signingKey: KEY }, mail: { url: "http://mail:80", token: "alices-own" } } },
  };
  const file = path.join(stateDir, "instance.json");
  await writeFile(file, JSON.stringify(metadata));
  startInstanceMetadata({ metadataPath: file, stateDir });
});
afterAll(() => void notes.server.close());

describe("an MCP server's credential", () => {
  it("with a signing key: a signed assertion of the person, the agent and its profile, and nothing else", () => {
    const bearer = bearerFor({ credential: "notes", url }, agent(), metadata, 1_700_000_000_000)!;
    const [prefix, body, sig] = bearer.split(".") as [string, string, string];
    expect(prefix).toBe("gwas1");
    expect(JSON.parse(Buffer.from(body, "base64url").toString())).toEqual({ sub: "alice", agent: "agent-1", profile: "floor", iat: 1_700_000_000 });
    expect(sig).toBe(createHmac("sha256", KEY).update(`gwas1.${body}`).digest("base64url"));
  });

  it("without one: the person's own token", () => {
    expect(bearerFor({ credential: "mail", url: "http://mail/mcp" }, agent(), metadata)).toBe("alices-own");
  });

  it("goes only where it was issued for, and an unknown one is none", () => {
    expect(bearerFor({ credential: "notes", url: "http://elsewhere:8000/mcp" }, agent(), metadata)).toBeNull();
    expect(bearerFor({ credential: "mail", url: "http://mail:8080/mcp" }, agent(), metadata)).toBeNull();
    expect(bearerFor({ credential: "toString", url }, agent(), metadata)).toBeNull();
    expect(bearerFor({ credential: "nope", url }, agent(), metadata)).toBeNull();
  });

  it("can't be written into any other server's headers", () => {
    expect(substituteInstanceValue("${values.credentials.notes.signingKey}", metadata).ok).toBe(false);
    expect(substituteInstanceValue("${values.credentials.mail.token}", metadata).ok).toBe(false);
  });

  it("no two servers share an env name", () => {
    expect(credentialEnv("a-b")).not.toBe(credentialEnv("a.b"));
    expect(credentialEnv("notes")).toMatch(/^MCP_NOTES_[0-9A-F]{6}_TOKEN$/);
  });
});

describe("what an agent is given", () => {
  it("its config names the credential, its process gets it, its instructions carry the server's own", async () => {
    const mcp = new McpRegistryStore(stateDir);
    await mcp.put("notes", { url, credential: "notes", page: "http://${instance.name}.example/notes/" });
    await mcp.put("mail", { url: "http://elsewhere/mcp", credential: "mail" });
    const registry = new ProviderRegistry();
    await registry.load(undefined);
    const a = agent();
    const dirs = await scaffoldAgent(stateDir, a, registry, stateDir, mcp, { profileInstructions: "Plan maintenance." });
    const config = JSON.parse(await readFile(path.join(dirs.workspace, ".mcp.json"), "utf8"));
    // mail points somewhere its credential isn't for: left out, not called without it
    expect(config.mcpServers).toEqual({ notes: { url, auth: "bearer", bearerTokenEnv: credentialEnv("notes") } });
    const secrets = mcpSecretsFor(dirs, a, mcp);
    expect(Object.keys(secrets)).toEqual([credentialEnv("notes")]);
    expect(JSON.stringify(config)).not.toContain(secrets[credentialEnv("notes")]);

    const text = await readFile(path.join(dirs.home, STANDING_INSTRUCTIONS_FILE), "utf8");
    expect(text).toContain("Search with search before you answer.");
    expect(text).toContain('{"tool": "notes_some_tool", "args": {...}}');
    expect(text.indexOf("Plan maintenance.")).toBeLessThan(text.indexOf("Search with search"));
    // asked as this agent, so the server can fit them to it
    expect(notes.auth.every((x) => x?.startsWith("Bearer gwas1."))).toBe(true);
  });

  it("an agent another service made gets that service's credentials, never this workspace's", async () => {
    const mcp = new McpRegistryStore(stateDir);
    await mcp.put("notes", { url, credential: "notes" });
    const a = agent({ id: "hosted-1", hosted: { labels: {} }, mcpServers: ["notes"] });
    const root = path.join(stateDir, "hosted-root");
    writeHostSpec(root, { instructions: "x", mcpServers: { notes: { url, headers: { Authorization: "Bearer theirs" } } } });
    expect(mcpSecretsFor({ root }, a, mcp)).toEqual({ HOSTED_MCP_NOTES_TOKEN: "theirs" });
  });

  it("a server's page is a link with this workspace's name in it; anything but a web address is none", () => {
    expect(
      pagesOf({
        notes: { url, page: "http://${instance.name}.example/notes/" },
        local: { url, page: "/notes/" },
        gone: { url, page: "http://x/${values.nope}" },
        secret: { url, page: "http://x/${values.credentials.mail.token}" },
        script: { url, page: "javascript:alert(1)" },
        plain: { url },
      }),
    ).toEqual({ notes: "http://alice.example/notes/", local: "/notes/" });
  });

  it("an entry without a credential is passed as it is", () => {
    expect(attachedServers({ mail: { url: "http://mail/mcp" } }, agent({ mcpServers: ["mail"] }))).toEqual([{ name: "mail", def: { url: "http://mail/mcp" } }]);
  });
});
