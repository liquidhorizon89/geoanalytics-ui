// Builds every token output from the DTCG sources in tokens/.
//
// Три палітри інтерфейсу (Blueprint — за замовчуванням, Carbon, Astro UXDS) × дві теми (світла, темна):
//   src/styles/tokens-light.css          :root                                        Blueprint, світла (усі токени)
//   src/styles/tokens-dark.css           [data-theme="dark"]                          Blueprint, темна (кольори)
//   src/styles/tokens-<палітра>-light.css [data-palette="<палітра>"]                  кольори інтерфейсу й нейтралі карти
//   src/styles/tokens-<палітра>-dark.css  [data-palette="<палітра>"][data-theme="dark"]
// Набори шкал даних (CARTOColors — за замовчуванням, ColorBrewer), незалежні від палітри:
//   src/styles/tokens-scales-colorbrewer-light.css  [data-scales="colorbrewer"]
//   src/styles/tokens-scales-colorbrewer-dark.css   [data-scales="colorbrewer"][data-theme="dark"]
//   src/tokens/tokens.ts                 кольори всіх комбінацій як рядки (Leaflet Canvas, PNG, тести)
//   design-system/tokens.json            файл для сторінки дизайн-системи Claude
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
const pal = (p, theme) => `tokens/palettes/${p}/${theme}.tokens.json`;
const scl = (s, theme) => `tokens/scales/${s}/${theme}.tokens.json`;
const PRIMITIVE = new Set(["palette", "dataviz", "carbon", "astro"]);

const PALETTE_NAMES = { blueprint: "Blueprint", carbon: "Carbon", astro: "Astro UXDS" };
const THEME_NAMES = { light: "світла", dark: "темна" };
const SCALE_NAMES = { carto: "CARTOColors", colorbrewer: "ColorBrewer" };

/** Шість комбінацій палітра × тема: джерела (пізніші перекривають ранніші), CSS-селектор, файл. */
const VARIANTS = [
  { id: "light", palette: "blueprint", theme: "light", source: BASE, selector: ":root", file: "tokens-light.css", all: true },
  { id: "dark", palette: "blueprint", theme: "dark", source: [...BASE, DARK], selector: '[data-theme="dark"]', file: "tokens-dark.css", withScales: true },
  ...["carbon", "astro"].flatMap((p) => [
    { id: `${p}-light`, palette: p, theme: "light", source: [...BASE, pal(p, "light")], selector: `[data-palette="${p}"]`, file: `tokens-${p}-light.css` },
    { id: `${p}-dark`, palette: p, theme: "dark", source: [...BASE, DARK, pal(p, "dark")], selector: `[data-palette="${p}"][data-theme="dark"]`, file: `tokens-${p}-dark.css` },
  ]),
].map((v) => ({ ...v, name: `${PALETTE_NAMES[v.palette]} · ${THEME_NAMES[v.theme]}` }));

/** Набори шкал, крім CARTOColors (він у базових токенах). Перекривають лише токени шкал. */
const SCALE_VARIANTS = ["colorbrewer"].flatMap((s) => [
  { id: `${s}-light`, scales: s, theme: "light", source: [...BASE, scl(s, "light")], selector: `[data-scales="${s}"]`, file: `tokens-scales-${s}-light.css`, own: scl(s, "light") },
  { id: `${s}-dark`, scales: s, theme: "dark", source: [...BASE, DARK, scl(s, "dark")], selector: `[data-scales="${s}"][data-theme="dark"]`, file: `tokens-scales-${s}-dark.css`, own: scl(s, "dark") },
]).map((v) => ({ ...v, name: `Шкали ${SCALE_NAMES[v.scales]} · ${THEME_NAMES[v.theme]}`, scaleOnly: true }));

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
/** Токени, які задає набір шкал: послідовні, дивергентні (крім нейтральної середини), категорії, серії діаграм. */
const isScale = (t) =>
  isColor(t) &&
  ((t.path[0] === "map" && ["seq", "cat"].includes(t.path[1])) ||
    (t.path[0] === "map" && t.path[1] === "div" && t.path[3] !== "0") ||
    (t.path[0] === "chart" && ["bar", "bar-selected"].includes(t.path[1])));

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
            // :root несе все; темна Blueprint — усі кольори разом зі шкалами CARTOColors для темної теми;
            // інші палітри — лише кольори без шкал; набори шкал — лише шкали.
            filter: v.all ? undefined : v.withScales ? isColor : v.scaleOnly ? isScale : (t) => isColor(t) && !isScale(t),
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
for (const v of [...VARIANTS, ...SCALE_VARIANTS]) {
  const sd = dictionary(v);
  await sd.buildPlatform("css");
  built[v.id] = (await sd.getPlatformTokens("data")).allTokens;
}

// Кожен набір шкал має задавати всі токени шкал, інакше в ньому просочаться значення CARTOColors.
for (const v of SCALE_VARIANTS) {
  const missing = built[v.id].filter(isScale).filter((t) => t.filePath !== v.own);
  if (missing.length) {
    console.error(`tokens: ${v.own} не задає ${missing.length} токенів шкал: ${missing.map((t) => t.name).join(", ")}`);
    process.exit(1);
  }
}
const light = built.light;
const byName = Object.fromEntries(VARIANTS.map((v) => [v.id, new Map(built[v.id].map((t) => [t.name, t]))]));

