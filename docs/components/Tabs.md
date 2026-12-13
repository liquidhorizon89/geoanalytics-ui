# Tabs

Tabs for 2–4 sections of one context, for example in the right panel.

A shadcn/ui component (new-york-v4) with Geoanalytics sizes and colors; the API is as in the shadcn docs.

## Rules

- Do not hide in tabs what needs to be compared at the same time.
- `TabsList` defaults to the `line` variant (an underline under the active tab): the main look in panels.
- `variant="default"` (segments on a grey background) is for switching modes in dense places: «Карта / Таблиця» (Map / Table).

## Props

`Tabs` (`value`/`defaultValue`, `onValueChange`, `orientation`), `TabsList` (`variant`: `line`, `default`), `TabsTrigger` (`value`), `TabsContent` (`value`).
