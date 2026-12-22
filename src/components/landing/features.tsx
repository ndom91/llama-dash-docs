import {
  Activity,
  ChevronRight,
  GitBranch,
  Globe,
  History,
  KeyRound,
  MessagesSquare,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { DocsLink } from "./links";
import { SlidingTabs } from "./sliding-tabs";

const entries = [
  {
    id: "history",
    layout: "split",
    icon: History,
    Demo: InferenceHistory,
    name: "Inference history",
    label: "Requests",
    lead: "Find the request that slowed down",
    body: "Filter by model, client or API key. Open a request to check latency, token counts, estimated cost and the rule that handled it.",
    path: "dashboard/requests",
    link: "Inspect requests",
  },
  {
    id: "network",
    layout: "wide",
    icon: Globe,
    Demo: NetworkHistory,
    name: "Network proxy",
    label: "Connection history",
    lead: "See where your agent connected",
    body: "Point an agent at the optional HTTPS proxy. It logs each tunnel when it closes. Network history shows the key, destination, duration and bytes transferred. Paths, headers and bodies stay encrypted.",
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
    Demo: AgentSessions,
    name: "Agent sessions",
    label: "Session transcript",
    lead: "See how your agent got to its answer",
    body: "Read requests that share a session ID as one transcript. Expand a tool call to see its result, check token usage for the session or export the conversation as Markdown.",
    path: "dashboard/sessions",
    link: "Explore sessions",
  },
];

// Illustrative data only. The homepage never contacts an inference server.
const requests = [
  {
    time: "11:32:18",
    endpoint: "/v1/responses",
    client: "codex",
    latency: "3.29 s",
    model: "gpt-4.1",
    input: "4,816",
    output: "251",
    cost: "$0.0116",
  },
  {
    time: "11:32:09",
    endpoint: "/v1/messages",
    client: "claude-code",
    latency: "950 ms",
    model: "qwen-coder",
    input: "1,248",
    output: "92",
    cost: "\u2014",
  },
  {
    time: "11:31:54",
    endpoint: "/v1/embeddings",
    client: "open-webui",
    latency: "218 ms",
    model: "embeddinggemma",
    input: "364",
    output: "0",
    cost: "\u2014",
  },
];
const tunnels = [
  {
    host: "registry.npmjs.org",
    port: 443,
    state: "ok",
    key: "dev-box",
    duration: "1.84 s",
    sent: "2.3 KB",
    received: "4.1 MB",
  },
  {
    host: "github.com",
    port: 443,
    state: "ok",
    key: "dev-box",
    duration: "624 ms",
    sent: "1.1 KB",
    received: "886 KB",
  },
  {
    host: "example.com",
    port: 8443,
    state: "denied",
    key: "ci-runner",
    duration: "2 ms",
    sent: "0 B",
    received: "0 B",
  },
];
const keys = [
  {
    name: "dev-box",
    models: "qwen-coder, gemma-4",
    rpm: 60,
    tpm: 120000,
    expiry: "90 days",
  },
  {
    name: "ci-runner",
    models: "qwen-coder",
    rpm: 12,
    tpm: 30000,
    expiry: "7 days",
  },
  { name: "web-ui", models: "gemma-4", rpm: 30, tpm: 60000, expiry: "Never" },
];
const routes = [
  {
    model: "coder",
    match: "model = coder",
    action: "rewrite_model",
    destination: "qwen-coder \u2192 llama-swap",
  },
  {
    model: "gpt-4.1",
    match: "model = gpt-4.1",
    action: "continue",
    destination: "gpt-4.1 \u2192 api.openai.com",
  },
  {
    model: "gemma-4",
    match: "No match",
    action: "default",
    destination: "gemma-4 \u2192 llama-swap",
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

function Details({
  values,
  className = "stats",
}: {
  values: Record<string, ReactNode>;
  className?: string;
}) {
  return (
    <dl className={className} aria-live="polite">
      {Object.entries(values).map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const bars = Array.from({ length: 80 }, (_, i) => ({
  bucket: i,
  height:
    8 +
    Math.round(
      9 * (1 + Math.sin(i * 1.3)) +
        52 * Math.sin(i / 9) ** 6 +
        18 * Math.cos(i / 3) ** 2,
    ),
}));
function InferenceHistory() {
  const [selected, select] = useState(requests[0]);
  return (
    <>
      <div className="histogram" aria-hidden="true">
        {bars.map(({ bucket, height }) => (
          <i key={bucket} style={{ height: `${height}%` }} />
        ))}
      </div>
      <div className="axis">
        <span>11:17</span>
        <span>Requests / 15 min</span>
        <span>11:32</span>
      </div>
      <fieldset className="records" aria-label="Select an inference request">
        {requests.map((r) => (
          <button
            key={r.time}
            type="button"
            aria-pressed={selected === r}
            onClick={() => select(r)}
          >
            <time>{r.time}</time>
            <b>{r.endpoint}</b>
            <span>{r.client}</span>
            <b>{r.latency}</b>
          </button>
        ))}
      </fieldset>
      <Details
        values={{
          Model: selected.model,
          "Input tokens": selected.input,
          "Output tokens": selected.output,
          "Est. cost": selected.cost,
        }}
      />
    </>
  );
}

function NetworkHistory() {
  const [selected, select] = useState(tunnels[0]);
  const denied = selected.state === "denied";
  return (
    <>
      <div
        className={denied ? "net-diagram blocked" : "net-diagram"}
        aria-live="polite"
      >
        <span>{selected.key}</span>
        <i />
        <b>CONNECT</b>
        <i />
        <span>{selected.host}</span>
      </div>
      <fieldset className="records" aria-label="Select an HTTPS connection">
        {tunnels.map((t) => (
          <button
            key={t.host}
            type="button"
            aria-pressed={selected === t}
            onClick={() => select(t)}
          >
            <b>
              {t.host}:{t.port}
            </b>
            <span className={t.state}>{t.state}</span>
            <span>{t.duration}</span>
            <b>{t.received}</b>
          </button>
        ))}
      </fieldset>
      <Details
        values={
          denied
            ? { Denied: `Port ${selected.port} is outside the allowed ports.` }
            : {
                Key: selected.key,
                Duration: selected.duration,
                Sent: selected.sent,
                Received: selected.received,
              }
        }
      />
    </>
  );
}

function Meter({ value, max }: { value: number; max: number }) {
  return (
    <>
      <span className="meter" aria-hidden="true">
        <i style={{ width: `${(value / max) * 100}%` }} />
      </span>
      <span className="meter-value">{value.toLocaleString("en-US")}</span>
    </>
  );
}
function KeySettings() {
  const [selected, select] = useState(keys[0]);
  return (
    <>
      <SlidingTabs
        className="presets"
        label="Inspect a sample key"
        selected={selected.name}
      >
        {keys.map((k) => (
          <button
            type="button"
            key={k.name}
            aria-pressed={selected === k}
            onClick={() => select(k)}
          >
            {k.name}
          </button>
        ))}
      </SlidingTabs>
      <Details
        className="key-config"
        values={{
          "Allowed models": selected.models,
          "Requests / min": <Meter value={selected.rpm} max={60} />,
          "Tokens / min": <Meter value={selected.tpm} max={120000} />,
          Expires: selected.expiry,
        }}
      />
    </>
  );
}
function RoutingRules() {
  const [selected, select] = useState(routes[0]);
  return (
    <>
      <SlidingTabs
        className="presets"
        label="Try a requested model"
        selected={selected.model}
      >
        {routes.map((r) => (
          <button
            key={r.model}
            type="button"
            aria-pressed={selected === r}
            onClick={() => select(r)}
          >
            {r.model}
          </button>
        ))}
      </SlidingTabs>
      <ol className="pipeline">
        {routes.map((r, i) => (
          <li key={r.model} className={selected === r ? "hit" : undefined}>
            <span>0{i + 1}</span>
            <b>{r.match}</b>
            <span>{r.action}</span>
          </li>
        ))}
      </ol>
      <div className="destination" aria-live="polite">
        {selected.destination}
      </div>
    </>
  );
}

function AgentSessions() {
  return (
    <div className="transcript">
      <div className="message">
        <b>You</b>
        <span>Fix the failing slug test.</span>
      </div>
      <details>
        <summary>
          <ChevronRight />
          <b>Bash</b>
          <code>pnpm test slug</code>
          <span className="failed">1 failed</span>
        </summary>
        <div className="tool-result">
          Expected "hello-world", received "Hello-World"
        </div>
      </details>
      <details open>
        <summary>
          <ChevronRight />
          <b>Edit</b>
          <code>src/slug.ts</code>
          <span>Applied</span>
        </summary>
        <div className="tool-result">
          <del>− return slug;</del>
          <ins>+ return slug.toLowerCase();</ins>
        </div>
      </details>
      <details>
        <summary>
          <ChevronRight />
          <b>Bash</b>
          <code>pnpm test slug</code>
          <span>8 passed</span>
        </summary>
        <div className="tool-result">8 tests passed in 241 ms.</div>
      </details>
      <div className="message">
        <b>Assistant</b>
        <span>Slugs now use lowercase. All 8 tests pass.</span>
      </div>
    </div>
  );
}
