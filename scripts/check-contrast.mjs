// WCAG contrast check of the token pairs people read or must tell apart, in both themes.
// Reads design-system/tokens.json (run npm run tokens:build first). Exits 1 on any failure.
import { readFile } from "node:fs/promises";

const ds = JSON.parse(await readFile("design-system/tokens.json", "utf8"));
const C = Object.fromEntries(ds.color.tokens.map((t) => [t.name, t.value]));

const parse = (v) => {
  if (v.startsWith("#")) return { rgb: [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16)), a: 1 };
  const p = v.match(/rgba?\(([^)]*)\)/)[1].split(",").map(Number);
  return { rgb: p.slice(0, 3), a: p[3] ?? 1 };
};
const over = (fg, bg) => fg.rgb.map((c, i) => fg.a * c + (1 - fg.a) * bg.rgb[i]);
const lum = (rgb) => {
  const [r, g, b] = rgb.map((x) => {
    x /= 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

const surfaces = ["surface-canvas", "surface-panel", "surface-raised", "surface-overlay", "surface-hover"];
const checks = [];
for (const s of surfaces) {
  for (const t of ["text-primary", "text-secondary", "text-link"]) checks.push([t, s, 4.5]);
  for (const t of ["border-control", "focus-ring", "status-critical", "status-serious", "status-caution", "status-normal", "status-standby", "status-off"])
    checks.push([t, s, 3]);
}
for (const s of ["surface-panel", "surface-raised"]) {
  checks.push(["chart-axis", s, 4.5], ["chart-bar", s, 3], ["chart-bar-selected", s, 3], ["chart-reference", s, 3]);
}
// Серії діаграм shadcn Chart: --chart-1…4 (map-cat-1…4) і «Інше» (map-cat-8) як лінії й сектори на картці чи панелі.
for (const s of ["surface-panel", "surface-raised"]) for (const n of [1, 2, 3, 4, 8]) checks.push([`map-cat-${n}`, s, 3]);
checks.push(["text-primary", "surface-selected", 4.5]);
for (const i of ["primary", "success", "danger"]) for (const st of ["rest", "hover", "active"]) checks.push(["text-on-intent", `intent-${i}-${st}`, 4.5]);
for (const st of ["rest", "hover", "active"]) checks.push(["text-on-warning", `intent-warning-${st}`, 4.5]);
checks.push(["map-labels", "map-land", 4.5], ["map-boundary-oblast", "map-land", 3]);

// Напівпрозорі фони: крізь них видно карту, тож пари перевіряються над кожною заливкою карти,
// а також над чорним і білим (будь-яка растрова підкладка). Розмиття під фоном найгіршого випадку не змінює.
// surface-on-map: легенда й контроли, на ньому лише текст.
// surface-panel-floating: плаваючі панелі AppShell, на них усе, що буває на surface-panel,
// крім серій діаграм (map-cat-*): діаграми стоять у Card із суцільним фоном.
const TRANSLUCENT = {
  "surface-on-map": [["text-primary", 4.5], ["text-secondary", 4.5], ["focus-ring", 3]],
  "surface-panel-floating": [
    ["text-primary", 4.5],
    ["text-secondary", 4.5],
    ["text-link", 4.5],
    ["chart-axis", 4.5],
    ...["border-control", "focus-ring", "status-critical", "status-serious", "status-caution", "status-normal", "status-standby", "status-off"].map((t) => [t, 3]),
    ...["chart-bar", "chart-bar-selected", "chart-reference"].map((t) => [t, 3]),
  ],
};
const UNDER_MAP = [
  ...Object.keys(C).filter((n) => /^map-(seq|div-change|cat)-/.test(n)),
  "map-land",
  "map-water",
  "map-nodata",
  "#000000",
  "#ffffff",
];

let failures = 0;
let pairs = 0;
const THEMES = ds.color.themes.map((t) => t.id);
for (const theme of THEMES) {
  const val = (name) => C[name][theme];
  for (const [surface, onIt] of Object.entries(TRANSLUCENT)) {
    for (const [fg, need] of onIt) {
      for (const under of UNDER_MAP) {
        pairs++;
        const bg = over(parse(val(surface)), parse(under.startsWith("#") ? under : val(under)));
        const r = ratio(parse(val(fg)).rgb, bg);
        if (r < need) {
          failures++;
          console.log(`FAIL ${theme.padEnd(6)} ${fg.padEnd(20)} on ${surface} over ${under.padEnd(18)} ${r.toFixed(2)} (need ${need})`);
        }
      }
    }
  }
  for (const [fg, bg, need] of checks) {
    pairs++;
    let b = parse(val(bg));
    if (b.a < 1) b = { rgb: over(b, parse(val("surface-panel"))), a: 1 };
    const r = ratio(parse(val(fg)).rgb, b.rgb);
    if (r < need) {
      failures++;
      console.log(`FAIL ${theme.padEnd(6)} ${fg.padEnd(20)} on ${bg.padEnd(22)} ${r.toFixed(2)} (need ${need})`);
    }
  }
}
console.log(`contrast: ${pairs} pairs checked (${THEMES.join(", ")}), ${failures} failures`);
process.exit(failures ? 1 : 0);
