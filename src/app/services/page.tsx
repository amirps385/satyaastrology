import { Info } from "lucide-react";
import type { Metadata } from "next";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { PageHeader } from "@/components/PageHeader";
import { GroupPrice, SessionCard } from "@/components/SessionCard";
import { groups, notices, rates, rupees, sessions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sessions and prices",
  description: "Every session is one-to-one and online. A session costs ₹500 for 30 minutes or ₹1,000 for one hour.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Sessions and prices" title={
          <>
            Every session is <span className="whitespace-nowrap">one-to-one</span>, online and shaped around you.
          </>
        }>
        A session costs {rupees(rates[0].price)} for 30 minutes or {rupees(rates[1].price)} for one hour, and nothing is
        added at payment.
      </PageHeader>

      {/* a row of doors to each group, which stays in view while you read */}
      <nav className="sticky top-16 sm:top-20 z-30 border-y border-white/10 bg-ink-950/75 backdrop-blur-xl" aria-label="Session groups">
        <ul className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 sm:px-8">
          {groups.map((group) => (
            <li key={group.id} className="shrink-0">
              <a
                href={`#${group.id}`}
                className="block rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-bold text-mist-200 transition-colors hover:border-gold-300/60 hover:text-gold-200"
              >
                {group.name}
                <span className="ml-2 text-mist-400">{sessions.filter((s) => s.group === group.id).length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {groups.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-10 pt-16 lg:pt-20">
            <Reveal>
              <h2 className="display text-[clamp(1.9rem,4vw,3rem)] font-normal text-mist-50">{group.name}</h2>
              <p className="mt-3 max-w-2xl text-mist-300">{group.blurb}</p>
              <GroupPrice className="mt-3" />
            </Reveal>

            <Stagger className="mt-6 grid gap-3 sm:mt-9 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3" gap={0.05}>
              {sessions
                .filter((s) => s.group === group.id)
                .map((session) => (
                  <StaggerItem key={session.slug} className="h-full">
                    <SessionCard session={session} />
                  </StaggerItem>
                ))}
            </Stagger>

            {group.spiritualNote && (
              <p className="mt-6 flex items-start gap-3 text-sm text-mist-400">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-aura-violet" />
                {notices.healing}
              </p>
            )}
          </section>
        ))}

        <section className="pt-16 lg:pt-20">
          <Reveal className="rounded-[1.75rem] border border-dashed border-white/15 bg-white/[0.02] p-7 sm:p-10">
            <p className="eyebrow">Not available yet</p>
            <h2 className="display mt-4 text-[clamp(1.7rem,3.4vw,2.5rem)] font-normal text-mist-50">Counselling by psychologists</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-mist-300">
              {notices.counselling} In distress, call Tele-MANAS on 14416.
            </p>
          </Reveal>
        </section>

        <p className="mt-12 max-w-4xl text-sm leading-relaxed text-mist-400">
          {notices.medical} {notices.practice} {notices.adults}
        </p>
      </div>
    </>
  );
}
