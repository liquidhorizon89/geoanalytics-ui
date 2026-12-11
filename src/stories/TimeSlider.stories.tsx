import { TimeSlider } from "../index";

export default { title: "Карта/TimeSlider", component: TimeSlider, parameters: { preview: { itemWidth: 280, height: 94 } } };

export const Default = { args: { periods: ["2025 Q1", "2025 Q2", "2025 Q3", "2025 Q4", "2026 Q1"], value: 4, onChange: () => {} } };
