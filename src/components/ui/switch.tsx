// shadcn/ui (new-york-v4): Switch. Структура, API й data-slot — як в оригіналі.
// Відмінності від оригіналу: forwardRef (React 18), кольори й розміри з токенів «Геоаналітики».
import * as React from "react";
import { Switch as SwitchPrimitive } from "radix-ui";
import { cn } from "../../lib/cn";

/** Перемикач для налаштувань, що діють одразу (наприклад, «Показати підписи»). */
const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> & { size?: "sm" | "default" }
>(function Switch({ className, size = "default", ...props }, ref) {
  return (
    <SwitchPrimitive.Root
      ref={ref}
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch inline-flex shrink-0 items-center rounded-full border border-input bg-accent transition-colors duration-fast",
        "data-[size=default]:h-4 data-[size=default]:w-7 data-[size=sm]:h-3.5 data-[size=sm]:w-6",
        "data-[state=checked]:border-primary data-[state=checked]:bg-primary",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block translate-x-0.5 rounded-full bg-fg-secondary shadow-sm transition-transform duration-fast",
          "group-data-[size=default]/switch:size-3 group-data-[size=sm]/switch:size-2.5",
          "data-[state=checked]:translate-x-3 data-[state=checked]:bg-panel",
        )}
      />
    </SwitchPrimitive.Root>
  );
});

export { Switch };
