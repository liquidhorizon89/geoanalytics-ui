import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "../../lib/cn";

export interface SliderProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  className?: string;
  /** Обов'язковий підпис повзунка для екранного читача. */
  "aria-label": string;
  /** Текст значення для екранного читача, наприклад «70 %» або «березень 2026». */
  valueText?: string;
}

/** Повзунок одного значення. Основа для прозорості шару й часового повзунка. */
export function Slider({ value, onValueChange, min = 0, max = 100, step = 1, disabled, className, valueText, ...rest }: SliderProps) {
  return (
    <SliderPrimitive.Root
      value={[value]}
      onValueChange={(v) => onValueChange(v[0] ?? value)}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      className={cn("relative flex h-4 w-full touch-none items-center select-none", className)}
    >
      <SliderPrimitive.Track className="relative h-1 grow overflow-hidden rounded-full bg-line">
        <SliderPrimitive.Range className="absolute h-full bg-primary" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        aria-label={rest["aria-label"]}
        aria-valuetext={valueText}
        className="block size-3.5 rounded-full border-2 border-primary bg-panel shadow-sm transition-transform duration-fast hover:scale-110 disabled:border-line"
      />
    </SliderPrimitive.Root>
  );
}
