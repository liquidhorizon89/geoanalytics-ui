import { AppShell, SidePanel } from "../index";

export default { title: "Оболонка/AppShell", component: AppShell, parameters: { preview: { layout: "column", height: 720 } } };

export const Default = {
  args: {
    title: "Геоаналітика",
    asOf: "2026 Q1",
    // У застосунку оболонка займає весь екран (h-dvh); у прикладі висота задана.
    className: "h-80",
    left: (
      <SidePanel title="Показник і шари" side="left" onCollapsedChange={() => {}}>
        Показник, період, фільтри, шари
      </SidePanel>
    ),
    right: (
      <SidePanel title="Профіль громади" side="right" onCollapsedChange={() => {}}>
        KPI, порівняння, джерела
      </SidePanel>
    ),
    children: <div className="grid h-full place-items-center bg-map-land type-body-sm text-fg-secondary">Карта</div>,
  },
};

// Карта на весь екран, панелі плавають над нею; легенда йде в mapOverlay і стає у вільну область карти.
// Замість карти смуги заливок хороплети: видно, як вони проглядають крізь напівпрозорі панелі.
export const Floating = {
  args: {
    ...Default.args,
    layout: "floating",
    className: "h-96",
    children: (
      <div className="grid h-full grid-cols-5">
        {[1, 2, 3, 4, 5].map((n) => (
          <div key={n} style={{ background: `var(--ga-map-seq-default-${n})` }} />
        ))}
      </div>
    ),
    bottom: <div className="px-4 py-2 type-body-sm text-fg-secondary">Таблиця громад</div>,
    mapOverlay: (
      <div className="pointer-events-auto absolute bottom-0 left-0 rounded-lg border border-line bg-on-map px-3 py-2 type-body-sm text-fg shadow-sm backdrop-blur-md">
        Легенда
      </div>
    ),
  },
};
