"use client";

import { useSyncExternalStore } from "react";
import BookingFlow from "./BookingFlow";
import { circle, frame, progress, questions, steps, title } from "./top";

const never = () => () => {};

/** The booking steps work with today's date and the address bar, so they run in the browser only. */
export function BookingLoader() {
  const inBrowser = useSyncExternalStore(never, () => true, () => false);
  return inBrowser ? <BookingFlow /> : <Waiting />;
}

/**
 * What the page shows until its script runs: the same top as the first step. An address with choices in it, such as
 * /book?step=3, leads to another step, so then the first question stays out of sight. It is one screen tall, because
 * otherwise the foot of the page would show below it and then jump away.
 */
function Waiting() {
  return (
    <div className={`${frame} min-h-[100svh]`}>
      <p className="eyebrow">Book a session</p>
      <h1 className={`${title} plain-address-only`}>{questions[0]}</h1>
      <div className={progress} aria-hidden>
        {steps.map((label, i) => (
          <span key={label} className="flex flex-1 items-center gap-2 text-sm font-bold text-mist-400 sm:gap-3">
            <span className={`${circle} border-white/15`}>{i + 1}</span>
            <span className="hidden sm:inline">{label}</span>
            {i < steps.length - 1 && <span className="h-px flex-1 bg-white/10" />}
          </span>
        ))}
      </div>
      <div className="mt-10 h-96 animate-pulse rounded-[1.75rem] bg-white/[0.03]" />
    </div>
  );
}
