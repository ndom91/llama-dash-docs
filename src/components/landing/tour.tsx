import { useHydrated, useLocation, useNavigate } from "@tanstack/react-router";
import { useTheme } from "fumadocs-ui/provider/base";
import { Activity, Boxes, Expand, History, MessagesSquare } from "lucide-react";
import { DocsLink } from "./links";

const screens = [
  {
    id: "models",
    label: "Models",
    icon: Boxes,
    file: "dashboard_001",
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
    file: "session_history_001",
    title: "What did the agent do?",
    caption:
      "Follow a session from the first prompt to the last response. Each tool call sits next to its result in the transcript.",
  },
  {
    id: "system",
    label: "System",
    icon: Activity,
    file: "system_001",
    title: "Is the GPU maxed out?",
    caption:
      "Compare GPU utilization, memory, temperature and power over time on the host running llama-dash.",
  },
];

export function Tour() {
  const { resolvedTheme } = useTheme();
  const hydrated = useHydrated();
  const dark = hydrated && resolvedTheme === "dark";
  const hash = useLocation({ select: (location) => location.hash });
  const navigate = useNavigate();
  const active =
    screens.find(({ id }) => hydrated && id === hash) ?? screens[0];
  const image = `/screenshots/${active.file}${dark ? "" : "_light"}`;
  return (
    <section className="chapter" id="tour" aria-label="Dashboard tour">
      <div className="tour-heading">
        <h2>
          Inside the dashboard<span>.</span>
        </h2>
        <fieldset className="views" aria-label="Dashboard screens">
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
        </fieldset>
      </div>
      <div className="preview">
        <a
          href={`${image}.png`}
          target="_blank"
          rel="noopener"
          aria-label={`Open full-size ${active.label} screenshot`}
        >
          <picture>
            <source
              media="(max-width: 540px)"
              srcSet={`${image}_mobile.webp`}
            />
            <img
              loading="lazy"
              src={`${image}.webp`}
              alt={`llama-dash · ${active.label}`}
            />
          </picture>
          <span>
            <Expand />
          </span>
        </a>
      </div>
      <div className="tour-info" aria-live="polite">
        <h3>{active.title}</h3>
        <p className="answer">{active.caption}</p>
        <DocsLink path={`dashboard/${active.id}`}>{active.label} docs</DocsLink>
      </div>
    </section>
  );
}
