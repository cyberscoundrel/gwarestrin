// gwarestrin tenant provisioner — authentik is the control plane.
//
// Polls the identity provider for users holding a gw role (tier group) and
// reconciles one gwarestrin instance per user:
//   grant   -> authentik tenant objects + graph token + instance metadata
//              + docker container + traefik route
//   revoke  -> lockout (container stopped, token denied, tenant-group
//              membership removed) while preserving state for re-grant
// The instances themselves stay identity-agnostic: they only ever see the
// instance-metadata contract (hot-reloaded files).
//
// Env:
//   AUTHENTIK_URL, AUTHENTIK_TOKEN   control-plane API
//   DOCKER_API                       write-scoped socket proxy
//   DOMAIN (gw.home)                 tenant subdomain base
//   TIER_GROUPS  "gw-admin:admin,gw-user:user"   role group -> tier
//   SEED_TENANTS "admin,alice,bob"   pre-existing tenants (no object creation)
//   KVM_GID, POLL_SECONDS            container tuning
//   ORG_ROOT_GROUP (org)             root of the position tree (see below)
//   OPS_PORT (8081)                  operations API for the admin's dashboard
//                                    (backend network only; see ops.mjs)
//   TENANT_MAX_AGENTS (2)            default per-workspace agent limit
//   OPENSHELL_*                      OpenShell tenancy (see openshell.mjs);
//                                    OPENSHELL_TENANTS run on that runtime

import { appendFileSync, chmodSync, chownSync, readFileSync, statSync, writeFileSync, existsSync } from "node:fs";
import * as openshell from "./openshell.mjs";
import { applySettingsUpdate, defaultSettings, normalizeSettings } from "./instance-settings.mjs";
import { graphCredential, graphPagesRoutes } from "./graph-pages.mjs";
import { startOpsServer } from "./ops.mjs";
import { applyLabelUpdate, normalizeLabels } from "./model-labels.mjs";

const AUTH_URL = (process.env.AUTHENTIK_URL ?? "http://authentik-server:9000").replace(/\/+$/, "");
const AUTH_TOKEN = process.env.AUTHENTIK_TOKEN ?? "";
const DOCKER = (process.env.DOCKER_API ?? "http://docker-proxy-write:2375").replace(/\/+$/, "");
const DOMAIN = process.env.DOMAIN ?? "gw.home";
const POLL = Number(process.env.POLL_SECONDS ?? 30);
const KVM_GID = process.env.KVM_GID ?? "993";
const SEED = new Set((process.env.SEED_TENANTS ?? "admin,alice,bob").split(",").map((s) => s.trim()).filter(Boolean));
const TIERS = Object.fromEntries(
  (process.env.TIER_GROUPS ?? "gw-admin:admin,gw-user:user")
    .split(",")
    .map((p) => p.split(":").map((s) => s.trim()))
    .filter((p) => p.length === 2),
);
const INSTANCES_DIR = "/data/instances";
// bind mounts in created containers resolve on the HOST, so the provisioner
// needs the host-side paths of the shared files
const HOST_BASE = (process.env.HOST_BASE ?? "/home/cyber/gwarestrin").replace(/\/+$/, "");
const GRAPH_CONFIG_DIR = "/data/graph-rag-config";
const ORG_ROOT_GROUP = process.env.ORG_ROOT_GROUP ?? "org";
const TRAEFIK_DIR = "/data/traefik";

const log = (...a) => console.log(new Date().toISOString(), "[provisioner]", ...a);
// agent sandbox image the OpenShell gateway pulls (in-compose registry)
const OPENSHELL_IMAGE = process.env.OPENSHELL_IMAGE ?? "registry:5443/gwarestrin-agent:dev";
const onOpenShell = (name) => openshell.enabled() && openshell.TENANTS.has(name);

