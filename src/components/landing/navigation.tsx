import { useTheme } from "fumadocs-ui/provider/base";
import { ArrowRight, Moon, Sun } from "lucide-react";
import { GitHubIcon, githubUrl } from "@/components/github";
import { Logo } from "@/components/logo";
import { DocsLink } from "./links";

/** Pages other than the homepage pass "/" so section links lead back to it. */
export function Navigation({ base = "" }: { base?: "" | "/" }) {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <nav className="wrap" aria-label="Main">
      <a className="brand" href={base || "#top"} aria-label="llama-dash home">
        <Logo />
        <span className="name">llama-dash</span>
      </a>
      <a className="hide" href={`${base}#features`}>
        Features
      </a>
      <a className="hide" href={`${base}#tour`}>
        Screenshots
      </a>
      <DocsLink plain>Docs</DocsLink>
      <a className="github" href={githubUrl} aria-label="GitHub">
        <GitHubIcon />
        <span>GitHub</span>
        <ArrowRight />
      </a>
      <button
        type="button"
        className="switch"
        aria-label="Toggle color theme"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      >
        <Moon className="moon" />
        <Sun className="sun" />
      </button>
    </nav>
  );
}
