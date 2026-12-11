import { PanelLeftClose } from "lucide-react";
import { IconButton } from "../index";

export default { title: "Основні/IconButton", component: IconButton, parameters: { preview: { height: 120 } } };

export const Default = { args: { label: "Згорнути панель", icon: <PanelLeftClose /> } };

export const Small = { args: { label: "Згорнути панель", icon: <PanelLeftClose />, size: "sm" } };

export const Outline = { args: { label: "Згорнути панель", icon: <PanelLeftClose />, variant: "outline" } };
