import { KpiCard } from "../index";

export default { title: "Дані/KpiCard", component: KpiCard, parameters: { preview: { height: 189 } } };

export const Default = { args: { title: "Покриття первинною медициною", value: "64,2", unit: "% населення", context: { label: "Медіана області", value: "58,0" }, trend: { direction: "up", text: "+2,1 п. п. за рік" }, quality: "medium", source: { source: "Демо-дані", date: "31.03.2026", coverage: "92% громад" } } };

export const Compact = { args: { title: "Населення", value: "22 913", unit: "осіб", compact: true } };
