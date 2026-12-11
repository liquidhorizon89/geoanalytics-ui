# MapControls

Контроли карти в позиціях Leaflet: зум, масштаб, атрибуція, перемикач підкладки.

## Правила

- У застосунку з Leaflet беріть рідні контроли (їх стилізує styles.css), а BasemapSwitcher — з бібліотеки.
- MapControls — для прототипів і прев'ю.
- Зум, перемикач підкладки й масштаб мають напівпрозорий фон `surface-on-map`; атрибуція лишається на суцільному `surface-raised`, бо в ній посилання.

## Пропси

`onZoomIn`, `onZoomOut`, `basemap`, `onBasemapChange`, `scaleLabel`, `attribution`.
