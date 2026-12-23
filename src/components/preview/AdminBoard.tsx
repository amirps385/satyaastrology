"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Check, IndianRupee, LayoutDashboard, Receipt, Settings, UserCheck, Users, Wallet } from "lucide-react";
import { useState } from "react";
import { groups, rupees } from "@/lib/content";

/* Everything here is invented, to show how the admin area will look. */

const menu = [
  { Icon: LayoutDashboard, label: "Overview" },
  { Icon: CalendarDays, label: "Bookings" },
  { Icon: Users, label: "Practitioners" },
  { Icon: IndianRupee, label: "Rate chart" },
  { Icon: Wallet, label: "Payouts" },
  { Icon: Receipt, label: "Refunds" },
  { Icon: Settings, label: "Settings" },
];

const today = [
  { time: "10:00 am", client: "Asha", session: "Kundli Reading & Astrology", who: "Satya Bhavna", mode: "Video", price: 500 },
  { time: "11:15 am", client: "Bala", session: "Reiki Healing", who: "Meera (sample)", mode: "Voice", price: 1000 },
  { time: "1:00 pm", client: "Chitra", session: "Meditation & Mindfulness", who: "Kabir (sample)", mode: "Video", price: 500 },
  { time: "4:30 pm", client: "Dev", session: "Relationship & Love Guidance", who: "Satya Bhavna", mode: "Chat", price: 1000 },
];

const checks = ["Identity", "Training or teacher", "Years of practice", "Sample session with Satya"];
const applicants = [
  { name: "Sample applicant 1", kind: "Astrologer", done: 2 },
  { name: "Sample applicant 2", kind: "Meditation teacher", done: 4 },
];

