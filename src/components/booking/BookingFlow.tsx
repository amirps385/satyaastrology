"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CircleAlert, LifeBuoy, Lock, MessageCircle, Phone, ShieldCheck, Video, X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  groups,
  notices,
  practitioners,
  rates,
  rupees,
  sessions,
  sessionsFor,
  site,
  type GroupId,
  type Mode,
  type Practitioner,
} from "@/lib/content";
import { Portrait } from "../Portrait";
import { circle, frame, progress, questions, steps, title } from "./top";

const modeIcon: Record<Mode, typeof Video> = { video: Video, voice: Phone, chat: MessageCircle };
const modeName: Record<Mode, string> = { video: "Video", voice: "Voice", chat: "Chat" };
const GAP = 15; // minutes kept free after every session
const NOTICE_HOURS = 12; // bookings close this long before the start

/*
 * The choices so far are kept with this page's own entry in the browser's history. That is why the phone's Back button
 * goes to the step before, and a refresh keeps what was chosen. They never appear in the address.
 * Birth details and the question are personal, so they are not kept anywhere: a refresh clears them.
 * "trail" lists the steps that led here, because a step is skipped when its answer is already known.
 */
type Choices = { person?: string; session?: string; minutes: number; mode?: Mode; day?: string; time?: number };
type Saved = Choices & { trail: number[] };

function readSaved(): Saved | undefined {
  const saved = window.history.state?.booking as Saved | undefined;
  return Array.isArray(saved?.trail) ? saved : undefined;
}
const stepAddress = (step: number) => `/book?step=${step + 1}`;

type Birth = { date: string; time: string; accuracy: "exact" | "approximate" | "unknown"; place: string };

function clock(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

/*
 * Every time on this page is a time in India, whatever the clock on the visitor's own device says.
 * A moment is kept as one number (milliseconds, the same everywhere) and only shown as India time.
 */
const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;
const INDIA_AHEAD = 5.5 * 60 * MINUTE; // India has one time zone and never changes its clocks

const india = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", ...options });
const show = {
  weekday: india({ weekday: "short" }),
  date: india({ day: "numeric" }),
  month: india({ month: "short" }),
  short: india({ weekday: "short", day: "numeric", month: "short" }),
  long: india({ weekday: "long", day: "numeric", month: "long" }),
};

/** Midnight in India at the start of the day that holds this moment. */
function indiaMidnight(moment: number) {
  return Math.floor((moment + INDIA_AHEAD) / DAY) * DAY - INDIA_AHEAD;
}

/** The date in India at this moment, written 2026-12-31. */
const indiaDate = (moment: number) => new Date(moment + INDIA_AHEAD).toISOString().slice(0, 10);

/** Minutes after midnight in India, for a moment. */
function indiaMinutes(moment: number) {
  return Math.round((moment - indiaMidnight(moment)) / MINUTE);
}

// The current time, checked twice a minute, so a time that closes while the page is open stops being offered.
function watchClock(onChange: () => void) {
  const timer = window.setInterval(onChange, 30 * 1000);
  return () => window.clearInterval(timer);
}
const thisMinute = () => Math.floor(Date.now() / MINUTE) * MINUTE;

/** A fixed pattern of "already taken" times, so the preview looks lived in. It is not real data. */
function taken(slug: string, day: number, minute: number) {
  const key = `${slug}-${show.date.format(day)}-${show.month.format(day)}-${minute}`;
  let h = 7;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) % 9973;
  return h % 4 === 0;
}

function Choice({
  on,
  onClick,
  children,
  className = "",
  disabled = false,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={on}
      className={`relative rounded-2xl border transition-all duration-300 ${
        on
          ? "border-gold-300 bg-gold-300/10 shadow-[0_0_0_1px_rgba(247,211,134,0.5),0_18px_40px_-20px_rgba(247,211,134,0.6)]"
          : "border-white/12 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.06]"
      } ${disabled ? "cursor-not-allowed opacity-35 hover:border-white/12 hover:bg-white/[0.03]" : ""} ${className}`}
    >
      {children}
      {on && (
        <span className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-gold-300 text-ink-900">
          <Check className="h-3 w-3" strokeWidth={3} />
        </span>
      )}
    </button>
  );
}

