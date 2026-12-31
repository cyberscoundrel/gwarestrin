<script lang="ts">
  import { onMount } from "svelte";
  import { Network, TriangleAlert } from "lucide";
  import { api, type AnalysisView, type ClassHomeChange, type ClassLine, type ConnectPass, type DependencyHealth, type DiscoveryView, type GraphWorkerView, type HomeChoice, type LoopHealth, type PoolSettings, type WorkerProposal, type WorkerThread } from "../lib/api.js";
  import Icon from "./Icon.svelte";
  import PanelHeader from "./PanelHeader.svelte";
  import SkeletonRows from "./SkeletonRows.svelte";
  import WorkerSettings from "./WorkerSettings.svelte";

  let status = $state<GraphWorkerView | null>(null);
  let proposals = $state<WorkerProposal[]>([]);
  // the connecting pass: what each pass added
  let passes = $state<ConnectPass[]>([]);
  let threads = $state<WorkerThread[]>([]);
  const passAdded = $derived(passes.filter((p) => p.status !== "undone").reduce((n, p) => n + (p.added ?? 0), 0));
  // the newest pass that added something and still stands
  const undoable = $derived(passes.find((p) => p.status === "finished" && p.added));
  let loadError = $state("");
  let draft = $state<PoolSettings | null>(null);
  let saving = $state(false);
  let saveMsg = $state("");
  let reasons = $state<Record<string, string>>({});
  let busy = $state<string | null>(null);
  // a survey of a connection: a task thread maps it, seeds its records, relates them
  let surveyConn = $state("mssql");
  let surveyFocus = $state("");
  let surveyAudience = $state<"everyone" | "admin">("everyone");
  let surveyMsg = $state("");
  async function startSurvey(): Promise<void> {
    busy = "survey";
    surveyMsg = "";
    try {
      const r = await api.startSurvey(surveyConn.trim(), surveyFocus.trim(), surveyAudience);
      surveyMsg = `Queued "${r.task}". It runs when the pool has room (threads at once above 0).`;
      await refresh();
    } catch (e) {
      surveyMsg = e instanceof Error ? e.message : String(e);
    } finally {
      busy = null;
    }
  }
  let actionError = $state("");

  let tree = $state<ClassLine[]>([]);
  // who sees a class; an admin moves one class's home and what is under it follows
  let homes = $state<HomeChoice[]>([]);
  let homeChanges = $state<ClassHomeChange[]>([]);
  let homeDraft = $state<Record<string, string>>({});
  let homeMsg = $state("");
  // discovery (one agent builds the class tree from the outline) and exploration (one agent per class)
  let discovery = $state<DiscoveryView | null>(null);
  let outline = $state("");
  let discoveryMsg = $state("");
  const discoveryBusy = $derived(!!discovery?.here?.discovering || !!discovery?.here?.exploring || !!discovery?.here?.analyzing);
  const explored = $derived((discovery?.explore ?? []).filter((j) => j.status === "done").length);
  // class analysis, its own job (one agent changes the class tree from the graph's signal; admin only)
  let analysis = $state<AnalysisView | null>(null);
  let analysisRun = $state<string | null>(null);
  let analysisMsg = $state("");
  const analysisBlocked = $derived(analysis?.blocked ?? null);
  const KIND: Record<string, string> = { add_subclass: "added subclass", move_class: "moved class", rename_class: "renamed class", merge_classes: "merged class", move_instance: "moved instance" };
  async function loadAnalysis(): Promise<void> {
    analysis = await api.analysis(analysisRun ?? undefined).catch(() => null);
  }
  async function startAnalysis(): Promise<void> {
    busy = "analysis";
    analysisMsg = "";
    try {
      const r = await api.startAnalysis();
      analysisRun = null;
      analysisMsg = r.empty ? (r.summary ?? "The graph has no filed notes yet: nothing to analyze.") : `Class analysis ${r.run} started on ${r.filed ?? "the"} filed notes: one agent reads the tree and its signal and changes it, each change listed below with its reason.`;
      await loadAnalysis();
    } catch (e) {
      analysisMsg = e instanceof Error ? e.message : String(e);
    } finally {
      busy = null;
    }
  }
  async function startDiscovery(): Promise<void> {
    busy = "discovery";
    discoveryMsg = "";
    try {
      const r = await api.startDiscovery(outline.trim());
      discoveryMsg = `Discovery run ${r.run} started: one agent builds the class tree; exploration follows when it is done.`;
      await loadTree();
    } catch (e) {
      discoveryMsg = e instanceof Error ? e.message : String(e);
    } finally {
      busy = null;
    }
  }
  async function startExploration(classes?: string[]): Promise<void> {
    busy = "exploration";
    discoveryMsg = "";
    try {
      const r = await api.startExploration(discovery?.run ?? "", classes);
      discoveryMsg = `Exploring ${r.classes} class${r.classes === 1 ? "" : "es"} of run ${r.run}, as many at once as the pool allows.`;
      await loadTree();
    } catch (e) {
      discoveryMsg = e instanceof Error ? e.message : String(e);
    } finally {
      busy = null;
    }
  }

  async function undoPass(p: ConnectPass): Promise<void> {
    if (!confirm(`Take out the ${p.added === 1 ? "connection" : `${p.added} connections`} the pass of ${when(p.finished_at ?? p.started_at ?? "")} added?`)) return;
    busy = "pass";
    actionError = "";
    try {
      await api.undoPass(p.id);
      await refresh();
    } catch (e) {
      actionError = e instanceof Error ? e.message : String(e);
    } finally {
      busy = null;
    }
  }
  async function loadTree(): Promise<void> {
    const [d, view] = await Promise.all([api.discovery().catch(() => null), api.classTreeView().catch(() => ({ classes: [], homes: [], home_changes: [] }))]);
    discovery = d;
    tree = view.classes;
    homes = view.homes;
    homeChanges = view.home_changes;
    await loadAnalysis();
  }
  async function setHome(c: ClassLine): Promise<void> {
    const key = c.key ?? c.name;
    const to = homeDraft[key];
    if (!to || to === c.home_id) return;
    busy = "home";
    homeMsg = "";
    try {
      const r = await api.setClassHome(key, to);
      const name = homes.find((h) => h.id === to)?.name ?? to;
      homeMsg = `${c.name} is now seen by ${name}${r.homes_moved.length > 1 ? ` (${r.homes_moved.length - 1} subclass${r.homes_moved.length === 2 ? "" : "es"} moved with it)` : ""}; its instances and explored notes follow, except those already set higher.`;
      delete homeDraft[key];
      await loadTree();
    } catch (e) {
      homeMsg = e instanceof Error ? e.message : String(e);
    } finally {
      busy = null;
    }
  }
  async function load(): Promise<void> {
    loadError = "";
    try {
      const w = await api.graphWorker();
      status = w;
      draft = w.pool ? { ...w.pool } : null;
      [proposals, passes, threads] = await Promise.all([api.workerProposals(), api.connectPasses().catch(() => []), api.workerThreads().catch(() => [])]);
      await loadTree();
    } catch (e) {
      loadError = e instanceof Error ? e.message : String(e);
    }
  }
  onMount(() => {
    void load();
    const t = setInterval(() => void refresh(), 15_000);
    return () => clearInterval(t);
  });
  /** the lists, without touching the settings being edited */
  async function refresh(): Promise<void> {
    try {
      const w = await api.graphWorker();
      // the saved settings stay what the form compares against until the admin saves
      status = { ...w, ...(status?.pool ? { pool: status.pool } : {}) };
      [proposals, passes, threads] = await Promise.all([api.workerProposals(), api.connectPasses().catch(() => []), api.workerThreads().catch(() => [])]);
      await loadTree();
    } catch {
      /* the next refresh tries again */
    }
  }

  // what's out and what keeps failing (graph-rag/src/health.js)
  const outages = $derived(Object.entries(status?.dependencies ?? {}).filter((e): e is [string, Extract<DependencyHealth, { ok: false }>] => !e[1].ok));
  const failingLoops = $derived(Object.entries(status?.loops ?? {}).filter((e): e is [string, Extract<LoopHealth, { ok: false }>] => !e[1].ok));
  const depName = (dep: string) => (dep === "decisions" ? "The decision API" : dep.startsWith("model:") ? `The model route ${dep.slice(6)}` : dep);

  const dirty = $derived(!!draft && !!status?.pool && JSON.stringify(draft) !== JSON.stringify(status.pool));
  async function savePool(): Promise<void> {
    if (!draft) return;
    saving = true;
    saveMsg = "";
    try {
      status = await api.saveWorker({ pool: $state.snapshot(draft) });
      draft = status.pool ? { ...status.pool } : draft;
      saveMsg = draft.poolSize ? "Saved. Threads start within seconds when entries are waiting." : "Saved. No threads run: notes are kept but not filed.";
    } catch (e) {
      saveMsg = e instanceof Error ? e.message : String(e);
    } finally {
      saving = false;
    }
  }

  async function decide(p: WorkerProposal, approve: boolean): Promise<void> {
    busy = p.id;
    actionError = "";
    try {
      await api.decideWorkerProposal(p.id, approve, reasons[p.id] ?? "");
      delete reasons[p.id];
      await refresh();
    } catch (e) {
      actionError = e instanceof Error ? e.message : String(e);
    } finally {
      busy = null;
    }
  }

  const CHANGE: Record<string, string> = { link: "Linked", upsert: "Wrote", merge: "Merged", move: "Moved", relate: "Related", followup: "Queued", unlink: "Unlinked", delete: "Deleted", fold: "Folded", unrelate: "Unrelated", update: "Corrected", rename: "Renamed" };
  const STATUS: Record<string, { label: string; cls: string }> = {
    pending: { label: "queued", cls: "text-faint" },
    running: { label: "working", cls: "text-signal" },
    done: { label: "done", cls: "text-dim" },
    failed: { label: "failed", cls: "text-err" },
  };
  const when = (at: string) => new Date(at).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  const describe = (p: WorkerProposal) => {
    try {
      const c = JSON.parse(p.change);
      if (p.kind === "merge") return `Merge "${c.drop_name}" into "${c.keep_name}" (${c.type})`;
      if (p.kind === "delete_entry") return `Delete entry ${c.rid} "${c.name}"`;
      if (p.kind === "typed_update") return `Correct ${c.rid} "${c.name}" (${c.type}): ${[...Object.keys(c.properties ?? {}), ...Object.keys(c.facets ?? {}).map((f: string) => `${f} facet`)].join(", ")}`;
      if (p.kind === "fold") return `Fold entry ${c.drop} "${c.drop_name}" into ${c.keep} "${c.keep_name}"`;
      if (p.kind === "upsert") return `Change ${(c.entities ?? []).map((e: { name: string }) => `"${e.name}"`).join(", ")}`;
      if (p.kind === "rehome") return `Move "${c.name}"`;
    } catch {
      /* a raw command */
    }
    return p.kind === "command" ? `Run: ${p.change.slice(0, 160)}` : p.kind;
  };
