"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { kinds, practitioners, rates, rupees, sessionsFor, type KindId } from "@/lib/content";
import { ScriptIcon } from "./icons";
import { Portrait } from "./Portrait";
import { TiltCard } from "./TiltCard";

/** The list of people, with a filter for the kind of practitioner. The filter lives in the address bar. */
export function PractitionerDirectory() {
  const params = useSearchParams();
  const wanted = params.get("kind") as KindId | null;
  return <DirectoryList active={kinds.some((k) => k.id === wanted) ? wanted : null} />;
}

/**
 * The list itself. The page arrives with everyone in it, so a slow phone does not have to wait for the script to see
 * who is there. That is why the first list does not move: only a change of filter does.
 */
export function DirectoryList({ active }: { active: KindId | null }) {
  const people = practitioners.filter((p) => !active || p.kinds.includes(active));

  return (
    <div>
      <ul className="flex flex-wrap gap-2" aria-label="Kind of practitioner">
        {[{ id: null, name: "Everyone" }, ...kinds].map((kind) => {
          const on = kind.id === active;
          return (
            <li key={kind.id ?? "all"}>
              <Link
                href={kind.id ? `/practitioners?kind=${kind.id}` : "/practitioners"}
                scroll={false}
                aria-current={on ? "true" : undefined}
                className={`block rounded-full border px-4 py-2.5 text-sm font-bold transition-all ${
                  on
                    ? "border-gold-300 bg-gold-300 text-ink-900 shadow-[0_10px_30px_-10px_rgba(247,211,134,0.7)]"
                    : "border-white/15 bg-white/5 text-mist-200 hover:border-white/30 hover:text-white"
                }`}
              >
                {kind.name}
              </Link>
            </li>
          );
        })}
      </ul>

      <motion.ul layout className="mt-10 grid gap-6 lg:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {people.map((person) => {
            const offered = sessionsFor(person);
            return (
              <motion.li
                key={person.slug}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
              >
                <TiltCard max={5} className="h-full">
                  {/* On a phone the picture stands beside the name and the rest runs under both, so a card fits one screen. */}
                  <article className="edge preserve-3d grid h-full grid-cols-[6rem_minmax(0,1fr)] gap-x-4 p-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:grid-rows-[auto_1fr] sm:gap-x-6 sm:p-5">
                    <Link href={`/practitioners/${person.slug}`} tabIndex={-1} aria-hidden className="z-lift-1 sm:row-span-2">
                      <Portrait monogram={person.monogram} tones={person.tones} photo={person.photo} name={person.name} size="sm" corners="rounded-2xl sm:rounded-[1.75rem]" />
                    </Link>

                    <div className="z-lift-1 self-center sm:self-start sm:pt-2">
                      <h2 className="display-sm text-[1.6rem] font-normal leading-tight text-mist-50 sm:text-[1.75rem]">
                        <Link href={`/practitioners/${person.slug}`} className="underline-offset-4 hover:underline">
                          {person.name}
                        </Link>
                      </h2>
                      <p className="mt-1 text-sm font-semibold text-gold-200">{person.title}</p>
                      {person.sample && (
                        <p className="mt-2 inline-block rounded-full bg-white/10 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-mist-200">
                          Sample profile
                        </p>
                      )}
                    </div>

                    <div className="z-lift-1 col-span-2 flex flex-col pt-4 sm:col-span-1 sm:col-start-2 sm:pb-1 sm:pr-1 sm:pt-0">
                      <p className="text-sm leading-relaxed text-mist-300 sm:mt-3">{person.about}</p>

                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {person.specialities.map((item) => (
                          <li key={item} className="chip">
                            {item}
                          </li>
                        ))}
                      </ul>

                      <dl className="mt-4 space-y-2 text-[0.82rem] text-mist-300">
                        <div className="flex items-start gap-2.5">
                          <ScriptIcon className="mt-0.5 h-4 w-4 shrink-0 text-aura-rose" />
                          <dd>{person.languages.join(", ")}</dd>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-aura-cyan" />
                          <dd>
                            {person.hours} · about {person.years} years of practice
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                        <p className="text-sm text-mist-300">
                          <span className="font-bold text-mist-50">{offered.length} sessions</span> · from{" "}
                          <span className="font-bold text-gold-200">{rupees(rates[0].price)}</span>
                        </p>
                        <div className="flex gap-2">
                          <Link href={`/practitioners/${person.slug}`} className="btn btn-ghost btn-sm">
                            Profile
                          </Link>
                          <Link href={`/book?p=${person.slug}`} className="btn btn-gold btn-sm">
                            Book
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
