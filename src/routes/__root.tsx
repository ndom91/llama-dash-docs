import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useHydrated,
} from "@tanstack/react-router";
import { useTheme } from "fumadocs-ui/provider/base";
import { RootProvider } from "fumadocs-ui/provider/tanstack";
import SearchDialog from "@/components/search";
import { appName } from "@/lib/shared";
import appCss from "@/styles/app.css?url";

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
    ],
    links: [
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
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
        <RootProvider search={{ SearchDialog }}>
          <ThemeColor />
          <Outlet />
        </RootProvider>
        <Scripts />
      </body>
    </html>
  );
}
