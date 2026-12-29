/** The portrait and this overlay share a 3:2 frame and focal point. */
export function CelestialArch() {
  return (
    <svg viewBox="0 0 1536 1024" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden>
      <defs>
        <linearGradient id="arch-ink" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#b47729" stopOpacity=".84" />
          <stop offset=".65" stopColor="#c2873c" stopOpacity=".52" />
          <stop offset="1" stopColor="#d09c5c" stopOpacity="0" />
        </linearGradient>
        <path id="north-star" d="M0-32Q3-4 23 0Q3 4 0 32Q-3 4-23 0Q-3-4 0-32" />
      </defs>
      <g transform="translate(850 494)" stroke="url(#arch-ink)" strokeWidth="1.8">
        <path d="M-422 114A438 438 0 0 1-148-412M155-410A438 438 0 0 1 422 114" />
        <path d="M-468 132A486 486 0 0 1-128-469M128-469A486 486 0 0 1 468 132" strokeDasharray="2 11" strokeWidth="4" />
        <path d="M-501 146A522 522 0 0 1-141-503M141-503A522 522 0 0 1 501 146" strokeWidth="1.5" />
      </g>
      <g fill="#b37a30">
        <use href="#north-star" transform="translate(428 233) scale(1.15)" />
        <use href="#north-star" transform="translate(548 126) scale(.55)" />
        <use href="#north-star" transform="translate(299 369) scale(.65)" />
        <use href="#north-star" transform="translate(1234 177) scale(.9)" />
        <use href="#north-star" transform="translate(1342 291) scale(.44)" />
        <circle cx="483" cy="118" r="6" /><circle cx="375" cy="403" r="5" />
        <circle cx="1152" cy="127" r="5" /><circle cx="1262" cy="337" r="6" />
      </g>
    </svg>
  );
}

export function StarLine() {
  return (
    <svg viewBox="0 0 54 18" width="54" height="18" aria-hidden>
      <path stroke="currentColor" d="M0 9h37" />
      <path fill="currentColor" d="M44 0Q45 8 53 9Q45 10 44 18Q43 10 35 9Q43 8 44 0" />
    </svg>
  );
}

const patterns = {
  chart: (
    <>
      <rect x="18" y="18" width="52" height="52" rx="2" />
      <path d="M18 18 70 70M18 70 70 18M18 44 44 18 70 44 44 70Z" />
      <circle cx="44" cy="44" r="6" fill="var(--wash)" />
      <circle cx="44" cy="44" r="1.8" fill="currentColor" />
    </>
  ),
  love: (
    <>
      <path d="M44 67C32 56 16 45 16 33a15 15 0 0 1 28-7 15 15 0 0 1 28 7C72 45 56 56 44 67Z" />
      <path d="M44 26C65 60 22 61 44 26ZM22 33q0-7 7-8M66 33q0-7-7-8" />
      <circle cx="44" cy="44" r="2" fill="currentColor" />
    </>
  ),
  career: (
    <>
      <path d="M11 65 37 31l14 18 10-13 18 29H11ZM37 65l14-16M25 47l9-4 4 5 5-8M37 31V13q8-4 18 1v11q-9-5-18-1" />
      <path d="M17 70h54" /><circle cx="20" cy="29" r="6" />
    </>
  ),
  matching: (
    <>
      <circle cx="32" cy="47" r="20" /><circle cx="56" cy="47" r="20" />
      <circle cx="32" cy="47" r="15" /><circle cx="56" cy="47" r="15" />
      <path d="m33 22-4-6m26 6 4-6M44 10l2 7 6 2-6 2-2 7-2-7-6-2 6-2Z" />
    </>
  ),
  aura: (
    <>
      <path d="M20 58C12 40 29 12 44 12s32 28 24 46M27 55c-5-16 7-34 17-34s22 18 17 34M14 60q30 25 60 0M25 58q19 13 38 0" />
      <path d="M44 32q2 12 12 13-10 1-12 13-2-12-12-13 10-1 12-13Z" />
    </>
  ),
  lotus: (
    <>
      <path d="M44 64Q22 43 44 17 66 43 44 64ZM44 64Q17 58 19 30q9 0 15 7m10 27q27-6 25-34-9 0-15 7" />
      <path d="M44 64q-28 6-35-19l12 1m23 18q28 6 35-19l-12 1M44 64V41M20 71h48" />
      <circle cx="44" cy="34" r="1.5" fill="currentColor" />
    </>
  ),
};

export type Motif = keyof typeof patterns;

export function MotifArt({ motif }: { motif: Motif }) {
  return (
    <svg aria-hidden width="88" height="88" viewBox="0 0 88 88" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="44" cy="44" r="42" strokeDasharray="0.25 5.7" opacity=".55" />
      {patterns[motif]}
    </svg>
  );
}
