import { ArrowLeft, ArrowRight, Sparkle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { rates, rupees, sessions } from "@/lib/content";
import { guides } from "@/lib/guides";
import { GuideImage, GuideMeta } from "../GuideElements";

// Every guide is pre-rendered from the local catalogue, just like a practitioner profile.
export const instant = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

type GuidePageProps = { params: Promise<{ slug: string }> };

async function getGuide({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = guides.find((entry) => entry.slug === slug);
  if (!guide) notFound();
  return guide;
}

export async function generateMetadata(props: GuidePageProps): Promise<Metadata> {
  const guide = await getGuide(props);
  return { title: guide.title, description: guide.summary };
}

export default async function GuidePage(props: GuidePageProps) {
  const guide = await getGuide(props);
  const session = sessions.find(({ slug }) => slug === guide.session);
  const next = guides.find(({ slug }) => slug === guide.alsoRead);

  return (
    <div className="mx-auto max-w-7xl px-5 pt-7 pb-8 sm:px-8 lg:pt-10">
      <Link href="/guides" className="inline-flex items-center gap-2 py-2 text-sm font-bold text-gold-200 hover:underline">
        <ArrowLeft aria-hidden className="size-4" /> All guides
      </Link>

      <article className="mx-auto mt-6 max-w-2xl lg:mt-8 lg:max-w-none">
        <header className="grid items-center gap-7 border-b border-gold-200/20 pb-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pb-14">
          <div>
            <GuideMeta guide={guide} />
            <h1 className="display mt-4 text-[clamp(2.25rem,4.65vw,4.25rem)] leading-[1.07] text-[#fffaf1]">
              {guide.title}
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-mist-200 sm:text-xl">{guide.summary}</p>
          </div>
          <GuideImage guide={guide} sizes="(max-width: 719px) 95vw, (max-width: 1023px) 672px, (max-width: 1279px) 44vw, 540px" eager />
        </header>

        <div className="mx-auto mt-10 grid max-w-6xl gap-10 lg:mt-14 lg:grid-cols-[1fr_19rem] lg:gap-16 xl:gap-24">
          <div className="max-w-2xl space-y-10">
            {guide.sections.map((section, index) => (
              <section key={section.heading} id={`section-${index + 1}`}>
                <h2 className="display-sm mb-4 text-[1.8rem] text-[#fffaf1] sm:text-[2.15rem]">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-[1.04rem] leading-[1.82] text-mist-100 sm:text-lg">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
            <div className="border-l-2 border-gold-300/80 py-1 pl-5 sm:pl-7">
              <p className="eyebrow flex items-center gap-2"><Sparkle aria-hidden className="size-4" /> A question to keep</p>
              <p className="display-sm mt-3 text-2xl leading-snug text-gold-100 sm:text-3xl">{guide.prompt}</p>
            </div>
          </div>

          <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="In this guide" className="hidden lg:block">
              <p className="eyebrow mb-4">In this guide</p>
              <ol className="space-y-3">
                {guide.sections.map((section, index) => (
                  <li key={section.heading}>
                    <a
                      className="flex items-baseline gap-3 text-sm leading-relaxed font-semibold text-mist-200 hover:text-gold-200"
                      href={`#section-${index + 1}`}
                    >
                      <span aria-hidden className="text-xs text-gold-300/80">0{index + 1}</span>
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            {session && (
              <div className="rounded-2xl border border-gold-200/20 bg-ink-700/50 p-6">
                <p className="eyebrow">One-to-one session</p>
                <h2 className="display-sm mt-3 text-[1.65rem] text-[#fffaf1]">{session.name}</h2>
                <ul className="mt-5 space-y-2 text-sm text-mist-200">
                  {rates.map((rate) => (
                    <li key={rate.minutes} className="flex justify-between gap-4">
                      <span>{rate.label}</span>
                      <span className="font-bold text-mist-50">{rupees(rate.price)}</span>
                    </li>
                  ))}
                </ul>
                <Link href={`/book?s=${session.slug}`} className="btn btn-gold mt-6 w-full">
                  Book a session <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            )}
          </aside>
        </div>
      </article>

      {next && (
        <Link
          href={`/guides/${next.slug}`}
          className="group mx-auto mt-14 flex max-w-6xl items-center justify-between gap-5 border-t border-gold-200/20 pt-8 sm:mt-20"
        >
          <div>
            <p className="eyebrow">Read next</p>
            <p className="display-sm mt-3 text-2xl text-[#fffaf1] transition-colors group-hover:text-gold-200 sm:text-3xl">{next.title}</p>
          </div>
          <ArrowRight aria-hidden className="size-6 shrink-0 text-gold-200 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
