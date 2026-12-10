import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Наші текстові утиліти type-* — це шрифт, а не колір, тож tailwind-merge не має їх зливати з text-*.
const twMerge = extendTailwindMerge<"type-token">({
  extend: {
    classGroups: {
      "type-token": [{ type: ["title", "heading", "subheading", "body", "body-sm", "caption", "label", "kpi", "kpi-sm", "code"] }],
    },
  },
});

/** Об'єднує класи й прибирає конфлікти Tailwind (як cn у shadcn/ui). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
