// shadcn/ui (new-york-v4): Button. Структура, API й data-slot — як в оригіналі.
// Відмінності від оригіналу: forwardRef (React 18), кольори станів, розміри й текст із токенів «Геоаналітики».
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "../../lib/cn";

const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md whitespace-nowrap select-none",
    "transition-colors duration-fast ease-standard",
    "disabled:pointer-events-none disabled:border-transparent disabled:bg-disabled disabled:text-fg-disabled",
    "aria-invalid:border-status-critical",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        /** Основна дія екрана. Одна на панель. */
        default: "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active",
        /** Видалення, скидання. */
        destructive: "bg-destructive text-primary-foreground hover:bg-danger-hover active:bg-danger-active",
        /** Звичайні дії. */
        outline: "border border-input bg-panel text-foreground hover:bg-accent active:bg-selected",
        /** Другорядна дія із заливкою, коли рамка зайва. */
        secondary: "bg-secondary text-secondary-foreground hover:bg-selected active:bg-selected",
        /** Дії в щільних місцях: таблиці, заголовки панелей. */
        ghost: "text-foreground hover:bg-accent active:bg-selected disabled:bg-transparent",
        link: "text-link underline-offset-4 hover:underline disabled:bg-transparent",
      },
      size: {
        default: "h-control px-3 type-body",
        xs: "h-control-sm gap-1 px-2 type-caption [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-control-sm gap-1 px-2 type-caption [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-control-lg px-4 type-body",
        icon: "size-control",
        "icon-xs": "size-control-sm [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm": "size-control-sm [&_svg:not([class*='size-'])]:size-3.5",
        "icon-lg": "size-control-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export type ButtonProps = React.ComponentPropsWithoutRef<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Рендерить дочірній елемент (наприклад, посилання) зі стилями кнопки. */
    asChild?: boolean;
  };

/** Кнопка. Варіанти: default, outline, secondary, ghost, destructive, link. */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "default", size = "default", asChild = false, type, ...props },
  ref,
) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      ref={ref}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      type={asChild ? undefined : (type ?? "button")}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
});

export { Button, buttonVariants };
