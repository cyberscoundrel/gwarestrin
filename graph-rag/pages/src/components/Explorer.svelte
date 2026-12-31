<script module lang="ts">
  import type { Saved } from "../lib/picture.js";
  // the picture as it was left, for coming back to this page
  let left: { saved: Saved; chosen: string | null; start: boolean } | null = null;
</script>

<script lang="ts">
  import { onMount } from "svelte";
  import { ArrowLeft, Eraser, Link2, Maximize, Minus, Network, Plus, Search, TriangleAlert, X } from "lucide";
  import { api, type ClassThing, type Found, type GroupKey, type Kind, type Link, type Me, type Opened, type Thing } from "../lib/api.js";
  import { Picture } from "../lib/picture.js";
  import Icon from "./Icon.svelte";
  import KindMark from "./KindMark.svelte";
  import SkeletonRows from "./SkeletonRows.svelte";

  let { me, open }: { me: Me; open: string } = $props();

  const FULL = 300;
  const LISTED = 6;
  const KINDS: Array<{ kind: Kind; one: string; many: string }> = [
    { kind: "class", one: "Class", many: "Classes" },
    { kind: "thing", one: "Thing", many: "Things" },
    { kind: "note", one: "Note", many: "Notes" },
    { kind: "document", one: "Document", many: "Documents" },
  ];
  const TITLES: Record<GroupKey, string> = { above: "Is a kind of", below: "Kinds of it", classes: "Classes", members: "Things of this class", things: "Things", notes: "Notes", document: "Part of the document" };

  let box: HTMLDivElement;
  let picture: Picture | null = null;
  let classes = $state<ClassThing[]>([]);
  let classLinks: Link[] = [];
  let loaded = $state(false);
  let error = $state("");
  let busy = $state(false);
  let query = $state("");
  let found = $state<Found["groups"] | null>(null);
  /** what is chosen, with what the side panel says of it */
  let chosen = $state<string | null>(null);
  let opened = $state<Opened | null>(null);
  let whole = $state<Partial<Record<GroupKey, boolean>>>({});
  let inPicture = $state<Set<string>>(new Set());
  /** the picture is the first one, untouched: what is looked up replaces it instead of joining it */
  let start = $state(false);
  let steps = $state<Array<{ saved: Saved; chosen: string | null; start: boolean }>>([]);
  let copied = $state(false);

  const say = (e: unknown) => (error = e instanceof Error ? e.message : String(e));
  const sync = () => (inPicture = new Set(picture?.ids() ?? []));
  /** remember the picture as it is, to go back to; an empty one is no step */
  const keep = () => void (picture!.size() && (steps = [...steps.slice(-49), { saved: picture!.save(), chosen, start }]));

  /** the class tree in order, each class under every class it is a kind of */
  const tree = $derived.by(() => {
    const out: Array<{ c: ClassThing; depth: number; key: string }> = [];
    const ids = new Set(classes.map((c) => c.id));
    const walk = (list: ClassThing[], depth: number, path: string) => {
      for (const c of list) {
        const key = `${path}/${c.id}`;
        if (path.split("/").includes(c.id)) continue;
        out.push({ c, depth, key });
        walk(classes.filter((x) => x.parents.includes(c.id)), depth + 1, key);
      }
    };
    walk(classes.filter((c) => !c.parents.some((p) => ids.has(p))), 0, "");
    return out;
  });
  const withThings = (t: Thing): Thing => {
    const c = t.kind === "class" ? classes.find((x) => x.id === t.id) : null;
    return c ? { ...t, things: c.things } : t;
  };

  async function run(what: () => Promise<void>): Promise<void> {
    if (busy) return;
    busy = true;
    error = "";
    try {
      await what();
    } catch (e) {
      say(e);
    } finally {
      busy = false;
      sync();
    }
  }

  /** the address names what is chosen, so it can be reloaded or sent; it is no step for the browser's own back button */
  function address(id: string | null): void {
    history.replaceState(null, "", id ? `#explore/${id}` : "#explore");
  }

  let asked = 0;
  async function choose(id: string | null): Promise<void> {
    const mine = ++asked;
    chosen = id;
    copied = false;
    picture?.choose(id);
    address(id);
    if (!id) return void (opened = null);
    if (opened?.thing.id !== id) {
      opened = null;
      whole = {};
    }
    try {
      const r = await api.exploreOpen(id, []);
      if (mine !== asked) return;
      opened = r;
      picture?.setTotal(id, new Set(r.groups.flatMap((g) => g.items.map((x) => x.thing.id))).size + r.groups.reduce((n, g) => n + g.total - g.items.length, 0));
    } catch (e) {
      if (mine === asked) say(e);
    }
  }

  /** bring one to the picture with its nearest connections, and choose it */
  const look = (id: string) =>
    run(async () => {
      const fresh = start || !picture!.size();
      const r = await api.exploreExpand(id, fresh ? [] : picture!.ids());
      keep();
      if (fresh) picture!.clear();
      start = false;
      // beside what it is joined to, when something here is
      const near = r.links.find((l) => (l.from === id && picture!.has(l.to)) || (l.to === id && picture!.has(l.from)));
      if (!picture!.has(id)) picture!.add([withThings(r.thing)], [], near ? (near.from === id ? near.to : near.from) : null);
      picture!.add(r.added.map(withThings), r.links, id);
      if (r.full) error = `The picture is full at ${FULL}. Take something off or clear it first.`;
      void choose(id);
    });
  /** the next few of its connections */
  const more = (id: string, group?: GroupKey) =>
    run(async () => {
      const r = await api.exploreExpand(id, picture!.ids(), group);
      if (r.full) error = `The picture is full at ${FULL}. Take something off or clear it first.`;
      if (r.added.length) {
        keep();
        start = false;
        picture!.add(r.added.map(withThings), r.links, id);
      }
      if (chosen !== id || opened?.thing.id !== id) void choose(id);
      else picture!.choose(id);
    });
  /** one of the listed connections: on the picture beside this one, and chosen */
  const goTo = (item: { thing: Thing; links: Link[] }) =>
    run(async () => {
      const id = item.thing.id;
      if (!picture!.has(id)) {
        if (picture!.size() >= FULL) return void (error = `The picture is full at ${FULL}. Take something off or clear it first.`);
        const from = chosen;
        const r = await api.exploreOpen(id, picture!.ids());
        keep();
        start = false;
        picture!.add([withThings(item.thing)], [...r.links, ...item.links], from);
      }
      void choose(id);
      picture!.show(id);
    });

  function back(): void {
    const last = steps.at(-1);
    if (!last) return;
    steps = steps.slice(0, -1);
    error = "";
    picture!.restore(last.saved);
    start = last.start;
    sync();
    void choose(last.chosen);
  }
  function fold(id: string): void {
    keep();
    picture!.fold(id);
    picture!.choose(id);
    start = false;
    sync();
  }
  function takeOff(id: string): void {
    keep();
    picture!.remove(id);
    start = false;
    sync();
    void choose(null);
  }
  function clear(): void {
    keep();
    picture!.clear();
    start = false;
    sync();
    void choose(null);
  }
  function allClasses(first = false): void {
    if (!first) keep();
    picture!.tree(tree.slice(0, FULL).map((row) => ({ thing: row.c, depth: row.depth })), classLinks);
    start = true;
    sync();
    if (!first) void choose(null);
  }

  let timer: ReturnType<typeof setTimeout> | undefined;
  let looked = 0;
  function type(): void {
    clearTimeout(timer);
    const q = query.trim();
    if (q.length < 2) {
      looked++;
      found = null;
      return;
    }
    timer = setTimeout(() => {
      const mine = ++looked;
      void api.exploreSearch(q).then((r) => mine === looked && (found = r)).catch(say);
    }, 220);
  }
  async function copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(location.href);
      copied = true;
    } catch {
      error = "The link couldn't be copied. It is the address of this page.";
    }
  }

  onMount(() => {
    const p = new Picture(box, { select: (id) => void choose(id), expand: (id) => void more(id), moved: () => {} });
    picture = p;
    const theme = new MutationObserver(() => p.restyle());
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    void (async () => {
      try {
        const r = await api.exploreClasses();
        classes = r.classes;
        classLinks = r.links;
        loaded = true;
      } catch (e) {
        say(e);
      }
      if (left && (!open || left.saved.nodes.some((n) => n.thing.id === open))) {
        p.restore(left.saved);
        start = left.start;
        sync();
        void choose(open || left.chosen);
        return;
      }
      if (open) await look(open);
      if (!p.size()) {
        const why = error;
        if (classes.length) allClasses(true);
        error = why;
        if (open) address(null);
      }
    })();
    return () => {
      left = p.size() ? { saved: p.save(), chosen, start } : null;
      theme.disconnect();
      clearTimeout(timer);
      p.destroy();
      picture = null;
    };
  });
  // an address typed or pasted while the page is open
  function typed(): void {
    const [page, id] = location.hash.slice(1).split("/");
    if (page !== "explore" || !loaded || !picture) return;
    if (!id) address(chosen);
    else if (id !== chosen) void (picture.has(id) ? choose(id) : look(id));
  }

  const t = $derived(opened?.thing ?? null);
  const inIt = $derived(opened ? opened.groups.map((g) => ({ ...g, off: g.items.filter((x) => !inPicture.has(x.thing.id)).length + g.total - g.items.length })) : []);
  const underIt = (id: string) => picture?.under(id).length ?? 0;
  const folds = $derived(chosen && inPicture.has(chosen) ? underIt(chosen) : 0);
  const off = $derived(inIt.reduce((n, g) => n + g.off, 0));
  const where = $derived(me.positions.map((p) => p.name).join(", "));
  /** how a listed one is connected to what is chosen; read after its own name, or with the chosen one's name first */
  function how(l: Link, chosenOne: Thing, other: Thing): string {
    if (l.kind === "about") return l.words === "is about" ? "" : l.words.replace("is about, in its words: ", "in the note's words: ");
    if (l.kind !== "relation") return "";
    if (chosenOne.kind === "note" || other.kind === "note") return l.words; // written about the notes, not to be read between two names
    const needs = l.needs && l.words !== "depends on" ? (l.needs === "from" ? ", and depends on it" : ", which depends on it") : "";
    return l.to === chosenOne.id ? `${l.words} ${chosenOne.label}${needs}` : `${chosenOne.label} ${l.words} ${other.label}${needs}`;
  }
  const words = (item: { thing: Thing; links: Link[] }, chosenOne: Thing) => [...new Set(item.links.map((l) => how(l, chosenOne, item.thing)).filter(Boolean))].join("; ");
  const name = (k: Kind) => KINDS.find((x) => x.kind === k)!;
