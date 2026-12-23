"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from "framer-motion";
import { ArrowRight, Clock, Sparkles, Video } from "lucide-react";
import Link from "next/link";
import { useRef, useSyncExternalStore, type CSSProperties } from "react";
import { rates, rupees, site } from "@/lib/content";
import { grahas, nakshatraOf, nakshatras, signOf, signs, type Sky } from "@/lib/zodiac";
import { ScriptIcon } from "../icons";
import { Reveal } from "../motion";
import { clamp, stage } from "../sky/layout";
import { LightWheel } from "../sky/LightWheel";
import { RisingWheel } from "../sky/RisingWheel";
import { useSky } from "../sky/useSky";
import { WheelStage } from "../sky/WheelStage";

const lineOne = ["A", "space", "to", "be", "heard,"];
const lineTwo = ["understood", "and"];
const lineThree = ["rediscover", "yourself."];

function Words({ words, start, className = "" }: { words: string[]; start: number; className?: string }) {
  return (
    <>
      {words.map((word, i) => (
        // The window each word rises through is a little larger than the word, so the tails of y, g and f are not cut.
        <span key={word + i} className="-mx-[0.12em] -mb-[0.3em] -mt-[0.08em] inline-block overflow-hidden px-[0.12em] pb-[0.3em] pt-[0.08em] align-bottom">
          <span className={`word ${className}`} style={{ "--d": `${0.1 + (start + i) * 0.07}s` } as CSSProperties}>
            {word}
            {i < words.length - 1 ? "\u00a0" : ""}
          </span>
        </span>
      ))}
    </>
  );
}

const WIDE = "(min-width: 64rem)";
function watchWidth(onChange: () => void) {
  const setting = window.matchMedia(WIDE);
  setting.addEventListener("change", onChange);
  return () => setting.removeEventListener("change", onChange);
}

/** One line about the sky at this moment. It is worked out, not written: see lib/sky.ts. */
function SkyNow({ sky, className = "" }: { sky?: Sky; className?: string }) {
  if (!sky) return null;
  const moon = sky.planets.find((planet) => planet.id === "moon");
  return (
    <p className={`fade-up inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/15 bg-ink-900/85 px-4 py-2 text-[0.78rem] text-mist-200 ${className}`}>
      <span className="h-1.5 w-1.5 shrink-0 animate-twinkle rounded-full bg-gold-300" aria-hidden />
      <span>
        Now: Moon in <strong className="font-bold text-white">{nakshatras[nakshatraOf(moon?.longitude ?? 0)].en}</strong>,{" "}
        <strong className="font-bold text-white">{signs[signOf(sky.ascendant)].en}</strong> rising over Udaipur
      </span>
    </p>
  );
}

