/**
 * The explorer's picture: things and their connections, drawn by Cytoscape.js (drag, zoom, pan) and placed by its fcose
 * layout, which keeps names from lying over each other. It knows nothing of the server: Explorer.svelte gives it what to show and hears what was clicked.
 */
import cytoscape, { type Core, type ElementDefinition, type NodeSingular, type StylesheetJson } from "cytoscape";
import fcose from "cytoscape-fcose";
import type { Kind, Link, Thing } from "./api.js";

cytoscape.use(fcose);

export interface Saved {
  nodes: Array<{ thing: Thing; total: number | null; by?: string | null; x: number; y: number }>;
  links: Link[];
}
interface Handlers {
  select: (id: string | null) => void;
  expand: (id: string) => void;
  moved: () => void;
}

const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const short = (s: string, n = 44) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
let ruler: CanvasRenderingContext2D | null = null;
/** the size a class or document needs to hold its text */
function fits(text: string): { w: number; h: number } {
  ruler ??= document.createElement("canvas").getContext("2d");
  if (ruler) ruler.font = '600 12px "Inter Variable", sans-serif';
  const lines = text.split("\n");
  const wide = Math.max(...lines.map((l) => ruler?.measureText(l).width ?? l.length * 7));
  const rows = lines.reduce((n, l) => n + Math.ceil((ruler?.measureText(l).width ?? 0) / 200 || 1), 0);
  return { w: Math.min(200, wide) + 22, h: rows * 15 + 13 };
}
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** each kind has its own shape and its own color: classes and documents carry their name inside, things and notes below */
function style(): StylesheetJson {
  const fg = css("--gw-fg");
  const back = css("--gw-inset");
  const signal = css("--gw-signal");
  const kind = (k: Kind) => css(`--gw-kind-${k}`);
  const chip = (k: Kind, on: string) => ({ "background-color": kind(k), color: on, width: "data(w)", height: "data(h)", "text-max-width": "200px", "text-valign": "center", "text-background-opacity": 0, "font-weight": 600 });
  return [
    {
      selector: "node",
      style: {
        label: "data(text)",
        "font-family": '"Inter Variable", sans-serif',
        "font-size": 12,
        color: fg,
        "text-wrap": "wrap",
        "text-max-width": "120px",
        "text-valign": "bottom",
        "text-margin-y": 5,
        "line-height": 1.2,
        "text-background-color": back,
        "text-background-opacity": 0.85,
        "text-background-padding": "2px",
        "min-zoomed-font-size": 6,
        "border-width": 0,
        "overlay-opacity": 0,
        "transition-property": "opacity",
        "transition-duration": 120,
      },
    },
    { selector: 'node[kind = "class"]', style: { ...chip("class", css("--gw-kind-on")), "text-margin-y": 0, shape: "round-rectangle" } },
    { selector: 'node[kind = "document"]', style: { ...chip("document", css("--gw-kind-on")), "text-margin-y": 0, shape: "cut-rectangle" } },
    { selector: 'node[kind = "thing"]', style: { "background-color": kind("thing"), shape: "ellipse", width: 30, height: 30, "underlay-shape": "ellipse" } },
    { selector: 'node[kind = "note"]', style: { "background-color": kind("note"), shape: "rectangle", width: 20, height: 26 } },
    {
      selector: "edge",
      style: {
        width: 1.4,
        "line-color": css("--gw-kind-line"),
        "target-arrow-color": css("--gw-kind-line"),
        "target-arrow-shape": "triangle",
        "arrow-scale": 0.8,
        "curve-style": "bezier",
        "font-family": '"Inter Variable", sans-serif',
        "font-size": 11,
        "line-height": 1.2,
        color: fg,
        "text-wrap": "wrap",
        "text-max-width": "130px",
        "text-background-color": back,
        "text-background-opacity": 0.95,
        "text-background-padding": "3px",
        "overlay-opacity": 0,
      },
    },
    { selector: 'edge[kind = "member"], edge[kind = "subclass"], edge[kind = "part"]', style: { "line-style": "dashed", "line-dash-pattern": [5, 4] } },
    { selector: "edge.said", style: { label: "data(brief)", "z-index": 20 } },
    { selector: "edge.over", style: { label: "data(words)", "z-index": 40, "text-max-width": "200px" } },
    { selector: "edge.near", style: { width: 2.2, "line-color": signal, "target-arrow-color": signal } },
    { selector: ".far", style: { opacity: 0.32 } },
    { selector: "node.over", style: { "z-index": 30 } },
    { selector: "node.chosen", style: { "border-width": 3, "border-color": signal, "border-opacity": 1, "underlay-color": signal, "underlay-opacity": 0.18, "underlay-padding": 7, "z-index": 25 } },
  ] as unknown as StylesheetJson;
}

export class Picture {
  private cy: Core;
  private chosen: string | null = null;

