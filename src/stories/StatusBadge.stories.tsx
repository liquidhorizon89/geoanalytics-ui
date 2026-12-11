import { StatusBadge } from "../index";

export default { title: "Дані/StatusBadge", component: StatusBadge, parameters: { preview: { height: 76 } } };

export const Default = { args: { status: "caution" } };

export const Critical = { args: { status: "critical" } };

export const Normal = { args: { status: "normal" } };

export const Off = { args: { status: "off" } };
