// Makes every picture of the wheel in public/sky. Run it from the web folder:
//   npm install --no-save esbuild puppeteer-core @fontsource/tiro-devanagari-hindi
//   node art/make.mjs
// It needs Google Chrome. If Chrome is somewhere else, give its place in the CHROME variable.
import fs from "node:fs";
import path from "node:path";
import * as esbuild from "esbuild";
import puppeteer from "puppeteer-core";
import sharp from "sharp";

const out = path.resolve("public/sky");
fs.mkdirSync(out, { recursive: true });
const bundle = async (entry, name) => {
  const made = await esbuild.build({ entryPoints: [entry], bundle: true, format: "iife", globalName: name, write: false, alias: { "@": path.resolve("src") }, logLevel: "error" });
  return made.outputFiles[0].text;
};
const bytes = (address) => Buffer.from(address.split(",")[1], "base64");

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"],
});
const page = (await browser.pages())[0];
page.on("pageerror", (error) => console.error("ERROR", error.message));

// 1. the engraving, with the names from src/lib/zodiac.ts. Four long names are shortened the way almanacs do.
const shorter = { "पूर्वा फाल्गुनी": "पू. फाल्गुनी", "उत्तरा फाल्गुनी": "उ. फाल्गुनी", "पूर्वा भाद्रपद": "पू. भाद्रपद", "उत्तरा भाद्रपद": "उ. भाद्रपद" };
const font = fs.readFileSync("node_modules/@fontsource/tiro-devanagari-hindi/files/tiro-devanagari-hindi-devanagari-400-normal.woff2").toString("base64");
await page.setContent(`<style>@font-face{font-family:"Tiro";src:url(data:font/woff2;base64,${font})}</style>`);
await page.addScriptTag({ content: await bundle("src/lib/zodiac.ts", "Zodiac") });
await page.addScriptTag({ content: fs.readFileSync("art/engrave.js", "utf8") });
const engraving = await page.evaluate(async (shorter) => {
  await document.fonts.load('80px "Tiro"', "मेष");
  const { signs, nakshatras } = window.Zodiac;
  return window.engrave(2048, "Tiro", signs.map((s) => s.hi), nakshatras.map((n) => shorter[n.hi] ?? n.hi)).toDataURL("image/png");
}, shorter);
await sharp(bytes(engraving)).resize(1600).toColourspace("b-w").webp({ quality: 78, effort: 6 }).toFile(`${out}/engraving.webp`);

// 2. the photographs of the 3D wheel
await page.addScriptTag({ content: await bundle("art/photograph.ts", "Studio") });
const dial = bytes(await page.evaluate(() => window.Studio.dialPicture()));
const shot = async (size, kind) => bytes(await page.evaluate((e, size, kind) => window.Studio.photograph(e, size, kind), engraving, size, kind));
const disc = await shot(2400, "disc");
const even = await shot(700, "even");
const lit = await shot(700, "lit");
await Promise.race([browser.close(), new Promise((done) => setTimeout(done, 3000))]);

await sharp(dial).resize(900).webp({ quality: 84, effort: 6 }).toFile(`${out}/dial.webp`);
await Promise.all(
  [640, 900, 1200].flatMap((size) => [
    sharp(disc).resize(size).avif({ quality: 52, effort: 5 }).toFile(`${out}/wheel-${size}.avif`),
    sharp(disc).resize(size).webp({ quality: 74, alphaQuality: 88, effort: 6 }).toFile(`${out}/wheel-${size}.webp`),
  ]),
);

// 3. the light: how much darker or brighter each place is under the lamps than in even light
const raw = (picture) => sharp(picture).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const [a, b] = await Promise.all([raw(even), raw(lit)]);
const light = Buffer.alloc(a.data.length);
const brightness = (d, i) => d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
for (let i = 0; i < light.length; i += 4) {
  const e = brightness(a.data, i);
  const l = brightness(b.data, i);
  const darker = l < e;
  const strength = darker ? Math.min(0.82, (1 - (l + 1) / (e + 1)) * 1.12) : Math.min(0.46, ((l - e) / (256 - e)) * 0.62);
  light.set(darker ? [26, 9, 24] : [255, 243, 205], i);
  light[i + 3] = Math.round(strength * Math.min(a.data[i + 3], b.data[i + 3]));
}
const lamp = () => sharp(light, { raw: { width: a.info.width, height: a.info.height, channels: 4 } }).resize(600).blur(0.7);
await lamp().avif({ quality: 50, effort: 5 }).toFile(`${out}/light.avif`);
await lamp().webp({ quality: 60, alphaQuality: 72, effort: 6 }).toFile(`${out}/light.webp`);

for (const file of fs.readdirSync(out).sort()) console.log(`${Math.round(fs.statSync(path.join(out, file)).size / 1024)} KB  ${file}`);
process.exit(0);
