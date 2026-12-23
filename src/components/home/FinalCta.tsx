import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "../motion";
import { Disc } from "../sky/Disc";

export function FinalCta() {
  return (
    <section className="when-near relative mx-auto max-w-7xl px-5 pt-10 sm:px-8 [--tall:620px]">
      <Reveal>
        <div className="edge edge-gold relative isolate overflow-hidden px-7 pb-40 pt-16 text-center sm:px-14 sm:pb-56 sm:pt-20">
          <div className="absolute inset-0 -z-10 opacity-70 [background:radial-gradient(60%_80%_at_50%_120%,rgba(124,131,255,0.5),transparent_70%),radial-gradient(40%_50%_at_15%_0%,rgba(245,168,232,0.28),transparent_70%),radial-gradient(40%_50%_at_90%_10%,rgba(110,231,245,0.2),transparent_70%)]" aria-hidden />
          <div className="pointer-events-none absolute left-1/2 top-[calc(100%-7.5rem)] -z-10 w-[34rem] -translate-x-1/2 sm:top-[calc(100%-11rem)] sm:w-[52rem]" aria-hidden>
            <Disc sizes="(min-width: 40rem) 52rem, 34rem" />
          </div>
          <p className="eyebrow">Whenever you are ready</p>
          <h2 className="display mx-auto mt-5 max-w-3xl text-[clamp(2.2rem,5.4vw,4.2rem)] font-normal text-mist-50">
            Sometimes, all you need is someone who <span className="text-aura italic">truly listens.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-relaxed text-mist-200">
            No judgment. No pretence. Just understanding, connection and guidance.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/book" className="btn btn-gold">
              Book a session
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/services" className="btn btn-ghost">
              See all sessions
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
