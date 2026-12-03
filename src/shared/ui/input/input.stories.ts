import type { Meta, StoryObj } from "@storybook/react-vite";
import { within, expect, userEvent, fn } from "storybook/test";
import Input from "./index.tsx";

const meta: Meta<typeof Input> = {
  title: "ui/input",
  component: Input,
  tags: ["autodocs"],
  args: { onBlur: fn() },
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: "Введите текст...",
    appearance: "white",
  },
};

export const FloatingPlaceholder: Story = {
  args: {
    placeholder: "Электронная почта",
    floatingPlaceholder: true,
    appearance: "gray",
  },
};

export const FloatingPlaceholderFilled: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(
      canvas.getByTestId("FloatingPlaceholderFilled"),
      "gmail",
      {
        delay: 100,
      },
    );
    await expect(canvas.getByText("Электронная почта")).toHaveStyle(
      "font-size: 11px",
    );
  },
  args: {
    placeholder: "Электронная почта",
    floatingPlaceholder: true,
    appearance: "gray",
    id: "FloatingPlaceholderFilled",
  },
};

export const Password: Story = {
  args: {
    placeholder: "Введите пароль",
    password: true,
  },
};
