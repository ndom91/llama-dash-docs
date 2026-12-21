import browserCollections from "collections/browser";
import type { TOCItemType } from "fumadocs-core/toc";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  PageLastUpdate,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/glass/page";
import type { ComponentType } from "react";
import { useMDXComponents } from "@/components/mdx";
import { gitConfig } from "@/lib/shared";

type DocsFrontmatter = {
  title: string;
  description?: string;
};

type MDXContent = ComponentType<{
  components?: ReturnType<typeof useMDXComponents>;
}>;

export const clientLoader = browserCollections.docs.createClientLoader({
  component(
    { toc, frontmatter, default: MDX },
    {
      markdownUrl,
      path,
      lastModifiedTime,
    }: {
      markdownUrl: string;
      path: string;
      lastModifiedTime: Date | undefined;
    },
  ) {
    return (
      <DocsPageContent
        toc={toc}
        frontmatter={frontmatter}
        MDX={MDX}
        markdownUrl={markdownUrl}
        path={path}
        lastModifiedTime={lastModifiedTime}
      />
    );
  },
});

function DocsPageContent({
  toc,
  frontmatter,
  MDX,
  markdownUrl,
  path,
  lastModifiedTime,
}: {
  toc: TOCItemType[];
  frontmatter: DocsFrontmatter;
  MDX: MDXContent;
  markdownUrl: string;
  path: string;
  lastModifiedTime: Date | undefined;
}) {
  const mdxComponents = useMDXComponents();

  return (
    <DocsPage toc={toc}>
      <DocsTitle>{frontmatter.title}</DocsTitle>
      <DocsDescription>{frontmatter.description}</DocsDescription>
      <div className="flex flex-row gap-2 items-center border-b -mt-4 pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${path}`}
        />
      </div>
      <DocsBody>
        <MDX components={mdxComponents} />
      </DocsBody>
      {lastModifiedTime && <PageLastUpdate date={lastModifiedTime} />}
    </DocsPage>
  );
}
