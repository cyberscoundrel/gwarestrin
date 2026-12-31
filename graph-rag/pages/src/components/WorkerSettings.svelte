<script lang="ts">
  import { onMount } from "svelte";
  import { api, type GraphWorkerView, type HostModel, type HostView, type Level } from "../lib/api.js";
  import Dropdown from "./Dropdown.svelte";
  import Switch from "./Switch.svelte";

  let { status, onsaved }: { status: GraphWorkerView; onsaved: (w: GraphWorkerView) => void } = $props();

  const LEVELS: Array<{ id: Level; label: string; hint: string }> = [
    { id: "1", label: "Quick checks", hint: "one name or record: a basic-tier model is enough" },
    { id: "2", label: "Investigations", hint: "several records, updates, corrections: a standard-tier model" },
    { id: "3", label: "Broad work", hint: "patterns, structure, surveys: a frontier-tier model" },
  ];
  const keyOf = (m: HostModel | undefined) => (m ? `${m.provider}::${m.modelId}` : "");

  const seed = (w: GraphWorkerView) => ({
    enabled: w.enabled,
    profileId: w.profile_id ?? "",
    model: w.model ?? "",
    instructions: w.instructions ?? "",
    connectPass: w.connect_pass?.enabled !== false,
    writeGuard: w.writeGuard === true,
    models: { "1": keyOf(w.level_models?.["1"]), "2": keyOf(w.level_models?.["2"]), "3": keyOf(w.level_models?.["3"]) } as Record<Level, string>,
    limits: { "1": w.level_limits?.["1"] ?? null, "2": w.level_limits?.["2"] ?? null, "3": w.level_limits?.["3"] ?? null } as Record<Level, number | null>,
  });
  // svelte-ignore state_referenced_locally
  let draft = $state(seed(status));
  // svelte-ignore state_referenced_locally
  let base = $state(JSON.stringify(seed(status)));
  const dirty = $derived(JSON.stringify(draft) !== base);

  let host = $state<HostView | null>(null);
  let hostError = $state("");
  let sorting = $state<string[]>([]);
  let saving = $state(false);
  let msg = $state("");
  onMount(() => {
    void api.host().then((h) => (host = h)).catch((e) => (hostError = e instanceof Error ? e.message : String(e)));
    void api.graphWorkerModels().then((m) => (sorting = m)).catch(() => {});
  });

  const kept = (value: string, options: Array<{ value: string; label: string }>, label: string) => (value && !options.some((o) => o.value === value) ? [...options, { value, label }] : options);
  const profiles = $derived(kept(draft.profileId, [{ value: "", label: "Pick a profile" }, ...(host?.profiles ?? []).map((p) => ({ value: p.id, label: p.name }))], `${status.profile ?? draft.profileId} (not on the agent host now)`));
  const sortingOptions = $derived(kept(draft.model, [{ value: "", label: "Pick a model" }, ...sorting.map((m) => ({ value: m, label: m.split("/").at(-1) ?? m }))], draft.model));
  const hostModels = $derived([{ value: "", label: "The profile's model" }, ...(host?.models ?? []).map((m) => ({ value: keyOf(m), label: m.name ?? m.modelId }))]);
  const limitError = $derived(LEVELS.some((l) => draft.limits[l.id] !== null && draft.limits[l.id] !== undefined && !(Number.isInteger(draft.limits[l.id]) && draft.limits[l.id]! >= 1 && draft.limits[l.id]! <= 32)) ? "A limit is between 1 and 32, or empty." : "");

  async function save(): Promise<void> {
    if (limitError) return;
    saving = true;
    msg = "";
    const model = (k: string): HostModel | null => {
      const i = k.indexOf("::");
      return i > 0 ? { provider: k.slice(0, i), modelId: k.slice(i + 2) } : null;
    };
    try {
      const w = await api.saveWorker({
        enabled: draft.enabled,
        profile_id: draft.profileId || null,
        profile: host?.profiles.find((p) => p.id === draft.profileId)?.name ?? (draft.profileId ? status.profile : null),
        model: draft.model,
        instructions: draft.instructions,
        connect_pass: { ...(status.connect_pass ?? {}), enabled: draft.connectPass },
        writeGuard: draft.writeGuard,
        level_models: Object.fromEntries(LEVELS.map((l) => [l.id, model(draft.models[l.id])] as const).filter(([, m]) => m)) as Partial<Record<Level, HostModel>>,
        level_limits: Object.fromEntries(LEVELS.map((l) => [l.id, draft.limits[l.id]] as const).filter(([, n]) => n)) as Partial<Record<Level, number>>,
      });
      onsaved(w);
      draft = seed(w);
      base = JSON.stringify(seed(w));
      msg = "Saved.";
    } catch (e) {
      msg = e instanceof Error ? e.message : String(e);
    } finally {
      saving = false;
    }
  }
