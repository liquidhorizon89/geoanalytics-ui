import * as React from "react";
import { Field, FieldDescription, FieldLabel } from "../ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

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
  const id = React.useId();
  const current = indicators.find((i) => i.id === value);
  const hasNote = Boolean(current && (current.description || current.unit));
  return (
    <Field className={className}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className="w-full" aria-describedby={hasNote ? `${id}-note` : undefined}>
          <SelectValue placeholder="Виберіть…" />
        </SelectTrigger>
        <SelectContent>
          {indicators.map((i) => (
            <SelectItem key={i.id} value={i.id}>
              {i.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {current && hasNote && (
        <FieldDescription id={`${id}-note`} className="mt-1">
          {current.description}
          {current.unit && <> Одиниця: {current.unit}.</>}
        </FieldDescription>
      )}
    </Field>
  );
}
