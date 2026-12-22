import { Fragment, useState } from "react";
import { SlidingTabs } from "../sliding-tabs";
import { Details } from "./shared";

type Request = { label: string; model: string; tokens: number };
type Rule = {
  name: string;
  model: string;
  minTokens?: number;
  /** The new model name. Without one, the request continues unchanged. */
  rewrite?: string;
  auth: string;
  target: string;
};

const requests: Request[] = [
  { label: "coder \u00b7 48k tok", model: "coder", tokens: 48_000 },
  { label: "coder", model: "coder", tokens: 2_000 },
  { label: "gpt-4.1", model: "gpt-4.1", tokens: 5_000 },
  { label: "gemma-4", model: "gemma-4", tokens: 1_000 },
];

const defaults = { auth: "require llama-dash key", target: "llama-swap" };
const rules: Rule[] = [
  {
    ...defaults,
    name: "Long prompts",
    model: "coder",
    minTokens: 32_000,
    rewrite: "qwen-coder-long",
  },
  { ...defaults, name: "Coder alias", model: "coder", rewrite: "qwen-coder" },
  {
    name: "OpenAI passthrough",
    model: "gpt-4.1",
    auth: "keep Authorization",
    target: "api.openai.com",
  },
];

function matches(rule: Rule, request: Request) {
  return (
    rule.model === request.model && request.tokens >= (rule.minTokens ?? 0)
  );
}

/** Unfolds under the rule that handles the request. */
function Route({
  model,
  auth,
  target,
}: {
  model: string;
  auth: string;
  target: string;
}) {
  return (
    <div className="route">
      <div>
        <Details
          className="pairs"
          values={{ Model: model, Auth: auth, Target: target }}
        />
      </div>
    </div>
  );
}

export function RoutingRules() {
  const [request, setRequest] = useState(requests[0]);
  const [disabled, setDisabled] = useState<string[]>([]);
  const hit = rules.find(
    (rule) => !disabled.includes(rule.name) && matches(rule, request),
  );

  function toggle(name: string) {
    setDisabled(
      disabled.includes(name)
        ? disabled.filter((other) => other !== name)
        : [...disabled, name],
    );
  }

  return (
    <>
      <SlidingTabs
        className="presets"
        label="Try a request"
        selected={request.label}
      >
        {requests.map((sample) => (
          <button
            key={sample.label}
            type="button"
            aria-pressed={request === sample}
            onClick={() => setRequest(sample)}
          >
            {sample.label}
          </button>
        ))}
      </SlidingTabs>
      <ol className="rules">
        {rules.map((rule, i) => {
          const enabled = !disabled.includes(rule.name);
          const conditions = [`requested model is ${rule.model}`];
          if (rule.minTokens)
            conditions.push(`est. prompt tokens >= ${rule.minTokens}`);
          return (
            <li
              key={rule.name}
              className={rule === hit ? "hit" : undefined}
              data-disabled={!enabled}
            >
              <div className="rule">
                <div className="rule-title">
                  <span>0{i + 1}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    aria-label={rule.name}
                    onClick={() => toggle(rule.name)}
                  >
                    <i />
                  </button>
                  <b>{rule.name}</b>
                  <span className="matched">
                    {enabled ? "matched" : "disabled"}
                  </span>
                </div>
                <div className="clause">
                  <span>WHEN</span>
                  <p>
                    {conditions.map((condition, j) => (
                      <Fragment key={condition}>
                        {j > 0 && " and "}
                        <code>{condition}</code>
                      </Fragment>
                    ))}
                  </p>
                </div>
                <div className="clause">
                  <span>THEN</span>
                  <p>
                    <code className={rule.rewrite ? "rewrite" : undefined}>
                      {rule.rewrite
                        ? `rewrite model to ${rule.rewrite}`
                        : "continue unchanged"}
                    </code>
                  </p>
                </div>
              </div>
              <Route
                model={
                  rule.rewrite
                    ? `${rule.model} \u2192 ${rule.rewrite}`
                    : rule.model
                }
                auth={rule.auth}
                target={rule.target}
              />
            </li>
          );
        })}
        <li className={hit ? undefined : "hit"}>
          <div className="rule-title default">
            <b>Default</b>
            <span>when no rule matches</span>
            <span className="matched">used</span>
          </div>
          <Route model="unchanged" {...defaults} />
        </li>
      </ol>
      <p className="sr-only" role="status">
        {hit ? `Matched ${hit.name}` : "No rule matched, using the default"}
      </p>
    </>
  );
}
