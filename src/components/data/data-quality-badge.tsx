import { cn } from "../../lib/cn";

export type Quality = "high" | "medium" | "low" | "missing";

export const QUALITY_LABELS: Record<Quality, string> = {
  high: "висока",
  medium: "середня",
  low: "низька",
  missing: "невідома",
};

const LEVEL: Record<Quality, number> = { high: 3, medium: 2, low: 1, missing: 0 };
const HEIGHT = ["h-1.5", "h-2.5", "h-3.5"];

export interface DataQualityBadgeProps {
  level: Quality;
  /** Лише поділки, підпис схований для екранного читача. */
  compact?: boolean;
  className?: string;
}

/** Якість даних: три поділки й підпис. Якість — не статус і не колір даних. */
export function DataQualityBadge({ level, compact = false, className }: DataQualityBadgeProps) {
  const filled = LEVEL[level];
  const text = `Якість даних: ${QUALITY_LABELS[level]}`;
  return (
    <span className={cn("inline-flex items-center gap-1.5 type-caption text-fg-secondary", className)} title={compact ? text : undefined}>
      <span aria-hidden className="flex items-end gap-0.5">
        {HEIGHT.map((h, i) => (
          <span
            key={h}
            className={cn("w-1 rounded-[1px] border border-quality", h, i < filled ? "bg-quality" : "bg-transparent")}
          />
        ))}
      </span>
      <span className={compact ? "sr-only" : undefined}>{text}</span>
    </span>
  );
}