export default function BookingFlow() {
  const query = useSearchParams();

  // What a link can bring along: a person, a session and a length. A session the person does not offer is ignored.
  const linkPerson = practitioners.find((p) => p.slug === query.get("p"));
  const linkSession = sessions.find((s) => s.slug === query.get("s") && (!linkPerson || linkPerson.kinds.includes(s.kind)));

  const [saved] = useState(readSaved);
  const [person, setPerson] = useState<Practitioner | undefined>(
    practitioners.find((p) => p.slug === saved?.person) ?? linkPerson,
  );
  const [sessionSlug, setSessionSlug] = useState<string | undefined>(saved?.session ?? linkSession?.slug);
  const [minutes, setMinutes] = useState<number>(saved?.minutes ?? (query.get("length") === "60" ? 60 : 30));
  const [mode, setMode] = useState<Mode | undefined>(saved?.mode);
  const [dayKey, setDayKey] = useState<string | undefined>(saved?.day);
  const [time, setTime] = useState<number | undefined>(saved?.time);
  const [question, setQuestion] = useState("");
  const [birth, setBirth] = useState<Birth>({ date: "", time: "", accuracy: "exact", place: "" });
  const [share, setShare] = useState(false);
  const [done, setDone] = useState(false);
  const [onlyGroup, setOnlyGroup] = useState<GroupId | undefined>();

  const session = sessions.find((s) => s.slug === sessionSlug);
  const rate = rates.find((r) => r.minutes === minutes) ?? rates[0];

  // Only people who can give the chosen session. If no session is chosen yet, everyone is shown.
  const people = useMemo(
    () => practitioners.filter((p) => !session || p.kinds.includes(session.kind)),
    [session],
  );
  const offered = useMemo(() => (person ? sessionsFor(person) : []), [person]);
  const offeredGroups = groups.filter((group) => offered.some((s) => s.group === group.id));

  const now = useSyncExternalStore(watchClock, thisMinute, thisMinute);

  // Ten days, each one the moment of midnight in India.
  const today = indiaMidnight(now);
  const days = useMemo(() => Array.from({ length: 10 }, (_, i) => today + i * DAY), [today]);

  // Until a day is chosen it is tomorrow, because today's times are usually inside the 12-hour notice.
  const chosenDay = dayKey === undefined ? days[1] : days.find((d) => indiaDate(d) === dayKey);
  const day = chosenDay ?? days[1];
  const slots = useMemo(() => {
    const list: { minute: number; free: boolean }[] = [];
    const closes = now + NOTICE_HOURS * 60 * MINUTE;
    for (let t = 10 * 60; t + minutes <= 22 * 60; t += minutes + GAP) {
      list.push({ minute: t, free: day + t * MINUTE > closes && !taken(person?.slug ?? "", day, t) });
    }
    return list;
  }, [day, minutes, person, now]);

  // A chosen time only counts while its day is still listed and the time is still open.
  const timeOpen = time !== undefined && chosenDay !== undefined && slots.some((slot) => slot.minute === time && slot.free);
  const startsAt = time !== undefined && timeOpen ? day + time * MINUTE : undefined;
  const refundBy = startsAt === undefined ? undefined : startsAt - DAY;
  const refundOpen = refundBy !== undefined && refundBy > now;

  // Birth dates: the site is for adults, so the latest date allowed is 18 years before today in India.
  const thisDay = indiaDate(now);
  const latestBirth = `${Number(thisDay.slice(0, 4)) - 18}${thisDay.slice(4)}`;
  const birthDateError =
    birth.date === ""
      ? ""
      : birth.date < "1900-01-01" || birth.date > thisDay
        ? "Please check the year."
        : birth.date > latestBirth
          ? "Sessions are for adults aged 18 and over."
          : "";

  // What is still missing on each step, in words. An empty text means the step is complete.
  const first = person?.name.split(" ")[0];
  const missing = [
    person ? "" : "Choose who you would like to speak with.",
    session ? "" : "Choose a session.",
    !mode
      ? "Choose video, voice or chat."
      : time === undefined
        ? "Choose a time."
        : timeOpen
          ? ""
          : "That time has just closed. Please choose another.",
    session?.birthDetails && birth.date === ""
      ? "Add the date of birth."
      : session?.birthDetails && birthDateError
        ? birthDateError
        : session?.birthDetails && birth.accuracy !== "unknown" && birth.time === ""
          ? "Add the time of birth, or say you do not know it."
          : session?.birthDetails && birth.place.trim().length < 2
            ? "Add the place of birth."
            : share
              ? ""
              : `Tick the box to share this with ${first}.`,
    "",
  ];

  // The step comes from the address. It can never be ahead of what has been chosen.
  const complete = missing.findIndex((text) => text !== "");
  const furthest = complete === -1 ? steps.length - 1 : complete;
  const asked = Number(query.get("step"));
  const wanted = asked >= 1 && asked <= steps.length ? asked - 1 : linkPerson ? (linkSession ? 2 : 1) : 0;
  const step = Math.min(wanted, furthest);
  const ready = missing[step] === "";

  // Which way the steps slide: forwards or back.
  const [shown, setShown] = useState({ step, direction: 1 });
  if (shown.step !== step) setShown({ step, direction: step > shown.step ? 1 : -1 });
  const direction = shown.direction;

  // Keep the choices with this entry in the browser's history.
  const personSlug = person?.slug;
  useEffect(() => {
    const trail = readSaved()?.trail ?? [];
    const booking: Saved = { person: personSlug, session: sessionSlug, minutes, mode, day: dayKey, time, trail };
    window.history.replaceState({ booking }, "");
  }, [personSlug, sessionSlug, minutes, mode, dayKey, time, step]);

  // A new step starts at its top, and a screen reader hears its title.
  const heading = useRef<HTMLHeadingElement>(null);
  const lastStep = useRef(step);
  useEffect(() => {
    if (lastStep.current === step) return;
    lastStep.current = step;
    window.scrollTo({ top: 0, behavior: "instant" });
    heading.current?.focus({ preventScroll: true });
  }, [step]);

  function goForward() {
    // From a session card the session is already chosen, so choosing the person leads straight to the time.
    const next = step === 0 && session ? 2 : step + 1;
    const trail = [...(readSaved()?.trail ?? []), step];
    const booking: Saved = { person: personSlug, session: sessionSlug, minutes, mode, day: dayKey, time, trail };
    window.history.pushState({ booking }, "", stepAddress(next));
  }

  function goBack(to?: number) {
    const trail = readSaved()?.trail ?? [];
    const target = to ?? trail.at(-1) ?? step - 1;
    const at = trail.lastIndexOf(target);
    // Go back through the history when that step is in it. Otherwise show the step in place of this one.
    if (at >= 0) window.history.go(at - trail.length);
    else window.history.replaceState(window.history.state?.booking ? { booking: window.history.state.booking } : null, "", stepAddress(target));
  }

  function choosePerson(p: Practitioner) {
    setPerson(p);
    if (session && !p.kinds.includes(session.kind)) setSessionSlug(undefined);
    setOnlyGroup(undefined);
    setTime(undefined);
  }

  function chooseSession(slug: string) {
    const next = sessions.find((s) => s.slug === slug);
    setSessionSlug(slug);
    if (next && mode && !next.modes.includes(mode)) setMode(undefined);
  }

  // The preview's "Pay" message: Escape closes it, and the keyboard stays inside it while it is open.
  const dialog = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!done) return;
    const before = document.activeElement as HTMLElement | null;
    const stops = () => [...(dialog.current?.querySelectorAll<HTMLElement>("a[href], button") ?? [])];
    stops().at(-1)?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDone(false);
      if (event.key !== "Tab") return;
      const list = stops();
      const edge = event.shiftKey ? list[0] : list.at(-1);
      if (document.activeElement !== edge) return;
      event.preventDefault();
      (event.shiftKey ? list.at(-1) : list[0])?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      before?.focus();
    };
  }, [done]);

  const price = `${rate.label} · ${rupees(rate.price)}`;
  const soFar = [person?.name, session?.name, startsAt !== undefined ? `${show.short.format(startsAt)}, ${clock(time ?? 0)}` : price]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className={frame}>
      <p className="eyebrow">Book a session</p>
      <h1 ref={heading} tabIndex={-1} className={title}>
        {questions[step]}
      </h1>

      {/* progress */}
      <ol className={progress} aria-label="Steps">
        {steps.map((label, i) => (
          <li key={label} className="flex flex-1 items-center gap-2 sm:gap-3">
            <button
              type="button"
              disabled={i > step}
              onClick={() => i < step && goBack(i)}
              className={`-my-2 flex min-h-11 items-center gap-2 py-2 text-xs font-bold transition-colors sm:text-sm ${
                i === step ? "text-gold-200" : i < step ? "text-mist-100 hover:text-white" : "text-mist-400"
              }`}
              aria-current={i === step ? "step" : undefined}
            >
              <span
                aria-hidden
                className={`${circle} ${
                  i < step
                    ? "border-gold-300 bg-gold-300 text-ink-900"
                    : i === step
                      ? "border-gold-300 text-gold-200 shadow-[0_0_20px_-4px_rgba(247,211,134,0.8)]"
                      : "border-white/15 text-mist-400"
                }`}
              >
                {i < step ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
              </span>
              {/* On a phone there is no room for the names, so there they are only read aloud. */}
              <span className="sr-only sm:not-sr-only">
                {label}
                {i < step && <span className="sr-only">, done</span>}
              </span>
            </button>
            {i < steps.length - 1 && (
              <span className="relative h-px flex-1 bg-white/10" aria-hidden>
                <motion.span
                  className="absolute inset-y-0 left-0 bg-gold-300"
                  initial={false}
                  animate={{ width: i < step ? "100%" : "0%" }}
                  transition={{ duration: 0.5 }}
                />
              </span>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        {/* the step */}
        <div className="min-h-[26rem] min-w-0">
          {/* The step the page opens with is simply there. Only a change of step slides. */}
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={step}
              custom={direction}
              initial={{ opacity: 0, x: direction * 40, filter: "blur(6px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: direction * -40, filter: "blur(6px)" }}
              transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              {step === 0 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {people.map((p) => (
                    <Choice key={p.slug} on={person?.slug === p.slug} onClick={() => choosePerson(p)} className="p-4 text-left">
                      <div className="flex gap-4">
                        <Portrait monogram={p.monogram} tones={p.tones} photo={p.photo} name={p.name} size="xs" width="w-20 sm:w-24" corners="rounded-2xl" className="shrink-0" />
                        <div className="min-w-0 pr-5">
                          <p className="display-sm text-xl text-mist-50">{p.name}</p>
                          <p className="text-xs font-semibold text-gold-200">{p.title}</p>
                          <p className="mt-2 text-xs leading-relaxed text-mist-300">{p.languages.join(", ")}</p>
                          <p className="mt-1 text-xs text-mist-400">{p.hours}</p>
                          {p.sample && (
                            <p className="mt-2 inline-block rounded-full bg-white/10 px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-wider text-mist-300">
                              Sample profile
                            </p>
                          )}
                        </div>
                      </div>
                    </Choice>
                  ))}
                </div>
              )}

              {step === 1 && person && (
                <div>
                  <p className="text-sm text-mist-300">
                    Every session costs {rupees(rates[0].price)} for 30 minutes or {rupees(rates[1].price)} for one hour. You
                    choose the length next.
                  </p>
                  {offeredGroups.length > 1 && (
                    <ul className="no-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" aria-label="Show only">
                      {[{ id: undefined, name: "All" }, ...offeredGroups].map((group) => (
                        <li key={group.name} className="shrink-0">
                          <button
                            type="button"
                            aria-pressed={onlyGroup === group.id}
                            onClick={() => setOnlyGroup(group.id)}
                            className={`rounded-full border px-4 py-2.5 text-sm font-bold transition-colors ${
                              onlyGroup === group.id
                                ? "border-mist-50 bg-mist-50 text-ink-900"
                                : "border-white/15 bg-white/5 text-mist-200 hover:border-white/30"
                            }`}
                          >
                            {group.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  {offeredGroups
                    .filter((group) => !onlyGroup || group.id === onlyGroup)
                    .map((group) => (
                      <div key={group.id} className="mt-8">
                        <h2 className="eyebrow">{group.name}</h2>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          {offered
                            .filter((s) => s.group === group.id)
                            .map((s) => (
                              <Choice key={s.slug} on={sessionSlug === s.slug} onClick={() => chooseSession(s.slug)} className="p-4 pr-10 text-left sm:p-5 sm:pr-10">
                                <p className="font-bold text-mist-50">{s.name}</p>
                                <p className="mt-1 text-xs leading-relaxed text-mist-300 sm:mt-1.5">{s.description}</p>
                              </Choice>
                            ))}
                        </div>
                      </div>
                    ))}
                </div>
              )}

              {step === 2 && session && (
                <div className="space-y-9">
                  <div>
                    <h2 className="eyebrow">How would you like to meet?</h2>
                    <p className="mt-2 text-xs text-mist-400">Video and voice sessions are never recorded.</p>
                    <div className="mt-4 grid grid-cols-3 gap-3">
                      {(["video", "voice", "chat"] as Mode[]).map((m) => {
                        const Icon = modeIcon[m];
                        const allowed = session.modes.includes(m);
                        return (
                          <Choice key={m} on={mode === m} onClick={() => setMode(m)} disabled={!allowed} className="p-5 text-center">
                            <Icon className="mx-auto h-6 w-6 text-aura-cyan" />
                            <p className="mt-3 text-sm font-bold text-mist-50">{modeName[m]}</p>
                            {!allowed && <p className="mt-1 text-[0.68rem] text-mist-400">Not for this session</p>}
                          </Choice>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h2 className="eyebrow">How long?</h2>
                    <div className="mt-4 inline-flex rounded-full border border-white/12 bg-white/[0.04] p-1" role="group" aria-label="Length">
                      {rates.map((r) => (
                        <button
                          key={r.minutes}
                          type="button"
                          onClick={() => {
                            setMinutes(r.minutes);
                            setTime(undefined);
                          }}
                          aria-pressed={minutes === r.minutes}
                          className={`rounded-full px-4 py-2.5 text-sm font-bold transition-all sm:px-5 ${
                            minutes === r.minutes ? "bg-gold-300 text-ink-900" : "text-mist-200 hover:text-white"
                          }`}
                        >
                          {r.label} · {rupees(r.price)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h2 className="eyebrow">Pick a day</h2>
                    <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
                      {days.map((d, i) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => {
                            setDayKey(indiaDate(d));
                            setTime(undefined);
                          }}
                          aria-pressed={day === d}
                          className={`shrink-0 rounded-2xl border px-4 py-3 text-center transition-all ${
                            day === d
                              ? "border-gold-300 bg-gold-300 text-ink-900"
                              : "border-white/12 bg-white/[0.03] text-mist-200 hover:border-white/30"
                          }`}
                        >
                          <span className="block text-[0.68rem] font-bold uppercase tracking-wider opacity-80">
                            {i === 0 ? "Today" : i === 1 ? "Tomorrow" : show.weekday.format(d)}
                          </span>
                          <span className="display-sm block text-xl">{show.date.format(d)}</span>
                          <span className="block text-[0.68rem] opacity-80">{show.month.format(d)}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h2 className="eyebrow">Pick a time</h2>
                    <p className="mt-2 text-xs text-mist-400">
                      Times are shown in Indian Standard Time. Bookings close {NOTICE_HOURS} hours before the start.
                    </p>
                    <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5">
                      {slots.map((slot) => (
                        <button
                          key={slot.minute}
                          type="button"
                          disabled={!slot.free}
                          onClick={() => {
                            setDayKey(indiaDate(day));
                            setTime(slot.minute);
                          }}
                          aria-pressed={time === slot.minute && timeOpen}
                          className={`rounded-xl border px-2 py-3 text-sm font-bold transition-all ${
                            time === slot.minute && timeOpen
                              ? "border-gold-300 bg-gold-300 text-ink-900 shadow-[0_12px_30px_-12px_rgba(247,211,134,0.8)]"
                              : slot.free
                                ? "border-white/12 bg-white/[0.03] text-mist-100 hover:border-gold-300/60 hover:text-gold-200"
                                : "cursor-not-allowed border-transparent bg-white/[0.02] text-mist-500 line-through opacity-70"
                          }`}
                        >
                          {clock(slot.minute)}
                        </button>
                      ))}
                    </div>
                    {slots.every((s) => !s.free) && (
                      <p className="mt-4 text-sm text-mist-300">No times are open on this day. Please choose another day.</p>
                    )}
                  </div>
                </div>
              )}

              {step === 3 && session && person && (
                <div className="space-y-8">
                  {session.birthDetails && (
                    <div className="glass rounded-3xl p-6 sm:p-7">
                      <h2 className="font-bold text-mist-50">Birth details</h2>
                      <p className="mt-1 text-sm text-mist-300">
                        {person.name.split(" ")[0]} needs these to prepare your chart before the session.
                      </p>
                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        <label className="block text-sm font-semibold text-mist-200">
                          Date of birth
                          <input
                            type="date"
                            className="field mt-2"
                            min="1900-01-01"
                            max={latestBirth}
                            value={birth.date}
                            aria-invalid={birthDateError !== ""}
                            aria-describedby={birthDateError ? "birth-date-error" : undefined}
                            onChange={(e) => setBirth({ ...birth, date: e.target.value })}
                          />
                          {birthDateError && (
                            <span id="birth-date-error" className="mt-2 flex gap-1.5 text-xs font-semibold text-gold-200">
                              <CircleAlert className="h-4 w-4 shrink-0" /> {birthDateError}
                            </span>
                          )}
                        </label>
                        <label className="block text-sm font-semibold text-mist-200">
                          Time of birth
                          <input
                            type="time"
                            className="field mt-2 disabled:opacity-40"
                            value={birth.time}
                            disabled={birth.accuracy === "unknown"}
                            onChange={(e) => setBirth({ ...birth, time: e.target.value })}
                          />
                        </label>
                      </div>
                      <fieldset className="mt-4">
                        <legend className="text-sm font-semibold text-mist-200">How sure are you of the time?</legend>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {(
                            [
                              ["exact", "Exact"],
                              ["approximate", "About right"],
                              ["unknown", "I do not know it"],
                            ] as const
                          ).map(([value, label]) => (
                            <button
                              key={value}
                              type="button"
                              aria-pressed={birth.accuracy === value}
                              onClick={() => setBirth({ ...birth, accuracy: value })}
                              className={`rounded-full border px-4 py-2 text-sm font-bold transition-all ${
                                birth.accuracy === value
                                  ? "border-gold-300 bg-gold-300 text-ink-900"
                                  : "border-white/15 bg-white/5 text-mist-200 hover:border-white/30"
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                        {birth.accuracy === "unknown" && (
                          <p className="mt-3 flex gap-2 text-xs leading-relaxed text-gold-100">
                            <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                            Without a birth time, the chart cannot show the ascendant, the houses or exact periods. Your
                            practitioner will explain what can still be read.
                          </p>
                        )}
                      </fieldset>
                      <label className="mt-4 block text-sm font-semibold text-mist-200">
                        Place of birth
                        <input
                          type="text"
                          className="field mt-2"
                          placeholder="City, state, country"
                          value={birth.place}
                          onChange={(e) => setBirth({ ...birth, place: e.target.value })}
                        />
                      </label>
                    </div>
                  )}

                  <div className="glass rounded-3xl p-6 sm:p-7">
                    <label className="block font-bold text-mist-50" htmlFor="question">
                      What would you like guidance on?
                    </label>
                    <p className="mt-1 text-sm text-mist-300">
                      You can leave this empty. Please do not write medical details here. This session is not medical or
                      psychological care.
                    </p>
                    <textarea
                      id="question"
                      rows={4}
                      maxLength={600}
                      className="field mt-4 resize-none"
                      placeholder="In your own words"
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                    />
                    {session.upload && (
                      <p className="mt-3 text-xs text-mist-400">
                        {session.upload}: you will be able to add these here once sign-in is connected.
                      </p>
                    )}
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/12 bg-white/[0.03] p-5 text-sm text-mist-200">
                    <input
                      type="checkbox"
                      checked={share}
                      onChange={(e) => setShare(e.target.checked)}
                      className="mt-0.5 h-5 w-5 shrink-0 accent-[#f7d386]"
                    />
                    <span>
                      Share these details with <strong className="text-white">{person.name}</strong> for this session. No
                      other practitioner can see them.
                    </span>
                  </label>

                  <p className="flex items-start gap-3 text-sm text-mist-300">
                    <LifeBuoy className="mt-0.5 h-4 w-4 shrink-0 text-aura-rose" />
                    <span>
                      If you are in distress or thinking of harming yourself, call{" "}
                      <a href={site.helpline.href} className="whitespace-nowrap font-bold text-white underline underline-offset-4">
                        Tele-MANAS on 14416
                      </a>
                      , free, 24 hours.
                    </span>
                  </p>
                </div>
              )}

              {step === 4 && session && person && startsAt !== undefined && mode && (
                <div className="space-y-6">
                  <div className="edge p-6 sm:p-8">
                    <dl className="divide-y divide-white/10 text-sm">
                      {[
                        ["With", person.name],
                        ["Session", session.name],
                        ["Length", rate.label],
                        ["How", modeName[mode]],
                        ["When", `${show.long.format(startsAt)}, ${clock(time ?? 0)} IST`],
                      ].map(([label, value]) => (
                        <div key={label} className="flex justify-between gap-6 py-3.5">
                          <dt className="text-mist-400">{label}</dt>
                          <dd className="text-right font-bold text-mist-50">{value}</dd>
                        </div>
                      ))}
                      <div className="flex items-end justify-between gap-6 pt-5">
                        <dt className="text-mist-200">Total to pay</dt>
                        <dd className="display text-4xl text-gold">{rupees(rate.price)}</dd>
                      </div>
                    </dl>
                    <p className="mt-2 text-right text-xs text-mist-400">Nothing is added at payment.</p>
                  </div>

                  <div className="glass rounded-3xl p-6 text-sm leading-relaxed text-mist-200">
                    <h2 className="font-bold text-mist-50">Cancelling</h2>
                    {refundOpen && refundBy !== undefined ? (
                      <p className="mt-2">
                        Full refund if you cancel before{" "}
                        <strong className="text-white">
                          {show.long.format(refundBy)}, {clock(indiaMinutes(refundBy))} IST
                        </strong>
                        . After that you can move the session once, at no extra cost.
                      </p>
                    ) : (
                      <p className="mt-2">
                        This session starts within 24 hours, so it cannot be refunded if you cancel. You can move it once, at
                        no extra cost.
                      </p>
                    )}
                    <p className="mt-2 text-mist-300">If we have to cancel, you choose a full refund or a new time.</p>
                  </div>

                  <p className="text-xs leading-relaxed text-mist-400">
                    {notices.medical} {notices.practice} {notices.adults}
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Back and next. The bar stays at the bottom of the screen, however long the list above it is. */}
          <div className="sticky bottom-3 z-30 mt-10 flex items-center gap-3 rounded-[1.4rem] border border-white/15 bg-ink-800/95 p-2.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:gap-4 sm:p-3">
            {step > 0 && (
              <button type="button" onClick={() => goBack()} aria-label="Back to the step before" className="btn btn-ghost !px-4">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Back</span>
              </button>
            )}
            <p role="status" className="min-w-0 flex-1 pl-1.5 text-[0.8rem] leading-snug sm:text-sm">
              {ready ? (
                <span className="line-clamp-2 text-mist-200">{step === 4 ? "Nothing is added at payment." : soFar}</span>
              ) : (
                <span className="font-semibold text-gold-100">{missing[step]}</span>
              )}
            </p>
            {step < 4 ? (
              <button type="button" disabled={!ready} onClick={goForward} className={`btn shrink-0 ${ready ? "btn-gold" : "btn-off"}`}>
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button type="button" onClick={() => setDone(true)} className="btn btn-gold shrink-0">
                <Lock className="h-4 w-4" />
                Pay {rupees(rate.price)}
              </button>
            )}
          </div>
        </div>

        {/* what has been chosen so far */}
        {/* On a phone the bar at the bottom does this work, and the last step lists everything. */}
        <aside className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
          <div className="glass rounded-[1.75rem] p-6">
            <h2 className="eyebrow">Your booking</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <p className="text-xs text-mist-400">With</p>
                <p className="font-bold text-mist-50">{person?.name ?? "Not chosen yet"}</p>
              </li>
              <li>
                <p className="text-xs text-mist-400">Session</p>
                <p className="font-bold text-mist-50">{session?.name ?? "Not chosen yet"}</p>
              </li>
              <li>
                <p className="text-xs text-mist-400">When</p>
                <p className="font-bold text-mist-50">
                  {startsAt !== undefined ? `${show.short.format(startsAt)}, ${clock(time ?? 0)}` : "Not chosen yet"}
                  {mode ? ` · ${modeName[mode]}` : ""}
                </p>
              </li>
            </ul>
            <div className="hairline my-5" />
            <div className="flex items-end justify-between">
              <p className="text-sm text-mist-300">{rate.label}</p>
              <p className="display text-3xl text-gold">{rupees(rate.price)}</p>
            </div>
            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-mist-400">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
              You see the full price before you pay. Video and voice sessions are never recorded.
            </p>
          </div>
        </aside>
      </div>

      {/* what happens at "Pay" in this preview */}
      <AnimatePresence>
        {done && (
          <motion.div
            ref={dialog}
            onClick={(event) => event.target === event.currentTarget && setDone(false)}
            className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-ink-950/80 p-5 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="edge edge-gold relative w-full max-w-md p-8 text-center"
            >
              <button
                type="button"
                onClick={() => setDone(false)}
                aria-label="Close"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/10 text-mist-100"
              >
                <X className="h-4 w-4" />
              </button>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 300, damping: 14 }}
                className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold-300 text-ink-900 shadow-[0_0_50px_rgba(247,211,134,0.7)]"
              >
                <Check className="h-8 w-8" strokeWidth={3} />
              </motion.span>
              <h2 id="preview-title" className="display mt-6 text-3xl text-mist-50">
                This is where you would pay.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-mist-300">
                This is a design preview, so no payment was taken and nothing was booked. In the finished site, Razorpay
                opens here, and your confirmation arrives by email.
              </p>
              <Link href="/" className="btn btn-gold mt-7 w-full">
                Back to the home page
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
