// shadcn/ui (new-york-v4): Label. Структура, API й data-slot — як в оригіналі.
// Відмінності від оригіналу: forwardRef (React 18), текст із токенів «Геоаналітики».
import * as React from "react";
import { Label as LabelPrimitive } from "radix-ui";
import { cn } from "../../lib/cn";

/** Підпис елемента форми. Прив'язується через htmlFor. */
const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(function Label({ className, ...props }, ref) {
  return (
    <LabelPrimitive.Root
      ref={ref}
      data-slot="label"
      className={cn(
        "flex items-center gap-2 type-label text-fg-secondary select-none",
        "group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:text-fg-disabled",
        "peer-disabled:cursor-not-allowed peer-disabled:text-fg-disabled",
        className,
      )}
      {...props}
    />
  );
});

export { Label };