  constructor(box: HTMLElement, on: Handlers) {
    this.cy = cytoscape({ container: box, style: style(), minZoom: 0.15, maxZoom: 2.5, boxSelectionEnabled: false, autounselectify: true });
    this.cy.on("onetap", "node", (e) => on.select((e.target as NodeSingular).id()));
    this.cy.on("dbltap", "node", (e) => on.expand((e.target as NodeSingular).id()));
    this.cy.on("tap", (e) => e.target === this.cy && on.select(null));
    this.cy.on("mouseover", "edge", (e) => void e.target.addClass("over"));
    this.cy.on("mouseout", "edge", (e) => void e.target.removeClass("over"));
    this.cy.on("mouseover", "node", () => (box.style.cursor = "pointer"));
    this.cy.on("mouseout", "node", () => (box.style.cursor = ""));
    this.cy.on("dragfree", "node", on.moved);
    // the fonts and the light or dark theme can come after the first drawing
    void document.fonts.ready.then(() => this.restyle());
  }

  restyle(): void {
    if (this.cy.destroyed()) return;
    this.relabel();
    this.cy.style(style());
  }
  destroy(): void {
    this.cy.destroy();
  }
  ids(): string[] {
    return this.cy.nodes().map((n) => n.id());
  }
  has(id: string): boolean {
    return this.cy.getElementById(id).nonempty();
  }
  size(): number {
    return this.cy.nodes().length;
  }

  private at(id: string): { x: number; y: number } {
    return this.cy.getElementById(id).renderedPosition();
  }

  private relabel(): void {
    this.cy.nodes().forEach((n) => {
      const thing = n.data("thing") as Thing;
      const total = n.data("total") as number | null;
      const near = n.neighborhood("node").length;
      const more = total === null ? 0 : total - near;
      const under = more > 0 ? `\n${more} more` : total === null && thing.things ? `\n${thing.things} ${thing.things === 1 ? "thing" : "things"}` : "";
      const text = short(thing.label) + under;
      n.data({ text, ...fits(text) });
    });
  }

  /** put these on the picture, new ones beside `around`, and let everything find its place */
  add(things: Thing[], links: Link[], around: string | null = null): void {
    const from = around && this.has(around) ? { ...this.cy.getElementById(around).position() } : null;
    const fresh = things.filter((t) => !this.has(t.id));
    const others = this.cy.nodes().filter((n) => n.id() !== around);
    const box = others.boundingBox();
    // the side with more room: away from the middle of what is there
    const away = from && others.nonempty() ? Math.atan2(from.y - (box.y1 + box.y2) / 2, from.x - (box.x1 + box.x2) / 2) : 0;
    const spread = others.nonempty() && from ? Math.PI * 1.3 : Math.PI * 2;
    const nodes: ElementDefinition[] = fresh.map((thing, i) => {
      const angle = away - spread / 2 + (spread * (i + 0.5)) / fresh.length;
      const r = 130 + (i % 2) * 60;
      return { group: "nodes", data: { id: thing.id, kind: thing.kind, thing, total: null, by: from ? around : null, text: short(thing.label), ...fits(short(thing.label)) }, ...(from ? { position: { x: from.x + r * Math.cos(angle), y: from.y + r * Math.sin(angle) } } : {}) };
    });
    this.cy.batch(() => {
      this.cy.add(nodes);
      this.link(links);
    });
    this.relabel();
    if (nodes.length) this.settle(!from);
  }
  private link(links: Link[]): void {
    const all = links.filter((l) => this.cy.getElementById(`e${l.id}`).empty() && this.has(l.from) && this.has(l.to));
    this.cy.add(all.map((l) => ({ group: "edges" as const, data: { id: `e${l.id}`, source: l.from, target: l.to, kind: l.kind, words: linkWords(l), brief: short(linkWords(l), 48), link: l } })));
  }

  /** the first picture: the classes as a tree from left to right, a class of several classes beside the first of them */
  tree(rows: Array<{ thing: Thing; depth: number }>, links: Link[]): void {
    this.clear();
    const at = new Map<string, { x: number; y: number }>();
    let line = 0;
    // from the last row up: a class stands level with the middle of those below it
    const place = (i: number): number => {
      const { thing, depth } = rows[i]!;
      const below: number[] = [];
      let j = i + 1;
      while (j < rows.length && rows[j]!.depth > depth) {
        const next = place(j);
        const y = at.get(rows[j]!.thing.id)?.y;
        if (y !== undefined) below.push(y);
        j = next;
      }
      if (!at.has(thing.id)) at.set(thing.id, { x: depth * 200, y: below.length ? (Math.min(...below) + Math.max(...below)) / 2 : line++ * 54 });
      return j;
    };
    for (let i = 0; i < rows.length; ) i = place(i);
    const things = new Map(rows.map((r) => [r.thing.id, r.thing]));
    this.restore({ nodes: [...things.values()].map((thing) => ({ thing, total: null, ...at.get(thing.id)! })), links });
  }

