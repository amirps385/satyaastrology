import Link from "next/link";

export function Brand({ className = "" }: { className?: string }) {
  return (
    <Link href="/#content" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="Universal Aura Hub, home">
      <svg viewBox="-32 -32 64 64" className="size-11 shrink-0 text-gold-300 transition-transform duration-700 group-hover:rotate-12" fill="none" stroke="currentColor" aria-hidden>
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 30})`}>
            <path d="M0 -9 Q-11 -17 0 -27 Q11 -17 0 -9Z" strokeWidth="1.7" />
            <path d="M0 -14V-22" />
            <circle cy="-30" r="1.4" fill="currentColor" stroke="none" />
          </g>
        ))}
        <circle r="8.5" strokeWidth="2" />
        <path d="M0-7Q1-1 7 0Q1 1 0 7Q-1 1-7 0Q-1-1 0-7" fill="currentColor" />
      </svg>
      <span className="display-sm whitespace-nowrap text-[1.14rem] font-medium sm:text-xl">Universal Aura Hub</span>
    </Link>
  );
}
