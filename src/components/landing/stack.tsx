import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { GitHubIcon, githubUrl } from "@/components/github";
import { DocsLink } from "./links";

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
            <defs>
              <pattern
                id="dots"
                width="7"
                height="7"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="3" cy="3" r=".85" stroke="none" fill="var(--dot)" />
              </pattern>
              <pattern
                id="hatch"
                width="6"
                height="6"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="m-1 1 2-2M0 6 6 0M5 7l2-2"
                  stroke="var(--dot)"
                  strokeWidth="1"
                />
              </pattern>
              <g id="bolt">
                <circle r="3.5" fill="var(--surface)" />
                <path d="m-1.6 1.6 3.2-3.2" strokeWidth="1.1" />
              </g>
              <g id="socket">
                <rect width="29" height="17" rx="1" fill="#121918" />
                <path d="M4 5h21v6H4z" stroke="none" fill="#a6b0ae" />
                <path d="M6 7h17" stroke="#151b1a" strokeWidth="2" />
              </g>
              <g id="chip">
                <rect width="72" height="65" rx="3" fill="#212625" />
                <path d="M10 12h28M10 18h16" stroke="#e9f1ea" />
                <circle cx="61" cy="54" r="2" fill="#fff" />
              </g>
            </defs>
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
                layer={layer}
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
      <section className="explain" aria-live="polite">
        <h2>{active.title}</h2>
        <p>{active.description}</p>
        <DocsLink path={active.path}>{active.link}</DocsLink>
      </section>
    </>
  );
}
function Vents({
  x,
  y,
  count,
  height,
}: {
  x: number;
  y: number;
  count: number;
  height: number;
}) {
  return (
    <g fill="currentColor" stroke="none">
      {Array.from({ length: count }, (_, i) => x + 6 * i).map((left) => (
        <rect key={left} x={left} y={y} width="3" height={height} rx="1.5" />
      ))}
    </g>
  );
}

function Face({ name }: { name: Layer["name"] }) {
  switch (name) {
    case "CLIENT":
      return <path d="M18 10h52M229 10h40" strokeWidth="4" />;
    case "LLAMA-DASH":
      return (
        <>
          <rect
            x="13"
            y="7"
            width="112"
            height="32"
            rx="3"
            fill="#0e1114"
            stroke="#111a16"
          />
          <text x="21" y="30" className="silk-logo">
            ld
          </text>
          <rect
            x="48"
            y="14"
            width="10"
            height="17"
            stroke="none"
            fill="var(--brand)"
          />
          <path d="M68 13v20" stroke="#54615b" strokeWidth=".8" />
          <text x="76" y="28" className="port">
            :3000
          </text>
          <circle cx="142" cy="23" r="4" fill="white" />
          <circle cx="157" cy="23" r="4" fill="#132519" />
          <Vents x={182} y={13} count={16} height={20} />
        </>
      );
    case "LLAMA-SWAP":
      return (
        <>
          <use href="#socket" x="15" y="14" />
          <use href="#socket" x="49" y="14" />
          <Vents x={100} y={12} count={29} height={21} />
        </>
      );
  }
}

function Surface({ name }: { name: Layer["name"] }) {
  switch (name) {
    case "CLIENT":
      return (
        <>
          <rect
            x="22"
            y="18"
            width="246"
            height="199"
            rx="6"
            fill="var(--screen)"
          />
          <path d="M22 46h246" />
          <g stroke="none" fill="currentColor">
            <circle cx="38" cy="32" r="4" />
            <circle cx="52" cy="32" r="4" />
            <circle cx="66" cy="32" r="4" />
          </g>
          <path
            d="m43 68 18 13-18 13m26 0h24"
            stroke="currentColor"
            strokeWidth="6"
          />
          <g stroke="currentColor" strokeWidth="5">
            <path d="M43 123h73m8 0h67M43 140h47m8 0h69M43 157h77m8 0h101M43 174h24m8 0h102" />
            <path d="M200 123h34M175 140h22M185 174h22" opacity=".4" />
          </g>
        </>
      );
    case "LLAMA-DASH":
      return (
        <>
          <path d="M0 26h290M0 196h290" strokeDasharray="4 5" />
          <path
            d={Array.from(
              { length: 10 },
              (_, i) => `M${38 + i * 9} 193v-21l24-24v-25`,
            ).join(" ")}
            strokeWidth="1"
          />
        </>
      );
    case "LLAMA-SWAP":
      return (
        <>
          <g strokeWidth="1">
            <path
              d={Array.from(
                { length: 12 },
                (_, i) => `M${130 + i * 6} 85v40l25 25v45h36`,
              ).join(" ")}
            />
            <path
              d={Array.from(
                { length: 6 },
                (_, i) => `M10 ${140 + i * 6}h105l32-32h120`,
              ).join(" ")}
            />
          </g>
          <use href="#chip" x="48" y="115" />
          <use href="#chip" x="166" y="96" />
          <Vents x={24} y={22} count={41} height={38} />
        </>
      );
  }
}

// Each projection shares the front corner of the board as its origin.
function Board({
  layer,
  active,
  onSelect,
}: {
  layer: Layer;
  active: boolean;
  onSelect: () => void;
}) {
  const { name, height, y } = layer;
  return (
    <g transform={`translate(78 ${y})`}>
      {name !== "LLAMA-SWAP" && (
        <path
          d="M0 0v116M261 130.5v116M472.5 24.75v116M211.5-105.75V10"
          strokeDasharray="3 5"
          stroke="var(--guide)"
        />
      )}
      {/* biome-ignore lint/a11y/noStaticElementInteractions: The figure caption provides accessible buttons for the same three layers. */}
      <g className={active ? "unit active" : "unit"} onClick={onSelect}>
        <title>{name}</title>
        <g transform="matrix(.9 .45 0 1 0 0)">
          <rect className="face" width="290" height={height} />
          <Face name={name} />
        </g>
        <g transform="matrix(.9 -.45 0 1 261 130.5)">
          <rect className="side" width="235" height={height} />
          <text x="17" y={height / 2 + 4}>
            {name}
          </text>
          {name === "CLIENT" ? (
            <path d="M178 10h35" strokeWidth="3" />
          ) : (
            <Vents x={112} y={8} count={18} height={30} />
          )}
        </g>
        <g transform="matrix(.9 .45 -.9 .45 211.5 -105.75)">
          <rect className="cap" width="290" height="235" />
          <rect className="rim" x="4" y="4" width="282" height="227" />
          <Surface name={name} />
          <use href="#bolt" x="12" y="12" />
          <use href="#bolt" x="278" y="12" />
          <use href="#bolt" x="12" y="223" />
          <use href="#bolt" x="278" y="223" />
        </g>
      </g>
    </g>
  );
}
