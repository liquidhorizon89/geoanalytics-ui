import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn } from "../../lib/cn";

export interface TooltipProps {
  /** Вміст підказки: 1–3 короткі значення, без кнопок. */
  content: React.ReactNode;
  /** Елемент, що отримує фокус або наведення. */
  children: React.ReactElement;
  side?: "top" | "right" | "bottom" | "left";
  delayDuration?: number;
  className?: string;
}

/** Підказка при наведенні або фокусі. Не кладіть у неї дії: вона зникає. */
export function Tooltip({ content, children, side = "top", delayDuration = 300, className }: TooltipProps) {
  return (
    <TooltipPrimitive.Provider delayDuration={delayDuration}>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            side={side}
            sideOffset={6}
            className={cn(
              "z-tooltip max-w-64 rounded-md border border-line bg-overlay px-2 py-1.5 type-caption text-fg shadow-md",
              className,
            )}
          >
            {content}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}

export interface TooltipValue {
  label: string;
  value: React.ReactNode;
}

/** Вміст підказки для карти чи діаграми: назва й до трьох значень. */
export function TooltipValues({ title, values }: { title?: string; values: TooltipValue[] }) {
  return (
    <div className="flex flex-col gap-0.5">
      {title && <p className="type-label text-fg">{title}</p>}
      <dl className="grid grid-cols-[auto_auto] gap-x-3 gap-y-0.5">
        {values.slice(0, 3).map((v) => (
          <React.Fragment key={v.label}>
            <dt className="text-fg-secondary">{v.label}</dt>
            <dd className="text-right text-fg tabular-nums">{v.value}</dd>
          </React.Fragment>
        ))}
      </dl>
    </div>
  );
}
