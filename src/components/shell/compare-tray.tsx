import { X } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "../../lib/cn";

/** Номер порівнюваної території (1–4): той самий на карті, у таблиці й у діаграмах. */
export function CompareNumber({ n, className }: { n: number; className?: string }) {
  return (
    <span
      aria-label={`Порівняння ${n}`}
      className={cn("inline-grid size-4 shrink-0 place-items-center rounded-full bg-map-selection text-fg-inverse type-caption", className)}
    >
      {n}
    </span>
  );
}

export interface CompareItem {
  id: string;
  name: string;
}

export interface CompareTrayProps {
  items: CompareItem[];
  max?: number;
  onRemove?: (id: string) => void;
  onClear?: () => void;
  className?: string;
}

/** Панель порівняння: до 4 закріплених територій з номерами. Спільна шкала для всіх. */
export function CompareTray({ items, max = 4, onRemove, onClear, className }: CompareTrayProps) {
  return (
    <section
      aria-label="Порівняння територій"
      className={cn("flex flex-wrap items-center gap-2 rounded-md border border-line bg-raised px-3 py-2 shadow-sm", className)}
    >
      <span className="type-label text-fg-secondary tabular-nums">
        Порівняння {items.length}/{max}
      </span>
      <ol className="flex flex-wrap gap-2">
        {items.map((it, i) => (
          <li key={it.id}>
            <span className="inline-flex h-control-sm items-center gap-1.5 rounded-sm border border-line-control bg-panel pl-1 pr-0.5 type-caption text-fg">
              <CompareNumber n={i + 1} />
              {it.name}
              {onRemove && (
                <button
                  type="button"
                  aria-label={`Прибрати з порівняння: ${it.name}`}
                  onClick={() => onRemove(it.id)}
                  className="grid size-5 place-items-center rounded-sm text-fg-secondary hover:bg-hover hover:text-fg"
                >
                  <X aria-hidden className="size-3" />
                </button>
              )}
            </span>
          </li>
        ))}
      </ol>
      {onClear && items.length > 0 && (
        <Button variant="ghost" size="sm" onClick={onClear}>
          Очистити
        </Button>
      )}
    </section>
  );
}
