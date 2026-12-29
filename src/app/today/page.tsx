import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { rates, rupees } from "@/lib/content";
import { TodaySky } from "./TodaySky";

export const metadata: Metadata = {
  title: "Today’s sky over Udaipur",
  description:
    "Explore the Moon sign, nakshatra, rising sign and nine grahas over Udaipur. Choose a date and time to see the sidereal zodiac wheel and house chart in English and Hindi.",
};

export default function TodayPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 sm:pt-16">
      <TodaySky />
      <section className="edge mt-14 flex flex-wrap items-center justify-between gap-6 p-6 sm:mt-20 sm:p-10">
        <div className="max-w-2xl">
          <p className="eyebrow">Personal astrology</p>
          <h2 className="display mt-4 text-3xl font-normal text-mist-50 sm:text-4xl">What was the sky like when you were born?</h2>
          <p className="mt-4 leading-relaxed text-mist-200">
            In a one-to-one Kundli reading, your astrologer uses your birth date, time and place to draw your chart.
            Bring a question about a relationship, your work or a change you’re considering.
          </p>
          <p className="mt-4 text-sm font-bold text-gold-200">
            {rates.map((rate) => rupees(rate.price) + " for " + rate.minutes + " minutes").join("   ·   ")}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link className="btn btn-gold" href="/kundli">Draw my free Kundli <ArrowRight className="size-4" aria-hidden /></Link>
          <Link className="btn btn-ghost" href="/book?s=kundli-reading">Book a Kundli reading</Link>
        </div>
      </section>
    </div>
  );
}
