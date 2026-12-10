import { EmptyState } from "../index";

export default { title: "Дані/EmptyState", component: EmptyState };

export const Default = { args: { variant: "no-data", description: "Для цієї громади немає даних за вибраний період." } };

export const Error = { args: { variant: "error", description: "Сервер не відповідає. Спробуйте ще раз." } };

export const NotFound = { args: { variant: "not-found", description: "Змініть фільтри або пошуковий запит." } };
