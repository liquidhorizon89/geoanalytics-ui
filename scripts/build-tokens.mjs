// Builds every token output from the DTCG sources in tokens/.
//
//   src/styles/tokens-light.css   CSS variables (--ga-*) on :root
//   src/styles/tokens-dark.css    the same on [data-theme="dark"]
//   src/tokens/tokens.ts          typed object with both themes (for Leaflet Canvas, charts, tests)
//   design-system/tokens.json     the list-shaped file the Claude Design System page reads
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
const PRIMITIVE = new Set(["palette", "dataviz"]);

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

function dictionary(theme) {
  const source = theme === "dark" ? [...BASE, DARK] : BASE;
  return new StyleDictionary({
    source,
    log: { warnings: "disabled", verbosity: "silent" },
    platforms: {
      css: {
        transforms: CSS_TRANSFORMS,
        prefix: "ga",
        buildPath: "src/styles/",
        files: [
          {
            destination: `tokens-${theme}.css`,
            format: "css/variables",
            filter: theme === "dark" ? (t) => !PRIMITIVE.has(t.path[0]) : undefined,
            options: {
              selector: theme === "dark" ? '[data-theme="dark"]' : ":root",
              outputReferences: false,
              fileHeader: () => [
                "Згенеровано з tokens/*.tokens.json командою npm run tokens:build.",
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

async function tokensOf(theme) {
  const sd = dictionary(theme);
  await sd.buildPlatform("css");
  const { allTokens } = await sd.getPlatformTokens("data");
  return allTokens;
}

const light = await tokensOf("light");
const dark = await tokensOf("dark");
const darkByName = new Map(dark.map((t) => [t.name, t]));

// ------------------------------------------------------------------ tokens.ts
const isColor = (t) => (t.$type ?? t.type) === "color" && !PRIMITIVE.has(t.path[0]);
const themeObject = (list) =>
  Object.fromEntries(list.filter(isColor).map((t) => [t.name, t.$value ?? t.value]));
const sizes = Object.fromEntries(
  light
    .filter((t) => ["space", "radius", "stroke", "opacity", "size", "layer", "breakpoint", "motion"].includes(t.path[0]))
    .map((t) => [t.name, t.$value ?? t.value]),
);
const ts = `// Згенеровано з tokens/*.tokens.json командою npm run tokens:build. Не редагуйте вручну.
// Кольори як рядки для місць, де CSS-змінні не працюють: Leaflet Canvas, експорт PNG, тести.

export const colors = ${JSON.stringify({ light: themeObject(light), dark: themeObject(dark) }, null, 2)} as const;

export const sizes = ${JSON.stringify(sizes, null, 2)} as const;

export type Theme = keyof typeof colors;
export type ColorToken = keyof (typeof colors)["light"];

/** Колір токена для теми. Для SVG-шарів Leaflet краще CSS: var(--ga-<назва>). */
export function color(name: ColorToken, theme: Theme = "light"): string {
  return colors[theme][name];
}

/** П'ять класів шкали карти в порядку від найменшого значення. */
export function mapScale(scale: "default" | "alert", theme: Theme = "light"): string[] {
  return [1, 2, 3, 4, 5].map((i) => colors[theme][\`map-seq-\${scale}-\${i}\` as ColorToken]);
}
`;
await mkdir("src/tokens", { recursive: true });
await writeFile("src/tokens/tokens.ts", ts);

// ------------------------------------------------------ design-system/tokens.json
const value = (t) => t.$value ?? t.value;
const ORDER = ["surface", "text", "border", "focus", "intent", "status", "quality", "map", "chart"];
const colorTokens = light
  .filter(isColor)
  .sort((a, b) => ORDER.indexOf(a.path[0]) - ORDER.indexOf(b.path[0]))
  .map((t) => ({
  name: t.name,
  value: { light: value(t), dark: value(darkByName.get(t.name) ?? t) },
  usage: desc(t),
}));
const family = (prefix) =>
  light
    .filter((t) => t.path[0] === prefix)
    .map((t) => ({ name: t.name, value: String(value(t)), usage: desc(t) }));
const fontStack = (key) => value(light.find((t) => t.name === `font-family-${key}`));
const textStyles = light.filter((t) => t.path[0] === "text" && (t.$type ?? t.type) === "typography");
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
  version: 1,
  color: { themes: [{ id: "light", name: "Світла" }, { id: "dark", name: "Темна" }], tokens: colorTokens },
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
    css: "У коді кожен токен — CSS-змінна --ga-<назва>.",
    sources: {
      blueprint: "@blueprintjs/colors 5.1.16 (Apache-2.0)",
      carto: "cartocolor 5.0.2 (CC-BY 4.0): Teal, BurgYl, Safe",
      colorbrewer: "colorbrewer 1.7.0 (Apache-2.0): PuOr",
      statusModel: "Astro UXDS (шість рівнів); значення — кроки Blueprint",
    },
  },
};
await mkdir("design-system", { recursive: true });
await writeFile("design-system/tokens.json", JSON.stringify(designSystem, null, 2) + "\n");

console.log(
  `tokens: ${colorTokens.length} colours, ${textStyles.length} text styles → src/styles/tokens-*.css, src/tokens/tokens.ts, design-system/tokens.json`,
);
