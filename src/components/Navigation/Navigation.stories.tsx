import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Navigation } from "./Navigation";

const FIGMA_URL =
  "https://www.figma.com/design/L3nQNa9QL81EzfSsiG00Q6/Final-Airbnb-UI-Kit--Community-?node-id=235-2441";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Top navigation bar with logo, search, and user actions. Airbnb design system with 3 variants.",
      },
    },
  },
  args: {
    type: "main",
    onSearchClick: fn(),
    onLoginClick: fn(),
    onMenuClick: fn(),
  },
  argTypes: {
    type: {
      control: "inline-radio",
      options: ["main", "stays", "expanded"],
    },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: { type: "main" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");
    await expect(nav).toBeInTheDocument();
    const searchButton = canvas.getByLabelText("Search");
    await userEvent.click(searchButton);
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
  },
};

export const Stays: Story = {
  args: { type: "stays" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");
    await expect(nav).toBeInTheDocument();
    await expect(canvas.getByText("Anywhere")).toBeInTheDocument();
  },
};

export const Expanded: Story = {
  args: { type: "expanded" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");
    await expect(nav).toBeInTheDocument();
    const searchButton = canvas.getByLabelText("Search");
    await userEvent.click(searchButton);
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
  },
};