async function ak(method, path, body) {
  const res = await fetch(`${AUTH_URL}/api/v3${path}`, {
    method,
    headers: { authorization: `Bearer ${AUTH_TOKEN}`, "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(20_000),
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch { /* html error pages */ }
  if (!res.ok) throw new Error(`authentik ${method} ${path} -> ${res.status}: ${text.slice(0, 140)}`);
  return json;
}

async function docker(method, path, body) {
  const res = await fetch(`${DOCKER}${path}`, {
    method,
    headers: { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(30_000),
  });
  const text = await res.text();
  if (!res.ok && res.status !== 304 && res.status !== 404) {
    throw new Error(`docker ${method} ${path} -> ${res.status}: ${text.slice(0, 140)}`);
  }
  let json = null;
  try { json = JSON.parse(text); } catch { /* empty */ }
  return { status: res.status, json };
}

const slug = (name) => name.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/^-+|-+$/g, "");
// many authentik list endpoints silently ignore unknown query params — fetch
// the full list and match exactly client-side
async function akFind(path, match) {
  const res = await ak("GET", path);
  return (res.results ?? []).find(match);
}
const readJson = (p, fallback) => (existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : fallback);
const osh = openshell.enabled() ? openshell.createOpenShell({ ak, akFind, log }) : null;
const writeIfChanged = (p, content) => {
  if (existsSync(p) && readFileSync(p, "utf8") === content) return false;
  writeFileSync(p, content);
  return true;
};
/** as writeIfChanged, readable by its owner only */
const writePrivate = (p, content) => {
  if (!existsSync(p)) writeFileSync(p, "", { mode: 0o600 });
  chmodSync(p, 0o600);
  return writeIfChanged(p, content);
};
const randomToken = () => [...crypto.getRandomValues(new Uint8Array(24))].map((b) => b.toString(16).padStart(2, "0")).join("");

// ---------- desired tenants from tier-group membership ----------

async function desiredTenants() {
  const wanted = new Map(); // username -> tier
  for (const [group, tier] of Object.entries(TIERS)) {
    const res = await ak("GET", `/core/groups/?name=${encodeURIComponent(group)}`);
    for (const g of res.results ?? []) {
      const members = g.users_obj ?? [];
      for (const u of members) {
        const name = slug(u.username);
        if (!name) continue;
        // admin tier wins when a user holds both roles
        if (!wanted.has(name) || tier === "admin") wanted.set(name, tier);
      }
    }
  }
  return wanted;
}

// ---------- authentik tenant objects (non-seed tenants) ----------

async function ensureFlowPks() {
  const authz = await akFind("/flows/instances/", (f) => f.slug === "default-provider-authorization-implicit-consent");
  const inval = await akFind("/flows/instances/", (f) => f.slug === "default-invalidation-flow");
  return { authorization: authz?.pk, invalidation: inval?.pk };
}

async function ensureTenantObjects(name, tier, flows, userId) {
  // tenant group (owner-only membership drives the access policy)
  let group = (await ak("GET", `/core/groups/?name=gw-${name}`)).results?.find((g) => g.name === `gw-${name}`);
  if (!group) {
    group = await ak("POST", "/core/groups/", { name: `gw-${name}`, attributes: { gw_tenant: name, gw_tier: tier } });
    log(`authentik: group gw-${name} created`);
  }
  const memberIds = (group.users_obj ?? []).map((u) => u.pk);
  const wantedMembers = userId ? [userId] : [];
  if (JSON.stringify([...memberIds].sort()) !== JSON.stringify([...wantedMembers].sort())) {
    await ak("PATCH", `/core/groups/${group.pk}/`, { users: wantedMembers });
    log(`authentik: group gw-${name} membership -> [${wantedMembers.join(",")}]`);
  }

  // expression policy: tenant-group membership (superusers always pass)
  let policy = await akFind("/policies/expression/", (p) => p.name === `gw-${name}-access`);
  const expr = `return request.user.is_superuser or request.user.ak_groups.filter(name="gw-${name}").exists()`;
  if (!policy) {
    policy = await ak("POST", "/policies/expression/", { name: `gw-${name}-access`, expression: expr });
    log(`authentik: policy gw-${name}-access created`);
  }

  // proxy provider
  let provider = await akFind("/providers/proxy/", (p) => p.name === `gw-${name}-provider`);
  if (!provider) {
    provider = await ak("POST", "/providers/proxy/", {
      name: `gw-${name}-provider`,
      external_host: `http://${name}.${DOMAIN}`,
      internal_host: `http://gw-${name}:3000`,
      mode: "forward_single",
      authorization_flow: flows.authorization,
      invalidation_flow: flows.invalidation,
    });
    log(`authentik: provider gw-${name}-provider created`);
  }

  // application
  let app = await akFind("/core/applications/", (a) => a.slug === `gw-${name}`);
  if (!app) {
    app = await ak("POST", "/core/applications/", {
      name: `gw-${name}`,
      slug: `gw-${name}`,
      provider: provider.pk,
      policy_engine_mode: "any",
    });
    log(`authentik: application gw-${name} created`);
  }

  // policy binding (target = the application's binding-model uuid)
  const bindings = (await ak("GET", `/policies/bindings/?target=${app.pbm_uuid}`)).results ?? [];
  if (!bindings.some((b) => b.policy === policy.pk)) {
    await ak("POST", "/policies/bindings/", { policy: policy.pk, target: app.pbm_uuid, order: 0, enabled: true });
    log(`authentik: binding gw-${name}-access -> application created`);
  }

  // attach the provider to the embedded outpost
  const outposts = (await ak("GET", "/outposts/instances/")).results ?? [];
  const outpost = outposts[0];
  if (outpost && !outpost.providers.includes(provider.pk)) {
    await ak("PATCH", `/outposts/instances/${outpost.pk}/`, { providers: [...outpost.providers, provider.pk] });
    log(`authentik: provider gw-${name}-provider bound to outpost`);
  }

  return { groupPk: group.pk };
}

// ---------- position tree (knowledge-graph scoping) ----------
//
// Positions are authentik groups with attributes.gw_position = true (and an
// optional attributes.description); the root is ORG_ROOT_GROUP. A position's
// parent is its one parent group that is also a position; none, or more than
// one, hangs it off the root (only the root sees above it: fail upward).
// Members of a position group hold that position; admin-tier tenants hold the
// root. graph-rag reads the tree from position-map.json and each tenant's
// positions from its token entry.

async function ensurePositionTree() {
  // without member lists: with them, the full listing outlasts the API timeout
  let groups = (await ak("GET", "/core/groups/?page_size=1000&include_users=false&include_children=false")).results ?? [];
  let root = groups.find((g) => g.name === ORG_ROOT_GROUP);
  if (!root) {
    root = await ak("POST", "/core/groups/", {
      name: ORG_ROOT_GROUP,
      attributes: { gw_position: true, description: "The whole organization" },
    });
    log(`authentik: position root ${ORG_ROOT_GROUP} created`);
    groups = [...groups, root];
  }
  const isPosition = (g) => g.pk === root.pk || g.attributes?.gw_position === true;
  const positionGroups = groups.filter(isPosition);
  const ids = new Set(positionGroups.map((g) => g.pk));
  const positions = {};
  const heldBy = new Map(); // tenant name -> position ids
  for (const g of positionGroups) {
    const parents = (g.parents ?? []).filter((p) => ids.has(p));
    if (parents.length > 1) log(`positions: ${g.name} has several position parents; placing it under ${ORG_ROOT_GROUP}`);
    positions[g.pk] = {
      name: g.name,
      parent: g.pk === root.pk ? null : parents.length === 1 ? parents[0] : root.pk,
      ...(typeof g.attributes?.description === "string" ? { description: g.attributes.description } : {}),
    };
    const members = (await ak("GET", `/core/users/?groups_by_pk=${g.pk}&page_size=1000&include_groups=false`)).results ?? [];
    for (const u of members) {
      const name = slug(u.username);
      if (!heldBy.has(name)) heldBy.set(name, []);
      heldBy.get(name).push(g.pk);
    }
  }
  const doc = { version: 1, root: root.pk, positions };
  if (writeIfChanged(`${GRAPH_CONFIG_DIR}/position-map.json`, JSON.stringify(doc, null, 1) + "\n")) {
    log(`positions: map written (${positionGroups.length} position(s))`);
  }
  return { root: root.pk, heldBy, names: new Map(positionGroups.map((g) => [g.pk, g.pk === root.pk ? "Top of the organization" : g.name])) };
}

// ---------- per-workspace settings (instance-settings.mjs) ----------
//
// Set by the organization's admin in the app (through the ops API), delivered
// in each instance's metadata (`settings`) and enforced there live.

const SETTINGS_FILE = `${INSTANCES_DIR}/.instance-settings.json`;
const SETTINGS_LOG = `${INSTANCES_DIR}/.instance-settings-log.jsonl`;
const OPS_TOKEN_FILE = `${INSTANCES_DIR}/.ops-token`;
const OPS_PORT = Number(process.env.OPS_PORT ?? 8081);
const SETTINGS_DEFAULTS = defaultSettings();

// what each tool connection is for (organization-wide; the admin writes them in Workspaces)
const CONNECTIONS_FILE = `${INSTANCES_DIR}/.connections.json`;
const connectionNotes = () => readJson(CONNECTIONS_FILE, { connections: {} }).connections ?? {};

// which models may run agents, and what they are (organization-wide; the admin labels them in Models)
const MODELS_FILE = `${INSTANCES_DIR}/.model-labels.json`;
const modelLabels = () => normalizeLabels(readJson(MODELS_FILE, { models: {} }).models);

const settingsFor = (name) => normalizeSettings(readJson(SETTINGS_FILE, { tenants: {} }).tenants?.[name], SETTINGS_DEFAULTS);

function opsToken() {
  if (!existsSync(OPS_TOKEN_FILE)) {
    writeFileSync(OPS_TOKEN_FILE, randomToken() + randomToken() + "\n", { mode: 0o600 });
    chmodSync(OPS_TOKEN_FILE, 0o600);
    log("ops: token issued");
  }
  return readFileSync(OPS_TOKEN_FILE, "utf8").trim();
}
const OPS_TOKEN = opsToken();

// what services run their agents on the admin's workspace with (its agent-host API): one token, in that workspace's
// metadata and in a file graph-rag reads. The service's file is written from the kept one at every start.
const AGENT_HOST_TOKEN_FILE = `${INSTANCES_DIR}/.agent-host-token`;
function agentHostToken() {
  if (!existsSync(AGENT_HOST_TOKEN_FILE)) {
    writeFileSync(AGENT_HOST_TOKEN_FILE, randomToken() + randomToken() + "\n", { mode: 0o600 });
    chmodSync(AGENT_HOST_TOKEN_FILE, 0o600);
    log("agent host: token issued");
  }
  const token = readFileSync(AGENT_HOST_TOKEN_FILE, "utf8").trim();
  writeIfChanged(`${GRAPH_CONFIG_DIR}/agent-host-token`, token + "\n");
  return token;
}
const AGENT_HOST_TOKEN = agentHostToken();

// what the edge proxy proves itself to graph-rag's pages with (graph-pages.mjs): kept here, in a file graph-rag
// reads and in the proxy's own route file; no workspace ever gets it
const PAGES_SECRET_FILE = `${INSTANCES_DIR}/.graph-pages-secret`;
function pagesSecret() {
  if (!existsSync(PAGES_SECRET_FILE)) {
    writeFileSync(PAGES_SECRET_FILE, randomToken() + randomToken() + "\n", { mode: 0o600 });
    chmodSync(PAGES_SECRET_FILE, 0o600);
    log("graph pages: proxy secret issued");
  }
  const secret = readFileSync(PAGES_SECRET_FILE, "utf8").trim();
  const copy = `${GRAPH_CONFIG_DIR}/pages-proxy-secret`;
  writePrivate(copy, secret + "\n");
  // graph-rag runs as the owner of its config directory, and only it reads this
  const owner = statSync(GRAPH_CONFIG_DIR);
  chownSync(copy, owner.uid, owner.gid);
  return secret;
}
const PAGES_SECRET = pagesSecret();

// ---------- tokens + metadata + routes ----------

function tierCaps(tier) {
  // raw Cypher/SQL bypasses every read filter: admin (root of the org tree) only
  if (tier === "admin") return { read: true, write: "direct", approve: true, raw: true };
  return { read: true, write: "queued" };
}

function ensureToken(name, tier, positions) {
  const p = `${GRAPH_CONFIG_DIR}/token-map.json`;
  const map = readJson(p, { tokens: [] });
  let entry = map.tokens.find((t) => t.user === name);
  let changed = false;
  if (!entry) {
    entry = { token: randomToken(), user: name, caps: tierCaps(tier), positions };
    map.tokens.push(entry);
    changed = true;
    log(`token: created for ${name} (${tier})`);
  } else {
    const caps = tierCaps(tier);
    if (JSON.stringify(entry.caps) !== JSON.stringify(caps)) {
      entry.caps = caps;
      changed = true;
      log(`token: caps restored for ${name} (${tier})`);
    }
    if (JSON.stringify(entry.positions ?? []) !== JSON.stringify(positions)) {
      entry.positions = positions;
      changed = true;
      log(`token: positions for ${name} -> ${positions.length} position(s)`);
    }
  }
  // graph-rag signs its own hosted agents' tokens with the delegation key; the workspace gets another key, which
  // signs only which of its agents is asking (graph-rag/src/assertion.js) and can place an agent nowhere
  for (const key of ["delegationKey", "signingKey"]) {
    if (typeof entry[key] === "string" && entry[key].length >= 64) continue;
    entry[key] = randomToken() + randomToken();
    changed = true;
    log(`token: ${key} issued for ${name}`);
  }
  if (changed) writeIfChanged(p, JSON.stringify(map, null, 1));
  return { signingKey: entry.signingKey };
}

function lockToken(name) {
  const p = `${GRAPH_CONFIG_DIR}/token-map.json`;
  const map = readJson(p, { tokens: [] });
  const entry = map.tokens.find((t) => t.user === name);
  if (!entry) return;
  const denied = { read: false, write: "deny" };
  if (JSON.stringify(entry.caps) !== JSON.stringify(denied)) {
    entry.caps = denied;
    writeIfChanged(p, JSON.stringify(map, null, 1));
    log(`token: denied for ${name} (locked)`);
  }
}

function ensureMetadata(name, tier, { signingKey }, oshValues) {
  const doc = {
    version: 1,
    instance: { name, displayName: `${name} instance` },
    owner: { id: name, displayName: name },
    // openshell: the instance's gateway identity (never substituted into agent config)
    // credentials: what this workspace's MCP servers take from it, by name (never substituted into agent config,
    // like openshell: the instance's own credentials); graph-rag's label names the "graph" one
    values: {
      credentials: { graph: graphCredential(signingKey) },
      ...(oshValues ? { openshell: oshValues } : {}),
      // admins manage the organization's workspaces (never substituted into agent config)
      ...(tier === "admin" ? { ops: { token: OPS_TOKEN, url: `http://provisioner:${OPS_PORT}` } } : {}),
      // services run their agents on the admin's workspace, and on no other (never substituted into agent config)
      ...(tier === "admin" ? { agentHost: { token: AGENT_HOST_TOKEN } } : {}),
    },
    // what this workspace may do (the admin's settings), enforced by its server
    settings: settingsFor(name),
    // what each tool connection is for, for its agents
    connections: connectionNotes(),
    // the models agents may use (only labeled ones), with their labels. Only
    // once the admin has saved labels: before that, nothing is enforced (a
    // deploy doesn't stop every agent before anyone could label a model)
    ...(existsSync(MODELS_FILE) ? { models: modelLabels() } : {}),
  };
  writeIfChanged(`${INSTANCES_DIR}/${name}.json`, JSON.stringify(doc, null, 1) + "\n");
}

// ---------- docker containers ----------

const PROJECT = process.env.COMPOSE_PROJECT ?? "gwarestrin";
const TENANT_IMAGE = process.env.TENANT_IMAGE ?? "gwarestrin:local";
const TENANT_PREFIX = process.env.TENANT_CONTAINER_PREFIX ?? "gw-";
/** compose seeds by their project label; provisioner-made tenants by gwarestrin.project (unlabelled ones
 * predate the label and belong to the default project) */
function ownContainer(labels) {
  const compose = labels["com.docker.compose.project"];
  if (compose) return compose === PROJECT;
  return (labels["gwarestrin.project"] ?? "gwarestrin") === PROJECT;
}

async function tenantContainers() {
  const { json } = await docker("GET", `/containers/json?all=true&filters=${encodeURIComponent(JSON.stringify({ label: ["gwarestrin.tenant"] }))}`);
  const map = new Map(); // tenant -> {id, state, compose}
  for (const c of json ?? []) {
    const tenant = c.Labels?.["gwarestrin.tenant"];
    // the docker API shows every container on the host: only this deployment's own count (a second
    // compose project on the same host must never start or stop the first one's tenants)
    if (!ownContainer(c.Labels ?? {})) continue;
    if (tenant) {
      map.set(tenant, {
        id: c.Id,
        state: c.State,
        names: c.Names?.[0] ?? "",
        runtime: c.Labels?.["gwarestrin.runtime"] ?? "local",
        compose: Boolean(c.Labels?.["com.docker.compose.project"]),
      });
    }
  }
  return map;
}

function tenantContainerSpec(name, tier) {
  const sandboxed = onOpenShell(name);
  const env = [
    "GWARESTRIN_MAX_AGENTS=2",
    "GWARESTRIN_STATE=/var/lib/gwarestrin",
    "GWARESTRIN_PROVIDERS_FILE=/etc/gwarestrin/providers.json",
    "GWARESTRIN_INSTANCE_METADATA=/etc/gwarestrin/instance.json",
    // labeled-sidecar MCP discovery (graph-rag, mssql, ...)
    `DOCKER_PROXY_URL=${process.env.TENANT_DOCKER_PROXY_URL ?? "http://docker-proxy:2375"}`,
    ...(sandboxed
      ? [
          "GWARESTRIN_RUNTIME=openshell",
          `GWARESTRIN_OPENSHELL_GATEWAY=${process.env.OPENSHELL_GATEWAY}`,
          "GWARESTRIN_OPENSHELL_PKI=/etc/gwarestrin/openshell-pki",
          `GWARESTRIN_OPENSHELL_IMAGE=${OPENSHELL_IMAGE}`,
          "GWARESTRIN_OPENSHELL_RESOLVE=names",
          `GWARESTRIN_OPENSHELL_OIDC_ISSUER=${openshell.ISSUER}`,
          "NODE_EXTRA_CA_CERTS=/etc/gwarestrin/openshell-pki/ca.crt",
        ]
      : []),
  ];
  // provider api keys from the host .env, same as compose env_file
  if (existsSync("/data/.env")) {
    for (const line of readFileSync("/data/.env", "utf8").split("\n")) {
      const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
      if (m && !env.some((e) => e.startsWith(`${m[1]}=`))) env.push(`${m[1]}=${m[2]}`);
    }
  }
  return {
    Image: TENANT_IMAGE,
    Labels: { "gwarestrin.tenant": name, "gwarestrin.runtime": sandboxed ? "openshell" : "local", "gwarestrin.project": PROJECT },
    Env: env,
    HostConfig: {
      Mounts: [
        { Type: "volume", Source: `${TENANT_PREFIX}${name}-state`, Target: "/var/lib/gwarestrin" },
        { Type: "bind", Source: `${HOST_BASE}/providers.json`, Target: "/etc/gwarestrin/providers.json", ReadOnly: true },
        { Type: "bind", Source: `${HOST_BASE}/instances/${name}.json`, Target: "/etc/gwarestrin/instance.json", ReadOnly: true },
        ...(sandboxed
          ? [
              // transport credential only (the gateway authorizes the OIDC identity)
              { Type: "bind", Source: `${HOST_BASE}/openshell/pki/ca.crt`, Target: "/etc/gwarestrin/openshell-pki/ca.crt", ReadOnly: true },
              { Type: "bind", Source: `${HOST_BASE}/openshell/pki/client`, Target: "/etc/gwarestrin/openshell-pki/client", ReadOnly: true },
            ]
          : [{ Type: "volume", Source: `${TENANT_PREFIX}${name}-gondolin`, Target: "/home/node/.cache/gondolin" }]),
      ],
      // KVM only for gondolin; OpenShell agents run in the gateway's microVMs
      ...(sandboxed
        ? {}
        : { Devices: [{ PathOnHost: "/dev/kvm", PathInContainer: "/dev/kvm", CgroupPermissions: "rwm" }], GroupAdd: [KVM_GID] }),
      Dns: ["1.1.1.1", "1.0.0.1"],
      ExtraHosts: ["host.docker.internal:host-gateway"],
      RestartPolicy: { Name: "unless-stopped" },
    },
    NetworkingConfig: {
      EndpointsConfig: { [`${process.env.COMPOSE_PROJECT ?? "gwarestrin"}_backend`]: {} },
    },
  };
}

async function ensureContainer(name, tier, containers) {
  let existing = containers.get(name);
  const runtime = onOpenShell(name) ? "openshell" : "local";
  if (existing && !existing.compose && existing.runtime !== runtime) {
    // runtime switch: recreate on the new spec (state volume is kept)
    await docker("DELETE", `/containers/${existing.id}?force=true`);
    log(`docker: container for ${name} removed for runtime ${existing.runtime} -> ${runtime}`);
    containers.delete(name);
    existing = undefined;
  }
  if (existing) {
    if (existing.state !== "running") {
      await docker("POST", `/containers/${existing.id}/start`);
      log(`docker: container for ${name} started`);
    }
    return;
  }
  // seed tenants are compose-managed: their containers come from compose (which needs the instance file this
  // pass just wrote), never from here
  if (SEED.has(name)) return;
  if (existsSync("/data/providers.json") === false) throw new Error("providers.json missing — cannot provision container");
  const spec = tenantContainerSpec(name, tier);
  const created = await docker("POST", `/containers/create?name=${TENANT_PREFIX}${name}`, spec);
  const id = created.json?.Id;
  if (!id) throw new Error(`container create for ${name} failed: ${JSON.stringify(created.json).slice(0, 140)}`);
  // attach to the default (outbound) network too
  const nets = await docker("GET", "/networks?filters=" + encodeURIComponent(JSON.stringify({ name: [`${process.env.COMPOSE_PROJECT ?? "gwarestrin"}_default`] })));
  const netId = nets.json?.[0]?.Id;
  if (netId) await docker("POST", `/networks/${netId}/connect`, { Container: id });
  await docker("POST", `/containers/${id}/start`);
  log(`docker: tenant container gw-${name} created + started (${tier})`);
}

async function lockContainer(name, containers) {
  const existing = containers.get(name);
  if (existing && existing.state === "running") {
    await docker("POST", `/containers/${existing.id}/stop`);
    log(`docker: container for ${name} stopped (locked)`);
  }
}

// ---------- traefik tenant routes ----------

function ensureRoutes(known, containers) {
  const routers = [];
  const services = [];
  for (const name of [...known].sort()) {
    const backend = containers.get(name)?.names
      ? containers.get(name).names.replace(/^\//, "")
      : `gw-${name}`;
    const host = `${name}.${DOMAIN}`;
    routers.push(
      "    gw-" + name + ":\n" +
      "      rule: \"Host(`" + host + "`)\"\n" +
      "      service: gw-" + name + "\n" +
      "      middlewares: [gw-forward-auth]",
    );
    services.push(
      "    gw-" + name + ":\n" +
      "      loadBalancer:\n" +
      "        servers: [{url: \"http://" + backend + ":3000\"}]",
    );
  }
  const content = `# Tenant routers — MANAGED by the provisioner. Edits are overwritten.\nhttp:\n  routers:\n${routers.join("\n")}\n  services:\n${services.join("\n")}\n`;
  writeIfChanged(`${TRAEFIK_DIR}/tenants.yml`, content);
  writePrivate(`${TRAEFIK_DIR}/graph-pages.yml`, graphPagesRoutes(known, { domain: DOMAIN, secret: PAGES_SECRET }));
}

// ---------- reconcile loop ----------

async function reconcile() {
  const desired = await desiredTenants();
  const containers = await tenantContainers();

  // union of tenants we know about (desired + previously provisioned)
  const state = readJson(`${INSTANCES_DIR}/.provisioner-state.json`, { tenants: {} });
  const known = new Set([...desired.keys(), ...Object.keys(state.tenants), ...SEED]);

  // seed tenants that were never recorded
  for (const name of known) {
    if (!state.tenants[name] && (desired.has(name) || SEED.has(name))) {
      state.tenants[name] = { tier: desired.get(name) ?? "user", status: "active" };
    }
  }

  const flows = await ensureFlowPks();
  const tree = await ensurePositionTree();
  const positionsFor = (name, tier) =>
    [...new Set([...(tier === "admin" ? [tree.root] : []), ...(tree.heldBy.get(name) ?? [])])].sort();

  for (const name of known) {
    const tier = desired.get(name);
    const rec = state.tenants[name];
    try {
      if (tier) {
        // grant (or re-grant / steady state)
        if (!SEED.has(name)) {
          const user = (await ak("GET", `/core/users/?username=${encodeURIComponent(name)}`)).results?.find((u) => u.username === name);
          await ensureTenantObjects(name, tier, flows, user?.pk);
        }
        const token = ensureToken(name, tier, positionsFor(name, tier));
        let oshValues;
        if (osh && onOpenShell(name)) {
          const current = readJson(`${INSTANCES_DIR}/${name}.json`, {})?.values?.openshell?.clientSecret;
          const { workspace, clientSecret, subject } = await osh.ensureTenant(name, current);
          oshValues = { workspace, clientSecret };
          rec.openshell = { subject };
        }
        ensureMetadata(name, tier, token, oshValues);
        await ensureContainer(name, tier, containers);
        if (rec.status === "locked") log(`tenant ${name}: unlocked (${tier})`);
        rec.tier = tier;
        rec.status = "active";
      } else {
        // revoke: preserve everything, deny access
        await lockContainer(name, containers);
        lockToken(name);
        if (osh && rec.openshell) await osh.lockTenant(name, rec.openshell.subject);
        if (!SEED.has(name)) {
          // drop tenant-group membership (access policy then denies)
          const group = (await ak("GET", `/core/groups/?name=gw-${name}`)).results?.find((g) => g.name === `gw-${name}`);
          if (group && (group.users_obj ?? []).length > 0) {
            await ak("PATCH", `/core/groups/${group.pk}/`, { users: [] });
            log(`authentik: tenant group gw-${name} emptied (locked)`);
          }
        }
        if (rec.status !== "locked") log(`tenant ${name}: locked (role lost, state preserved)`);
        rec.status = "locked";
      }
    } catch (err) {
      log(`tenant ${name}: reconcile error: ${err.message}`);
    }
  }

  ensureRoutes(known, containers);
  writeIfChanged(`${INSTANCES_DIR}/.provisioner-state.json`, JSON.stringify(state, null, 1));

  // what the admin's dashboard shows
  workspaces = [...known].sort().map((name) => {
    const rec = state.tenants[name] ?? {};
    const c = containers.get(name);
    return {
      name,
      tier: rec.tier ?? "user",
      status: rec.status ?? "unknown",
      runtime: c?.runtime ?? (onOpenShell(name) ? "openshell" : "local"),
      container: c?.state ?? "missing",
      managedBy: c?.compose ? "docker-compose" : "provisioner",
    };
  });
}

// ---------- ops API (the admin's workspace dashboard) ----------

let workspaces = [];

/** tool connections that exist: the labeled sidecars */
async function mcpChoices() {
  const { json } = await docker("GET", `/containers/json?all=true&filters=${encodeURIComponent(JSON.stringify({ label: ["gwarestrin.mcp.enable=true"] }))}`);
  return [...new Set((json ?? []).map((c) => c.Labels?.["gwarestrin.mcp.name"] ?? c.Labels?.["com.docker.compose.service"]).filter(Boolean))].sort();
}

async function listWorkspaces() {
  const providers = Object.keys(readJson("/data/providers.json", { providers: {} }).providers ?? {}).sort();
  const history = existsSync(SETTINGS_LOG)
    ? readFileSync(SETTINGS_LOG, "utf8").trim().split("\n").filter(Boolean).slice(-20).reverse().map((l) => JSON.parse(l))
    : [];
  return {
    instances: workspaces.map((w) => ({ ...w, settings: settingsFor(w.name) })),
    defaults: SETTINGS_DEFAULTS,
    choices: { providers, mcp: await mcpChoices().catch(() => []) },
    connections: connectionNotes(),
    models: modelLabels(),
    history,
  };
}

/** the admin labels models; only labeled models may run agents in any workspace */
async function updateModels(input, actor) {
  let next;
  try {
    next = applyLabelUpdate(modelLabels(), input, actor);
  } catch (err) {
    throw Object.assign(err, { status: 400 });
  }
  writeFileSync(MODELS_FILE, JSON.stringify({ models: next }, null, 1) + "\n");
  const changed = Object.keys(input ?? {});
  appendFileSync(SETTINGS_LOG, JSON.stringify({ at: new Date().toISOString(), by: actor, name: "(models)", models: changed }) + "\n");
  log(`models: ${changed.length} label(s) changed by ${actor}`);
  await tick();
  return { models: next };
}

/** the admin describes what tool connections are for; every workspace gets the notes */
async function updateConnections(input, actor) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw Object.assign(new Error("connections must be an object"), { status: 400 });
  const next = { ...connectionNotes() };
  for (const [name, text] of Object.entries(input)) {
    if (!/^[a-z0-9][a-z0-9_-]{0,62}$/i.test(name)) throw Object.assign(new Error(`invalid connection name ${name}`), { status: 400 });
    if (typeof text !== "string" || text.length > 1500) throw Object.assign(new Error(`${name}: a description of up to 1500 characters`), { status: 400 });
    if (text.trim()) next[name] = text.trim();
    else delete next[name];
  }
  writeFileSync(CONNECTIONS_FILE, JSON.stringify({ connections: next }, null, 1) + "\n");
  appendFileSync(SETTINGS_LOG, JSON.stringify({ at: new Date().toISOString(), by: actor, name: "(tool connections)", connections: Object.keys(input) }) + "\n");
  log(`connections: ${Object.keys(input).join(", ")} described by ${actor}`);
  await tick();
  return { connections: next };
}

async function updateWorkspace(name, input, actor) {
  if (!workspaces.some((w) => w.name === name)) throw Object.assign(new Error(`no workspace ${name}`), { status: 404 });
  const prev = settingsFor(name);
  const next = applySettingsUpdate(prev, input);
  const all = readJson(SETTINGS_FILE, { tenants: {} });
  all.tenants = { ...(all.tenants ?? {}), [name]: next };
  writeFileSync(SETTINGS_FILE, JSON.stringify(all, null, 1) + "\n");
  appendFileSync(SETTINGS_LOG, JSON.stringify({ at: new Date().toISOString(), by: actor, name, prev, next }) + "\n");
  log(`settings: ${name} changed by ${actor}: ${JSON.stringify(input)}`);
  await tick(); // writes the metadata now; the instance applies it within seconds
  return { name, settings: settingsFor(name) };
}

log(
  `provisioner up — tiers ${JSON.stringify(TIERS)}, seed [${[...SEED].join(",")}]` +
    (openshell.enabled() ? `, openshell [${[...openshell.TENANTS].join(",")}] via ${process.env.OPENSHELL_GATEWAY}` : ""),
);
// one reconcile at a time (the timer and a settings change may coincide)
let chain = Promise.resolve();
const tick = () =>
  (chain = chain.then(async () => {
    try {
      await reconcile();
    } catch (err) {
      log(`reconcile failed: ${err.message}`);
    }
  }));
await tick();
setInterval(() => void tick(), POLL * 1000);
startOpsServer({ port: OPS_PORT, token: OPS_TOKEN, list: listWorkspaces, update: updateWorkspace, updateConnections, updateModels, log });
