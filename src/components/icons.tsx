import type { SVGProps } from "react";
import type { KindId } from "@/lib/content";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* A zodiac wheel. */
export function AstrologerIcon(props: IconProps) {
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return {
      x1: (24 + Math.cos(a) * 12).toFixed(2),
      y1: (24 + Math.sin(a) * 12).toFixed(2),
      x2: (24 + Math.cos(a) * 19).toFixed(2),
      y2: (24 + Math.sin(a) * 19).toFixed(2),
    };
  });
  return (
    <svg {...base} {...props}>
      <circle cx="24" cy="24" r="19" />
      <circle cx="24" cy="24" r="12" />
      {ticks.map((t, i) => (
        <line key={i} {...t} />
      ))}
      <path d="M24 17.5l1.7 4.8 4.8 1.7-4.8 1.7-1.7 4.8-1.7-4.8-4.8-1.7 4.8-1.7z" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* A guiding star. */
export function GuideIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M24 4l3.6 16.4L44 24l-16.4 3.6L24 44l-3.6-16.4L4 24l16.4-3.6z" />
      <path d="M10.5 10.5l5 5M37.5 10.5l-5 5M10.5 37.5l5-5M37.5 37.5l-5-5" opacity="0.6" />
      <circle cx="24" cy="24" r="3" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* Rings of light around a centre. */
export function AuraIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="24" cy="24" r="4.5" fill="currentColor" stroke="none" />
      <circle cx="24" cy="24" r="10" />
      <circle cx="24" cy="24" r="15.5" strokeDasharray="2 4" />
      <circle cx="24" cy="24" r="20.5" opacity="0.55" />
    </svg>
  );
}

/* A seated figure. */
export function MeditationIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="24" cy="11" r="4.5" />
      <path d="M24 17.5c-5.5 2.2-8.6 7.2-9.6 13.5M24 17.5c5.5 2.2 8.6 7.2 9.6 13.5" />
      <path d="M7 38c5.2-6.4 11.6-7.4 17-3 5.4-4.4 11.8-3.4 17 3" />
      <path d="M12 43h24" opacity="0.6" />
    </svg>
  );
}

export function KindIcon({ kind, ...props }: IconProps & { kind: KindId }) {
  if (kind === "astrologer") return <AstrologerIcon {...props} />;
  if (kind === "guide") return <GuideIcon {...props} />;
  if (kind === "aura") return <AuraIcon {...props} />;
  return <MeditationIcon {...props} />;
}

const small = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function InstagramIcon(props: IconProps) {
  return (
    <svg {...small} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg {...small} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M13.2 20.8v-7.3h2.3l.4-2.8h-2.7V9.2c0-.9.4-1.5 1.5-1.5h1.3V5.3c-.4-.1-1.2-.2-2.1-.2-2.2 0-3.6 1.3-3.6 3.7v1.9H8.2v2.8h2.1v7.3" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg {...small} {...props}>
      <path d="M4 20l1.3-4.5A8 8 0 1 1 8.6 19z" />
      <path d="M9.4 8.9c-.3 1.4.5 3 1.8 4.3 1.3 1.3 2.9 2.1 4.3 1.8" />
    </svg>
  );
}

/** Stands for "languages": the first letter of the Hindi alphabet. */
export function ScriptIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <text x="12" y="19.5" textAnchor="middle" fontSize="23" fontWeight="700" fill="currentColor">
        अ
      </text>
    </svg>
  );
}
