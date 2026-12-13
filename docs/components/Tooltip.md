# Tooltip

A hint on hover or focus.

A shadcn/ui component (new-york-v4) with Geoanalytics sizes and colors; the API is as in the shadcn docs.

## Rules

- Made of parts: `Tooltip`, `TooltipTrigger asChild`, `TooltipContent`.
- A `TooltipProvider` is needed near the app root; AppShell already contains one.
- No actions inside: the tooltip disappears. Details go in the right panel after a click.
- For values on the map or in a chart put the TooltipValues component in `TooltipContent` (1–3 values).
- The tooltip sits on the `z-tooltip` layer, that is, above the map and menus.

## Props

`TooltipProvider` (`delayDuration`, 300 ms by default), `Tooltip` (`open`, `defaultOpen`, `onOpenChange`), `TooltipTrigger` (`asChild`), `TooltipContent` (`side`, `sideOffset`, `align`).
