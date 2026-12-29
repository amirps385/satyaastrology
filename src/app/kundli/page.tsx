import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { rupees, rates } from "@/lib/content";
import { BirthChart } from "./BirthChart";

export const metadata: Metadata = {
  title: "Free Kundli by date, time and birthplace in India",
  description: "Explore your Vedic birth chart with the Moon sign, nakshatra, ascendant and nine grahas. Draw the chart in your browser without creating an account.",
};

export default function KundliPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 sm:pt-16">
      <BirthChart />
      <section className="edge mt-12 flex flex-wrap items-center justify-between gap-7 p-6 sm:mt-20 sm:p-10">
        <div className="max-w-2xl">
          <p className="eyebrow">A personal reading</p>
          <h2 className="display mt-4 text-3xl text-mist-50 sm:text-4xl">What does it mean for you?</h2>
          <p className="mt-4 leading-relaxed text-mist-200">
            Bring one question to a Kundli reading with Satya. You decide what to share when you book. Your calculator entries stay separate.
          </p>
          <p className="mt-4 font-bold text-gold-200">
            {rates.map(({ minutes, price }) => rupees(price) + " for " + minutes + " minutes").join(" · ")}
          </p>
        </div>
        <Link href="/book?p=satya-bhavna&s=kundli-reading" className="btn btn-gold">Book with Satya <ArrowRight size={17} aria-hidden /></Link>
      </section>

      <details className="mt-10 border-y border-white/15 py-5 text-sm leading-6 text-mist-200">
        <summary className="cursor-pointer font-bold text-gold-200">How we calculate your chart</summary>
        <p className="mt-4 max-w-3xl">
          We use Indian Standard Time (UTC+05:30), the Lahiri sidereal zodiac, mean lunar nodes and whole-sign houses.
          The calculator uses approximate city centres. Actual birth coordinates or a small time difference can change the
          rising sign or other placements near a boundary. This chart is for exploration.
        </p>
        <p className="mt-3 max-w-3xl">
          Place data from <a className="underline" href="https://www.geonames.org/export/">GeoNames</a> under
          {" "}<a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
          We filtered the cities5000 list to Indian places in the Kolkata time zone, added state names and rounded coordinates.
        </p>
      </details>
    </div>
  );
}
