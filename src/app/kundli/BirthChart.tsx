"use client";

import { ArrowRight, CheckCircle2, LockKeyhole, Pencil } from "lucide-react";
import Link from "next/link";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { Grahas, Highlights, Wheel, localLabel } from "@/components/sky/SkyDetails";
import { skyAt } from "@/lib/sky";
import { inputError } from "../tools/readings";

type Place = [name: string, latitude: number, longitude: number];
const example = skyAt(Date.parse("1990-03-12T08:30:00+05:30"), { latitude: 24.5858, longitude: 73.7135 });
const aliases: Record<string, string> = {
  bangalore: "bengaluru", bombay: "mumbai", calcutta: "kolkata", madras: "chennai",
  gurgaon: "gurugram", poona: "pune", benares: "varanasi",
};

function lookup(places: Place[], query: string) {
  const name = query.trim().toLowerCase();
  if (name.length < 2) return [];
  const alternative = Object.hasOwn(aliases, name) ? aliases[name] : "";
  return places.filter(([label]) => {
    const city = label.toLowerCase();
    return city.startsWith(name) || (alternative && city.startsWith(alternative));
  }).slice(0, 6);
}

export function BirthChart() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loadError, setLoadError] = useState(false);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [query, setQuery] = useState("");
  const [chosen, setChosen] = useState<Place>();
  const [error, setError] = useState("");
  const [reading, setReading] = useState<{ sky: ReturnType<typeof skyAt>; place: string }>();
  const top = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const request = new AbortController();
    fetch("/india-places.json", { signal: request.signal })
      .then((response) => {
        if (!response.ok) throw new Error();
        return response.json() as Promise<Place[]>;
      })
      .then(setPlaces)
      .catch(() => { if (!request.signal.aborted) setLoadError(true); });
    return () => request.abort();
  }, []);

  const matches = chosen ? [] : lookup(places, query);
  function choose(place: Place) {
    setChosen(place);
    setQuery(place[0]);
    setError("");
  }
  function reset() {
    setDate("");
    setTime("");
    setQuery("");
    setChosen(undefined);
    setError("");
    setReading(undefined);
  }
  function showTop() {
    top.current?.focus({ preventScroll: true });
    top.current?.scrollIntoView({ block: "start" });
  }
  function draw(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const problem = inputError("moon", date, time, Date.now());
    if (problem) return setError(problem);
    if (!chosen) return setError("Select the correct birthplace from the matches below the search box.");
    const [place, latitude, longitude] = chosen;
    const sky = skyAt(Date.parse(`${date}T${time}:00+05:30`), { latitude, longitude });
    setReading({ sky, place });
    showTop();
  }

  return (
    <>
      <div className="grid items-center gap-x-14 lg:grid-cols-[1fr_0.93fr] xl:gap-x-24">
        <div>
          <p className="eyebrow">Free Kundli · India</p>
          <h1 ref={top} tabIndex={-1} className="display mt-4 scroll-mt-12 text-[clamp(2.6rem,5vw,4.6rem)] text-mist-50 outline-none">
            {reading ? "Your " : "Draw your "}<em className="text-gold-200">birth chart</em>
          </h1>
          {reading ? (
            <div aria-live="polite">
              <p className="mt-5 text-mist-100">{reading.place} · {localLabel.format(reading.sky.at)} IST</p>
              <Highlights sky={reading.sky} />
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <button type="button" className="btn btn-ghost" onClick={() => { setReading(undefined); showTop(); }}>
                  <Pencil aria-hidden size={15} /> Edit details
                </button>
                <button type="button" className="py-3 text-sm font-bold text-mist-200 hover:text-gold-200" onClick={() => { reset(); showTop(); }}>Clear details</button>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-mist-300">Positions are approximate. A few minutes can matter if a sign is about to change.</p>
            </div>
          ) : (
            <form className="mt-5" autoComplete="off" noValidate onSubmit={draw}>
              <p className="leading-relaxed text-mist-200">See your rising sign, Moon sign and nakshatra. Use your exact time of birth in India. For adults born in 1946 or later.</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <label className="text-sm font-bold text-mist-100">
                  Date of birth
                  <input className="field mt-2 min-h-13 min-w-0 px-2 text-base font-medium sm:px-4" type="date" value={date} min="1946-01-01" required
                    onChange={(event) => { setError(""); setDate(event.target.value); }} />
                </label>
                <label className="text-sm font-bold text-mist-100">
                  Birth time (IST)
                  <input className="field mt-2 min-h-13 min-w-0 text-base font-medium" type="time" value={time} required
                    onChange={(event) => { setError(""); setTime(event.target.value); }} />
                </label>
              </div>
              <label className="mt-5 block text-sm font-bold text-mist-100">
                Birthplace in India
                <input className="field mt-2 text-base font-medium" type="search" value={query} placeholder="Start typing a city, e.g. Jaipur" required
                  onChange={(event) => { setError(""); setChosen(undefined); setQuery(event.target.value); }} />
              </label>
              {loadError ? (
                <p className="mt-3 text-sm text-gold-200" role="alert">The city list could not load. Refresh to try again.</p>
              ) : chosen ? (
                <p className="mt-3 flex items-center gap-2 text-sm text-gold-200"><CheckCircle2 size={16} aria-hidden />{chosen[0]}</p>
              ) : query.trim().length >= 2 ? (
                <div className="mt-2" aria-live="polite">
                  {matches.length ? (
                    <ul aria-label="Matching birthplaces" className="divide-y divide-white/10 rounded-xl border border-white/15 bg-ink-900">
                      {matches.map((place) => (
                        <li key={place[0]}><button className="block w-full rounded-xl px-4 py-3 text-left text-sm hover:bg-white/10" type="button" onClick={() => choose(place)}>{place[0]}</button></li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-mist-200">
                      {places.length ? "No match. Try another spelling or use the Moon sign finder without a birthplace." : "Loading places…"}
                    </p>
                  )}
                </div>
              ) : null}
              {error && <p role="alert" className="mt-3 text-sm text-gold-200">{error}</p>}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                <button className="btn btn-gold" type="submit">Draw my Kundli <ArrowRight size={17} aria-hidden /></button>
                {(query || time || date) && <button type="button" onClick={reset} className="py-3 text-sm font-bold text-mist-200 hover:text-gold-200">Clear details</button>}
              </div>
              <p className="mt-5 flex items-start gap-2 text-sm text-mist-300">
                <LockKeyhole aria-hidden size={16} className="mt-0.5 shrink-0" />Your birth details stay in this browser.
              </p>
              <p className="mt-4 text-sm leading-6 text-mist-200">
                <Link href="/tools#moon" className="underline underline-offset-4 hover:text-gold-200">Find just your Moon sign</Link>
                {" · "}<Link href="/guides/kundli-without-birth-time" className="underline underline-offset-4 hover:text-gold-200">Unsure of your birth time?</Link>
              </p>
            </form>
          )}
        </div>
        <div>
          <p className="mt-10 text-center text-sm font-semibold text-gold-200 lg:mt-0 lg:mb-5">
            {reading ? "Your Kundli" : "Example chart · Udaipur · 12 March 1990, 8:30 am IST"}
          </p>
          <Wheel key={reading ? "personal" : "example"} sky={reading?.sky ?? example} startInHouses />
        </div>
      </div>
      {reading && <Grahas sky={reading.sky} place={reading.place} />}
      <noscript>Enable JavaScript to calculate a birth chart on this device.</noscript>
    </>
  );
}
