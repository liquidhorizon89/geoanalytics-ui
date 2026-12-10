import { cn } from "../../lib/cn";

export type Status = "critical" | "serious" | "caution" | "normal" | "standby" | "off";

export const STATUS_LABELS: Record<Status, string> = {
  critical: "Критично",
  serious: "Серйозно",
  caution: "Увага",
  normal: "Норма",
  standby: "Очікування",
  off: "Вимкнено",
};

// Літеральні класи, щоб Tailwind їх знайшов.
const TEXT: Record<Status, string> = {
  critical: "text-status-critical",
  serious: "text-status-serious",
  caution: "text-status-caution",
  normal: "text-status-normal",
  standby: "text-status-standby",
  off: "text-status-off",
};

/**
 * Значок статусу: колір + форма (модель шести рівнів Astro UXDS).
 * Форма обов'язкова: за світлотою кольори статусів близькі, тож розрізняє їх саме форма.
 */
export function StatusSymbol({ status, size = 12, className }: { status: Status; size?: number; className?: string }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 12 12" className={cn("shrink-0", TEXT[status], className)}>
      {status === "critical" && <path d="M6 0.5 11.5 6 6 11.5 0.5 6Z" fill="currentColor" />}
      {status === "serious" && <path d="M6 1 11.5 11 0.5 11Z" fill="currentColor" />}
      {status === "caution" && <rect x="1.5" y="1.5" width="9" height="9" rx="1" fill="currentColor" />}
      {status === "normal" && <circle cx="6" cy="6" r="5" fill="currentColor" />}
      {status === "standby" && <circle cx="6" cy="6" r="4" fill="none" stroke="currentColor" strokeWidth="2" />}
      {status === "off" && (
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="6" cy="6" r="4.5" />
          <path d="M2.8 9.2 9.2 2.8" />
        </g>
      )}
    </svg>
  );
}

export interface StatusBadgeProps {
  status: Status;
  /** Власний підпис замість стандартного («Норма», «Критично»…). */
  label?: string;
  className?: string;
}

/** Статус об'єкта: значок-форма, колір і підпис. Ніколи лише колір. */
export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 type-body-sm text-fg", className)}>
      <StatusSymbol status={status} />
      {label ?? STATUS_LABELS[status]}
    </span>
  );
}
