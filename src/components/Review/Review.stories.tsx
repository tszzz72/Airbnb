import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Review } from "./Review";

const FIGMA_URL =
  "https://www.figma.com/design/L3nQNa9QL81EzfSsiG00Q6/Final-Airbnb-UI-Kit--Community-?node-id=223-1533";

const meta = {
  title: "Components/Review",
  component: Review,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Review component with two variants: rating scale and review comment. Airbnb design system.",
      },
    },
  },
  args: {
    variant: "scale",
    items: [
      { label: "Cleanliness", score: 4.8 },
      { label: "Accuracy", score: 4.8 },
      { label: "Communication", score: 4.8 },
      { label: "Location", score: 4.8 },
      { label: "Check-in", score: 4.8 },
      { label: "Value", score: 4.8 },
    ],
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["scale", "review"],
    },
  },
} satisfies Meta<typeof Review>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Scale: Story = {
  args: { variant: "scale" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const review = canvas.getByTestId("ds-review");
    await expect(review).toBeInTheDocument();
    await expect(canvas.getByText("Cleanliness")).toBeInTheDocument();
    const scores = canvas.getAllByText("4.8");
    await expect(scores).toHaveLength(6);
  },
};

export const ReviewComment: Story = {
  args: {
    variant: "review",
    name: "Chloe",
    date: "January 2023",
    comment:
      "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee. Highly recommend this to anyone visiting!",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const review = canvas.getByTestId("ds-review");
    await expect(review).toBeInTheDocument();
    await expect(canvas.getByText("Chloe")).toBeInTheDocument();
    await expect(canvas.getByText("January 2023")).toBeInTheDocument();
  },
};
