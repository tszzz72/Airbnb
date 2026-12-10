/* @ds-generated 545bb28d084a373f — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Card (238:2378)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import figma from "@figma/code-connect";
import { Card } from "./Card";

figma.connect(Card, "https://www.figma.com/design/L3nQNa9QL81EzfSsiG00Q6/Final-Airbnb-UI-Kit--Community-?node-id=238-2378", {
  props: {
    cardType: figma.enum("Card type", {
      "Default Card": "default",
      "Sleep Card": "sleep",
      "Reservation Card": "reservation",
      "Reservation Confirmation Card": "confirmation",
      "Discount Card": "discount",
      "Map Card": "map",
    }),
    title: figma.string("Title"),
    subtitle: figma.string("Subtitle"),
    price: figma.string("Price"),
    hearted: figma.boolean("Hearted"),
  },
  example: ({ cardType, title, subtitle, price, hearted }) => (
    <Card
      cardType={cardType}
      title={title}
      subtitle={subtitle}
      price={price}
      hearted={hearted}
    />
  ),
});
