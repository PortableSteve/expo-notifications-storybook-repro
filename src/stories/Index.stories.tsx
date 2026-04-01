import type { Meta, StoryObj } from "@storybook/react-native-web-vite";

import Index from "../app/index";

const meta = {
  title: "Index",
  component: Index,
} satisfies Meta<typeof Index>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
