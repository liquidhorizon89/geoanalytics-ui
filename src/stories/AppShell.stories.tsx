import { AppShell, SidePanel } from "../index";

export default { title: "Оболонка/AppShell", component: AppShell, parameters: { preview: { layout: "column", height: 312 } } };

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
