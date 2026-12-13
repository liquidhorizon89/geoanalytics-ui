# TooltipValues

Tooltip content for the map or a chart: the territory name and up to three values.

A custom Geoanalytics component.

## Rules

- No more than three values; the rest go in the right panel after a click.
- Numbers with units and in the uk-UA format: «71,2 %», «12 450».
- Goes in `TooltipContent` or in a Leaflet tooltip.

## Props

`title`, `values` with `label` and `value`.
