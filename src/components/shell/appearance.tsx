import { cn } from "../../lib/cn";
import { PALETTES, SCALE_SETS, type Palette, type ScaleSet, type Theme } from "../../tokens/tokens";

export const PALETTE_LABELS: Record<Palette, string> = { blueprint: "Blueprint", carbon: "Carbon", astro: "Astro" };
export const THEME_LABELS: Record<Theme, string> = { light: "Світла", dark: "Темна" };
export const SCALE_SET_LABELS: Record<ScaleSet, string> = { carto: "CARTOColors", colorbrewer: "ColorBrewer" };

/**
 * Застосовує палітру, тему й набір шкал до всієї сторінки: атрибути data-palette, data-theme і data-scales на <html>.
 * Лише на <html>: стандартні змінні shadcn обчислюються на :root.
 */
export function applyAppearance({ palette, theme, scales }: { palette?: Palette; theme?: Theme; scales?: ScaleSet }) {
  const root = document.documentElement;
  if (palette) {
    if (palette === "blueprint") delete root.dataset.palette;
    else root.dataset.palette = palette;
  }
  if (theme) root.dataset.theme = theme;
  if (scales) {
    if (scales === "carto") delete root.dataset.scales;
    else root.dataset.scales = scales;
  }
}

/** Поточні палітра, тема й набір шкал з атрибутів <html>. */
export function readAppearance(): { palette: Palette; theme: Theme; scales: ScaleSet } {
  const root = document.documentElement;
  const palette = PALETTES.find((p) => p === root.dataset.palette) ?? "blueprint";
  const scales = SCALE_SETS.find((s) => s === root.dataset.scales) ?? "carto";
  return { palette, theme: root.dataset.theme === "dark" ? "dark" : "light", scales };
}

interface SegmentedProps<T extends string> {
  label: string;
  value: T;
  options: readonly T[];
  labels: Record<T, string>;
  onChange: (value: T) => void;
  className?: string;
}

function Segmented<T extends string>({ label, value, options, labels, onChange, className }: SegmentedProps<T>) {
  return (
    <div role="radiogroup" aria-label={label} className={cn("inline-flex rounded-md border border-line bg-panel p-0.5", className)}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={value === o}
          onClick={() => onChange(o)}
          className={cn(
            "h-control-sm rounded-sm px-2 type-caption transition-colors duration-fast",
            value === o ? "bg-selected text-fg" : "text-fg-secondary hover:bg-hover hover:text-fg",
          )}
        >
          {labels[o]}
        </button>
      ))}
    </div>
  );
}

export interface PaletteSwitcherProps {
  value: Palette;
  onChange: (palette: Palette) => void;
  className?: string;
}

/** Перемикач палітри кольорів інтерфейсу: Blueprint, Carbon або Astro. Шкали даних карти не змінюються. */
export function PaletteSwitcher({ value, onChange, className }: PaletteSwitcherProps) {
  return (
    <Segmented
      label="Палітра кольорів"
      value={value}
      options={PALETTES}
      labels={PALETTE_LABELS}
      onChange={onChange}
      className={className}
    />
  );
}

export interface ThemeSwitcherProps {
  value: Theme;
  onChange: (theme: Theme) => void;
  className?: string;
}

/** Перемикач теми: світла або темна. */
export function ThemeSwitcher({ value, onChange, className }: ThemeSwitcherProps) {
  return (
    <Segmented
      label="Тема"
      value={value}
      options={["light", "dark"] as const}
      labels={THEME_LABELS}
      onChange={onChange}
      className={className}
    />
  );
}

export interface ScaleSetSwitcherProps {
  value: ScaleSet;
  onChange: (scales: ScaleSet) => void;
  className?: string;
}

/** Перемикач набору шкал даних карти й діаграм: CARTOColors або ColorBrewer. Палітра інтерфейсу не змінюється. */
export function ScaleSetSwitcher({ value, onChange, className }: ScaleSetSwitcherProps) {
  return (
    <Segmented
      label="Шкали карти"
      value={value}
      options={SCALE_SETS}
      labels={SCALE_SET_LABELS}
      onChange={onChange}
      className={className}
    />
  );
}
