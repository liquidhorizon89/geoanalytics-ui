import * as React from "react";
import { Button, type ButtonProps } from "./button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";

const ICON_SIZE = { sm: "icon-sm", default: "icon", lg: "icon-lg" } as const;

export interface IconButtonProps extends Omit<ButtonProps, "children" | "asChild" | "size"> {
  /** Обов'язковий підпис: його читає екранний читач і показує підказка. */
  label: string;
  icon: React.ReactNode;
  size?: keyof typeof ICON_SIZE;
  /** Показувати підказку з підписом (за замовчуванням так). */
  showTooltip?: boolean;
  tooltipSide?: "top" | "right" | "bottom" | "left";
}

/** Квадратна кнопка лише зі значком: Button size="icon" з обов'язковим підписом і підказкою. */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, icon, size = "default", showTooltip = true, tooltipSide = "top", variant = "ghost", ...props },
  ref,
) {
  const button = (
    <Button ref={ref} variant={variant} size={ICON_SIZE[size]} aria-label={label} {...props}>
      {icon}
    </Button>
  );
  if (!showTooltip) return button;
  // Власний TooltipProvider, щоб кнопка працювала й без провайдера в корені застосунку.
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>{button}</TooltipTrigger>
        <TooltipContent side={tooltipSide}>{label}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
});
