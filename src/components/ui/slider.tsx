// shadcn/ui (new-york-v4): Slider. Структура, API й data-slot — як в оригіналі.
// Відмінності від оригіналу: forwardRef (React 18), кольори й розміри з токенів; aria-label, aria-labelledby і aria-valuetext передаються повзунку, бо саме він має role="slider".
import * as React from "react";
import { Slider as SliderPrimitive } from "radix-ui";
import { cn } from "../../lib/cn";

/** Повзунок. Значення — масив: одне число для одного повзунка, два для діапазону. */
const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(function Slider(
  {
    className,
    defaultValue,
    value,
    min = 0,
    max = 100,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledby,
    "aria-valuetext": ariaValueText,
    ...props
  },
  ref,
) {
  const _values = React.useMemo(
    () => (Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min, max]),
    [value, defaultValue, min, max],
  );

  return (
    <SliderPrimitive.Root
      ref={ref}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        "relative flex h-4 w-full touch-none items-center select-none data-[disabled]:opacity-50",
        "data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-4 data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="relative grow overflow-hidden rounded-full bg-border data-[orientation=horizontal]:h-1 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1"
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="absolute bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
        />
      </SliderPrimitive.Track>
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          // Один повзунок отримує підпис і текст значення; у діапазоні Radix сам підписує мінімум і максимум.
          aria-label={_values.length === 1 ? ariaLabel : undefined}
          aria-labelledby={_values.length === 1 ? ariaLabelledby : undefined}
          aria-valuetext={_values.length === 1 ? ariaValueText : undefined}
          className="block size-3.5 shrink-0 rounded-full border-2 border-primary bg-panel shadow-sm transition-transform duration-fast hover:scale-110 disabled:pointer-events-none"
        />
      ))}
    </SliderPrimitive.Root>
  );
});

export { Slider };
