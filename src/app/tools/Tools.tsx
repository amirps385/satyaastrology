"use client";

import { ArrowRight, Hash, LockKeyhole, MoonStar } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { rates, rupees } from "@/lib/content";
import { Dial } from "./Dial";
import { firstYear, inputError, moonReading, numerology, type Tool } from "./readings";

function watchHash(refresh: () => void) {
  window.addEventListener("hashchange", refresh);
  window.addEventListener("popstate", refresh);
  return () => {
    window.removeEventListener("hashchange", refresh);
    window.removeEventListener("popstate", refresh);
  };
}

const tools = [
  { id: "numerology", name: "Numerology", Icon: Hash },
  { id: "moon", name: "Moon sign", Icon: MoonStar },
] as const;

export function Tools() {
  const tool = useSyncExternalStore<Tool>(watchHash, () => window.location.hash === "#moon" ? "moon" : "numerology", () => "numerology");
  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <nav aria-label="Choose a calculator" className="flex w-fit max-w-full gap-1 rounded-full border border-white/15 bg-ink-900/60 p-1">
        {tools.map(({ id, name, Icon }) => (
          <a key={id} id={id} href={`#${id}`} aria-current={tool === id ? "location" : undefined}
            className={`flex items-center gap-2 rounded-full px-3 py-3 text-sm font-bold transition sm:px-6 ${
              tool === id ? "bg-gold-200 text-ink-950" : "text-mist-200 hover:text-gold-200"
            }`}>
            <Icon aria-hidden="true" size={16} className="hidden min-[365px]:block" />
            {name}
          </a>
        ))}
      </nav>
      <Calculator key={tool} tool={tool} />
    </div>
  );
}

type Reading = ReturnType<typeof numerology> | Awaited<ReturnType<typeof moonReading>>;

