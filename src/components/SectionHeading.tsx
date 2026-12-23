import type { ReactNode } from "react";
import { Reveal } from "./motion";

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const centred = align === "center";
  return (
    <Reveal className={`${centred ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="display mt-4 text-[clamp(2rem,4.4vw,3.4rem)] font-normal text-mist-50">{title}</h2>
      {children && <div className="mt-5 text-[1.02rem] leading-relaxed text-mist-300">{children}</div>}
    </Reveal>
  );
}
