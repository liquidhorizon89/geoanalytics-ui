# Input

A text field; Field adds the label, hint and error.

A shadcn/ui component (new-york-v4) with Geoanalytics sizes and colors; the API is as in the shadcn docs.

## Rules

- With a visible label, wrap it in Field: `FieldLabel`, `Input`, `FieldDescription` or `FieldError`.
- Without a visible label (table search), `aria-label` is required.
- Error: `aria-invalid` on the field gives the border; the error text goes in FieldError.

## Props

`<input>` attributes.
