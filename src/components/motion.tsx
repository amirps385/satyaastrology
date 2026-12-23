import type { CSSProperties, ReactNode } from "react";

export const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number];

/*
 * Scroll reveals are done with CSS and one small script in the page head (see RevealScript),
 * not with React. That way the words are on screen as soon as the HTML arrives, even on a slow
 * phone, and they are never hidden if the larger scripts fail to load.
 */

/**
 * Fades and lifts its children into place the first time they scroll into view. With "opening" it is the top of a page:
 * that is there with the first picture of the page, faint, and brightens by itself without waiting for any script.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
  opening = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  opening?: boolean;
}) {
  return (
    <div
      className={`${opening ? "opening" : "reveal"} ${className}`}
      style={{ "--d": `${delay}s`, "--y": `${y}px` } as CSSProperties}
      suppressHydrationWarning
    >
      {children}
    </div>
  );
}

/** A group whose items arrive one after another. Use StaggerItem for each child. */
export function Stagger({
  children,
  className = "",
  gap = 0.05,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
}) {
  return (
    <div className={`stagger ${className}`} style={{ "--gap": `${gap}s` } as CSSProperties}>
      {children}
    </div>
  );
}

export function StaggerItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`reveal ${className}`} suppressHydrationWarning>
      {children}
    </div>
  );
}
