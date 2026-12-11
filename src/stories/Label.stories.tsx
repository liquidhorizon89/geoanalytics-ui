import { Input, Label } from "../index";

export default { title: "Основні/Label", component: Label };

export const Default = { args: { children: "Назва громади" } };

export const WithInput = {
  render: () => (
    <div className="flex flex-col gap-1">
      <Label htmlFor="label-search">Назва громади</Label>
      <Input id="label-search" placeholder="Пошук…" />
    </div>
  ),
};
