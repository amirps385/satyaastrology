import type { ReactNode } from "react";
import { Reveal } from "./motion";

/** The top of an inside page: a small label, a large title and a short introduction. */
export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="relative mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-8 lg:pb-14 lg:pt-20">
      <div
        className="pointer-events-none absolute right-[6%] top-6 hidden h-56 w-56 animate-breathe rounded-full bg-aura-violet/20 blur-3xl lg:block"
        aria-hidden
      />
      <Reveal opening>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display mt-4 max-w-4xl text-[clamp(2.3rem,5.6vw,4.3rem)] font-normal text-mist-50">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-mist-300">{children}</div>}
      </Reveal>
    </header>
  );
}
