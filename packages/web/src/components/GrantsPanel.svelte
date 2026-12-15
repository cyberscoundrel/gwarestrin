<script lang="ts">
  import { onMount } from "svelte";
  import { ArrowRight, CalendarClock, CircleCheck, Plus, Search, Share2, TriangleAlert, User, X } from "lucide";
  import { api, type GrantView, type HeldQuestion, type IncomingRequest, type PositionsView } from "../lib/api.js";
  import Dialog from "./Dialog.svelte";
  import Dropdown from "./Dropdown.svelte";
  import EmptyState from "./EmptyState.svelte";
  import Icon from "./Icon.svelte";
  import PanelHeader from "./PanelHeader.svelte";
  import SkeletonRows from "./SkeletonRows.svelte";
  import Switch from "./Switch.svelte";

  let { onclose }: { onclose: () => void } = $props();

  // the organization's limits (Organization settings); defaults until loaded
  let maxDays = $state(90);
  let defaultDays = $state(14);

  let tree = $state<PositionsView | null>(null);
  let grants = $state<GrantView[]>([]);
  // requests for access routed to this person: entries picked to share, end date
  let requests = $state<IncomingRequest[]>([]);
  let reqPicked = $state<Record<string, string[]>>({});
  let reqUntil = $state<Record<string, string>>({});
  // questions filing workers hold for this person about what they put on record, and the answers being written
  let held = $state<HeldQuestion[]>([]);
  let heldAnswer = $state<Record<string, string>>({});
  let loaded = $state(false);
  let error = $state("");
  let notice = $state("");
  let busyId = $state<string | null>(null);
  let view = $state<"list" | "new">("list");

  // ---- new grant form ----
  let what = $state<"entries" | "branch">("entries");
  let query = $state("");
  let found = $state<Array<{ name: string; home?: { id: string; name: string } }>>([]);
  let searching = $state(false);
  let picked = $state<Array<{ name: string; home?: { id: string; name: string } }>>([]);
  let branch = $state("");
  let toKind = $state<"person" | "position">("person");
  let to = $state("");
  let person = $state("");
  let reason = $state("");
  let until = $state(dateIn(14));
  let standing = $state(false);
  let attempted = $state(false);
  let saving = $state(false);

  function dateIn(days: number): string {
    const d = new Date(Date.now() + days * 86_400_000);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  async function refresh(): Promise<void> {
    error = "";
    try {
      tree = await api.positions();
      if (tree.scoped) {
        grants = (await api.grants()).grants;
        requests = (await api.incomingRequests().catch(() => ({ requests: [] }))).requests;
        held = (await api.heldQuestions().catch(() => ({ questions: [] }))).questions;
        for (const r of requests) {
          // only the closest match starts picked: looser ones are shown, for the owner to add
          const open = r.entries.filter((e) => !e.shared);
          const best = open.reduce<(typeof open)[number] | null>((b, e) => ((e.score ?? 0) > (b?.score ?? -1) ? e : b), null);
          reqPicked[r.id] ??= best ? [best.key] : [];
          reqUntil[r.id] ??= dateIn(defaultDays);
        }
      }
      const p = await api.policy().catch(() => null);
      if (p) {
        const fresh = maxDays === 90 && defaultDays === 14 && until === dateIn(14);
        maxDays = p.policy.maxGrantDays;
        defaultDays = p.policy.defaultShareDays;
        if (fresh) until = dateIn(defaultDays);
      }
      loaded = true;
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    }
  }
  onMount(() => void refresh());

  // ---- position names as paths ("Operations › Production floor") ----
  const byId = $derived(new Map((tree?.tree ?? []).map((p) => [p.id, p])));
  function path(id: string): string {
    const parts: string[] = [];
    for (let cur = byId.get(id); cur; cur = cur.parent ? byId.get(cur.parent) : undefined) {
      if (cur.parent === null) break; // the root reads as "Top of the organization"
      parts.unshift(cur.name);
    }
    return parts.length ? parts.join(" › ") : "Top of the organization";
  }
  const sortedTree = $derived([...(tree?.tree ?? [])].sort((a, b) => path(a.id).localeCompare(path(b.id))));
  /** branches you can share: the positions you reach */
  const branchOptions = $derived(
    [...(tree?.positions ?? [])].map((p) => ({ value: p.id, label: path(p.id) })).sort((a, b) => a.label.localeCompare(b.label)),
  );
  /** anyone but the root (it already sees everything) */
  const toOptions = $derived(sortedTree.filter((p) => p.parent !== null).map((p) => ({ value: p.id, label: path(p.id) })));
  const personOptions = $derived(
    (tree?.people ?? []).map((p) => ({ value: p.name, label: p.positions.length ? `${p.name} · ${p.positions.join(", ")}` : p.name })),
  );
  const recipient = $derived(toKind === "person" ? person : to);
  const outgoing = $derived(grants.filter((g) => g.direction === "outgoing"));
  const incoming = $derived(grants.filter((g) => g.direction === "incoming"));

  // ---- owned-entity search (debounced) ----
  let searchTimer: ReturnType<typeof setTimeout> | undefined;
  $effect(() => {
    const q = query;
    if (view !== "new" || what !== "entries") return;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      searching = true;
      void api
        .ownedEntities(q)
        .then((r) => (found = r))
        .catch(() => (found = []))
        .finally(() => (searching = false));
    }, 250);
    return () => clearTimeout(searchTimer);
  });
  const isPicked = (e: { name: string; home?: { id: string } }) => picked.some((p) => p.name === e.name && p.home?.id === e.home?.id);
  function togglePick(e: { name: string; home?: { id: string; name: string } }) {
    picked = isPicked(e) ? picked.filter((p) => !(p.name === e.name && p.home?.id === e.home?.id)) : [...picked, e];
  }

  // ---- validation ----
  const whatError = $derived(
    attempted && (what === "entries" ? picked.length === 0 : !branch) ? (what === "entries" ? "Pick at least one entry." : "Pick a branch to share.") : "",
  );
  const toError = $derived(attempted && !recipient ? (toKind === "person" ? "Pick a person." : "Pick a position.") : "");
  const reasonError = $derived(attempted && reason.trim().length < 3 ? "Say why, so the share can be reviewed later." : "");
  const untilError = $derived.by(() => {
    if (!attempted || standing) return "";
    if (!until) return "Pick an end date.";
    if (until <= dateIn(0)) return "Pick a date after today.";
    if (!tree?.canGrantStanding && until > dateIn(maxDays)) return `Shares end within ${maxDays} days.`;
    return "";
  });

  function openForm() {
    view = "new";
    notice = "";
    attempted = false;
  }
  function resetForm() {
    picked = [];
    branch = "";
    to = "";
    person = "";
    reason = "";
    until = dateIn(defaultDays);
    standing = false;
    query = "";
    attempted = false;
  }

  async function share(): Promise<void> {
    attempted = true;
    error = "";
    if (whatError || toError || reasonError || untilError) return;
    saving = true;
    try {
      // the end of the chosen day, in the user's time zone
      const end = standing ? undefined : new Date(`${until}T23:59:59`).toISOString();
      const r = await api.createGrant({
        ...(what === "entries" ? { entities: picked.map((e) => ({ name: e.name, ...(e.home ? { home: e.home.id } : {}) })) } : { subtree: branch }),
        ...(toKind === "person" ? { person } : { to }),
        reason: reason.trim(),
        ...(end ? { until: end } : {}),
      });
      const proposed = r.results.filter((x) => x.proposed).length;
      const granted = r.results.length - proposed;
      notice = proposed
        ? `Sent for approval: ${proposed === 1 ? "this share takes effect" : `${proposed} shares take effect`} once someone approves.`
        : `Shared with ${toKind === "person" ? person : path(to)}${granted > 1 ? ` (${granted} entries)` : ""}.`;
      resetForm();
      view = "list";
      await refresh();
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    } finally {
      saving = false;
    }
  }

  const openRequests = $derived(requests.filter((r) => r.status === "open"));
  /** "bob", "bob and alice", "bob, alice and carol": everyone a linked question came from */
  function who(r: IncomingRequest): string {
    const a = r.askers?.length ? r.askers : [r.asker];
    return a.length <= 1 ? a[0] ?? "" : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;
  }
  const handledRequests = $derived(requests.filter((r) => r.status !== "open").slice(0, 5));
  function toggleReq(id: string, key: string, on: boolean) {
    const cur = reqPicked[id] ?? [];
    reqPicked[id] = on ? [...new Set([...cur, key])] : cur.filter((k) => k !== key);
  }

  async function answer(r: IncomingRequest): Promise<void> {
    const keys = reqPicked[r.id] ?? [];
    if (keys.length === 0) {
      error = "Pick at least one entry to share, or choose Not this time.";
      return;
    }
    busyId = r.id;
    error = "";
    try {
      const u = reqUntil[r.id];
      const out = await api.answerRequest(r.id, keys, u ? new Date(`${u}T23:59:59`).toISOString() : undefined);
      const failed = out.results.filter((x) => x.error);
      const queued = out.results.filter((x) => x.proposed).length;
      notice = failed.length
        ? `Shared ${out.results.length - failed.length} of ${out.results.length} with ${who(r)}. ${failed.map((x) => `${x.name}: ${x.error}`).join("; ")}`
        : queued
          ? `Sent for approval: ${who(r)} gets access once an approver signs off.`
          : `Shared with ${who(r)}${u ? ` until ${when(new Date(`${u}T23:59:59`).toISOString()).replace("Until ", "")}` : ""}.`;
      await refresh();
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    } finally {
      busyId = null;
    }
  }

  async function answerHeld(q: HeldQuestion): Promise<void> {
    const text = (heldAnswer[q.id] ?? "").trim();
    if (!text) {
      error = "Write your answer first.";
      return;
    }
    busyId = q.id;
    error = "";
    try {
      await api.answerHeld(q.id, text);
      notice = `Answered. The worker files ${q.record ? `“${q.record}”` : "that piece"} again with your answer.`;
      delete heldAnswer[q.id];
      await refresh();
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    } finally {
      busyId = null;
    }
  }

  async function dismiss(r: IncomingRequest): Promise<void> {
    busyId = r.id;
    error = "";
    try {
      await api.dismissRequest(r.id);
      notice = `Not shared. ${who(r)} isn't told who was asked or that anyone declined.`;
      await refresh();
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    } finally {
      busyId = null;
    }
  }

  async function revoke(g: GrantView): Promise<void> {
    busyId = g.id;
    error = "";
    try {
      await api.revokeGrant(g.id);
      notice = `Stopped sharing ${g.kind === "subtree" ? `everything under ${g.target}` : g.target} with ${g.to}.`;
      await refresh();
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    } finally {
      busyId = null;
    }
  }

  function when(iso: string | null): string {
    if (!iso) return "No end date";
    const d = new Date(iso);
    return `Until ${d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: d.getFullYear() === new Date().getFullYear() ? undefined : "numeric" })}`;
  }
