# SidePanel

A side panel with a header, scrolling, an action row and collapsing.

## Rules

- Left (280 px): indicator, filters, layers; right (360 px): profile of the selected territory.
- In the floating `AppShell` layout the panel becomes a rounded translucent block over the map (the shell provides the `surface-panel-floating` background), and when collapsed it shrinks to a button.

## Props

`title`, `side`, `collapsed`, `onCollapsedChange`, `actions`, `footer`.
