import { Check, Copy } from "lucide-react";
import { Fragment, type ReactNode, useEffect, useState } from "react";
import { githubUrl } from "@/components/github";
import { Cable } from "./illustrations";
import { DocsLink } from "./links";
import { useSwapClass } from "./use-swap-class";

const exampleOrigin = "https://llama-dash.example.com";

const clients = {
  curl: [
    `curl ${exampleOrigin}/v1/chat/completions \\`,
    '  -H "Authorization: Bearer sk-..." \\',
    '  -H "Content-Type: application/json" \\',
    "  -d '{",
    '    "model": "my-model",',
    '    "messages": [',
    '      {"role": "user", "content": "Hello!"}',
    "    ]",
    "  }'",
  ].join("\n"),
  python: `from openai import OpenAI

client = OpenAI(
    base_url="${exampleOrigin}/v1",
    api_key="sk-...",
)
reply = client.chat.completions.create(
    model="my-model",
    messages=[{"role": "user", "content": "Hello!"}],
)
print(reply.choices[0].message.content)`,
  typescript: `import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "${exampleOrigin}/v1",
  apiKey: "sk-...",
});
const reply = await client.chat.completions.create({
  model: "my-model",
  messages: [{ role: "user", content: "Hello!" }],
});
console.log(reply.choices[0].message.content);`,
  "claude-code": `{
  "env": {
    "ANTHROPIC_BASE_URL": "${exampleOrigin}",
    "CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY": "1"
  }
}`,
  opencode: `{
  "provider": {
    "openai": {
      "options": {
        "baseURL": "${exampleOrigin}/v1"
      }
    }
  }
}`,
};

const announcements = {
  Copy: "",
  Copied: "Copied to clipboard",
  Failed: "Copy failed",
};

function CopyButton({ text, label }: { text: string; label: string }) {
  const [status, setStatus] = useState<keyof typeof announcements>("Copy");
  useEffect(() => {
    if (status === "Copy") return;
    const timer = setTimeout(() => setStatus("Copy"), 1800);
    return () => clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      setStatus("Failed");
    }
  }
  return (
    <>
      <button
        type="button"
        data-copy={label}
        onClick={copy}
        aria-label={`Copy ${label}`}
      >
        <span className="copy-icon" data-copied={status === "Copied"}>
          <Copy />
          <Check />
        </span>
        <span>{status}</span>
      </button>
      {/* The button's fixed label hides its text from screen readers. */}
      <span className="sr-only" role="status">
        {announcements[status]}
      </span>
    </>
  );
}

function Code({ text }: { text: string }) {
  const pattern =
    /("[^"\n]*"|\b(?:curl|from|import|const|new|await|print|git|cd|cp|docker|openssl)\b(?!-)|https?:\/\/[^\s]+)/g;
  const output: ReactNode[] = [];
  let offset = 0;
  for (const match of text.matchAll(pattern)) {
    const token = match[0];
    const literal = token.startsWith('"') || token.startsWith("http");
    output.push(
      text.slice(offset, match.index),
      <span key={match.index} className={literal ? "literal" : "command"}>
        {token}
      </span>,
    );
    offset = match.index + token.length;
  }
  return (
    <pre>
      <code>
        {output}
        {text.slice(offset)}
      </code>
    </pre>
  );
}

const clientGroups = [
  {
    label: "API examples",
    options: [
      { id: "curl", label: "curl" },
      { id: "python", label: "Python" },
      { id: "typescript", label: "TypeScript" },
    ],
  },
  {
    label: "Coding agents",
    options: [
      { id: "claude-code", label: "Claude Code" },
      { id: "opencode", label: "OpenCode" },
    ],
  },
] as const;

function ClientInstructions({ client }: { client: keyof typeof clients }) {
  switch (client) {
    case "claude-code":
      return (
        <>
          <p>
            Merge these settings into <code>~/.claude/settings.json</code>. For
            a Claude subscription, leave <code>ANTHROPIC_AUTH_TOKEN</code> unset
            and add an Anthropic passthrough rule in llama-dash.
          </p>
          <DocsLink path="clients/claude-code">Claude Code setup</DocsLink>
        </>
      );
    case "opencode":
      return (
        <>
          <p>
            Connect OpenCode to your ChatGPT subscription. Merge this config
            into <code>~/.config/opencode/opencode.jsonc</code>, add a
            passthrough rule for your models and restart OpenCode.
          </p>
          <DocsLink path="clients/opencode">OpenCode setup</DocsLink>
        </>
      );
    default:
      return (
        <>
          <p>
            Use your llama-dash URL in place of{" "}
            <code>llama-dash.example.com</code>. Replace <code>my-model</code>{" "}
            with your model ID and <code>sk-...</code> with a key from the
            dashboard.
          </p>
          <DocsLink path="clients/endpoints">All client examples</DocsLink>
        </>
      );
  }
}

