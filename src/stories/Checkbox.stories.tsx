import { Checkbox, Field, FieldLabel } from "../index";

export default { title: "Основні/Checkbox", component: Checkbox, parameters: { preview: { height: 76 } } };

export const Default = { args: { "aria-label": "Показати межі громад", defaultChecked: true } };

export const WithLabel = {
  render: () => (
    <Field orientation="horizontal">
      <Checkbox id="checkbox-boundaries" defaultChecked />
      <FieldLabel htmlFor="checkbox-boundaries">Показати межі громад</FieldLabel>
    </Field>
  ),
};

export const Indeterminate = { args: { "aria-label": "Вибрати всі громади", checked: "indeterminate" } };

export const Disabled = { args: { "aria-label": "Показати межі громад", disabled: true } };
