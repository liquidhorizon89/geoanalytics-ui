# Select

Вибір одного значення зі списку.

Компонент shadcn/ui (new-york-v4) з розмірами й кольорами «Геоаналітики»; API — як у документації shadcn.

## Правила

- Складається з частин: `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`; групи — `SelectGroup` із `SelectLabel`.
- До ~15 варіантів; більше — пошук.
- `SelectTrigger` має ширину вмісту; у панелях додавайте `className="w-full"`.
- Без видимого підпису передайте `aria-label` у `SelectTrigger`; з підписом — Field і `FieldLabel htmlFor`.
- Список відкривається під полем і лежить на шарі `z-overlay`, тобто над картою.

## Пропси

`Select`: `value`/`defaultValue`, `onValueChange`, `disabled`. `SelectTrigger`: `size` (`default`, `sm`). `SelectContent`: `position` (за замовчуванням `popper`), `align`. `SelectItem`: `value`, `disabled`.
