import { CompareTray } from "../index";

export default { title: "Оболонка/CompareTray", component: CompareTray };

export const Default = { args: { items: [{ id: "a", name: "Громада А" }, { id: "b", name: "Громада Б" }], onRemove: () => {}, onClear: () => {} } };
