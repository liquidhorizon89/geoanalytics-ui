// shadcn/ui (new-york-v4): Card. Структура, API й data-slot — як в оригіналі.
// Відмінності від оригіналу: forwardRef (React 18); відступи space-4 замість 24 px, кут radius-md, без тіні
// (глибину в системі дають межі); заголовок type-subheading, опис type-body-sm.
import * as React from "react";
import { cn } from "../../lib/cn";

/** Картка: рамка й фон surface-raised для діаграми, показника чи групи вмісту. */
const Card = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(function Card({ className, ...props }, ref) {
  return (
    <div
      ref={ref}
      data-slot="card"
      className={cn("flex flex-col gap-3 rounded-md border bg-card py-4 text-card-foreground", className)}
      {...props}
    />
  );
});

const CardHeader = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(function CardHeader(
  { className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      data-slot="card-header"
      className={cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1 px-4 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-4",
        className,
      )}
      {...props}
    />
  );
});

const CardTitle = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(function CardTitle(
  { className, ...props },
  ref,
) {
  return <div ref={ref} data-slot="card-title" className={cn("type-subheading", className)} {...props} />;
});

const CardDescription = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(function CardDescription(
  { className, ...props },
  ref,
) {
  return <div ref={ref} data-slot="card-description" className={cn("type-body-sm text-muted-foreground", className)} {...props} />;
});

const CardAction = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(function CardAction(
  { className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  );
});

const CardContent = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(function CardContent(
  { className, ...props },
  ref,
) {
  return <div ref={ref} data-slot="card-content" className={cn("px-4", className)} {...props} />;
});

const CardFooter = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(function CardFooter(
  { className, ...props },
  ref,
) {
  return <div ref={ref} data-slot="card-footer" className={cn("flex items-center px-4 [.border-t]:pt-4", className)} {...props} />;
});

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent };
