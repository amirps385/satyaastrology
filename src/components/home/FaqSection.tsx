import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { faqs, site } from "@/lib/content";
import { Faq } from "../Faq";
import { Reveal } from "../motion";
import { SectionHeading } from "../SectionHeading";

export function FaqSection() {
  return (
    <section className="when-near relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24 [--tall:1112px]">
      <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading eyebrow="Common questions" title="Before you book">
            If you’re unsure which session to choose, ask Satya about the question you’d like to bring.
          </SectionHeading>
          <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-3">
            <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <MessageCircle className="h-4 w-4" />
              Message us on WhatsApp
            </a>
            <Link href="/contact" className="btn btn-ghost">
              Contact
            </Link>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Faq items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
