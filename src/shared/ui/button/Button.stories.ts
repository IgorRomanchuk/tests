import { Button } from "./index";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof Button> = {
  title: "shared/ui/button",
  component: Button,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    label: "кнопка",
    backgroundColor: "red",
    primary: true
  },
};

export const SmallSize: Story = {
  args: {
    label: "кнопка",
    size: "small",
  },
};

export const LargeSize: Story = {
  // name: 'второстепенная', // Название компонента вместо LargeSize
  parameters: {
    docs: {
      description: {
        story: 'Описание в Docs'
      }
    }
  },
  args: {
    label: "кнопка",
    size: "large",
  },
};
