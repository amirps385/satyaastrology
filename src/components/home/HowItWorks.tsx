import { CalendarCheck, CircleCheck, UserCheck, Video } from "lucide-react";
import { notices } from "@/lib/content";
import { Reveal, Stagger, StaggerItem } from "../motion";
import { SectionHeading } from "../SectionHeading";
import { SessionMock } from "../SessionMock";

const steps = [
  {
    Icon: UserCheck,
    title: "Choose who to speak with",
    text: "Pick a practitioner and a session, and whether you want video, voice or chat. Every price is fixed and shown first.",
  },
  {
    Icon: CalendarCheck,
    title: "Pick a time and pay",
    text: "Choose a time that suits you and pay securely through Razorpay, by UPI, card or netbanking.",
  },
  {
    Icon: Video,
    title: "Meet online, here",
    text: "Your session opens on this website. The link arrives by email, with a reminder before the session.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="when-near relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24 [--tall:1187px]">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="min-w-0">
          <SectionHeading eyebrow="How it works" title="Three steps, and you are in the room.">
            No app to install and no link to another service. You book, pay and meet in one place.
          </SectionHeading>

          <Stagger className="relative mt-12 space-y-9">
            <span
              className="absolute bottom-6 left-[1.45rem] top-6 w-px bg-gradient-to-b from-gold-300/70 via-aura-violet/50 to-transparent"
              aria-hidden
            />
            {steps.map(({ Icon, title, text }, i) => (
              <StaggerItem key={title} className="relative flex gap-6">
                <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold-300/40 bg-ink-800 text-gold-200 shadow-[0_0_30px_-6px_rgba(247,211,134,0.6)]">
                  <Icon className="h-5 w-5" />
                  <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-gold-300 text-[0.65rem] font-extrabold text-ink-900">
                    {i + 1}
                  </span>
                </span>
                <div>
                  <h3 className="text-lg font-bold text-mist-50">{title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-mist-300">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-10 flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed text-mist-300">
            <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
            <p>{notices.cancel}</p>
          </Reveal>
        </div>

        <SessionMock />
      </div>
    </section>
  );
}
