import { ArrowUpRight, Info } from "lucide-react";
import Link from "next/link";
import { kinds, notices, sessions } from "@/lib/content";
import { KindIcon } from "../icons";
import { Stagger, StaggerItem } from "../motion";
import { SectionHeading } from "../SectionHeading";
import { TiltCard } from "../TiltCard";

const glow: Record<string, { ring: string; text: string; halo: string }> = {
  astrologer: { ring: "from-gold-200/90 to-gold-500/30", text: "text-gold-200", halo: "bg-gold-400/30" },
  guide: { ring: "from-aura-rose/90 to-aura-violet/30", text: "text-aura-rose", halo: "bg-aura-rose/30" },
  aura: { ring: "from-aura-cyan/90 to-aura-indigo/30", text: "text-aura-cyan", halo: "bg-aura-cyan/30" },
  meditation: { ring: "from-aura-violet/90 to-aura-cyan/30", text: "text-aura-violet", halo: "bg-aura-violet/35" },
};

export function Kinds() {
  return (
    <section className="when-near relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24 [--tall:calc(2490px_-_152vw)]">
      <SectionHeading eyebrow="Start here" title="Who would you like to speak with?">
        Choose the kind of practitioner. You see each person&rsquo;s languages, sessions and price before you sign in.
      </SectionHeading>

      <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {kinds.map((kind) => {
          const count = sessions.filter((s) => s.kind === kind.id).length;
          const tone = glow[kind.id];
          return (
            <StaggerItem key={kind.id} className="h-full">
              <TiltCard className="h-full">
                <Link
                  href={`/practitioners?kind=${kind.id}`}
                  className="edge preserve-3d flex h-full min-h-[21rem] flex-col p-7 transition-transform duration-300"
                >
                  <div className="z-lift-2 relative grid h-[4.5rem] w-[4.5rem] place-items-center">
                    <span className={`absolute inset-0 rounded-full blur-xl ${tone.halo}`} />
                    <span className={`absolute inset-0 rounded-full bg-gradient-to-br p-px ${tone.ring}`}>
                      <span className="block h-full w-full rounded-full bg-ink-800" />
                    </span>
                    <KindIcon kind={kind.id} className={`relative h-9 w-9 ${tone.text}`} />
                  </div>

                  <h3 className="display-sm z-lift-1 mt-8 text-[1.65rem] font-normal leading-tight text-mist-50">{kind.name}</h3>
                  <p className="z-lift-1 mt-3 text-sm leading-relaxed text-mist-300">{kind.blurb}</p>
                  <p className="z-lift-1 mt-4 text-[0.8rem] leading-relaxed text-mist-200">{kind.offers}</p>

                  <div className="z-lift-1 mt-auto flex items-center justify-between pt-8">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-mist-400">
                      {count} {count === 1 ? "session" : "sessions"}
                    </span>
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-mist-50 transition-all duration-300 group-hover:border-gold-300/60 group-hover:bg-gold-300 group-hover:text-ink-900">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </StaggerItem>
          );
        })}
      </Stagger>

      <p className="mt-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-mist-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-aura-violet" />
        {notices.counselling}
      </p>
    </section>
  );
}