export function AdminBoard() {
  const [prices, setPrices] = useState<Record<string, { 30: number; 60: number }>>(
    Object.fromEntries(groups.map((g) => [g.id, { 30: 500, 60: 1000 }])),
  );
  const [saved, setSaved] = useState(false);
  const [approved, setApproved] = useState<string[]>([]);
  const [opened, setOpened] = useState<string | undefined>();

  function change(group: string, minutes: 30 | 60, value: string) {
    const amount = Math.max(0, Math.min(99999, Number(value.replace(/\D/g, "")) || 0));
    setPrices((current) => ({ ...current, [group]: { ...current[group], [minutes]: amount } }));
    setSaved(false);
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pb-6 pt-8 sm:px-8">
      <div className="mb-6 rounded-2xl border border-gold-300/30 bg-gold-300/10 px-5 py-4 text-sm leading-relaxed text-gold-100">
        <strong className="text-gold-200">Satya&rsquo;s admin area.</strong> The names, bookings and figures are invented to
        show the layout. Nothing here is saved.
      </div>

      <div className="grid gap-6 lg:grid-cols-[15rem_1fr]">
        {/* menu */}
        <aside className="glass h-fit rounded-[1.5rem] p-3">
          <ul tabIndex={0} aria-label="Admin menu, drawn to show its layout" className="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col">
            {menu.map(({ Icon, label }) => (
              <li key={label} className="shrink-0">
                <span
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold ${
                    label === "Rate chart" ? "bg-gold-300 text-ink-900" : "text-mist-200"
                  }`}
                >
                  <Icon className="h-4 w-4" /> {label}
                </span>
              </li>
            ))}
          </ul>
          <p className="px-4 pb-2 pt-3 text-xs leading-relaxed text-mist-400">Only the rate chart is drawn in this preview.</p>
        </aside>

        <div className="space-y-6">
          {/* today in numbers */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              ["Sessions today", "4"],
              ["Booked this week", "31"],
              ["Taken this week", rupees(24500)],
              ["Waiting for a check", "2"],
            ].map(([label, value], i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.07 * i, duration: 0.5 }}
                className="glass rounded-3xl p-5"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-mist-400">{label}</p>
                <p className="display mt-2 text-4xl text-mist-50">{value}</p>
              </motion.div>
            ))}
          </div>

          {/* the rate chart */}
          <section className="edge p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Rate chart</p>
                <h1 className="display mt-2 text-3xl font-normal text-mist-50">The price of each kind of session</h1>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-mist-300">
                  Type a new price and save. It applies to new bookings only. A booking already made keeps the price the
                  client saw.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSaved(true)}
                className="btn btn-gold"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {saved ? (
                    <motion.span key="saved" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                      <Check className="h-4 w-4" strokeWidth={3} /> Saved in this preview
                    </motion.span>
                  ) : (
                    <motion.span key="save" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      Save prices
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>

            <div className="mt-7">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[0.7rem] uppercase tracking-wider text-mist-400">
                    <th className="pb-3 pr-3 font-bold sm:pr-4">Category</th>
                    <th className="w-[5.75rem] pb-3 pr-2 font-bold sm:w-44 sm:pr-4">30 minutes</th>
                    <th className="w-[5.25rem] pb-3 font-bold sm:w-44">One hour</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {groups.map((group) => (
                    <tr key={group.id}>
                      <th scope="row" className="py-4 pr-3 text-sm font-bold leading-snug text-mist-50 sm:pr-4 sm:text-base">
                        {group.name}
                      </th>
                      {([30, 60] as const).map((minutes) => (
                        <td key={minutes} className={`py-3 ${minutes === 30 ? "pr-2 sm:pr-4" : ""}`}>
                          <label className="relative block max-w-[9rem]">
                            <span className="sr-only">
                              {group.name}, {minutes} minutes
                            </span>
                            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-bold text-gold-200 sm:left-4">₹</span>
                            <input
                              inputMode="numeric"
                              className="field pl-7 pr-2 font-bold tabular-nums sm:pl-9 sm:pr-4"
                              value={prices[group.id][minutes]}
                              onChange={(e) => change(group.id, minutes, e.target.value)}
                            />
                          </label>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
            {/* today's sessions */}
            <section className="glass rounded-[1.75rem] p-6">
              <h2 className="eyebrow">Today</h2>
              <ul className="mt-4 divide-y divide-white/10">
                {today.map((row) => (
                  <li key={row.time} className="flex flex-wrap items-center justify-between gap-3 py-3.5 text-sm">
                    <div className="flex items-center gap-4">
                      <span className="w-20 shrink-0 font-bold tabular-nums text-gold-200">{row.time}</span>
                      <span>
                        <span className="block font-bold text-mist-50">
                          {row.client} · {row.session}
                        </span>
                        <span className="text-xs text-mist-400">
                          with {row.who} · {row.mode}
                        </span>
                      </span>
                    </div>
                    <span className="font-bold tabular-nums text-mist-100">{rupees(row.price)}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* people waiting to be checked */}
            <section className="glass rounded-[1.75rem] p-6">
              <h2 className="eyebrow">Practitioners waiting for your check</h2>
              <ul className="mt-4 space-y-3">
                {applicants.map((person) => (
                  <li key={person.name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-start gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-aura-cyan">
                        <UserCheck className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-mist-50">{person.name}</p>
                        <p className="text-xs text-mist-400">
                          {person.kind} · {person.done} of {checks.length} checks done
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        disabled={person.done < checks.length}
                        aria-pressed={approved.includes(person.name)}
                        onClick={() =>
                          setApproved((list) =>
                            list.includes(person.name) ? list.filter((n) => n !== person.name) : [...list, person.name],
                          )
                        }
                        className="btn btn-gold btn-sm flex-1 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {approved.includes(person.name) ? "Approved" : "Approve"}
                      </button>
                      <button
                        type="button"
                        aria-expanded={opened === person.name}
                        onClick={() => setOpened(opened === person.name ? undefined : person.name)}
                        className="btn btn-ghost btn-sm flex-1"
                      >
                        {opened === person.name ? "Close" : "Open"}
                      </button>
                    </div>
                    {opened === person.name && (
                      <ul className="mt-3 space-y-2 border-t border-white/10 pt-3 text-xs text-mist-300">
                        {checks.map((check, i) => (
                          <li key={check} className="flex items-center gap-2">
                            <span className={`grid h-4 w-4 place-items-center rounded-full ${i < person.done ? "bg-emerald-300 text-ink-900" : "border border-white/25"}`}>
                              {i < person.done && <Check className="h-2.5 w-2.5" strokeWidth={4} />}
                            </span>
                            {check}
                            <span className="ml-auto text-mist-400">{i < person.done ? "Done" : "Still to do"}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
