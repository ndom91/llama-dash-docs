import { remarkSteps } from "fumadocs-core/mdx-plugins";
import { defineConfig, defineDocs } from "fumadocs-mdx/config";
import lastModified from "fumadocs-mdx/plugins/last-modified";

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
});

export default defineConfig({
  plugins: [lastModified()],
  mdxOptions: {
    // Keep public URLs and let Fumadocs read intrinsic dimensions at build time.
    remarkImageOptions: { useImport: false, external: false },
    valueToExport: ["leadScreenshot"],
    remarkPlugins: [
      remarkSteps,
      () => (tree, file) => {
        for (const block of tree.children) {
          if (block.type !== "paragraph") continue;
          const image = block.children[0];
          if (
            image?.type !== "image" ||
            !image.url.startsWith("/screenshots/") ||
            !image.data?.hProperties
          )
            continue;
          file.data.leadScreenshot = image.url;
          image.data.hProperties.decoding = "sync";
          image.data.hProperties.fetchPriority = "high";
          break;
        }
      },
    ],
  },
});
