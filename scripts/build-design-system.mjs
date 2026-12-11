// Збирає файли дизайн-системи Claude в design-system/project/ з того, що вже є в репозиторії:
//   tokens.json                         design-system/tokens.json (npm run tokens:build) + примітка про джерело
//   README.md                           design-system/README.md — правила користування системою
//   components/bundle.js                src/index.ts і Recharts одним скриптом: window.GeoanalyticsUI, React береться з window.React
//   components/bundle.css               src/styles/index.css, де змінні --ga-<назва> посилаються на токени сторінки
//   components/index.d.ts               типи з dist/types (npm run build)
//   components/<Назва>/README.md        docs/components/<Назва>.md
//   components/<Назва>/preview.html     src/stories/<Назва>.stories.tsx — усі stories однієї картки
//   components/Cover/preview.html       design-system/cover.html — обкладинка
// Файл-індекс project/design-system.json пише той, хто публікує: його читають зі сторінки перед кожним збереженням.
// Run: npm run design-system:build
import { build as esbuild } from "esbuild";
import { build as vite } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { execFileSync } from "node:child_process";
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { basename, join, resolve } from "node:path";

const ROOT = process.cwd();
const OUT = resolve("design-system/project");
const TMP = resolve("design-system/.build");
const NAMESPACE = "GeoanalyticsUI";
const REPO = "liquidhorizon89/geoanalytics-ui";
const FONTS_HREF = "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400&family=Inter:wght@400;500;600&display=swap";

const read = (p) => readFile(resolve(p), "utf8");
const write = async (p, text) => {
  await mkdir(resolve(p, ".."), { recursive: true });
  await writeFile(p, text);
};

await rm(OUT, { recursive: true, force: true });
await rm(TMP, { recursive: true, force: true });
await mkdir(TMP, { recursive: true });

// ------------------------------------------------------------------ компоненти
const stories = (await readdir("src/stories")).filter((f) => f.endsWith(".stories.tsx")).sort();
const components = [];
for (const file of stories) {
  const name = file.replace(".stories.tsx", "");
  const text = await read(`src/stories/${file}`);
  const title = /title:\s*"([^"]+)"/.exec(text)?.[1] ?? name;
  if (!existsSync(`docs/components/${name}.md`)) throw new Error(`Немає docs/components/${name}.md для ${file}`);
  components.push({ name, group: title.split("/")[0], story: `src/stories/${file}` });
}
// Порядок груп і карток — як у README репозиторію: від базових до оболонки.
const GROUPS = ["Основні", "Дані", "Карта", "Оболонка"];
components.sort((a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group));

// ---------------------------------------------------------------------- токени
const tokens = JSON.parse(await read("design-system/tokens.json"));
const firstTheme = tokens.color.themes[0].id;
const firstValue = (t) => (typeof t.value === "string" ? t.value : t.value[firstTheme]);
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const indexExports = [...(await read("src/index.ts")).matchAll(/export \{([^}]*)\} from "\.\/([^"]+)";/g)];
const sourceFiles = Object.fromEntries(
  components.map((c) => {
    const from = indexExports.find((m) => m[1].split(",").some((n) => n.trim().replace(/^type /, "") === c.name))?.[2];
    return [c.name, from ? `src/${from}.tsx` : c.story];
  }),
);
tokens.meta = {
  ...tokens.meta,
  ref: `${git("rev-parse", "--abbrev-ref", "HEAD")}@${git("rev-parse", "--short", "HEAD")}`,
  paths: {
    tokens: ["tokens/**/*.tokens.json", "design-system/tokens.json"],
    fonts: [],
    assets: [],
    docs: ["design-system/README.md", "docs/components/*.md"],
  },
  components: sourceFiles,
  synced: new Date().toISOString().slice(0, 10),
};
await write(join(OUT, "tokens.json"), JSON.stringify(tokens, null, 2) + "\n");

