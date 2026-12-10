import * as React from "react";
import { CircleSlash, LoaderCircle, SearchX, TriangleAlert } from "lucide-react";
import { cn } from "../../lib/cn";

export type EmptyStateVariant = "no-data" | "not-found" | "error" | "loading";

const DEFAULTS: Record<EmptyStateVariant, { title: string; icon: React.ComponentType<{ className?: string }> }> = {
  "no-data": { title: "Немає даних для цього рівня", icon: CircleSlash },
  "not-found": { title: "Нічого не знайдено", icon: SearchX },
  error: { title: "Не вдалося завантажити дані", icon: TriangleAlert },
  loading: { title: "Завантаження…", icon: LoaderCircle },
};

export interface EmptyStateProps {
  variant?: EmptyStateVariant;
  title?: string;
  /** Що сталося і що можна зробити. */
  description?: string;
  /** Дія: «Скинути фільтри», «Спробувати ще раз». */
  action?: React.ReactNode;
  className?: string;
}

/** Порожній стан будь-якого блоку з даними: немає даних, нічого не знайдено, помилка, завантаження. */
export function EmptyState({ variant = "no-data", title, description, action, className }: EmptyStateProps) {
  const { title: defaultTitle, icon: Icon } = DEFAULTS[variant];
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn("flex flex-col items-center justify-center gap-2 px-6 py-8 text-center", className)}
    >
      <Icon aria-hidden className={cn("size-5 text-fg-secondary", variant === "loading" && "animate-spin")} />
      <p className="type-subheading text-fg">{title ?? defaultTitle}</p>
      {description && <p className="max-w-80 type-body-sm text-fg-secondary">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
