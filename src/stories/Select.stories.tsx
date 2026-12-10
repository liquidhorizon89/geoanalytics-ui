import { Select } from "../index";

export default { title: "Основні/Select", component: Select };

export const Default = { args: { label: "Рівень", defaultValue: "hromada", options: [{ value: "oblast", label: "Область" }, { value: "raion", label: "Район" }, { value: "hromada", label: "Громада" }] } };
