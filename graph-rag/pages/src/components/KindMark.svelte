<script lang="ts">
  import type { Kind } from "../lib/api.js";
  // the picture's shapes in small, for the legend and the lists; hollow: not in the picture yet
  let { kind, hollow = false, class: klass = "" }: { kind: Kind; hollow?: boolean; class?: string } = $props();
  const color = $derived(`var(--gw-kind-${kind})`);
</script>

<svg width="14" height="14" viewBox="0 0 14 14" class="shrink-0 {klass}" fill={hollow ? "none" : color} stroke={color} stroke-width="1.5" aria-hidden="true">
  {#if kind === "class"}<rect x="1" y="3.5" width="12" height="7" rx="2" />
  {:else if kind === "thing"}<circle cx="7" cy="7" r="5" />
  {:else if kind === "note"}<rect x="3" y="1.5" width="8" height="11" />
  {:else}<path d="M3.5 3h7L13 5.5v3L10.5 11h-7L1 8.5v-3z" />{/if}
</svg>
