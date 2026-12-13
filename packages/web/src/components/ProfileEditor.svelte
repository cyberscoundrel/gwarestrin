<script lang="ts">
  import { untrack, type Snippet } from "svelte";
  import { ArrowLeft, Copy, Ellipsis, Lock, Trash2, TriangleAlert, Users } from "lucide";
  import type { ThinkingLevel } from "@gwarestrin/shared";
  import { store } from "../lib/stores.svelte.js";
  import { api, mcpApi, type GraphWorkerView, type McpServerDef, type PositionsView } from "../lib/api.js";
  import Dropdown from "./Dropdown.svelte";
  import Icon from "./Icon.svelte";
  import ModelPicker from "./ModelPicker.svelte";
  import Switch from "./Switch.svelte";
  import SkeletonRows from "./SkeletonRows.svelte";

  let {
    profileId,
    onclose,
  }: {
    profileId: string; // "new" or an existing profile id
    onclose?: () => void;
  } = $props();

  // The form is seeded once from the profile being edited (or, for "new",
  // from a Duplicate seed); App remounts this component (keyed by profile
  // id) when a different profile is opened, so the untracked read is
  // intentional.
  const isNew = untrack(() => profileId === "new");
  const existing = untrack(() => {
    if (!isNew) return store.profiles.find((p) => p.id === profileId);
    const seed = store.profileSeed;
    store.profileSeed = null;
    return seed ?? undefined;
  });
  const duplicating = isNew && existing !== undefined;

  let name = $state(duplicating ? `${existing?.name ?? ""} copy` : (existing?.name ?? ""));
  let description = $state(existing?.description ?? "");
  let tier = $state<"local" | "cloud" | "">(existing?.defaults?.tier ?? "");
  let model = $state<{ provider: string; modelId: string } | null>(existing?.defaults?.model ?? null);
  let thinkingLevel = $state<string>(existing?.defaults?.thinkingLevel ?? "");
  let namePrefix = $state(existing?.defaults?.namePrefix ?? "");
  let mcpMode = $state<"all" | "pick">(existing?.mcpServers === "all" || !existing ? "all" : "pick");
  let pickedMcp = $state<string[]>(existing && existing.mcpServers !== "all" ? [...existing.mcpServers] : []);
  let engineEnabled = $state(existing?.contextEngine !== undefined);
  let engineType = $state<"graph-rag" | "lexical">(existing?.contextEngine?.type ?? "graph-rag");
  let enginePrompt = $state(existing?.contextEngine?.prompt ?? "");
  let engineRounds = $state(existing?.contextEngine?.maxRounds ?? 8);
  let engineTimeoutS = $state(Math.round((existing?.contextEngine?.timeoutMs ?? 90_000) / 1000));
  let sharedTools = $state(existing?.sharedTools !== false);
  let positionMode = $state<"mine" | "pick">(existing?.positions?.length ? "pick" : "mine");
  let pickedPositions = $state<string[]>(existing?.positions ? [...existing.positions] : []);
  let instructions = $state(existing?.instructions ?? "");
  // the graph worker: only on the organization's admin workspace (graph-rag answers there only)
  let isWorker = $state(!duplicating && existing?.graphWorker !== undefined);
  let workerModel = $state(existing?.graphWorker?.model ?? "");
  // a labeled model per level of graph work (unset: the profile's own model)
  let levelModels = $state<Record<"1" | "2" | "3", { provider: string; modelId: string } | null>>({
    "1": existing?.graphWorker?.levelModels?.["1"] ?? null,
    "2": existing?.graphWorker?.levelModels?.["2"] ?? null,
    "3": existing?.graphWorker?.levelModels?.["3"] ?? null,
  });
  // at most this many of a level's threads at once ("" = no limit): a model on your own hardware serves a few at a time
  // the connecting pass (December): on unless switched off
  let connectPass = $state(existing?.graphWorker?.connectPass?.enabled !== false);
  let levelLimits = $state<Record<"1" | "2" | "3", string>>({
    "1": String(existing?.graphWorker?.levelLimits?.["1"] ?? ""),
    "2": String(existing?.graphWorker?.levelLimits?.["2"] ?? ""),
    "3": String(existing?.graphWorker?.levelLimits?.["3"] ?? ""),
  });
  const limitsOf = (v: Record<string, string>) =>
    Object.fromEntries(
      Object.entries(v)
        .map(([l, n]) => [l, Math.floor(Number(n))] as const)
        .filter(([, n]) => Number.isFinite(n) && n >= 1 && n <= 32),
    ) as Record<string, number>;
  const LEVELS: Array<{ id: "1" | "2" | "3"; label: string; hint: string }> = [
    { id: "1", label: "Quick checks", hint: "one name or record: a basic-tier model is enough" },
    { id: "2", label: "Investigations", hint: "several records, updates, corrections: a standard-tier model" },
    { id: "3", label: "Broad work", hint: "patterns, structure, surveys: a frontier-tier model" },
  ];
  let worker = $state<GraphWorkerView | null>(null);
  let workerModels = $state<string[]>([]);
  $effect(() => {
    void api.graphWorker().then((w) => {
      worker = w;
      if (w) void api.graphWorkerModels().then((m) => (workerModels = m)).catch(() => {});
    });
  });

  let servers = $state<Record<string, McpServerDef>>({});
  let serversLoaded = $state(false);
  let saving = $state(false);
  let error = $state("");
  let attempted = $state(false);
  let menuOpen = $state(false);
  let tree = $state<PositionsView | null>(null);
  let treeError = $state("");

  $effect(() => {
    void mcpApi
      .list()
      .then((s) => (servers = s))
      .catch(() => {})
      .finally(() => (serversLoaded = true));
  });

  const serverNames = $derived(Object.keys(servers));

  $effect(() => {
    void api
      .positions()
      .then((t) => (tree = t))
      .catch((err) => (treeError = err instanceof Error ? err.message : String(err)));
  });

  /** reachable positions in tree order with their depth below the user's view */
  const positionRows = $derived.by(() => {
    if (!tree?.scoped) return [];
    const byParent = new Map<string | null, typeof tree.positions>();
    const ids = new Set(tree.positions.map((p) => p.id));
    for (const p of tree.positions) {
      const key = p.parent && ids.has(p.parent) ? p.parent : null;
      byParent.set(key, [...(byParent.get(key) ?? []), p]);
    }
    const rows: Array<{ id: string; name: string; description?: string; depth: number; held: boolean }> = [];
    const walk = (parent: string | null, depth: number) => {
      for (const p of [...(byParent.get(parent) ?? [])].sort((a, b) => a.name.localeCompare(b.name))) {
        rows.push({ id: p.id, name: p.name, ...(p.description ? { description: p.description } : {}), depth, held: tree!.held.includes(p.id) });
        walk(p.id, depth + 1);
      }
    };
    walk(null, 0);
    return rows;
  });
  /** saved positions the user no longer reaches (shown so they can be removed) */
  const unreachable = $derived(tree?.scoped ? pickedPositions.filter((id) => !tree!.positions.some((p) => p.id === id)) : []);

  function setPosition(id: string, on: boolean): void {
    pickedPositions = on ? [...new Set([...pickedPositions, id])] : pickedPositions.filter((x) => x !== id);
  }

  // ---- dirty state: compare against the seeded snapshot ----
  const snapshot = () =>
    JSON.stringify([name, description, tier, model, thinkingLevel, namePrefix, mcpMode, [...pickedMcp].sort(), engineEnabled, engineType, enginePrompt, engineRounds, engineTimeoutS, sharedTools, positionMode, [...pickedPositions].sort(), instructions, isWorker, workerModel]);
  const initial = untrack(snapshot);
  const dirty = $derived(snapshot() !== initial || duplicating);

  // ---- inline validation ----
  const nameError = $derived(attempted && !name.trim() ? "Give the agent profile a name." : "");
  const toolsError = $derived(attempted && mcpMode === "pick" && pickedMcp.length === 0 ? "Allow at least one connection, or allow all." : "");
  const workerError = $derived(attempted && isWorker && !workerModel ? "Pick the model the graph worker uses." : "");
  const positionsError = $derived(
    attempted && positionMode === "pick" && pickedPositions.length === 0 ? "Pick at least one position, or let agents work where you stand." : "",
  );

  const thinkingOptions = [
    { value: "", label: "Workspace default" },
    { value: "off", label: "Off" },
    { value: "minimal", label: "Minimal" },
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" },
  ];

  function isAllowed(s: string): boolean {
    return mcpMode === "all" || pickedMcp.includes(s);
  }

  function setAllowed(s: string, on: boolean): void {
    if (mcpMode === "all") return;
    pickedMcp = on ? [...new Set([...pickedMcp, s])] : pickedMcp.filter((x) => x !== s);
  }

  async function save() {
    attempted = true;
    error = "";
    if (nameError || toolsError || positionsError || workerError) return;
    saving = true;
    try {
      const saved = await api.saveProfile(isNew ? "new" : profileId, {
        name: name.trim(),
        ...(description.trim() ? { description: description.trim() } : {}),
        defaults: {
          ...(tier ? { tier } : {}),
          ...(model ? { model } : {}),
          ...(thinkingLevel ? { thinkingLevel: thinkingLevel as ThinkingLevel } : {}),
          ...(namePrefix.trim() ? { namePrefix: namePrefix.trim() } : {}),
        },
        mcpServers: mcpMode === "all" ? "all" : [...pickedMcp],
        ...(engineEnabled
          ? {
              contextEngine: {
                type: engineType,
                ...(enginePrompt.trim() ? { prompt: enginePrompt.trim() } : {}),
                includeFirstPrompt: true,
                maxRounds: engineRounds,
                timeoutMs: Math.max(5, engineTimeoutS) * 1000,
              },
            }
          : {}),
        sharedTools,
        // empty = where the workspace's user stands
        positions: positionMode === "pick" ? [...pickedPositions] : [],
        instructions: instructions.trim(),
        ...(worker
          ? {
              graphWorker: isWorker
                ? {
                    model: workerModel,
                    levelModels: Object.fromEntries(Object.entries($state.snapshot(levelModels)).filter(([, m]) => m)) as Record<string, { provider: string; modelId: string }>,
                    levelLimits: limitsOf($state.snapshot(levelLimits)),
                    connectPass: { enabled: connectPass, ...(existing?.graphWorker?.connectPass?.everyMinutes ? { everyMinutes: existing.graphWorker.connectPass.everyMinutes } : {}) },
                  }
                : null,
            }
          : {}),
      });
      await store.refreshProfiles();
      store.editingProfileId = saved.id;
      onclose?.();
    } catch (err) {
      error = err instanceof Error ? err.message : String(err);
    } finally {
      saving = false;
    }
  }

  function duplicate() {
    menuOpen = false;
    if (!existing) return;
    store.profileSeed = $state.snapshot(existing);
    store.editingProfileId = "new";
  }

  async function remove() {
    menuOpen = false;
    if (!confirm(`Delete agent profile "${name}"? Its agents keep running but fall back to the Default agent profile.`)) return;
    try {
      await api.deleteProfile(profileId);
      await store.refreshProfiles();
      store.editingProfileId = null;
      onclose?.();
    } catch (err) {
      error = err instanceof Error ? err.message : String(err);
    }
  }

  function close() {
    if (dirty && !confirm("Discard unsaved changes to this agent profile?")) return;
    store.editingProfileId = null;
    onclose?.();
  }

  $effect(() => {
    if (!menuOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (!(e.target instanceof Element) || !e.target.closest(".profile-menu")) menuOpen = false;
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  });
</script>

{#snippet section(title: string, explain: string, body: Snippet)}
  <section class="grid gap-4 border-b border-edge py-7 last:border-b-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10">
    <div class="grid content-start gap-1">
      <h3 class="m-0 text-sm font-medium text-fg">{title}</h3>
      <p class="m-0 text-xs leading-relaxed text-faint">{explain}</p>
    </div>
    <div class="grid min-w-0 content-start gap-5">{@render body()}</div>
  </section>
{/snippet}

{#snippet focusBody()}
  <div class="field">
    <label class="field-label" for="pf-name">Name</label>
    <input
      id="pf-name"
      class="input"
      bind:value={name}
      placeholder="e.g. Sales analyst"
      aria-invalid={nameError ? "true" : undefined}
      aria-describedby={nameError ? "pf-name-err" : undefined}
    />
    {#if nameError}<span id="pf-name-err" class="field-error">{nameError}</span>{/if}
  </div>
  <div class="field">
    <label class="field-label" for="pf-desc">Focus</label>
    <textarea
      id="pf-desc"
      class="input min-h-20 resize-y"
      bind:value={description}
      placeholder="What agents in this profile work on, e.g. answers questions about orders and customers"
    ></textarea>
    <span class="field-hint">Shown when picking a profile for a new agent.</span>
  </div>
  <div class="field">
    <label class="field-label" for="pf-instr">Instructions</label>
    <textarea
      id="pf-instr"
      class="input min-h-24 resize-y"
      maxlength="4000"
      bind:value={instructions}
      placeholder="What these agents are for and how to work, e.g. You help the shop floor plan maintenance. Check machine status in the ERP before answering. Keep answers short."
    ></textarea>
    <span class="field-hint">Agents read this on every turn, after the list of their sources.</span>
  </div>
{/snippet}

{#snippet workerBody()}
  <label class="flex items-start gap-3">
    <Switch checked={isWorker} label="this profile runs the graph worker" onchange={(v) => (isWorker = v)} />
    <span class="grid gap-0.5">
      <span class="text-sm text-fg">This profile runs the graph worker</span>
      <span class="text-xs text-faint">
        The graph worker keeps the graph linked and current: every new entry is linked to the people, customers, machines and orders it's about, and entries that need judgement get their own agent thread under this profile. Threads use this profile's model (a labeled model) and its instructions above as guidance (e.g. "customers are named by their ERP code"). They read everything, are read-only on other connections, can't run commands or reach the internet, make small changes themselves, and stop to ask you about large or structural ones. Admins only; one profile at a time. Pool size and limits are in Graph worker.
      </span>
    </span>
  </label>
  {#if isWorker}
    <div class="field">
      <span class="field-label">Sorting model (one call per entry)</span>
      <Dropdown full label="graph worker model" value={workerModel} options={[{ value: "", label: "Pick a model" }, ...workerModels.map((m) => ({ value: m, label: m.split("/").at(-1) ?? m }))]} onchange={(v) => (workerModel = v)} searchable />
      <span class="field-hint">Links each new entry and decides whether it needs a thread. Models graph-rag reaches through the deployment's model gateway; a local model keeps your entries on your hardware.</span>
      {#if workerError}<span class="field-error">{workerError}</span>{/if}
    </div>
    <div class="field">
      <span class="field-label">Models by level of work</span>
      <div class="grid gap-2">
        {#each LEVELS as l (l.id)}
          <div class="flex flex-wrap items-center gap-3">
            <span class="w-32 text-sm text-fg">{l.label}</span>
            <ModelPicker value={levelModels[l.id]} noneLabel="This profile's model" label="model for {l.label.toLowerCase()}" onchange={(v) => (levelModels[l.id] = v)} />
            <label class="flex items-center gap-1.5 text-xs text-muted">
              at most
              <input class="input w-16" type="number" min="1" max="32" placeholder="any" aria-label="most {l.label.toLowerCase()} at once" bind:value={levelLimits[l.id]} />
              at once
            </label>
          </div>
        {/each}
      </div>
      <span class="field-hint">The master gives each worker a level: {LEVELS.map((l) => `${l.label.toLowerCase()} (${l.hint})`).join("; ")}. Only labeled models are offered. Give a model on your own hardware a limit near the number of requests it serves at once: more wait in its queue until they time out. Levels on the same model share the lowest limit.</span>
    </div>
    <label class="field flex items-center gap-2">
      <input type="checkbox" bind:checked={connectPass} aria-label="connecting pass" />
      <span class="field-label">Connecting pass</span>
      <span class="field-hint">After filing goes quiet (at most hourly), an agent visits each note filed since the last pass and adds connections that are missing between notes, instances and classes. It only adds; Graph worker shows how many it added.</span>
    </label>
  {/if}
  {#if worker}
    <span class="text-xs text-faint">
      Now: {worker.enabled && worker.model ? `on, ${worker.model.split("/").at(-1)}${worker.profile ? ` (from ${worker.profile})` : ""}` : "off"} · {worker.things} things known · {worker.jobs.pending ?? 0} waiting{worker.jobs.failed ? `, ${worker.jobs.failed} failed` : ""} · {worker.today.calls} of {worker.today.budget} model calls today
    </span>
  {/if}
{/snippet}

{#snippet defaultsBody()}
  <div class="field">
    <span class="field-label" id="pf-model-label">Model</span>
    <div>
      <ModelPicker
        value={model}
        noneLabel="Workspace default"
        label="default model"
        onchange={(v) => {
          model = v;
          tier = v ? (store.providers.find((p) => p.id === v.provider)?.tier ?? "cloud") : "";
        }}
      />
    </div>
    <span class="field-hint">New agents start on this model. People can still change it per agent.</span>
  </div>
  <div class="grid gap-5 sm:grid-cols-2">
    <div class="field">
      <span class="field-label">Thinking</span>
      <Dropdown full label="thinking level" value={thinkingLevel} options={thinkingOptions} onchange={(v) => (thinkingLevel = v)} />
    </div>
    <div class="field">
      <label class="field-label" for="pf-prefix">Name prefix</label>
      <input id="pf-prefix" class="input input-mono" bind:value={namePrefix} placeholder="e.g. sales-" />
    </div>
  </div>
{/snippet}

{#snippet toolsBody()}
  <div class="flex flex-wrap items-center gap-3">
    <div class="segmented" role="group" aria-label="which tool connections are allowed">
      <button type="button" aria-pressed={mcpMode === "all"} onclick={() => (mcpMode = "all")}>All workspace connections</button>
      <button
        type="button"
        aria-pressed={mcpMode === "pick"}
        onclick={() => {
          if (mcpMode === "all" && pickedMcp.length === 0) pickedMcp = [...serverNames];
          mcpMode = "pick";
        }}>Only selected</button
      >
    </div>
    {#if mcpMode === "all"}<span class="text-xs text-faint">Includes connections added later.</span>{/if}
  </div>

  {#if !serversLoaded}
    <SkeletonRows rows={2} />
  {:else if serverNames.length === 0}
    <p class="m-0 rounded-lg border border-dashed border-edge2 px-4 py-6 text-center text-xs text-faint">
      This workspace has no tool connections yet. Add them from an agent's Tools drawer.
    </p>
  {:else}
    <ul class="m-0 grid list-none gap-2 p-0" aria-label="tool connections">
      {#each serverNames as s (s)}
        {@const allowed = isAllowed(s)}
        <li class="flex items-center gap-3 rounded-lg border px-3.5 py-3 transition-colors {allowed ? 'border-edge2 bg-panel' : 'border-edge bg-bg'}">
          <Switch
            checked={allowed}
            disabled={mcpMode === "all"}
            label="allow {s}"
            onchange={(on) => setAllowed(s, on)}
          />
          <div class="grid min-w-0 flex-1">
            <span class="flex items-center gap-1.5 text-sm {allowed ? 'text-fg' : 'text-dim'}">
              {s}
              {#if !allowed}
                <span class="inline-flex items-center gap-1 text-2xs text-faint"><Icon icon={Lock} size={11} /> Not allowed</span>
              {/if}
            </span>
            <span class="truncate text-xs text-faint" title={servers[s]?.url ?? servers[s]?.command}>
              {servers[s]?.description ?? servers[s]?.url ?? servers[s]?.command ?? ""}
            </span>
          </div>
          <!-- per-connection default: the API has no field for it yet (P-11);
               today every allowed connection starts switched on -->
          <span
            class="flex shrink-0 items-center gap-2 text-2xs {allowed ? 'text-dim' : 'text-faint'}"
            title="New agents currently start with every allowed connection on. A per-connection default needs a backend change (UX-AUDIT P-11)."
          >
            <span class="max-sm:hidden">On by default</span>
            <Switch checked={allowed} disabled label="{s} on by default for new agents (not configurable yet)" onchange={() => {}} />
          </span>
        </li>
      {/each}
    </ul>
  {/if}
  {#if toolsError}<span class="field-error">{toolsError}</span>{/if}
{/snippet}

{#snippet accessBody()}
  {#if treeError}
    <p class="m-0 text-xs text-err" role="alert">Couldn't load positions: {treeError}</p>
  {:else if !tree}
    <SkeletonRows rows={2} />
  {:else if !tree.scoped}
    <p class="m-0 rounded-lg border border-dashed border-edge2 px-4 py-6 text-center text-xs text-faint">
      This workspace's knowledge graph isn't divided into positions, so agents see all of it.
    </p>
  {:else}
    <div class="flex flex-wrap items-center gap-3">
      <div class="segmented" role="group" aria-label="where agents in this profile work">
        <button type="button" aria-pressed={positionMode === "mine"} onclick={() => (positionMode = "mine")}>Where I stand</button>
        <button type="button" aria-pressed={positionMode === "pick"} onclick={() => (positionMode = "pick")}>Specific positions</button>
      </div>
      {#if positionMode === "mine"}<span class="text-xs text-faint">Agents see what you see.</span>{/if}
    </div>
    {#if positionMode === "pick"}
      {#if positionRows.length === 0}
        <p class="m-0 rounded-lg border border-dashed border-edge2 px-4 py-6 text-center text-xs text-faint">
          You don't hold a position yet, so there is nothing to place agents at. Ask an admin to add you to one.
        </p>
      {:else}
        <ul class="m-0 grid list-none gap-2 p-0" aria-label="positions">
          {#each positionRows as p (p.id)}
            {@const on = pickedPositions.includes(p.id)}
            <li
              class="flex items-center gap-3 rounded-lg border px-3.5 py-3 transition-colors {on ? 'border-edge2 bg-panel' : 'border-edge bg-bg'}"
              style="margin-left: {Math.min(p.depth, 4) * 1.25}rem"
            >
              <Switch checked={on} label="place agents at {p.name}" onchange={(v) => setPosition(p.id, v)} />
              <div class="grid min-w-0 flex-1">
                <span class="flex items-center gap-1.5 text-sm {on ? 'text-fg' : 'text-dim'}">
                  {p.name}
                  {#if p.held}<span class="text-2xs text-faint">You</span>{/if}
                </span>
                {#if p.description}<span class="truncate text-xs text-faint" title={p.description}>{p.description}</span>{/if}
              </div>
            </li>
          {/each}
          {#each unreachable as id (id)}
            <li class="flex items-center gap-3 rounded-lg border border-edge bg-bg px-3.5 py-3">
              <Switch checked={true} label="remove unavailable position" onchange={() => setPosition(id, false)} />
              <span class="flex items-center gap-1.5 text-sm text-dim">
                <Icon icon={Lock} size={11} /> Not available to you
                <span class="font-mono text-2xs text-faint">{id.slice(0, 8)}</span>
              </span>
            </li>
          {/each}
        </ul>
        <span class="field-hint">Agents see the knowledge graph from each selected position down, and write there by default. Positions above yours aren't offered.</span>
      {/if}
      {#if positionsError}<span class="field-error">{positionsError}</span>{/if}
    {/if}
  {/if}
{/snippet}

{#snippet briefingBody()}
  <label class="flex items-start gap-3">
    <Switch checked={engineEnabled} label="build a briefing for new agents" onchange={(v) => (engineEnabled = v)} />
    <span class="grid gap-0.5">
      <span class="text-sm text-fg">Build a briefing for new agents</span>
      <span class="text-xs text-faint">Adds a short wait when an agent is created.</span>
    </span>
  </label>
  {#if engineEnabled}
    <div class="animate-enter grid gap-5 rounded-lg border border-edge bg-panel p-4">
      <div class="field">
        <span class="field-label">How it's built</span>
        <div class="segmented w-fit" role="group" aria-label="briefing engine">
          <button type="button" aria-pressed={engineType === "graph-rag"} onclick={() => (engineType = "graph-rag")}>Graph-RAG</button>
          <button type="button" aria-pressed={engineType === "lexical"} onclick={() => (engineType = "lexical")}>Lexical</button>
        </div>
        <span class="field-hint">
          {engineType === "graph-rag"
            ? "An AI model explores the knowledge graph and writes the briefing."
            : "A fixed, deterministic summary of the knowledge graph. No AI model involved."}
        </span>
      </div>
      <div class="field">
        <label class="field-label" for="pf-focus">What to focus on</label>
        <textarea
          id="pf-focus"
          class="input min-h-20 resize-y"
          bind:value={enginePrompt}
          placeholder="e.g. The sales domain: customers, orders, products and how they relate"
        ></textarea>
        <span class="field-hint">Used even when the new agent gets no first task.</span>
      </div>
      <details class="group">
        <summary class="cursor-pointer list-none text-xs text-dim transition-colors hover:text-fg">
          <span class="group-open:hidden">Show advanced limits</span><span class="hidden group-open:inline">Hide advanced limits</span>
        </summary>
        <div class="mt-3 grid gap-5 sm:grid-cols-2">
          <div class="field">
            <label class="field-label" for="pf-rounds">Max rounds</label>
            <input id="pf-rounds" type="number" min="1" max="20" class="input tabular" bind:value={engineRounds} />
          </div>
          <div class="field">
            <label class="field-label" for="pf-timeout">Time limit (seconds)</label>
            <input id="pf-timeout" type="number" min="5" step="5" class="input tabular" bind:value={engineTimeoutS} />
          </div>
        </div>
      </details>
    </div>
  {/if}
{/snippet}

{#snippet sharedBody()}
  <label class="flex items-start gap-3">
    <Switch checked={sharedTools} label="shared scripts" onchange={(v) => (sharedTools = v)} />
    <span class="grid gap-0.5">
      <span class="text-sm text-fg">Share a <code class="font-mono text-xs">/tools</code> folder with the workspace</span>
      <span class="text-xs text-faint">Agents in this profile can save scripts there and reuse ones other agents made.</span>
    </span>
  </label>
{/snippet}

<div class="flex h-full min-h-0 flex-col">
  <div class="min-h-0 flex-1 overflow-y-auto">
    <div class="mx-auto w-full max-w-4xl px-6 max-sm:px-4">
      <!-- header -->
      <header class="flex items-start gap-3 border-b border-edge pt-6 pb-5">
        <button
          class="mt-0.5 grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-md text-faint transition-colors hover:bg-hover hover:text-fg"
          aria-label="close editor"
          title="Back"
          onclick={close}
        >
          <Icon icon={ArrowLeft} size={16} />
        </button>
        <span class="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-edge bg-panel text-faint">
          <Icon icon={Users} size={15} />
        </span>
        <div class="grid min-w-0 flex-1 gap-0.5">
          <span class="text-xs text-faint">{isNew ? "New agent profile" : "Agent profile"}</span>
          <h2 class="m-0 truncate text-lg font-medium text-fg">{name.trim() || (isNew ? "Untitled agent profile" : profileId)}</h2>
          {#if isNew}
            <p class="m-0 mt-1 text-sm text-dim">
              {duplicating
                ? "A copy of an existing profile. Change what you need and save."
                : "A group of agents that share a focus, a default model, the tool connections they may use and an optional briefing."}
            </p>
          {/if}
        </div>
        {#if !isNew}
          <div class="profile-menu relative">
            <button
              class="grid h-8 w-8 cursor-pointer place-items-center rounded-md text-faint transition-colors hover:bg-hover hover:text-fg"
              aria-label="more actions"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onclick={() => (menuOpen = !menuOpen)}
            >
              <Icon icon={Ellipsis} size={16} />
            </button>
            {#if menuOpen}
              <div class="animate-pop absolute right-0 z-30 mt-1 w-48 rounded-xl border border-edge2 bg-panel2 p-1 shadow-overlay" role="menu">
                <button class="flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-fg hover:bg-hover" role="menuitem" onclick={duplicate}>
                  <Icon icon={Copy} size={14} class="text-faint" /> Duplicate
                </button>
                {#if profileId !== "default"}
                  <button class="flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-err hover:bg-err-soft" role="menuitem" onclick={() => void remove()}>
                    <Icon icon={Trash2} size={14} /> Delete
                  </button>
                {/if}
              </div>
            {/if}
          </div>
        {/if}
      </header>

      {@render section("Focus", "What agents in this profile are for. This is what people see when they pick a profile.", focusBody)}
      {@render section("Defaults", "Where new agents start. Each agent can still change its model later.", defaultsBody)}
      {@render section(
        "Tool connections",
        "The connections agents in this profile may use at all. Agents can switch allowed ones off and on, never beyond this list.",
        toolsBody,
      )}
      {@render section(
        "Knowledge access",
        "Where in the organization agents in this profile work. They see the knowledge graph from there down, never more than you do.",
        accessBody,
      )}
      {@render section("Briefing", "Standing knowledge from the graph that a new agent keeps in mind on every turn.", briefingBody)}
      {@render section("Shared scripts", "Reuse across agents.", sharedBody)}
      {#if worker}
        {@render section("Graph worker", "The background job that links what's written down to what it's about. Only your organization's admin workspace sets it.", workerBody)}
      {/if}
    </div>
  </div>

  <!-- sticky footer -->
  <footer class="shrink-0 border-t border-edge bg-bg/95 backdrop-blur-sm">
    <div class="mx-auto flex w-full max-w-4xl flex-wrap items-center gap-3 px-6 py-3 max-sm:px-4">
      {#if error}
        <span class="flex min-w-0 items-center gap-1.5 text-xs text-err" role="alert">
          <Icon icon={TriangleAlert} size={13} /> <span class="truncate">{error}</span>
        </span>
      {:else if dirty}
        <span class="flex items-center gap-1.5 text-xs text-dim">
          <span class="h-1.5 w-1.5 rounded-full bg-warn" aria-hidden="true"></span> Unsaved changes
        </span>
      {:else}
        <span class="text-xs text-faint">No changes</span>
      {/if}
      <span class="ml-auto"></span>
      <button class="btn btn-ghost" onclick={close}>Cancel</button>
      <button class="btn btn-primary" disabled={saving} onclick={() => void save()}>
        {saving ? "Saving…" : isNew ? "Create agent profile" : "Save changes"}
      </button>
    </div>
  </footer>
</div>
