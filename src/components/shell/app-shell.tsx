import * as React from "react";
import { TooltipProvider } from "../ui/tooltip";
import { cn } from "../../lib/cn";

export interface AppShellProps {
  /** Назва застосунку або екрана. */
  title: string;
  /** Зазвичай Breadcrumb території. */
  breadcrumb?: React.ReactNode;
  /** Дата стану даних: «березень 2026». */
  asOf?: string;
  /** Кнопки праворуч у верхній панелі: експорт, тема. */
  headerActions?: React.ReactNode;
  /** Ліва панель (SidePanel side="left"). */
  left?: React.ReactNode;
  /** Права панель (SidePanel side="right"). */
  right?: React.ReactNode;
  /** Нижня панель: таблиця атрибутів, часовий повзунок. */
  bottom?: React.ReactNode;
  /** Карта. Leaflet ізольовано: його z-index не виходять за межі області карти. */
  children: React.ReactNode;
  className?: string;
}

/** Оболонка аналітичного екрана: верхня панель, ліва й права панелі, карта, нижня панель. */
export function AppShell({ title, breadcrumb, asOf, headerActions, left, right, bottom, children, className }: AppShellProps) {
  return (
    // Спільний провайдер підказок: одна затримка на весь екран.
    <TooltipProvider>
      <div className={cn("flex h-dvh min-h-0 flex-col bg-canvas text-fg", className)}>
        <header className="z-panel flex h-12 shrink-0 items-center gap-4 border-b border-line bg-panel px-4">
          <span className="shrink-0 type-heading text-fg">{title}</span>
          <div className="min-w-0 flex-1">{breadcrumb}</div>
          {asOf && (
            <span className="whitespace-nowrap type-body-sm text-fg-secondary">
              Станом на: <span className="text-fg">{asOf}</span>
            </span>
          )}
          {headerActions && <div className="flex shrink-0 items-center gap-2">{headerActions}</div>}
        </header>
        <div className="flex min-h-0 flex-1">
          {left}
          <main className="flex min-w-0 flex-1 flex-col">
            <div className="relative isolate min-h-0 flex-1">{children}</div>
            {bottom && <div className="z-panel flex h-[36%] min-h-40 flex-col border-t border-line bg-panel">{bottom}</div>}
          </main>
          {right}
        </div>
      </div>
    </TooltipProvider>
  );
}
