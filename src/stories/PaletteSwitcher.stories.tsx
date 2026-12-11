import { PaletteSwitcher } from "../index";

export default { title: "Оболонка/PaletteSwitcher", component: PaletteSwitcher, parameters: { preview: { height: 86 } } };

export const Default = { args: { value: "blueprint", onChange: () => {} } };

export const Carbon = { args: { value: "carbon", onChange: () => {} } };

export const Astro = { args: { value: "astro", onChange: () => {} } };
