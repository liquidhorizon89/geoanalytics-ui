# Breadcrumb

Шлях території: Україна → область → район → громада → об'єкт.

Компонент shadcn/ui (new-york-v4) з розмірами й кольорами «Геоаналітики»; API — як у документації shadcn.

## Правила

- Складається з частин: `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbSeparator`, `BreadcrumbPage`.
- Останній пункт — поточний: `BreadcrumbPage`, не посилання.
- Задайте `aria-label="Територія"` на `Breadcrumb`.
- Якщо пункт не посилання, а дія, передайте кнопку: `<BreadcrumbLink asChild><button type="button">…</button></BreadcrumbLink>`.
- Перехід углиб перераховує класи шкали — позначайте це в легенді.

## Пропси

`BreadcrumbLink` (`href`, `asChild`), `BreadcrumbSeparator` (свій значок через `children`), `BreadcrumbEllipsis` для згорнутих рівнів.
