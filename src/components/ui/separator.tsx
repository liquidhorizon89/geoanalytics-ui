// shadcn/ui (new-york-v4): Separator. Структура, API й data-slot — як в оригіналі.
// Відмінності від оригіналу: forwardRef (React 18).
import * as React from "react";
import { Separator as SeparatorPrimitive } from "radix-ui";
import { cn } from "../../lib/cn";

/** Тонка лінія між групами вмісту. */
const Separator = React.forwardRef<
  React.ElementRef<typeof SeparatorPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>
>(function Separator({ className, orientation = "horizontal", decorative = true, ...props }, ref) {
  return (
    <SeparatorPrimitive.Root
      ref={ref}
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className,
      )}
      {...props}
    />
  );
});

export { Separator };
