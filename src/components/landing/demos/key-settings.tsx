import { useState } from "react";
import { SlidingTabs } from "../sliding-tabs";
import { Details, Status } from "./shared";

const models = ["qwen-coder", "qwen-coder-long", "gemma-4", "embeddinggemma"];

type Key = {
  name: string;
  prefix: string;
  expires: string;
  expiresSoon?: boolean;
  lastUsed: string;
  rpm: string;
  tpm: string;
  systemPrompt?: string;
  /** Requests in the last 30 minutes, by model. */
  usage: Record<string, number>;
};
/** A list of allowed models, or "all", which includes models added later. */
type Access = string[] | "all";

const keys: Key[] = [
  {
    name: "web-ui",
    prefix: "sk-b20d6",
    expires: "Never",
    lastUsed: "just now",
    rpm: "30",
    tpm: "60,000",
    systemPrompt: "Answer in plain language.",
    usage: { "gemma-4": 29, embeddinggemma: 19 },
  },
  {
    name: "dev-box",
    prefix: "sk-7f3a9",
    expires: "in 84 days",
    lastUsed: "just now",
    rpm: "60",
    tpm: "120,000",
    usage: { "qwen-coder": 61, "qwen-coder-long": 15 },
  },
  {
    name: "ci-runner",
    prefix: "sk-4c81e",
    expires: "in 5 days",
    expiresSoon: true,
    lastUsed: "3h ago",
    rpm: "12",
    tpm: "30,000",
    systemPrompt: "Reply with a patch only.",
    usage: {},
  },
];
const initialAccess: Record<string, Access> = {
  "ci-runner": ["qwen-coder", "gemma-4"],
  "dev-box": "all",
  "web-ui": ["gemma-4", "embeddinggemma"],
};

export function KeySettings() {
  const [selected, select] = useState(keys[0]);
  const [accessByKey, setAccessByKey] = useState(initialAccess);
  const access = accessByKey[selected.name];
  const allowAll = access === "all";

  function setAccess(next: Access) {
    setAccessByKey({ ...accessByKey, [selected.name]: next });
  }
  function toggle(model: string) {
    if (allowAll) return;
    setAccess(
      access.includes(model)
        ? access.filter((allowed) => allowed !== model)
        : [...access, model],
    );
  }

  return (
    <>
      <SlidingTabs
        className="presets"
        label="Inspect a sample key"
        selected={selected.name}
      >
        {keys.map((key) => (
          <button
            type="button"
            key={key.name}
            aria-pressed={selected === key}
            onClick={() => select(key)}
          >
            {key.name}
          </button>
        ))}
      </SlidingTabs>
      <div aria-live="polite">
        <Details
          className="stats key-facts"
          values={{
            Status: <Status tone="ok">active</Status>,
            Prefix: `${selected.prefix}\u2026`,
            Expires: (
              <span className={selected.expiresSoon ? "caution" : undefined}>
                {selected.expires}
              </span>
            ),
            "Last used": selected.lastUsed,
            "Requests/min": selected.rpm,
            "Tokens/min": selected.tpm,
          }}
        />
      </div>
      <div className="subhead">
        <b>System prompt</b>
      </div>
      <p className="system-prompt">{selected.systemPrompt ?? "None"}</p>
      <div className="subhead">
        <b>Model access</b>
        <span aria-live="polite">
          {allowAll ? "all models" : `${access.length} of ${models.length}`}
        </span>
        <button
          type="button"
          onClick={() => setAccess(allowAll ? [...models] : "all")}
        >
          {allowAll ? "restrict" : "allow all"}
        </button>
      </div>
      <fieldset
        className="model-access"
        aria-label={`Models ${selected.name} can use`}
      >
        <div className="model-head" aria-hidden="true">
          <span>Model</span>
          <span>Requests</span>
        </div>
        {models.map((model) => (
          <label key={model}>
            <input
              type="checkbox"
              checked={allowAll || access.includes(model)}
              disabled={allowAll}
              onChange={() => toggle(model)}
            />
            <span>{model}</span>
            <span>
              {selected.usage[model] ?? "\u2014"}
              <span className="sr-only"> requests</span>
            </span>
          </label>
        ))}
      </fieldset>
    </>
  );
}
