import { Input } from "../index";

export default { title: "Основні/Input", component: Input };

export const Default = { args: { "aria-label": "Пошук у таблиці", placeholder: "Пошук…" } };

export const Invalid = { args: { "aria-label": "Поріг населення", defaultValue: "abc", "aria-invalid": true } };

export const Disabled = { args: { "aria-label": "Назва громади", defaultValue: "Миргородська громада", disabled: true } };
