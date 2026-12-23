import { sessions } from "@/lib/content";

function Row({ names, reverse = false }: { names: string[]; reverse?: boolean }) {
  const line = [...names, ...names];
  return (
    <div className="mask-fade-x overflow-hidden">
      <ul
        className="flex w-max animate-marquee items-center gap-10 py-3"
        style={reverse ? { animationDirection: "reverse", animationDuration: "75s" } : undefined}
      >
        {line.map((name, i) => (
          <li key={i} className="flex items-center gap-10 whitespace-nowrap" aria-hidden={i >= names.length}>
            <span className="display text-[1.7rem] font-light italic text-mist-200/70">{name}</span>
            <span className="text-gold-300/70">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two slow lines of session names, moving in opposite directions. */
export function SessionsMarquee() {
  const names = sessions.map((s) => s.name);
  const half = Math.ceil(names.length / 2);
  return (
    <section aria-label="Sessions offered" className="when-near border-y border-white/10 bg-white/[0.02] py-5 [--tall:103.5px]">
      <Row names={names.slice(0, half)} />
      <Row names={names.slice(half)} reverse />
    </section>
  );
}