// ------------------------------------------------------------------ tokens.ts
const themeObject = (list) => Object.fromEntries(list.filter(isColor).map((t) => [t.name, value(t)]));
const colors = Object.fromEntries(
  Object.keys(PALETTE_NAMES).map((p) => [
    p,
    { light: themeObject(built[p === "blueprint" ? "light" : `${p}-light`]), dark: themeObject(built[p === "blueprint" ? "dark" : `${p}-dark`]) },
  ]),
);
const scaleObject = (list) => Object.fromEntries(list.filter(isScale).map((t) => [t.name, value(t)]));
const scaleColors = {
  carto: { light: scaleObject(built.light), dark: scaleObject(built.dark) },
  ...Object.fromEntries(
    [...new Set(SCALE_VARIANTS.map((v) => v.scales))].map((s) => [s, { light: scaleObject(built[`${s}-light`]), dark: scaleObject(built[`${s}-dark`]) }]),
  ),
};
const sizes = Object.fromEntries(
  light
    .filter((t) => ["space", "radius", "stroke", "opacity", "size", "layer", "breakpoint", "motion"].includes(t.path[0]))
    .map((t) => [t.name, value(t)]),
);
const ts = `// Згенеровано з tokens/*.tokens.json командою npm run tokens:build. Не редагуйте вручну.
// Кольори як рядки для місць, де CSS-змінні не працюють: Leaflet Canvas, експорт PNG, тести.

export const palettes = ${JSON.stringify(colors, null, 2)} as const;

/** Набори шкал даних: лише токени шкал (map-seq-*, map-div-change-* без середини, map-cat-*, chart-bar*). */
export const scaleSets = ${JSON.stringify(scaleColors, null, 2)} as const;

/** Кольори палітри за замовчуванням (Blueprint, шкали CARTOColors). */
export const colors = palettes.blueprint;

export const sizes = ${JSON.stringify(sizes, null, 2)} as const;

export type Palette = keyof typeof palettes;
export type Theme = keyof (typeof palettes)["blueprint"];
export type ScaleSet = keyof typeof scaleSets;
export type ColorToken = keyof (typeof palettes)["blueprint"]["light"];

export const PALETTES: readonly Palette[] = ${JSON.stringify(Object.keys(PALETTE_NAMES))};
export const THEMES: readonly Theme[] = ["light", "dark"];
export const SCALE_SETS: readonly ScaleSet[] = ${JSON.stringify(Object.keys(scaleColors))};

/**
 * Колір токена для теми, палітри й набору шкал. Для SVG-шарів Leaflet краще CSS: var(--ga-<назва>).
 * Токени шкал беруться з набору шкал, решта — з палітри.
 */
export function color(name: ColorToken, theme: Theme = "light", palette: Palette = "blueprint", scales: ScaleSet = "carto"): string {
  const fromScales = (scaleSets[scales][theme] as Record<string, string>)[name];
  return fromScales ?? palettes[palette][theme][name];
}

/** П'ять класів шкали карти в порядку від найменшого значення. Шкали залежать від набору шкал і теми, не від палітри. */
export function mapScale(scale: "default" | "alert", theme: Theme = "light", scales: ScaleSet = "carto"): string[] {
  return [1, 2, 3, 4, 5].map((i) => color(\`map-seq-\${scale}-\${i}\` as ColorToken, theme, "blueprint", scales));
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
// Інші набори шкал — окремі токени «<набір>-<токен>»: сторінка дизайн-системи має до 8 тем, а шкали — третя вісь.
// У коді це та сама змінна --ga-<токен>, яку перемикає data-scales.
const scaleSetTokens = Object.entries(scaleColors)
  .filter(([id]) => id !== "carto")
  .flatMap(([id, set]) =>
    Object.keys(set.light).map((name) => ({
      name: `${id}-${name}`,
      value: Object.fromEntries(VARIANTS.map((v) => [v.id, set[v.theme][name]])),
      usage: `Набір шкал ${SCALE_NAMES[id]}: значення токена ${name}. У коді — та сама змінна --ga-${name} при data-scales="${id}".`,
    })),
  );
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
  version: 3,
  color: {
    themes: VARIANTS.map((v) => ({ id: v.id, name: v.name })),
    // Токени шкал без префікса — набір CARTOColors; інші набори йдуть наприкінці з префіксом набору.
    tokens: [...colorTokens, ...scaleSetTokens],
  },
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
    css: 'У коді кожен токен — CSS-змінна --ga-<назва>. На <html>: палітра data-palette="carbon|astro", тема data-theme="dark", шкали data-scales="colorbrewer". Токени colorbrewer-<назва> у коді не мають окремих змінних: це значення --ga-<назва> при data-scales="colorbrewer".',
    sources: {
      blueprint: "@blueprintjs/colors 5.1.16 (Apache-2.0)",
      carbon: "@carbon/colors 11.63.0, @carbon/themes 11.87.0 — g10 і g100 (Apache-2.0)",
      astro: "@astrouxds/tokens 1.14.0 (Rocket Communications): reference-палітра, теми dark і light",
      carto: "cartocolor 5.0.2 (CC-BY 4.0): Teal, BurgYl, Earth, Safe",
      colorbrewer: "colorbrewer 1.7.0 (Apache-2.0): YlGnBu, YlOrRd, PuOr, Dark2, Set2",
      statusModel: "Astro UXDS (шість рівнів)",
    },
  },
};
await mkdir("design-system", { recursive: true });
await writeFile("design-system/tokens.json", JSON.stringify(designSystem, null, 2) + "\n");

console.log(
  `tokens: ${colorTokens.length} colours × ${VARIANTS.length} variants (${VARIANTS.map((v) => v.id).join(", ")}), scales: ${Object.keys(scaleColors).join(", ")}, ${textStyles.length} text styles`,
);
