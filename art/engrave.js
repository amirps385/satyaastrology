// Draws what is cut into the brass of the wheel. White is cut, black is the untouched surface.
// One unit is the radius of the wheel. The bands must match "ring" in src/components/sky/layout.ts.
// Angles run the way the zodiac does, against the clock, from the right-hand side. 0 is the start of Mesh.
window.engrave = function (size, font, signs, stars) {
  const c = document.createElement("canvas"); c.width = c.height = size; const g = c.getContext("2d"); const U = size / 2 * 0.985; const RAD = Math.PI / 180;
  g.fillStyle = "#000"; g.fillRect(0, 0, size, size); g.strokeStyle = g.fillStyle = "#fff"; g.lineCap = "butt";
  const at = (deg, r) => [size / 2 + Math.cos(deg * RAD) * r * U, size / 2 - Math.sin(deg * RAD) * r * U];
  const ray = (deg, a, b, w) => { g.lineWidth = w * U; g.beginPath(); g.moveTo(...at(deg, a)); g.lineTo(...at(deg, b)); g.stroke(); };
  const ring = (r, w) => { g.lineWidth = w * U; g.beginPath(); g.arc(size / 2, size / 2, r * U, 0, 7); g.stroke(); };
  const gem = (deg, r, w, h) => { g.save(); g.translate(...at(deg, r)); g.rotate((90 - deg) * RAD); g.beginPath(); g.moveTo(0, -h * U); g.lineTo(w * U, 0); g.lineTo(0, h * U); g.lineTo(-w * U, 0); g.closePath(); g.fill(); g.restore(); };
  const word = (text, deg, r, px, room, face, bold) => { g.save(); g.translate(...at(deg, r)); g.rotate((90 - deg) * RAD); g.textAlign = "center"; g.textBaseline = "alphabetic"; let s = px * U; g.font = `${s}px "${face}"`; const w = g.measureText(text).width; if (w > room * U) { s *= (room * U) / w; g.font = `${s}px "${face}"`; } const m = g.measureText("मकर"); const y = (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2; g.fillText(text, 0, y); g.lineJoin = 'round'; g.lineWidth = bold * U; g.strokeText(text, 0, y); g.restore(); };
  // the outer ring: a scale of 360 degrees, then the twelve signs
  for (let d = 0; d < 360; d++) { if (d % 30 === 0) continue; ray(d, 0.985, d % 10 === 0 ? 0.957 : d % 5 === 0 ? 0.964 : 0.971, d % 5 === 0 ? 0.003 : 0.002); }
  ring(0.95, 0.0028); ring(0.86, 0.0028);
  for (let i = 0; i < 12; i++) { ray(i * 30, 0.985, 0.86, 0.0045); gem(i * 30 + 3.6, 0.905, 0.0075, 0.0145); gem(i * 30 + 26.4, 0.905, 0.0075, 0.0145); word(signs[i], i * 30 + 15, 0.902, 0.069, 0.3, font, 0.0022); }
  // the inner ring: 27 nakshatras, each with its four quarters, 108 marks in all
  for (let i = 0; i < 108; i++) if (i % 4) ray((i * 360) / 108, 0.829, 0.818, 0.0022);
  ring(0.815, 0.0022); ring(0.7585, 0.0022);
  for (let i = 0; i < 27; i++) { ray((i * 360) / 27, 0.829, 0.7585, 0.0028); word(stars[i], ((i + 0.5) * 360) / 27, 0.7845, 0.0385, 0.15, font, 0.0006); }
  return c;
};
