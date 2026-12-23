import { FileText } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "./motion";
import { PageHeader } from "./PageHeader";

/** The frame shared by the four policy pages. */
export function PolicyPage({
  title,
  intro,
  draft = true,
  sections,
}: {
  title: string;
  intro: ReactNode;
  draft?: boolean;
  sections: { heading: string; body: ReactNode }[];
}) {
  return (
    <>
      <PageHeader eyebrow="The small print, in plain words" title={title}>
        {intro}
      </PageHeader>
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        {draft && (
          <Reveal className="mb-8 flex gap-3 rounded-2xl border border-gold-300/30 bg-gold-300/10 px-5 py-4 text-sm leading-relaxed text-gold-100">
            <FileText className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
            This is a draft summary for the design preview. A lawyer will review the full text before the site opens.
          </Reveal>
        )}
        <div className="space-y-5">
          {sections.map((section, i) => (
            <Reveal key={section.heading} delay={Math.min(i * 0.05, 0.25)}>
              <section className="glass rounded-[1.5rem] p-7">
                <h2 className="display-sm text-2xl font-normal text-mist-50">{section.heading}</h2>
                <div className="mt-3 space-y-3 text-[0.98rem] leading-relaxed text-mist-300">{section.body}</div>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
