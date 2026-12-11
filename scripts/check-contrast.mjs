// WCAG contrast check of the token pairs people read or must tell apart, in every palette × theme × набір шкал.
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
checks.push(["text-primary", "surface-selected", 4.5]);
for (const i of ["primary", "success", "danger"]) for (const st of ["rest", "hover", "active"]) checks.push(["text-on-intent", `intent-${i}-${st}`, 4.5]);
for (const st of ["rest", "hover", "active"]) checks.push(["text-on-warning", `intent-warning-${st}`, 4.5]);
checks.push(["map-labels", "map-land", 4.5], ["map-boundary-oblast", "map-land", 3]);

let failures = 0;
let pairs = 0;
const THEMES = ds.color.themes.map((t) => t.id);
const SCALES = ds.color.scales ?? [{ id: "carto", value: { light: {}, dark: {} } }];
const modeOf = (themeId) => (themeId === "dark" || themeId.endsWith("-dark") ? "dark" : "light");
for (const theme of THEMES) {
  for (const scales of SCALES) {
    // Значення токена: спершу з набору шкал (для токенів шкал), інакше з палітри й теми.
    const val = (name) => scales.value[modeOf(theme)][name] ?? C[name][theme];
    // Пари без токенів шкал однакові для всіх наборів: перевіряємо їх лише раз.
    const own = scales === SCALES[0] ? checks : checks.filter(([fg, bg]) => fg in scales.value.light || bg in scales.value.light);
    for (const [fg, bg, need] of own) {
      pairs++;
      let b = parse(val(bg));
      if (b.a < 1) b = { rgb: over(b, parse(val("surface-panel"))), a: 1 };
      const r = ratio(parse(val(fg)).rgb, b.rgb);
      if (r < need) {
        failures++;
        console.log(`FAIL ${theme.padEnd(12)} ${scales.id.padEnd(11)} ${fg.padEnd(20)} on ${bg.padEnd(22)} ${r.toFixed(2)} (need ${need})`);
      }
    }
  }
}
console.log(
  `contrast: ${pairs} pairs checked (${THEMES.join(", ")} × шкали ${SCALES.map((s) => s.id).join(", ")}), ${failures} failures`,
);
process.exit(failures ? 1 : 0);
