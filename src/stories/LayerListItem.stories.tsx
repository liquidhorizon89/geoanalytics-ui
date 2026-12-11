import { LayerListItem } from "../index";

export default { title: "Карта/LayerListItem", component: LayerListItem, parameters: { preview: { itemWidth: 280, height: 103 } } };

export const Default = { args: { name: "Покриття первинною медициною", description: "Громади", visible: true, opacity: 0.8, scale: "default", onVisibleChange: () => {}, onOpacityChange: () => {} } };
