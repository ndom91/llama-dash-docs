/**
 * Fetches a font alongside the CSS instead of after it. `crossOrigin` is
 * required even on the same origin, or the browser downloads the font twice.
 */
export function preloadFont(file: string) {
  return {
    rel: "preload",
    href: `/fonts/${file}`,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  } as const;
}