export function Clients() {
  const [client, setClient] = useState<keyof typeof clients>("curl");
  const text = clients[client];
  const isConfig = client === "claude-code" || client === "opencode";
  // The API examples share their instructions, so those don't animate.
  const instructions = isConfig ? client : "api";
  const swap = useSwapClass(instructions);
  return (
    <section className="chapter" id="clients">
      <div className="client-copy">
        <Cable />
        <h2>
          Connect a client<span>.</span>
        </h2>
        <div className={swap} aria-live="polite">
          <Fragment key={instructions}>
            <ClientInstructions client={client} />
          </Fragment>
        </div>
      </div>
      <div className="snippet">
        <div className="toolbar">
          <div className="client-options">
            {clientGroups.map((group) => (
              <fieldset key={group.label} aria-label={group.label}>
                {group.options.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    data-choice={id}
                    aria-pressed={id === client}
                    onClick={() => setClient(id)}
                  >
                    {label}
                  </button>
                ))}
              </fieldset>
            ))}
          </div>
          <CopyButton
            key={client}
            text={text}
            label={isConfig ? "configuration" : "request"}
          />
        </div>
        <Code text={text} />
      </div>
    </section>
  );
}

const quickStart = "getting-started/quick-start";
export function Install() {
  const [vendor, setVendor] = useState<"amd" | "nvidia">("nvidia");
  const compose = `docker compose -f docker-compose.${vendor}.yaml`;
  const steps = [
    {
      title: "Clone",
      description: (
        <>
          Clone the repository and copy the example files. You’ll need Git,
          Docker Compose and a GGUF model.
        </>
      ),
      code: `git clone ${githubUrl}.git
cd llama-dash
cp .env.example .env
cp config/config.example.yaml config/config.yaml`,
    },
    {
      title: "Configure",
      description: (
        <>
          Set <code>BETTER_AUTH_SECRET</code> in <code>.env</code> to the output
          of this command. Put your GGUF in <code>./models/</code> and set its
          container path in{" "}
          <DocsLink plain path={quickStart}>
            config/config.yaml
          </DocsLink>
          .
        </>
      ),
      code: "openssl rand -base64 33",
    },
    {
      title: "Start",
      description: (
        <>
          Start both services. Once llama-swap is healthy, open{" "}
          <a href="http://localhost:3000">localhost:3000</a>, create your user
          and load the model.
        </>
      ),
      code: `${compose} pull
${compose} up -d
${compose} ps`,
    },
  ];
  return (
    <section className="chapter" id="install">
      <div className="build-heading">
        <div>
          <h2>
            Run it locally<span>.</span>
          </h2>
          <p>
            Docker Compose runs llama-dash and llama-swap together. Already have
            llama-swap? Use the{" "}
            <DocsLink plain path="getting-started/manual-setup">
              manual setup
            </DocsLink>
            .
          </p>
        </div>
        <div>
          <fieldset className="devices" aria-label="GPU vendor">
            {(["nvidia", "amd"] as const).map((gpu) => (
              <button
                type="button"
                key={gpu}
                data-choice={gpu}
                aria-pressed={vendor === gpu}
                onClick={() => setVendor(gpu)}
              >
                {gpu.toUpperCase()}
              </button>
            ))}
          </fieldset>
          <p className="requirements" aria-live="polite">
            {vendor === "amd"
              ? "Linux with a Vulkan driver and /dev/dri available."
              : "Requires the NVIDIA Container Toolkit."}
          </p>
        </div>
      </div>
      <ol className="build-list">
        {steps.map(({ title, description, code }, i) => (
          <li key={title}>
            <div>
              <h3>
                <span>0{i + 1}</span> {title}
              </h3>
              <p>{description}</p>
            </div>
            <div className="shell">
              <Code text={code} />
              <CopyButton
                key={code}
                text={code}
                label={`${title.toLowerCase()} commands`}
              />
            </div>
          </li>
        ))}
      </ol>
      <DocsLink path={quickStart}>Full installation guide</DocsLink>
    </section>
  );
}
