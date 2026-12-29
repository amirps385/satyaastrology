import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Tools } from "./Tools";

export const metadata: Metadata = {
  title: "Numerology calculator and Moon sign finder",
  description:
    "Calculate your birth and life path numbers or find your Vedic Moon sign and nakshatra using your birth time in IST. Free to use, with no account needed.",
};

export default function ToolsPage() {
  return (
    <>
      <PageHeader eyebrow="Free tools" title={<>What’s in your <span className="text-aura">birth date?</span></>}>
        Explore the numbers in your birthday or see where the Moon was when you were born.
        Each result comes with a question to reflect on.
      </PageHeader>
      <Tools />
    </>
  );
}
