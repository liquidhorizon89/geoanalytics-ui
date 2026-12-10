/** Шкали карти й CSS-змінні їхніх класів. Значення живуть у токенах, тут лише назви. */
export type MapScale = "default" | "alert" | "change" | "category";

const CHANGE_STEPS = ["m2", "m1", "0", "p1", "p2"];

/** CSS-колір класу шкали: var(--ga-map-…). index рахується від 0. */
export function scaleColor(scale: MapScale, index: number): string {
  switch (scale) {
    case "default":
      return `var(--ga-map-seq-default-${index + 1})`;
    case "alert":
      return `var(--ga-map-seq-alert-${index + 1})`;
    case "change":
      return `var(--ga-map-div-change-${CHANGE_STEPS[index] ?? "0"})`;
    case "category":
      return `var(--ga-map-cat-${index + 1})`;
  }
}

/** Скільки класів має шкала. */
export function scaleSize(scale: MapScale): number {
  return scale === "category" ? 8 : 5;
}
