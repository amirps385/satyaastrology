"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Mic, MicOff, NotebookPen, PhoneOff, RefreshCw, Send, Share2, Video, VideoOff } from "lucide-react";
import { useState } from "react";
import { KundliChart, type ChartHouse } from "../KundliChart";
import { PreviewNote } from "../SignInForm";

/*
 * Everything on this screen is invented, to show the layout.
 * The chart is NOT calculated. In the finished site it comes from the chart provider for the client's birth details.
 */

// Ascendant in Libra (sign 7). House n holds sign ((7 + n - 2) % 12) + 1.
const d1: ChartHouse[] = [
  { sign: 7, planets: [] },
  { sign: 8, planets: [] },
  { sign: 9, planets: ["Sa(R)"] },
  { sign: 10, planets: ["Ra"] },
  { sign: 11, planets: [] },
  { sign: 12, planets: [] },
  { sign: 1, planets: ["Mo", "Ma"] },
  { sign: 2, planets: [] },
  { sign: 3, planets: [] },
  { sign: 4, planets: ["Su", "Ve", "Ju", "Ke"] },
  { sign: 5, planets: ["Me"] },
  { sign: 6, planets: [] },
];

const d9: ChartHouse[] = [
  { sign: 7, planets: ["Ve"] },
  { sign: 8, planets: [] },
  { sign: 9, planets: ["Su"] },
  { sign: 10, planets: [] },
  { sign: 11, planets: ["Ju", "Ra"] },
  { sign: 12, planets: [] },
  { sign: 1, planets: ["Ma"] },
  { sign: 2, planets: ["Sa(R)"] },
  { sign: 3, planets: [] },
  { sign: 4, planets: ["Mo"] },
  { sign: 5, planets: ["Ke"] },
  { sign: 6, planets: ["Me"] },
];

const planets = [
  ["Ascendant", "Libra", "2°10′", "1", "Chitra, 3", ""],
  ["Sun", "Cancer", "27°31′", "10", "Ashlesha, 4", ""],
  ["Moon", "Aries", "12°04′", "7", "Ashwini, 4", ""],
  ["Mars", "Aries", "26°18′", "7", "Bharani, 4", ""],
  ["Mercury", "Leo", "16°42′", "11", "Purva Phalguni, 2", ""],
  ["Jupiter", "Cancer", "5°09′", "10", "Pushya, 1", ""],
  ["Venus", "Cancer", "7°26′", "10", "Pushya, 2", ""],
  ["Saturn", "Sagittarius", "26°03′", "3", "Purva Ashadha, 4", "Retrograde"],
  ["Rahu", "Capricorn", "12°30′", "4", "Shravana, 1", "Retrograde"],
  ["Ketu", "Cancer", "12°30′", "10", "Pushya, 3", "Retrograde"],
];

const periods = [
  { level: "Major period", lord: "Moon", from: "April 2017", to: "April 2027", now: true },
  { level: "Sub-period", lord: "Sun", from: "October 2026", to: "April 2027", now: true },
  { level: "Next major period", lord: "Mars", from: "April 2027", to: "April 2034", now: false },
];

const tabs = ["Birth chart", "Navamsa", "Planets", "Periods", "My notes"] as const;
type Tab = (typeof tabs)[number];

