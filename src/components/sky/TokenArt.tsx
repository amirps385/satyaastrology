import { grahas, type GrahaId } from "@/lib/zodiac";
import { TOKEN } from "./layout";

/** One unit of the wheel in the drawings of the light version. */
export const UNIT = 500;
const R = TOKEN * UNIT;

/** The colours the drawings share. Put it once in each drawing. */
export function TokenPaint({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff0c4" />
        <stop offset="0.45" stopColor="#d9a04a" />
        <stop offset="1" stopColor="#7d4c1b" />
      </linearGradient>
      <radialGradient id={`${id}-gloss`} cx="0.34" cy="0.26" r="0.8">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.72" />
        <stop offset="0.35" stopColor="#ffffff" stopOpacity="0.14" />
        <stop offset="0.72" stopColor="#12062e" stopOpacity="0.04" />
        <stop offset="1" stopColor="#12062e" stopOpacity="0.4" />
      </radialGradient>
      <radialGradient id={`${id}-shade`}>
        <stop offset="0.45" stopColor="#02000e" stopOpacity="0.85" />
        <stop offset="1" stopColor="#02000e" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/** A planet as a drop of coloured enamel in a brass rim, with its Hindi short form. */
export function TokenArt({ planet, paint }: { planet: GrahaId; paint: string }) {
  const { colour, short } = grahas[planet];
  return (
    <>
      <circle cx={R * 0.16} cy={R * 0.34} r={R * 1.5} fill={`url(#${paint}-shade)`} />
      <circle r={R} fill={`url(#${paint}-rim)`} />
      <circle r={R * 0.84} fill={colour} />
      <circle r={R * 0.84} fill={`url(#${paint}-gloss)`} />
      <text
        y={R * 0.36}
        textAnchor="middle"
        fontSize={R * 1.04}
        fontWeight={700}
        fill="#1a0f33"
        className="hindi"
      >
        {short}
      </text>
    </>
  );
}
