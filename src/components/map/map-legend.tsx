import { SourceFootnote, type SourceFootnoteProps } from "../data/source-footnote";
import { scaleColor, type MapScale } from "./scales";
import { cn } from "../../lib/cn";

export interface MapLegendProps {
  /** Назва показника. */
  title: string;
  unit?: string;
  scale?: MapScale;
  /** Підписи класів від найменшого значення: «< 20», «20–40»… До 5 для шкал, до 8 для категорій. */
  classes: string[];
  /** Показати клас «Немає даних» (або власний підпис). */
  noData?: boolean | string;
  /** Пояснення прозорості як рівня якості даних. */
  showQuality?: boolean;
  /** Як побудовано класи: «Квантилі серед громад області». */
  method?: string;
  source?: SourceFootnoteProps;
  className?: string;
}

/** Легенда хороплети: класи, «Немає даних», якість, метод і джерело. Фон напівпрозорий (surface-on-map): легенда лежить над картою. */
export function MapLegend({
  title,
  unit,
  scale = "default",
  classes,
  noData = true,
  showQuality = false,
  method,
  source,
  className,
}: MapLegendProps) {
  return (
    <section aria-label={`Легенда: ${title}`} className={cn("w-60 rounded-lg border border-line bg-on-map p-3 shadow-sm backdrop-blur-md", className)}>
      <h3 className="type-subheading text-fg">{title}</h3>
      {unit && <p className="type-caption text-fg-secondary">{unit}</p>}
      <ul className="mt-2 flex flex-col gap-1">
        {classes.map((label, i) => (
          <li key={`${label}-${i}`} className="flex items-center gap-2 type-body-sm text-fg tabular-nums">
            <span aria-hidden className="size-3.5 shrink-0 rounded-sm border border-line-subtle" style={{ background: scaleColor(scale, i) }} />
            {label}
          </li>
        ))}
        {noData && (
          <li className="flex items-center gap-2 type-body-sm text-fg">
            <span aria-hidden className="size-3.5 shrink-0 rounded-sm border border-line-subtle bg-nodata" />
            {typeof noData === "string" ? noData : "Немає даних"}
          </li>
        )}
      </ul>
      {showQuality && (
        <div className="mt-3 flex items-center gap-2 type-caption text-fg-secondary">
          <span className="flex gap-0.5" aria-hidden>
            {["high", "medium", "low"].map((q) => (
              <span
                key={q}
                className="size-3 rounded-sm"
                style={{ background: scaleColor(scale, 3), opacity: `var(--ga-opacity-quality-${q})` }}
              />
            ))}
          </span>
          Прозоріша заливка — нижча якість даних
        </div>
      )}
      {method && <p className="mt-2 type-caption text-fg-secondary">{method}</p>}
      {source && <SourceFootnote className="mt-1" {...source} />}
    </section>
  );
}
