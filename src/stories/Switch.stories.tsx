import { Field, FieldLabel, Switch } from "../index";

export default { title: "Основні/Switch", component: Switch, parameters: { preview: { height: 76 } } };

export const Default = { args: { "aria-label": "Підписи на карті", defaultChecked: true } };

export const WithLabel = {
  render: () => (
    <Field orientation="horizontal">
      <Switch id="switch-labels" defaultChecked />
      <FieldLabel htmlFor="switch-labels">Підписи на карті</FieldLabel>
    </Field>
  ),
};

export const Small = { args: { "aria-label": "Підписи на карті", size: "sm" } };
