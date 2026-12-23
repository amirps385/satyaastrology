import type { Sky } from "@/lib/zodiac";
import { startWheel, type Size } from "./wheelScene";

/*
 * The 3D wheel runs in here, away from the page. However busy the graphics card is, the page scrolls and answers clicks.
 * The page sends what has changed, and the wheel answers once: "ready", or "failed" if this computer cannot draw it.
 */

export type ToWheel =
  | { type: "start"; canvas: OffscreenCanvas; size: Size; sky: Sky; engraving: string; dial: string }
  | { type: "turn"; face: number; chart: number }
  | { type: "point"; x: number; y: number }
  | { type: "resize"; size: Size }
  | { type: "show"; visible: boolean };

export type FromWheel = "ready" | "failed";

let wheel: Awaited<ReturnType<typeof startWheel>> | undefined;
const early: ToWheel[] = []; // what arrives before the wheel is ready
const answer = (message: FromWheel) => (self as unknown as Worker).postMessage(message);

function tell(message: ToWheel) {
  if (!wheel) early.push(message);
  else if (message.type === "turn") wheel.turn(message.face, message.chart);
  else if (message.type === "point") wheel.point(message.x, message.y);
  else if (message.type === "resize") wheel.resize(message.size);
  else if (message.type === "show") wheel.setVisible(message.visible);
}

self.onmessage = async ({ data }: MessageEvent<ToWheel>) => {
  if (data.type !== "start") return tell(data);
  try {
    wheel = await startWheel(data);
    early.splice(0).forEach(tell);
    answer("ready");
  } catch {
    answer("failed");
  }
};
