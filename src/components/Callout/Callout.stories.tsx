import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Callout } from "./Callout";

const FIGMA_URL =
  "https://www.figma.com/design/L3nQNa9QL81EzfSsiG00Q6/Final-Airbnb-UI-Kit--Community-?node-id=235-2639";

const meta = {
  title: "Components/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "A notification callout that displays reservation status. Airbnb design system.",
      },
    },
  },
  args: {
    variant: "cancelation",
    title: "Your reservation",
    status: "CANCELED",
    stayName: "tiny house, tiny farm",
    reservationCode: "XMPQKAPZ6D",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["cancelation"],
    },
  },
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Cancelation: Story = {
  args: { variant: "cancelation" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const callout = canvas.getByTestId("ds-callout");
    await expect(callout).toBeInTheDocument();
    await expect(callout).toHaveTextContent("CANCELED");
    await expect(callout).toHaveTextContent("Reservation code: XMPQKAPZ6D");
  },
};
