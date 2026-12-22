import { type ReactNode, useState } from "react";
import { Details, Duration, formatDuration, Status, type Tone } from "./shared";

type Tunnel = {
  time: string;
  apiKey: string;
  client: string;
  host: string;
  port: number;
  outcome: "ok" | "denied" | "idle_timeout";
  ms: number;
  connectMs?: number;
  down: string;
  up: string;
  ip?: string;
  why?: { headline: string; detail: ReactNode };
};

const devBox = { apiKey: "dev-box", client: "10.0.0.12" };
const ciRunner = { apiKey: "ci-runner", client: "10.0.0.20" };
const nothingSent = { down: "0 B", up: "0 B" };

const tunnels: Tunnel[] = [
  {
    ...devBox,
    time: "11:32:40",
    host: "github.com",
    port: 443,
    outcome: "ok",
    ms: 624,
    connectMs: 18,
    down: "886 KB",
    up: "1.1 KB",
    ip: "203.0.113.40",
  },
  {
    ...devBox,
    ...nothingSent,
    time: "11:32:33",
    host: "nas.local",
    port: 443,
    outcome: "denied",
    ms: 2,
    ip: "192.168.1.20",
    why: {
      headline: "Blocked by the private-destination guard.",
      detail: (
        <>
          <code>nas.local</code> resolved to <code>192.168.1.20</code>, a
          private LAN address.
        </>
      ),
    },
  },
  {
    ...devBox,
    time: "11:32:20",
    host: "registry.npmjs.org",
    port: 443,
    outcome: "ok",
    ms: 1840,
    connectMs: 12,
    down: "4.1 MB",
    up: "2.3 KB",
    ip: "203.0.113.17",
  },
  {
    ...ciRunner,
    ...nothingSent,
    time: "11:31:58",
    host: "example.com",
    port: 8443,
    outcome: "denied",
    ms: 1,
    why: {
      headline: "The port was outside the allow-list.",
      detail: (
        <>
          The proxy did not allow port <code>8443</code> when this request
          arrived.
        </>
      ),
    },
  },
  {
    ...ciRunner,
    time: "11:31:02",
    host: "api.github.com",
    port: 443,
    outcome: "idle_timeout",
    ms: 300_000,
    connectMs: 21,
    down: "38.4 KB",
    up: "6.2 KB",
    ip: "203.0.113.41",
    why: {
      headline: "The idle timeout elapsed.",
      detail: "Nothing went wrong. The client left the connection open.",
    },
  },
  {
    ...ciRunner,
    time: "11:29:47",
    host: "registry.npmjs.org",
    port: 443,
    outcome: "ok",
    ms: 48_200,
    connectMs: 14,
    down: "61.8 MB",
    up: "94 KB",
    ip: "203.0.113.17",
  },
  {
    ...devBox,
    time: "11:28:15",
    host: "pypi.org",
    port: 443,
    outcome: "ok",
    ms: 912,
    connectMs: 16,
    down: "212 KB",
    up: "1.8 KB",
    ip: "203.0.113.63",
  },
];
const longest = Math.max(...tunnels.map(({ ms }) => ms));

const tones: Record<Tunnel["outcome"], Tone> = {
  ok: "ok",
  idle_timeout: "caution",
  denied: "error",
};

export function NetworkLog() {
  const [selected, select] = useState(tunnels[0]);
  const { why } = selected;
  return (
    <div className="network-panes">
      <div className="log tunnels">
        <div className="log-head" aria-hidden="true">
          <span>Time</span>
          <span>Key</span>
          <span>Target</span>
          <span>Outcome</span>
          <span>Duration</span>
        </div>
        <fieldset aria-label="Select an HTTPS connection">
          {tunnels.map((tunnel) => (
            <button
              key={tunnel.time}
              type="button"
              aria-pressed={selected === tunnel}
              onClick={() => select(tunnel)}
            >
              <time>{tunnel.time}</time>
              <span>{tunnel.apiKey}</span>
              <b>
                {tunnel.host}
                <small>:{tunnel.port}</small>
              </b>
              <Status tone={tones[tunnel.outcome]}>{tunnel.outcome}</Status>
              <Duration ms={tunnel.ms} max={longest} />
            </button>
          ))}
        </fieldset>
      </div>
      <div className="tunnel-detail" aria-live="polite">
        <div className="tunnel-title">
          <b>
            {selected.host}
            <small>:{selected.port}</small>
          </b>
          <p>
            <Status tone={tones[selected.outcome]}>{selected.outcome}</Status>
            CONNECT {selected.outcome === "denied" ? 403 : 200}
          </p>
        </div>
        <Details
          className="tunnel-metrics"
          values={{
            Total: formatDuration(selected.ms),
            Connect:
              selected.connectMs === undefined
                ? "\u2014"
                : formatDuration(selected.connectMs),
            "\u2193 Down": selected.down,
            "\u2191 Up": selected.up,
          }}
        />
        {why && (
          <p className="why">
            <strong>{why.headline}</strong> {why.detail}
          </p>
        )}
        <Details
          className="pairs"
          values={{
            Key: selected.apiKey,
            Client: selected.client,
            "Resolved IP": selected.ip ?? "\u2014",
          }}
        />
      </div>
    </div>
  );
}
