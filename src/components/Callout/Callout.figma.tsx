import figma from "@figma/code-connect";
import { Callout } from "./Callout";

figma.connect(Callout, "https://www.figma.com/design/L3nQNa9QL81EzfSsiG00Q6/Final-Airbnb-UI-Kit--Community-?node-id=235-2639", {
  props: {
    variant: figma.enum("Property 1", {
      "Cancelation": "cancelation",
    }),
    title: figma.string("Title"),
    status: figma.string("Status"),
    stayName: figma.string("Stay Name"),
    reservationCode: figma.string("Reservation Code"),
  },
  example: ({ variant, title, status, stayName, reservationCode }) => (
    <Callout
      variant={variant}
      title={title}
      status={status}
      stayName={stayName}
      reservationCode={reservationCode}
    />
  ),
});
