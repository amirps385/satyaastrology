import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Reveal } from "@/components/motion";
import { PageHeader } from "@/components/PageHeader";
import { DirectoryList, PractitionerDirectory } from "@/components/PractitionerDirectory";

export const metadata: Metadata = {
  title: "Practitioners",
  description: "Choose who you would like to speak with: an astrologer, a spiritual guide, an aura and energy practitioner or a meditation teacher.",
};

export default function PractitionersPage() {
  return (
    <>
      <PageHeader eyebrow="Practitioners" title="Who would you like to speak with?">
        Every practitioner here is checked by Satya before they appear. Compare their languages, sessions and price, then
        choose a time.
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal opening delay={0.1}>
          {/* An address with a filter in it shows a shorter list, so then the full list stays out of sight. */}
          <Suspense
            fallback={
              <div className="plain-address-only">
                <DirectoryList active={null} />
              </div>
            }
          >
            <PractitionerDirectory />
          </Suspense>
        </Reveal>

        <Reveal className="mt-14 flex flex-col items-start justify-between gap-5 rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="display-sm text-2xl text-mist-50">Are you a practitioner?</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-mist-300">
              Astrologers, healers, meditation teachers and spiritual guides can apply to join. Satya checks each person
              before they are listed.
            </p>
          </div>
          <Link href="/join" className="btn btn-ghost shrink-0">
            Join as a practitioner
          </Link>
        </Reveal>
      </section>
    </>
  );
}
