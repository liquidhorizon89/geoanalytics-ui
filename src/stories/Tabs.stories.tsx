import { Tabs, TabsContent, TabsList, TabsTrigger } from "../index";

export default { title: "Основні/Tabs", component: Tabs };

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
