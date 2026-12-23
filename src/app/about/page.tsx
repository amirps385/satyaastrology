import { ArrowRight, Clock, Mail, MapPin, Phone, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FacebookIcon, InstagramIcon, ScriptIcon, WhatsAppIcon } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { Portrait } from "@/components/Portrait";
import { TiltCard } from "@/components/TiltCard";
import { bio, practitioners, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Satya Bhavna",
  description: "Satya Bhavna has been connected with astrology and spiritual knowledge since childhood, with about 35 years of practice and study.",
};

export default function AboutPage() {
  const satya = practitioners[0];
  return (
    <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 lg:pt-16">
      {/* Satya */}
      <section className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal opening>
          <TiltCard max={7} className="mx-auto max-w-sm lg:max-w-none">
            <div className="edge p-3">
              <Portrait monogram={satya.monogram} tones={satya.tones} photo={satya.photo} name={satya.name} note="Photo to be added" />
            </div>
          </TiltCard>
        </Reveal>

        <div>
          <Reveal opening>
            <p className="eyebrow">About Satya Bhavna</p>
            <h1 className="display mt-4 text-[clamp(2.2rem,5.2vw,4rem)] font-normal text-mist-50">
              Sometimes, all you need is someone who <span className="text-aura italic">truly listens</span> and
              understands you.
            </h1>
            <p className="mt-4 font-semibold text-gold-200">{satya.title}</p>
          </Reveal>

          <Reveal opening delay={0.1} className="mt-8 max-w-2xl space-y-5 text-[1.05rem] leading-relaxed text-mist-200">
            <p>
              {bio.intro} {bio.path}
            </p>
            <p>{bio.help}</p>
            <p>{bio.approach}</p>
            <p className="display text-2xl italic text-mist-50">{bio.closing}</p>
          </Reveal>

          <Reveal opening delay={0.2} className="mt-9 flex flex-wrap gap-3">
            <Link href={`/book?p=${satya.slug}`} className="btn btn-gold">
              Book with Satya
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/services" className="btn btn-ghost">
              See all sessions
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Human Healing */}
      <section className="pt-24 lg:pt-32">
        <Reveal>
          <div className="edge relative isolate overflow-hidden p-8 sm:p-14">
            <div className="absolute inset-0 -z-10 opacity-70 [background:radial-gradient(50%_70%_at_0%_0%,rgba(245,168,232,0.25),transparent_70%),radial-gradient(50%_70%_at_100%_100%,rgba(110,231,245,0.2),transparent_70%)]" aria-hidden />
            <p className="eyebrow">Our speciality</p>
            <h2 className="display mt-4 text-[clamp(2rem,4.6vw,3.4rem)] font-normal text-mist-50">Human Healing</h2>
            <p className="mt-6 max-w-3xl text-[1.08rem] leading-relaxed text-mist-200">
              Beyond ordinary guidance, we focus on understanding the human being as a whole. Emotional understanding,
              spiritual connection, energy awareness and personalized guidance come together to help you rediscover your
              inner strength and balance.
            </p>
            <p className="display mt-8 text-[1.6rem] italic text-aura">Your journey matters. Your emotions matter. You matter.</p>
          </div>
        </Reveal>
      </section>

      {/* limits and the hub */}
      <section className="grid gap-6 pt-6 lg:grid-cols-2">
        <Reveal>
          <div className="glass h-full rounded-[1.75rem] p-8 sm:p-10">
            <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-aura-rose">
              <ShieldAlert className="h-5 w-5" />
            </span>
            <h2 className="display mt-6 text-3xl font-normal text-mist-50">What I do not do</h2>
            <p className="mt-4 leading-relaxed text-mist-300">
              I am not a doctor or a psychologist, and I do not diagnose or treat illness. If I feel you need medical or
              mental-health care, I will tell you so and encourage you to see a qualified professional. Astrology and
              energy work can sit beside that care. They do not replace it.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass h-full rounded-[1.75rem] p-8 sm:p-10">
            <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5">
              <span className="orb h-6 w-6" style={{ boxShadow: "0 0 18px 2px rgba(167,139,250,0.7)" }} />
            </span>
            <h2 className="display mt-6 text-3xl font-normal text-mist-50">About Universal Aura Hub</h2>
            <p className="mt-4 leading-relaxed text-mist-300">
              Our vision is a trusted place where people can find spiritual guidance, astrology, emotional support and
              healing practices together, built on trust, transparency, authenticity and meaningful human connections.
            </p>
            <p className="mt-4 leading-relaxed text-mist-300">
              Other practitioners will join over time. Satya personally checks each one before they appear here.
            </p>
          </div>
        </Reveal>
      </section>

      {/* contact */}
      <section className="pt-24 lg:pt-28">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="display mt-4 text-[clamp(2rem,4.4vw,3.2rem)] font-normal text-mist-50">Talk to us.</h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: Phone, label: "Phone and WhatsApp", value: site.phone, href: site.phoneHref },
            { Icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
            { Icon: Clock, label: "Hours", value: site.hours },
            { Icon: ScriptIcon, label: "Languages", value: site.languages.join(", ") },
          ].map(({ Icon, label, value, href }) => (
            <div key={label} className="glass rounded-3xl p-6">
              <Icon className="h-5 w-5 text-gold-300" />
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-mist-400">{label}</p>
              {href ? (
                <a href={href} className="mt-1 block break-words font-bold text-mist-50 hover:text-gold-200">
                  {value}
                </a>
              ) : (
                <p className="mt-1 font-bold text-mist-50">{value}</p>
              )}
            </div>
          ))}
        </Reveal>
        <Reveal delay={0.15} className="mt-6 flex flex-wrap items-center gap-3 text-sm text-mist-300">
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-gold-300" /> {site.city}
          </span>
          <span className="text-white/20">·</span>
          <a href={site.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white">
            <InstagramIcon className="h-4 w-4" /> Instagram
          </a>
          <a href={site.facebook} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white">
            <FacebookIcon className="h-4 w-4" /> Facebook
          </a>
          <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white">
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp
          </a>
        </Reveal>
      </section>
    </div>
  );
}
