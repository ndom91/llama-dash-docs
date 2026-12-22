import { useState } from "react";
import { SlidingTabs } from "../sliding-tabs";
import { Details, Duration, formatDuration, Status } from "./shared";

type KeyName = "dev-box" | "web-ui";
type Request = {
  time: string;
  endpoint: string;
  apiKey: KeyName;
  status: number;
  ms: number;
  model: string;
  rule?: string;
  input?: string;
  output?: string;
  cost?: string;
  /** Consecutive phases and their durations in ms. */
  trace?: [string, number][];
};

const longPrompt = {
  endpoint: "/v1/messages",
  apiKey: "dev-box",
  status: 200,
  model: "coder \u2192 qwen-coder-long",
  rule: "Long prompts",
} as const;

// Newest first. The "Long prompts" requests are the session in the agent
// sessions demo.
const requests: Request[] = [
  {
    ...longPrompt,
    time: "11:32:28",
    ms: 2740,
    input: "286 + 49.7k cached",
    output: "198",
    trace: [
      ["prefill", 170],
      ["decode", 2510],
    ],
  },
  {
    time: "11:32:26",
    endpoint: "/v1/embeddings",
    apiKey: "web-ui",
    status: 200,
    ms: 185,
    model: "embeddinggemma",
    input: "590",
  },
  {
    ...longPrompt,
    time: "11:32:25",
    ms: 2060,
    input: "312 + 49.4k cached",
    output: "140",
    trace: [
      ["prefill", 190],
      ["decode", 1770],
    ],
  },
  {
    ...longPrompt,
    time: "11:32:21",
    ms: 3420,
    input: "1,148 + 48.2k cached",
    output: "214",
    trace: [
      ["prefill", 610],
      ["decode", 2710],
    ],
  },
  {
    ...longPrompt,
    time: "11:31:52",
    ms: 27400,
    input: "48,212",
    output: "412",
    trace: [
      ["prefill", 21900],
      ["decode", 5210],
    ],
  },
  {
    time: "11:31:47",
    endpoint: "/v1/chat/completions",
    apiKey: "web-ui",
    status: 200,
    ms: 3280,
    model: "gemma-4",
    input: "2,799",
    output: "131",
    trace: [
      ["prefill", 1240],
      ["decode", 1960],
    ],
  },
  {
    time: "11:31:46",
    endpoint: "/v1/chat/completions",
    apiKey: "web-ui",
    status: 502,
    ms: 41,
    model: "gemma-4",
  },
  {
    time: "11:29:40",
    endpoint: "/v1/responses",
    apiKey: "dev-box",
    status: 200,
    ms: 3290,
    model: "gpt-4.1",
    rule: "OpenAI passthrough",
    input: "4,816",
    output: "251",
    cost: "$0.0116",
    trace: [
      ["first output", 1210],
      ["output span", 2050],
    ],
  },
  {
    time: "11:29:12",
    endpoint: "/v1/chat/completions",
    apiKey: "web-ui",
    status: 200,
    ms: 2090,
    model: "gemma-4",
    input: "1,362",
    output: "99",
    trace: [
      ["prefill", 590],
      ["decode", 1430],
    ],
  },
  {
    time: "11:28:03",
    endpoint: "/v1/embeddings",
    apiKey: "web-ui",
    status: 200,
    ms: 94,
    model: "embeddinggemma",
    input: "97",
  },
];

// Requests per minute from 11:03 to 11:32.
const traffic: Record<KeyName, number[]> = {
  "dev-box": [
    2, 1, 3, 2, 0, 0, 1, 4, 6, 9, 8, 5, 3, 2, 0, 0, 1, 2, 4, 7, 6, 3, 1, 0, 0,
    2, 1, 0, 1, 3,
  ],
  "web-ui": [
    1, 2, 1, 1, 2, 0, 0, 2, 3, 2, 4, 3, 1, 0, 0, 1, 3, 2, 2, 3, 5, 2, 2, 1, 0,
    1, 1, 0, 2, 1,
  ],
};
/** The minute in which each key had one failed request. */
const failedMinute: Record<KeyName, number> = { "dev-box": 10, "web-ui": 28 };

