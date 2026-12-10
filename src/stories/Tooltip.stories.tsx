import { Button, Tooltip, TooltipValues } from "../index";

export default { title: "Основні/Tooltip", component: Tooltip };

export const Default = {
  args: {
    content: <TooltipValues title="Громада А" values={[{ label: "Покриття", value: "71,2 %" }, { label: "Населення", value: "12 450" }]} />,
    children: <Button>Наведіть</Button>,
  },
};
