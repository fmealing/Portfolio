/** The ghost's outline, in a 180 by 192 box. */
export const GHOST =
  "M89.8723 0C40.034 0 0 40.034 0 89.8723V179.745C0 179.745 14.2979 167.489 28.5957 179.745C42.8936 192 42.8936 179.745 57.1915 179.745C71.4894 179.745 71.4894 192 89.8723 192C108.255 192 108.255 179.745 122.553 179.745C136.851 179.745 136.851 192 151.149 179.745C165.447 167.489 179.745 179.745 179.745 179.745V89.8723C179.745 40.034 139.711 0 89.8723 0Z";

const TILT = 22;
const RAD = (TILT * Math.PI) / 180;

// Browsers can disagree on the last digits of a sine, and React compares what
// the server drew with what the browser draws. Three decimals is plenty.
const r3 = (n: number) => Math.round(n * 1000) / 1000;

export type Scene = {
  width: number;
  /** Height of the floor, which is also the bottom of the picture. */
  floor: number;
  /** Size of a ghost: 1 is 180 wide. */
  size: number;
  /** Where each ghost stands. The bar tips away from `me`, towards `you`. */
  me: number;
  you: number;
  /** From `me` to the plates behind it. */
  reach: number;
  /** From `me` to the far plates. Left out, they just touch the floor when the bar is tipped. */
  far?: number;
  plate: number;
  thickness: number;
};

/** At the top of the page, on a wide screen and on a phone. */
export const HERO_WIDE: Scene = { width: 1248, floor: 520, size: 1.6, me: 748, you: 358, reach: 255, plate: 110, thickness: 19 };
export const HERO_TALL: Scene = { width: 390, floor: 296, size: 0.692, me: 122, you: 272, reach: 90, plate: 56, thickness: 11 };
/** At the bottom, where both ghosts have hold of it. */
export const LEVEL: Scene = { width: 760, floor: 292, size: 1, me: 250, you: 510, reach: 190, far: 450, plate: 80, thickness: 16 };

function Ghost({ size, fill, look = 0 }: { size: number; fill: string; look?: number }) {
  return (
    <g transform={`scale(${size}) translate(-90 -192)`}>
      <path d={GHOST} fill={fill} />
      <circle cx={61.3 + look} cy="88" r="16.3" fill="var(--cf-night)" />
      <circle cx={118.5 + look} cy="88" r="16.3" fill="var(--cf-night)" />
    </g>
  );
}

/** Not there yet: a dashed outline. Its stroke is set for the size it waits at. */
function Missing({ size, stroke }: { size: number; stroke: number }) {
  return (
    <g transform={`scale(${size}) translate(-90 -192)`}>
      <path
        d={GHOST}
        fill="none"
        stroke="var(--cf-sky)"
        strokeWidth={r3(stroke)}
        strokeDasharray={`${r3(stroke * 3)} ${r3(stroke * 2.3)}`}
      />
      <circle cx="61.3" cy="94" r="16.3" fill="var(--cf-sky)" />
      <circle cx="118.5" cy="94" r="16.3" fill="var(--cf-sky)" />
    </g>
  );
}

/**
 * Two ghosts and a loaded bar. Until `lifted`, the bar rests on one ghost's
 * head with its far end on the floor, and the other ghost is only an outline.
 */
export function Bar({ scene, lifted, label, className }: { scene: Scene; lifted: boolean; label: string; className?: string }) {
  const { width, floor, size, me, you, reach, plate, thickness } = scene;
  const side = you > me ? 1 : -1;
  const gap = Math.abs(you - me);
  const height = 192 * size;

  // The bar turns about the point where it rests on my head.
  const pivot = floor - height - thickness / 2;
  const far = scene.far ?? (floor - pivot - plate * Math.cos(RAD)) / Math.sin(RAD);
  // The waiting ghost is as tall as the gap left under the tipped bar.
  const room = floor - (pivot + gap * Math.tan(RAD) + thickness / 2 / Math.cos(RAD));
  const waiting = r3(room / height);

  const w = plate * 0.3;
  const plates = [
    { at: -reach, half: plate, fill: "var(--cf-paper)" },
    { at: -reach - w * 1.25, half: plate * 0.76, fill: "#8B95A6" },
    { at: far, half: plate, fill: "var(--cf-paper)" },
    { at: far + w * 1.25, half: plate * 0.76, fill: "#8B95A6" },
  ];
  const ends = [side * (-reach - w * 2.25), side * (far + w * 2.25)];

  return (
    <svg viewBox={`0 0 ${width} ${floor}`} role="img" aria-label={label} className={`block overflow-visible ${className ?? ""}`}>
      <g transform={`translate(${you} ${floor})`}>
        <g className="cf-lift" style={{ transform: `scale(${lifted ? 1 : waiting})` }}>
          <g className="cf-fade" style={{ opacity: lifted ? 0 : 1 }}>
            <Missing size={size} stroke={6 / size} />
          </g>
          <g className="cf-fade" style={{ opacity: lifted ? 1 : 0 }}>
            <Ghost size={size} fill="var(--cf-sky)" look={-7 * side} />
          </g>
        </g>
      </g>

      <g transform={`translate(${me} ${floor})`}>
        <Ghost size={size} fill="var(--cf-blue)" look={7 * side} />
      </g>

      <g transform={`translate(${me} ${r3(pivot)})`}>
        <g className="cf-lift" style={{ transform: `rotate(${lifted ? 0 : TILT * side}deg)` }}>
          <rect
            x={r3(Math.min(...ends))}
            y={-thickness / 2}
            width={r3(Math.abs(ends[1] - ends[0]))}
            height={thickness}
            rx={thickness / 2}
            fill="#C9D0DB"
          />
          {plates.map(({ at, half, fill }) => (
            <rect
              key={at}
              x={r3(side * at - w / 2)}
              y={r3(-half)}
              width={r3(w)}
              height={r3(half * 2)}
              rx={r3(w * 0.35)}
              fill={fill}
            />
          ))}
        </g>
      </g>
    </svg>
  );
}
