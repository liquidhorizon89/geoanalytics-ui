// Builds every token output from the DTCG sources in tokens/.
//
// Одна палітра інтерфейсу — IBM Carbon — у двох темах; шкали даних — ColorBrewer:
//   src/styles/tokens-light.css   :root                 світла тема (усі токени)
//   src/styles/tokens-dark.css    [data-theme="dark"]   темна тема (кольори)
//   src/tokens/tokens.ts          кольори обох тем як рядки (Leaflet Canvas, PNG, тести)
//   design-system/tokens.json     файл для сторінки дизайн-системи Claude
//
// Run: npm run tokens:build
import StyleDictionary from "style-dictionary";
import { mkdir, writeFile } from "node:fs/promises";

const BASE = [
  "tokens/primitives/**/*.tokens.json",
  "tokens/semantic/**/*.tokens.json",
  "tokens/size.tokens.json",
  "tokens/typography.tokens.json",
];
const DARK = "tokens/themes/dark/**/*.tokens.json";
const PRIMITIVE = new Set(["carbon", "dataviz"]);

/** Дві теми: джерела (пізніші перекривають ранніші), CSS-селектор, файл. */
const VARIANTS = [
  { id: "light", name: "Light", source: BASE, selector: ":root", file: "tokens-light.css", all: true },
  { id: "dark", name: "Dark", source: [...BASE, DARK], selector: '[data-theme="dark"]', file: "tokens-dark.css" },
];

// No size/rem or time/seconds: values stay exactly as written in the sources.
const CSS_TRANSFORMS = [
  "attribute/cti",
  "name/kebab",
  "color/css",
  "fontFamily/css",
  "cubicBezier/css",
  "typography/css/shorthand",
  "shadow/css/shorthand",
];

const typeOf = (t) => t.$type ?? t.type;
const isColor = (t) => typeOf(t) === "color" && !PRIMITIVE.has(t.path[0]);

function dictionary(v) {
  return new StyleDictionary({
    source: v.source,
    log: { warnings: "disabled", verbosity: "silent" },
    platforms: {
      css: {
        transforms: CSS_TRANSFORMS,
        prefix: "ga",
        buildPath: "src/styles/",
        files: [
          {
            destination: v.file,
            format: "css/variables",
            // :root несе все (кольори, примітивні кроки, розміри, текст); темна тема — лише кольори.
            filter: v.all ? undefined : isColor,
            options: {
              selector: v.selector,
              outputReferences: false,
              fileHeader: () => [
                `Тема ${v.id}. Згенеровано з tokens/*.tokens.json командою npm run tokens:build.`,
                "Не редагуйте вручну.",
              ],
            },
          },
        ],
      },
      data: { transforms: CSS_TRANSFORMS },
    },
  });
}

const desc = (t) => t.$description ?? t.description ?? t.comment ?? "";
const value = (t) => t.$value ?? t.value;

const built = {};
for (const v of VARIANTS) {
  const sd = dictionary(v);
  await sd.buildPlatform("css");
  built[v.id] = (await sd.getPlatformTokens("data")).allTokens;
}
const light = built.light;
const byName = Object.fromEntries(VARIANTS.map((v) => [v.id, new Map(built[v.id].map((t) => [t.name, t]))]));

// ------------------------------------------------------------------ tokens.ts
const themeObject = (list) => Object.fromEntries(list.filter(isColor).map((t) => [t.name, value(t)]));
const colors = Object.fromEntries(VARIANTS.map((v) => [v.id, themeObject(built[v.id])]));
const sizes = Object.fromEntries(
  light
    .filter((t) => ["space", "radius", "stroke", "opacity", "size", "layer", "breakpoint", "motion"].includes(t.path[0]))
    .map((t) => [t.name, value(t)]),
);
const ts = `// Згенеровано з tokens/*.tokens.json командою npm run tokens:build. Не редагуйте вручну.
// Кольори як рядки для місць, де CSS-змінні не працюють: Leaflet Canvas, експорт PNG, тести.

export const colors = ${JSON.stringify(colors, null, 2)} as const;

export const sizes = ${JSON.stringify(sizes, null, 2)} as const;

export type Theme = keyof typeof colors;
export type ColorToken = keyof (typeof colors)["light"];

export const THEMES: readonly Theme[] = ${JSON.stringify(VARIANTS.map((v) => v.id))};

/** Колір токена для теми. Для SVG-шарів Leaflet краще CSS: var(--ga-<назва>). */
export function color(name: ColorToken, theme: Theme = "light"): string {
  return colors[theme][name];
}

/** П'ять класів шкали карти в порядку від найменшого значення. */
export function mapScale(scale: "default" | "alert", theme: Theme = "light"): string[] {
  return [1, 2, 3, 4, 5].map((i) => color(\`map-seq-\${scale}-\${i}\` as ColorToken, theme));
}
`;
await mkdir("src/tokens", { recursive: true });
await writeFile("src/tokens/tokens.ts", ts);