/** The nine planets and the sign each one is in, with the letter it has on the wheel. */
function Planets({ sky }: { sky: Sky }) {
  return (
    <ul className="grid grid-cols-3 gap-x-3 gap-y-3" aria-label="Where the planets are now">
      {sky.planets.map(({ id, longitude }) => {
        const planet = grahas[id];
        return (
          <li key={id} className="flex items-center gap-2">
            <span
              aria-hidden
              className="hindi grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gold-300/70 text-[0.8rem] font-bold leading-none"
              style={{ background: planet.colour, color: "#1a0f33" }}
            >
              {planet.short}
            </span>
            <span className="min-w-0 text-[0.78rem] leading-tight text-mist-300">
              <span className="block font-bold text-mist-50">{planet.en}</span>
              {signs[signOf(longitude)].en}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * The first screen, and the step after it. The wheel stands beside the words. As you scroll it turns to face you,
 * and then it becomes a chart. On a phone the top of the wheel rises behind the words, and the chart is made further down.
 */
export function Hero() {
  const sky = useSky();
  const reduce = useReducedMotion();
  // The page arrives with both arrangements, and its styles show the right one. Then the other one is taken away.
  const wide = useSyncExternalStore<boolean | undefined>(watchWidth, () => window.matchMedia(WIDE).matches, () => undefined);
  const opening = useRef<HTMLDivElement>(null);
  const story = useRef<HTMLDivElement>(null);
  const small = useRef<HTMLDivElement>(null);

  // The opening words lift and fade as they leave. On a phone they are taller than the screen, so there they stay as they are.
  const { scrollYProgress: leaving } = useScroll({ target: opening, offset: ["start start", "end start"] });
  const lift = useTransform(leaving, [0, 1], ["0px", "-60px"]);
  const fade = useTransform(leaving, [0.1, 0.72], [1, 0]);
  const openingStyle = { "--hero-y": lift, "--hero-fade": fade } as unknown as MotionStyle;

  // From the top of the page until the second step stands in the middle of the screen.
  const { scrollYProgress: way } = useScroll({ target: story, offset: ["start end", "center center"] });
  const face = useTransform(way, (p) => (reduce ? 1 : stage(p, 0.05, 0.5)));
  const chart = useTransform(way, (p) => (reduce ? 1 : clamp((p - 0.42) / 0.52)));
  const caption = useTransform(way, [0.08, 0.3], [1, 0]);

  // On a phone the wheel already faces you, and the chart is made while its picture rises to the middle of the screen.
  const { scrollYProgress: rise } = useScroll({ target: small, offset: ["start end", "center 58%"] });
  const facing = useTransform(rise, () => 1);
  const smallChart = useTransform(rise, (p) => (reduce ? 1 : clamp((p - 0.42) / 0.54)));

  const moon = sky?.planets.find((planet) => planet.id === "moon");

  return (
    <section className="relative isolate">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        <div className="relative z-10">
          {/* the opening */}
          <div ref={opening} className="relative flex flex-col justify-center pb-16 sm:pb-20 lg:min-h-[calc(100svh-7rem)] lg:pb-16 lg:pt-6">
            <div className="relative -mx-5 -mb-9 sm:-mx-8 lg:hidden">
              {wide !== true && <RisingWheel sky={sky} className="h-[13.4rem] sm:h-[20rem]" />}
              <div className="absolute inset-x-0 bottom-12 flex h-8 justify-center">
                <SkyNow sky={sky} className="!text-[0.72rem]" />
              </div>
            </div>

            <motion.div
              style={reduce ? undefined : openingStyle}
              className="relative lg:translate-y-[var(--hero-y,0px)] lg:opacity-[var(--hero-fade,1)]"
            >
              <p className="chip fade-up !hidden sm:!inline-flex">
                <Sparkles className="h-3.5 w-3.5 text-gold-300" />
                Astrology · Aura · Healing · Guidance
              </p>

              <h1
                className="display text-[clamp(2.45rem,6vw,4.9rem)] font-normal text-mist-50 sm:mt-6"
                aria-label="A space to be heard, understood and rediscover yourself."
              >
                <span className="block" aria-hidden>
                  <Words words={lineOne} start={0} />
                </span>
                <span className="block" aria-hidden>
                  <Words words={lineTwo} start={5} />
                </span>
                <span className="block" aria-hidden>
                  <Words words={lineThree} start={7} className="text-aura italic" />
                </span>
              </h1>

              <p className="fade-up mt-4 max-w-xl text-[1rem] leading-relaxed text-mist-200 sm:mt-7 sm:text-[1.06rem]" style={{ "--d": "0.75s" } as CSSProperties}>
                Astrology, aura and energy sessions and personal guidance with Satya Bhavna, who has practised for about 35
                years. Sessions are online and one-to-one, at a price you see before you book.
              </p>

              <div className="fade-up mt-6 flex flex-wrap items-center gap-3 sm:mt-9" style={{ "--d": "0.9s" } as CSSProperties}>
                <Link href="/book" className="btn btn-gold">
                  Book a session
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/practitioners" className="btn btn-ghost">
                  Who would you like to speak with?
                </Link>
              </div>

              <ul className="fade-up mt-10 grid max-w-xl gap-x-8 gap-y-4 text-sm text-mist-300 sm:grid-cols-3" style={{ "--d": "1.05s" } as CSSProperties}>
                <li className="flex items-start gap-2.5">
                  <Video className="mt-0.5 h-4 w-4 shrink-0 text-aura-cyan" />
                  <span>
                    <span className="block font-bold text-mist-50">Online, one-to-one</span>
                    Video, voice or chat
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ScriptIcon className="mt-0.5 h-4 w-4 shrink-0 text-aura-rose" />
                  <span>
                    <span className="block font-bold text-mist-50">Four languages</span>
                    {site.languages.join(", ")}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                  <span>
                    <span className="block font-bold text-mist-50">Every day</span>
                    10 am to 10 pm
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* the wheel becomes a chart */}
          <div ref={story} className="flex flex-col justify-center pb-6 pt-4 lg:min-h-[128svh] lg:pb-0 lg:pt-0">
            <Reveal className="max-w-xl lg:max-w-[31rem] xl:max-w-xl">
              <p className="eyebrow">The sky, right now</p>
              <h2 className="display mt-4 text-[clamp(2rem,4.4vw,3.4rem)] font-normal text-mist-50">
                Every reading begins with the sky.
              </h2>
            </Reveal>

            <div ref={small} className="relative mx-auto mt-8 w-full max-w-[26rem] py-2 lg:hidden">
              <div className="relative mx-auto aspect-square w-[80%]">
                {wide !== true && <LightWheel sky={sky} face={facing} chart={smallChart} sizes="20rem" near={1.24} />}
              </div>
            </div>

            <Reveal className="mt-8 max-w-xl lg:max-w-[31rem] xl:max-w-xl text-[1.02rem] leading-relaxed text-mist-200">
              <p>
                This wheel shows where the Sun, the Moon and the planets stand at this moment.{" "}
                {/* Its place is kept open until the sky has been worked out. Otherwise everything below it would move. */}
                <span className={sky && moon ? undefined : "invisible"}>
                  The Moon is in <strong className="text-white">{moon ? nakshatras[nakshatraOf(moon.longitude)].en : "a nakshatra"}</strong>, and{" "}
                  <strong className="text-white">{sky ? signs[signOf(sky.ascendant)].en : "a sign"}</strong> is rising over Udaipur.
                </span>
              </p>
              <p className="mt-4 text-mist-300">
                The rising sign goes to the top, each planet moves into its house, and the wheel becomes a kundli. Yours is
                drawn for the date, time and place you were born, and your astrologer explains it in plain words.
              </p>
            </Reveal>

            <Reveal className="mt-7 min-h-[9.4rem] max-w-xl sm:min-h-[9.9rem] lg:max-w-[31rem] xl:max-w-xl rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
              {sky && <Planets sky={sky} />}
            </Reveal>

            <Reveal className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href="/book?s=kundli-reading" className="btn btn-gold">
                Book a Kundli reading
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="text-sm text-mist-300">
                {rates[0].label}, <strong className="text-gold-200">{rupees(rates[0].price)}</strong>
              </span>
            </Reveal>
          </div>
        </div>

        {/* the wheel, on a wide screen: it stays beside the words through both steps */}
        <div className="hidden lg:block">
          <div className="sticky top-[4.5rem] grid h-[calc(100svh-4.5rem)] place-items-center">
            <div className="relative w-[min(98%,38rem,calc(100svh-14rem))] xl:w-[min(108%,38rem,calc(100svh-14rem))]">
              {wide !== false && <WheelStage sky={sky} face={face} chart={chart} />}
              <motion.div style={{ opacity: caption }} className={`absolute inset-x-0 flex h-9 justify-center ${reduce ? "-bottom-16" : "-bottom-10"}`}>
                <SkyNow sky={sky} />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
