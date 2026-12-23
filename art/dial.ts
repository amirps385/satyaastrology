import { CanvasTexture, SRGBColorSpace } from "three";

const PAPER: CanvasRenderingContext2DSettings = { willReadFrequently: true };

/** The enamel dial: the colours of the aura from the middle outwards, fine golden rays, and stars. */
export function paintDial() {
  const n = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = n;
  const pen = canvas.getContext("2d", PAPER);
  if (pen) {
    const m = n / 2;
    const glow = pen.createRadialGradient(m, m, 0, m, m, m);
    glow.addColorStop(0, "#c58cf0");
    glow.addColorStop(0.16, "#8a5be0");
    glow.addColorStop(0.36, "#4630b4");
    glow.addColorStop(0.62, "#1e1668");
    glow.addColorStop(0.86, "#0e0a3a");
    glow.addColorStop(1, "#050317");
    pen.fillStyle = glow;
    pen.fillRect(0, 0, n, n);
    // fine rays, longer at every third one
    pen.strokeStyle = "rgba(255, 224, 160, 0.16)";
    for (let i = 0; i < 108; i++) {
      const a = (i / 108) * Math.PI * 2;
      pen.lineWidth = i % 9 === 0 ? 2 : 1;
      pen.beginPath();
      pen.moveTo(m + Math.cos(a) * m * 0.3, m - Math.sin(a) * m * 0.3);
      pen.lineTo(m + Math.cos(a) * m * (i % 9 === 0 ? 0.93 : i % 3 === 0 ? 0.6 : 0.46), m - Math.sin(a) * m * (i % 9 === 0 ? 0.93 : i % 3 === 0 ? 0.6 : 0.46));
      pen.stroke();
    }
    // stars, always the same ones
    let seed = 11;
    const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 260; i++) {
      const a = next() * Math.PI * 2;
      const r = Math.sqrt(0.08 + next() * 0.86) * m * 0.97;
      const bright = next();
      pen.fillStyle = bright > 0.7 ? "rgba(255, 236, 190, 0.95)" : "rgba(226, 216, 255, 0.6)";
      pen.beginPath();
      pen.arc(m + Math.cos(a) * r, m + Math.sin(a) * r, 0.7 + bright * bright * 1.9, 0, 7);
      pen.fill();
    }
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
