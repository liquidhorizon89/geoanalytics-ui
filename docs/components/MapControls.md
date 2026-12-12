# MapControls

Контроли карти в позиціях Leaflet: зум, масштаб, атрибуція, перемикач підкладки.

## Правила

- У застосунку з Leaflet беріть рідні контроли (їх стилізує styles.css), а BasemapSwitcher — з бібліотеки.
- MapControls — для прототипів і прев'ю.
- У плаваючому макеті `AppShell` рідні контроли Leaflet самі зсуваються у вільну від панелей область карти (змінні `--ga-map-inset-*`).
- Зум, перемикач підкладки й масштаб мають напівпрозорий фон `surface-on-map` із розмиттям карти під ним (`backdrop-blur-md`); атрибуція лишається на суцільному `surface-raised`, бо в ній посилання.

## Пропси

`onZoomIn`, `onZoomOut`, `basemap`, `onBasemapChange`, `scaleLabel`, `attribution`.
