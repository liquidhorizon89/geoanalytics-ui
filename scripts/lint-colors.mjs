// Забороняє літеральні кольори поза токенами: hex, rgb(), hsl(), oklch() у src/ і demo/.
// Дозволено лише в згенерованих файлах токенів. Run: npm run lint:colors
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const ROOTS = ["src", "demo"];
// Згенеровані файли токенів: src/styles/tokens-*.css і src/tokens/tokens.ts.
const isGenerated = (file) => /^src\/styles\/tokens-[\w-]+\.css$/.test(file) || file === "src/tokens/tokens.ts";
const PATTERN = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab)\(/g;

async function* files(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else if (/\.(tsx?|css)$/.test(entry.name)) yield path;
  }
}

let problems = 0;
for (const root of ROOTS) {
  for await (const file of files(root)) {
    if (isGenerated(file.split("\\").join("/"))) continue;
    const lines = (await readFile(file, "utf8")).split("\n");
    lines.forEach((line, i) => {
      // Посилання на якір SVG url(#ga-nodata) — не колір. Селектори атрибутів [stroke='#ccc'] у chart.tsx шукають
      // кольори Recharts за замовчуванням, щоб замінити їх токенами.
      const cleaned = line.replace(/url\(#[\w-]+\)/g, "").replace(/\[(?:stroke|fill)='#[0-9a-fA-F]{3,8}'\]/g, "");
      for (const m of cleaned.matchAll(PATTERN)) {
        problems++;
        console.log(`${file}:${i + 1}  ${m[0]}  → використайте токен var(--ga-…) або клас Tailwind`);
      }
    });
  }
}
console.log(problems ? `lint:colors — ${problems} літеральних кольорів` : "lint:colors — чисто");
process.exit(problems ? 1 : 0);
