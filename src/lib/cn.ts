import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Власні утиліти системи, про які tailwind-merge не знає. Без цього cn("h-control", "h-9") лишив би обидва класи.
// Текстові утиліти type-* — це шрифт, а не колір, тож їх не можна зливати з text-<колір>.
const CONTROL = ["control-sm", "control", "control-lg"];
const twMerge = extendTailwindMerge<"type-token">({
  extend: {
    classGroups: {
      "type-token": [{ type: ["title", "heading", "subheading", "body", "body-sm", "caption", "label", "kpi", "kpi-sm", "code"] }],
      h: [{ h: [...CONTROL, "row", "row-compact"] }],
      size: [{ size: CONTROL }],
      w: [{ w: ["panel-left", "panel-right"] }],
      z: [{ z: ["panel", "overlay", "tooltip"] }],
      duration: [{ duration: ["fast", "base"] }],
    },
    conflictingClassGroups: {
      // type-* задає і розмір, і вагу шрифту: пізніший type-* або text-sm/font-medium перемагає.
      "type-token": ["font-size", "font-weight", "leading"],
      "font-size": ["type-token"],
    },
  },
});

/** Об'єднує класи й прибирає конфлікти Tailwind (як cn у shadcn/ui). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
