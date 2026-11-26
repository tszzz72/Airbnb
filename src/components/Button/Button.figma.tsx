/* @ds-generated ac8399c960d7381a — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Button (232:1522)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import figma from "@figma/code-connect";
import { Button } from "./Button";

figma.connect(Button, "https://www.figma.com/design/hQq9sd71SnG9O0PRSZb7Rq/Airbnb-UI-Kit--Community-?node-id=232-1522", {
  props: {
    variant: figma.enum("Type", {
      "Primary": "primary",
      "Secondary": "secondary",
      "Tertiary": "tertiary",
      "Link": "link",
    }),
    size: figma.enum("Size", {
      "Full-width": "full",
      "Small": "small",
    }),
    loading: figma.boolean("Loading"),
    children: figma.string("Label"),
  },
  example: ({ variant, size, loading, children }) => (
    <Button variant={variant} size={size} loading={loading}>{children}</Button>
  ),
});