</script>

{#snippet num(label: string, key: "poolSize" | "dailyThreads" | "threadMinutes" | "keepDays", min: number, max: number, hint: string)}
  {#if draft}
    <div class="field">
      <label class="field-label" for="gw-{key}">{label}</label>
      <input id="gw-{key}" type="number" {min} {max} class="input w-24" bind:value={draft[key]} />
      <span class="field-hint">{hint}</span>
    </div>
  {/if}
{/snippet}

<div>
  <PanelHeader
    id="gw-title"
    title="Graph worker"
    subtitle="Agent threads keep the graph linked and current, one entry each. They read everything, and report what they wrote."
    icon={Network}
  />

  <div>
    {#if loadError}
      <div class="mx-5 mt-4 flex items-start gap-2 rounded-md border border-err/30 bg-err-soft px-3 py-2 text-xs text-err" role="alert">
        <Icon icon={TriangleAlert} size={14} class="mt-px" />
        {loadError}
      </div>
    {:else if !status}
      <SkeletonRows rows={4} />
    {:else}
      <div class="grid gap-6 p-5">
        <p class="m-0 text-xs text-faint">
          {status.profile ? `${status.enabled ? "On" : "Off"}, under the ${status.profile} profile` : "No agent profile chosen yet: pick one below"} ·
          {status.threads?.running ?? 0} working · {status.threads?.pending ?? 0} queued ·
          {status.threads?.today ?? 0}{status.pool ? ` of ${status.pool.dailyThreads}` : ""} started today · {status.things} things known<br />Connecting pass: {passes.length ? `${passAdded} connections added in ${passes.filter((p) => p.status !== "undone").length} pass${passes.filter((p) => p.status !== "undone").length === 1 ? "" : "es"}${passes[0]?.status === "open" ? " · one running now" : ""}; last ${passes[0]?.finished_at ? `finished ${when(passes[0].finished_at)}, added ${passes[0].added ?? 0}${passes[0].status === "undone" ? " (undone)" : ""}` : "not finished yet"}` : "no pass yet"}
          {#if undoable}<button class="btn btn-ghost btn-sm" disabled={busy !== null} onclick={() => undoable && void undoPass(undoable)}>{undoable === passes[0] ? "Undo the last pass" : `Undo the pass of ${when(undoable.finished_at ?? "")}`}</button>{/if}
          {#if actionError && !proposals.length}<span class="text-err" role="alert">{actionError}</span>{/if}
        </p>

        {#if outages.length || failingLoops.length || status.awaiting_grading}
          <section class="grid gap-1 rounded-md border border-warn/30 bg-warn-soft px-3 py-2 text-xs text-warn" role="status">
            {#each outages as [dep, d] (dep)}
              <span>{depName(dep)} is out since {when(d.since)}: {d.reason}. Its work waits (nothing fails meanwhile); next try {when(d.retry_at)}.</span>
            {/each}
            {#each failingLoops as [name, l] (name)}
              <span>The {name} loop has failed {l.failures} time{l.failures === 1 ? "" : "s"} since {when(l.since)}: {l.error.slice(0, 200)}</span>
            {/each}
            {#if status.awaiting_grading}
              <span>{status.awaiting_grading} entr{status.awaiting_grading === 1 ? "y waits" : "ies wait"} one level up for the grader; they're placed on their own once it answers.</span>
            {/if}
          </section>
        {/if}

        {#if proposals.length}
          <section class="grid gap-3">
            <h4 class="m-0 text-xs font-medium text-dim">Waiting on you</h4>
            {#if actionError}<span class="text-xs text-err" role="alert">{actionError}</span>{/if}
            {#each proposals as p (p.id)}
              <div class="grid gap-2 rounded-lg border border-edge2 bg-panel p-3">
                <span class="text-sm text-fg">{describe(p)}</span>
                <span class="text-xs text-faint">Proposed while working on "{p.entry ?? "an entry"}" · {when(p.created_at)}</span>
                <span class="text-xs text-dim">Why: {p.reason}</span>
                <div class="flex flex-wrap items-center gap-2">
                  <input class="input min-w-48 flex-1 text-xs" maxlength="1000" placeholder="Reason (optional; the thread gets it)" aria-label="reason" bind:value={reasons[p.id]} />
                  <button class="btn btn-primary btn-sm" disabled={busy !== null} onclick={() => void decide(p, true)}>Apply</button>
                  <button class="btn btn-ghost btn-sm" disabled={busy !== null} onclick={() => void decide(p, false)}>Reject</button>
                </div>
              </div>
            {/each}
          </section>
        {/if}

        <WorkerSettings {status} onsaved={(w) => (status = { ...w, ...(status?.pool ? { pool: status.pool } : {}) })} />

        {#if draft}
          <section class="grid gap-4">
            <h4 class="m-0 text-xs font-medium text-dim">Threads</h4>
            <div class="grid gap-4 sm:grid-cols-2">
              {@render num("Threads at once", "poolSize", 0, 64, "0 = no threads: notes are kept but not filed. Each thread counts toward the workspace's agent limit.")}
              {@render num("Threads per day", "dailyThreads", 1, 5000, "Started or resumed. When it's used up, entries wait for tomorrow.")}
              {@render num("Minutes per thread", "threadMinutes", 5, 120, "A thread still working after this is stopped and retried.")}
              {@render num("Keep finished threads (days)", "keepDays", 1, 90, "Then the conversation is deleted. What it changed stays.")}
            </div>
            <span class="text-xs text-faint">Threads can't run commands or reach the internet, and other connections are read-only for them.</span>
            <div class="flex items-center gap-3">
              {#if saveMsg}<span class="text-xs text-dim" role="status">{saveMsg}</span>{/if}
              <span class="ml-auto"></span>
              <button class="btn btn-ghost btn-sm" disabled={saving || !dirty} onclick={() => status?.pool && (draft = { ...status.pool })}>Undo</button>
              <button class="btn btn-primary btn-sm" disabled={saving || !dirty} onclick={() => void savePool()}>{saving ? "Saving…" : "Save"}</button>
            </div>
          </section>
        {/if}

        <section class="grid gap-2" aria-label="discovery and exploration">
          <h4 class="m-0 text-xs font-medium text-dim">Discovery and exploration</h4>
          <span class="text-xs text-faint">Discovery: one agent reads the connected systems and builds the class tree under the roots (agent, commitment, event, resource) from your outline. Exploration then gives each class an agent of its own, which brings its members into the graph only where they are a small, lasting set worth having there; the rest stay in the source. Both only read the systems.</span>
          <textarea class="input min-h-24 text-xs" maxlength="8000" aria-label="outline" placeholder={"Your rough outline of the organization (optional), e.g.\nWho we deal with (agents): the people and companies we work with. In the graph from the start.\nWhat has been promised (commitments): the work and orders we owe or are owed. Leave these in our systems."} bind:value={outline}></textarea>
          <div class="flex flex-wrap items-center gap-2">
            <button class="btn btn-primary btn-sm" disabled={busy !== null || discoveryBusy} onclick={() => void startDiscovery()}>{busy === "discovery" ? "Starting…" : "Start discovery"}</button>
            <button class="btn btn-ghost btn-sm" disabled={busy !== null || discoveryBusy || !discovery?.run} onclick={() => void startExploration()}>{busy === "exploration" ? "Starting…" : "Explore classes"}</button>
            {#if discoveryMsg}<span class="text-xs text-dim" role="status">{discoveryMsg}</span>{/if}
          </div>
          {#if discovery?.run}
            <div class="grid gap-1 rounded-md border border-edge bg-bg px-3 py-2 text-xs">
              <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span class="font-mono text-fg">{discovery.run}</span>
                <span class={discovery.status === "failed" ? "text-err" : "text-dim"}>discovery {discovery.here?.discovering === discovery.run ? "running" : (discovery.status ?? "?")}</span>
                <span class="text-dim">{discovery.classes ?? 0} classes ({discovery.made ?? 0} made by this run)</span>
                {#if discovery.explore?.length}<span class="text-dim">explored {explored} of {discovery.explore.length}{discovery.here?.exploring === discovery.run ? " (running)" : ""}</span>{/if}
                {#if discovery.started_at}<span class="text-faint">{when(discovery.started_at)}</span>{/if}
              </div>
              {#if discovery.summary}<details class="text-faint"><summary class="cursor-pointer">The discovery agent's answer</summary><p class="m-0 mt-1 whitespace-pre-wrap">{discovery.summary}</p></details>{/if}
              {#if discovery.explore?.length}
                <table class="mt-1 w-full text-left [&_td]:pr-3 [&_th]:pr-3">
                  <thead><tr class="text-faint"><th class="font-normal">Class</th><th class="font-normal">Exploration</th><th class="font-normal">Instances</th><th class="font-normal">Notes</th><th></th></tr></thead>
                  <tbody>
                    {#each discovery.explore as j (j.class)}
                      <tr title={j.summary ?? ""}>
                        <td class="text-fg">{j.name}</td>
                        <td class={j.status === "failed" ? "text-err" : j.status === "done" ? "text-dim" : "text-faint"}>{j.status}</td>
                        <td class="text-dim">{j.instances}</td>
                        <td class="text-dim">{j.notes}</td>
                        <td>{#if j.status === "done" || j.status === "failed"}<button class="btn btn-ghost btn-sm" disabled={busy !== null || discoveryBusy} onclick={() => void startExploration([j.class])}>Again</button>{/if}</td>
                      </tr>
                    {/each}
                  </tbody>
                </table>
              {/if}
            </div>
          {/if}
          {#if tree.length}
            <details>
              <summary class="cursor-pointer text-xs text-dim">The class tree ({tree.filter((c) => !c.again).length} classes)</summary>
              <ul class="m-0 mt-1 grid list-none gap-0.5 p-0 font-mono text-xs" aria-label="class tree">
                {#each tree as c, i (i)}
                  <li style="padding-left: {c.depth * 1.25}rem" class={c.mirror ? "text-faint" : "text-fg"} title={c.description ?? ""}>
                    {c.name}{#if c.again}<span class="text-faint"> (also under another parent)</span>{:else}<span class="text-faint">{c.instances ? ` · ${c.instances} instance${c.instances === 1 ? "" : "s"}` : ""}{c.record_table ? ` · ${c.record_table}` : ""}{c.record_table && !c.rows_are_nodes ? " (stays in the source)" : ""}{c.mirror ? " · a position" : ""}{c.home ? ` · seen by ${c.home}` : ""}{c.home_set_by === "person" ? " (set by a person)" : c.home_set_by === "outline" ? " (from the outline)" : ""}</span>
                      {#if !c.fixed && homes.length}
                        <select class="input ml-2 h-6 w-auto py-0 text-xs" aria-label="who sees {c.name}" value={homeDraft[c.key ?? c.name] ?? c.home_id ?? ""} onchange={(e) => (homeDraft[c.key ?? c.name] = (e.currentTarget as HTMLSelectElement).value)}>
                          {#each homes as h (h.id)}<option value={h.id}>{h.name}</option>{/each}
                        </select>
                        {#if homeDraft[c.key ?? c.name] && homeDraft[c.key ?? c.name] !== c.home_id}<button class="btn btn-ghost btn-sm" disabled={busy !== null} onclick={() => void setHome(c)}>{busy === "home" ? "Moving…" : "Set"}</button>{/if}
                      {/if}
                    {/if}
                  </li>
                {/each}
              </ul>
              <span class="text-xs text-faint">Who sees a class: its subclasses, instances and explored notes follow a move, except those already set higher. A class can't be seen by more people than its parent.</span>
              {#if homeMsg}<span class="block text-xs text-dim" role="status">{homeMsg}</span>{/if}
              {#if homeChanges.length}
                <ul class="m-0 mt-1 grid list-none gap-0.5 p-0 text-xs text-faint" aria-label="class home moves">
                  {#each homeChanges as h (h.id)}
                    <li>{when(h.at)} {h.by}: {h.moves.map((m) => `${m.class} ${m.from} → ${m.to}`).join(", ")} · {h.status}{h.followed ? ` · ${h.followed.instances} instances and ${h.followed.notes} explored notes followed${h.followed.instances_kept + h.followed.notes_kept ? `, ${h.followed.instances_kept + h.followed.notes_kept} already higher` : ""}${h.followed.notes_left ? `, ${h.followed.notes_left} notes left where they are` : ""}` : ""}</li>
                  {/each}
                </ul>
              {/if}
            </details>
          {/if}
        </section>

        <section class="grid gap-2" aria-label="class analysis">
          <h4 class="m-0 text-xs font-medium text-dim">Class analysis</h4>
          <span class="text-xs text-faint">One agent reads the class tree and how filed notes and instances are linked to it, may read the connected systems to ground a decision, and changes the tree so it generalizes the organization better, away from copies of tables: it adds a subclass, moves or renames a class, merges two, or moves an instance to a better class. It makes no instance or note and only reads the systems. Changes go live as made; each is listed with the agent's reason. Only meaningful once notes have been filed; it can't start while discovery, exploration or filing runs.</span>
          <div class="flex flex-wrap items-center gap-2">
            <button class="btn btn-primary btn-sm" disabled={busy !== null || !!analysisBlocked} title={analysisBlocked ?? ""} onclick={() => void startAnalysis()}>{busy === "analysis" ? "Starting…" : analysis?.here?.analyzing ? "Analyzing…" : "Analyze classes"}</button>
            {#if analysisBlocked && !analysis?.here?.analyzing}<span class="text-xs text-faint">Not now: {analysisBlocked}</span>{/if}
            {#if analysisMsg}<span class="text-xs text-dim" role="status">{analysisMsg}</span>{/if}
          </div>
          {#if analysis?.run}
            <div class="grid gap-1 text-xs">
              <div class="flex flex-wrap items-baseline gap-2">
                <span class="font-mono text-fg">{analysis.run}</span>
                <span class={analysis.status === "failed" ? "text-err" : "text-dim"}>{analysis.here?.analyzing === analysis.run ? "running" : (analysis.status ?? "?")}</span>
                <span class="text-dim">{analysis.filed ?? 0} filed notes · {analysis.changes?.length ?? 0} change{analysis.changes?.length === 1 ? "" : "s"}</span>
                {#if analysis.started_at}<span class="text-faint">{when(analysis.started_at)}</span>{/if}
                {#if (analysis.runs?.length ?? 0) > 1}
                  <select class="input h-6 w-auto py-0 text-xs" aria-label="analysis run" value={analysis.run} onchange={(e) => { analysisRun = (e.currentTarget as HTMLSelectElement).value; void loadAnalysis(); }}>
                    {#each analysis.runs ?? [] as r (r.run)}<option value={r.run}>{r.run} ({r.status ?? "?"})</option>{/each}
                  </select>
                {/if}
              </div>
              {#if analysis.summary}<details class="text-faint"><summary class="cursor-pointer">The analysis agent's answer</summary><p class="m-0 mt-1 whitespace-pre-wrap">{analysis.summary}</p></details>{/if}
              {#if analysis.changes?.length}
                <table class="mt-1 w-full text-left [&_td]:pr-3 [&_th]:pr-3" aria-label="class analysis changes">
                  <thead><tr class="text-faint"><th class="font-normal">#</th><th class="font-normal">Change</th><th class="font-normal">What</th><th class="font-normal">From</th><th class="font-normal">To</th><th class="font-normal">Why</th></tr></thead>
                  <tbody>
                    {#each analysis.changes as c (c.seq)}
                      <tr class="align-top" title={c.detail ?? ""}>
                        <td class="text-faint">{c.seq}</td>
                        <td class="text-dim">{KIND[c.kind] ?? c.kind}</td>
                        <td class="text-fg">{c.what}</td>
                        <td class="text-dim">{c.from ?? "–"}</td>
                        <td class="text-dim">{c.to ?? "–"}</td>
                        <td class="whitespace-pre-wrap text-dim">{c.reason}{c.detail ? ` (${c.detail})` : ""}</td>
                      </tr>
                    {/each}
                  </tbody>
                </table>
              {/if}
            </div>
          {/if}
        </section>

        <section class="grid gap-2">
          <h4 class="m-0 text-xs font-medium text-dim">Survey a connection</h4>
          <span class="text-xs text-faint">A thread maps what the connection holds, seeds its main records (customers, vendors, people, work centers) as things with their keys, records how they relate, and queues follow-ups by topic. Rows stay in the source.</span>
          <div class="flex flex-wrap items-center gap-2">
            <input class="input w-36 font-mono text-xs" aria-label="connection" bind:value={surveyConn} />
            <input class="input min-w-48 flex-1 text-xs" maxlength="1000" placeholder="Focus (optional): e.g. production scheduling and suppliers" aria-label="focus" bind:value={surveyFocus} />
            <button class="btn btn-primary btn-sm" disabled={busy !== null || !surveyConn.trim()} onclick={() => void startSurvey()}>{busy === "survey" ? "Queuing…" : "Survey"}</button>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-xs text-dim">What it builds is seen by</span>
            <div class="segmented" role="group" aria-label="who sees the survey's results">
              <button type="button" aria-pressed={surveyAudience === "everyone"} onclick={() => (surveyAudience = "everyone")}>Everyone</button>
              <button type="button" aria-pressed={surveyAudience === "admin"} onclick={() => (surveyAudience = "admin")}>Only you</button>
            </div>
            <span class="text-xs text-faint">{surveyAudience === "everyone" ? "The map and the records it seeds are for the whole organization (never personal details)." : "You decide later what to share."}</span>
          </div>
          {#if surveyMsg}<span class="text-xs text-dim" role="status">{surveyMsg}</span>{/if}
        </section>

        <section class="grid gap-2">
          <h4 class="m-0 text-xs font-medium text-dim">Recent threads</h4>
          {#if threads.length === 0}
            <p class="m-0 text-xs text-faint">None yet.</p>
          {:else}
            <ul class="m-0 grid list-none gap-1.5 p-0">
              {#each threads as t (t.id)}
                <li class="grid gap-1 rounded-md border border-edge bg-bg px-3 py-2">
                  <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span class="min-w-0 flex-1 truncate text-sm text-fg">{t.entry ?? "(entry gone)"}</span>
                    <span class="text-2xs {STATUS[t.status]?.cls ?? 'text-faint'}">{STATUS[t.status]?.label ?? t.status}</span>
                    <span class="text-2xs text-faint">{when(t.updated_at)}</span>
                  </div>
                  {#if t.why}<span class="text-xs text-faint">Why: {t.why}</span>{/if}
                  {#if t.summary}<span class="line-clamp-3 text-xs text-dim">{t.summary}</span>{/if}
                  {#if t.changes?.length}
                    <details class="text-xs text-faint">
                      <summary class="cursor-pointer">{t.changes.length} {t.changes.length === 1 ? "change" : "changes"} made without asking</summary>
                      <ul class="m-0 mt-1 grid list-none gap-0.5 p-0">
                        {#each t.changes as c, i (i)}
                          <li>{CHANGE[c.kind] ?? c.kind}: {c.detail ?? (c.entries ?? []).join(", ")}{c.reason ? ` (${c.reason})` : ""}</li>
                        {/each}
                      </ul>
                    </details>
                  {/if}
                  {#if t.status === "failed" && t.error}<span class="text-xs text-err">{t.error}</span>{/if}
                </li>
              {/each}
            </ul>
          {/if}
        </section>
      </div>
    {/if}
  </div>
</div>
