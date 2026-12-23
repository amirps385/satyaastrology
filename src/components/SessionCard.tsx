import { ArrowUpRight, MessageCircle, Phone, Video } from "lucide-react";
import Link from "next/link";
import { rates, rupees, type Mode, type Session } from "@/lib/content";

const modeIcon: Record<Mode, typeof Video> = { video: Video, voice: Phone, chat: MessageCircle };
const modeName: Record<Mode, string> = { video: "Video", voice: "Voice", chat: "Chat" };

/** The price and the usual ways to meet, said once per group on a phone instead of on every card. */
export function GroupPrice({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm text-mist-300 sm:hidden ${className}`}>
      {rates.map((rate, i) => (
        <span key={rate.minutes}>
          {i > 0 && " · "}
          {rate.minutes} min <strong className="text-gold-200">{rupees(rate.price)}</strong>
        </span>
      ))}
      . By video, voice or chat, unless a session says otherwise.
    </p>
  );
}

/**
 * One session: what it is for, how it can be held and what it costs. The whole card is the link.
 * On a phone the card is short: the price and the usual ways to meet stand above the list (see GroupPrice).
 */
export function SessionCard({ session, practitioner }: { session: Session; practitioner?: string }) {
  const href = `/book?s=${session.slug}${practitioner ? `&p=${practitioner}` : ""}`;
  const everyWay = session.modes.length === 3;
  return (
    <article className="glass group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] p-5 pr-16 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-300/40 sm:rounded-[1.5rem] sm:p-6">
      <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-aura-violet/15 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
      <h3 className="display-sm text-[1.25rem] font-normal leading-tight text-mist-50 sm:text-[1.4rem]">
        <Link
          href={href}
          aria-label={`Book ${session.name}`}
          className="outline-none after:absolute after:inset-0 after:z-10 after:rounded-[inherit] focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-gold-300"
        >
          {session.name}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-mist-300 sm:mt-3">{session.description}</p>

      <ul className={`mt-3 flex-wrap gap-1.5 sm:mt-5 sm:flex ${everyWay ? "hidden" : "flex"}`} aria-label="How this session can be held">
        {session.modes.map((mode) => {
          const Icon = modeIcon[mode];
          return (
            <li key={mode} className="chip">
              <Icon className="h-3.5 w-3.5 text-aura-cyan" />
              {modeName[mode]}
              {session.modes.length === 1 && " only"}
            </li>
          );
        })}
      </ul>

      <dl className="mt-auto hidden gap-5 pt-7 sm:flex">
        {rates.map((rate) => (
          <div key={rate.minutes}>
            <dt className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-mist-400">{rate.minutes} min</dt>
            <dd className="display-sm mt-0.5 text-xl text-gold-200">{rupees(rate.price)}</dd>
          </div>
        ))}
      </dl>

      <span
        aria-hidden
        className="absolute right-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-white/5 text-mist-50 transition-all duration-300 group-hover:border-gold-300 group-hover:bg-gold-300 group-hover:text-ink-900 sm:bottom-6 sm:right-6 sm:top-auto sm:h-11 sm:w-11 sm:translate-y-0"
      >
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </article>
  );
}
