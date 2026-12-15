import { useHydrated } from "@tanstack/react-router";
import { useTheme } from "fumadocs-ui/provider/base";
import { Activity, Boxes, Expand, History, MessagesSquare } from "lucide-react";
import { useEffect, useState } from "react";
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
      "Check queue time, time to first token and decode time for a single request. Inspect the headers and payload alongside the timings.",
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
  const dark = useHydrated() && resolvedTheme === "dark";
  const [active, setActive] = useState(screens[0]);
  // Older homepage links used #sessions for the session walkthrough.
  useEffect(() => {
    function showSessions() {
      if (window.location.hash === "#sessions") {
        setActive(
          screens.find((screen) => screen.id === "sessions") ?? screens[0],
        );
      }
    }
    showSessions();
    window.addEventListener("hashchange", showSessions);
    return () => window.removeEventListener("hashchange", showSessions);
  }, []);
  const image = `/screenshots/${active.file}${dark ? "" : "_light"}.png`;
  return (
    <section className="chapter" id="tour" aria-label="Dashboard tour">
      <div className="tour-heading" id="sessions">
        <h2>
          Inside the dashboard<span>.</span>
        </h2>
        <fieldset className="views" aria-label="Dashboard screens">
          {screens.map((screen) => (
            <button
              type="button"
              key={screen.id}
              data-choice={screen.id}
              aria-pressed={active === screen}
              onClick={() => setActive(screen)}
            >
              <screen.icon />
              {screen.label}
            </button>
          ))}
        </fieldset>
      </div>
      <div className="preview">
        <a
          href={image}
          target="_blank"
          rel="noopener"
          aria-label={`Open full-size ${active.label} screenshot`}
        >
          <img
            loading="lazy"
            src={image}
            alt={`llama-dash · ${active.label}`}
          />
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
