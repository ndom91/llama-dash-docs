export function Cable() {
  return (
    <svg
      className="cable"
      viewBox="0 0 360 112"
      aria-hidden="true"
      fill="none"
      stroke="var(--outline)"
      strokeWidth="1.45"
      strokeLinejoin="round"
    >
      <defs>
        <g id="plug">
          <path
            d="M0 50h20l8-10h39V28l12-5h34v10h24v46H66v-7H28l-8-10H0"
            fill="var(--surface)"
          />
          <path d="M0 50h20l8-10h37v32H28l-8-10H0" fill="var(--brand)" />
          <path d="M28 40v32m6-32v32m6-32v32m6-32v32m6-32v32m6-32v32M66 33h47m-38 0v46m4-56v10M87 33v46m29-46v46" />
          <path d="M102 39h35v34h-35Z" fill="var(--side)" />
          <path d="M102 43h28m-28 5h28m-28 5h28m-28 5h28m-28 5h28m-28 5h28" />
          <path d="M13 53H0m0 7h13" stroke="#caffde" />
        </g>
      </defs>
      <use href="#plug" />
      <use href="#plug" transform="translate(360 0) scale(-1 1)" />
      <path d="M152 56h56" strokeDasharray="3 4" />
      <path d="m200 51 8 5-8 5M160 51l-8 5 8 5" stroke="var(--mark)" />
      <path d="M137 20V4m86 16V4M137 12h86" stroke="#888882" strokeWidth="1" />
      <rect
        x="155"
        y="4"
        width="50"
        height="16"
        stroke="none"
        fill="var(--paper)"
      />
      <text
        x="180"
        y="16"
        fontFamily="geistMono"
        fontSize="12"
        textAnchor="middle"
        fill="var(--ink)"
        stroke="none"
      >
        /v1
      </text>
    </svg>
  );
}
export function Rack() {
  return (
    <svg
      viewBox="0 0 415 174"
      className="rack"
      aria-hidden="true"
      stroke="var(--outline)"
      fill="none"
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      <defs>
        <pattern
          id="rackvents"
          width="7"
          height="23"
          patternUnits="userSpaceOnUse"
          y="16"
        >
          <rect
            x="1"
            y="3"
            width="3"
            height="17"
            rx="1.5"
            stroke="none"
            fill="var(--ink)"
          />
        </pattern>
      </defs>
      <path
        d="M4 28h406M4 76h406M4 124h406"
        strokeDasharray="3 5"
        stroke="#888884"
      />
      <g id="rackbody">
        <rect x="43" y="5" width="330" height="45" fill="var(--paper)" />
        <rect x="54" y="8" width="308" height="39" fill="var(--surface)" />
        <rect
          x="165"
          y="16"
          width="181"
          height="23"
          fill="url(#rackvents)"
          stroke="none"
        />
        <circle cx="72" cy="27" r="4" fill="var(--brand)" />
        <circle cx="87" cy="27" r="4" />
        <path d="M105 23h39v8h-39zM48 13v5m0 20v5m320-30v5m0 20v5" />
      </g>
      <use href="#rackbody" y="48" />
      <use href="#rackbody" y="96" />
      <rect x="54" y="56" width="308" height="39" fill="var(--brand)" />
      <rect x="66" y="63" width="71" height="25" fill="#161715" />
      <text
        x="101"
        y="80"
        textAnchor="middle"
        fontFamily="geistMono"
        fontSize="14"
        stroke="none"
        fill="white"
      >
        :3000
      </text>
      <rect
        x="165"
        y="62"
        width="181"
        height="23"
        fill="url(#rackvents)"
        stroke="none"
      />
      <rect x="4" y="69" width="14" height="14" fill="var(--brand)" />
      <rect x="397" y="69" width="14" height="14" fill="var(--brand)" />
    </svg>
  );
}
