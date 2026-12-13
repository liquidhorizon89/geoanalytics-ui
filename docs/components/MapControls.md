# MapControls

Map controls in Leaflet positions: zoom, scale, attribution, basemap switcher.

## Rules

- In an app with Leaflet use the native controls (styled by styles.css), and take BasemapSwitcher from the library.
- MapControls is for prototypes and previews.
- In the floating `AppShell` layout the native Leaflet controls shift into the map area free of panels by themselves (the `--ga-map-inset-*` variables).
- Zoom, the basemap switcher and the scale have the translucent `surface-on-map` background with the map blurred beneath it (`backdrop-blur-md`); attribution stays on solid `surface-raised` because it holds links.

## Props

`onZoomIn`, `onZoomOut`, `basemap`, `onBasemapChange`, `scaleLabel`, `attribution`.
