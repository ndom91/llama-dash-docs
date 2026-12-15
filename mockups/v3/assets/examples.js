(() => {
  const docs = "https://llama-dash.dev/docs/";
  const screens = {
    requests: [
      "request-details",
      "What took so long?",
      "Check queue time, time to first token and decode time for a single request. Inspect the headers and payload alongside the timings.",
    ],
    sessions: [
      "session_history_001",
      "What did the agent do?",
      "Follow a session from the first prompt to the last response. Each tool call sits next to its result in the transcript.",
    ],
    models: [
      "dashboard_001",
      "Which models are loaded?",
      "See when each model entered memory and when it last handled a request. Open Models to unload one and free up space.",
    ],
    system: [
      "system_001",
      "Is the GPU maxed out?",
      "Compare GPU utilization, memory, temperature and power over time on the host running llama-dash.",
    ],
  };
  const clients = {
    curl: [
      "curl http://localhost:3000/v1/chat/completions \\",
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
    base_url="http://localhost:3000/v1",
    api_key="sk-...",
)
reply = client.chat.completions.create(
    model="my-model",
    messages=[{"role": "user", "content": "Hello!"}],
)
print(reply.choices[0].message.content)`,
    typescript: `import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "http://localhost:3000/v1",
  apiKey: "sk-...",
});
const reply = await client.chat.completions.create({
  model: "my-model",
  messages: [{ role: "user", content: "Hello!" }],
});
console.log(reply.choices[0].message.content);`,
  };

  function switcher(group, update) {
    const buttons = [...document.querySelectorAll(`${group} [data-choice]`)];
    const select = (button) => {
      buttons.forEach((el) => {
        el.setAttribute("aria-pressed", el === button);
      });
      update(button.dataset.choice, button);
    };
    buttons.forEach((button) => {
      button.addEventListener("click", () => select(button));
    });
    if (buttons.length) select(buttons[0]);
  }

  const tour = document.querySelector("#tour");
  switcher("#tour", (key, button) => {
    const [file, title, caption] = screens[key];
    const image = tour.querySelector("img");
    image.src = image.parentNode.href = `../../public/screenshots/${file}.png`;
    image.alt = `llama-dash · ${button.dataset.label}`;
    tour.querySelector(".question").textContent = title;
    tour.querySelector(".answer").textContent = caption;
    const link = tour.querySelector(".screen-doc");
    link.href = `${docs}dashboard/${key}`;
    link.querySelector("span").textContent = `${button.dataset.label} docs`;
  });

  function highlight(target, text) {
    const tokens =
      /("[^"\n]*"|\b(?:curl|from|import|const|new|await|print|git|cd|cp|docker|openssl)\b|https?:\/\/[^\s]+)/g;
    target.replaceChildren(
      ...text.split(tokens).map((token, i) => {
        if (i % 2 === 0) return token;
        const span = document.createElement("span");
        span.className =
          token.startsWith('"') || token.startsWith("http")
            ? "literal"
            : "command";
        span.textContent = token;
        return span;
      }),
    );
  }

  switcher("#clients", (key) => {
    highlight(document.querySelector("#request"), clients[key]);
  });

  const steps = [
    `git clone https://github.com/ndom91/llama-dash.git
cd llama-dash
cp .env.example .env
cp config/config.example.yaml config/config.yaml`,
    "openssl rand -base64 33",
    `docker compose -f docker-compose.GPU.yaml pull
docker compose -f docker-compose.GPU.yaml up -d
docker compose -f docker-compose.GPU.yaml ps`,
  ];
  switcher(".devices", (key) => {
    steps.forEach((text, i) => {
      highlight(
        document.getElementById(`step-${i}`),
        text.replaceAll("GPU", key),
      );
    });
    document.querySelector(".requirements").textContent =
      key === "amd"
        ? "Linux with a Vulkan driver and /dev/dri available."
        : "Requires the NVIDIA Container Toolkit.";
  });

  for (const button of document.querySelectorAll("[data-copy]")) {
    const code = document.getElementById(button.dataset.copy);
    const label = button.querySelector("span");
    label.setAttribute("aria-live", "polite");
    let timer;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        label.textContent = "Copied";
      } catch {
        window.getSelection().selectAllChildren(code);
        label.textContent = "Selected";
      }
      clearTimeout(timer);
      timer = setTimeout(() => (label.textContent = "Copy"), 1600);
    });
  }
})();
