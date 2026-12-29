"use client";

import { ArrowUpRight, MoonStar, Orbit, Sparkles, Sunrise } from "lucide-react";
import Link from "next/link";
import styles from "@/app/home.module.css";
import { useSky } from "@/components/sky/useSky";
import { nakshatraOf, nakshatras, signOf, signs } from "@/lib/zodiac";

const date = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata", weekday: "short", month: "long", day: "numeric",
});

export function SkyRibbon() {
  const sky = useSky();
  const moon = sky?.planets.find(({ id }) => id === "moon");
  const readings = [
    { icon: MoonStar, label: "Moon sign", value: moon && signs[signOf(moon.longitude)].en },
    { icon: Sparkles, label: "Nakshatra", value: moon && nakshatras[nakshatraOf(moon.longitude)].en },
    { icon: Sunrise, label: "Rising sign", value: sky && signs[signOf(sky.ascendant)].en },
  ];
  return (
    <section aria-label="Sky over Udaipur" className={styles.ribbon}>
      <div className={styles.container}>
        <div className={styles.today}>
          <Orbit size={37} strokeWidth={1.2} aria-hidden />
          <div>
            <h2>Today in Udaipur</h2>
            <p>{sky ? date.format(sky.at) : "Local sky · IST"}</p>
          </div>
        </div>
        <dl>
          {readings.map(({ icon: Icon, label, value }) => (
            <div key={label}>
              <dt><Icon size={25} strokeWidth={1.35} aria-hidden />{label}</dt>
              <dd>{value ?? "—"}</dd>
            </div>
          ))}
        </dl>
        <Link href="/today">Explore the sky <ArrowUpRight size={16} aria-hidden /></Link>
      </div>
    </section>
  );
}
