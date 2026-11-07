import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";

export const Route = createFileRoute("/discover")({
  head: () => ({
    meta: [
      { title: "Saheli · Discover Articles & Awareness" },
      {
        name: "description",
        content:
          "Evidence-based menstrual health articles, hygiene education, self-care routines, and emergency supplies guidance.",
      },
    ],
  }),
  component: lazyRouteComponent(() => import("@/pages/Discover.jsx")),
});
