import { Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, SourceFootnote } from "../index";

export default { title: "Основні/Card", component: Card, parameters: { preview: { itemWidth: 320, height: 241 } } };

export const Default = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Доступність первинної допомоги</CardTitle>
        <CardDescription>Миргородська громада, 2026 Q1</CardDescription>
      </CardHeader>
      <CardContent className="type-body">64,2 % населення мешкає в межах 30 хв від амбулаторії. Це на 3,4 п. п. вище за медіану області.</CardContent>
      <CardFooter>
        <SourceFootnote source="Демо-дані" date="31.03.2026" coverage="92% громад" />
      </CardFooter>
    </Card>
  ),
};

export const WithAction = {
  render: () => (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Заклади громади</CardTitle>
        <CardDescription>46 закладів первинної допомоги</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            Експорт
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="type-body">Заголовок із дією праворуч і межею під ним. Дію кладіть у CardAction.</CardContent>
    </Card>
  ),
};
