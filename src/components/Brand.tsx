import Link from "next/link";

/** The mark: a small aura orb beside the name. */
export function Brand({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-3 ${className}`} aria-label="Universal Aura Hub, home">
      <span className="relative grid h-9 w-9 place-items-center">
        <span className="absolute inset-0 rounded-full bg-aura-violet/40 blur-md transition-opacity duration-500 group-hover:opacity-100" />
        <span className="orb h-6 w-6" style={{ boxShadow: "0 0 18px 2px rgba(167,139,250,0.7)" }} />
        <span className="absolute inset-0 rounded-full border border-gold-300/40" />
      </span>
      <span className="leading-none">
        <span className="display-sm block text-[1.15rem] font-medium text-mist-50">Universal Aura Hub</span>
      </span>
    </Link>
  );
}
