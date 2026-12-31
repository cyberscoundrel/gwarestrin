<script lang="ts">
  import { onMount } from "svelte";
  import { TriangleAlert } from "lucide";
  import { api, type Me } from "./lib/api.js";
  import Approvals from "./components/Approvals.svelte";
  import Explorer from "./components/Explorer.svelte";
  import Icon from "./components/Icon.svelte";
  import Placements from "./components/Placements.svelte";
  import Settings from "./components/Settings.svelte";
  import Sharing from "./components/Sharing.svelte";
  import SkeletonRows from "./components/SkeletonRows.svelte";
  import Worker from "./components/Worker.svelte";

  let me = $state<Me | null>(null);
  let error = $state("");
  onMount(() => void api.me().then((m) => (me = m)).catch((e) => (error = e instanceof Error ? e.message : String(e))));

  // what the person can do decides what they are shown; every route checks again
  const tabs = $derived(
    me
      ? [
          ...(me.approve ? [{ id: "approvals", label: "Approvals" }] : []),
          { id: "explore", label: "Explore" },
          { id: "sharing", label: "Shared access" },
          { id: "agents", label: "Where agents work" },
          ...(me.root ? [{ id: "worker", label: "Graph worker" }, { id: "settings", label: "Settings" }] : []),
        ]
      : [],
  );
  let hash = $state(location.hash.slice(1));
  // "explore/12:3" is the Explore page with one thing open
  const tab = $derived(tabs.find((t) => t.id === hash.split("/")[0])?.id ?? tabs[0]?.id);
</script>

<svelte:window onhashchange={() => (hash = location.hash.slice(1))} />

<div class="mx-auto grid w-full gap-4 px-4 {tab === 'explore' ? 'max-w-[1800px] py-4' : 'max-w-4xl py-6'}">
  <header class="flex flex-wrap items-baseline gap-x-3">
    <h1 class="m-0 text-lg font-medium text-fg">Knowledge graph</h1>
    {#if me}<span class="ml-auto text-xs text-faint">{me.user}{me.positions.length ? ` · ${me.positions.map((p) => p.name).join(", ")}` : ""}</span>{/if}
  </header>
  {#if error}
    <div class="flex items-start gap-2 rounded-md border border-err/30 bg-err-soft px-3 py-2 text-xs text-err" role="alert"><Icon icon={TriangleAlert} size={14} class="mt-px" />{error}</div>
  {:else if !me}
    <SkeletonRows rows={3} />
  {:else}
    <nav class="flex flex-wrap gap-1 border-b border-edge pb-2" aria-label="graph pages">
      {#each tabs as t (t.id)}
        <a href="#{t.id}" class="rounded-md px-2.5 py-1 text-sm no-underline transition-colors hover:bg-hover hover:text-fg {t.id === tab ? 'bg-selected text-fg' : 'text-dim'}" aria-current={t.id === tab ? "page" : undefined}>{t.label}</a>
      {/each}
    </nav>
    <main class="rounded-xl border border-edge bg-panel">
      {#if tab === "explore"}<Explorer {me} open={hash.split("/")[1] ?? ""} />{:else if tab === "approvals"}<Approvals />{:else if tab === "sharing"}<Sharing />{:else if tab === "agents"}<Placements />{:else if tab === "worker"}<Worker />{:else if tab === "settings"}<Settings />{/if}
    </main>
  {/if}
</div>
