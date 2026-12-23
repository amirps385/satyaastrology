// Where things stand on the wheel and in the chart. One unit is the radius of the wheel, and up is positive.
// Both the 3D wheel and the light version for phones use these numbers, so they always agree.
import { houseOf, signOf, type GrahaId, type Sky } from "@/lib/zodiac";

export type Point = { x: number; y: number };

export const ring = {
  outer: { from: 0.846, to: 1 }, // the twelve signs
  inner: { from: 0.748, to: 0.836 }, // the twenty-seven nakshatras
  dial: 0.742, // the enamel plate inside
  track: 0.645, // the circle the planets stand on
};

/** Half the side of the square chart. Its corners reach the edge of the dial. */
export const H = 0.515;
/** The radius of a planet's token, with its brass rim. */
export const TOKEN = 0.056;

const RAD = Math.PI / 180;
/** A place on the wheel. Angles run against the clock from the right-hand side, the way the zodiac does. */
export const polar = (degrees: number, radius: number): Point => ({
  x: Math.cos(degrees * RAD) * radius,
  y: Math.sin(degrees * RAD) * radius,
});

/** How far the wheel must turn so that the rising sign stands at the top, where the first house is. */
export const homeAngle = (sky: Sky) => {
  const angle = 90 - (signOf(sky.ascendant) * 30 + 15);
  return ((((angle + 180) % 360) + 360) % 360) - 180;
};

/**
 * The middle of each house of a North Indian chart, from the first at the top, against the clock.
 * Seen from the centre the houses are 30 degrees apart, like the signs on the wheel. That is why a wheel can become a chart.
 */
export const houses: { middle: Point; diamond: boolean; number: Point }[] = Array.from({ length: 12 }, (_, i) => {
  const diamond = i % 3 === 0;
  const quarter = Math.floor(i / 3) * 90;
  // The first three houses, then the same shapes turned by a quarter for each of the other nine.
  const [mx, my, nx, ny] = diamond ? [0, H * 0.55, 0, H * 0.155] : i % 3 === 1 ? [-H / 2, H * 0.845, -H / 2, H * 0.61] : [-H * 0.845, H / 2, -H * 0.605, H / 2];
  const c = Math.round(Math.cos(quarter * RAD));
  const s = Math.round(Math.sin(quarter * RAD));
  return {
    diamond,
    middle: { x: mx * c - my * s, y: mx * s + my * c },
    number: { x: nx * c - ny * s, y: nx * s + ny * c },
  };
});

/** The lines of the chart: the square, its two diagonals, and the diamond that joins the middles of the sides. */
export const lines: [Point, Point][] = [
  [{ x: -H, y: H }, { x: H, y: H }],
  [{ x: H, y: H }, { x: H, y: -H }],
  [{ x: H, y: -H }, { x: -H, y: -H }],
  [{ x: -H, y: -H }, { x: -H, y: H }],
  [{ x: -H, y: H }, { x: H, y: -H }],
  [{ x: H, y: H }, { x: -H, y: -H }],
  [{ x: 0, y: H }, { x: H, y: 0 }],
  [{ x: H, y: 0 }, { x: 0, y: -H }],
  [{ x: 0, y: -H }, { x: -H, y: 0 }],
  [{ x: -H, y: 0 }, { x: 0, y: H }],
];

// How many tokens stand in each row of a house, starting at the outer edge, and how large they may be.
const inTriangle = { rows: [[], [1], [2], [3], [3, 1], [3, 2], [4, 2], [4, 3], [5, 3]], size: [1, 1, 1, 0.95, 0.82, 0.78, 0.72, 0.66, 0.62] };
const inDiamond = { rows: [[], [1], [2], [1, 2], [1, 2, 1], [1, 3, 1], [1, 2, 2, 1], [1, 3, 2, 1], [1, 3, 3, 1]], size: [1, 1, 0.92, 0.86, 0.74, 0.7, 0.6, 0.54, 0.54] };

