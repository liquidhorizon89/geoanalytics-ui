import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md select-none",
    "transition-colors duration-fast ease-standard",
    "disabled:pointer-events-none disabled:border-transparent disabled:bg-disabled disabled:text-fg-disabled",
    "[&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        /** Основна дія екрана. Одна на панель. */
        primary: "bg-primary text-fg-on-intent hover:bg-primary-hover active:bg-primary-active",
        /** Звичайні дії. */
        secondary: "border border-line-control bg-panel text-fg hover:bg-hover active:bg-selected",
        /** Дії в щільних місцях: таблиці, заголовки панелей. */
        ghost: "text-fg hover:bg-hover active:bg-selected",
        /** Видалення, скидання. */
        danger: "bg-danger text-fg-on-intent hover:bg-danger-hover active:bg-danger-active",
      },
      size: {
        md: "h-control px-3 type-body [&_svg]:size-4",
        sm: "h-control-sm px-2 type-caption [&_svg]:size-3.5",
      },
    },
    defaultVariants: { variant: "secondary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Значок зліва від тексту. */
  icon?: React.ReactNode;
  /** Рендерить дочірній елемент (наприклад, посилання) зі стилями кнопки. */
  asChild?: boolean;
}

/** Кнопка. Варіанти: primary, secondary, ghost, danger; розміри md і sm. */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant, size, icon, asChild = false, children, type, ...props },
  ref,
) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      ref={ref}
      type={asChild ? undefined : (type ?? "button")}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {icon}
          {children}
        </>
      )}
    </Comp>
  );
});
