# IconButton

A square icon-only button with a required label: Button `size="icon"` plus Tooltip.

A custom Geoanalytics component on top of Button and Tooltip from shadcn/ui.

## Rules

- `label` is read by screen readers and shown in the tooltip.
- For map controls, collapsing panels, switching the theme.
- Works without a TooltipProvider at the app root.

## Props

`label`, `icon`, `variant` (default `ghost`), `size` (`sm`, `default`, `lg`), `showTooltip`, `tooltipSide`, `<button>` attributes.
