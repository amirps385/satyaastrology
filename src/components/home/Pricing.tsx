import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { rates, rupees } from "@/lib/content";
import { Stagger, StaggerItem } from "../motion";
import { SectionHeading } from "../SectionHeading";
import { TiltCard } from "../TiltCard";

const included = ["Any session, with any practitioner", "Video, voice or chat", "Nothing added at payment"];

export function Pricing() {
  return (
    <section className="when-near relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24 [--tall:1064px]">
      <SectionHeading align="center" eyebrow="Prices" title="One clear price, shown before you book.">
        Two lengths, two prices. You pay when you book, and nothing is added later.
      </SectionHeading>

      <Stagger className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
        {rates.map((rate, i) => (
          <StaggerItem key={rate.minutes}>
            <TiltCard max={7}>
              <div className={`edge preserve-3d relative overflow-hidden p-8 sm:p-10 ${i === 1 ? "edge-gold" : ""}`}>
                <div
                  className={`absolute -right-16 -top-16 h-52 w-52 rounded-full blur-3xl ${i === 1 ? "bg-gold-400/25" : "bg-aura-violet/25"}`}
                  aria-hidden
                />
                <p className="z-lift-1 eyebrow">{rate.label}</p>
                <p className="z-lift-2 display mt-5 text-[4.6rem] font-light leading-none">
                  <span className={i === 1 ? "text-gold" : "text-aura"}>{rupees(rate.price)}</span>
                </p>
                <p className="z-lift-1 mt-3 text-sm text-mist-300">for one session of {rate.minutes} minutes</p>
                <ul className="z-lift-1 mt-8 space-y-3 text-sm text-mist-200">
                  {included.map((line) => (
                    <li key={line} className="flex items-center gap-3">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-white/10 text-gold-200">
                        <Check className="h-3 w-3" />
                      </span>
                      {line}
                    </li>
                  ))}
                </ul>
                <Link href={`/book?length=${rate.minutes}`} className={`z-lift-2 btn mt-9 w-full ${i === 1 ? "btn-gold" : "btn-ghost"}`}>
                  Book {rate.label.toLowerCase()}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </TiltCard>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
