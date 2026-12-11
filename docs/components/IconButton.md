# IconButton

Квадратна кнопка лише зі значком і обов'язковим підписом: Button `size="icon"` плюс Tooltip.

Власний компонент «Геоаналітики» поверх Button і Tooltip із shadcn/ui.

## Правила

- `label` читає екранний читач і показує підказка.
- Для контролів карти, згортання панелей, перемикання теми.
- Працює й без TooltipProvider у корені застосунку.

## Пропси

`label`, `icon`, `variant` (за замовчуванням `ghost`), `size` (`sm`, `default`, `lg`), `showTooltip`, `tooltipSide`, атрибути `<button>`.
