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
  });
}
