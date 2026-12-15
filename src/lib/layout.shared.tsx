import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { GitHubIcon, githubUrl } from "@/components/github";
import { Logo } from "@/components/logo";
import { gitConfig } from "./shared";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <Logo />,
    },
    links: [
      {
        type: "icon",
        url: githubUrl,
        text: "GitHub",
        label: "GitHub",
        icon: <GitHubIcon />,
        external: true,
        on: "nav",
      },
      {
        type: "icon",
        url: githubUrl,
        text: "GitHub",
        label: `${gitConfig.user}/${gitConfig.repo} GitHub repository`,
        icon: (
          <span className="ld-sidebar-github-link">
            <GitHubIcon />
            <span className="ld-sidebar-github-repo">
              {gitConfig.user}/{gitConfig.repo}
            </span>
          </span>
        ),
        external: true,
        on: "menu",
      },
    ],
  };
}
