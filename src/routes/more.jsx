import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";

export const Route = createFileRoute("/more")({
  head: () => ({
    meta: [
      { title: "Saheli · More" },
      { name: "description", content: "All Saheli sections." },
      { property: "og:title", content: "Saheli · More" },
      { property: "og:description", content: "All Saheli sections." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: lazyRouteComponent(() => import("@/pages/More.jsx")),
});
