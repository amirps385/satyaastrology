import { CircleAlert } from "lucide-react";

export type Birth = { date: string; time: string; accuracy: "exact" | "approximate" | "unknown"; place: string };
export const noBirth: Birth = { date: "", time: "", accuracy: "exact", place: "" };

/** Today in India, and the latest date of birth that makes someone 18 today. Both as "2026-12-24". */
export type BirthLimits = { today: string; latest: string };

export function birthLimits(today: string): BirthLimits {
  // 18 years before a 29 February there was no 29 February, so the day before it counts.
  const latest = `${Number(today.slice(0, 4)) - 18}${today.slice(4)}`.replace("-02-29", "-02-28");
  return { today, latest };
}

/** What is wrong with the date, in words. Empty when it is right, and while nothing is typed. */
function dateProblem(date: string, limits: BirthLimits, second: boolean) {
  if (date === "") return "";
  if (date < "1900-01-01" || date > limits.today) return "Please check the year.";
  if (date > limits.latest) return second ? "Both people must be 18 or over." : "Sessions are for adults aged 18 and over.";
  return "";
}

/** The first thing that is still missing, in words. Empty when everything is there. */
export function birthMissing(birth: Birth, limits: BirthLimits, second = false) {
  const the = second ? "the other person's" : "the";
  if (birth.date === "") return `Add ${the} date of birth.`;
  const problem = dateProblem(birth.date, limits, second);
  if (problem) return problem;
  if (birth.accuracy !== "unknown" && birth.time === "") return `Add ${the} time of birth, or say you do not know it.`;
  if (birth.place.trim().length < 2) return `Add ${the} place of birth.`;
  return "";
}

const answers = [
  ["exact", "Exact"],
  ["approximate", "About right"],
  ["unknown", "I do not know it"],
] as const;

const timeNote = {
  exact: "",
  approximate:
    "If the time is not exact, the ascendant, the houses and the periods can shift. Your practitioner will tell you what is certain and what is not.",
  unknown:
    "Without a birth time, the chart cannot show the ascendant, the houses or exact periods. Your practitioner will explain what can still be read.",
};

/** The birth details of one person. Kundli matching shows it twice: once for the client and once for the other person. */
export function BirthFields({
  id,
  title,
  why,
  birth,
  onChange,
  limits,
  second = false,
  children,
}: {
  /** Keeps the two sets of fields apart on one page. */
  id: string;
  title: string;
  why: string;
  birth: Birth;
  onChange: (birth: Birth) => void;
  limits: BirthLimits;
  second?: boolean;
  children?: React.ReactNode;
}) {
  const problem = dateProblem(birth.date, limits, second);
  return (
    <section aria-labelledby={`${id}-title`} className="glass rounded-3xl p-6 sm:p-7">
      <h2 id={`${id}-title`} className="font-bold text-mist-50">
        {title}
      </h2>
      <p className="mt-1 text-sm text-mist-300">{why}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-mist-200">
          Date of birth
          <input
            type="date"
            className="field mt-2"
            min="1900-01-01"
            max={limits.latest}
            value={birth.date}
            aria-invalid={problem !== ""}
            aria-describedby={problem ? `${id}-date-error` : undefined}
            onChange={(e) => onChange({ ...birth, date: e.target.value })}
          />
          {problem && (
            <span id={`${id}-date-error`} className="mt-2 flex gap-1.5 text-xs font-semibold text-gold-200">
              <CircleAlert className="h-4 w-4 shrink-0" /> {problem}
            </span>
          )}
        </label>
        <label className="block text-sm font-semibold text-mist-200">
          Time of birth
          <input
            type="time"
            className="field mt-2 disabled:opacity-40"
            value={birth.time}
            disabled={birth.accuracy === "unknown"}
            onChange={(e) => onChange({ ...birth, time: e.target.value })}
          />
        </label>
      </div>
      <fieldset className="mt-4">
        <legend className="text-sm font-semibold text-mist-200">How sure are you of the time?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {answers.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={birth.accuracy === value}
              onClick={() => onChange({ ...birth, accuracy: value })}
              className={`rounded-full border px-4 py-2 text-sm font-bold transition-all ${
                birth.accuracy === value
                  ? "border-gold-300 bg-gold-300 text-ink-900"
                  : "border-white/15 bg-white/5 text-mist-200 hover:border-white/30"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        {timeNote[birth.accuracy] && (
          <p role="status" className="mt-3 flex gap-2 text-xs leading-relaxed text-gold-100">
            <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
            {timeNote[birth.accuracy]}
          </p>
        )}
      </fieldset>
      <label className="mt-4 block text-sm font-semibold text-mist-200">
        Place of birth
        <input
          type="text"
          className="field mt-2"
          placeholder="City, state, country"
          value={birth.place}
          onChange={(e) => onChange({ ...birth, place: e.target.value })}
        />
      </label>
      {children}
    </section>
  );
}
