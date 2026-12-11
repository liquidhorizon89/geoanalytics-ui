import { Tabs, TabsContent, TabsList, TabsTrigger } from "../index";

export default { title: "Основні/Tabs", component: Tabs, parameters: { preview: { height: 122 } } };

export const Default = {
  args: {
    defaultValue: "profile",
    children: (
      <>
        <TabsList>
          <TabsTrigger value="profile">Профіль</TabsTrigger>
          <TabsTrigger value="trend">Динаміка</TabsTrigger>
          <TabsTrigger value="sources">Джерела</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">Ключові показники громади.</TabsContent>
        <TabsContent value="trend">Зміна показника за періодами.</TabsContent>
        <TabsContent value="sources">Джерела й дати оновлення.</TabsContent>
      </>
    ),
  },
};

export const Segmented = {
  args: {
    defaultValue: "map",
    children: (
      <>
        <TabsList variant="default">
          <TabsTrigger value="map">Карта</TabsTrigger>
          <TabsTrigger value="table">Таблиця</TabsTrigger>
        </TabsList>
        <TabsContent value="map">Хороплета показника.</TabsContent>
        <TabsContent value="table">Ті самі значення рядками.</TabsContent>
      </>
    ),
  },
};
