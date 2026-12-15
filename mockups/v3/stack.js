const themeButton = document.querySelector(".switch");
function paintTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  themeButton.title = label;
  themeButton.setAttribute("aria-label", label);
}
themeButton.onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  const url = new URL(location.href);
  url.searchParams.set("theme", root.dataset.theme);
  paintTheme();
  if (window.self === window.top) history.replaceState(null, "", url);
};
paintTheme();

const repeat = (count, draw) =>
  Array.from({ length: count }, (_, i) => draw(i)).join("");
const vents = (x, y, count, h) =>
  repeat(
    count,
    (i) =>
      `<rect x="${x + 6 * i}" y="${y}" width="3" height="${h}" rx="1.5" fill="currentColor" stroke="none"/>`,
  );

const boards = [
  `<rect x="22" y="18" width="246" height="199" rx="6" fill="var(--screen)" />
   <path d="M22 46h246"/>
   <g stroke="none" fill="currentColor">
     <circle cx="38" cy="32" r="4"/><circle cx="52" cy="32" r="4"/><circle cx="66" cy="32" r="4"/>
   </g>
   <path d="m43 68 18 13-18 13m26 0h24" stroke="currentColor" stroke-width="6"/>
   <g stroke="currentColor" stroke-width="5">
     <path d="M43 123h73m8 0h67M43 140h47m8 0h69M43 157h77m8 0h101M43 174h24m8 0h102"/>
     <path d="M200 123h34M175 140h22M185 174h22" opacity=".4"/>
   </g>`,
  `<path d="M0 26h290M0 196h290" stroke-dasharray="4 5"/>
   ${repeat(10, (i) => `<path d="M${38 + i * 9} 193v-21l24-24v-25" stroke-width="1"/>`)}`,
  `<g stroke-width="1">
     ${repeat(12, (i) => `<path d="M${130 + i * 6} 85v40l25 25v45h36"/>`)}
     ${repeat(6, (i) => `<path d="M10 ${140 + i * 6}h105l32-32h120"/>`)}
   </g>
   <use href="#chip" x="48" y="115"/>
   <use href="#chip" x="166" y="96"/>
   ${vents(24, 22, 41, 38)}`,
];

const faces = [
  '<path d="M18 10h52M229 10h40" stroke-width="4"/>',
  `<rect x="13" y="7" width="112" height="32" rx="3" fill="#0e1114" stroke="#111a16"/>
   <text x="21" y="30" class="silk-logo">ld</text>
   <rect x="48" y="14" width="10" height="17" stroke="none" fill="var(--brand)"/>
   <path d="M68 13v20" stroke="#54615b" stroke-width=".8"/>
   <text x="76" y="28" class="port">:3000</text>
   <circle cx="142" cy="23" r="4" fill="white"/><circle cx="157" cy="23" r="4" fill="#132519"/>
   ${vents(182, 13, 16, 20)}`,
  `<use href="#socket" x="15" y="14"/><use href="#socket" x="49" y="14"/>
   ${vents(100, 12, 29, 21)}`,
];

function board(i) {
  const h = [20, 46, 46][i];
  const y = [124, 217, 333][i];
  const name = ["CLIENT", "LLAMA-DASH", "LLAMA-SWAP"][i];
  const rails =
    i === 2
      ? ""
      : '<path d="M0 0v116M261 130.5v116M472.5 24.75v116M211.5-105.75V10" stroke-dasharray="3 5" stroke="var(--guide)"/>';
  return `<g transform="translate(78 ${y})">
    ${rails}
    <g class="unit" data-i="${i}"><title>${name}</title>
      <g transform="matrix(.9 .45 0 1 0 0)">
        <rect class="face" width="290" height="${h}"/>${faces[i]}
      </g>
      <g transform="matrix(.9 -.45 0 1 261 130.5)">
        <rect class="side" width="235" height="${h}"/>
        <text x="17" y="${h / 2 + 4}">${name}</text>
        ${i === 0 ? '<path d="M178 10h35" stroke-width="3"/>' : vents(112, 8, 18, 30)}
      </g>
      <g transform="matrix(.9 .45 -.9 .45 211.5 -105.75)">
        <rect class="cap" width="290" height="235"/>
        <rect class="rim" x="4" y="4" width="282" height="227"/>
        ${boards[i]}
        <use href="#bolt" x="12" y="12"/><use href="#bolt" x="278" y="12"/>
        <use href="#bolt" x="12" y="223"/><use href="#bolt" x="278" y="223"/>
      </g>
    </g>
  </g>`;
}
document.getElementById("layers").innerHTML = [2, 1, 0].map(board).join("");

const controls = document.querySelectorAll("figcaption button");
const parts = document.querySelectorAll(".unit");
const panel = document.querySelector(".explain");
const layers = [
  [
    "The client",
    "Point an OpenAI or Anthropic client at llama-dash. Use the model ID from your config and a key from the dashboard.",
    "Client setup",
    "clients/endpoints",
  ],
  [
    "The gateway",
    panel.querySelector("p").textContent,
    "Proxy docs",
    "concepts/proxy",
  ],
  [
    "The backend",
    "llama-swap starts and stops llama.cpp model servers. It loads the GGUF files you select and runs inference on your host.",
    "Backend setup",
    "getting-started/llama-swap",
  ],
];
function choose(i) {
  controls.forEach((b, j) => {
    b.setAttribute("aria-pressed", j === i);
  });
  parts.forEach((p) => {
    p.classList.toggle("active", Number(p.dataset.i) === i);
  });
  const [title, desc, label, path] = layers[i];
  panel.querySelector("h2").textContent = title;
  panel.querySelector("p").textContent = desc;
  panel.querySelector("span").textContent = label;
  panel.querySelector("a").href = `https://llama-dash.dev/docs/${path}`;
}
controls.forEach((button, i) => {
  button.addEventListener("click", () => choose(i));
});
parts.forEach((part) => {
  part.addEventListener("click", () => choose(Number(part.dataset.i)));
});
choose(1);