/** Places for a number of tokens that share one house, and how large each may be. No more than eight planets can share one. */
export function placesIn(house: number, count: number): { places: Point[]; size: number } {
  const { middle, diamond } = houses[house - 1];
  const { rows, size } = diamond ? inDiamond : inTriangle;
  const radius = TOKEN * size[count];
  const gap = radius * 2 * 1.08;
  // "out" points away from the centre of the chart: straight up, down or sideways, never slanted.
  const out = Math.abs(middle.x) > Math.abs(middle.y) ? { x: Math.sign(middle.x), y: 0 } : { x: 0, y: Math.sign(middle.y) };
  const along = { x: -out.y, y: out.x };
  const reach = Math.abs(middle.x * out.x + middle.y * out.y);
  const side = middle.x * along.x + middle.y * along.y;
  // In a diamond the rows stand around its middle. In a triangle they start at its long outer side, where there is most room.
  const first = diamond ? reach + ((rows[count].length - 1) / 2) * gap : H - (count === 1 ? 0.098 : count === 2 ? 0.085 : radius * 1.15);
  const places = rows[count].flatMap((inRow, r) =>
    Array.from({ length: inRow }, (_, i) => {
      const o = first - r * radius * (diamond ? 2.16 : 2.08);
      const at = side + (i - (inRow - 1) / 2) * gap;
      return { x: out.x * o + along.x * at, y: out.y * o + along.y * at };
    }),
  );
  return { places, size: size[count] };
}

export type Token = {
  id: GrahaId;
  /** Its exact place in the zodiac, in degrees. A small tick marks it at the edge of the dial. */
  angle: number;
  /** Where its token stands on the wheel. In a crowd it steps a little aside, or inwards, but never into another sign. */
  onWheel: { angle: number; radius: number };
  house: number;
  /** Its place in the chart, and its size there. */
  inChart: Point;
  size: number;
};

/** Every planet's place on the wheel and in the chart, for one sky. */
export function tokensFor(sky: Sky): Token[] {
  const inZodiac = [...sky.planets].sort((a, b) => a.longitude - b.longitude);
  const perHouse = new Map<number, GrahaId[]>();
  for (const planet of inZodiac) {
    const house = houseOf(planet.longitude, sky.ascendant);
    perHouse.set(house, [...(perHouse.get(house) ?? []), planet.id]);
  }
  const placed: Point[] = [];
  return inZodiac.map(({ id, longitude }) => {
    const onWheel = freePlace(longitude, placed);
    placed.push(polar(onWheel.angle, onWheel.radius));
    const house = houseOf(longitude, sky.ascendant);
    const together = perHouse.get(house) ?? [id];
    const { places, size } = placesIn(house, together.length);
    return { id, angle: longitude, onWheel, house, inChart: places[together.indexOf(id)], size };
  });
}

/** The nearest free place to a planet's exact degree: first on the planets' own circle, then on circles further in. */
function freePlace(longitude: number, placed: Point[]) {
  let best = { angle: longitude, radius: ring.track };
  let bestCost = Infinity;
  const start = signOf(longitude) * 30;
  for (let circle = 0; circle < 5; circle++)
    for (let aside = -24; aside <= 24; aside += 1) {
      const angle = longitude + aside;
      const radius = ring.track - circle * TOKEN * 2.16;
      const margin = ((TOKEN * 0.6) / radius / RAD);
      if (aside !== 0 && (angle < start + margin || angle > start + 30 - margin)) continue;
      const cost = Math.abs(aside) / 5 + circle;
      if (cost >= bestCost) continue;
      const here = polar(angle, radius);
      if (placed.some((other) => Math.hypot(here.x - other.x, here.y - other.y) < TOKEN * 2.12)) continue;
      best = { angle, radius };
      bestCost = cost;
    }
  return best;
}

/** Keeps a number between 0 and 1. */
export const clamp = (value: number) => Math.min(1, Math.max(0, value));
/** How far "value" has come on its way from "from" to "to", eased at both ends. */
export const stage = (value: number, from: number, to: number) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};
