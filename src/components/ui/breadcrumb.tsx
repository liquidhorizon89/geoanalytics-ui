import { ChevronRight } from "lucide-react";
import { cn } from "../../lib/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onSelect?: () => void;
}

export interface BreadcrumbProps {
  /** Від найширшої території до поточної: Україна → область → район → громада → об'єкт. */
  items: BreadcrumbItem[];
  className?: string;
}

/** Шлях території. Останній пункт — поточний, не посилання. */
export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Територія" className={cn("min-w-0", className)}>
      <ol className="flex min-w-0 items-center gap-1 type-body-sm text-fg-secondary">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex min-w-0 items-center gap-1">
              {i > 0 && <ChevronRight aria-hidden className="size-3.5 shrink-0" />}
              {last ? (
                <span aria-current="page" className="truncate text-fg">
                  {item.label}
                </span>
              ) : item.href ? (
                <a href={item.href} className="truncate hover:text-fg hover:underline">
                  {item.label}
                </a>
              ) : (
                <button type="button" onClick={item.onSelect} className="truncate hover:text-fg hover:underline">
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
