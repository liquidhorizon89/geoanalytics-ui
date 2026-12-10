// Збірка бібліотеки: dist/index.js, dist/leaflet.js, dist/tokens.js і dist/geoanalytics-ui.css.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import pkg from "./package.json" with { type: "json" };

const src = (p: string) => fileURLToPath(new URL(`./src/${p}`, import.meta.url));
const external = [
  "react",
  "react-dom",
  "leaflet",
  ...Object.keys(pkg.dependencies),
].map((name) => new RegExp(`^${name}($|/)`));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": src("") } },
  build: {
    lib: {
      entry: {
        index: src("index.ts"),
        leaflet: src("leaflet/index.ts"),
        tokens: src("tokens/tokens.ts"),
        styles: src("styles/entry.ts"),
      },
      formats: ["es"],
      cssFileName: "geoanalytics-ui",
    },
    rollupOptions: { external },
    sourcemap: true,
    emptyOutDir: true,
  },
});
