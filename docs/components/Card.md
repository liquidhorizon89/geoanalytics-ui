# Card

Картка з рамкою й фоном `surface-raised`: контейнер для діаграми, тексту чи групи показників.

Компонент shadcn/ui (new-york-v4) з розмірами й кольорами «Геоаналітики»; API — як у документації shadcn.

## Правила

- Порядок частин: `CardHeader` (`CardTitle`, `CardDescription`, за потреби `CardAction`), `CardContent`, `CardFooter`.
- Назва — одне речення без крапки; одиницю й територію пишіть у `CardDescription`: «% населення, Миргородська громада».
- У `CardFooter` ставте `SourceFootnote`, якщо в картці є дані.
- Картка не має тіні: її відокремлює межа. Не вкладайте картку в картку.
- Для одного числа беріть `KpiCard`, а не `Card`.

## Пропси

Усі частини приймають `className` і пропси `div`: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`.
