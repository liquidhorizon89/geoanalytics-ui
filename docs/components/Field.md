# Field

Поле форми: підпис, контрол, підказка й помилка в одному блоці.

Компонент shadcn/ui (new-york-v4) з розмірами й кольорами «Геоаналітики»; API — як у документації shadcn.

## Правила

- Вертикальне поле: `FieldLabel` над контролом, під ним `FieldDescription` або `FieldError`. Підпис короткий.
- Прапорець чи перемикач із підписом: `<Field orientation="horizontal">`, контрол і `FieldLabel` поруч.
- Помилка позначається значком-ромбом і рамкою поля (`aria-invalid` на контролі); текст лишається основного кольору, не червоний.
- Зв'язуйте підпис через `htmlFor`/`id`, підказку й помилку — через `aria-describedby`.
- Кілька полів — у `FieldGroup`; пов'язану групу з назвою — у `FieldSet` з `FieldLegend`.

## Пропси

`Field` (`orientation`: `vertical`, `horizontal`, `responsive`; `data-invalid`, `data-disabled`), `FieldLabel`, `FieldDescription`, `FieldError` (`errors`), `FieldGroup`, `FieldSet`, `FieldLegend`, `FieldContent`, `FieldTitle`, `FieldSeparator`.
