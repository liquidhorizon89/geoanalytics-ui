// shadcn/ui (new-york-v4): Input. Структура, API й data-slot — як в оригіналі.
// Відмінності від оригіналу: forwardRef (React 18), висота, текст і стани з токенів «Геоаналітики».
import * as React from "react";
import { cn } from "../../lib/cn";

export type InputProps = React.ComponentPropsWithoutRef<"input">;

/** Текстове поле. Підпис, підказку й помилку дає Field. */
const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input({ className, type, ...props }, ref) {
  return (
    <input
      ref={ref}
      type={type}
      data-slot="input"
      className={cn(
        "h-control w-full min-w-0 rounded-md border border-input bg-panel px-2.5 type-body text-foreground",
        "transition-colors duration-fast selection:bg-selected placeholder:text-muted-foreground",
        "file:inline-flex file:h-6 file:border-0 file:bg-transparent file:type-caption file:text-foreground",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-border disabled:bg-disabled disabled:text-fg-disabled",
        "aria-invalid:border-status-critical",
        className,
      )}
      {...props}
    />
  );
});

export { Input };
