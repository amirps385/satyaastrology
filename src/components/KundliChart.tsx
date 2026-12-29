import { useId } from "react";

/**
 * A North Indian chart: a square crossed by its diagonals and a diamond, which makes twelve houses.
 * House 1 is the top-centre diamond, and the houses run anticlockwise from there.
 */

export type ChartHouse = { sign: number; planets: string[] };

const S = 360; // the drawing is 360 by 360
const q = S / 4;
const h = S / 2;

// where the planets are written in each house, and where the small sign number sits
const spots: { planets: [number, number]; sign: [number, number] }[] = [
  { planets: [h, q * 0.92], sign: [h, q * 1.72] }, // 1
  { planets: [q, q * 0.38], sign: [q, q * 0.82] }, // 2
  { planets: [q * 0.4, q], sign: [q * 0.82, q] }, // 3
  { planets: [q * 0.95, h], sign: [q * 1.72, h] }, // 4
  { planets: [q * 0.4, q * 3], sign: [q * 0.82, q * 3] }, // 5
  { planets: [q, q * 3.62], sign: [q, q * 3.18] }, // 6
  { planets: [h, q * 3.08], sign: [h, q * 2.28] }, // 7
  { planets: [q * 3, q * 3.62], sign: [q * 3, q * 3.18] }, // 8
  { planets: [q * 3.6, q * 3], sign: [q * 3.18, q * 3] }, // 9
  { planets: [q * 3.05, h], sign: [q * 2.28, h] }, // 10
  { planets: [q * 3.6, q], sign: [q * 3.18, q] }, // 11
  { planets: [q * 3, q * 0.38], sign: [q * 3, q * 0.82] }, // 12
];

export function KundliChart({
  houses,
  title,
  className = "",
}: {
  houses: ChartHouse[];
  title: string;
  className?: string;
}) {
  // Two charts can stand on one page, so each has its own names for its colours.
  const id = useId();
  return (
    <svg viewBox={`-6 -6 ${S + 12} ${S + 12}`} role="img" aria-label={title} className={className}>
      <defs>
        <linearGradient id={`${id}line`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fde6ae" />
          <stop offset="0.5" stopColor="#f5a8e8" />
          <stop offset="1" stopColor="#6ee7f5" />
        </linearGradient>
        <radialGradient id={`${id}fill`} cx="0.5" cy="0.5" r="0.7">
          <stop offset="0" stopColor="#2a1f73" stopOpacity="0.55" />
          <stop offset="1" stopColor="#0d0a2c" stopOpacity="0.2" />
        </radialGradient>
        <clipPath id={`${id}corners`}>
          <rect x="0" y="0" width={S} height={S} rx="10" />
        </clipPath>
      </defs>
      <rect x="0" y="0" width={S} height={S} rx="10" fill={`url(#${id}fill)`} stroke={`url(#${id}line)`} strokeWidth="1.6" />
      <g stroke={`url(#${id}line)`} strokeWidth="1.2" fill="none" opacity="0.85" clipPath={`url(#${id}corners)`}>
        <path d={`M0 0L${S} ${S}M${S} 0L0 ${S}`} />
        <path d={`M${h} 0L${S} ${h}L${h} ${S}L0 ${h}Z`} />
      </g>
      {houses.map((house, i) => {
        const spot = spots[i];
        const lines = house.planets.length > 3 ? [house.planets.slice(0, 2), house.planets.slice(2)] : [house.planets];
        return (
          <g key={i}>
            <text
              x={spot.sign[0]}
              y={spot.sign[1]}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="11"
              fontWeight="700"
              fill="#b3abd6"
            >
              {house.sign}
            </text>
            {lines.map((line, n) => (
              <text
                key={n}
                x={spot.planets[0]}
                y={spot.planets[1] + (n - (lines.length - 1) / 2) * 17}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="14.5"
                fontWeight="700"
                fill={i === 0 ? "#fde6ae" : "#f8f5ff"}
              >
                {line.join("  ")}
              </text>
            ))}
          </g>
        );
      })}
      <text x={h} y={q * 0.42} textAnchor="middle" fontSize="9.5" fontWeight="700" letterSpacing="1.5" fill="#f7d386">
        ASC
      </text>
    </svg>
  );
}
