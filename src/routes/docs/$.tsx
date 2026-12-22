import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { staticFunctionMiddleware } from "@tanstack/start-static-server-functions";
import { useFumadocsLoader } from "fumadocs-core/source/client";
import { DocsLayout } from "fumadocs-ui/layouts/glass";
import { Suspense } from "react";
import { clientLoader } from "@/components/docs-content";
import { preloadFont } from "@/lib/fonts";
import { baseOptions } from "@/lib/layout.shared";
import { slugsToMarkdownPath, source } from "@/lib/source";

export const Route = createFileRoute("/docs/$")({
  head: () => ({ links: [preloadFont("inter-regular.woff2")] }),
  component: Page,
  loader: async ({ params }) => {
    const slugs = params._splat?.split("/") ?? [];
    const data = await loader({ data: slugs }).catch((error: unknown) => {
      // Page data is prerendered JSON. A missing page gets the HTML 404 page
      // instead, which fails to parse.
      if (error instanceof SyntaxError) throw notFound();
      throw error;
    });
    // Start decoding on link intent without blocking navigation on the image.
    if (typeof window !== "undefined" && data.leadScreenshot) {
      const image = new Image();
      image.src = data.leadScreenshot;
      void image.decode().catch(() => undefined);
    }
    // Loaders ship in the main bundle. A static import here would add the docs
    // UI to every page, including the homepage.
    const docsContent = await import("@/components/docs-content");
    await docsContent.clientLoader.preload(data.path);
    return data;
  },
});

const loader = createServerFn({
  method: "GET",
})
  .inputValidator((slugs: string[]) => slugs)
  .middleware([staticFunctionMiddleware])
  .handler(async ({ data: slugs }) => {
    const page = source.getPage(slugs);
    if (!page) throw notFound();

    const lead = page.data._exports.leadScreenshot;
    return {
      leadScreenshot: typeof lead === "string" ? lead : undefined,
      path: page.path,
      markdownUrl: slugsToMarkdownPath(page.slugs).url,
      lastModifiedTime: page.data.lastModified,
      pageTree: await source.serializePageTree(source.getPageTree()),
    };
  });

function Page() {
  const { pageTree, path, markdownUrl, lastModifiedTime } = useFumadocsLoader(
    Route.useLoaderData(),
  );

  return (
    <DocsLayout {...baseOptions()} tree={pageTree}>
      <Link to={markdownUrl} hidden />
      <Suspense>
        {clientLoader.useContent(path, { markdownUrl, path, lastModifiedTime })}
      </Suspense>
    </DocsLayout>
  );
}
