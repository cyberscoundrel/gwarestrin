import fastifyStatic from "@fastify/static";
import Fastify from "fastify";
import { existsSync } from "node:fs";
import path from "node:path";
import { AgentManager } from "./agents/manager.js";
import { AgentStore } from "./agents/store.js";
import { loadConfig } from "./config.js";
import { registerAgentRoutes } from "./http/agents.js";
import { ProfileStore } from "./agents/profiles.js";
import { registerFileRoutes } from "./http/files.js";
import { registerGraphQueueRoutes } from "./http/graph-queue.js";
import { graphRag, registerKnowledgeRoutes } from "./http/knowledge.js";
import { registerInstanceRoutes } from "./http/instances.js";
import { GraphPool } from "./agents/graph-pool.js";
import { instanceSettings } from "./instance/settings.js";
import { registerMcpRoutes } from "./http/mcp.js";
import { registerProviderRoutes } from "./http/providers.js";
import { McpRegistryStore } from "./mcp/registry-store.js";
import { ProviderRegistry } from "./providers/registry.js";
import { scoped } from "./util/log.js";
import { registerWs } from "./ws/connection.js";
import { startSidecarDiscovery } from "./discovery/sidecars.js";
import { onInstanceMetadataChange, startInstanceMetadata } from "./instance/metadata.js";

const log = scoped("server");

async function main(): Promise<void> {
  const config = loadConfig();
  const app = Fastify({
    logger: false,
    bodyLimit: 64 * 1024 * 1024,
  });

  const registry = new ProviderRegistry();
  await registry.load(config.providersFile).catch((err) => {
    log.error("provider registry load failed", err);
    // continue with whatever loaded; first-party only
  });

  const store = new AgentStore(config.stateDir);
  await store.load();

  const mcpRegistry = new McpRegistryStore(config.stateDir);
  await mcpRegistry.load();

  const profiles = new ProfileStore(config.stateDir);
  await profiles.load();

  const manager = new AgentManager(config, registry, store, mcpRegistry, profiles);

  app.get("/api/health", async () => ({
    status: "ok",
    service: "gwarestrin",
    version: process.env.npm_package_version ?? "0.1.0",
    time: new Date().toISOString(),
  }));

  await registerProviderRoutes(app, config, registry);
  await registerAgentRoutes(app, config, manager);
  await registerFileRoutes(app, config, manager);
  await registerGraphQueueRoutes(app);
  // the graph worker pool: threads run here only when graph-rag takes this workspace for the organization's root
  const graphPool = new GraphPool(manager, (p, init) => graphRag(manager, p, init), () => instanceSettings().maxAgents ?? config.maxAgents);
  await registerKnowledgeRoutes(app, manager, graphPool);
  await registerInstanceRoutes(app, registry);
  await registerMcpRoutes(app, mcpRegistry);
  await registerWs(app, config, manager);
  startSidecarDiscovery(process.env.DOCKER_PROXY_URL, mcpRegistry);
    startInstanceMetadata({
    ...(process.env.GWARESTRIN_INSTANCE_METADATA ? { metadataPath: process.env.GWARESTRIN_INSTANCE_METADATA } : {}),
    stateDir: config.stateDir,
  });
  // instance settings apply to running agents too
  onInstanceMetadataChange(() => manager.applyInstanceSettings());
  graphPool.start();

  if (existsSync(config.webDistDir)) {
    await app.register(fastifyStatic, {
      root: config.webDistDir,
      prefix: "/",
    });
    app.setNotFoundHandler(async (req, reply) => {
      // SPA fallback: serve index.html for non-API paths
      if (!req.url.startsWith("/api/")) {
        return reply.sendFile("index.html");
      }
      return reply.code(404).send({ error: "not found" });
    });
    log.info(`serving web bundle from ${config.webDistDir}`);
  } else {
    log.info("no web bundle found; API-only mode");
  }

  const shutdown = async (signal: string) => {
    log.info(`${signal} received, shutting down`);
    await manager.stopAll().catch(() => {});
    await app.close().catch(() => {});
    process.exit(0);
  };
  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));

  await app.listen({ port: config.port, host: config.host });
  log.info(`listening on ${config.host}:${config.port} (state: ${path.resolve(config.stateDir)})`);
  log.info(
    `providers: ${registry.list().map((p) => `${p.id}${p.degraded ? " (degraded)" : ""}`).join(", ") || "none"}`,
  );
}

main().catch((err) => {
  log.error("fatal", err);
  process.exit(1);
});
