import { useHydrated, useLocation } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Board, BoardDefs, Guides } from "./landing/board";
import { DocsLink } from "./landing/links";
import { Llama } from "./landing/llama";
import { Navigation } from "./landing/navigation";
import "./landing/landing.css";
import "./not-found.css";

const reactions = [
  "It spat at you.",
  "Rude.",
  "It might be enjoying this.",
  "The cable is not coming back.",
  "Please stop.",
];

export default function NotFound() {
  const [pokes, setPokes] = useState(0);
  const hydrated = useHydrated();
  const pathname = useLocation({ select: (location) => location.pathname });
  const poke = () => setPokes((count) => count + 1);
  const reaction = reactions[Math.min(pokes, reactions.length) - 1];

  return (
    <div className="ld-root not-found" id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navigation base="/" />
      <main className="wrap hero" id="main" tabIndex={-1}>
        <div className="pitch">
          {/* The prerendered page serves every unknown URL, so it can't name one. */}
          <code className="missing">GET {hydrated ? pathname : "/"} 404</code>
          <h1>
            Something ate
            <br />
            this page<em>.</em>
          </h1>
          <p>We checked the rack. The llama isn’t talking.</p>
          <div className="row actions">
            <a className="btn cta" href="/">
              Back home <ArrowRight />
            </a>
            <DocsLink plain className="btn">
              Read the docs
            </DocsLink>
          </div>
        </div>
        <figure>
          <svg
            id="machine"
            role="img"
            aria-label="The llama-dash gateway is missing from its rack. A llama stands in its place, chewing on a network cable."
            viewBox="0 -148 620 666"
            fill="none"
            stroke="var(--outline)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          >
            <BoardDefs />
            <rect
              x="1"
              y="-144"
              width="618"
              height="651"
              stroke="none"
              fill="url(#dots)"
            />
            <path
              d="M2-136h16M10-144v16M602-136h16M610-144v16M2 499h16M10 491v16M602 499h16M610 491v16"
              stroke="var(--guide)"
            />
            <Board name="LLAMA-SWAP" height={46} y={333} />
            {/* Behind the llama, so they don't cross its face. */}
            <g transform="translate(78 -32)">
              <Guides length={365} />
            </g>
            <Llama
              pokes={pokes}
              fedUp={pokes >= reactions.length}
              onPoke={poke}
            />
            <Board name="CLIENT" height={20} y={-32} guide={0} />
          </svg>
          <figcaption>
            <button type="button" onClick={poke}>
              Poke the llama
            </button>
            <span role="status">{reaction}</span>
          </figcaption>
        </figure>
      </main>
    </div>
  );
}
