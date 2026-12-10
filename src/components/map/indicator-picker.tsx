import { Select } from "../ui/select";
import { cn } from "../../lib/cn";

export interface Indicator {
  id: string;
  name: string;
  unit?: string;
  /** Коротко про методику: що рахується і як. */
  description?: string;
}

export interface IndicatorPickerProps {
  indicators: Indicator[];
  value: string;
  onChange: (id: string) => void;
  label?: string;
  className?: string;
}

/** Вибір одного показника для карти з описом методики під ним. На карті одночасно одна змінна. */
export function IndicatorPicker({ indicators, value, onChange, label = "Показник", className }: IndicatorPickerProps) {
  const current = indicators.find((i) => i.id === value);
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Select label={label} options={indicators.map((i) => ({ value: i.id, label: i.name }))} value={value} onValueChange={onChange} />
      {current && (current.description || current.unit) && (
        <p className="type-caption text-fg-secondary">
          {current.description}
          {current.unit && <> Одиниця: {current.unit}.</>}
        </p>
      )}
    </div>
  );
}
