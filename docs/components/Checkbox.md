# Checkbox

Прапорець для незалежних налаштувань, зокрема видимості шару.

Компонент shadcn/ui (new-york-v4) з розмірами й кольорами «Геоаналітики»; API — як у документації shadcn.

## Правила

- Без видимого підпису — обов'язковий `aria-label`.
- З підписом: `<Field orientation="horizontal">`, Checkbox і `FieldLabel htmlFor`.
- `checked="indeterminate"` показує риску: для «вибрати все», коли вибрано частину.
- `onCheckedChange` отримує `true`, `false` або `"indeterminate"`.

## Пропси

`checked`, `defaultChecked`, `onCheckedChange`, `disabled`.
