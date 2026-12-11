import { Slider } from "../index";

export default { title: "Основні/Slider", component: Slider, parameters: { preview: { height: 70 } } };

export const Default = { args: { "aria-label": "Прозорість шару", defaultValue: [70], "aria-valuetext": "70 %", className: "w-56" } };

export const Range = { args: { defaultValue: [20, 80], className: "w-56" } };

export const Disabled = { args: { "aria-label": "Прозорість шару", defaultValue: [40], disabled: true, className: "w-56" } };
