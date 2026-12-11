# Tooltip

Підказка при наведенні або фокусі.

Компонент shadcn/ui (new-york-v4) з розмірами й кольорами «Геоаналітики»; API — як у документації shadcn.

## Правила

- Складається з частин: `Tooltip`, `TooltipTrigger asChild`, `TooltipContent`.
- Потрібен `TooltipProvider` біля кореня застосунку; AppShell уже містить його.
- Без дій усередині: підказка зникає. Детальніше — у правій панелі після кліку.
- Для значень на карті чи в діаграмі кладіть у `TooltipContent` компонент TooltipValues (1–3 значення).
- Підказка лежить на шарі `z-tooltip`, тобто над картою й меню.

## Пропси

`TooltipProvider` (`delayDuration`, за замовчуванням 300 мс), `Tooltip` (`open`, `defaultOpen`, `onOpenChange`), `TooltipTrigger` (`asChild`), `TooltipContent` (`side`, `sideOffset`, `align`).
