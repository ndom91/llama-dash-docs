import { ArrowRight } from "lucide-react";
import { Fragment, useState } from "react";
import { GitHubIcon, githubUrl } from "@/components/github";
import { Board, BoardDefs } from "./board";
import { DocsLink } from "./links";
import { useSwapClass } from "./use-swap-class";

const layers = [
  {
    name: "CLIENT",
    label: "Client",
    y: 124,
    height: 20,
    title: "The client",
    description:
      "Point an OpenAI or Anthropic client at llama-dash. Use the model ID from your config and a key from the dashboard.",
    link: "Client setup",
    path: "clients/endpoints",
  },
  {
    name: "LLAMA-DASH",
    label: "llama-dash",
    y: 217,
    height: 46,
    title: "The gateway",
    description:
      "llama-dash checks API keys, applies routing rules and logs requests. The dashboard and proxy share port 3000.",
    link: "Proxy docs",
    path: "concepts/proxy",
  },
  {
    name: "LLAMA-SWAP",
    label: "Backend",
    y: 333,
    height: 46,
    title: "The backend",
    description:
      "llama-swap starts and stops llama.cpp model servers. It loads the GGUF files you select and runs inference on your host.",
    link: "Backend setup",
    path: "getting-started/llama-swap",
  },
] as const;
type Layer = (typeof layers)[number];

export function Stack() {
  const [active, setActive] = useState<Layer>(layers[1]);
  const swap = useSwapClass(active.name);
  return (
    <>
      <section className="hero" id="architecture">
        <div className="pitch">
          <h1>
            One gateway for
            <br />
            your LLM stack<em>.</em>
          </h1>
          <p>
            Route requests between local models and hosted providers, manage API
            keys and monitor inference traffic. Open source, self-hosted and
            built around llama.cpp.
          </p>
          <div className="row actions">
            <a className="btn cta" href="#install">
              Get started <ArrowRight />
            </a>
            <a className="btn source" href={githubUrl}>
              <GitHubIcon /> View source
            </a>
          </div>
        </div>
        <figure>
          <svg
            id="machine"
            role="img"
            aria-label="Exploded view of the client, llama-dash gateway and llama-swap backend. Select a layer below to learn more."
            viewBox="0 0 620 518"
            fill="none"
            stroke="var(--outline)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          >
            <BoardDefs />
            <rect
              x="1"
              y="4"
              width="618"
              height="503"
              stroke="none"
              fill="url(#dots)"
            />
            <path
              d="M2 12h16M10 4v16M602 12h16M610 4v16M2 499h16M10 491v16M602 499h16M610 491v16"
              stroke="var(--guide)"
            />
            <path
              d="M62 352 325 489 558 370 293 236Z"
              stroke="none"
              fill="url(#hatch)"
            />
            {[...layers].reverse().map((layer) => (
              <Board
                key={layer.name}
                {...layer}
                active={active === layer}
                onSelect={() => setActive(layer)}
              />
            ))}
          </svg>
          <figcaption>
            <fieldset aria-label="Explore a layer">
              {layers.map((layer) => (
                <button
                  key={layer.name}
                  type="button"
                  aria-pressed={layer === active}
                  onClick={() => setActive(layer)}
                >
                  {layer.label}
                </button>
              ))}
            </fieldset>
          </figcaption>
        </figure>
      </section>
      <section className={`explain ${swap ?? ""}`} aria-live="polite">
        <Fragment key={active.name}>
          <h2>{active.title}</h2>
          <p>{active.description}</p>
          <DocsLink path={active.path}>{active.link}</DocsLink>
        </Fragment>
      </section>
    </>
  );
}
