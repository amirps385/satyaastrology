import { ArrowRight, BadgeCheck, Clock, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScriptIcon } from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Portrait } from "@/components/Portrait";
import { GroupPrice, SessionCard } from "@/components/SessionCard";
import { bio, groups, practitioners, rates, rupees, sessionsFor } from "@/lib/content";

// Every profile is built ahead of time from the list in content.ts, and nothing is fetched when one opens,
// so this page is allowed to arrive whole instead of showing a loading placeholder first.
export const instant = false;

export function generateStaticParams() {
  return practitioners.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/practitioners/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const person = practitioners.find((p) => p.slug === slug);
  return {
    title: person ? `${person.name}, ${person.title}` : "Practitioner",
    description: person?.about,
  };
}

export default async function PractitionerPage({ params }: PageProps<"/practitioners/[slug]">) {
  const { slug } = await params;
  const person = practitioners.find((p) => p.slug === slug);
  if (!person) notFound();
  const offered = sessionsFor(person);

  return (
    <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 lg:pt-16">
      <div className="grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-16">
        {/* the person */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Reveal opening>
            {/* On a tablet the picture and the details stand side by side; one above the other, the picture would fill the screen. */}
            <div className="edge p-3 sm:grid sm:grid-cols-[17rem_minmax(0,1fr)] sm:items-center sm:gap-4 lg:block">
              <Portrait
                monogram={person.monogram}
                tones={person.tones}
                photo={person.photo}
                name={person.name}
                note={person.sample ? "Sample profile" : "Photo to be added"}
                atTop
              />
              <div className="px-4 pb-5 pt-6">
                <h1 className="display text-[2.1rem] font-normal leading-tight text-mist-50">{person.name}</h1>
                <p className="mt-1 font-semibold text-gold-200">{person.title}</p>

                <dl className="mt-6 space-y-3 text-sm text-mist-200">
                  <div className="flex items-start gap-3">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                    <dd>About {person.years} years of {person.founder ? "personal study and practice" : "practice"}</dd>
                  </div>
                  <div className="flex items-start gap-3">
                    <ScriptIcon className="mt-0.5 h-4 w-4 shrink-0 text-aura-rose" />
                    <dd>{person.languages.join(", ")}</dd>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-aura-cyan" />
                    <dd>{person.hours}</dd>
                  </div>
                  {person.founder && (
                    <div className="flex items-start gap-3">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                      <dd>Founder of Universal Aura Hub</dd>
                    </div>
                  )}
                </dl>

                <Link href={`/book?p=${person.slug}`} className="btn btn-gold mt-7 w-full">
                  Book a session
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <p className="mt-3 text-center text-xs text-mist-400">
                  {rupees(rates[0].price)} for 30 minutes · {rupees(rates[1].price)} for one hour
                </p>
              </div>
            </div>
          </Reveal>
        </aside>

        {/* what they offer */}
        <div>
          {person.sample && (
            <Reveal opening className="mb-8 rounded-2xl border border-gold-300/30 bg-gold-300/10 px-5 py-4 text-sm text-gold-100">
              This is an invented profile. It is here so that the directory can be judged with several people in it.
            </Reveal>
          )}

          <Reveal opening>
            <p className="eyebrow">{person.founder ? "A session with Satya" : "About"}</p>
            {person.sample ? (
              <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-mist-200">{person.about}</p>
            ) : (
              <div className="mt-4 max-w-2xl space-y-4 text-[1.05rem] leading-relaxed text-mist-200">
                <p>{bio.profile}</p>
                <p>{bio.invitation}</p>
                <Link href="/about" className="inline-flex items-center gap-2 font-bold text-gold-200 underline-offset-4 hover:underline">
                  Read more about Satya <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
            <ul className="mt-6 flex flex-wrap gap-2">
              {person.specialities.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          {groups.map((group) => {
            const list = offered.filter((s) => s.group === group.id);
            if (list.length === 0) return null;
            return (
              <section key={group.id} className="pt-12">
                <Reveal>
                  <h2 className="display text-[1.9rem] font-normal text-mist-50">{group.name}</h2>
                  <GroupPrice className="mt-2" />
                </Reveal>
                <Stagger className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-5" gap={0.05}>
                  {list.map((session) => (
                    <StaggerItem key={session.slug} className="h-full">
                      <SessionCard session={session} practitioner={person.slug} />
                    </StaggerItem>
                  ))}
                </Stagger>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
