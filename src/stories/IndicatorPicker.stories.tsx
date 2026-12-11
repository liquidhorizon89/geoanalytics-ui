import { IndicatorPicker } from "../index";

export default { title: "Карта/IndicatorPicker", component: IndicatorPicker, parameters: { preview: { itemWidth: 320, height: 210 } } };

export const Default = { args: { value: "coverage", onChange: () => {}, indicators: [{ id: "coverage", name: "Покриття первинною медициною", unit: "% населення", description: "Частка населення в межах 30 хв від амбулаторії." }, { id: "gap", name: "Розрив між потребою і покриттям", unit: "бали" }] } };
