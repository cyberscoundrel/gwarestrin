<script lang="ts">
  import { onMount } from "svelte";
  import { Lock, MapPin, TriangleAlert } from "lucide";
  import { api, type Placement, type PositionsView } from "../lib/api.js";
  import EmptyState from "./EmptyState.svelte";
  import Icon from "./Icon.svelte";
  import PanelHeader from "./PanelHeader.svelte";
  import SkeletonRows from "./SkeletonRows.svelte";
  import Switch from "./Switch.svelte";

  let tree = $state<PositionsView | null>(null);
  let profiles = $state<Placement[]>([]);
  let loaded = $state(false);
  let error = $state("");
  let editing = $state<string | null>(null);
  let mode = $state<"mine" | "pick">("mine");
  let picked = $state<string[]>([]);
  let label = $state("");
  let saving = $state(false);

  async function load(): Promise<void> {
    error = "";
    try {
      tree = await api.positions();
      if (tree.scoped) profiles = await api.placements();
      loaded = true;
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    }
  }
  onMount(() => void load());

  /** reachable positions in tree order with their depth below the person's view */
  const rows = $derived.by(() => {
    if (!tree?.scoped) return [];
    const ids = new Set(tree.positions.map((p) => p.id));
    const out: Array<{ id: string; name: string; description?: string; depth: number; own: boolean }> = [];
    const walk = (parent: string | null, depth: number) => {
      for (const p of tree!.positions.filter((x) => (x.parent && ids.has(x.parent) ? x.parent : null) === parent).sort((a, b) => a.name.localeCompare(b.name))) {
        out.push({ id: p.id, name: p.name, ...(p.description ? { description: p.description } : {}), depth, own: tree!.holds.includes(p.id) });
        walk(p.id, depth + 1);
      }
    };
    walk(null, 0);
    return out;
  });

  function edit(p: Placement): void {
    editing = p.profile;
    mode = p.placed ? "pick" : "mine";
    label = p.label ?? "";
    picked = p.positions.filter((x) => x.reachable).map((x) => x.id);
  }
  const set = (id: string, on: boolean) => (picked = on ? [...new Set([...picked, id])] : picked.filter((x) => x !== id));

  async function save(profile: string): Promise<void> {
    if (mode === "pick" && !picked.length) return;
    saving = true;
    error = "";
    try {
      await api.place(profile, mode === "pick" ? $state.snapshot(picked) : [], label);
      editing = null;
      await load();
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    } finally {
      saving = false;
    }
  }
</script>

<div>
  <PanelHeader title="Where agents work" subtitle="For each of your agent profiles, where in the organization its agents stand. They see the graph from there down, never more than you do." icon={MapPin} />
  {#if error}
    <div class="mx-5 mt-4 flex items-start gap-2 rounded-md border border-err/30 bg-err-soft px-3 py-2 text-xs text-err" role="alert"><Icon icon={TriangleAlert} size={14} class="mt-px" />{error}</div>
  {/if}
  {#if !loaded}
    {#if !error}<SkeletonRows rows={3} />{/if}
  {:else if !tree?.scoped}
    <EmptyState icon={MapPin} title="One place for everyone" hint="The knowledge graph isn't divided into positions, so agents see all of it." />
  {:else if !profiles.length}
    <EmptyState icon={MapPin} title="No agent profiles yet" hint="A profile appears here once one of its agents has used the graph." />
  {:else}
    <ul class="m-0 grid list-none gap-3 p-5">
      {#each profiles as p (p.profile)}
        <li class="grid gap-3 rounded-lg border border-edge bg-panel p-4">
          <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span class="text-sm text-fg">{p.label ?? p.profile}</span>
            <span class="text-xs text-faint">{p.placed ? p.positions.map((x) => (x.reachable ? x.name : "a position you no longer reach")).join(", ") : "Where you stand"}</span>
            {#if editing !== p.profile}<button class="btn btn-ghost btn-sm ml-auto" onclick={() => edit(p)}>Change</button>{/if}
          </div>
          {#if editing === p.profile}
            <div class="field">
              <label class="field-label" for="pl-label">Name</label>
              <input id="pl-label" class="input" maxlength="120" bind:value={label} placeholder="What you call this profile" />
              <span class="field-hint">Only for this page. The profile's id is <span class="font-mono">{p.profile}</span>{p.seen_at ? `, last used ${new Date(p.seen_at).toLocaleString()}` : ""}.</span>
            </div>
            <div class="segmented w-fit" role="group" aria-label="where {p.label ?? p.profile}'s agents work">
              <button type="button" aria-pressed={mode === "mine"} onclick={() => (mode = "mine")}>Where I stand</button>
              <button type="button" aria-pressed={mode === "pick"} onclick={() => (mode = "pick")}>Specific positions</button>
            </div>
            {#if mode === "pick"}
              {#if !rows.length}
                <p class="m-0 text-xs text-faint">You don't hold a position yet, so there is nothing to place agents at.</p>
              {:else}
                <ul class="m-0 grid list-none gap-2 p-0" aria-label="positions">
                  {#each rows as r (r.id)}
                    {@const on = picked.includes(r.id)}
                    <li class="flex items-center gap-3 rounded-lg border px-3.5 py-2.5 {on ? 'border-edge2 bg-panel2' : 'border-edge bg-bg'}" style="margin-left: {Math.min(r.depth, 4) * 1.25}rem">
                      <Switch checked={on} label="place agents at {r.name}" onchange={(v) => set(r.id, v)} />
                      <div class="grid min-w-0 flex-1">
                        <span class="text-sm {on ? 'text-fg' : 'text-dim'}">{r.name}{#if r.own}<span class="ml-1.5 text-2xs text-faint">You</span>{/if}</span>
                        {#if r.description}<span class="truncate text-xs text-faint" title={r.description}>{r.description}</span>{/if}
                      </div>
                    </li>
                  {/each}
                </ul>
                {#if p.positions.some((x) => !x.reachable)}<span class="flex items-center gap-1.5 text-xs text-dim"><Icon icon={Lock} size={11} /> Saving drops the positions you no longer reach.</span>{/if}
                {#if !picked.length}<span class="field-error">Pick at least one position, or let agents work where you stand.</span>{/if}
              {/if}
            {/if}
            <div class="flex justify-end gap-2">
              <button class="btn btn-ghost btn-sm" disabled={saving} onclick={() => (editing = null)}>Cancel</button>
              <button class="btn btn-primary btn-sm" disabled={saving || (mode === "pick" && !picked.length)} onclick={() => void save(p.profile)}>{saving ? "Saving…" : "Save"}</button>
            </div>
          {/if}
        </li>
      {/each}
    </ul>
  {/if}
</div>
