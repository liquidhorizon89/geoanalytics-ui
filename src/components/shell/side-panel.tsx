import * as React from "react";
import { PanelLeftClose, PanelLeftOpen, PanelRightClose, PanelRightOpen } from "lucide-react";
import { IconButton } from "../ui/icon-button";
import { cn } from "../../lib/cn";

export interface SidePanelProps {
  title: string;
  side?: "left" | "right";
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Елементи праворуч від заголовка. */
  actions?: React.ReactNode;
  /** Нижній рядок дій: «Додати до звіту», «Експорт». */
  footer?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

/** Бічна панель: заголовок, прокрутка, нижній рядок дій, згортання. Ліва — 280 px, права — 360 px. */
export function SidePanel({
  title,
  side = "left",
  collapsed = false,
  onCollapsedChange,
  actions,
  footer,
  children,
  className,
}: SidePanelProps) {
  const icon =
    side === "left" ? (
      collapsed ? <PanelLeftOpen /> : <PanelLeftClose />
    ) : collapsed ? (
      <PanelRightOpen />
    ) : (
      <PanelRightClose />
    );
  return (
    <aside
      aria-label={title}
      data-collapsed={collapsed || undefined}
      className={cn(
        "flex h-full min-h-0 shrink-0 flex-col border-line bg-panel transition-[width] duration-base ease-standard",
        side === "left" ? "border-r" : "border-l",
        collapsed ? "w-11" : side === "left" ? "w-panel-left" : "w-panel-right",
        className,
      )}
    >
      <header className={cn("flex h-11 shrink-0 items-center gap-1 border-b border-line-subtle", collapsed ? "justify-center" : "pl-4 pr-1.5")}>
        {!collapsed && <h2 className="min-w-0 flex-1 truncate type-subheading text-fg">{title}</h2>}
        {!collapsed && actions}
        {onCollapsedChange && (
          <IconButton
            size="sm"
            label={collapsed ? `Розгорнути панель «${title}»` : `Згорнути панель «${title}»`}
            icon={icon}
            onClick={() => onCollapsedChange(!collapsed)}
            tooltipSide={side === "left" ? "right" : "left"}
          />
        )}
      </header>
      {!collapsed && <div className="min-h-0 flex-1 overflow-y-auto p-4">{children}</div>}
      {!collapsed && footer && <footer className="flex shrink-0 flex-wrap gap-2 border-t border-line-subtle p-3">{footer}</footer>}
    </aside>
  );
}
