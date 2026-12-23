import { FaqSection } from "@/components/home/FaqSection";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Kinds } from "@/components/home/Kinds";
import { MeetSatya } from "@/components/home/MeetSatya";
import { Pricing } from "@/components/home/Pricing";
import { Promises } from "@/components/home/Promises";
import { SessionsMarquee } from "@/components/home/SessionsMarquee";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SessionsMarquee />
      <Kinds />
      <HowItWorks />
      <Pricing />
      <Promises />
      <MeetSatya />
      <FaqSection />
      <FinalCta />
    </>
  );
}
