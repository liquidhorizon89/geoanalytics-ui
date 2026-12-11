// Builds every token output from the DTCG sources in tokens/.
//
// Дві палітри (Blueprint — за замовчуванням, Carbon) × дві теми (світла, темна):
//   src/styles/tokens-light.css          :root                                        Blueprint, світла (усі токени)
//   src/styles/tokens-dark.css           [data-theme="dark"]                          Blueprint, темна (кольори)
//   src/styles/tokens-carbon-light.css   [data-palette="carbon"]                      Carbon, світла (кольори)
//   src/styles/tokens-carbon-dark.css    [data-palette="carbon"][data-theme="dark"]   Carbon, темна (кольори)
//   src/tokens/tokens.ts                 кольори всіх чотирьох комбінацій як рядки (Leaflet Canvas, PNG, тести)
//   design-system/tokens.json            файл для сторінки дизайн-системи Claude: чотири теми
//
// Шкали даних карти (CARTOColors, ColorBrewer) спільні для обох палітр.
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
const CARBON_LIGHT = "tokens/palettes/carbon/light.tokens.json";
const CARBON_DARK = "tokens/palettes/carbon/dark.tokens.json";
const PRIMITIVE = new Set(["palette", "dataviz", "carbon"]);

/** Чотири комбінації: джерела (пізніші перекривають ранніші), CSS-селектор, файл. */
const VARIANTS = [
  { id: "light", palette: "blueprint", theme: "light", name: "Blueprint · світла", source: BASE, selector: ":root", file: "tokens-light.css", all: true },
  { id: "dark", palette: "blueprint", theme: "dark", name: "Blueprint · темна", source: [...BASE, DARK], selector: '[data-theme="dark"]', file: "tokens-dark.css" },
  { id: "carbon-light", palette: "carbon", theme: "light", name: "Carbon · світла", source: [...BASE, CARBON_LIGHT], selector: '[data-palette="carbon"]', file: "tokens-carbon-light.css" },
  { id: "carbon-dark", palette: "carbon", theme: "dark", name: "Carbon · темна", source: [...BASE, DARK, CARBON_DARK], selector: '[data-palette="carbon"][data-theme="dark"]', file: "tokens-carbon-dark.css" },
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
            // :root несе все; решта файлів — лише кольори, що залежать від палітри й теми.
            filter: v.all ? undefined : isColor,
            options: {
              selector: v.selector,
              outputReferences: false,
              fileHeader: () => [
                `${v.name}. Згенеровано з tokens/*.tokens.json командою npm run tokens:build.`,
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
const colors = {
  blueprint: { light: themeObject(built.light), dark: themeObject(built.dark) },
  carbon: { light: themeObject(built["carbon-light"]), dark: themeObject(built["carbon-dark"]) },
};
const sizes = Object.fromEntries(
  light
    .filter((t) => ["space", "radius", "stroke", "opacity", "size", "layer", "breakpoint", "motion"].includes(t.path[0]))
    .map((t) => [t.name, value(t)]),
);
const ts = `// Згенеровано з tokens/*.tokens.json командою npm run tokens:build. Не редагуйте вручну.
// Кольори як рядки для місць, де CSS-змінні не працюють: Leaflet Canvas, експорт PNG, тести.

export const palettes = ${JSON.stringify(colors, null, 2)} as const;

/** Кольори палітри за замовчуванням (Blueprint). */
export const colors = palettes.blueprint;

export const sizes = ${JSON.stringify(sizes, null, 2)} as const;

export type Palette = keyof typeof palettes;
export type Theme = keyof (typeof palettes)["blueprint"];
export type ColorToken = keyof (typeof palettes)["blueprint"]["light"];

export const PALETTES: readonly Palette[] = ["blueprint", "carbon"];
export const THEMES: readonly Theme[] = ["light", "dark"];

/** Колір токена для теми й палітри. Для SVG-шарів Leaflet краще CSS: var(--ga-<назва>). */
export function color(name: ColorToken, theme: Theme = "light", palette: Palette = "blueprint"): string {
  return palettes[palette][theme][name];
}

/** П'ять класів шкали карти в порядку від найменшого значення. Шкали однакові для обох палітр. */
export function mapScale(scale: "default" | "alert", theme: Theme = "light", palette: Palette = "blueprint"): string[] {
  return [1, 2, 3, 4, 5].map((i) => palettes[palette][theme][\`map-seq-\${scale}-\${i}\` as ColorToken]);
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
  name: "Геоаналітика",
  version: 2,
  color: { themes: VARIANTS.map((v) => ({ id: v.id, name: v.name })), tokens: colorTokens },
  type: {
    fonts: [],
    families: { sans: fontStack("sans"), mono: fontStack("mono") },
    groups: [
      group("Текст", ["title", "heading", "subheading", "body", "body-sm", "caption", "label"]),
      group("Числа", ["kpi", "kpi-sm"]),
      group("Моно", ["code"]),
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
    generated: "npm run tokens:build з tokens/*.tokens.json",
    css: 'У коді кожен токен — CSS-змінна --ga-<назва>. Палітра: data-palette="carbon" на <html>; тема: data-theme="dark".',
    sources: {
      blueprint: "@blueprintjs/colors 5.1.16 (Apache-2.0)",
      carbon: "@carbon/colors 11.63.0, @carbon/themes 11.87.0 — g10 і g100 (Apache-2.0)",
      carto: "cartocolor 5.0.2 (CC-BY 4.0): Teal, BurgYl, Safe",
      colorbrewer: "colorbrewer 1.7.0 (Apache-2.0): PuOr",
      statusModel: "Astro UXDS (шість рівнів)",
    },
  },
};
await mkdir("design-system", { recursive: true });
await writeFile("design-system/tokens.json", JSON.stringify(designSystem, null, 2) + "\n");

console.log(
  `tokens: ${colorTokens.length} colours × ${VARIANTS.length} variants (${VARIANTS.map((v) => v.id).join(", ")}), ${textStyles.length} text styles`,
);
