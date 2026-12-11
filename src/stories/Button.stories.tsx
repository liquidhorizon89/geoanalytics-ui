import { Download } from "lucide-react";
import { Button } from "../index";

export default { title: "Основні/Button", component: Button, parameters: { preview: { height: 168 } } };

export const Default = { args: { children: "Застосувати" } };

export const Outline = { args: { children: "Експорт", variant: "outline" } };

export const WithIcon = {
  args: {
    variant: "outline",
    children: (
      <>
        <Download aria-hidden />
        Експорт
      </>
    ),
  },
};

export const Secondary = { args: { children: "Зберегти вигляд", variant: "secondary" } };

export const Ghost = { args: { children: "Скасувати", variant: "ghost" } };

export const Destructive = { args: { children: "Скинути фільтри", variant: "destructive" } };

export const Link = { args: { children: "Методика розрахунку", variant: "link" } };

export const Small = { args: { children: "Очистити", variant: "ghost", size: "sm" } };

export const Disabled = { args: { children: "Порівняти", variant: "outline", disabled: true } };
