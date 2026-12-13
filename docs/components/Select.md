# Select

Picks one value from a list.

A shadcn/ui component (new-york-v4) with Geoanalytics sizes and colors; the API is as in the shadcn docs.

## Rules

- Made of parts: `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`; groups are `SelectGroup` with `SelectLabel`.
- Up to ~15 options; beyond that, use search.
- `SelectTrigger` is as wide as its content; in panels add `className="w-full"`.
- Without a visible label pass `aria-label` to `SelectTrigger`; with a label use Field and `FieldLabel htmlFor`.
- The list opens below the field on the `z-overlay` layer, that is, above the map.

## Props

`Select`: `value`/`defaultValue`, `onValueChange`, `disabled`. `SelectTrigger`: `size` (`default`, `sm`). `SelectContent`: `position` (default `popper`), `align`. `SelectItem`: `value`, `disabled`.
