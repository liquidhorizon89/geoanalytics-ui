// УМОВНІ дані для демо: шестикутні «громади» навколо умовного центру і згенеровані значення.
// Замініть на справжній GeoJSON громад (наприклад, з OCHA COD-AB) і свої показники.
import type { Feature, FeatureCollection, Polygon } from "geojson";
import type { Quality, Status } from "../src";

export interface HromadaProps {
  id: string;
  name: string;
}

export interface HromadaRow {
  id: string;
  name: string;
  population: number;
  coverage: number | null;
  gap: number | null;
  quality: Quality;
  status: Status;
}

export const PERIODS = ["2025 Q1", "2025 Q2", "2025 Q3", "2025 Q4", "2026 Q1"];

export const INDICATORS = [
  {
    id: "coverage",
    name: "Покриття первинною медициною",
    unit: "% населення в межах 30 хв",
    description: "Частка населення громади, що мешкає в межах 30 хв від амбулаторії.",
    scale: "default" as const,
  },
  {
    id: "gap",
    name: "Розрив між потребою і покриттям",
    unit: "бали, 0–100",
    description: "Індекс: що вищий, то більший розрив між потребою і наявними послугами.",
    scale: "alert" as const,
  },
];

// Детермінований генератор, щоб демо виглядало однаково щоразу.
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CENTER = { lat: 49.6, lng: 32.1 };
const R = 0.16; // радіус шестикутника в градусах довготи
const K = Math.cos((CENTER.lat * Math.PI) / 180);

function hex(cx: number, cy: number): Polygon {
  const ring: [number, number][] = [];
  for (let i = 0; i <= 6; i++) {
    const a = (Math.PI / 3) * (i % 6) + Math.PI / 6;
    ring.push([cx + R * Math.cos(a), cy + R * K * Math.sin(a)]);
  }
  return { type: "Polygon", coordinates: [ring] };
}

const features: Feature<Polygon, HromadaProps>[] = [];
const dx = R * Math.sqrt(3);
const dy = R * K * 1.5;
let n = 0;
for (let row = -3; row <= 3; row++) {
  for (let col = -4; col <= 4; col++) {
    const cx = CENTER.lng + col * dx + (row % 2 ? dx / 2 : 0);
    const cy = CENTER.lat + row * dy;
    const d = Math.hypot(col + (row % 2 ? 0.5 : 0), row * 1.15);
    if (d > 4.1 || (row === 3 && col > 1) || (row === -3 && col < -2)) continue;
    n++;
    const id = `H${String(n).padStart(2, "0")}`;
    features.push({ type: "Feature", properties: { id, name: `Умовна громада ${String(n).padStart(2, "0")}` }, geometry: hex(cx, cy) });
  }
}

export const HROMADAS: FeatureCollection<Polygon, HromadaProps> = { type: "FeatureCollection", features };

/** Рядки таблиці для періоду. */
export function rowsFor(period: number): HromadaRow[] {
  return features.map((f, i) => {
    const rnd = mulberry32(i * 97 + 13);
    const base = 35 + rnd() * 55;
    const drift = (rnd() - 0.4) * 4 * period;
    const missing = i % 11 === 7;
    const coverage = missing ? null : Math.max(5, Math.min(99, Math.round((base + drift) * 10) / 10));
    const gap = coverage == null ? null : Math.round(Math.max(0, Math.min(100, 100 - coverage + (rnd() - 0.5) * 25)));
    const quality: Quality = missing ? "missing" : i % 5 === 3 ? "low" : i % 4 === 1 ? "medium" : "high";
    const status: Status =
      gap == null ? "off" : gap >= 70 ? "critical" : gap >= 55 ? "serious" : gap >= 40 ? "caution" : "normal";
    return {
      id: f.properties.id,
      name: f.properties.name,
      population: Math.round(3000 + rnd() * 42000),
      coverage,
      gap,
      quality,
      status,
    };
  });
}
