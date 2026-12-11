import { MapLegend, scaleColor } from "../index";

export default { title: "Карта/MapLegend", component: MapLegend, parameters: { preview: { height: 657 } } };

export const Default = { args: { title: "Покриття первинною медициною", unit: "% населення в межах 30 хв", scale: "default", classes: ["≤ 44", "44–59", "59–73", "73–84", "> 84"], showQuality: true, method: "Квантилі серед громад області", source: { source: "Демо-дані", date: "31.03.2026", coverage: "92% громад" } } };

export const Alert = { args: { title: "Розрив між потребою і покриттям", unit: "бали", scale: "alert", classes: ["≤ 20", "20–35", "35–50", "50–65", "> 65"] } };

export const Change = { args: { title: "Зміна покриття за рік", unit: "п. п.", scale: "change", classes: ["≤ −5", "−5…−1", "без змін", "1…5", "> 5"], noData: false } };

// Легенда над заливками карти: фон surface-on-map напівпрозорий, класи шкали проглядають крізь нього.
export const OverMap = {
  args: { title: "Покриття первинною медициною", unit: "% населення", scale: "default", classes: ["≤ 44", "44–59", "59–73", "73–84", "> 84"] },
  render: (args: React.ComponentProps<typeof MapLegend>) => (
    <div className="relative h-64 w-72 overflow-hidden border border-line bg-map-land">
      <div aria-hidden className="absolute inset-0 flex">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className="flex-1" style={{ background: scaleColor("default", i) }} />
        ))}
      </div>
      <MapLegend className="absolute left-3 top-3" {...args} />
    </div>
  ),
};
