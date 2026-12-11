import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, TooltipValues } from "../index";

export default { title: "Основні/Tooltip", component: Tooltip, parameters: { preview: { height: 130 } } };

export const Default = {
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Наведіть</Button>
        </TooltipTrigger>
        <TooltipContent>Дані станом на 31.03.2026</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};

export const WithValues = {
  render: () => (
    <TooltipProvider>
      <Tooltip defaultOpen>
        <TooltipTrigger asChild>
          <Button variant="outline">Громада А</Button>
        </TooltipTrigger>
        <TooltipContent side="right">
          <TooltipValues title="Громада А" values={[{ label: "Покриття", value: "71,2 %" }, { label: "Населення", value: "12 450" }]} />
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};
