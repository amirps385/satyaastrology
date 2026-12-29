import { ArrowRight, ArrowUpRight, CalendarDays, Hash, Languages, MapPin, MoonStar, Video, UsersRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CelestialArch, MotifArt, StarLine, type Motif } from "@/components/home/CelestialArt";
import { FaqSection } from "@/components/home/FaqSection";
import { SessionPicker } from "@/components/home/SessionPicker";
import { SkyRibbon } from "@/components/home/SkyRibbon";
import { Topic } from "@/components/home/Topic";
import { bio, sessions, site } from "@/lib/content";
import { guides } from "@/lib/guides";
import styles from "./home.module.css";

const topics: { motif: Motif; title: string; slug: string; question: string; preparation: string }[] = [
  {
    motif: "chart", title: "Kundli reading", slug: "kundli-reading",
    question: "Which parts of my birth chart speak to what I’m going through now?",
    preparation: "Bring your birth date, time and place. If the time is uncertain, tell Satya so she can explain what that changes.",
  },
  {
    motif: "love", title: "Love & relationships", slug: "relationship-love-guidance",
    question: "How do I bring up the conversation I keep putting off?",
    preparation: "Think of one moment you wish had gone differently. You can talk it through without sharing anyone else’s private details.",
  },
  {
    motif: "career", title: "Career & work", slug: "career-job-guidance",
    question: "Should I take a new role or give my current job more time?",
    preparation: "Bring your birth details and the options you’re weighing. Consider what you’d like to keep about your current work.",
  },
  {
    motif: "matching", title: "Kundli matching", slug: "marriage-compatibility",
    question: "What should we talk through before we decide to marry?",
    preparation: "Have both birth dates, times and places ready. Ask your partner for permission before sharing their details.",
  },
  {
    motif: "aura", title: "Aura & energy", slug: "aura-reading",
    question: "Why do I feel so different after spending time with certain people?",
    preparation: "Bring a recent example. Satya explores it through a spiritual reading, and you choose what feels helpful.",
  },
  {
    motif: "lotus", title: "Meditation", slug: "meditation-mindfulness",
    question: "How do I begin when I can’t sit still for long?",
    preparation: "Find a comfortable seat and a few quiet minutes. You can start with an ordinary sound in the room.",
  },
];

const tools = [
  { id: "moon", icon: MoonStar, title: "Find your Moon sign", copy: "Use your birth date and time in India to see your rashi and nakshatra." },
  { id: "numerology", icon: Hash, title: "Calculate your numbers", copy: "See how your birth date adds up to your birth number and life path number." },
];

const steps = [
  { icon: UsersRound, title: "Choose a practitioner", copy: "Explore a Kundli reading, meditation or a conversation about something on your mind.", href: "/practitioners", label: "Meet the practitioners" },
  { icon: CalendarDays, title: "Pick a time", copy: "Choose 30 or 60 minutes and a time in IST. You’ll see the full session price before you confirm.", href: "/book", label: "Preview booking" },
  { icon: Video, title: "Meet one-to-one", copy: "See how an online session works, from joining the room to looking at a birth chart together.", href: "/preview/session", label: "Tour the session room" },
];

