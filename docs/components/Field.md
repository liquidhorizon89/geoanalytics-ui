# Field

A form field: label, control, hint and error in one block.

A shadcn/ui component (new-york-v4) with Geoanalytics sizes and colors; the API is as in the shadcn docs.

## Rules

- Vertical field: `FieldLabel` above the control, `FieldDescription` or `FieldError` below it. Keep the label short.
- A checkbox or switch with a label: `<Field orientation="horizontal">`, the control and `FieldLabel` side by side.
- An error is marked by a diamond icon and the field border (`aria-invalid` on the control); the text stays in the body color, not red.
- Link the label via `htmlFor`/`id`, the hint and error via `aria-describedby`.
- Several fields go in a `FieldGroup`; a related group with a title goes in a `FieldSet` with a `FieldLegend`.

## Props

`Field` (`orientation`: `vertical`, `horizontal`, `responsive`; `data-invalid`, `data-disabled`), `FieldLabel`, `FieldDescription`, `FieldError` (`errors`), `FieldGroup`, `FieldSet`, `FieldLegend`, `FieldContent`, `FieldTitle`, `FieldSeparator`.
