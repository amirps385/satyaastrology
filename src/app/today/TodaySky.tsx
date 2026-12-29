"use client";

import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Grahas, Highlights, Wheel, localLabel } from "@/components/sky/SkyDetails";
import { skyAt } from "@/lib/sky";

// Native date and time inputs have no time zone. Interpret both in India,
// even on a device in another zone, and compare days at the same local minute.
const minute = 60_000;
const day = 1440 * minute;
const offset = 330 * minute;
const minDate = "1970-01-01";
const maxDate = "2100-12-31";

function inIndia(at: number) {
  const text = new Date(at + offset).toISOString();
  return { date: text.slice(0, 10), time: text.slice(11, 16) };
}

const stepClass = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/15 text-mist-100 transition-colors hover:border-gold-300 hover:text-gold-300 disabled:cursor-not-allowed disabled:opacity-40";

export function TodaySky() {
  const [now, setNow] = useState<number>();
  const [selection, setSelection] = useState<ReturnType<typeof inIndia>>();

  useEffect(() => {
    if (selection) return;
    let timer: number;
    function tick() {
      const at = Date.now();
      setNow(at);
      window.clearTimeout(timer);
      timer = window.setTimeout(tick, minute - (at % minute));
    }
    timer = window.setTimeout(tick, 0);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [selection]);

  const { date, time } = selection ?? (now ? inIndia(now) : { date: "", time: "" });
  const valid = date.length === 10 && date >= minDate && date <= maxDate && Boolean(time);
  const at = valid ? Date.parse(date + "T" + time + "+05:30") : NaN;
  const sky = useMemo(() => Number.isFinite(at) ? skyAt(at) : undefined, [at]);

  return (
    <>
      <div className="grid items-center gap-x-14 lg:grid-cols-[1fr_0.95fr] xl:gap-x-24">
        <div className="relative z-10">
          <p className="eyebrow">Sidereal zodiac · Udaipur</p>
          <h1 className="display mt-4 text-[clamp(2.8rem,5.8vw,5rem)] font-normal text-mist-50">
            {selection ? "Explore the sky" : "Today’s sky"}
          </h1>
          <p className="mt-4 max-w-lg leading-relaxed text-mist-200">
            Move ahead a day to follow the Moon, or change the time to see a new sign rise over Udaipur.
          </p>
          <fieldset className="mt-7" disabled={now === undefined}>
            <legend className="sr-only">Choose a date and time in Udaipur</legend>
            <div className="flex flex-wrap items-end gap-x-3 gap-y-3">
              <div className="flex flex-1 basis-[16rem] items-end justify-between gap-2">
                <button type="button" className={stepClass} aria-label="Previous day" disabled={!sky || date === minDate} onClick={() => setSelection(inIndia(at - day))}>
                  <ChevronLeft size={18} aria-hidden />
                </button>
                <label className="flex min-w-0 flex-1 flex-col gap-2 text-xs font-bold text-mist-300">
                  Date
                  <input type="date" min={minDate} max={maxDate} value={date} onChange={(event) => setSelection({ date: event.target.value, time })} className="field h-11 min-w-0 px-3 py-2 text-base" />
                </label>
                <button type="button" className={stepClass} aria-label="Next day" disabled={!sky || date === maxDate} onClick={() => setSelection(inIndia(at + day))}>
                  <ChevronRight size={18} aria-hidden />
                </button>
              </div>
              <div className="flex flex-1 basis-[13.5rem] items-end gap-3">
                <label className="flex min-w-0 flex-1 flex-col gap-2 text-xs font-bold text-mist-300">
                  Time (IST)
                  <input type="time" value={time} onChange={(event) => setSelection({ date, time: event.target.value })} className="field h-11 min-w-0 px-3 py-2 text-base" />
                </label>
                <button type="button" className="flex min-h-11 cursor-pointer items-center justify-center gap-2 text-sm font-bold text-gold-200 hover:underline" onClick={() => { setNow(Date.now()); setSelection(undefined); }}>
                  <RotateCcw className="size-4" aria-hidden /> Now
                </button>
              </div>
            </div>
            {selection && !sky && <p role="alert" className="mt-3 text-sm text-gold-200">Choose a date from 1970 to 2100 and enter a time.</p>}
            <p className="mt-3 text-sm leading-relaxed text-mist-300">
              {selection ? "Select Now to follow the live sky." : "Live positions use your device clock and update every minute."} All times are in Indian Standard Time (UTC+5:30).
            </p>
          </fieldset>
          <div aria-live={selection ? "polite" : "off"} aria-atomic="true">
            <span className="sr-only">{sky && localLabel.format(sky.at)} IST</span>
            <Highlights sky={sky} />
          </div>
        </div>
        <Wheel sky={sky} />
      </div>
      {sky && <Grahas sky={sky} />}
      <noscript>Enable JavaScript to calculate the sky for Udaipur.</noscript>
    </>
  );
}
