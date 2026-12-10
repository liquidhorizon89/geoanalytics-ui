import { DataQualityBadge } from "../index";

export default { title: "Дані/DataQualityBadge", component: DataQualityBadge };

export const Default = { args: { level: "medium" } };

export const Low = { args: { level: "low" } };

export const Compact = { args: { level: "high", compact: true } };
