import * as React from "react";
import { Field, controlBase } from "./field";
import { cn } from "../../lib/cn";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  hint?: string;
  /** Текст помилки. Позначається значком і рамкою, а не червоним текстом. */
  error?: string;
}

/** Текстове поле з підписом, підказкою й станом помилки. */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, id, className, ...props },
  ref,
) {
  const auto = React.useId();
  const fieldId = id ?? auto;
  return (
    <Field id={fieldId} label={label} hint={hint} error={error}>
      <input
        ref={ref}
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${fieldId}-hint` : undefined}
        className={cn(controlBase, className)}
        {...props}
      />
    </Field>
  );
});
