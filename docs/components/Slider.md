# Slider

A slider for one value or a range; the basis for layer opacity and the time slider.

A shadcn/ui component (new-york-v4) with Geoanalytics sizes and colors; the API is as in the shadcn docs.

## Rules

- The value is an array: `[70]` for one thumb, `[20, 80]` for a range.
- A single thumb must have `aria-label` (or `aria-labelledby`) and, where the value is not a number, `aria-valuetext`: «70 %», «березень 2026» (March 2026).
- Show the current value as text next to it.
- For periods use TimeSlider.

## Props

`value`/`defaultValue`, `onValueChange`, `min`, `max`, `step`, `disabled`, `orientation`.
