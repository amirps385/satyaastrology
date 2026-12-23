// The names used on the wheel and the chart, and the small sums that go with them.
// Everything is counted the Indian (sidereal) way: 0 degrees is the start of Mesh, or Aries.

export type GrahaId = "sun" | "moon" | "mars" | "mercury" | "jupiter" | "venus" | "saturn" | "rahu" | "ketu";

/** The twelve signs, in order. Each is 30 degrees wide. */
export const signs: { hi: string; en: string }[] = [
  { hi: "मेष", en: "Aries" },
  { hi: "वृषभ", en: "Taurus" },
  { hi: "मिथुन", en: "Gemini" },
  { hi: "कर्क", en: "Cancer" },
  { hi: "सिंह", en: "Leo" },
  { hi: "कन्या", en: "Virgo" },
  { hi: "तुला", en: "Libra" },
  { hi: "वृश्चिक", en: "Scorpio" },
  { hi: "धनु", en: "Sagittarius" },
  { hi: "मकर", en: "Capricorn" },
  { hi: "कुंभ", en: "Aquarius" },
  { hi: "मीन", en: "Pisces" },
];

/** The twenty-seven nakshatras, in order. Each is 13 degrees 20 minutes wide. */
export const nakshatras: { hi: string; en: string }[] = [
  { hi: "अश्विनी", en: "Ashwini" },
  { hi: "भरणी", en: "Bharani" },
  { hi: "कृत्तिका", en: "Krittika" },
  { hi: "रोहिणी", en: "Rohini" },
  { hi: "मृगशिरा", en: "Mrigashira" },
  { hi: "आर्द्रा", en: "Ardra" },
  { hi: "पुनर्वसु", en: "Punarvasu" },
  { hi: "पुष्य", en: "Pushya" },
  { hi: "आश्लेषा", en: "Ashlesha" },
  { hi: "मघा", en: "Magha" },
  { hi: "पूर्वा फाल्गुनी", en: "Purva Phalguni" },
  { hi: "उत्तरा फाल्गुनी", en: "Uttara Phalguni" },
  { hi: "हस्त", en: "Hasta" },
  { hi: "चित्रा", en: "Chitra" },
  { hi: "स्वाति", en: "Swati" },
  { hi: "विशाखा", en: "Vishakha" },
  { hi: "अनुराधा", en: "Anuradha" },
  { hi: "ज्येष्ठा", en: "Jyeshtha" },
  { hi: "मूल", en: "Mula" },
  { hi: "पूर्वाषाढ़ा", en: "Purva Ashadha" },
  { hi: "उत्तराषाढ़ा", en: "Uttara Ashadha" },
  { hi: "श्रवण", en: "Shravana" },
  { hi: "धनिष्ठा", en: "Dhanishta" },
  { hi: "शतभिषा", en: "Shatabhisha" },
  { hi: "पूर्वा भाद्रपद", en: "Purva Bhadrapada" },
  { hi: "उत्तरा भाद्रपद", en: "Uttara Bhadrapada" },
  { hi: "रेवती", en: "Revati" },
];

/** The nine grahas, with the short form used in a Hindi kundli and a colour for the bead. */
export const grahas: Record<GrahaId, { hi: string; short: string; en: string; colour: string; size: number }> = {
  sun: { hi: "सूर्य", short: "सू", en: "Sun", colour: "#ff9f43", size: 1.35 },
  moon: { hi: "चंद्र", short: "चं", en: "Moon", colour: "#f1edff", size: 1.25 },
  mars: { hi: "मंगल", short: "मं", en: "Mars", colour: "#ff5546", size: 1 },
  mercury: { hi: "बुध", short: "बु", en: "Mercury", colour: "#2fce90", size: 0.9 },
  jupiter: { hi: "गुरु", short: "गु", en: "Jupiter", colour: "#ffd45e", size: 1.15 },
  venus: { hi: "शुक्र", short: "शु", en: "Venus", colour: "#ffc9ee", size: 1 },
  saturn: { hi: "शनि", short: "श", en: "Saturn", colour: "#8ba4ff", size: 1.1 },
  rahu: { hi: "राहु", short: "रा", en: "Rahu", colour: "#d6a069", size: 0.9 },
  ketu: { hi: "केतु", short: "के", en: "Ketu", colour: "#a9bf9d", size: 0.9 },
};

/** Where the sky stands at one moment. Every number is a sidereal longitude in degrees, from 0 up to 360. */
export type Sky = { at: number; ascendant: number; planets: { id: GrahaId; longitude: number }[] };

export const turn = (degrees: number) => ((degrees % 360) + 360) % 360;
/** 0 for Mesh to 11 for Meen. */
export const signOf = (longitude: number) => Math.floor(turn(longitude) / 30);
/** 0 for Ashwini to 26 for Revati. */
export const nakshatraOf = (longitude: number) => Math.floor((turn(longitude) * 27) / 360);
/** The house, 1 to 12, when the sign that is rising is the first house. */
export const houseOf = (longitude: number, ascendant: number) => ((signOf(longitude) - signOf(ascendant) + 12) % 12) + 1;
