import { ArrowRight, Quote } from "lucide-react";
import Link from "next/link";
import { bio, practitioners } from "@/lib/content";
import { Reveal } from "../motion";
import { Portrait } from "../Portrait";
import { TiltCard } from "../TiltCard";

export function MeetSatya() {
  const satya = practitioners[0];
  return (
    <section className="when-near relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24 [--tall:1085px]">
      <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <TiltCard max={8} className="mx-auto max-w-sm lg:max-w-none">
            <div className="edge p-3">
              <Portrait monogram={satya.monogram} tones={satya.tones} photo={satya.photo} name={satya.name} note="Photo to be added" />
            </div>
          </TiltCard>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">Meet Satya</p>
            <h2 className="display mt-4 text-[clamp(2.2rem,5vw,3.8rem)] font-normal text-mist-50">
              Satya Bhavna
              <span className="mt-2 block text-[0.42em] font-normal not-italic tracking-normal text-mist-300">
                {satya.title}
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-mist-200">
              {bio.short}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <figure className="relative mt-9 max-w-xl rounded-3xl border border-white/10 bg-white/[0.03] p-7 pl-9">
              <Quote className="absolute -left-3 -top-3 h-9 w-9 rounded-full bg-ink-800 p-2 text-gold-300" aria-hidden />
              <blockquote className="display text-[1.45rem] font-light italic leading-snug text-mist-50">
                {bio.approach}
              </blockquote>
            </figure>
          </Reveal>

          <Reveal delay={0.3} className="mt-9 flex flex-wrap gap-3">
            <Link href={`/book?p=${satya.slug}`} className="btn btn-gold">
              Book with Satya
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/about" className="btn btn-ghost">
              Read more about Satya
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
