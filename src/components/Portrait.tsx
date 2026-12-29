import Image from "next/image";

/** How wide the picture is on the screen, so that a small frame never fetches a large file. */
const shownWidth = {
  lg: "(min-width: 1024px) 28rem, (min-width: 480px) 24rem, 90vw",
  sm: "(min-width: 640px) 11rem, 6rem",
  xs: "(min-width: 640px) 6rem, 5rem",
};

/**
 * A person's picture. Without a photo it shows their initials inside rings of their own colours.
 * With a photo (a file in the public folder), the photo fills the same frame.
 */
export function Portrait({
  monogram,
  tones,
  photo,
  name,
  note,
  className = "",
  size = "lg",
  width = "w-full",
  corners = "rounded-[1.75rem]",
  atTop = false,
}: {
  monogram: string;
  tones: [string, string];
  photo?: string;
  name?: string;
  /** A small label over the picture. It is shown only while there is no photo. */
  note?: string;
  className?: string;
  size?: "xs" | "sm" | "lg";
  /** The width class. It is a prop because two width classes on one element fight each other. */
  width?: string;
  corners?: string;
  /** For a picture on the first screen of a page: the browser fetches it at once and does not wait for scrolling. */
  atTop?: boolean;
}) {
  const [a, b] = tones;
  return (
    <div
      className={`relative isolate grid aspect-[4/5] place-items-center overflow-hidden ${width} ${corners} ${className}`}
      style={{ background: `radial-gradient(120% 90% at 30% 10%, ${a}33 0%, transparent 60%), radial-gradient(110% 90% at 80% 100%, ${b}40 0%, transparent 60%), #120e36` }}
    >
      <div className="absolute inset-0 opacity-50 [background:radial-gradient(1px_1px_at_20%_30%,#fff_50%,transparent_51%),radial-gradient(1px_1px_at_70%_20%,#fff_50%,transparent_51%),radial-gradient(1px_1px_at_40%_80%,#fff_50%,transparent_51%),radial-gradient(1px_1px_at_85%_65%,#fff_50%,transparent_51%)]" aria-hidden />
      {!photo && (
        <div className={`relative grid place-items-center ${size === "lg" ? "h-[58%]" : "h-[62%]"} aspect-square`}>
          <span className="absolute inset-0 animate-spin-slower rounded-full border border-dashed border-white/25" aria-hidden />
          <span className="absolute inset-[9%] animate-breathe rounded-full blur-xl" style={{ background: `linear-gradient(135deg, ${a}, ${b})`, opacity: 0.55 }} aria-hidden />
          <span className="absolute inset-[12%] rounded-full p-px" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }} aria-hidden>
            <span className="block h-full w-full rounded-full bg-[#150f3c]" />
          </span>
          <span className={`display relative font-light text-mist-50 ${size === "lg" ? "text-[clamp(3rem,7vw,5rem)]" : size === "xs" ? "text-xl" : "text-2xl sm:text-4xl"}`}>{monogram}</span>
        </div>
      )}
      {photo && (
        <Image
          src={photo}
          alt={name ? `Portrait of ${name}` : ""}
          fill
          sizes={shownWidth[size]}
          loading={atTop ? "eager" : "lazy"}
          fetchPriority={atTop ? "high" : undefined}
          className="object-cover"
        />
      )}
      {note && !photo && (
        <p className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-black/25 px-3 py-1 text-[0.68rem] font-semibold tracking-wide text-mist-200 backdrop-blur">
          {note}
        </p>
      )}
    </div>
  );
}