export function SessionRoom() {
  const [tab, setTab] = useState<Tab>("Birth chart");
  const [mic, setMic] = useState(true);
  const [camera, setCamera] = useState(true);
  const [callNote, setCallNote] = useState("");
  const [notesNote, setNotesNote] = useState("");
  const [notes, setNotes] = useState("Asked about a change of job this year. Wants to know about timing.");

  return (
    <div className="mx-auto max-w-7xl px-5 pb-6 pt-8 sm:px-8">
      {/* what this screen is */}
      <div className="mb-6 rounded-2xl border border-gold-300/30 bg-gold-300/10 px-5 py-4 text-sm leading-relaxed text-gold-100">
        <strong className="text-gold-200">The astrologer&rsquo;s screen during a session.</strong> The client, the chart and
        every figure here are invented to show the layout. The chart is not calculated.
      </div>

      {/* the appointment */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Today, 4:30 pm · Video</p>
          <h1 className="display mt-2 text-[clamp(1.8rem,4vw,2.8rem)] font-normal text-mist-50">
            Kundli Reading &amp; Astrology <span className="text-mist-400">with</span> Asha
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-emerald-400/15 px-4 py-2 text-sm font-bold text-emerald-300">24:10 left</span>
          <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-mist-200">
            Not recorded
          </span>
        </div>
      </div>

      <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        {/* the call */}
        <div className="space-y-5">
          <div className="edge p-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-[#2a1f73] via-[#1a1450] to-[#0c0a2c]">
              <div className="absolute inset-0 opacity-60 [background:radial-gradient(60%_60%_at_30%_20%,rgba(110,231,245,0.3),transparent_70%),radial-gradient(50%_60%_at_80%_90%,rgba(245,168,232,0.28),transparent_70%)]" />
              <div className="absolute inset-0 grid place-items-center">
                <div className="relative grid h-24 w-24 place-items-center sm:h-32 sm:w-32">
                  <span className="absolute inset-0 animate-breathe rounded-full bg-gradient-to-br from-aura-cyan/70 to-aura-violet/70 blur-md" />
                  <span className="absolute inset-1 rounded-full bg-ink-800" />
                  <span className="display relative text-4xl text-mist-50 sm:text-5xl">A</span>
                </div>
              </div>
              <p className="absolute bottom-3 left-3 rounded-full bg-black/35 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                Asha
              </p>
              <div className="absolute bottom-3 right-3 grid h-14 w-20 place-items-center rounded-xl border sm:h-24 sm:w-36 border-white/20 bg-gradient-to-br from-[#3b2a8f] to-[#151040] text-xs font-semibold text-mist-200 shadow-2xl">
                {camera ? "You" : "Camera off"}
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 px-1 pb-1 pt-3 sm:gap-3 sm:px-2">
              <div className="flex gap-1.5 sm:gap-2">
                {[
                  { Icon: mic ? Mic : MicOff, label: mic ? "Turn the microphone off" : "Turn the microphone on", off: !mic, press: () => setMic(!mic) },
                  { Icon: camera ? Video : VideoOff, label: camera ? "Turn the camera off" : "Turn the camera on", off: !camera, press: () => setCamera(!camera) },
                  { Icon: MessageCircle, label: "Open the chat", off: false, press: () => setCallNote("In the finished site, the chat opens here beside the call.") },
                  { Icon: RefreshCw, label: "Join the call again", off: false, press: () => setCallNote("In the finished site, this joins the call again after a weak connection.") },
                ].map(({ Icon, label, off, press }) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    title={label}
                    onClick={press}
                    className={`grid h-11 w-11 place-items-center rounded-full transition-colors ${off ? "bg-mist-50 text-ink-900" : "bg-white/10 text-mist-50 hover:bg-white/20"}`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setCallNote("In the finished site, this ends the call for both of you. Your notes stay open.")}
                className="flex items-center gap-2 rounded-full bg-rose-700 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-rose-600 sm:px-5"
              >
                <PhoneOff className="h-4 w-4" /> End
              </button>
            </div>
            <PreviewNote text={callNote} className="mx-1 mb-1 mt-3" />
          </div>

          <div className="glass rounded-3xl p-6">
            <h2 className="eyebrow">What Asha shared for this session</h2>
            <dl className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-mist-400">Born</dt>
                <dd className="font-bold text-mist-50">14 August 1990, 10:35 am</dd>
              </div>
              <div>
                <dt className="text-xs text-mist-400">Time is</dt>
                <dd className="font-bold text-mist-50">Exact</dd>
              </div>
              <div>
                <dt className="text-xs text-mist-400">Place</dt>
                <dd className="font-bold text-mist-50">Jaipur, Rajasthan, India</dd>
              </div>
              <div>
                <dt className="text-xs text-mist-400">Settings</dt>
                <dd className="font-bold text-mist-50">Lahiri, North Indian</dd>
              </div>
            </dl>
            <p className="mt-5 rounded-2xl bg-white/5 p-4 text-sm italic leading-relaxed text-mist-200">
              &ldquo;I am thinking of changing my job this year. Is this a good time?&rdquo;
            </p>
          </div>
        </div>

        {/* the chart and the tools */}
        <div className="edge p-4 sm:p-6">
          <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-full bg-white/5 p-1" role="tablist">
            {tabs.map((name) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={tab === name}
                onClick={() => setTab(name)}
                className={`relative shrink-0 rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
                  tab === name ? "text-ink-900" : "text-mist-300 hover:text-white"
                }`}
              >
                {tab === name && (
                  <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-gold-300" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <span className="relative">{name}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 min-h-[27rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                {(tab === "Birth chart" || tab === "Navamsa") && (
                  <div>
                    <KundliChart
                      houses={tab === "Birth chart" ? d1 : d9}
                      title={tab === "Birth chart" ? "Sample birth chart" : "Sample navamsa chart"}
                      className="mx-auto w-full max-w-[26rem] drop-shadow-[0_0_40px_rgba(167,139,250,0.35)]"
                    />
                    <dl className="mt-5 grid grid-cols-3 gap-3 text-center text-sm">
                      {[
                        ["Ascendant", "Libra"],
                        ["Moon sign", "Aries"],
                        ["Nakshatra", "Ashwini, pada 4"],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-2xl bg-white/5 px-2 py-3">
                          <dt className="text-[0.68rem] font-bold uppercase tracking-wider text-mist-400">{label}</dt>
                          <dd className="mt-1 font-bold text-mist-50">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {tab === "Planets" && (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[30rem] text-left text-sm">
                      <thead>
                        <tr className="text-[0.68rem] uppercase tracking-wider text-mist-400">
                          {["Planet", "Sign", "Degree", "House", "Nakshatra, pada", ""].map((head) => (
                            <th key={head} className="px-3 pb-3 font-bold">
                              {head}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {planets.map((row) => (
                          <tr key={row[0]}>
                            <td className="px-3 py-3 font-bold text-mist-50">{row[0]}</td>
                            <td className="px-3 py-3 text-mist-200">{row[1]}</td>
                            <td className="px-3 py-3 tabular-nums text-mist-200">{row[2]}</td>
                            <td className="px-3 py-3 text-mist-200">{row[3]}</td>
                            <td className="px-3 py-3 text-mist-200">{row[4]}</td>
                            <td className="px-3 py-3 text-xs font-bold text-aura-rose">{row[5]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {tab === "Periods" && (
                  <ul className="space-y-3">
                    {periods.map((p) => (
                      <li
                        key={p.level}
                        className={`flex items-center justify-between gap-4 rounded-2xl border p-5 ${
                          p.now ? "border-gold-300/40 bg-gold-300/10" : "border-white/10 bg-white/[0.03]"
                        }`}
                      >
                        <div>
                          <p className="text-[0.68rem] font-bold uppercase tracking-wider text-mist-400">{p.level}</p>
                          <p className="display-sm mt-1 text-2xl text-mist-50">{p.lord}</p>
                        </div>
                        <p className="text-right text-sm text-mist-200">
                          {p.from}
                          <br />
                          to {p.to}
                        </p>
                      </li>
                    ))}
                    <li className="text-xs text-mist-400">Vimshottari periods. Dates in this preview are examples.</li>
                  </ul>
                )}

                {tab === "My notes" && (
                  <div>
                    <p className="flex items-center gap-2 text-sm text-mist-300">
                      <NotebookPen className="h-4 w-4 text-gold-300" />
                      Only you can read these. The client never sees them.
                    </p>
                    <textarea
                      rows={9}
                      className="field mt-4 resize-none"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setNotesNote("In the finished site, you write a short summary here and choose when Asha sees it.")}>
                        <Share2 className="h-4 w-4" /> Write a summary for Asha
                      </button>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setNotesNote("In the finished site, Asha sees the birth chart on her own screen while you talk.")}>
                        <Send className="h-4 w-4" /> Show the chart to Asha
                      </button>
                    </div>
                    <PreviewNote text={notesNote} className="mt-4" />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
