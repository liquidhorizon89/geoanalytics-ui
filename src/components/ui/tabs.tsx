// shadcn/ui (new-york-v4): Tabs. Структура, API й data-slot — як в оригіналі.
// Відмінності від оригіналу: forwardRef (React 18), кольори й розміри з токенів; варіант за замовчуванням — line (підкреслення), бо так виглядають вкладки в «Геоаналітиці».
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Tabs as TabsPrimitive } from "radix-ui";
import { cn } from "../../lib/cn";

/** Вкладки: 2–4 розділи одного контексту (наприклад, «Профіль», «Динаміка», «Джерела»). */
const Tabs = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>
>(function Tabs({ className, orientation = "horizontal", ...props }, ref) {
  return (
    <TabsPrimitive.Root
      ref={ref}
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={cn("group/tabs flex gap-4 data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  );
});

const tabsListVariants = cva(
  "group/tabs-list inline-flex items-center text-muted-foreground group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col",
  {
    variants: {
      variant: {
        /** Сегменти на сірому тлі: для перемикання режимів у щільних місцях. */
        default: "w-fit justify-center rounded-md bg-muted p-0.5 group-data-[orientation=horizontal]/tabs:h-control",
        /** Підкреслення активної вкладки: основний вигляд вкладок у панелях. */
        line: "gap-4 group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=horizontal]/tabs:border-b group-data-[orientation=horizontal]/tabs:border-line-subtle group-data-[orientation=vertical]/tabs:items-stretch group-data-[orientation=vertical]/tabs:gap-1 group-data-[orientation=vertical]/tabs:border-r group-data-[orientation=vertical]/tabs:border-line-subtle",
      },
    },
    defaultVariants: {
      variant: "line",
    },
  },
);

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> & VariantProps<typeof tabsListVariants>
>(function TabsList({ className, variant = "line", ...props }, ref) {
  return (
    <TabsPrimitive.List
      ref={ref}
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  );
});

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(function TabsTrigger({ className, ...props }, ref) {
  return (
    <TabsPrimitive.Trigger
      ref={ref}
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex items-center justify-center gap-1.5 whitespace-nowrap type-body-sm text-fg-secondary transition-colors duration-fast",
        "hover:text-foreground data-[state=active]:text-foreground disabled:pointer-events-none disabled:text-fg-disabled",
        "group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        // default: сегмент із заливкою активної вкладки
        "group-data-[variant=default]/tabs-list:h-full group-data-[variant=default]/tabs-list:flex-1 group-data-[variant=default]/tabs-list:rounded-sm group-data-[variant=default]/tabs-list:px-2 group-data-[variant=default]/tabs-list:data-[state=active]:bg-panel group-data-[variant=default]/tabs-list:data-[state=active]:shadow-sm",
        // line: підкреслення активної вкладки поверх лінії списку
        "group-data-[variant=line]/tabs-list:h-control group-data-[variant=line]/tabs-list:border-transparent group-data-[variant=line]/tabs-list:data-[state=active]:border-primary",
        "group-data-[orientation=horizontal]/tabs:group-data-[variant=line]/tabs-list:-mb-px group-data-[orientation=horizontal]/tabs:group-data-[variant=line]/tabs-list:border-b-2",
        "group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:-mr-px group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:border-r-2 group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:pr-3",
        className,
      )}
      {...props}
    />
  );
});

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(function TabsContent({ className, ...props }, ref) {
  return <TabsPrimitive.Content ref={ref} data-slot="tabs-content" className={cn("flex-1", className)} {...props} />;
});

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