// -------------------------------------------------- змінні --ga-* → токени сторінки
// Сторінка дизайн-системи оголошує кожен токен як --<назва> для кожної теми, а компоненти читають --ga-<назва>.
// Тут --ga-<назва> посилається на --<назва> (із запасним значенням першої теми), тож тема й правки на сторінці
// одразу видно в прев'ю. Примітивні кроки Carbon і ColorBrewer компонентам не потрібні й сюди не потрапляють.
const pageTokens = new Map(
  Object.values(tokens)
    .flatMap((family) => (Array.isArray(family?.tokens) ? family.tokens : []))
    .map((t) => [t.name, t]),
);
const families = tokens.type.families;
const declared = [...(await read("src/styles/tokens-light.css")).matchAll(/^\s*--ga-([a-z0-9-]+):\s*(.+?);/gm)].map((m) => [m[1], m[2]]);
const PRIMITIVE = /^(carbon|dataviz)-/;
const lines = [];
for (const [name, value] of declared) {
  if (PRIMITIVE.test(name)) continue;
  if (pageTokens.has(name)) lines.push(`  --ga-${name}: var(--${name}, ${firstValue(pageTokens.get(name))});`);
  else if (name.startsWith("font-family-")) lines.push(`  --ga-${name}: var(--font-${name.slice(12)}, ${value});`);
  else if (name.startsWith("text-"))
    lines.push(`  --ga-${name}: ${value.replace(families.sans, "var(--ga-font-family-sans)").replace(families.mono, "var(--ga-font-family-mono)")};`);
  else lines.push(`  --ga-${name}: ${value};`);
}
const aliases = [
  "/* Згенеровано scripts/build-design-system.mjs: змінні компонентів беруть значення з токенів сторінки. */",
  `:root {\n${lines.join("\n")}\n}`,
  // Тема сторінки ставить data-theme на <html> кадру: light або dark, як і в коді.
  'html[data-theme="dark"] { color-scheme: dark; }',
].join("\n\n");
await write(join(TMP, "aliases.css"), aliases + "\n");

// ------------------------------------------------------------------ bundle.css
const indexCss = (await read("src/styles/index.css"))
  .replace(/^@import "\.\/tokens-[\w-]+\.css";\n/gm, "")
  .replace('@import "./leaflet.css";', `@import "./aliases.css";\n@import "${resolve("src/styles/leaflet.css")}";`)
  .replace('@source "../";', `@source "${resolve("src")}";`);
