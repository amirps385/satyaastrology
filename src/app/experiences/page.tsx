import { ArrowDown, ArrowRight, Sparkle } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Reports and workshops",
  description: "Read a sample Kundli career report and try a short practice from a proposed group meditation workshop. Both formats are previews.",
};

const outline = [
  ["5 min", "Arrive", "Find a seat that feels comfortable. Choose a sound in the room to return to during the practice."],
  ["15 min", "Listen together", "Follow a few spoken prompts, then practise in silence. When your attention wanders, come back to the sound you chose."],
  ["10 min", "Take it home", "Write down one place in your day where you could pause and listen. Anyone who wants to can share their idea with the group."],
];

function SessionLink({ session, children }: { session: string; children: string }) {
  return (
    <Link
      href={`/book?p=satya-bhavna&s=${session}`}
      className="group mt-7 inline-flex items-center gap-3 py-2 text-sm font-bold text-gold-200 hover:text-gold-100"
    >
      {children}
      <ArrowRight className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden />
    </Link>
  );
}

export default function ExperiencesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 text-[#fffaf1] sm:px-8 lg:pt-16">
      <header className="mx-auto max-w-3xl text-center">
        <p className="eyebrow">Proposed formats</p>
        <h1 className="display mt-4 text-[clamp(2.5rem,6vw,4.6rem)]">
          Reports &amp; <em className="text-gold-200">workshops</em>
        </h1>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-mist-200 sm:text-lg">
          Read a sample career report or try a minute of guided listening. Both previews are free to explore. Neither format is open for booking.
        </p>
        <nav aria-label="Jump to a preview" className="mt-6 flex flex-wrap justify-center gap-x-7 gap-y-2 text-sm font-bold text-gold-200">
          <a href="#report" className="inline-flex items-center gap-2 py-2 hover:underline">Kundli report <ArrowDown size={15} aria-hidden /></a>
          <a href="#workshop" className="inline-flex items-center gap-2 py-2 hover:underline">Meditation workshop <ArrowDown size={15} aria-hidden /></a>
        </nav>
      </header>

      <article id="report" className="mt-10 grid scroll-mt-24 items-start gap-7 border-t border-gold-300/20 pt-10 sm:mt-14 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:pt-14">
        <Image
          src="/editorial/chart.webp"
          alt=""
          width={840}
          height={560}
          unoptimized
          className="w-full rounded-2xl lg:sticky lg:top-28"
        />
        <div>
          <p className="eyebrow">Sample Kundli report · Preview only</p>
          <h2 className="display mt-4 text-4xl sm:text-5xl">Should I take the promotion?</h2>
          <p className="mt-5 leading-7 text-mist-200">
            In this fictional reading, Asha designs furniture. A new role would put her in charge of five designers.
            She loves mentoring people, but she worries she’ll spend her days in meetings instead of at the drawing board.
          </p>
          <section className="mt-7 rounded-2xl bg-[#fff7e8] p-6 text-[#422334] sm:p-8">
            <div className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#863650]">
              <Sparkle size={16} className="fill-current" aria-hidden />Asha’s reading
            </div>
            <h3 className="display-sm text-2xl">Two kinds of creative work</h3>
            <p className="mt-3 leading-7">
              In your chart, Venus sits in the tenth house, the part of a Kundli associated with work and public life.
              One way to read Venus here is through your eye for proportion. Think of the last time you helped a junior
              designer see why a chair felt too heavy. Did you enjoy that conversation as much as drawing the chair?
            </p>
            <p className="mt-4 leading-7">
              If you did, mentoring could give you another way to use that eye. The detail to look for in the offer
              is how much time you’ll spend reviewing designs with people, and how much you’ll spend managing schedules.
            </p>
            <h3 className="display-sm mt-6 border-t border-[#863650]/20 pt-5 text-2xl">Before you answer</h3>
            <p className="mt-3 leading-7">
              Ask to see a typical week on the team lead’s calendar. Mark the hours you’d spend designing, coaching and
              coordinating. Which of those blocks would you want to protect first?
            </p>
          </section>
          <SessionLink session="career-job-guidance">Preview a one-to-one career session</SessionLink>
        </div>
      </article>

      <article id="workshop" className="mt-12 grid scroll-mt-24 items-start gap-7 border-t border-gold-300/20 pt-10 lg:mt-20 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:pt-14">
        <Image
          src="/editorial/lotus.webp"
          alt=""
          width={840}
          height={560}
          unoptimized
          className="w-full rounded-2xl lg:sticky lg:top-28"
        />
        <div>
          <p className="eyebrow">Meditation workshop · Preview only</p>
          <h2 className="display mt-4 text-4xl sm:text-5xl">A pause between sounds</h2>
          <p className="mt-5 leading-7 text-mist-200">
            A proposed 30-minute practice for a small group. You can join in with your eyes open, and you can keep your reflections to yourself.
          </p>
          <ol className="mt-6 divide-y divide-gold-300/20 border-y border-gold-300/20">
            {outline.map(([time, title, text]) => (
              <li key={title} className="grid grid-cols-[4rem_1fr] gap-3 py-5">
                <span className="pt-1 text-sm font-bold text-gold-200">{time}</span>
                <div>
                  <h3 className="display-sm text-2xl">{title}</h3>
                  <p className="mt-2 leading-7 text-mist-200">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <section className="mt-7 rounded-2xl bg-[#fff7e8] p-6 text-[#422334] sm:p-8">
            <h3 className="display-sm text-2xl">Try one minute now</h3>
            <p className="mt-3 leading-7">
              Listen for the farthest sound you can hear. Give it a few moments. Now find the nearest one, perhaps
              the brush of a sleeve. Let both sounds share your attention. As the minute ends, notice which sound you hear next.
            </p>
          </section>
          <SessionLink session="meditation-mindfulness">Preview a one-to-one meditation session</SessionLink>
        </div>
      </article>
    </div>
  );
}
