import { createFileRoute } from "@tanstack/react-router";
import NotFound from "@/components/not-found";
import { appName } from "@/lib/shared";

// Hydration needs a route below the root to match, so unknown URLs land here
// rather than on the router's default not-found component.
export const Route = createFileRoute("/$")({
  head: () => ({
    meta: [
      { title: `Page not found | ${appName}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: NotFound,
});