</script>

<svelte:window onhashchange={typed} />

<div class="grid lg:h-[calc(100dvh-8.5rem)] lg:min-h-[34rem] lg:grid-cols-[16rem_minmax(0,1fr)_21rem]">
  <!-- ways in -->
  <div class="flex min-h-0 flex-col border-b border-edge max-lg:max-h-72 lg:border-r lg:border-b-0">
    <div class="grid gap-2 border-b border-edge p-3">
      <label class="relative block">
        <span class="sr-only">Search the graph</span>
        <Icon icon={Search} size={14} class="pointer-events-none absolute top-[9px] left-2.5 text-faint" />
        <input class="input" style="padding-left: 1.9rem" type="search" placeholder="Search names and notes" bind:value={query} oninput={type} />
      </label>
      <p class="m-0 text-xs text-dim">You are <strong class="font-medium text-fg">{me.user}</strong>, {where ? `at ${where}` : "with no position"}. This is what you can see from there.</p>
    </div>
    <div class="min-h-0 flex-1 overflow-y-auto p-2">
      {#if found}
        {#each found as g (g.kind)}
          <h3 class="eyebrow m-0 px-2 pt-2 pb-1">{name(g.kind).many}{g.total > g.items.length ? ` · ${g.items.length} of ${g.total}` : ""}</h3>
          <ul class="m-0 list-none p-0">
            {#each g.items as x (x.id)}
              <li>
                <button class="flex w-full cursor-pointer items-start gap-2 rounded-md px-2 py-1.5 text-left hover:bg-hover {chosen === x.id ? 'bg-selected' : ''}" onclick={() => void look(x.id)}>
                  <KindMark kind={x.kind} class="mt-[3px]" />
                  <span class="min-w-0">
                    <span class="block text-sm break-words text-fg">{x.label}</span>
                    {#if x.line}<span class="line-clamp-2 text-xs text-faint">{x.line}</span>{/if}
                  </span>
                </button>
              </li>
            {/each}
          </ul>
        {:else}
          <p class="m-0 px-2 py-3 text-xs text-faint">Nothing you can see has these words.</p>
        {/each}
      {:else if !loaded}
        {#if !error}<SkeletonRows rows={6} />{/if}
      {:else}
        <h3 class="eyebrow m-0 px-2 pt-1 pb-1">Classes</h3>
        <ul class="m-0 list-none p-0">
          {#each tree as row (row.key)}
            <li>
              <button class="flex w-full cursor-pointer items-center gap-2 rounded-md py-1 pr-2 text-left hover:bg-hover {chosen === row.c.id ? 'bg-selected' : ''}" style="padding-left: {8 + row.depth * 14}px" onclick={() => void look(row.c.id)}>
                <KindMark kind="class" />
                <span class="min-w-0 truncate text-sm text-fg" title={row.c.label}>{row.c.label}</span>
                {#if row.c.things}<span class="tabular ml-auto text-xs text-faint" title="{row.c.things} {row.c.things === 1 ? 'thing' : 'things'} of this class">{row.c.things}</span>{/if}
              </button>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  </div>

  <!-- the picture -->
  <div class="relative flex min-h-0 min-w-0 flex-col max-lg:h-[28rem]">
    <div class="flex flex-wrap items-center gap-1 border-b border-edge px-2 py-1.5">
      <button class="btn btn-ghost btn-sm" disabled={!steps.length} onclick={back}><Icon icon={ArrowLeft} size={14} />Back one step</button>
      <button class="btn btn-ghost btn-sm" disabled={!classes.length} onclick={() => allClasses()}><Icon icon={Network} size={14} />All classes</button>
      <button class="btn btn-ghost btn-sm" disabled={!inPicture.size} onclick={clear}><Icon icon={Eraser} size={14} />Clear</button>
      <span class="tabular ml-auto px-1 text-xs text-faint" aria-live="polite">{busy ? "Loading" : `${inPicture.size} in the picture`}</span>
      <button class="btn btn-ghost btn-sm" aria-label="Zoom out" title="Zoom out" onclick={() => picture?.zoom(1 / 1.3)}><Icon icon={Minus} size={14} /></button>
      <button class="btn btn-ghost btn-sm" aria-label="Zoom in" title="Zoom in" onclick={() => picture?.zoom(1.3)}><Icon icon={Plus} size={14} /></button>
      <button class="btn btn-ghost btn-sm" aria-label="Show all of it" title="Show all of it" onclick={() => picture?.fit()}><Icon icon={Maximize} size={14} /></button>
    </div>
    {#if error}
      <div class="flex items-start gap-2 border-b border-err/30 bg-err-soft px-3 py-2 text-xs text-err" role="alert">
        <Icon icon={TriangleAlert} size={14} class="mt-px" /><span class="flex-1">{error}</span>
        <button class="cursor-pointer" aria-label="Dismiss" onclick={() => (error = "")}><Icon icon={X} size={14} /></button>
      </div>
    {/if}
    <div class="relative min-h-0 flex-1 bg-inset">
      <!-- Cytoscape positions its own box, so the size comes from the one around it -->
      <div class="absolute inset-0"><div bind:this={box} class="h-full w-full" role="img" aria-label="Picture of the graph. The panel beside it lists the same connections."></div></div>
      {#if loaded && !inPicture.size && !busy}
        <p class="pointer-events-none absolute inset-0 m-0 grid place-items-center p-6 text-center text-sm text-faint">Search for something, or pick a class, to start a picture.</p>
      {/if}
    </div>
    <div class="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-edge px-3 py-1.5 text-xs text-dim">
      {#each KINDS as k (k.kind)}<span class="inline-flex items-center gap-1.5"><KindMark kind={k.kind} />{k.one}</span>{/each}
      <span class="ml-auto text-faint">Click to read, double-click to add connections, drag to move</span>
    </div>
  </div>

  <!-- what is chosen -->
  <aside class="min-h-0 overflow-y-auto border-t border-edge lg:border-t-0 lg:border-l" aria-label="What is chosen">
    {#if !chosen}
      <div class="grid gap-2 p-5 text-sm text-dim">
        <p class="m-0 font-medium text-fg">Nothing chosen</p>
        <p class="m-0">Click something in the picture to read it here.</p>
      </div>
    {:else if !t || !opened}
      {#if !error}<SkeletonRows rows={5} />{/if}
    {:else}
      <div class="grid gap-3 border-b border-edge p-4">
        <div class="grid gap-1">
          <span class="inline-flex items-center gap-1.5 text-xs text-dim"><KindMark kind={t.kind} />{name(t.kind).one}{t.day ? ` · ${t.day}` : ""}</span>
          <h2 class="m-0 text-base font-medium break-words text-fg">{t.title ?? t.label}</h2>
          {#if t.home}
            <p class="m-0 text-xs text-dim">Sits at {t.home}{t.via === "writer" ? ". You see it because you wrote it" : t.via === "grant" ? ". You see it because it was shared" : ""}.</p>
          {/if}
        </div>
        {#if t.text}<p class="m-0 text-sm break-words whitespace-pre-wrap text-fg">{t.text}</p>{/if}
        {#if t.description}<p class="m-0 text-sm break-words whitespace-pre-wrap text-fg">{t.description}</p>{/if}
        {#if t.also_called?.length}<p class="m-0 text-xs text-dim">Also called {t.also_called.join(", ")}</p>{/if}
        {#if t.stands_for?.length}<p class="m-0 text-xs break-all text-dim">In the data sources: {t.stands_for.join(", ")}</p>{/if}
        <div class="flex flex-wrap gap-1.5">
          <button class="btn btn-primary btn-sm" disabled={busy || !off} onclick={() => void more(t.id)}>{off ? "Add connections" : "All connections shown"}</button>
          <button class="btn btn-secondary btn-sm" disabled={!folds} title="Take off what was added from this" onclick={() => fold(t.id)}>Fold</button>
          <button class="btn btn-secondary btn-sm" disabled={!inPicture.has(t.id)} onclick={() => takeOff(t.id)}>Take off</button>
          <button class="btn btn-ghost btn-sm" title="Whoever opens it sees only what they may see" onclick={() => void copy()}><Icon icon={Link2} size={14} />{copied ? "Copied" : "Copy link"}</button>
        </div>
      </div>
      {#each inIt as g (g.key)}
        <section class="border-b border-edge px-2 py-3">
          <div class="flex items-baseline gap-2 px-2 pb-1">
            <h3 class="m-0 text-xs font-medium text-dim">{TITLES[g.key]} <span class="tabular font-normal text-faint">{g.total}</span></h3>
            {#if g.off}<button class="ml-auto cursor-pointer text-xs text-signal hover:underline disabled:opacity-50" disabled={busy} onclick={() => void more(t.id, g.key)}>Add {Math.min(LISTED, g.off)} of {g.off} not shown</button>{/if}
          </div>
          <ul class="m-0 list-none p-0">
            {#each whole[g.key] ? g.items : g.items.slice(0, LISTED) as x (x.thing.id)}
              {@const joined = words(x, t)}
              <li>
                <button class="flex w-full cursor-pointer items-start gap-2 rounded-md px-2 py-1.5 text-left hover:bg-hover" title={inPicture.has(x.thing.id) ? undefined : "Not in the picture yet: click to add it"} onclick={() => void goTo(x)} onmouseenter={() => picture?.point(x.thing.id)} onmouseleave={() => picture?.point(null)}>
                  <KindMark kind={x.thing.kind} hollow={!inPicture.has(x.thing.id)} class="mt-[3px]" />
                  <span class="min-w-0">
                    <span class="block text-sm break-words text-fg">{x.thing.label}{#if x.thing.day}<span class="tabular text-xs whitespace-nowrap text-faint">&ensp;{x.thing.day}</span>{/if}</span>
                    {#if joined}<span class="block text-xs break-words text-dim">{joined}</span>{/if}
                    {#if x.thing.line}<span class="line-clamp-2 text-xs text-faint">{x.thing.line}</span>{/if}
                  </span>
                </button>
              </li>
            {/each}
          </ul>
          {#if g.items.length > LISTED}
            <button class="cursor-pointer px-2 pt-1 text-xs text-dim hover:text-fg hover:underline" onclick={() => (whole = { ...whole, [g.key]: !whole[g.key] })}>{whole[g.key] ? "List fewer" : `List ${g.items.length === g.total ? "all" : "the first"} ${g.items.length}`}</button>
          {/if}
        </section>
      {:else}
        <p class="m-0 p-4 text-sm text-faint">No connections that you can see.</p>
      {/each}
    {/if}
  </aside>
</div>
