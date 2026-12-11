import { AttributeTable } from "../index";

export default { title: "Дані/AttributeTable", component: AttributeTable, parameters: { preview: { layout: "column", height: 240 } } };

export const Default = { args: { caption: "Громади", searchable: true, selectedId: "b", pinnedIds: ["c"], columns: [{ key: "name", header: "Громада", sortable: true }, { key: "pop", header: "Населення, осіб", align: "right", sortable: true }, { key: "cov", header: "Покриття, %", align: "right", sortable: true }], rows: [{ id: "a", name: "Громада А", pop: 12450, cov: 71.2 }, { id: "b", name: "Громада Б", pop: 8300, cov: 54.8 }, { id: "c", name: "Громада В", pop: 31020, cov: 88.1 }, { id: "d", name: "Громада Г", pop: 4100, cov: null }] } };
