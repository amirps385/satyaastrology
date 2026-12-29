// The ring has nine digits in numerology mode and 27 lunar divisions in Moon mode.
export function Dial({ moon }: { moon: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="-124 -124 248 248" className="mx-auto w-36 text-gold-200 sm:w-48 lg:w-56">
      <defs>
        <radialGradient id="dial-glow">
          <stop stopColor="#af80ff" stopOpacity=".44" />
          <stop offset="1" stopColor="#af80ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dial-gold" x1=".2" y1="0" x2=".8" y2="1">
          <stop stopColor="#fffae7" />
          <stop offset=".62" stopColor="#f7d386" />
          <stop offset="1" stopColor="#d9915a" />
        </linearGradient>
      </defs>
      <circle r="124" fill="url(#dial-glow)" />
      <g fill="none" stroke="currentColor" strokeWidth=".8">
        <circle r="108" opacity=".45" />
        <circle r="101" strokeDasharray="1 4" opacity=".6" />
        <circle r="72" opacity=".55" />
        <circle r="66" strokeDasharray="1 4" />
        {moon ? Array.from({ length: 27 }, (_, index) => (
          <g key={index} transform={`rotate(${index * 360 / 27})`}>
            <path d="M0 -73V-97" opacity=".4" />
            <circle cy="-86" r="2" fill="currentColor" />
          </g>
        )) : Array.from({ length: 9 }, (_, index) => (
          <g key={index} transform={`rotate(${index * 40})`}>
            <path d="M0 -60L52 30H-52Z" opacity=".34" />
            <text y="-80" textAnchor="middle" className="display" fill="currentColor" stroke="none"
              fontSize="18" transform={`rotate(${-index * 40} 0 -86)`}>{index + 1}</text>
          </g>
        ))}
      </g>
      <g fill="url(#dial-gold)">
        {[0, 90, 180, 270].map((angle) => (
          <path key={angle} transform={`rotate(${angle})`} d="M0 -120L2 -110L10 -108L2 -106L0 -96L-2 -106L-10 -108L-2 -110Z" />
        ))}
        {moon ? (
          <>
            <path d="M1 -44A44 44 0 1 0 44 14A40 40 0 0 1 1 -44" />
            <path d="M23 -40Q25 -23 38 -22Q25 -20 23 -4Q21 -20 8 -22Q21 -23 23 -40" />
          </>
        ) : (
          <path d="M0 -28Q3 -4 22 0Q3 4 0 28Q-3 4 -22 0Q-3 -4 0 -28" />
        )}
      </g>
    </svg>
  );
}
