import { ScaleSetSwitcher } from "../index";

export default { title: "Оболонка/ScaleSetSwitcher", component: ScaleSetSwitcher, parameters: { preview: { height: 86 } } };

export const Default = { args: { value: "carto", onChange: () => {} } };

export const ColorBrewer = { args: { value: "colorbrewer", onChange: () => {} } };
