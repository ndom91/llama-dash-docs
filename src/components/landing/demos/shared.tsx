import type { ReactNode } from "react";

export type Tone = "ok" | "caution" | "error";

export function Status({
  tone,
  children,
}: {
  tone: Tone;
  children: ReactNode;
}) {
  return (
    <span className={`status ${tone}`}>
      <i aria-hidden="true" />
      {children}
    </span>
  );
}

export function formatDuration(ms: number) {
  if (ms < 1000) return `${ms} ms`;
  if (ms < 60_000) {
    const seconds = ms / 1000;
    return `${seconds.toFixed(seconds < 10 ? 2 : 1)} s`;
  }
  return `${Math.floor(ms / 60_000)}m ${Math.floor((ms % 60_000) / 1000)}s`;
}

/** A bar scaled to the slowest row in the log, next to the exact time. */
export function Duration({ ms, max }: { ms: number; max: number }) {
  return (
    <span className="duration">
      <span className="track" aria-hidden="true">
        <i style={{ width: `${(ms / max) * 100}%` }} />
      </span>
      <span>{formatDuration(ms)}</span>
    </span>
  );
}

export function Details({
  values,
  className,
}: {
  values: Record<string, ReactNode>;
  className: string;
}) {
  return (
    <dl className={className}>
      {Object.entries(values).map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
