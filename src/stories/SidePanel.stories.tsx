import { SidePanel } from "../index";

export default { title: "Оболонка/SidePanel", component: SidePanel, parameters: { preview: { height: 119 } } };

export const Default = { args: { title: "Показник і шари", side: "left", onCollapsedChange: () => {}, children: "Вміст панелі" } };
