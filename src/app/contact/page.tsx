import { Clock, LifeBuoy, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { WhatsAppIcon } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { PageHeader } from "@/components/PageHeader";
import { faqs, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact and questions",
  description: "Phone, WhatsApp and email for Universal Aura Hub, with answers to common questions.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="A person will answer.">
        Write or call between 10 am and 10 pm, any day. We reply within 24 hours.
      </PageHeader>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="glass group rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1.5">
            <WhatsAppIcon className="h-6 w-6 text-emerald-300" />
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-mist-400">WhatsApp</p>
            <p className="mt-1 font-bold text-mist-50">{site.phone}</p>
          </a>
          <a href={site.phoneHref} className="glass rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1.5">
            <Phone className="h-6 w-6 text-gold-300" />
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-mist-400">Phone</p>
            <p className="mt-1 font-bold text-mist-50">{site.phone}</p>
          </a>
          <a href={`mailto:${site.email}`} className="glass rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1.5">
            <Mail className="h-6 w-6 text-aura-rose" />
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-mist-400">Email</p>
            <p className="mt-1 break-words font-bold text-mist-50">{site.email}</p>
          </a>
          <div className="glass rounded-3xl p-6">
            <Clock className="h-6 w-6 text-aura-cyan" />
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-mist-400">Hours</p>
            <p className="mt-1 font-bold text-mist-50">{site.hours}</p>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-mist-400">
              <MapPin className="h-3.5 w-3.5" /> {site.city}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-6 flex gap-4 rounded-3xl border border-aura-rose/30 bg-aura-rose/10 p-6">
          <LifeBuoy className="mt-0.5 h-6 w-6 shrink-0 text-aura-rose" />
          <p className="text-sm leading-relaxed text-mist-100">
            If you are in distress or thinking of harming yourself, please call{" "}
            <a href={site.helpline.href} className="whitespace-nowrap font-bold text-white underline underline-offset-4">
              Tele-MANAS on 14416
            </a>
            . It is free and open 24 hours. Universal Aura Hub is not an emergency service.
          </p>
        </Reveal>

        <section className="grid gap-12 pt-20 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="eyebrow">Common questions</p>
            <h2 className="display mt-4 text-[clamp(2rem,4.4vw,3.2rem)] font-normal text-mist-50">Before you book.</h2>
            <p className="mt-5 max-w-md leading-relaxed text-mist-300">
              Short, honest answers. If yours is not here, message us and a person will reply.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Faq items={faqs} />
          </Reveal>
        </section>
      </div>
    </>
  );
}
