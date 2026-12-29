import { nakshatraOf, nakshatras, signOf, signs } from "@/lib/zodiac";

export type Tool = "numerology" | "moon";
export const firstYear = { numerology: 1900, moon: 1946 };

export function inputError(tool: Tool, date: string, time: string, now: number) {
  const birth = new Date(date + "T00:00:00Z");
  if (!/^\d{4}-\d\d-\d\d$/.test(date) || !Number.isFinite(birth.getTime()) || birth.toISOString().slice(0, 10) !== date) {
    return "Please enter a valid date of birth.";
  }
  if (birth.getUTCFullYear() < firstYear[tool]) return `Please choose a birth year from ${firstYear[tool]} onwards.`;

  const today = new Date(now + 330 * 60_000).toISOString().slice(0, 10);
  const cutoff = (Number(today.slice(0, 4)) - 18) + today.slice(4);
  if (date > today) return "Your birth date must be in the past.";
  if (date > cutoff) return "These tools are for adults aged 18 and over.";
  if (tool === "moon" && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    return "Enter your exact time of birth in Indian Standard Time, including minutes.";
  }
  return "";
}

const numberThemes = [
  { theme: "Initiative", day: "What could you start today without waiting for someone else to go first?", path: "Which decision would you like to make in your own way?" },
  { theme: "Partnership", day: "Who could help you see the other side of a disagreement?", path: "What would a more equal share of responsibilities look like at home?" },
  { theme: "Expression", day: "What would you like to say in your own words today?", path: "Which creative interest would you keep up even without an audience?" },
  { theme: "Structure", day: "What small routine could make tomorrow morning easier?", path: "Which part of your week deserves a regular place in your calendar?" },
  { theme: "Curiosity", day: "What familiar task could you try doing a different way?", path: "Which new experience would you like to make room for this year?" },
  { theme: "Care", day: "Who might appreciate a few minutes of your full attention?", path: "When you make time for others, what do you want to keep for yourself?" },
  { theme: "Inquiry", day: "What would you like to understand before you give an answer?", path: "Which question keeps bringing you back to a book or a teacher?" },
  { theme: "Responsibility", day: "What promise could you follow through on today?", path: "Which measure of success matters to you even if nobody else sees it?" },
  { theme: "Completion", day: "What is one loose end you could tie up this afternoon?", path: "Which commitment has run its course, and how would you like to close it?" },
];

function reduceDigits(digits: string) {
  const stages = [];
  let n: number;
  do {
    stages.push(digits.split("").join(" + "));
    n = digits.split("").reduce((sum, digit) => sum + Number(digit), 0);
    digits = String(n);
  } while (n > 9);
  return { value: n, steps: [...stages, digits].join(" → "), ...numberThemes[n - 1] };
}

export function numerology(date: string) {
  const [year, month, day] = date.split("-");
  return { birth: reduceDigits(day), path: reduceDigits(day + month + year) };
}

// In sidereal order, starting with Aries.
const signQuestions = [
  "Where would taking the first step yourself feel more useful than waiting for an invitation?",
  "What small comfort makes a new place feel like home to you?",
  "Which idea becomes clearer when you say it aloud to someone you trust?",
  "When you need support, what do you wish someone would ask you?",
  "What is something you are proud of that you rarely talk about?",
  "Which everyday detail could you simplify to make space for rest?",
  "In a recent compromise, what did each person need to feel heard?",
  "What would help you speak more openly with someone you trust?",
  "Which conversation recently changed your mind about a place or a person?",
  "What is one responsibility you could share instead of carrying alone?",
  "Which group gives you room to disagree and still feel welcome?",
  "Which piece of music or art captures a feeling you find hard to describe?",
];

export async function moonReading(date: string, time: string) {
  const { skyAt } = await import("@/lib/sky");
  const instant = Date.parse(`${date}T${time}:00+05:30`);
  const moon = skyAt(instant).planets.find((planet) => planet.id === "moon");
  if (!moon || !Number.isFinite(moon.longitude)) throw new Error("Moon position unavailable");
  const sign = signOf(moon.longitude);
  const star = nakshatraOf(moon.longitude);
  // Truncate rather than rounding a position just inside one sign into the next.
  const minutes = Math.floor((moon.longitude % 30) * 60);
  return {
    sign: signs[sign],
    star: nakshatras[star],
    position: `${Math.floor(minutes / 60)}° ${minutes % 60}′`,
    prompt: signQuestions[sign],
  };
}
