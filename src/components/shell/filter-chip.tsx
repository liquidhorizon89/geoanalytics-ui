import { X } from "lucide-react";
import { cn } from "../../lib/cn";

export interface FilterChipProps {
  /** Активний фільтр так, як його прочитають: «Населення > 10 тис.». */
  label: string;
  onRemove?: () => void;
  className?: string;
}

/** Активний фільтр із кнопкою зняття. */
export function FilterChip({ label, onRemove, className }: FilterChipProps) {
  return (
    <span
      className={cn(
        "inline-flex h-control-sm items-center gap-1 rounded-sm border border-line bg-panel pl-2 type-caption text-fg",
        onRemove ? "pr-0.5" : "pr-2",
        className,
      )}
    >
      {label}
      {onRemove && (
        <button
          type="button"
          aria-label={`Зняти фільтр: ${label}`}
          onClick={onRemove}
          className="grid size-5 place-items-center rounded-sm text-fg-secondary hover:bg-hover hover:text-fg"
        >
          <X aria-hidden className="size-3" />
        </button>
      )}
    </span>
  );
}
