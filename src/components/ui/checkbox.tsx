import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { Check, Minus } from "lucide-react";
import { cn } from "../../lib/cn";

export interface CheckboxProps {
  label?: string;
  checked?: boolean | "indeterminate";
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  id?: string;
  className?: string;
  "aria-label"?: string;
}

/** Прапорець. Без підпису — обов'язковий aria-label. */
export function Checkbox({ label, checked, defaultChecked, onCheckedChange, disabled, id, className, ...rest }: CheckboxProps) {
  const auto = React.useId();
  const fieldId = id ?? auto;
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <CheckboxPrimitive.Root
        id={fieldId}
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={(v) => onCheckedChange?.(v === true)}
        disabled={disabled}
        aria-label={rest["aria-label"]}
        className={cn(
          "grid size-4 shrink-0 place-items-center rounded-sm border border-line-control bg-panel text-fg-on-intent",
          "data-[state=checked]:border-primary data-[state=checked]:bg-primary",
          "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary",
          "disabled:cursor-not-allowed disabled:border-line disabled:bg-disabled",
        )}
      >
        <CheckboxPrimitive.Indicator>
          {checked === "indeterminate" ? <Minus aria-hidden className="size-3" /> : <Check aria-hidden className="size-3" />}
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {label && (
        <label htmlFor={fieldId} className={cn("type-body-sm", disabled ? "text-fg-disabled" : "text-fg")}>
          {label}
        </label>
      )}
    </span>
  );
}

export interface SwitchProps {
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  id?: string;
  className?: string;
  "aria-label"?: string;
}

/** Перемикач для налаштувань, що діють одразу (наприклад, «Показати підписи»). */
export function Switch({ label, checked, defaultChecked, onCheckedChange, disabled, id, className, ...rest }: SwitchProps) {
  const auto = React.useId();
  const fieldId = id ?? auto;
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <SwitchPrimitive.Root
        id={fieldId}
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        aria-label={rest["aria-label"]}
        className={cn(
          "relative inline-flex h-4 w-7 shrink-0 items-center rounded-full border border-line-control bg-hover transition-colors duration-fast",
          "data-[state=checked]:border-primary data-[state=checked]:bg-primary",
          "disabled:cursor-not-allowed disabled:opacity-50",
        )}
      >
        <SwitchPrimitive.Thumb className="block size-3 translate-x-0.5 rounded-full bg-fg-secondary shadow-sm transition-transform duration-fast data-[state=checked]:translate-x-3 data-[state=checked]:bg-panel" />
      </SwitchPrimitive.Root>
      {label && (
        <label htmlFor={fieldId} className={cn("type-body-sm", disabled ? "text-fg-disabled" : "text-fg")}>
          {label}
        </label>
      )}
    </span>
  );
}