const filters = {
  "All keys": ["dev-box", "web-ui"],
  "dev-box": ["dev-box"],
  "web-ui": ["web-ui"],
} satisfies Record<string, KeyName[]>;
type Filter = keyof typeof filters;
const filterNames = Object.keys(filters) as Filter[];

const visibleRows = 5;

function filterLog(filter: Filter) {
  const keys: KeyName[] = filters[filter];
  const rows = requests
    .filter((request) => keys.includes(request.apiKey))
    .slice(0, visibleRows);
  const minutes = traffic["dev-box"].map((_, minute) => ({
    minute,
    total: keys.reduce((sum, key) => sum + traffic[key][minute], 0),
    failed: keys.filter((key) => failedMinute[key] === minute).length,
  }));
  return {
    rows,
    minutes,
    matches: minutes.reduce((sum, { total }) => sum + total, 0),
    slowest: rows.reduce((a, b) => (b.ms > a.ms ? b : a)),
  };
}

function Histogram({
  minutes,
}: {
  minutes: ReturnType<typeof filterLog>["minutes"];
}) {
  const max = Math.max(...minutes.map(({ total }) => total));
  // A square root keeps quiet minutes visible, as in the dashboard.
  const height = (count: number) => `${Math.sqrt(count / max) * 100}%`;
  return (
    <div className="histogram" aria-hidden="true">
      {minutes.map(({ minute, total, failed }) => (
        <span key={minute}>
          <i style={{ height: height(total) }}>
            {failed > 0 && (
              <b style={{ height: `${(failed / total) * 100}%` }} />
            )}
          </i>
        </span>
      ))}
    </div>
  );
}

function Trace({ request }: { request: Request }) {
  const phases = request.trace ?? [];
  return (
    <div className="trace">
      <div className="trace-bar" aria-hidden="true">
        {phases.map(([phase, ms]) => (
          <i key={phase} style={{ width: `${(ms / request.ms) * 100}%` }} />
        ))}
      </div>
      <p>
        {phases.length === 0 && <span>No token timings</span>}
        {phases.map(([phase, ms]) => (
          <span key={phase}>
            {phase} {formatDuration(ms)}
          </span>
        ))}
        <span>total {formatDuration(request.ms)}</span>
      </p>
    </div>
  );
}

export function RequestLog() {
  const [filter, setFilter] = useState<Filter>("All keys");
  const { rows, minutes, matches, slowest } = filterLog(filter);
  const [selected, select] = useState(slowest);

  function applyFilter(next: Filter) {
    setFilter(next);
    select(filterLog(next).slowest);
  }

  return (
    <>
      <SlidingTabs
        className="presets"
        label="Filter by API key"
        selected={filter}
      >
        {filterNames.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => applyFilter(name)}
          >
            {name}
          </button>
        ))}
      </SlidingTabs>
      <Histogram minutes={minutes} />
      <div className="axis">
        <span>11:03</span>
        <span aria-live="polite">{matches} requests / 30 min</span>
        <span>now</span>
      </div>
      <div className="log requests">
        <div className="log-head" aria-hidden="true">
          <span>Time</span>
          <span>Endpoint</span>
          <span>API key</span>
          <span>Status</span>
          <span>Duration</span>
        </div>
        <fieldset aria-label="Select an inference request">
          {rows.map((request) => (
            <button
              key={request.time}
              type="button"
              aria-pressed={selected === request}
              onClick={() => select(request)}
            >
              <time>{request.time}</time>
              <b>{request.endpoint}</b>
              <span>{request.apiKey}</span>
              <Status tone={request.status === 200 ? "ok" : "error"}>
                {request.status}
              </Status>
              <Duration ms={request.ms} max={slowest.ms} />
            </button>
          ))}
        </fieldset>
      </div>
      <div className="request-detail" aria-live="polite">
        <Details
          className="stats"
          values={{
            Model: selected.model,
            Rule: selected.rule ?? "No match",
            "Tokens in": selected.input ?? "\u2014",
            "Tokens out": selected.output ?? "\u2014",
            "Est. cost": selected.cost ?? "\u2014",
          }}
        />
        <Trace request={selected} />
      </div>
    </>
  );
}
