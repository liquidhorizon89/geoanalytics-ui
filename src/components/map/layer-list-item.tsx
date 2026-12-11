import { Checkbox } from "../ui/checkbox";
import { Slider } from "../ui/slider";
import { scaleColor, type MapScale } from "./scales";
import { cn } from "../../lib/cn";

export interface LayerListItemProps {
  name: string;
  description?: string;
  visible: boolean;
  onVisibleChange: (visible: boolean) => void;
  /** Прозорість шару від 0 до 1. Без обробника повзунок не показується. */
  opacity?: number;
  onOpacityChange?: (opacity: number) => void;
  /** Міні-легенда: шкала шару. */
  scale?: MapScale;
  /** Або один колір лінії чи точок: CSS-змінна токена, наприклад var(--ga-map-boundary-raion). */
  swatch?: string;
  className?: string;
}

/** Рядок списку шарів: видимість, прозорість, міні-легенда. */
export function LayerListItem({
  name,
  description,
  visible,
  onVisibleChange,
  opacity = 1,
  onOpacityChange,
  scale,
  swatch,
  className,
}: LayerListItemProps) {
  return (
    <div className={cn("flex flex-col gap-2 rounded-md px-2 py-2 hover:bg-hover", className)}>
      <div className="flex items-center gap-2">
        <Checkbox checked={visible} onCheckedChange={(v) => onVisibleChange(v === true)} aria-label={`Показати шар «${name}»`} />
        <div className="min-w-0 flex-1">
          <p className={cn("truncate type-body-sm", visible ? "text-fg" : "text-fg-secondary")}>{name}</p>
          {description && <p className="truncate type-caption text-fg-secondary">{description}</p>}
        </div>
        {scale && (
          <span aria-hidden className="flex overflow-hidden rounded-sm border border-line-subtle">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="h-2.5 w-2" style={{ background: scaleColor(scale, i) }} />
            ))}
          </span>
        )}
        {!scale && swatch && <span aria-hidden className="h-0.5 w-5 rounded-full" style={{ background: swatch }} />}
      </div>
      {onOpacityChange && visible && (
        <div className="flex items-center gap-2 pl-6">
          <span className="w-20 type-caption text-fg-secondary">Прозорість</span>
          <Slider
            aria-label={`Прозорість шару «${name}»`}
            value={[Math.round(opacity * 100)]}
            onValueChange={(v) => onOpacityChange((v[0] ?? 0) / 100)}
            aria-valuetext={`${Math.round(opacity * 100)} %`}
          />
          <span className="w-9 text-right type-caption text-fg-secondary tabular-nums">{Math.round(opacity * 100)}%</span>
        </div>
      )}
    </div>
  );
}
