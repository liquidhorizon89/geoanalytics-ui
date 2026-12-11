import * as React from "react";

export interface TooltipValue {
  label: string;
  value: React.ReactNode;
}

/** Вміст підказки для карти чи діаграми: назва й до трьох значень. Кладеться в TooltipContent або підказку Leaflet. */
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
