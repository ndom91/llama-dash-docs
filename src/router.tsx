import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { lazy } from "react";
import { routeTree } from "./routeTree.gen";

const NotFound = lazy(() => import("@/components/not-found"));

export function getRouter() {
  return createTanStackRouter({
    routeTree,
    defaultPreload: "intent",
    scrollRestoration: true,
    defaultNotFoundComponent: NotFound,
    // Unknown URLs are served the page prerendered for /404, and the router
    // starts out pending when the URL differs. Rendering the same page then
    // keeps hydration in sync. Navigation never shows it.
    defaultPendingComponent: NotFound,
    defaultPendingMs: Number.POSITIVE_INFINITY,
    defaultPendingMinMs: 0,
  });
}
