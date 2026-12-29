/** The night sky that sits behind every page: stars, slow clouds of colour and a little grain. */
export function Sky() {
  return (
    <div className="sky" aria-hidden>
      <div className="sky-stars sky-stars-far" />
      <div className="sky-stars animate-twinkle" />
      <div
        className="sky-blob animate-drift"
        style={{ width: "46vw", height: "46vw", left: "-12vw", top: "-14vw", background: "#69223c", opacity: 0.27 }}
      />
      <div
        className="sky-blob animate-drift-slow"
        style={{ width: "36vw", height: "36vw", right: "-10vw", top: "28vh", background: "#813751", opacity: 0.16 }}
      />
      <div
        className="sky-blob animate-drift"
        style={{ width: "42vw", height: "42vw", left: "22vw", bottom: "-24vw", background: "#593647", opacity: 0.2 }}
      />
      <div className="grain" />
    </div>
  );
}
