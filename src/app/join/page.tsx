import { BadgeCheck, HandCoins, HeartHandshake, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { JoinForm } from "@/components/JoinForm";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Join as a practitioner",
  description: "Astrologers, healers, meditation teachers and spiritual guides can apply to join Universal Aura Hub.",
};

const points = [
  {
    Icon: HandCoins,
    title: "You keep most of the fee",
    text: "You receive 80% of each session's price. For a client you bring through your own link, you receive 90%.",
  },
  {
    Icon: BadgeCheck,
    title: "Satya checks everyone",
    text: "Your identity, your training or teacher, your years of practice, and a sample session with Satya.",
  },
  {
    Icon: ShieldCheck,
    title: "Your details stay private",
    text: "Clients see your name, photo, languages and sessions. They never see your phone number or email.",
  },
  {
    Icon: HeartHandshake,
    title: "Rules that protect clients",
    text: "No guaranteed outcomes, no fear, no remedy sales, no recording, and no advice to stop medical treatment.",
  },
];

export default function JoinPage() {
  return (
    <>
      <PageHeader eyebrow="For practitioners" title="Bring your practice to a place built on trust.">
        Astrologers, healers, meditation teachers and spiritual guides can apply. You set your hours, and clients book and
        meet you here.
      </PageHeader>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_26rem]">
        <Stagger className="grid gap-5 sm:grid-cols-2">
          {points.map(({ Icon, title, text }) => (
            <StaggerItem key={title} className="h-full">
              <div className="glass h-full rounded-[1.75rem] p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-gold-200">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="display-sm mt-6 text-2xl font-normal text-mist-50">{title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-mist-300">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1}>
          <JoinForm />
        </Reveal>
      </div>
    </>
  );
}
