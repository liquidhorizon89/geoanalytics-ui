/**
 * Помічники для Leaflet: класи хороплети, класифікація, штрихування «Немає даних».
 * Окремий вхід (geoanalytics-ui/leaflet), щоб основний пакет не залежав від Leaflet.
 *
 * SVG-рендерер (за замовчуванням): кольори задає CSS через класи → тема перемикається сама.
 * Canvas-рендерер (preferCanvas): CSS не діє, використовуйте choroplethCanvasStyle().
 */
import type { Map as LeafletMap, Path, PathOptions } from "leaflet";
import { color, sizes, type ColorToken, type Palette, type ScaleSet, type Theme } from "../tokens/tokens";
import type { MapScale } from "../components/map/scales";

export type { MapScale } from "../components/map/scales";
export type QualityLevel = "high" | "medium" | "low";

/** Межі класів за квантилями: повертає classes − 1 порогів. Порожні значення ігноруються. */
export function quantileBreaks(values: Array<number | null | undefined>, classes = 5): number[] {
  const sorted = values.filter((v): v is number => typeof v === "number" && Number.isFinite(v)).sort((a, b) => a - b);
  if (sorted.length === 0) return [];
  const breaks: number[] = [];
  for (let i = 1; i < classes; i++) {
    const pos = (sorted.length - 1) * (i / classes);
    const lo = Math.floor(pos);
    const hi = Math.ceil(pos);
    breaks.push(sorted[lo]! + (sorted[hi]! - sorted[lo]!) * (pos - lo));
  }
  return breaks;
}

/** Номер класу від 1 для значення; null — «Немає даних». */
export function classIndex(value: number | null | undefined, breaks: number[]): number | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  let i = 0;
  while (i < breaks.length && value > breaks[i]!) i++;
  return i + 1;
}

/** Підписи класів для MapLegend: «≤ 12», «12–18», …, «> 40». */
export function classLabels(breaks: number[], format: (n: number) => string = (n) => n.toLocaleString("uk-UA")): string[] {
  if (breaks.length === 0) return [];
  const labels = [`≤ ${format(breaks[0]!)}`];
  for (let i = 1; i < breaks.length; i++) labels.push(`${format(breaks[i - 1]!)}–${format(breaks[i]!)}`);
  labels.push(`> ${format(breaks[breaks.length - 1]!)}`);
  return labels;
}

export interface ChoroplethState {
  scale?: MapScale;
  quality?: QualityLevel;
  hovered?: boolean;
  selected?: boolean;
  compared?: boolean;
}

/** Класи SVG-шляху хороплети. index — від 1; null — «Немає даних». */
export function choroplethClassName(index: number | null, state: ChoroplethState = {}): string {
  const { scale = "default", quality = "high", hovered, selected, compared } = state;
  return [
    "ga-choro",
    `ga-choro--${scale}`,
    index == null ? "ga-choro-nodata" : `ga-choro-${index}`,
    quality !== "high" && `ga-q-${quality}`,
    hovered && "ga-hovered",
    selected && "ga-selected",
    compared && "ga-compared",
  ]
    .filter(Boolean)
    .join(" ");
}

/** PathOptions для SVG-рендерера: лише клас, кольори дає CSS. */
export function choroplethStyle(index: number | null, state: ChoroplethState = {}): PathOptions {
  return { className: choroplethClassName(index, state) };
}

const px = (v: string | number) => (typeof v === "number" ? v : parseFloat(v));
const CHANGE = ["m2", "m1", "0", "p1", "p2"];

/** PathOptions для Canvas-рендерера: кольори з токенів як рядки для заданої теми, палітри й набору шкал. */
export function choroplethCanvasStyle(
  index: number | null,
  state: ChoroplethState = {},
  theme: Theme = "light",
  palette: Palette = "blueprint",
  scales: ScaleSet = "carto",
): PathOptions {
  const { scale = "default", quality = "high", hovered, selected, compared } = state;
  const c = (n: string) => color(n as ColorToken, theme, palette, scales);
  const fill =
    index == null
      ? c("map-nodata")
      : scale === "change"
        ? c(`map-div-change-${CHANGE[index - 1]}`)
        : scale === "category"
          ? c(`map-cat-${index}`)
          : c(`map-seq-${scale}-${index}`);
  const outlined = selected || compared;
  return {
    fillColor: fill,
    fillOpacity: index == null ? 1 : px(sizes[`opacity-quality-${quality}`]),
    color: outlined ? c("map-selection") : hovered ? c("map-hover") : c("map-boundary-hromada"),
    weight: px(outlined ? sizes["stroke-selection"] : hovered ? sizes["stroke-hover"] : sizes["stroke-hromada"]),
    dashArray: quality === "low" ? "2 2" : undefined,
  };
}

/** Перемикає стан шляху (наведення, вибір, порівняння) без перестворення шару. */
export function setPathState(layer: Path, state: Pick<ChoroplethState, "hovered" | "selected" | "compared">) {
  const el = layer.getElement?.();
  if (!el) return;
  el.classList.toggle("ga-hovered", Boolean(state.hovered));
  el.classList.toggle("ga-selected", Boolean(state.selected));
  el.classList.toggle("ga-compared", Boolean(state.compared));
  if (state.selected || state.compared || state.hovered) layer.bringToFront();
}

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Додає в SVG карти візерунок штрихування #ga-nodata для класу «Немає даних».
 * Викликайте після додавання першого векторного шару (коли SVG уже існує в будь-якій панелі).
 */
export function installNodataPattern(map: LeafletMap): boolean {
  const container = map.getContainer();
  if (container.querySelector("#ga-nodata")) return true;
  const svg = container.querySelector(".leaflet-pane svg");
  if (!svg) return false;
  const defs = svg.querySelector("defs") ?? svg.insertBefore(document.createElementNS(SVG_NS, "defs"), svg.firstChild);
  const pattern = document.createElementNS(SVG_NS, "pattern");
  pattern.setAttribute("id", "ga-nodata");
  pattern.setAttribute("patternUnits", "userSpaceOnUse");
  pattern.setAttribute("width", "6");
  pattern.setAttribute("height", "6");
  pattern.setAttribute("patternTransform", "rotate(45)");
  const bg = document.createElementNS(SVG_NS, "rect");
  bg.setAttribute("width", "6");
  bg.setAttribute("height", "6");
  bg.setAttribute("style", "fill: var(--ga-map-nodata)");
  const line = document.createElementNS(SVG_NS, "line");
  line.setAttribute("x1", "0");
  line.setAttribute("y1", "0");
  line.setAttribute("x2", "0");
  line.setAttribute("y2", "6");
  line.setAttribute("style", "stroke: var(--ga-map-boundary-raion); stroke-width: 1.5");
  pattern.append(bg, line);
  defs.append(pattern);
  return true;
}

/** Порядок шарів через окремі панелі Leaflet (z-index усередині контейнера карти). */
export const MAP_PANES = {
  choropleth: 410,
  boundaries: 420,
  labels: 430,
  selection: 440,
} as const;

/** Створює панелі MAP_PANES, якщо їх ще немає. */
export function createMapPanes(map: LeafletMap) {
  for (const [name, z] of Object.entries(MAP_PANES)) {
    if (!map.getPane(name)) map.createPane(name).style.zIndex = String(z);
  }
}