if (/^@(import|source) "\.\.?\/(?!aliases\.css)/m.test(indexCss)) throw new Error("src/styles/index.css: залишився відносний імпорт, оновіть скрипт");
await write(join(TMP, "entry.css"), indexCss);
await write(join(TMP, "entry.js"), 'import "./entry.css";\n');
await vite({
  configFile: false,
  root: ROOT,
  logLevel: "warn",
  plugins: [tailwindcss()],
  build: {
    outDir: join(TMP, "css"),
    emptyOutDir: true,
    lib: { entry: join(TMP, "entry.js"), formats: ["es"], fileName: "entry", cssFileName: "bundle" },
  },
});
const bundleCss = await readFile(join(TMP, "css/bundle.css"), "utf8");
await write(join(OUT, "components/bundle.css"), bundleCss);

// ------------------------------------------------------------------- bundle.js
// React і ReactDOM сторінка завантажує сама; JSX-рантайм зводиться до React.createElement.
const reactGlobals = {
  name: "react-globals",
  setup(b) {
    b.onResolve({ filter: /^react(-dom)?(\/client)?$/ }, (a) => ({ path: a.path.replace("/client", ""), namespace: "global" }));
    b.onResolve({ filter: /^react\/jsx-(dev-)?runtime$/ }, () => ({ path: "jsx", namespace: "global" }));
    // Recharts бере з react-is лише isFragment. Пакет react-is має збігатися з версією React, а React тут дає сторінка,
    // тож перевірка робиться через її ж React.Fragment. Інший імпорт із react-is зупинить збірку: такого експорту тут немає.
    b.onResolve({ filter: /^react-is$/ }, () => ({ path: "react-is", namespace: "global" }));
    b.onLoad({ filter: /.*/, namespace: "global" }, (a) => {
      if (a.path === "react-is")
        return { contents: "export const isFragment = (o) => typeof o === 'object' && o !== null && o.type === window.React.Fragment;" };
      if (a.path === "react") return { contents: "module.exports = window.React;" };
      if (a.path === "react-dom") return { contents: "module.exports = window.ReactDOM;" };
      return {
        contents: `const R = window.React;
function el(type, props, key, spread) {
  const { children, ...rest } = props || {};
  if (key !== undefined) rest.key = key;
  if (children === undefined) return R.createElement(type, rest);
  return spread ? R.createElement(type, rest, ...children) : R.createElement(type, rest, children);
}
exports.Fragment = R.Fragment;
exports.jsx = (type, props, key) => el(type, props, key, false);
exports.jsxs = (type, props, key) => el(type, props, key, true);
exports.jsxDEV = (type, props, key) => el(type, props, key, Array.isArray(props && props.children));`,
      };
    });
  },
};
const common = { bundle: true, write: false, format: "iife", jsx: "automatic", target: "es2020", legalComments: "none", logLevel: "warning", define: { "process.env.NODE_ENV": '"production"' } };
// Діаграми складаються з примітивів Recharts, а на сторінці дизайн-системи немає npm: Recharts їде в тому ж скрипті
// як GeoanalyticsUI.Recharts.
await write(join(TMP, "bundle-entry.ts"), `export * from ${JSON.stringify(resolve("src/index.ts"))};\nexport * as Recharts from "recharts";\n`);
const lib = await esbuild({
  ...common,
  entryPoints: [join(TMP, "bundle-entry.ts")],
  globalName: "__ga",
  minify: true,
  plugins: [reactGlobals],
  footer: { js: `window.${NAMESPACE}=Object.assign(window.${NAMESPACE}||{},__ga);` },
});
const header = `/* @ds-bundle: ${JSON.stringify({ format: 4, namespace: NAMESPACE, components: components.map((c) => ({ name: c.name })) })} */`;
const bundleJs = `${header}\n${lib.outputFiles[0].text}`;
if (/<\/script|<!--/i.test(bundleJs)) throw new Error("bundle.js містить </script або <!--: сторінка вбудовує його в HTML");
await write(join(OUT, "components/bundle.js"), bundleJs);

// ------------------------------------------------------------------ index.d.ts
if (!existsSync("dist/types/index.d.ts")) throw new Error("Немає dist/types: спершу npm run build");
const dts = [];
for (const dir of ["ui", "data", "map", "shell"]) {
  for (const f of (await readdir(`dist/types/components/${dir}`)).filter((f) => f.endsWith(".d.ts")).sort()) {
    const body = (await read(`dist/types/components/${dir}/${f}`))
      .split("\n")
      .filter((l) => !/^import .* from ".*";$/.test(l) && l !== "export {};" && !l.startsWith("//# sourceMappingURL"))
      .join("\n")
      .trim();
    dts.push(`// ---- src/components/${dir}/${f.replace(".d.ts", ".tsx")}\n${body}`);
  }
}
await write(
  join(OUT, "components/index.d.ts"),
  `// Типи компонентів «Геоаналітики», зібрані з dist/types як довідка (імпорти між файлами прибрано).\nimport type * as React from "react";\nexport type Theme = "light" | "dark";\n\n${dts.join("\n\n")}\n`,
);

// ----------------------------------------------------------- картки компонентів
// Імпорти бібліотеки в stories стають window.GeoanalyticsUI, імпорти recharts — GeoanalyticsUI.Recharts;
// значки lucide-react вбудовуються в картку.
const libraryGlobal = {
  name: "library-global",
  setup(b) {
    b.onResolve({ filter: /^\.\.\/index$/ }, () => ({ path: "library", namespace: "library" }));
    b.onResolve({ filter: /^recharts$/ }, () => ({ path: "recharts", namespace: "library" }));
    b.onLoad({ filter: /.*/, namespace: "library" }, (a) => ({
      contents: a.path === "recharts" ? `module.exports = window.${NAMESPACE}.Recharts;` : `module.exports = window.${NAMESPACE};`,
    }));
  },
};
// Параметри картки — у stories: export default { …, parameters: { preview: { layout, itemWidth, height, width } } }.
//   layout "column"  приклади один під одним на всю ширину (таблиці, оболонка); інакше — у рядок із переносом
//   itemWidth        ширина одного прикладу в px, коли компонент розтягується на ширину контейнера (поля, панелі)
//   height, width    початкові розміри картки; висота сама росте до вмісту, тож задавайте її для випадних списків
const PREVIEW_STYLE = `
  body { margin: 0; padding: var(--space-4, 16px); }
  .stories { display: flex; flex-wrap: wrap; align-items: flex-start; gap: var(--space-5, 24px) var(--space-6, 32px); }
  .stories[data-layout="column"] { flex-direction: column; flex-wrap: nowrap; align-items: stretch; }
  .story { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-2, 8px); min-width: 0; max-width: 100%; }
  .story[data-stretch] { align-items: stretch; }
  .story-name { margin: 0; font: var(--ga-text-caption); font-family: var(--ga-font-family-mono); color: var(--ga-text-secondary); }
  .story-body { max-width: 100%; }
`;
const runtime = (order) => `
(function () {
  var stories = __stories, meta = stories.default || {}, h = React.createElement;
  var preview = (meta.parameters && meta.parameters.preview) || {};
  var names = ${JSON.stringify(order)};
  var column = preview.layout === "column";
  function Story(props) {
    var story = props.story, args = story.args || {};
    return story.render ? story.render(args) : h(meta.component, args);
  }
  var items = names.map(function (name) {
    var story = stories[name];
    return h("section", { key: name, className: "story", "data-stretch": column || preview.itemWidth ? "" : undefined, style: preview.itemWidth ? { width: preview.itemWidth } : undefined },
      names.length > 1 ? h("h2", { className: "story-name" }, story.name || name) : null,
      h("div", { className: "story-body" }, h(Story, { story: story })));
  });
  ReactDOM.createRoot(document.getElementById("root")).render(h("div", { className: "stories", "data-layout": column ? "column" : "row" }, items));
})();`;
for (const c of components) {
  const out = await esbuild({ ...common, entryPoints: [c.story], globalName: "__stories", minify: false, plugins: [reactGlobals, libraryGlobal] });
  const source = await read(c.story);
  const order = [...source.matchAll(/^export const (\w+)/gm)].map((m) => m[1]);
  const script = out.outputFiles[0].text + runtime(order);
  if (/<\/script|<!--/i.test(script)) throw new Error(`${c.story}: у скрипті картки є </script або <!--`);
  const height = /height:\s*(\d+)/.exec(/preview:\s*{([^}]*)}/.exec(source)?.[1] ?? "")?.[1] ?? "160";
  const width = /width:\s*(\d+)/.exec(/preview:\s*{([^}]*)}/.exec(source)?.[1] ?? "")?.[1];
  const html = `<!-- @dsCard group="${c.group}" height=${height}${width ? ` width=${width}` : ""} -->
<!doctype html>
<html lang="uk">
<head>
<meta charset="utf-8">
<title>${c.name} — прев'ю</title>
<link rel="stylesheet" href="${FONTS_HREF}">
<style>${PREVIEW_STYLE}</style>
</head>
<body>
<div id="root"></div>
<script>
// Зібрано з ${c.story}: кожна story — один приклад.
${script}
</script>
</body>
</html>
`;
  await write(join(OUT, `components/${c.name}/preview.html`), html);
  await cp(`docs/components/${c.name}.md`, join(OUT, `components/${c.name}/README.md`));
}

// --------------------------------------------------------- опис і обкладинка
await cp("design-system/README.md", join(OUT, "README.md"));
await cp("design-system/cover.html", join(OUT, "components/Cover/preview.html"));

const kb = (n) => `${(n / 1024).toFixed(0)} kB`;
console.log(
  `design-system: ${components.length} компонентів (${GROUPS.map((g) => `${g} ${components.filter((c) => c.group === g).length}`).join(", ")}), ` +
    `${pageTokens.size} токенів × ${tokens.color.themes.length} тем, bundle.js ${kb(bundleJs.length)}, bundle.css ${kb(bundleCss.length)} → ${basename(resolve(OUT, ".."))}/project/`,
);
