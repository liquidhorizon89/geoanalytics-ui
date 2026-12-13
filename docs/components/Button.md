# Button

An action button; variants default, outline, secondary, ghost, destructive, link.

A shadcn/ui component (new-york-v4) with Geoanalytics sizes and colors; the API is as in the shadcn docs.

## Rules

- `default` is the main action of the screen, one per panel.
- `outline` for regular actions («Експорт» Export, «Порівняти» Compare); `ghost` in dense places and headers; `secondary` when a border is unnecessary.
- `destructive` only for deleting and resetting.
- `link` for a jump to help or a source inside text.
- The icon is a child before the text: `<Button><Download aria-hidden /> Експорт</Button>`. The text is a verb.
- Sizes: `default` (32 px), `sm` and `xs` (24 px), `lg` (40 px); square `icon`, `icon-sm`, `icon-lg`. For an icon-only button use IconButton: it requires a label.

## Props

`variant`, `size`, `asChild`, `<button>` attributes. Also `buttonVariants` for links that look like buttons.
