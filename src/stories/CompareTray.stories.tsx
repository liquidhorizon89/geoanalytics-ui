import { CompareTray } from "../index";

export default { title: "Оболонка/CompareTray", component: CompareTray, parameters: { preview: { height: 72 } } };

export const Default = { args: { items: [{ id: "a", name: "Громада А" }, { id: "b", name: "Громада Б" }], onRemove: () => {}, onClear: () => {} } };
