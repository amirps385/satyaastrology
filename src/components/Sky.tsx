/** The night sky that sits behind every page: stars, slow clouds of colour and a little grain. */
export function Sky() {
  return (
    <div className="sky" aria-hidden>
      <div className="sky-stars sky-stars-far" />
      <div className="sky-stars animate-twinkle" />
      <div
        className="sky-blob animate-drift"
        style={{ width: "46vw", height: "46vw", left: "-12vw", top: "-14vw", background: "#5b3bd6" }}
      />
      <div
        className="sky-blob animate-drift-slow"
        style={{ width: "36vw", height: "36vw", right: "-10vw", top: "28vh", background: "#b04ad8", opacity: 0.26 }}
      />
      <div
        className="sky-blob animate-drift"
        style={{ width: "42vw", height: "42vw", left: "22vw", bottom: "-24vw", background: "#1fa6c9", opacity: 0.2 }}
      />
      <div className="grain" />
    </div>
  );
}
