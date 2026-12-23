import { Body, e_tilt, Ecliptic, EclipticGeoMoon, GeoVector, MakeTime, SiderealTime, SunPosition } from "astronomy-engine";
import { turn, type GrahaId, type Sky } from "./zodiac";

/*
 * Works out where the Sun, the Moon and the planets are at a moment, the Indian way.
 *
 * - The zodiac is sidereal, with the Lahiri (Chitrapaksha) offset that Indian almanacs use.
 * - Rahu is the mean node of the Moon, and Ketu stands opposite.
 * - The rising sign is for Udaipur.
 *
 * On 22 December 2026 this was compared with Swiss Ephemeris 2.10.03. See art/README.md for the result.
 * It draws the wheel on the home page. It is not the chart service for clients' own kundlis.
 */

const UDAIPUR = { latitude: 24.5854, longitude: 73.7125 };
const RAD = Math.PI / 180;

export function skyAt(moment: number): Sky {
  const time = MakeTime(new Date(moment));
  const T = time.tt / 36525; // centuries since the year 2000
  const tilt = e_tilt(time);

  // The library measures from the true equinox of the day. Taking away its small wobble (dpsi, in arcseconds)
  // and the Lahiri offset leaves the sidereal longitude.
  const offset = tilt.dpsi / 3600 + 23.857092352 + 1.39688796 * T + 0.000307091 * T * T;
  const sidereal = (longitude: number) => turn(longitude - offset);
  const planet = (body: Body) => sidereal(Ecliptic(GeoVector(body, time, true)).elon);

  const node = turn(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + (T * T * T) / 467441); // from the mean equinox
  const rahu = turn(node + tilt.dpsi / 3600 - offset);

  // The point of the zodiac that is rising in the east.
  const sky = (SiderealTime(time) * 15 + UDAIPUR.longitude) * RAD;
  const lean = tilt.tobl * RAD;
  const rising = Math.atan2(Math.cos(sky), -(Math.sin(sky) * Math.cos(lean) + Math.tan(UDAIPUR.latitude * RAD) * Math.sin(lean)));

  const planets: [GrahaId, number][] = [
    ["sun", sidereal(SunPosition(time).elon)],
    ["moon", sidereal(EclipticGeoMoon(time).lon)],
    ["mars", planet(Body.Mars)],
    ["mercury", planet(Body.Mercury)],
    ["jupiter", planet(Body.Jupiter)],
    ["venus", planet(Body.Venus)],
    ["saturn", planet(Body.Saturn)],
    ["rahu", rahu],
    ["ketu", turn(rahu + 180)],
  ];
  return { at: moment, ascendant: sidereal(rising / RAD), planets: planets.map(([id, longitude]) => ({ id, longitude })) };
}
