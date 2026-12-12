import * as React from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "../../lib/cn";

export type Basemap = "light" | "dark" | "none";

const BASEMAP_LABELS: Record<Basemap, string> = { light: "Світла", dark: "Темна", none: "Без підкладки" };

export interface BasemapSwitcherProps {
  value: Basemap;
  onChange: (value: Basemap) => void;
  options?: Basemap[];
  className?: string;
}

/** Перемикач підкладки. Для хороплет часто найчистіше «Без підкладки». */
export function BasemapSwitcher({ value, onChange, options = ["light", "dark", "none"], className }: BasemapSwitcherProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Підкладка карти"
      className={cn("inline-flex rounded-md border border-line bg-on-map p-0.5 shadow-sm backdrop-blur-md", className)}
    >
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
          {BASEMAP_LABELS[o]}
        </button>
      ))}
    </div>
  );
}

/** Лінійка масштабу (для прототипів; у застосунку — L.control.scale з нашими стилями). */
export function ScaleBar({ label, width = 80, className }: { label: string; width?: number; className?: string }) {
  return (
    <div className={cn("inline-flex flex-col items-start", className)}>
      <span
        className="border-x-[1.5px] border-b-[1.5px] border-fg-secondary bg-on-map px-1 type-caption text-fg-secondary backdrop-blur-md"
        style={{ width }}
      >
        {label}
      </span>
    </div>
  );
}

export interface MapControlsProps {
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  basemap?: Basemap;
  onBasemapChange?: (value: Basemap) => void;
  scaleLabel?: string;
  scaleWidth?: number;
  attribution?: React.ReactNode;
  className?: string;
}

/**
 * Контроли карти в позиціях Leaflet: зум угорі ліворуч, масштаб унизу ліворуч,
 * атрибуція внизу праворуч, підкладка вгорі праворуч. Кладеться поверх контейнера карти.
 * Зум, підкладка й масштаб мають напівпрозорий фон surface-on-map; атрибуція суцільна, бо в ній посилання.
 */
export function MapControls({
  onZoomIn,
  onZoomOut,
  basemap,
  onBasemapChange,
  scaleLabel,
  scaleWidth,
  attribution,
  className,
}: MapControlsProps) {
  const btn =
    "grid size-[var(--ga-size-control-md)] place-items-center text-fg hover:bg-hover disabled:text-fg-disabled";
  return (
    <div className={cn("pointer-events-none absolute inset-0", className)}>
      {(onZoomIn || onZoomOut) && (
        <div className="pointer-events-auto absolute left-3 top-3 flex flex-col overflow-hidden rounded-md border border-line bg-on-map shadow-sm backdrop-blur-md">
          <button type="button" aria-label="Збільшити" onClick={onZoomIn} className={cn(btn, "border-b border-line-subtle")}>
            <Plus aria-hidden className="size-4" />
          </button>
          <button type="button" aria-label="Зменшити" onClick={onZoomOut} className={btn}>
            <Minus aria-hidden className="size-4" />
          </button>
        </div>
      )}
      {basemap && onBasemapChange && (
        <BasemapSwitcher className="pointer-events-auto absolute right-3 top-3" value={basemap} onChange={onBasemapChange} />
      )}
      {scaleLabel && <ScaleBar className="absolute bottom-3 left-3" label={scaleLabel} width={scaleWidth} />}
      {attribution && (
        <div className="pointer-events-auto absolute bottom-0 right-0 rounded-tl-sm bg-raised px-1.5 type-caption text-fg-secondary">
          {attribution}
        </div>
      )}
    </div>
  );
}
