# Breadcrumb

Territory path: Ukraine → oblast → raion → hromada → feature.

A shadcn/ui component (new-york-v4) with Geoanalytics sizes and colors; the API is as in the shadcn docs.

## Rules

- Made of parts: `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbSeparator`, `BreadcrumbPage`.
- The last item is the current one: `BreadcrumbPage`, not a link.
- Set `aria-label="Територія"` (Territory) on `Breadcrumb`.
- If an item is an action rather than a link, pass a button: `<BreadcrumbLink asChild><button type="button">…</button></BreadcrumbLink>`.
- Drilling down recalculates the scale classes: say so in the legend.

## Props

`BreadcrumbLink` (`href`, `asChild`), `BreadcrumbSeparator` (a custom icon via `children`), `BreadcrumbEllipsis` for collapsed levels.
