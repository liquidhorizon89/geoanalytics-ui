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
  /** Оверлеї над картою: легенда, перемикач підкладки, панель порівняння. Лягають у вільну від панелей область карти. */
  mapOverlay?: React.ReactNode;
  /**
   * `docked` — панелі прилягають до країв, карта між ними (типово).
   * `floating` — карта на весь екран, верхня, бічні й нижня панелі плавають над нею заокругленими напівпрозорими блоками.
   */
  layout?: "docked" | "floating";
  /** Карта. Leaflet ізольовано: його z-index не виходять за межі області карти. */
  children: React.ReactNode;
  className?: string;
}

// На сервері useLayoutEffect лише попереджає, тож там беремо useEffect.
const useIsomorphicLayoutEffect = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

// Плаваюча панель: напівпрозорий фон bg-panel-floating і розмита карта під ним.
const FLOAT = "pointer-events-auto overflow-hidden rounded-lg border border-line bg-panel-floating shadow-sm backdrop-blur-md";
// Бічна панель у плаваючому макеті: власні бічну лінію й фон прибрано (фон дає обгортка); згорнута панель стискається до кнопки вгорі.
const SIDE = "flex min-h-0 [&>aside]:border-0 [&>aside]:bg-transparent has-[aside[data-collapsed]]:self-start";

/** Оболонка аналітичного екрана: верхня панель, ліва й права панелі, карта, нижня панель. */
export function AppShell({
  title,
  breadcrumb,
  asOf,
  headerActions,
  left,
  right,
  bottom,
  mapOverlay,
  layout = "docked",
  children,
  className,
}: AppShellProps) {
  const root = React.useRef<HTMLDivElement>(null);
  const free = React.useRef<HTMLDivElement>(null);

  // У плаваючому макеті карта лежить під панелями. Відступи вільної області віддаємо змінними --ga-map-inset-*,
  // щоб контроли Leaflet (зум, масштаб, атрибуція) стали в її кути, а не під панелі.
  useIsomorphicLayoutEffect(() => {
    const rootEl = root.current;
    const freeEl = free.current;
    if (layout !== "floating" || !rootEl || !freeEl) return;
    const update = () => {
      const a = rootEl.getBoundingClientRect();
      const b = freeEl.getBoundingClientRect();
      rootEl.style.setProperty("--ga-map-inset-top", `${Math.round(b.top - a.top)}px`);
      rootEl.style.setProperty("--ga-map-inset-left", `${Math.round(b.left - a.left)}px`);
      rootEl.style.setProperty("--ga-map-inset-right", `${Math.round(a.right - b.right)}px`);
      rootEl.style.setProperty("--ga-map-inset-bottom", `${Math.round(a.bottom - b.bottom)}px`);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(rootEl);
    observer.observe(freeEl);
    return () => observer.disconnect();
  }, [layout]);

  const header = (
    <>
      <span className="shrink-0 type-heading text-fg">{title}</span>
      <div className="min-w-0 flex-1">{breadcrumb}</div>
      {asOf && (
        <span className="whitespace-nowrap type-body-sm text-fg-secondary">
          Станом на: <span className="text-fg">{asOf}</span>
        </span>
      )}
      {headerActions && <div className="flex shrink-0 items-center gap-2">{headerActions}</div>}
    </>
  );

  if (layout === "floating") {
    return (
      <TooltipProvider>
        <div ref={root} data-layout="floating" className={cn("relative isolate h-dvh overflow-hidden bg-canvas text-fg", className)}>
          <div className="absolute inset-0 isolate">{children}</div>
          <div className="pointer-events-none absolute inset-0 z-panel flex flex-col gap-3 p-3">
            <header className={cn(FLOAT, "flex h-12 shrink-0 items-center gap-4 px-4")}>{header}</header>
            <div className="flex min-h-0 flex-1 gap-3">
              {left && <div className={cn(FLOAT, SIDE)}>{left}</div>}
              <main className="flex min-w-0 flex-1 flex-col gap-3">
                <div ref={free} className="relative min-h-0 flex-1">
                  {mapOverlay}
                </div>
                {bottom && <div className={cn(FLOAT, "flex max-h-[34%] min-h-0 shrink-0 flex-col")}>{bottom}</div>}
              </main>
              {right && <div className={cn(FLOAT, SIDE)}>{right}</div>}
            </div>
          </div>
        </div>
      </TooltipProvider>
    );
  }

  return (
    // Спільний провайдер підказок: одна затримка на весь екран.
    <TooltipProvider>
      <div className={cn("flex h-dvh min-h-0 flex-col bg-canvas text-fg", className)}>
        <header className="z-panel flex h-12 shrink-0 items-center gap-4 border-b border-line bg-panel px-4">{header}</header>
        <div className="flex min-h-0 flex-1">
          {left}
          <main className="flex min-w-0 flex-1 flex-col">
            <div className="relative isolate min-h-0 flex-1">
              {children}
              {mapOverlay && <div className="pointer-events-none absolute inset-0 z-panel">{mapOverlay}</div>}
            </div>
            {bottom && <div className="z-panel flex h-[36%] min-h-40 flex-col border-t border-line bg-panel">{bottom}</div>}
          </main>
          {right}
        </div>
      </div>
    </TooltipProvider>
  );
}