// ------------------------------------------------------ design-system/tokens.json
const ORDER = ["surface", "text", "border", "focus", "intent", "status", "quality", "map", "chart"];
const colorTokens = light
  .filter(isColor)
  .sort((a, b) => ORDER.indexOf(a.path[0]) - ORDER.indexOf(b.path[0]))
  .map((t) => ({
    name: t.name,
    value: Object.fromEntries(VARIANTS.map((v) => [v.id, value(byName[v.id].get(t.name) ?? t)])),
    usage: desc(t),
  }));
const family = (prefix) =>
  light
    .filter((t) => t.path[0] === prefix)
    .map((t) => ({ name: t.name, value: String(value(t)), usage: desc(t) }));
const fontStack = (key) => value(light.find((t) => t.name === `font-family-${key}`));
const textStyles = light.filter((t) => t.path[0] === "text" && typeOf(t) === "typography");
const styleOf = (t) => {
  const o = t.original.$value ?? t.original.value;
  return { name: t.path.slice(1).join("-"), fontSize: o.fontSize, lineHeight: o.lineHeight, fontWeight: o.fontWeight };
};
const famOf = (t) => ((t.original.$value ?? t.original.value).fontFamily.includes("mono") ? "mono" : "sans");
const group = (name, names) => ({
  name,
  family: famOf(textStyles.find((t) => names.includes(t.path[1]))),
  styles: textStyles.filter((t) => names.includes(t.path[1])).map(styleOf),
});

const designSystem = {
  name: "Geoanalytics",
  version: 4,
  color: {
    themes: VARIANTS.map((v) => ({ id: v.id, name: v.name })),
    tokens: colorTokens,
  },
  type: {
    fonts: [],
    families: { sans: fontStack("sans"), mono: fontStack("mono") },
    groups: [
      group("Text", ["title", "heading", "subheading", "body", "body-sm", "caption", "label"]),
      group("Numbers", ["kpi", "kpi-sm"]),
      group("Mono", ["code"]),
    ],
  },
  spacing: { tokens: family("space") },
  radius: { tokens: family("radius") },
  shadow: { tokens: family("shadow") },
  stroke: { tokens: family("stroke") },
  opacity: { tokens: family("opacity") },
  size: { tokens: family("size") },
  layer: { tokens: family("layer") },
  breakpoint: { tokens: family("breakpoint") },
  meta: {
    source: "github",
    repo: "liquidhorizon89/geoanalytics-ui",
    generated: "npm run tokens:build from tokens/*.tokens.json",
    css: 'In code every token is a CSS variable --ga-<name>. data-theme="dark" on <html> turns on the dark theme.',
    sources: {
      carbon: "@carbon/colors 11.63.0, @carbon/themes 11.87.0 — themes g10 and g100 (Apache-2.0)",
      colorbrewer: "colorbrewer 1.7.0 (Apache-2.0): YlGnBu, YlOrRd, PuOr, Dark2, Set2",
      statusModel: "Astro UXDS (six levels)",
    },
  },
};
await mkdir("design-system", { recursive: true });
await writeFile("design-system/tokens.json", JSON.stringify(designSystem, null, 2) + "\n");

console.log(`tokens: ${colorTokens.length} colours × ${VARIANTS.length} themes (${VARIANTS.map((v) => v.id).join(", ")}), ${textStyles.length} text styles`);
