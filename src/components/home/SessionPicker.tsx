"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import styles from "@/app/home.module.css";
import { rates, rupees } from "@/lib/content";

export function SessionPicker({ session }: { session?: string }) {
  const [length, setLength] = useState<number>(rates[0].minutes);
  return (
    <div className={styles.picker}>
      <fieldset>
        <legend className="sr-only">Choose how long to spend with Satya</legend>
        <div className={styles.rates}>
          {rates.map(({ minutes, price }) => (
            <label key={minutes}>
              <input className="sr-only" type="radio" name={session ?? "duration"} checked={minutes === length} onChange={() => setLength(minutes)} />
              <span aria-hidden>{length === minutes && <Check size={12} strokeWidth={3} />}</span>
              {minutes} min <b>{rupees(price)}</b>
            </label>
          ))}
        </div>
      </fieldset>
      <div className={styles.actions}>
        <Link className={styles.primary} href={`/book?p=satya-bhavna&s=${session ?? "kundli-reading"}&length=${length}`}>
          Book with Satya <ArrowRight size={18} aria-hidden />
        </Link>
        <Link className={styles.textLink} href={session ? "/services" : "#sessions"}>{session ? "All sessions" : "Explore sessions"}</Link>
      </div>
    </div>
  );
}
