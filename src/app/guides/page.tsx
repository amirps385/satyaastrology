import { ArrowRight, ArrowUpRight, Sparkle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/lib/guides";
import { GuideImage, GuideMeta } from "./GuideElements";

export const metadata: Metadata = {
  title: "Practical guides",
  description: "Read about Kundli matching, try a five-minute meditation or prepare for your first astrology or aura session.",
};

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-12 pb-8 sm:px-8 lg:pt-16">
      <header className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
        <div aria-hidden className="mb-5 flex items-center justify-center gap-3 text-gold-300">
          <div className="h-px w-16 bg-linear-to-r from-transparent to-gold-300/60" />
          <Sparkle className="size-4 fill-current" />
          <div className="h-px w-16 bg-linear-to-l from-transparent to-gold-300/60" />
        </div>
        <h1 className="display text-[clamp(2.75rem,7vw,5rem)] text-[#fffaf1]">
          Practical <em className="text-gold-200">guides</em>
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-mist-200 sm:text-lg">
          Find a question to bring to your reading or a quiet practice to try at home.
        </p>
      </header>

      <div className="grid gap-12 md:grid-cols-3 md:gap-6 xl:gap-9">
        {guides.slice(0, 3).map((guide, index) => (
          <Link key={guide.slug} href={`/guides/${guide.slug}`} className="group flex flex-col rounded-2xl">
            <GuideImage guide={guide} sizes="(max-width: 767px) 95vw, (max-width: 1279px) 31vw, 384px" eager={index === 0} />
            <div className="mt-6">
              <GuideMeta guide={guide} />
              <h2 className="display-sm mt-3 text-[clamp(1.55rem,2.3vw,2rem)] text-[#fffaf1] transition-colors group-hover:text-gold-200">
                {guide.title}
              </h2>
              <p className="mt-3 leading-relaxed text-mist-200">{guide.summary}</p>
            </div>
            <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-gold-200">
              Read guide
              <ArrowRight aria-hidden className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>

      <section className="mt-16 sm:mt-24">
        <h2 className="display mb-6 text-4xl text-[#fffaf1] sm:text-5xl">More to explore</h2>
        <div className="divide-y divide-gold-200/20 border-y border-gold-200/20">
          {guides.slice(3).map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-3 py-7 lg:grid-cols-[16rem_1fr_auto] lg:py-9"
            >
              <GuideMeta guide={guide} />
              <div className="col-start-1 lg:col-start-2">
                <h3 className="display-sm text-2xl text-[#fffaf1] transition-colors group-hover:text-gold-200 sm:text-3xl">
                  {guide.title}
                </h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-mist-200">{guide.summary}</p>
              </div>
              <ArrowUpRight
                aria-hidden
                className="col-start-2 row-span-2 row-start-1 size-6 text-gold-200 motion-safe:transition-transform group-hover:motion-safe:translate-x-1 lg:col-start-3 lg:row-span-1"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
