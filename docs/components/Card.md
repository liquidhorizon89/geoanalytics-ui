# Card

A card with a border and a `surface-raised` background: a container for a chart, text or a group of indicators.

A shadcn/ui component (new-york-v4) with Geoanalytics sizes and colors; the API is as in the shadcn docs.

## Rules

- Order of parts: `CardHeader` (`CardTitle`, `CardDescription`, `CardAction` if needed), `CardContent`, `CardFooter`.
- The title is one sentence without a period; put the unit and territory in `CardDescription`: «% населення, Миргородська громада» (% of population, Myrhorod hromada).
- Put a `SourceFootnote` in `CardFooter` when the card holds data.
- A card has no shadow: its border separates it. Do not nest cards.
- For a single number use `KpiCard`, not `Card`.

## Props

All parts take `className` and `div` props: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`.