</script>

<section class="grid gap-4" aria-label="graph worker settings">
  <h4 class="m-0 text-xs font-medium text-dim">Settings</h4>
  <label class="flex items-start gap-3">
    <Switch checked={draft.enabled} label="run the graph worker" onchange={(v) => (draft.enabled = v)} />
    <span class="grid gap-0.5">
      <span class="text-sm text-fg">Run the graph worker</span>
      <span class="text-xs text-faint">Agents file each new entry: they link it to the people, customers, machines and orders it's about. They read everything, are read-only on other connections, can't run commands or reach the internet, and stop to ask you about large or structural changes.</span>
    </span>
  </label>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="field">
      <span class="field-label">Agent profile</span>
      <Dropdown full label="agent profile" value={draft.profileId} options={profiles} onchange={(v) => (draft.profileId = v)} searchable />
      <span class="field-hint">
        {#if hostError}Couldn't ask the agent host: {hostError}{:else if host && !host.on}No agent host is connected, so no agents run.{:else}The agents are made under this profile on the agent host; its model and tool connections apply.{/if}
      </span>
    </div>
    <div class="field">
      <span class="field-label">Sorting model</span>
      <Dropdown full label="sorting model" value={draft.model} options={sortingOptions} onchange={(v) => (draft.model = v)} searchable />
      <span class="field-hint">For the graph's own short calls. A local model keeps your entries on your hardware.</span>
    </div>
  </div>
  <div class="field">
    <label class="field-label" for="ws-guidance">Guidance</label>
    <textarea id="ws-guidance" class="input min-h-20 resize-y" maxlength="4000" bind:value={draft.instructions} placeholder="e.g. Customers are named by their ERP code."></textarea>
  </div>
  <div class="field">
    <span class="field-label">Models by level of work</span>
    <div class="grid gap-2">
      {#each LEVELS as l (l.id)}
        <div class="flex flex-wrap items-center gap-3">
          <span class="w-32 text-sm text-fg" title={l.hint}>{l.label}</span>
          <div class="min-w-48 flex-1"><Dropdown full label="model for {l.label.toLowerCase()}" value={draft.models[l.id]} options={kept(draft.models[l.id], hostModels, draft.models[l.id].replace("::", "/"))} onchange={(v) => (draft.models[l.id] = v)} searchable /></div>
          <label class="flex items-center gap-1.5 text-xs text-dim">
            at most
            <input class="input w-16" type="number" min="1" max="32" placeholder="any" aria-label="most {l.label.toLowerCase()} at once" bind:value={draft.limits[l.id]} />
            at once
          </label>
        </div>
      {/each}
    </div>
    <span class="field-hint">{LEVELS.map((l) => `${l.label}: ${l.hint}`).join("; ")}. Give a model on your own hardware a limit near the number of requests it serves at once. Levels on the same model share the lowest limit.</span>
    {#if limitError}<span class="field-error">{limitError}</span>{/if}
  </div>
  <label class="flex items-start gap-3">
    <Switch checked={draft.connectPass} label="connecting pass" onchange={(v) => (draft.connectPass = v)} />
    <Switch checked={draft.writeGuard} label="write guard (refuse worker text carrying what its readers can't see)" onchange={(v) => (draft.writeGuard = v)} />
    <span class="grid gap-0.5">
      <span class="text-sm text-fg">Connecting pass</span>
      <span class="text-xs text-faint">After filing goes quiet (at most hourly), an agent visits each note filed since the last pass and adds connections that are missing. It only adds.</span>
    </span>
  </label>
  <div class="flex items-center gap-3">
    {#if msg}<span class="text-xs text-dim" role="status">{msg}</span>{/if}
    <span class="ml-auto"></span>
    <button class="btn btn-ghost btn-sm" disabled={saving || !dirty} onclick={() => (draft = seed(status))}>Undo</button>
    <button class="btn btn-primary btn-sm" disabled={saving || !dirty || !!limitError} onclick={() => void save()}>{saving ? "Saving…" : "Save"}</button>
  </div>
</section>
