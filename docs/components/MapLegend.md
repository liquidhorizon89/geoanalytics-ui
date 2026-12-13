# MapLegend

The choropleth legend: scale classes, «Немає даних» (No data) with hatching, quality, method and source.

## Rules

- Up to 5 classes; labels with value bounds.
- The classification method is always visible: «Квантилі серед громад області» (Quantiles among the oblast's hromadas).
- Placement: a free corner, not over the attribution.
- The background is translucent (`surface-on-map`, 90%) with a blur (`backdrop-blur-md`), so the map shows through without getting in the way of reading. The legend holds only `text-primary` and `text-secondary` text: links and statuses do not pass contrast on this background.

## Props

`title`, `unit`, `scale`, `classes`, `noData`, `showQuality`, `method`, `source`.
