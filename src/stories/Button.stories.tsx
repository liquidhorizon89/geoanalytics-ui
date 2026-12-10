import { Button } from "../index";

export default { title: "Основні/Button", component: Button };

export const Default = { args: { children: "Експорт", variant: "secondary" } };

export const Primary = { args: { children: "Застосувати", variant: "primary" } };

export const Ghost = { args: { children: "Скасувати", variant: "ghost" } };

export const Small = { args: { children: "Очистити", size: "sm" } };
