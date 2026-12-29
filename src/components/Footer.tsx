import { LifeBuoy, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { groups, notices, site } from "@/lib/content";
import { Brand } from "./Brand";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons";

const explore = [
  { href: "/practitioners", label: "Find a practitioner" },
  { href: "/services", label: "Sessions and prices" },
  { href: "/today", label: "Today’s sky" },
  { href: "/kundli", label: "Free birth chart" },
  { href: "/tools", label: "Free calculators" },
  { href: "/guides", label: "Reading guides" },
  { href: "/experiences", label: "Reports and workshops" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/about", label: "About Satya" },
  { href: "/join", label: "Join as a practitioner" },
];

const help = [
  { href: "/contact", label: "Contact and questions" },
  { href: "/refunds", label: "Refunds and cancelling" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export function Footer() {
  return (
    <footer className="when-near relative overflow-x-clip border-t border-white/10 bg-ink-950/60 backdrop-blur-sm [--tall:1580px]">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Brand />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist-300">{site.tagline}</p>
            <div className="mt-6 flex gap-2">
              {[
                { href: site.instagram, label: "Instagram", Icon: InstagramIcon },
                { href: site.facebook, label: "Facebook", Icon: FacebookIcon },
                { href: site.whatsappHref, label: "WhatsApp", Icon: WhatsAppIcon },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-mist-200 transition-colors hover:border-gold-300/50 hover:text-gold-200"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="eyebrow">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-mist-200 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow">Sessions</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {groups.map((group) => (
                <li key={group.id}>
                  <Link href={`/services#${group.id}`} className="text-mist-200 transition-colors hover:text-white">
                    {group.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="eyebrow mt-8">Help</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {help.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-mist-200 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow">Talk to us</h2>
            <ul className="mt-5 space-y-4 text-sm text-mist-200">
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <a href={site.phoneHref} className="hover:text-white">
                  {site.phone}
                  <span className="block text-xs text-mist-400">Phone and WhatsApp</span>
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <a href={`mailto:${site.email}`} className="-my-1.5 inline-block break-all py-1.5 hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <span>
                  {site.city}
                  <span className="block text-xs text-mist-400">{site.hours}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-7">
          <div className="flex gap-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-aura-rose/15 text-aura-rose">
              <LifeBuoy className="h-5 w-5" />
            </span>
            <p className="text-sm leading-relaxed text-mist-200">
              If you are in distress or thinking of harming yourself, please call{" "}
              <a href={site.helpline.href} className="whitespace-nowrap font-bold text-white underline decoration-gold-300/60 underline-offset-4">
                {site.helpline.name} on {site.helpline.number}
              </a>
              . It is free and open 24 hours. Universal Aura Hub is not an emergency service.
            </p>
          </div>
        </div>

        <p className="mt-8 max-w-4xl text-xs leading-relaxed text-mist-400">
          {notices.medical} {notices.practice} {notices.adults}
        </p>

        <div className="hairline mt-8" />
        <div className="mt-6 flex flex-col gap-2 text-xs text-mist-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Universal Aura Hub. {site.city}.</p>
          <p>Design preview. Bookings and payments are not connected yet.</p>
        </div>
      </div>
    </footer>
  );
}
