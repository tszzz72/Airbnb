import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Card } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/L3nQNa9QL81EzfSsiG00Q6/Final-Airbnb-UI-Kit--Community-?node-id=238-2378";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "A surface that groups related content. Airbnb design system with 6 variants.",
      },
    },
  },
  args: {
    cardType: "default",
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    price: "$289",
    rating: 4.91,
    reviews: 120,
    onHeartClick: fn(),
  },
  argTypes: {
    cardType: {
      control: "select",
      options: [
        "default",
        "sleep",
        "reservation",
        "confirmation",
        "discount",
        "map",
      ],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { cardType: "default" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    const heartButton = canvas.getByRole("button", { name: /wishlist/i });
    await userEvent.click(heartButton);
    await expect(args.onHeartClick).toHaveBeenCalledTimes(1);
  },
};

export const Sleep: Story = {
  args: { cardType: "sleep", title: "Bedroom 2", subtitle: "2 single beds" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
    const heartButton = canvas.getByRole("button", { name: /wishlist/i });
    await userEvent.click(heartButton);
    await expect(args.onHeartClick).toHaveBeenCalledTimes(1);
  },
};

export const Reservation: Story = {
  args: {
    cardType: "reservation",
    nightlyPrice: "$500",
    discountedPrice: "$440",
    rating: 4.99,
    reviews: 337,
    checkIn: "2/6/2023",
    checkOut: "2/11/2023",
    guests: 1,
    priceBreakdown: [
      { label: "500 x 5 nights", value: "$2,500" },
      { label: "Long stay discount", value: "-$300", isDiscount: true },
      { label: "Cleaning fee", value: "$200" },
      { label: "Service fee", value: "$0" },
    ],
    totalLabel: "Total before taxes",
    totalValue: "$2,400",
    onReserveClick: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
    const reserveButton = canvas.getByRole("button", { name: /reserve/i });
    await userEvent.click(reserveButton);
    await expect(args.onReserveClick).toHaveBeenCalledTimes(1);
  },
};

export const Confirmation: Story = {
  args: {
    cardType: "confirmation",
    title: "Beautiful apartment in Seoul",
    subtitle: "Oct 23 - 28, 2024",
    price: "$1,445 total",
    rating: 4.66,
    reviews: 110,
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const heartButton = canvas.getByRole("button", { name: /wishlist/i });
    await userEvent.click(heartButton);
    await expect(args.onHeartClick).toHaveBeenCalledTimes(1);
  },
};

export const Discount: Story = {
  args: {
    cardType: "discount",
    title: "Private room in California",
    subtitle: "Private Room & Balcony-Connected...",
    bedInfo: "1 queen bed",
    price: "$289",
    originalPrice: "289",
    savedAmount: "$120",
    rating: 4.91,
    isSuperhost: true,
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
    const heartButton = canvas.getByRole("button", { name: /wishlist/i });
    await userEvent.click(heartButton);
    await expect(args.onHeartClick).toHaveBeenCalledTimes(1);
  },
};

export const Map: Story = {
  args: {
    cardType: "map",
    title: "Seoul, South Korea",
    subtitle: "Apr 17-22",
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const heartButton = canvas.getByRole("button", { name: /wishlist/i });
    await userEvent.click(heartButton);
    await expect(args.onHeartClick).toHaveBeenCalledTimes(1);
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 24,
        maxWidth: 1200,
      }}
    >
      <Card {...args} cardType="default" />
      <Card {...args} cardType="sleep" title="Bedroom 2" subtitle="2 single beds" />
      <Card
        {...args}
        cardType="reservation"
        nightlyPrice="$500"
        discountedPrice="$440"
        rating={4.99}
        reviews={337}
        checkIn="2/6/2023"
        checkOut="2/11/2023"
        priceBreakdown={[
          { label: "500 x 5 nights", value: "$2,500" },
          { label: "Long stay discount", value: "-$300", isDiscount: true },
          { label: "Cleaning fee", value: "$200" },
          { label: "Service fee", value: "$0" },
        ]}
        totalValue="$2,400"
      />
      <Card
        {...args}
        cardType="confirmation"
        title="Beautiful apartment"
        subtitle="Oct 23 - 28, 2024"
        price="$1,445 total"
      />
      <Card
        {...args}
        cardType="discount"
        title="Private room in California"
        subtitle="Private Room & Balcony-Connected..."
        bedInfo="1 queen bed"
        price="$289"
        originalPrice="289"
        savedAmount="$120"
        isSuperhost
      />
      <Card {...args} cardType="map" title="Seoul" subtitle="Apr 17-22" />
    </div>
  ),
};
