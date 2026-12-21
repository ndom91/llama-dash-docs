import type { ReactNode } from "react";
import { llamaArt } from "./llama-art";

function Artwork({ layer }: { layer: keyof typeof llamaArt }) {
  const { faces, outline, marks = [] } = llamaArt[layer];
  return (
    <>
      {faces.map(({ fill, d }) => (
        // The stroke hides hairline gaps between neighboring faces.
        <path key={fill} d={d} fill={fill} stroke={fill} strokeWidth=".7" />
      ))}
      <path d={outline} />
      {marks.map(({ fill, d }) => (
        <path key={fill} d={d} fill={fill} stroke="none" />
      ))}
    </>
  );
}

/** The first path is the dark outline, the second the colored cable on top. */
function Cable({ d, children }: { d: string; children: ReactNode }) {
  return (
    <g className="cable">
      <path d={d} />
      <path d={d} />
      {children}
    </g>
  );
}

const spitsInFlight = 5;

export function Llama({
  pokes,
  fedUp,
  onPoke,
}: {
  pokes: number;
  fedUp: boolean;
  onPoke: () => void;
}) {
  const firstSpit = Math.max(1, pokes - spitsInFlight + 1);
  const spits = Array.from(
    { length: pokes - firstSpit + 1 },
    (_, i) => firstSpit + i,
  );
  return (
    <g transform="translate(78 333)">
      {/* biome-ignore lint/a11y/noStaticElementInteractions: The figure caption has a button that does the same thing. */}
      <g className="unit selectable llama" onClick={onPoke}>
        <rect
          className="shadow"
          x="112"
          y="58"
          width="60"
          height="108"
          rx="6"
          transform="matrix(.9 .45 -.9 .45 211.5 -105.75)"
        />
        <g transform="translate(238.5 8.5)">
          <Artwork layer="body" />
          <text transform="matrix(.9 -.45 0 1 34.6 -72)">404</text>
          <g className="chew">
            <Artwork layer="jaw" />
            <Cable d="M-48-140q8 12 4 24t2 20">
              <path className="frays" d="m-42-97-6 10m6-10 0 12m0-12 6 9" />
            </Cable>
          </g>
        </g>
        <Cable d="M180-134C130-128 124-62 76-48S-34-46-30 8s22 36 48 36">
          <path className="plug" d="m12 31 22 11v19L12 50Z" />
        </Cable>
        <g transform="translate(238.5 8.5)">
          <Artwork layer={fedUp ? "headFedUp" : "head"} />
        </g>
      </g>
      {spits.map((id) => (
        <rect
          key={id}
          className="spit"
          x="166"
          y="-144"
          width="10"
          height="17"
        />
      ))}
    </g>
  );
}
