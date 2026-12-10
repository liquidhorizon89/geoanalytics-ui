import { Input } from "../index";

export default { title: "Основні/Input", component: Input };

export const Default = { args: { label: "Назва громади", placeholder: "Пошук…", hint: "Щонайменше 2 літери" } };

export const Error = { args: { label: "Поріг населення", defaultValue: "abc", error: "Введіть число" } };
