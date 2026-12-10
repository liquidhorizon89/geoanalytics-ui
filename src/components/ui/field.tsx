import * as React from "react";
import { cn } from "../../lib/cn";

/** Спільна обгортка поля: підпис, підказка, помилка. */
export function Field({
  id,
  label,
  hint,
  error,
  children,
  className,
}: {
  id: string;
  label?: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {label && (
        <label htmlFor={id} className="type-label text-fg-secondary">
          {label}
        </label>
      )}
      {children}
      {(error || hint) && (
        <p id={`${id}-hint`} className="flex items-center gap-1 type-caption text-fg-secondary">
          {error && (
            <svg aria-hidden width="10" height="10" viewBox="0 0 12 12" className="shrink-0 text-status-critical">
              <path d="M6 0.5 11.5 6 6 11.5 0.5 6Z" fill="currentColor" />
            </svg>
          )}
          <span className={error ? "text-fg" : undefined}>{error ?? hint}</span>
        </p>
      )}
    </div>
  );
}

export const controlBase = [
  "h-control w-full rounded-md border border-line-control bg-panel px-2.5 type-body text-fg",
  "placeholder:text-fg-secondary",
  "aria-[invalid=true]:border-status-critical",
  "disabled:cursor-not-allowed disabled:border-line disabled:bg-disabled disabled:text-fg-disabled",
].join(" ");