export default function HomePage() {
  return (
    <>
      <div className={styles.home}>
        <section className={styles.hero}>
          <div className={styles.portrait}>
            <Image src="/satya-hero.webp" width={1536} height={1024} alt="Satya Bhavna by the lake in Udaipur, AI-assisted portrait" unoptimized preload />
            <CelestialArch />
          </div>
          <div className={styles.container}>
            <div className={styles.opening}>
              <p className={styles.label}><StarLine /> Vedic astrology & spiritual guidance</p>
              <h1>Your Kundli, explained<br />by <em>Satya Bhavna</em></h1>
              <p className={styles.lead}>
                Bring a question about love, work or a change in your life. Explore your birth chart with Satya in a private video, voice or chat session.
              </p>
              <SessionPicker />
            </div>
          </div>
        </section>

        <SkyRibbon />

        <section id="sessions" className={`${styles.container} ${styles.section}`}>
          <div className={styles.headline}>
            <h2>What’s on your <em>mind?</em></h2>
            <Link className={styles.more} href="/services">View all {sessions.length} sessions <ArrowRight size={17} aria-hidden /></Link>
          </div>
          <div className={styles.topics}>
            {topics.map(({ motif, title, slug, question, preparation }) => (
              <Topic key={slug} slug={slug} title={title} artwork={<MotifArt motif={motif} />}>
                <blockquote>“{question}”</blockquote>
                <p>{sessions.find((s) => s.slug === slug)?.description}</p>
                <p>{preparation}</p>
              </Topic>
            ))}
          </div>
        </section>

        <section className={styles.tools}>
          <div className={styles.container}>
            <div>
              <p className={styles.label}><StarLine /> Free tools</p>
              <h2>Start with your <em>birth date</em></h2>
              <p>No sign-up needed. Your details stay in this browser.</p>
              <Link className={styles.more} href="/kundli">Draw your free Kundli <ArrowRight size={17} aria-hidden /></Link>
            </div>
            {tools.map(({ id, icon: Icon, title, copy }) => (
              <Link key={id} href={`/tools#${id}`}>
                <Icon aria-hidden size={34} strokeWidth={1.3} />
                <h3>{title} <ArrowUpRight aria-hidden size={20} /></h3>
                <p>{copy}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className={`${styles.container} ${styles.story}`}>
          <div className={styles.study}>
            <Image src="/satya-study.webp" alt="Satya Bhavna at her desk, AI-assisted portrait" width={960} height={1200} unoptimized />
          </div>
          <div>
            <p className={styles.label}><StarLine /> Meet your guide</p>
            <h2>Satya Bhavna</h2>
            <p>{bio.short}</p>
            <blockquote>“{bio.approach}”</blockquote>
            <p className={styles.detail}><MapPin aria-hidden size={18} /> {site.city}</p>
            <p className={styles.detail}><Languages aria-hidden size={18} /> {site.languages.join(" · ")}</p>
            <div className={styles.actions}>
              <Link className={styles.primary} href="/about">About Satya <ArrowRight size={17} aria-hidden /></Link>
              <Link className={styles.textLink} href="/practitioners/satya-bhavna">See her sessions</Link>
            </div>
          </div>
        </section>

        <section className={`${styles.container} ${styles.section} ${styles.library}`}>
          <div className={styles.headline}>
            <h2>Guides for <em>everyday life</em></h2>
            <Link className={styles.more} href="/guides">All guides <ArrowRight size={17} aria-hidden /></Link>
          </div>
          <div className={styles.columns}>
            {guides.slice(0, 3).map(({ slug, title, category, readTime, image }) => (
              <Link key={slug} href={`/guides/${slug}`}>
                <div><Image alt="" src={image} width={840} height={560} unoptimized /></div>
                <p>{category} <span>·</span> {readTime}</p>
                <h3>{title} <ArrowUpRight size={21} aria-hidden /></h3>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.formats}>
          <div className={styles.container}>
            <div>
              <p className={styles.label}><StarLine /> Preview only</p>
              <h2>More ways to explore</h2>
              <p>Two ideas under consideration. Neither is open for booking yet.</p>
            </div>
            <div>
              <Link href="/experiences#report">Read a sample career report <ArrowUpRight aria-hidden size={19} /></Link>
              <Link href="/experiences#workshop">Try a group meditation exercise <ArrowUpRight aria-hidden size={19} /></Link>
            </div>
          </div>
        </section>

        <section className={`${styles.container} ${styles.section} ${styles.steps}`} id="how-it-works">
          <h2>How a session <em>works</em></h2>
          <div className={styles.columns}>
            {steps.map(({ icon: Icon, title, copy, href, label }) => (
              <div key={title}>
                <Icon aria-hidden size={27} strokeWidth={1.45} />
                <h3>{title}</h3>
                <p>{copy}</p>
                <Link className={styles.more} href={href}>{label} <ArrowRight aria-hidden size={16} /></Link>
              </div>
            ))}
          </div>
        </section>
      </div>
      <FaqSection />
    </>
  );
}
