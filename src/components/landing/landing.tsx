import { useTheme } from "fumadocs-ui/provider/base";
import { ArrowRight, Moon, Sun } from "lucide-react";
import { GitHubIcon, githubUrl } from "@/components/github";
import { Logo } from "@/components/logo";
import { Features } from "./features";
import { Rack } from "./illustrations";
import { DocsLink } from "./links";
import { Clients, Install } from "./setup";
import { Stack } from "./stack";
import { Tour } from "./tour";
import "./landing.css";

function Navigation() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <nav className="wrap" aria-label="Main">
      <a className="brand" href="#top" aria-label="llama-dash home">
        <Logo />
        <span className="name">llama-dash</span>
      </a>
      <a className="hide" href="#features">
        Features
      </a>
      <a className="hide" href="#tour">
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

export function LandingPage() {
  return (
    <div className="ld-root" id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main className="wrap" id="main" tabIndex={-1}>
        <Stack />
        <Features />
        <Tour />
        <Install />
        <Clients />
        <section className="project">
          <div>
            <h2>
              Open source<span>.</span>
            </h2>
            <p>
              llama-dash is MIT licensed. Browse the code, report an issue or
              send a pull request.
            </p>
            <div className="project-links">
              <a className="doclink" href={githubUrl}>
                GitHub <ArrowRight />
              </a>
              <DocsLink path="reference/contributing">Contribute</DocsLink>
              <a className="doclink" href={`${githubUrl}/issues`}>
                Issues <ArrowRight />
              </a>
            </div>
          </div>
          <Rack />
        </section>
      </main>
      <footer className="wrap">
        <a href="#top" aria-label="llama-dash home">
          <Logo />
        </a>
        <a href="#top">Back to top</a>
        <DocsLink plain>Docs</DocsLink>
        <a href={`${githubUrl}/releases`}>Releases</a>
        <a href={`${githubUrl}/blob/main/LICENSE`}>MIT License</a>
      </footer>
    </div>
  );
}