  private settle(anew: boolean): void {
    const run = this.cy.layout({
      name: "fcose",
      quality: "proof",
      randomize: anew,
      animate: false,
      fit: false,
      nodeDimensionsIncludeLabels: true,
      idealEdgeLength: () => 130,
      nodeRepulsion: () => 14000,
      nodeSeparation: 110,
      gravity: 0.3,
      packComponents: true,
    } as unknown as cytoscape.LayoutOptions);
    run.run();
    this.fit();
  }

  fit(): void {
    this.cy.resize();
    if (!this.size()) return;
    const box = this.cy.elements().boundingBox();
    const pad = 36;
    const zoom = Math.max(0.35, Math.min(1.15, (this.cy.width() - 2 * pad) / box.w, (this.cy.height() - 2 * pad) / box.h));
    const pan = { x: this.cy.width() / 2 - (zoom * (box.x1 + box.x2)) / 2, y: this.cy.height() / 2 - (zoom * (box.y1 + box.y2)) / 2 };
    if (calm()) this.cy.viewport({ zoom, pan });
    else this.cy.animate({ zoom, pan }, { duration: 250 });
  }
  zoom(by: number): void {
    this.cy.zoom({ level: this.cy.zoom() * by, renderedPosition: { x: this.cy.width() / 2, y: this.cy.height() / 2 } });
  }
  /** bring one into view when it is off the edge */
  show(id: string): void {
    this.cy.resize();
    const p = this.at(id);
    if (p.x < 60 || p.y < 40 || p.x > this.cy.width() - 60 || p.y > this.cy.height() - 60) this.cy.animate({ center: { eles: this.cy.getElementById(id) } }, { duration: calm() ? 0 : 250 });
  }

  /** how many connections one has in all, so it can say how many are not on the picture */
  setTotal(id: string, total: number): void {
    this.cy.getElementById(id).data("total", total);
    this.relabel();
  }

  choose(id: string | null): void {
    this.chosen = id;
    const all = this.cy.elements();
    all.removeClass("chosen near far said");
    if (!id || !this.has(id)) return;
    const n = this.cy.getElementById(id);
    const near = n.connectedEdges();
    all.difference(n.closedNeighborhood()).addClass("far");
    n.addClass("chosen");
    near.addClass("near");
    // a few with words of their own are said at once; the plain ones, and many, only under the pointer (the panel has all)
    const own = near.filter((e) => e.data("kind") === "relation" || (e.data("kind") === "about" && e.data("words") !== "is about"));
    if (own.length <= 3) own.addClass("said");
  }

  /** say how one is joined to what is chosen, while its line in the panel is under the pointer */
  point(id: string | null): void {
    this.cy.edges(".over").removeClass("over");
    if (id && this.chosen && this.has(id)) this.cy.getElementById(id).edgesWith(this.cy.getElementById(this.chosen)).addClass("over");
  }

  remove(id: string): void {
    this.cy.getElementById(id).remove();
    this.relabel();
    if (this.chosen === id) this.choose(null);
  }
  /** what came to the picture from this one, and from those in turn, and what is joined to nothing else */
  under(id: string): string[] {
    const out = new Set<string>();
    const from = (parent: string) => {
      for (const n of this.cy.nodes().toArray()) if (n.data("by") === parent && n.id() !== id && !out.has(n.id())) (out.add(n.id()), from(n.id()));
    };
    from(id);
    this.cy.getElementById(id).neighborhood("node").filter((n) => n.neighborhood("node").length === 1).forEach((n) => void out.add(n.id()));
    return [...out];
  }
  fold(id: string): void {
    for (const x of this.under(id)) this.cy.getElementById(x).remove();
    this.relabel();
  }
  clear(): void {
    this.cy.elements().remove();
    this.chosen = null;
  }

  save(): Saved {
    return { nodes: this.cy.nodes().map((n) => ({ thing: n.data("thing") as Thing, total: n.data("total") as number | null, by: n.data("by") as string | null, ...n.position() })), links: this.cy.edges().map((e) => e.data("link") as Link) };
  }
  restore(s: Saved): void {
    this.clear();
    this.cy.add(s.nodes.map((n) => ({ group: "nodes" as const, data: { id: n.thing.id, kind: n.thing.kind, thing: n.thing, total: n.total, by: n.by ?? null, text: "", w: 0, h: 0 }, position: { x: n.x, y: n.y } })));
    this.link(s.links);
    this.relabel();
    this.fit();
  }
}

/** a connection's words, with what it says about depending */
const linkWords = (l: Link): string => (l.needs && l.words !== "depends on" ? `${l.words} (${l.needs === "from" ? "and depends on it" : "which depends on it"})` : l.words);
