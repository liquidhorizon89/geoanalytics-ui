import { cn } from "../../lib/cn";
import { THEMES, type Theme } from "../../tokens/tokens";

export const THEME_LABELS: Record<Theme, string> = { light: "Світла", dark: "Темна" };

/** Застосовує тему до всієї сторінки: атрибут data-theme на <html>. Лише на <html>: стандартні змінні shadcn обчислюються на :root. */
export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

/** Поточна тема з атрибута <html>. */
export function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export interface ThemeSwitcherProps {
  value: Theme;
  onChange: (theme: Theme) => void;
  className?: string;
}

/** Перемикач теми: світла або темна. */
export function ThemeSwitcher({ value, onChange, className }: ThemeSwitcherProps) {
  return (
    <div role="radiogroup" aria-label="Тема" className={cn("inline-flex rounded-md border border-line bg-panel p-0.5", className)}>
      {THEMES.map((theme) => (
        <button
          key={theme}
          type="button"
          role="radio"
          aria-checked={value === theme}
          onClick={() => onChange(theme)}
          className={cn(
            "h-control-sm rounded-sm px-2 type-caption transition-colors duration-fast",
            value === theme ? "bg-selected text-fg" : "text-fg-secondary hover:bg-hover hover:text-fg",
          )}
        >
          {THEME_LABELS[theme]}
        </button>
      ))}
    </div>
  );
}
