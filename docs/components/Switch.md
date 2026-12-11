# Switch

Перемикач для налаштувань, що діють одразу («Підписи на карті»).

Компонент shadcn/ui (new-york-v4) з розмірами й кольорами «Геоаналітики»; API — як у документації shadcn.

## Правила

- Не для форм із кнопкою «Зберегти» — там Checkbox.
- Без видимого підпису — обов'язковий `aria-label`; з підписом — `<Field orientation="horizontal">` і `FieldLabel htmlFor`.

## Пропси

`checked`, `defaultChecked`, `onCheckedChange`, `disabled`, `size` (`default`, `sm`).
