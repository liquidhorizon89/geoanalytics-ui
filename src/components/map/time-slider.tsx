import { Slider } from "../ui/slider";
import { cn } from "../../lib/cn";

export interface TimeSliderProps {
  /** Дискретні періоди в порядку часу: «2024 Q1», «березень 2026»… */
  periods: string[];
  /** Індекс поточного періоду. */
  value: number;
  onChange: (index: number) => void;
  label?: string;
  className?: string;
}

/** Часовий повзунок із дискретними періодами. Поточна дата завжди видна текстом. */
export function TimeSlider({ periods, value, onChange, label = "Період", className }: TimeSliderProps) {
  const current = periods[value] ?? "";
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="type-label text-fg-secondary">{label}</span>
        <span className="type-body-sm text-fg">Станом на: {current}</span>
      </div>
      <Slider
        aria-label={label}
        min={0}
        max={Math.max(periods.length - 1, 0)}
        step={1}
        value={[value]}
        onValueChange={(v) => onChange(v[0] ?? value)}
        aria-valuetext={current}
      />
      <div className="flex justify-between type-caption text-fg-secondary">
        <span>{periods[0]}</span>
        <span>{periods[periods.length - 1]}</span>
      </div>
    </div>
  );
}
