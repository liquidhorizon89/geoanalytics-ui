# Checkbox

A checkbox for independent settings, including layer visibility.

A shadcn/ui component (new-york-v4) with Geoanalytics sizes and colors; the API is as in the shadcn docs.

## Rules

- Without a visible label, `aria-label` is required.
- With a label: `<Field orientation="horizontal">`, the Checkbox and `FieldLabel htmlFor`.
- `checked="indeterminate"` shows a dash: for "select all" when only some are selected.
- `onCheckedChange` receives `true`, `false` or `"indeterminate"`.

## Props

`checked`, `defaultChecked`, `onCheckedChange`, `disabled`.
