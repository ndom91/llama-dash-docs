(() => {
  // Local examples only. No dashboard connection or credentials required.
  const root = document.querySelector("#features");
  const docs = "https://llama-dash.dev/docs/";
  const icons = {
    history: '<path d="M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l4 2"/>',
    network:
      '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    keys: '<circle cx="7" cy="8" r="5"/><path d="m11 11 10 10m-3-3 3-3m-6 0 2-2"/>',
    rules:
      '<path d="M5 5v14m0-7c9 0 14-1 14-7"/><circle cx="5" cy="4" r="2"/><circle cx="5" cy="20" r="2"/><circle cx="19" cy="4" r="2"/>',
    arrow: '<path d="M3 12h18m-8-8 8 8-8 8"/>',
  };
  const icon = (key) =>
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    icons[key] +
    "</svg>";
  const entries = [
    {
      id: "history",
      title: "Inference history",
      short: "Inference history",
      label: "Requests",
      lead: "Find the request that slowed down.",
      body: "Filter by model, client or API key. Open a request to check latency, token counts, estimated cost and the rule that handled it.",
      path: "dashboard/requests",
      link: "Inspect requests",
    },
    {
      id: "network",
      title: "Network proxy",
      short: "Network proxy",
      label: "Connection history",
      lead: "See where your agent connected.",
      body: "Point an agent at the optional HTTPS proxy. It logs each tunnel when it closes. Network history shows the key, destination, duration and bytes transferred. Paths, headers and bodies stay encrypted.",
      path: "concepts/network-proxy",
      link: "Set up the proxy",
    },
    {
      id: "keys",
      title: "API key management",
      short: "API keys",
      label: "Key settings",
      lead: "Give each client its own limits.",
      body: "Choose which models a key can use, cap requests and tokens per minute, and set an expiry. You see the secret once. Only its hash and a short prefix are stored.",
      path: "access-policy/api-keys",
      link: "Manage API keys",
    },
    {
      id: "rules",
      title: "Routing rules",
      short: "Routing rules",
      label: "Rule evaluation",
      lead: "The first matching rule wins.",
      body: "Match the model, endpoint, API key or prompt size. Rewrite a model name, reject a request or send it to a direct upstream. Unmatched requests go to llama-swap.",
      path: "access-policy/routing-rules",
      link: "Write a rule",
    },
  ];
  root.innerHTML =
    '<div class="jump">' +
    entries
      .map((f) => `<a href="#${f.id}">${icon(f.id)}${f.short}</a>`)
      .join("") +
    "</div>" +
    entries
      .map(
        (f) => `<section class="feature" id="${f.id}">
      <div class="feature-copy">
        <h2>${f.title}<span>.</span></h2>
        <p><strong>${f.lead}</strong> ${f.body}</p>
        <div class="feature-links"><a class="doclink" href="${docs + f.path}">${f.link} ${icon("arrow")}</a>
        ${f.id === "history" || f.id === "rules" ? `<a href="../../public/screenshots/${f.id === "history" ? "requests" : "policies_2"}.png" target="_blank" rel="noopener">Screenshot ↗</a>` : ""}</div>
      </div>
      <div class="drawing"><div class="specimen">
        <div class="caption">${icon(f.id)}${f.label}<span>Example</span></div>
        <div class="example-body"></div>
      </div></div>
    </section>`,
      )
      .join("");

  const sample = (key) => root.querySelector(`#${key} .example-body`);
  function choices(el, render) {
    const buttons = [...el.querySelectorAll("button")];
    const select = (i) => {
      buttons.forEach((b, j) => {
        b.setAttribute("aria-pressed", j === i);
      });
      render(i);
    };
    buttons.forEach((b, i) => {
      b.addEventListener("click", () => select(i));
    });
    select(0);
  }
  function stats(pairs) {
    return pairs
      .map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`)
      .join("");
  }

  const requests = [
    [
      "11:32:18",
      "/v1/responses",
      "codex",
      "3.29 s",
      "gpt-4.1",
      "4,816",
      "251",
      "$0.0116",
    ],
    [
      "11:32:09",
      "/v1/messages",
      "claude-code",
      "950 ms",
      "qwen-coder",
      "1,248",
      "92",
      "—",
    ],
    [
      "11:31:54",
      "/v1/embeddings",
      "open-webui",
      "218 ms",
      "embeddinggemma",
      "364",
      "0",
      "—",
    ],
  ];
  const historyPanel = sample("history");
  const bars = Array.from({ length: 80 }, (_, i) => {
    const amount =
      8 +
      Math.round(
        9 * (1 + Math.sin(i * 1.3)) +
          52 * Math.sin(i / 9) ** 6 +
          18 * Math.cos(i / 3) ** 2,
      );
    return `<i style="height:${amount}%"></i>`;
  }).join("");
  historyPanel.innerHTML = `<div class="histogram" aria-hidden="true">${bars}</div>
    <div class="axis"><span>11:17</span><span>Requests / 15 min</span><span>11:32</span></div>
    <div class="records" role="group" aria-label="Select an inference request">${requests
      .map(
        ([time, endpoint, client, latency]) =>
          `<button><time>${time}</time><b>${endpoint}</b><span>${client}</span><b>${latency}</b></button>`,
      )
      .join("")}</div>
    <dl class="stats" aria-live="polite"></dl>`;
  choices(historyPanel, (i) => {
    const [, , , , model, input, output, cost] = requests[i];
    historyPanel.querySelector("dl").innerHTML = stats([
      ["Model", model],
      ["Input tokens", input],
      ["Output tokens", output],
      ["Est. cost", cost],
    ]);
  });

  const tunnels = [
    ["registry.npmjs.org", 443, "ok", "dev-box", "1.84 s", "2.3 KB", "4.1 MB"],
    ["github.com", 443, "ok", "dev-box", "624 ms", "1.1 KB", "886 KB"],
    ["example.com", 8443, "denied", "ci-runner", "2 ms", "0 B", "0 B"],
  ];
  const net = sample("network");
  net.innerHTML = `<div class="net-diagram" aria-live="polite">
    <span class="peer"></span><i></i><b>CONNECT</b><i></i><span class="host"></span>
    </div><div class="records" role="group" aria-label="Select an HTTPS connection">${tunnels
      .map(
        ([host, port, state, , time, , down]) =>
          `<button><b>${host}:${port}</b><span class="${state}">${state}</span><span>${time}</span><b>${down}</b></button>`,
      )
      .join("")}</div>
    <dl class="stats" aria-live="polite"></dl>`;
  choices(net, (i) => {
    const [host, port, state, key, time, up, down] = tunnels[i];
    net.querySelector(".peer").textContent = key;
    net.querySelector(".host").textContent = host;
    net
      .querySelector(".net-diagram")
      .classList.toggle("blocked", state === "denied");
    net.querySelector("dl").innerHTML =
      state === "denied"
        ? '<div class="reason"><dt>Denied</dt><dd>Port ' +
          port +
          " is outside the allowed ports.</dd></div>"
        : stats([
            ["Key", key],
            ["Duration", time],
            ["Sent", up],
            ["Received", down],
          ]);
  });

  const keys = [
    ["dev-box", "qwen-coder, gemma-4", 60, 120000, "90 days"],
    ["ci-runner", "qwen-coder", 12, 30000, "7 days"],
    ["web-ui", "gemma-4", 30, 60000, "Never"],
  ];
  const keysEl = sample("keys");
  keysEl.innerHTML =
    '<div class="presets" role="group" aria-label="Inspect a sample key">' +
    keys.map(([id]) => `<button>${id}</button>`).join("") +
    '</div><dl class="key-config" aria-live="polite"></dl>';
  const meter = (v, max) =>
    '<span class="meter" aria-hidden="true"><i style="width:' +
    (v / max) * 100 +
    '%"></i></span>' +
    v.toLocaleString("en-US");
  choices(keysEl, (i) => {
    const [, models, rpm, tpm, expiry] = keys[i];
    keysEl.querySelector("dl").innerHTML = stats([
      ["Allowed models", models],
      ["Requests / min", meter(rpm, 60)],
      ["Tokens / min", meter(tpm, 120000)],
      ["Expires", expiry],
    ]);
  });

  const rules = sample("rules");
  const routes = [
    ["coder", "model = coder", "rewrite_model", "qwen-coder → llama-swap"],
    ["gpt-4.1", "model = gpt-4.1", "continue", "gpt-4.1 → api.openai.com"],
    ["gemma-4", "No match", "default", "gemma-4 → llama-swap"],
  ];
  rules.innerHTML = `<div class="presets" role="group" aria-label="Try a requested model">${routes.map(([model]) => `<button>${model}</button>`).join("")}</div>
    <ol class="pipeline">${routes.map(([, match, action], i) => `<li><span>0${i + 1}</span><b>${match}</b><span>${action}</span></li>`).join("")}</ol>
    <div class="destination" aria-live="polite"></div>`;
  choices(rules, (i) => {
    rules.querySelectorAll("li").forEach((el, j) => {
      el.classList.toggle("hit", j === i);
    });
    rules.querySelector(".destination").textContent = routes[i][3];
  });
})();
