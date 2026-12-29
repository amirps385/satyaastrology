# The wheel and the fonts

The brass wheel in Today’s sky and Free Kundli shows the sky for a given time and place. The twelve signs stand on the outer ring and the twenty-seven nakshatras on the inner one. Today’s sky uses Udaipur, while Free Kundli uses the selected birthplace. Visitors switch between the wheel and a North Indian chart with the buttons below it.

## Where the sky comes from

`src/lib/sky.ts` works it out in the visitor's browser with the `astronomy-engine` library.

- Sidereal zodiac, with the Lahiri offset.
- Rahu is the mean node, and Ketu stands opposite.
- The first house is the whole rising sign.

On 22 December 2026 it was compared with Swiss Ephemeris 2.10.03 at 1,500 random moments between 2020 and 2050:

- 15,000 sign positions compared, none different.
- The nakshatra of the Moon compared 1,500 times, none different.
- The largest gap was 20 arcseconds, for Venus. The rising point was within 0.1 arcseconds.

The wheel is an ornament with true positions. It is not the chart service for clients' own kundlis, which is still to be chosen and tested.

## Satya should check

- the spelling of the twelve signs and the twenty-seven nakshatras (`src/lib/zodiac.ts`)
- the mean node for Rahu and Ketu, if she uses the true node instead
- one chart on the page against her own software, for the same minute in Udaipur

## Two versions of one wheel

- **Laptops and desktops** get the 3D wheel: `src/components/sky/wheelScene.ts`. It runs in a worker, so the page never waits for it.
- **Phones, tablets, and anyone who asked for less movement** get the light wheel: two pictures and a drawing, in `LightWheel.tsx` and `RisingWheel.tsx`. It loads no 3D code.

Both take their places from `src/components/sky/layout.ts`, so they always agree.

## Changing the pictures

The pictures in `public/sky` are made from the 3D wheel itself. After changing a name, the engraving or the brass, run this in the `web` folder:

```powershell
npm install --no-save esbuild puppeteer-core @fontsource/tiro-devanagari-hindi
```

```powershell
node art/make.mjs
```

It needs Google Chrome. The names are set in Tiro Devanagari Hindi, an open font.

## The fonts

Headings are set in Fraunces and text in Manrope. Both are open fonts, and their licences are beside them in `src/app/fonts`. The files there are cut from the full fonts and hold only what the site uses:

| File | Used for | Weights |
|---|---|---|
| `fraunces-large.woff2` | headlines | 300 to 400 |
| `fraunces-large-italic.woff2` | the slanted words in headlines | 300 to 400 |
| `fraunces-small.woff2` | card titles, prices, the name of the site | 400 to 500 |
| `manrope.woff2` | all other text | 400 to 800 |

The rupee sign is in all of them except the slanted one. Without it, a browser fetches a whole extra file for that one character.

Two things need a new cut first:

- **a weight that is not in the table.** Until then the browser shows the nearest one, or thickens the letters itself.
- **a letter outside plain English and Western European text,** such as the ā in "Rāhu", or any accented letter in the slanted file. Until then that letter appears in another font. Hindi is not affected: it always comes from the visitor's own device.

Change the lists at the top of `art/fonts.py`, and the weights in `src/app/layout.tsx` if they changed. Then run these in the `web` folder. The script needs Python.

```powershell
npm install --no-save @fontsource-variable/fraunces@5.3.2 @fontsource-variable/manrope@5.3.2
```

```powershell
python -m pip install fonttools brotli
```

```powershell
python art/fonts.py
```
