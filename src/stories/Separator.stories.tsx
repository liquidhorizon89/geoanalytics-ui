import { Separator } from "../index";

export default { title: "Основні/Separator", component: Separator };

export const Default = { args: { className: "w-56" } };

export const Vertical = {
  render: () => (
    <div className="flex h-5 items-center gap-3 type-body-sm text-fg">
      <span>Карта</span>
      <Separator orientation="vertical" />
      <span>Таблиця</span>
    </div>
  ),
};
