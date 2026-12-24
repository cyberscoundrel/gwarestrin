import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// served by graph-rag under /graph/ (src/pages.js); its content policy takes scripts from its own files only
export default defineConfig({ base: "/graph/", plugins: [tailwindcss(), svelte()], build: { outDir: "dist", assetsInlineLimit: 0 } });
