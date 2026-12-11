import { Checkbox, Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input, Switch } from "../index";

export default { title: "Основні/Field", component: Field, parameters: { preview: { itemWidth: 260, height: 127 } } };

export const Default = {
  args: {
    children: (
      <>
        <FieldLabel htmlFor="field-name">Назва громади</FieldLabel>
        <Input id="field-name" placeholder="Пошук…" aria-describedby="field-name-hint" />
        <FieldDescription id="field-name-hint">Щонайменше 2 літери</FieldDescription>
      </>
    ),
  },
};

export const WithError = {
  args: {
    "data-invalid": true,
    children: (
      <>
        <FieldLabel htmlFor="field-threshold">Поріг населення</FieldLabel>
        <Input id="field-threshold" defaultValue="abc" aria-invalid aria-describedby="field-threshold-error" />
        <FieldError id="field-threshold-error">Введіть число</FieldError>
      </>
    ),
  },
};

export const Horizontal = {
  render: () => (
    <FieldGroup data-slot="checkbox-group">
      <Field orientation="horizontal">
        <Checkbox id="field-boundaries" defaultChecked />
        <FieldLabel htmlFor="field-boundaries">Показати межі громад</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Switch id="field-labels" defaultChecked />
        <FieldLabel htmlFor="field-labels">Підписи на карті</FieldLabel>
      </Field>
    </FieldGroup>
  ),
};
