# Switch

A switch for settings that take effect immediately («Підписи на карті», Labels on the map).

A shadcn/ui component (new-york-v4) with Geoanalytics sizes and colors; the API is as in the shadcn docs.

## Rules

- Not for forms with a «Зберегти» (Save) button: use Checkbox there.
- Without a visible label, `aria-label` is required; with a label use `<Field orientation="horizontal">` and `FieldLabel htmlFor`.

## Props

`checked`, `defaultChecked`, `onCheckedChange`, `disabled`, `size` (`default`, `sm`).
