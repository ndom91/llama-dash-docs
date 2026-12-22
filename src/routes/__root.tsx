import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useHydrated,
} from "@tanstack/react-router";
import { useTheme } from "fumadocs-ui/provider/base";
import { RootProvider } from "fumadocs-ui/provider/tanstack";
import { lazy } from "react";
import { preloadFont } from "@/lib/fonts";
import { appName, siteUrl } from "@/lib/shared";
import appCss from "@/styles/app.css?url";

const SearchDialog = lazy(() => import("@/components/search"));

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        name: "color-scheme",
        content: "light dark",
      },
      {
        title: appName,
      },
      { property: "og:site_name", content: appName },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${siteUrl}/og.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "llama-dash: one gateway for your LLM stack",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      preloadFont("geistmono-variable.woff2"),
      { rel: "stylesheet", href: appCss },
    ],
    scripts: [
      {
        src: "https://stats.ndo.dev/api/script.js",
        "data-site-id": "5",
        defer: true,
      },
    ],
  }),
  component: RootComponent,
});

const themeColors = { light: "#fbf9f4", dark: "#070809" };

// Rendered here because route `head` keeps only one meta per name, and the
// theme toggle can override the system preference.
function ThemeColor() {
  const { resolvedTheme } = useTheme();
  const hydrated = useHydrated();
  if (!hydrated) {
    return (
      <>
        <meta
          name="theme-color"
          media="(prefers-color-scheme: light)"
          content={themeColors.light}
        />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: dark)"
          content={themeColors.dark}
        />
      </>
    );
  }
  return (
    <meta
      name="theme-color"
      content={resolvedTheme === "dark" ? themeColors.dark : themeColors.light}
    />
  );
}

function RootComponent() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="flex flex-col min-h-screen">
        <RootProvider search={{ SearchDialog, preload: false }}>
          <ThemeColor />
          <Outlet />
        </RootProvider>
        <Scripts />
      </body>
    </html>
  );
}
