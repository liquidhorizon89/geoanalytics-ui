import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "../index";

export default { title: "Основні/Select", component: Select, parameters: { preview: { height: 260 } } };

export const Default = {
  args: {
    defaultValue: "hromada",
    children: (
      <>
        <SelectTrigger aria-label="Рівень" className="w-48">
          <SelectValue placeholder="Виберіть…" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="oblast">Область</SelectItem>
          <SelectItem value="raion">Район</SelectItem>
          <SelectItem value="hromada">Громада</SelectItem>
        </SelectContent>
      </>
    ),
  },
};

export const Grouped = {
  args: {
    children: (
      <>
        <SelectTrigger aria-label="Показник" className="w-64">
          <SelectValue placeholder="Виберіть показник…" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Медицина</SelectLabel>
            <SelectItem value="coverage">Покриття первинною медициною</SelectItem>
            <SelectItem value="gap">Розрив у доступі</SelectItem>
          </SelectGroup>
          <SelectGroup>
            <SelectLabel>Населення</SelectLabel>
            <SelectItem value="population">Чисельність</SelectItem>
          </SelectGroup>
        </SelectContent>
      </>
    ),
  },
};

export const Small = {
  args: {
    defaultValue: "2026",
    children: (
      <>
        <SelectTrigger aria-label="Рік" size="sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="2025">2025</SelectItem>
          <SelectItem value="2026">2026</SelectItem>
        </SelectContent>
      </>
    ),
  },
};
