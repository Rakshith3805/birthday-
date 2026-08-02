import { createFileRoute } from "@tanstack/react-router";
import BirthdayApp from "@/components/BirthdayApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A Little Surprise for Heebu" },
      {
        name: "description",
        content: "A cute, dreamy birthday surprise made just for Heebu.",
      },
      { property: "og:title", content: "A Little Surprise for Heebu" },
      {
        property: "og:description",
        content: "A cute, dreamy birthday surprise made just for Heebu.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <BirthdayApp />;
}
