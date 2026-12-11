import { cn } from "../../lib/cn";
import type { Palette, Theme } from "../../tokens/tokens";

export const PALETTE_LABELS: Record<Palette, string> = { blueprint: "Blueprint", carbon: "Carbon" };
export const THEME_LABELS: Record<Theme, string> = { light: "Світла", dark: "Темна" };

/**
 * Застосовує палітру й тему до всієї сторінки: атрибути data-palette і data-theme на <html>.
 * Лише на <html>: стандартні змінні shadcn обчислюються на :root.
 */
export function applyAppearance({ palette, theme }: { palette?: Palette; theme?: Theme }) {
  const root = document.documentElement;
  if (palette) {
    if (palette === "blueprint") delete root.dataset.palette;
    else root.dataset.palette = palette;
  }
  if (theme) root.dataset.theme = theme;
}

/** Поточні палітра й тема з атрибутів <html>. */
export function readAppearance(): { palette: Palette; theme: Theme } {
  const root = document.documentElement;
  return {
    palette: root.dataset.palette === "carbon" ? "carbon" : "blueprint",
    theme: root.dataset.theme === "dark" ? "dark" : "light",
  };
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

/** Перемикач палітри кольорів інтерфейсу: Blueprint або Carbon. Шкали даних карти не змінюються. */
export function PaletteSwitcher({ value, onChange, className }: PaletteSwitcherProps) {
  return (
    <Segmented
      label="Палітра кольорів"
      value={value}
      options={["blueprint", "carbon"] as const}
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
