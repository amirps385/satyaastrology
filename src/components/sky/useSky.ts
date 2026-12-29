"use client";

import { useEffect, useState } from "react";
import { nakshatraOf, signOf, type Sky } from "@/lib/zodiac";

const LOOK_AGAIN = 5 * 60 * 1000;

/** What a visitor could notice: the rising sign, the nakshatra of the Moon, and the sign of every planet. */
const looks = (sky: Sky) =>
  [signOf(sky.ascendant), ...sky.planets.map(({ id, longitude }) => (id === "moon" ? nakshatraOf(longitude) + 100 : signOf(longitude)))].join();

/**
 * The sky at this moment. It is worked out in the visitor's browser after the page has settled. While the page stays
 * open it is looked at again every few minutes, and it changes only when there is something new to see.
 */
export function useSky(): Sky | undefined {
  const [sky, setSky] = useState<Sky>();

  useEffect(() => {
    let gone = false;
    const look = async () => {
      if (document.visibilityState !== "visible") return;
      const { skyAt } = await import("@/lib/sky");
      if (gone) return;
      const fresh = skyAt(Date.now());
      // The homepage also shows the calendar day in India. Refresh it across midnight.
      const localDay = (at: number) => Math.floor((at + 330 * 60_000) / 86_400_000);
      setSky((known) => (known && localDay(known.at) === localDay(fresh.at) && looks(known) === looks(fresh) ? known : fresh));
    };
    // Reading and tapping come first.
    const idle = "requestIdleCallback" in window ? requestIdleCallback(look, { timeout: 1200 }) : undefined;
    const timer = idle === undefined ? setTimeout(look, 300) : undefined;
    const again = setInterval(look, LOOK_AGAIN);
    document.addEventListener("visibilitychange", look);
    return () => {
      gone = true;
      if (idle !== undefined) cancelIdleCallback(idle);
      clearTimeout(timer);
      clearInterval(again);
      document.removeEventListener("visibilitychange", look);
    };
  }, []);

  return sky;
}
