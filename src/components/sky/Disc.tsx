/** The pictures of the wheel. They are photographs of the 3D wheel itself; art/README.md says how they are made. */
function Picture({ name, sizes, className, eager }: { name: "wheel" | "light"; sizes?: string; className?: string; eager?: boolean }) {
  const set = (type: string) => (name === "light" ? `/sky/light.${type}` : `/sky/wheel-640.${type} 640w, /sky/wheel-900.${type} 900w, /sky/wheel-1200.${type} 1200w`);
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img
        src={name === "light" ? "/sky/light.webp" : "/sky/wheel-1200.webp"}
        srcSet={name === "light" ? undefined : set("webp")}
        sizes={sizes}
        alt=""
        width={1200}
        height={1200}
        draggable={false}
        decoding="async"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager && name === "wheel" ? "high" : undefined}
        className={`absolute inset-0 h-full w-full select-none ${className ?? ""}`}
      />
    </picture>
  );
}

/** The engraved brass, which may turn. */
export const Brass = (props: { sizes: string; className?: string; eager?: boolean }) => <Picture name="wheel" {...props} />;
/** The light on the brass, which stays where it is while the brass turns under it. */
export const Light = (props: { eager?: boolean }) => <Picture name="light" {...props} />;

/** The whole wheel as an ornament, turning slowly. */
export function Disc({ sizes, className = "" }: { sizes: string; className?: string }) {
  return (
    <div className={`relative aspect-square ${className}`} aria-hidden>
      <div className="wheel-turn absolute inset-0">
        <Brass sizes={sizes} />
      </div>
      <Light />
      <span className="orb orb-lit absolute left-[42.5%] top-[42.5%] w-[15%]" />
    </div>
  );
}
