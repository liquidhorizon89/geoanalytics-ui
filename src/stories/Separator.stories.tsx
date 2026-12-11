import { Separator } from "../index";

export default { title: "Основні/Separator", component: Separator, parameters: { preview: { itemWidth: 224, height: 74 } } };

export const Default = { args: {} };

export const Vertical = {
  render: () => (
    <div className="flex h-5 items-center gap-3 type-body-sm text-fg">
      <span>Карта</span>
      <Separator orientation="vertical" />
      <span>Таблиця</span>
    </div>
  ),
};
