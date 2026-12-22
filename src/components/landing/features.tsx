import {
  Activity,
  GitBranch,
  Globe,
  History,
  KeyRound,
  MessagesSquare,
} from "lucide-react";
import { KeySettings } from "./demos/key-settings";
import { NetworkLog } from "./demos/network-log";
import { RequestLog } from "./demos/request-log";
import { RoutingRules } from "./demos/routing-rules";
import { SessionTranscript } from "./demos/session-transcript";
import { DocsLink } from "./links";

// The demos use made-up data. The homepage never contacts an inference server.
const entries = [
  {
    id: "history",
    layout: "split",
    icon: History,
    Demo: RequestLog,
    name: "Inference history",
    label: "Requests",
    lead: "Find the request that slowed down",
    body: "Filter by model, client or API key. Open a request to see the rule that handled it, its token counts and how long the model spent on the prompt.",
    path: "dashboard/requests",
    link: "Inspect requests",
  },
  {
    id: "network",
    layout: "wide",
    icon: Globe,
    Demo: NetworkLog,
    name: "Network proxy",
    label: "Connection history",
    lead: "See where your agent connected",
    body: "Point an agent at the optional HTTPS proxy. It logs each tunnel when it closes, with the key, destination, duration and bytes transferred. If a connection was blocked, you can see why. Paths, headers and bodies stay encrypted.",
    path: "concepts/network-proxy",
    link: "Set up the proxy",
  },
  {
    id: "keys",
    layout: "half",
    icon: KeyRound,
    Demo: KeySettings,
    name: "API keys",
    label: "Key settings",
    lead: "Give each client its own limits",
    body: "Choose which models a key can use, cap requests and tokens per minute, and set an expiry. You see the secret once. Only its hash and a short prefix are stored.",
    path: "access-policy/api-keys",
    link: "Manage API keys",
  },
  {
    id: "rules",
    layout: "half",
    icon: GitBranch,
    Demo: RoutingRules,
    name: "Routing rules",
    label: "Rule evaluation",
    lead: "The first matching rule wins",
    body: "Match the model, endpoint, API key or prompt size. Rewrite a model name, reject a request or send it to a direct upstream. Unmatched requests go to llama-swap.",
    path: "access-policy/routing-rules",
    link: "Write a rule",
  },
  {
    id: "agent-sessions",
    layout: "flip",
    icon: MessagesSquare,
    Demo: SessionTranscript,
    name: "Agent sessions",
    label: "Session transcript",
    lead: "See how your agent got to its answer",
    body: "Read requests that share a session ID as one transcript. Expand a tool call to see its result, check token usage for the session or export the conversation as Markdown.",
    path: "dashboard/sessions",
    link: "Explore sessions",
  },
];

export function Features() {
  return (
    <section id="features" aria-label="Features">
      <div className="jump">
        {entries.map(({ id, name, icon: Icon }) => (
          <a key={id} href={`#${id}`}>
            <Icon />
            {name}
          </a>
        ))}
        <a href="#system">
          <Activity />
          GPU monitoring
        </a>
      </div>
      {entries.map(
        ({
          id,
          layout,
          name,
          lead,
          body,
          path,
          link,
          label,
          Demo,
          icon: Icon,
        }) => (
          <section className={`feature ${layout}`} id={id} key={id}>
            <div className="feature-copy">
              <div>
                <p className="feature-name">{name}</p>
                <h2>
                  {lead}
                  <span>.</span>
                </h2>
              </div>
              <div>
                <p>{body}</p>
                <DocsLink path={path}>{link}</DocsLink>
              </div>
            </div>
            <div className="drawing">
              <div className="specimen">
                <div className="caption">
                  <Icon />
                  {label}
                  <span>Example</span>
                </div>
                <Demo />
              </div>
            </div>
          </section>
        ),
      )}
    </section>
  );
}