</script>

{#snippet grantRow(g: GrantView, canRevoke: boolean)}
  <li class="animate-enter grid gap-2 rounded-lg border border-edge bg-panel p-4">
    <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-fg">
      <span class="min-w-0 truncate">{g.kind === "subtree" ? `Everything under ${g.target}` : g.target}</span>
      <Icon icon={ArrowRight} size={13} class="shrink-0 text-faint" />
      <span class="inline-flex min-w-0 items-center gap-1 truncate">
        {#if g.to_kind === "person"}<Icon icon={User} size={13} class="shrink-0 text-faint" label="person" />{/if}{g.to_kind === "person" && g.direction === "incoming" ? "You" : g.to}
      </span>
      {#if canRevoke}
        <button class="btn btn-danger btn-sm ml-auto" disabled={busyId === g.id} onclick={() => void revoke(g)}>
          {busyId === g.id ? "Revoking…" : "Revoke"}
        </button>
      {/if}
    </div>
    <p class="m-0 text-xs leading-relaxed text-dim">{g.reason}</p>
    <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-2xs text-faint">
      <span class="inline-flex items-center gap-1"><Icon icon={CalendarClock} size={11} /> {when(g.expires_at)}</span>
      <span>Shared by {g.granted_by}</span>
      {#if g.kind === "entity"}<span>Home: {g.target_home}</span>{/if}
    </div>
  </li>
{/snippet}

{#snippet requestRow(r: IncomingRequest)}
  {@const picked = reqPicked[r.id] ?? []}
  <li class="animate-enter grid gap-3 rounded-lg border border-edge2 bg-panel p-4">
    <div class="grid gap-1.5">
      <span class="text-sm text-fg"><span class="font-medium">{who(r)}</span> asked{r.asked > r.askers.length ? ` (${r.asked} times)` : ""}</span>
      {#each r.questions as q, i (i)}
        <p class="m-0 border-l-2 border-edge2 pl-2.5 text-sm leading-relaxed text-dim">{q}</p>
      {/each}
    </div>
    {#if r.posted}
      <p class="m-0 text-xs leading-relaxed text-dim">
        Nothing in the knowledge graph answers this yet. If you know, tell your agent so it's saved: {who(r)} is told if they can see it, or you're asked here whether to share it with them.
      </p>
      <div class="flex">
        <span class="ml-auto"></span>
        <button class="btn btn-ghost btn-sm" disabled={busyId === r.id} onclick={() => void dismiss(r)}>Not for me</button>
      </div>
    {:else}
    <div class="grid gap-1.5">
      <span class="text-xs text-faint">Your entries that match</span>
      <ul class="m-0 grid list-none gap-1 p-0" aria-label="entries matching the question">
        {#each r.entries as e (e.key)}
          {@const on = picked.includes(e.key)}
          <li class="flex items-center gap-3 rounded-md border px-3 py-2 {on ? 'border-edge2 bg-panel2' : 'border-edge bg-bg'}">
            {#if e.shared}
              <Icon icon={CircleCheck} size={14} class="text-ok" label="already shared" />
            {:else}
              <Switch checked={on} label="share {e.name} with {who(r)}" onchange={(v) => toggleReq(r.id, e.key, v)} />
            {/if}
            <span class="min-w-0 flex-1 truncate text-sm {on || e.shared ? 'text-fg' : 'text-dim'}">{e.name}</span>
            <span class="shrink-0 text-2xs text-faint">{e.shared ? "shared" : e.home}</span>
          </li>
        {/each}
      </ul>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <label class="flex items-center gap-2 text-xs text-dim">
        Until
        <input type="date" class="input w-auto py-1 text-xs" bind:value={reqUntil[r.id]} min={dateIn(1)} max={dateIn(maxDays)} disabled={busyId === r.id} />
      </label>
      <span class="ml-auto"></span>
      <button class="btn btn-ghost btn-sm" disabled={busyId === r.id} onclick={() => void dismiss(r)}>Not this time</button>
      <button class="btn btn-primary btn-sm" disabled={busyId === r.id || picked.length === 0} onclick={() => void answer(r)}>
        {busyId === r.id ? "Sharing…" : `Share with ${who(r)}`}
      </button>
    </div>
    <span class="text-2xs text-faint">Only {who(r)} and their agents will see what you share. {r.askers?.length > 1 ? "They aren't" : `${who(r)} isn't`} told who was asked, or if you say no.</span>
    {/if}
  </li>
{/snippet}

{#snippet heldRow(q: HeldQuestion)}
  <li class="animate-enter grid gap-3 rounded-lg border border-edge2 bg-panel p-4">
    <div class="grid gap-1.5">
      <span class="text-sm text-fg">About <span class="font-medium">{q.record ?? "something you put on record"}</span></span>
      {#if q.piece}<span class="text-xs text-faint">{q.piece}</span>{/if}
      <p class="m-0 border-l-2 border-edge2 pl-2.5 text-sm leading-relaxed text-dim">{q.question}</p>
    </div>
    <textarea class="input min-h-14 resize-y text-sm" aria-label="your answer to: {q.question}" bind:value={heldAnswer[q.id]} disabled={busyId === q.id} placeholder="Your answer, in your own words"></textarea>
    <div class="flex">
      <span class="ml-auto"></span>
      <button class="btn btn-primary btn-sm" disabled={busyId === q.id || !(heldAnswer[q.id] ?? "").trim()} onclick={() => void answerHeld(q)}>
        {busyId === q.id ? "Answering…" : "Answer"}
      </button>
    </div>
    <span class="text-2xs text-faint">A worker filing your record couldn't settle this without you. Your agent can take the answer too.</span>
  </li>
{/snippet}

{#snippet listView()}
  {#if held.length}
    <section class="grid gap-3 px-5 pt-5">
      <h4 class="m-0 text-xs font-medium text-dim">Questions about your records</h4>
      <ul class="m-0 grid list-none gap-3 p-0">
        {#each held as q (q.id)}{@render heldRow(q)}{/each}
      </ul>
    </section>
  {/if}
  {#if !tree?.scoped}
    <EmptyState icon={Share2} title="Nothing to share yet" hint="This workspace's knowledge graph isn't divided into positions, so everyone already sees all of it." />
  {:else}
    {#if openRequests.length || handledRequests.length}
      <section class="grid gap-3 px-5 pt-5">
        <h4 class="m-0 text-xs font-medium text-dim">Asked of you</h4>
        {#if openRequests.length}
          <ul class="m-0 grid list-none gap-3 p-0">
            {#each openRequests as r (r.id)}{@render requestRow(r)}{/each}
          </ul>
        {:else}
          <p class="m-0 text-xs text-faint">Nothing waiting for you.</p>
        {/if}
        {#each handledRequests as r (r.id)}
          {@const sharedNames = r.entries.filter((e) => e.shared).map((e) => e.name)}
          <span class="text-xs text-faint">
            {who(r)} asked “{r.question}” ·
            {r.status === "shared" ? `shared ${sharedNames.join(", ")}` : r.status === "dismissed" ? "not shared" : "ended"}
          </span>
        {/each}
      </section>
    {/if}
    <section class="grid gap-3 px-5 pt-5">
      <h4 class="m-0 text-xs font-medium text-dim">Shared by you</h4>
      {#if outgoing.length === 0}
        <p class="m-0 text-xs text-faint">You aren't sharing anything outside its usual reach.</p>
      {:else}
        <ul class="m-0 grid list-none gap-3 p-0">
          {#each outgoing as g (g.id)}{@render grantRow(g, true)}{/each}
        </ul>
      {/if}
    </section>
    <section class="grid gap-3 px-5 py-5">
      <h4 class="m-0 text-xs font-medium text-dim">Shared with you</h4>
      {#if incoming.length === 0}
        <p class="m-0 text-xs text-faint">Nobody has shared anything with you or your positions.</p>
      {:else}
        <ul class="m-0 grid list-none gap-3 p-0">
          {#each incoming as g (g.id)}{@render grantRow(g, false)}{/each}
        </ul>
      {/if}
    </section>
  {/if}
{/snippet}

{#snippet formView()}
  <div class="grid gap-5 p-5">
    <div class="field">
      <span class="field-label">What to share</span>
      <div class="segmented" role="group" aria-label="what to share">
        <button type="button" aria-pressed={what === "entries"} onclick={() => (what = "entries")}>Specific entries</button>
        <button type="button" aria-pressed={what === "branch"} onclick={() => (what = "branch")}>Everything under a position</button>
      </div>
      {#if what === "entries"}
        <div class="relative">
          <span class="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-faint"><Icon icon={Search} size={13} /></span>
          <input class="input pl-8" bind:value={query} placeholder="Search entries you own" aria-label="search entries you own" />
        </div>
        {#if picked.length}
          <div class="flex flex-wrap gap-1.5" aria-label="picked entries">
            {#each picked as e (e.name + (e.home?.id ?? ""))}
              <span class="inline-flex items-center gap-1 rounded-md border border-edge2 bg-panel2 py-0.5 pr-1 pl-2 text-xs text-fg">
                {e.name}{#if e.home}<span class="text-faint">· {e.home.name}</span>{/if}
                <button class="cursor-pointer rounded p-0.5 text-faint hover:text-fg" aria-label="remove {e.name}" onclick={() => togglePick(e)}>
                  <Icon icon={X} size={11} />
                </button>
              </span>
            {/each}
          </div>
        {/if}
        {#if searching && found.length === 0}
          <SkeletonRows rows={2} />
        {:else if found.length === 0}
          <p class="m-0 rounded-lg border border-dashed border-edge2 px-4 py-4 text-center text-xs text-faint">
            {query ? "No entries you own match." : "You don't own any entries yet."}
          </p>
        {:else}
          <ul class="m-0 grid max-h-56 list-none gap-1 overflow-y-auto p-0" aria-label="entries you own">
            {#each found as e (e.name + (e.home?.id ?? ""))}
              {@const on = isPicked(e)}
              <li>
                <label class="flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2 {on ? 'border-edge2 bg-panel' : 'border-edge bg-bg'}">
                  <Switch checked={on} label="share {e.name}" onchange={() => togglePick(e)} />
                  <span class="min-w-0 flex-1 truncate text-sm {on ? 'text-fg' : 'text-dim'}">{e.name}</span>
                  {#if e.home}<span class="shrink-0 text-2xs text-faint">{e.home.name}</span>{/if}
                </label>
              </li>
            {/each}
          </ul>
        {/if}
      {:else}
        <Dropdown full label="branch to share" value={branch} options={[{ value: "", label: "Pick a position" }, ...branchOptions]} onchange={(v) => (branch = v)} searchable />
        <span class="field-hint">Shares everything homed at that position and below it, including entries added later.</span>
      {/if}
      {#if whatError}<span class="field-error">{whatError}</span>{/if}
    </div>

    <div class="field">
      <span class="field-label">Share with</span>
      <div class="segmented" role="group" aria-label="share with">
        <button type="button" aria-pressed={toKind === "person"} onclick={() => (toKind = "person")}>A person</button>
        <button type="button" aria-pressed={toKind === "position"} onclick={() => (toKind = "position")}>A position</button>
      </div>
      {#if toKind === "person"}
        <Dropdown full label="person to share with" value={person} options={[{ value: "", label: "Pick a person" }, ...personOptions]} onchange={(v) => (person = v)} searchable />
        <span class="field-hint">Only that person, and the agents working for them, will see what you share.</span>
      {:else}
        <Dropdown full label="position to share with" value={to} options={[{ value: "", label: "Pick a position" }, ...toOptions]} onchange={(v) => (to = v)} searchable />
        <span class="field-hint">People at that position, and those above it, will see what you share.</span>
      {/if}
      {#if toError}<span class="field-error">{toError}</span>{/if}
    </div>

    <div class="field">
      <label class="field-label" for="gr-reason">Why</label>
      <textarea id="gr-reason" class="input min-h-16 resize-y" bind:value={reason} placeholder="e.g. Sales needs the capacity plan for the Acme quote"></textarea>
      {#if reasonError}<span class="field-error">{reasonError}</span>{/if}
    </div>

    <div class="field">
      <label class="field-label" for="gr-until">Until</label>
      <input
        id="gr-until"
        type="date"
        class="input w-auto"
        bind:value={until}
        min={dateIn(1)}
        max={tree?.canGrantStanding ? undefined : dateIn(maxDays)}
        disabled={standing}
      />
      {#if tree?.canGrantStanding}
        <label class="mt-1 flex items-center gap-2 text-xs text-dim">
          <Switch checked={standing} label="share with no end date" onchange={(v) => (standing = v)} />
          No end date (only the organization's root can do this)
        </label>
      {:else}
        <span class="field-hint">Shares end within {maxDays} days. You can stop one sooner at any time.</span>
      {/if}
      {#if untilError}<span class="field-error">{untilError}</span>{/if}
    </div>
  </div>
{/snippet}

<Dialog {onclose} labelledby="grants-title" width="44rem" dismissible={!saving}>
  <PanelHeader
    id="grants-title"
    title={view === "new" ? "Share access" : "Shared access"}
    subtitle={view === "new"
      ? "Show part of the knowledge graph to a person or a position that normally can't see it."
      : "Exceptions to who sees what in the knowledge graph. Every share is recorded and ends on its date unless revoked sooner."}
    icon={Share2}
    {onclose}
  >
    {#snippet actions()}
      {#if view === "list" && tree?.scoped}
        <button class="btn btn-primary btn-sm" onclick={openForm}><Icon icon={Plus} size={13} /> Share</button>
      {/if}
    {/snippet}
  </PanelHeader>

  <div class="min-h-0 flex-1 overflow-y-auto">
    {#if error}
      <div class="mx-5 mt-4 flex items-start gap-2 rounded-md border border-err/30 bg-err-soft px-3 py-2 text-xs text-err" role="alert">
        <Icon icon={TriangleAlert} size={14} class="mt-px" />
        {error}
      </div>
    {/if}
    {#if notice && view === "list"}
      <div class="mx-5 mt-4 flex items-start gap-2 rounded-md border border-edge2 bg-panel2 px-3 py-2 text-xs text-fg" role="status">
        <Icon icon={CircleCheck} size={14} class="mt-px text-ok" />
        {notice}
      </div>
    {/if}
    {#if !loaded && !error}
      <SkeletonRows rows={3} />
    {:else if view === "list"}
      {@render listView()}
    {:else}
      {@render formView()}
    {/if}
  </div>

  {#if view === "new"}
    <footer class="flex shrink-0 justify-end gap-2 border-t border-edge px-5 py-3">
      <button class="btn btn-ghost" disabled={saving} onclick={() => ((view = "list"), resetForm())}>Cancel</button>
      <button class="btn btn-primary" disabled={saving} onclick={() => void share()}>{saving ? "Sharing…" : "Share"}</button>
    </footer>
  {/if}
</Dialog>
