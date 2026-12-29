"use client";

import { animate, useMotionValue, useReducedMotion } from "framer-motion";
import { CircleDot, Diamond, Moon, Sparkles, Sunrise } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { LightWheel } from "@/components/sky/LightWheel";
import { TokenArt, TokenPaint } from "@/components/sky/TokenArt";
import { grahas, houseOf, nakshatraOf, nakshatras, signOf, signs, type Sky } from "@/lib/zodiac";

export const localLabel = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short",
});

export function Wheel({ sky, startInHouses = false }: { sky?: Sky; startInHouses?: boolean }) {
  const [houses, setHouses] = useState(startInHouses);
  const face = useMotionValue(1);
  const chart = useMotionValue(startInHouses ? 1 : 0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const animation = animate(chart, houses ? 1 : 0, { duration: reduced ? 0 : 0.9, ease: "easeInOut" });
    return () => animation.stop();
  }, [houses, chart, reduced]);

  return (
    <figure className="mt-10 text-center lg:mt-0">
      <div className="relative mx-auto aspect-square w-full max-w-[32rem]">
        <LightWheel sky={sky} face={face} chart={chart} near={1} eager sizes="(max-width: 560px) 90vw, 512px" />
      </div>
      <div className="relative mt-6 inline-flex gap-1 rounded-full border border-white/15 bg-ink-950/70 p-1" role="group" aria-label="Chart view">
        {[{ label: "Zodiac wheel", icon: CircleDot }, { label: "Houses", icon: Diamond }].map(({ label, icon: Icon }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={houses === Boolean(index)}
            onClick={() => setHouses(Boolean(index))}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-bold text-mist-200 transition-colors hover:text-white aria-pressed:bg-gold-200 aria-pressed:text-ink-900"
          >
            <Icon className="size-4" aria-hidden /> {label}
          </button>
        ))}
      </div>
      <figcaption className="relative mx-auto mt-3 max-w-sm text-sm leading-relaxed text-mist-300">
        {houses
          ? "The first house is at the top. Numbers mark the signs, from Aries (1) to Pisces (12)."
          : "The rising sign sits at the top. Match each coloured bead to the nine grahas below."}
      </figcaption>
    </figure>
  );
}

export function Highlights({ sky }: { sky?: Sky }) {
  const moon = sky?.planets.find(({ id }) => id === "moon")?.longitude;
  const items = [
    { title: "Moon sign", icon: Moon, value: moon === undefined ? null : signs[signOf(moon)], detail: "The sign the Moon is passing through." },
    { title: "Nakshatra", icon: Sparkles, value: moon === undefined ? null : nakshatras[nakshatraOf(moon)], detail: "Which of 27 sections of the zodiac holds the Moon." },
    { title: "Rising sign", icon: Sunrise, value: sky && signs[signOf(sky.ascendant)], detail: "The sign on the eastern horizon at this place and time." },
  ];
  return (
    <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
      {items.map(({ title, icon: Icon, value, detail }) => (
        <div className="flex items-center justify-between gap-3 py-4 sm:gap-6 sm:py-5" key={title}>
          <dt className="flex items-start gap-3">
            <Icon className="mt-1 hidden size-5 shrink-0 text-gold-300 sm:block" aria-hidden />
            <span className="text-sm leading-relaxed text-mist-300">
              <strong className="block text-base text-mist-50">{title}</strong>
              {detail}
            </span>
          </dt>
          <dd className="min-w-[38%] text-right">
            <span className="display-sm block text-xl text-gold-100 sm:text-2xl">{value?.en ?? "—"}</span>
            <span className="hindi text-sm text-mist-300" lang="hi">{value?.hi}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Grahas({ sky, place = "Udaipur" }: { sky: Sky; place?: string }) {
  const paint = useId();
  return (
    <section aria-labelledby="grahas" className="mt-14 grid gap-7 lg:mt-24 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
      <div>
        <p className="eyebrow">Planetary positions</p>
        <h2 id="grahas" className="display mt-4 text-4xl font-normal text-mist-50 sm:text-5xl">The nine grahas</h2>
        <p className="mt-5 leading-relaxed text-mist-200">
          Vedic astrology tracks the Sun, the Moon, five planets and two lunar nodes. Rahu and Ketu mark where the Moon’s orbit crosses the Sun’s apparent path.
        </p>
        <p className="mt-4 leading-relaxed text-mist-200">
          Each sign spans 30°. The degree tells you how far a graha has moved into that sign. Houses start with the rising sign and run anticlockwise.
        </p>
        <p className="mt-5 text-sm leading-relaxed text-mist-400">
          Calculated for {place} using the sidereal zodiac, Lahiri ayanamsa, mean lunar nodes and whole-sign houses.
          Positions are approximate, especially near a boundary.
        </p>
      </div>
      <div className="glass-quiet self-start rounded-3xl px-3 sm:px-6">
        <svg width="0" height="0" className="absolute" aria-hidden><TokenPaint id={paint} /></svg>
        <table className="w-full text-left text-sm sm:text-base">
          <caption className="border-b border-white/10 py-4 text-left text-sm font-semibold text-gold-200">
            {localLabel.format(sky.at)} IST · {place}
          </caption>
          <thead className="text-xs text-mist-300 sm:text-sm">
            <tr>
              <th scope="col" className="py-3">Graha</th>
              <th scope="col">Sign</th>
              <th scope="col" className="text-right">Degree</th>
              <th scope="col" className="text-right">House</th>
            </tr>
          </thead>
          <tbody>
            {sky.planets.map(({ id, longitude }) => {
              const sign = signs[signOf(longitude)];
              const arcMinutes = Math.floor((longitude % 30) * 60);
              return (
                <tr key={id} className="border-t border-white/10 text-mist-100">
                  <th scope="row" className="py-3">
                    <div className="flex items-center gap-1 sm:gap-3">
                      <svg viewBox="-32 -32 64 64" aria-hidden className="hidden size-8 shrink-0 overflow-visible min-[360px]:block sm:size-9">
                        <TokenArt planet={id} paint={paint} />
                      </svg>
                      <span>{grahas[id].en}<span className="hindi block text-sm font-normal text-mist-300" lang="hi">{grahas[id].hi}</span></span>
                    </div>
                  </th>
                  <td>{sign.en}<span className="hindi block text-sm text-mist-300" lang="hi">{sign.hi}</span></td>
                  <td className="text-right whitespace-nowrap text-mist-200 tabular-nums">{Math.floor(arcMinutes / 60)}° {String(arcMinutes % 60).padStart(2, "0")}′</td>
                  <td className="text-right tabular-nums">{houseOf(longitude, sky.ascendant)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
