import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { DataQualityBadge, type Quality } from "./data-quality-badge";
import { SourceFootnote, type SourceFootnoteProps } from "./source-footnote";
import { cn } from "../../lib/cn";

export interface KpiCardProps {
  title: string;
  /** Значення, вже відформатоване: «1 240», «64,2». */
  value: string;
  unit?: string;
  /** Контекст для порівняння: «Медіана області: 58». */
  context?: { label: string; value: string };
  /** Зміна за період. Колір не використовується: напрям показує стрілка, сенс — текст. */
  trend?: { direction: "up" | "down" | "flat"; text: string };
  quality?: Quality;
  source?: SourceFootnoteProps;
  compact?: boolean;
  className?: string;
}

const TREND_ICON = { up: ArrowUpRight, down: ArrowDownRight, flat: ArrowRight };

/** Картка показника: значення, контекст, тренд, якість і джерело. */
export function KpiCard({ title, value, unit, context, trend, quality, source, compact = false, className }: KpiCardProps) {
  const Trend = trend ? TREND_ICON[trend.direction] : null;
  return (
    <section
      aria-label={title}
      className={cn("flex flex-col gap-2 rounded-md border border-line bg-raised", compact ? "p-3" : "p-4", className)}
    >
      <header className="flex items-start justify-between gap-2">
        <h3 className="type-label text-fg-secondary">{title}</h3>
        {quality && <DataQualityBadge level={quality} compact />}
      </header>
      <p className="flex items-baseline gap-1">
        <span className={cn(compact ? "type-kpi-sm" : "type-kpi", "text-fg")}>{value}</span>
        {unit && <span className="type-body-sm text-fg-secondary">{unit}</span>}
      </p>
      {(context || trend) && (
        <div className="flex flex-wrap gap-x-3 gap-y-1 type-body-sm text-fg-secondary">
          {context && (
            <span>
              {context.label}: <span className="text-fg tabular-nums">{context.value}</span>
            </span>
          )}
          {trend && Trend && (
            <span className="inline-flex items-center gap-1">
              <Trend aria-hidden className="size-3.5" />
              {trend.text}
            </span>
          )}
        </div>
      )}
      {source && <SourceFootnote {...source} />}
    </section>
  );
}
