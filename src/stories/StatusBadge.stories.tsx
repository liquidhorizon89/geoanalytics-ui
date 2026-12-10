import { StatusBadge } from "../index";

export default { title: "Дані/StatusBadge", component: StatusBadge };

export const Default = { args: { status: "caution" } };

export const Critical = { args: { status: "critical" } };

export const Normal = { args: { status: "normal" } };

export const Off = { args: { status: "off" } };
