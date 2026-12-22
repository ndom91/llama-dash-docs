import { useHydrated, useLocation, useNavigate } from "@tanstack/react-router";
import { useTheme } from "fumadocs-ui/provider/base";
import { Activity, Boxes, Expand, History, MessagesSquare } from "lucide-react";
import { Fragment, useState } from "react";
import { DocsLink } from "./links";
import { SlidingTabs } from "./sliding-tabs";
import { useSwapClass } from "./use-swap-class";

const screens = [
  {
    id: "models",
    label: "Models",
    icon: Boxes,
    file: "dashboard",
    title: "Which models are loaded?",
    caption:
      "See when each model entered memory and when it last handled a request. Open Models to unload one and free up space.",
  },
  {
    id: "requests",
    label: "Requests",
    icon: History,
    file: "request-details",
    title: "What took so long?",
    caption:
      "See how long the model spent processing the prompt and generating tokens. For streams, check when the proxy saw the first output.",
  },
  {
    id: "sessions",
    label: "Sessions",
    icon: MessagesSquare,
    file: "sessions",
    title: "What did the agent do?",
    caption:
      "Follow a session from the first prompt to the last response. Each tool call sits next to its result in the transcript.",
  },
  {
    id: "system",
    label: "System",
    icon: Activity,
    file: "system",
    title: "Is the GPU maxed out?",
    caption:
      "Compare GPU utilization, memory, temperature and power over time on the host running llama-dash.",
  },
];

/** Fades to a new screenshot once it loads, over the last one that did. */
function Screenshot({
  file,
  alt,
  dark,
  fade,
}: {
  file: string;
  alt: string;
  dark: boolean;
  fade: boolean;
}) {
  const [layers, setLayers] = useState<{
    current: string;
    loaded: boolean;
    previous?: string;
  }>({ current: file, loaded: false });
  const { current, loaded, previous } = layers;
  if (current !== file) {
    let behind = loaded ? current : previous;
    if (behind === file) behind = undefined;
    setLayers({
      current: file,
      // Returning mid-fade reuses an image that won't fire another load event.
      loaded: file === previous,
      previous: fade ? behind : undefined,
    });
  }
  const reveal = () =>
    setLayers((state) =>
      state.current === file && !state.loaded
        ? { ...state, loaded: true }
        : state,
    );
  return [previous, current].map((name) => {
    if (!name) return null;
    const active = name === current;
    const image = `/screenshots/${name}${dark ? "" : "_light"}`;
    const phase = previous && (loaded ? "entering" : "loading");
    return (
      // Keyed by screenshot, so a theme change swaps the source in place.
      <picture
        key={name}
        data-state={active ? phase : undefined}
        onAnimationEnd={() =>
          setLayers((state) => ({ ...state, previous: undefined }))
        }
      >
        <source media="(max-width: 540px)" srcSet={`${image}_mobile.webp`} />
        <img
          // Images can finish before hydration, which misses their load event.
          ref={(img) => {
            if (active && img?.complete && img.naturalWidth) reveal();
          }}
          loading="lazy"
          src={`${image}.webp`}
          alt={active ? alt : ""}
          onLoad={active ? reveal : undefined}
          onError={active ? reveal : undefined}
        />
      </picture>
    );
  });
}

export function Tour() {
  const { resolvedTheme } = useTheme();
  const hydrated = useHydrated();
  const dark = hydrated && resolvedTheme === "dark";
  const hash = useLocation({ select: (location) => location.hash });
  const navigate = useNavigate();
  const active =
    screens.find(({ id }) => hydrated && id === hash) ?? screens[0];
  const selected = hydrated ? active.id : undefined;
  const swap = useSwapClass(selected);
  return (
    <section className="chapter" id="tour" aria-label="Dashboard tour">
      <div className="tour-heading">
        <h2>
          Inside the dashboard<span>.</span>
        </h2>
        <SlidingTabs
          className="views"
          label="Dashboard screens"
          selected={selected}
        >
          {screens.map((screen) => (
            <button
              type="button"
              key={screen.id}
              id={screen.id}
              data-choice={screen.id}
              aria-pressed={active === screen}
              onClick={() =>
                navigate({
                  hash: screen.id,
                  replace: true,
                  resetScroll: false,
                  hashScrollIntoView: false,
                })
              }
            >
              <screen.icon />
              {screen.label}
            </button>
          ))}
        </SlidingTabs>
      </div>
      <div className="preview">
        <a
          href={`/screenshots/${active.file}${dark ? "" : "_light"}.png`}
          target="_blank"
          rel="noopener"
          aria-label={`Open full-size ${active.label} screenshot`}
        >
          <Screenshot
            file={active.file}
            alt={`llama-dash · ${active.label}`}
            dark={dark}
            fade={swap !== undefined}
          />
          <span>
            <Expand />
          </span>
        </a>
      </div>
      <div className={`tour-info ${swap ?? ""}`} aria-live="polite">
        <Fragment key={active.id}>
          <h3>{active.title}</h3>
          <p className="answer">{active.caption}</p>
          <DocsLink path={`dashboard/${active.id}`}>
            {active.label} docs
          </DocsLink>
        </Fragment>
      </div>
    </section>
  );
}
