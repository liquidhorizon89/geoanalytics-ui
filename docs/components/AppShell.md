# AppShell

The analytics screen shell: top bar, left and right panels, map, bottom panel.

## Rules

- The map area is isolated (`isolate`): Leaflet z-indexes do not cover menus and popovers.
- The `docked` layout (default): panels sit against the edges, the map between them. Use it when the main work happens in the table and panels.
- The `floating` layout: the map is full screen, and the top, side and bottom panels float over it as blocks with `radius-lg` corners, a border and `shadow-sm`. Use it when the map is the main thing on the screen.
- Floating panels are translucent: the `surface-panel-floating` background (85% opacity in the light theme, 90% in the dark one) with the map blurred beneath it (`backdrop-blur-md`). This is the highest transparency at which text, links, statuses and field borders on the panel still pass contrast over any map fill, so do not make the panels more transparent. The shell sets the background itself; fields, cards and the table header inside stay solid, and charts sit in a `Card`. In the `docked` layout panels are solid (`surface-panel`).
- Pass the legend, the basemap switcher and `CompareTray` to `mapOverlay`, not to `children`: they land in the map area free of panels in both layouts. Position them `absolute` and add `pointer-events-auto`.
- In the `floating` layout the shell sets the variables `--ga-map-inset-top`, `-right`, `-bottom`, `-left` (insets of the free area). The Leaflet styles use them to shift zoom, scale and attribution; add the same insets to `fitBounds` so the territory does not hide under the panels.
- A collapsed `SidePanel` in the `floating` layout shrinks to a button at the top, and the map takes its place.

## Props

`title`, `breadcrumb`, `asOf`, `headerActions`, `left`, `right`, `bottom`, `mapOverlay`, `layout` (`docked`, `floating`), `children`.
