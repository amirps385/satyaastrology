import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FacebookIcon, InstagramIcon, ScriptIcon, WhatsAppIcon } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { Portrait } from "@/components/Portrait";
import { TiltCard } from "@/components/TiltCard";
import { bio, practitioners, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Satya Bhavna",
  description: "Meet Satya Bhavna, an astrologer and spiritual guide in Udaipur. Read about her education in Jhansi, her time in Rishikesh and how she approaches a session.",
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
              <Portrait monogram={satya.monogram} tones={satya.tones} photo="/satya-study.webp" name="Satya Bhavna, AI-assisted portrait" atTop />
            </div>
          </TiltCard>
        </Reveal>

        <div>
          <Reveal opening>
            <p className="eyebrow">Founder of Universal Aura Hub</p>
            <h1 className="display mt-4 text-[clamp(2.4rem,5.2vw,4.4rem)] font-normal text-mist-50">
              I’m <em className="text-aura">{satya.name}</em>
            </h1>
            <p className="mt-4 font-semibold text-gold-200">{satya.title} in Udaipur</p>
          </Reveal>

          <Reveal opening delay={0.1} className="mt-8 max-w-2xl space-y-5 text-[1.05rem] leading-relaxed text-mist-200">
            <p>{bio.intro}</p>
            <p>{bio.listening}</p>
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

      <section className="mt-16 grid gap-6 border-y border-gold-200/20 py-12 sm:py-16 lg:mt-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">My background</p>
          <h2 className="display mt-4 text-4xl text-mist-50 sm:text-5xl">What shaped my practice</h2>
        </Reveal>
        <Reveal className="max-w-2xl space-y-5 text-[1.05rem] leading-relaxed text-mist-200">
          <p>{bio.path}</p>
          <p>{bio.education}</p>
          <p>{bio.nature}</p>
        </Reveal>
      </section>

      <section className="grid gap-6 pt-12 sm:pt-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">Working together</p>
          <h2 className="display mt-4 text-4xl text-mist-50 sm:text-5xl">What we can explore</h2>
        </Reveal>
        <Reveal className="max-w-2xl space-y-5 text-[1.05rem] leading-relaxed text-mist-200">
          <p>{bio.practice}</p>
          <p>{bio.healing}</p>
          <p className="display-sm text-2xl leading-snug text-gold-100">{bio.choice}</p>
          <p className="border-t border-white/10 pt-5 text-base leading-relaxed text-mist-300">{bio.scope}</p>
          <Link href={`/practitioners/${satya.slug}`} className="inline-flex items-center gap-2 py-2 font-bold text-gold-200 underline-offset-4 hover:underline">
            Explore my sessions <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
      </section>

      {/* contact */}
      <section className="pt-24 lg:pt-28">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="display mt-4 text-[clamp(2rem,4.4vw,3.2rem)] font-normal text-mist-50">Get in touch</h2>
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
