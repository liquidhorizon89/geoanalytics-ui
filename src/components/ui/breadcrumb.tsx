// shadcn/ui (new-york-v4): Breadcrumb. Структура, API й data-slot — як в оригіналі.
// Відмінності від оригіналу: forwardRef (React 18), текст і відступи з токенів; довгі назви обрізаються трьома крапками.
import * as React from "react";
import { ChevronRight, MoreHorizontal } from "lucide-react";
import { Slot } from "radix-ui";
import { cn } from "../../lib/cn";

/** Шлях навігації. У «Геоаналітиці» — шлях території: Україна → область → район → громада. */
const Breadcrumb = React.forwardRef<HTMLElement, React.ComponentPropsWithoutRef<"nav">>(function Breadcrumb(
  { className, ...props },
  ref,
) {
  return <nav ref={ref} aria-label="breadcrumb" data-slot="breadcrumb" className={cn("min-w-0", className)} {...props} />;
});

const BreadcrumbList = React.forwardRef<HTMLOListElement, React.ComponentPropsWithoutRef<"ol">>(function BreadcrumbList(
  { className, ...props },
  ref,
) {
  return (
    <ol
      ref={ref}
      data-slot="breadcrumb-list"
      className={cn("flex min-w-0 items-center gap-1 type-body-sm text-muted-foreground", className)}
      {...props}
    />
  );
});

const BreadcrumbItem = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<"li">>(function BreadcrumbItem(
  { className, ...props },
  ref,
) {
  return <li ref={ref} data-slot="breadcrumb-item" className={cn("inline-flex min-w-0 items-center gap-1", className)} {...props} />;
});

const BreadcrumbLink = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentPropsWithoutRef<"a"> & { asChild?: boolean }
>(function BreadcrumbLink({ asChild, className, ...props }, ref) {
  const Comp = asChild ? Slot.Root : "a";
  return (
    <Comp
      ref={ref}
      data-slot="breadcrumb-link"
      className={cn("truncate transition-colors duration-fast hover:text-foreground hover:underline", className)}
      {...props}
    />
  );
});

const BreadcrumbPage = React.forwardRef<HTMLSpanElement, React.ComponentPropsWithoutRef<"span">>(function BreadcrumbPage(
  { className, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("truncate text-foreground", className)}
      {...props}
    />
  );
});

const BreadcrumbSeparator = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<"li">>(function BreadcrumbSeparator(
  { children, className, ...props },
  ref,
) {
  return (
    <li
      ref={ref}
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("shrink-0 [&>svg]:size-3.5", className)}
      {...props}
    >
      {children ?? <ChevronRight />}
    </li>
  );
});

const BreadcrumbEllipsis = React.forwardRef<HTMLSpanElement, React.ComponentPropsWithoutRef<"span">>(function BreadcrumbEllipsis(
  { className, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn("flex size-control-sm items-center justify-center", className)}
      {...props}
    >
      <MoreHorizontal className="size-4" />
      <span className="sr-only">Ще</span>
    </span>
  );
});

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
};