function Calculator({ tool }: { tool: Tool }) {
  const moon = tool === "moon";
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reading, setReading] = useState<Reading | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reading) {
      result.current?.focus({ preventScroll: true });
      result.current?.scrollIntoView({ block: "nearest" });
    }
  }, [reading]);

  function change(nextDate: string, nextTime: string) {
    setDate(nextDate);
    setTime(nextTime);
    setError("");
    setReading(null);
  }

  async function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const issue = inputError(tool, date, time, Date.now());
    setError(issue);
    if (issue || busy) return;
    setBusy(true);
    try {
      setReading(moon ? await moonReading(date, time) : numerology(date));
    } catch {
      setError("We couldn’t load the calculator. Please check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <section className="edge mt-5 grid lg:grid-cols-2" aria-label={moon ? "Moon sign finder" : "Numerology calculator"}>
        <form onSubmit={calculate} autoComplete="off" noValidate className="min-w-0 p-6 sm:p-9 lg:p-11">
          <h2 className="display-sm text-3xl font-normal text-mist-50 sm:text-4xl">
            {moon ? "Moon sign & nakshatra" : "Birth & life path numbers"}
          </h2>
          <p className="mt-4 text-sm leading-6 text-mist-200 sm:text-base">
            {moon
              ? "Use the exact date and time in Indian Standard Time (UTC+05:30). If you were born abroad, convert both to IST first. If you’re unsure of the time, try numerology instead."
              : "Your birth number comes from the day you were born. Your life path number uses your full date of birth."}
          </p>
          <fieldset disabled={busy} className="mt-7 min-w-0">
            <div className={moon ? "grid gap-4 sm:grid-cols-2" : ""}>
              <label className="block min-w-0 text-sm font-bold text-mist-100">
                Date of birth
                <input type="date" value={date} required min={`${firstYear[tool]}-01-01`} aria-describedby="date-help"
                  className="field mt-2 min-h-13 min-w-0 text-base font-medium scheme-dark"
                  onChange={(event) => change(event.target.value, time)} />
              </label>
              {moon && (
                <label className="block min-w-0 text-sm font-bold text-mist-100">
                  Birth time (IST)
                  <input type="time" value={time} required step="60"
                    className="field mt-2 min-h-13 min-w-0 text-base font-medium scheme-dark"
                    onChange={(event) => change(date, event.target.value)} />
                </label>
              )}
            </div>
            <p id="date-help" className="mt-2 text-sm text-mist-300">
              For adults 18 and over, born in {firstYear[tool]} or later.
            </p>
            {error && <p className="mt-3 text-sm font-semibold text-aura-rose" role="alert">{error}</p>}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button type="submit" className="btn btn-gold">
                {busy ? "Calculating…" : moon ? "Find my Moon sign" : "Find my numbers"}
                <ArrowRight size={17} aria-hidden="true" />
              </button>
              {(date || time) && (
                <button type="button" onClick={() => change("", "")} className="py-3 text-sm font-bold text-mist-200 hover:text-gold-200">
                  Clear details
                </button>
              )}
            </div>
          </fieldset>
          <p className="mt-5 flex gap-2 text-sm leading-5 text-mist-300">
            <LockKeyhole size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
            This calculator runs in your browser. It never saves or sends your birth details.
          </p>
        </form>
        <div className="grid min-w-0 items-center rounded-b-[1.75rem] border-t border-white/10 bg-aura-violet/5 p-6 sm:p-9 lg:rounded-l-none lg:rounded-r-[1.75rem] lg:border-l lg:border-t-0 lg:p-11">
          {reading ? (
            <div ref={result} tabIndex={-1} className="scroll-mb-24 rounded-lg focus:outline-none" role="region" aria-label="Your result">
              <Result reading={reading} />
            </div>
          ) : (
            <div className="text-center">
              <Dial moon={moon} />
              <h3 className="display-sm mt-4 text-2xl font-normal text-gold-100">
                {moon ? "Two ways to locate the Moon" : "One date, two numbers"}
              </h3>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-mist-200">
                {moon
                  ? "Your rashi is the sign the Moon occupied at birth. A nakshatra is a smaller stretch of the sky along that same path."
                  : "For a birthday on the 24th, add 2 and 4 to get a birth number of 6. See how adding the month and year changes the picture."}
              </p>
            </div>
          )}
        </div>
      </section>
      <details className="mt-6 border-b border-white/10 pb-5 text-mist-200">
        <summary className="cursor-pointer py-2 font-bold text-mist-100 hover:text-gold-200">
          {moon ? "How do you find my Moon sign without my birthplace?" : "How do you add up the numbers?"}
        </summary>
        <p className="mt-2 max-w-3xl leading-relaxed text-mist-300">
          {moon
            ? "We use the Moon’s approximate position as seen from the centre of the Earth, with the Lahiri sidereal zodiac. The time in IST fixes the moment. We divide the zodiac into 12 signs of 30° and 27 nakshatras of 13°20′. A full kundli also considers the horizon at your birthplace."
            : "Add the digits of the day for your birth number and all the digits of the full date for your life path. Repeat until there’s one digit left. Some traditions keep 11, 22 and 33. Here they reduce to 2, 4 and 6."}
        </p>
      </details>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
        <div>
          <h2 className="display-sm text-2xl text-mist-50">
            {moon ? "Explore the rest of your kundli" : "What about the letters in your name?"}
          </h2>
          <p className="mt-2 text-sm text-mist-300">One-to-one online sessions from {rupees(rates[0].price)} for 30 minutes.</p>
        </div>
        <Link href={moon ? "/book?s=kundli-reading" : "/book?s=numerology"} className="btn btn-ghost max-sm:px-4 max-sm:text-sm">
          {moon ? "Book a kundli reading" : "Book a numerology session"} <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

function Result({ reading }: { reading: Reading }) {
  if ("birth" in reading) {
    return (
      <div className="space-y-6 divide-y divide-white/10">
        {([reading.birth, reading.path]).map((number, i) => (
          <div key={i} className="last:pt-6">
            <h3 className="eyebrow">{i === 0 ? "Birth number" : "Life path number"}</h3>
            <p className="display-sm mt-2 flex items-center gap-3 text-2xl text-mist-50">
              <span className="text-5xl text-gold-200">{number.value}</span> {number.theme}
            </p>
            <p className="mt-2 text-sm tabular-nums text-mist-300">{number.steps}</p>
            <p className="mt-3 text-mist-100">{i === 0 ? number.day : number.path}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <h3 className="eyebrow">Moon sign · Rashi</h3>
      <p className="display-sm mt-2 text-3xl text-gold-200">
        {reading.sign.en} <span lang="hi" className="ml-1 text-xl text-mist-200">{reading.sign.hi}</span>
      </p>
      <p className="mt-2 text-sm text-mist-300">About {reading.position} into {reading.sign.en}</p>
      <h3 className="eyebrow mt-6">Nakshatra</h3>
      <p className="display-sm mt-2 text-3xl text-gold-200">
        {reading.star.en} <span lang="hi" className="ml-1 text-xl text-mist-200">{reading.star.hi}</span>
      </p>
      <div className="mt-6 border-t border-white/10 pt-5">
        <h3 className="text-sm font-bold text-mist-300">A question for {reading.sign.en}</h3>
        <p className="mt-2 text-mist-50">{reading.prompt}</p>
        <p className="mt-4 text-sm leading-relaxed text-mist-300">
          These positions are approximate. Near a boundary, a few minutes can change your sign or nakshatra.
        </p>
      </div>
    </>
  );
}
