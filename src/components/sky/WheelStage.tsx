"use client";

import type { MotionValue } from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Sky } from "@/lib/zodiac";
import { LightWheel } from "./LightWheel";
import type { FromWheel, ToWheel } from "./wheel.worker";

const SETTINGS = ["(prefers-reduced-motion: reduce)", "(min-width: 64rem)", "(pointer: fine)"];

/**
 * Is this a computer that should draw the wheel in 3D? Phones and tablets get the light wheel, which looks the same
 * and loads ten times faster. So does anyone who asked for less movement or to save data. This only asks what the
 * browser knows: opening a 3D canvas just to test it would freeze a slow computer for a moment.
 */
function wants3d() {
  const [calm, wide, mouse] = SETTINGS.map((query) => window.matchMedia(query).matches);
  if (calm || !wide || !mouse || !("WebGL2RenderingContext" in window)) return false;
  if (!("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return false;
  const device = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  return !device.connection?.saveData && (device.deviceMemory ?? 8) > 2;
}

function watchSettings(onChange: () => void) {
  const all = SETTINGS.map((query) => window.matchMedia(query));
  all.forEach((setting) => setting.addEventListener("change", onChange));
  return () => all.forEach((setting) => setting.removeEventListener("change", onChange));
}

/** The place of the wheel beside the words. It starts as the light wheel, and on a computer the 3D wheel takes over. */
export function WheelStage({ sky, face, chart }: { sky?: Sky; face: MotionValue<number>; chart: MotionValue<number> }) {
  const use3d = useSyncExternalStore(watchSettings, wants3d, () => false);
  const place = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [covered, setCovered] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const box = place.current;
    if (!use3d || !sky || !box) return;
    let end = () => {};
    let fading: ReturnType<typeof setTimeout> | undefined;

    const begin = () => {
      // A canvas can be handed to a worker only once, so each start makes its own.
      const canvas = document.createElement("canvas");
      canvas.className = "h-full w-full";
      box.append(canvas);
      const size = () => ({ width: box.clientWidth, height: box.clientHeight, ratio: window.devicePixelRatio });
      const worker = new Worker(new URL("./wheel.worker.ts", import.meta.url), { type: "module" });
      const send = (message: ToWheel, given: Transferable[] = []) => worker.postMessage(message, given);

      const surface = canvas.transferControlToOffscreen();
      send({ type: "start", canvas: surface, size: size(), sky, engraving: "/sky/engraving.webp", dial: "/sky/dial.webp" }, [surface]);

      const turn = () => send({ type: "turn", face: face.get(), chart: chart.get() });
      turn();
      const stops = [face.on("change", turn), chart.on("change", turn)];
      const point = (event: PointerEvent) =>
        send({ type: "point", x: (event.clientX / window.innerWidth) * 2 - 1, y: (event.clientY / window.innerHeight) * 2 - 1 });
      window.addEventListener("pointermove", point, { passive: true });
      const sizes = new ResizeObserver(() => box.clientWidth > 0 && send({ type: "resize", size: size() }));
      sizes.observe(box);
      // It draws only while it is on screen.
      const watcher = new IntersectionObserver(([entry]) => send({ type: "show", visible: entry.isIntersecting }), { rootMargin: "80px" });
      watcher.observe(box);

      // If this computer cannot draw it, the light wheel stays, and gets its planets.
      const giveUp = () => {
        end();
        setFailed(true);
      };
      worker.onmessage = ({ data }: MessageEvent<FromWheel>) => {
        if (data !== "ready") return giveUp();
        setReady(true);
        fading = setTimeout(() => setCovered(true), 900);
      };
      worker.onerror = giveUp;

      end = () => {
        end = () => {};
        stops.forEach((stop) => stop());
        window.removeEventListener("pointermove", point);
        sizes.disconnect();
        watcher.disconnect();
        worker.terminate();
        canvas.remove();
      };
    };
    // Reading and clicking come first, so this waits for a quiet moment.
    const idle = "requestIdleCallback" in window ? requestIdleCallback(begin, { timeout: 1500 }) : undefined;
    const timer = idle === undefined ? setTimeout(begin, 400) : undefined;

    return () => {
      if (idle !== undefined) cancelIdleCallback(idle);
      clearTimeout(timer);
      clearTimeout(fading);
      end();
      setReady(false);
      setCovered(false);
      setFailed(false);
    };
  }, [use3d, sky, face, chart]);

  return (
    <div className="relative aspect-square w-full">
      {!covered && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-0" : ""}`}>
          <LightWheel sky={sky} face={face} chart={chart} sizes="40rem" planets={!use3d || failed} eager />
        </div>
      )}
      {use3d && (
        // The drawing is larger than the wheel, and its edge fades out, so light and stars never stop at a straight line.
        <div
          ref={place}
          aria-hidden
          className={`absolute -inset-[17.57%] h-[135.14%] w-[135.14%] max-w-none transition-opacity duration-700 [mask-image:radial-gradient(closest-side,#000_84%,transparent)] ${ready ? "" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
