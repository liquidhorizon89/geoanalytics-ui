import * as React from "react";
import { Button, type ButtonProps } from "./button";
import { Tooltip } from "./tooltip";
import { cn } from "../../lib/cn";

export interface IconButtonProps extends Omit<ButtonProps, "children" | "icon" | "asChild"> {
  /** Обов'язковий підпис: його читає екранний читач і показує підказка. */
  label: string;
  icon: React.ReactNode;
  /** Показувати підказку з підписом (за замовчуванням так). */
  showTooltip?: boolean;
  tooltipSide?: "top" | "right" | "bottom" | "left";
}

/** Квадратна кнопка лише зі значком. Завжди має підпис. */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, icon, showTooltip = true, tooltipSide = "top", variant = "ghost", className, ...props },
  ref,
) {
  const button = (
    <Button
      ref={ref}
      variant={variant}
      aria-label={label}
      className={cn("aspect-square px-0", className)}
      {...props}
    >
      {icon}
    </Button>
  );
  return showTooltip ? (
    <Tooltip content={label} side={tooltipSide}>
      {button}
    </Tooltip>
  ) : (
    button
  );
});
