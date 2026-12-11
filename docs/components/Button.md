# Button

Кнопка дії; варіанти default, outline, secondary, ghost, destructive, link.

Компонент shadcn/ui (new-york-v4) з розмірами й кольорами «Геоаналітики»; API — як у документації shadcn.

## Правила

- `default` — головна дія екрана, одна на панель.
- `outline` — звичайні дії («Експорт», «Порівняти»); `ghost` — у щільних місцях і заголовках; `secondary` — коли рамка зайва.
- `destructive` лише для видалення й скидання.
- `link` — перехід до довідки чи джерела всередині тексту.
- Значок — дочірній елемент перед текстом: `<Button><Download aria-hidden /> Експорт</Button>`. Текст — дієслово.
- Розміри: `default` (32 px), `sm` і `xs` (24 px), `lg` (40 px); квадратні `icon`, `icon-sm`, `icon-lg`. Для кнопки лише зі значком беріть IconButton: він вимагає підпис.

## Пропси

`variant`, `size`, `asChild`, атрибути `<button>`. Також `buttonVariants` для посилань, що виглядають як кнопки.
