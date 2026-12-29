// One place for everything the pages show: contact details, prices, sessions and people.
// Today these are fixed values. When the database is connected, the same shapes are read from MongoDB.

export type Mode = "video" | "voice" | "chat";
export type GroupId = "astrology" | "aura" | "healing" | "guidance";
export type KindId = "astrologer" | "guide" | "aura" | "meditation";

export const site = {
  name: "Universal Aura Hub",
  tagline: "A space to be heard, understood and rediscover yourself.",
  phone: "+91 8920347535",
  phoneHref: "tel:+918920347535",
  whatsappHref: "https://wa.me/918920347535",
  email: "universalaurahub@gmail.com",
  city: "Udaipur, India",
  hours: "Every day, 10 am to 10 pm",
  languages: ["Hindi", "English", "Urdu", "Sanskrit"],
  instagram: "https://www.instagram.com/unive.rsalaura4/",
  facebook: "https://www.facebook.com/people/Universal-Aura-Hub/61585191338098/",
  helpline: { name: "Tele-MANAS", number: "14416", href: "tel:14416" },
};

// Starting prices. In the finished site Satya edits these in the admin rate chart.
export const rates = [
  { minutes: 30, price: 500, label: "30 minutes" },
  { minutes: 60, price: 1000, label: "One hour" },
] as const;

export const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export const notices = {
  practice:
    "Readings, aura, healing and guidance sessions are spiritual practices. They are not a treatment for any illness, pain or health condition, and they do not replace care from a doctor or a mental-health professional.",
  medical: "We do not give medical advice.",
  adults: "For adults aged 18 and over.",
  helpline:
    "If you are in distress or thinking of harming yourself, please call Tele-MANAS on 14416. It is free and open 24 hours. Universal Aura Hub is not an emergency service.",
  healing: "This is a spiritual practice. It is not a treatment for any illness, pain or health condition.",
  counselling:
    "Counselling by psychologists is not available on this website yet. If you need psychological help, please see a qualified mental-health professional.",
  cancel:
    "You can cancel up to 24 hours before your session for a full refund. Inside 24 hours you can move the session once, at no extra cost. If we have to cancel, you choose a full refund or a new time.",
};

export const kinds: { id: KindId; name: string; blurb: string; offers: string }[] = [
  {
    id: "astrologer",
    name: "Astrologer",
    blurb: "Your birth chart, read calmly and in plain words.",
    offers: "Kundli, numerology, tarot, palm and face reading, Vastu",
  },
  {
    id: "guide",
    name: "Spiritual guide",
    blurb: "Someone to talk to about relationships, direction and self-belief.",
    offers: "Relationships, confidence, self-discovery",
  },
  {
    id: "aura",
    name: "Aura and energy practitioner",
    blurb: "Gentle practices for when you feel heavy or drained.",
    offers: "Aura reading, Reiki, chakra balancing, crystals",
  },
  {
    id: "meditation",
    name: "Meditation teacher",
    blurb: "A guided practice to quiet the mind.",
    offers: "Guided meditation and mindfulness",
  },
];

export const groups: { id: GroupId; name: string; blurb: string; spiritualNote: boolean }[] = [
  {
    id: "astrology",
    name: "Astrology and readings",
    blurb: "Your birth chart, numerology, tarot, and palm, face and psychic reading, with Vastu guidance for your home.",
    spiritualNote: false,
  },
  { id: "aura", name: "Aura and energy", blurb: "Aura reading, cleansing and grounding practices.", spiritualNote: true },
  {
    id: "healing",
    name: "Healing sessions",
    blurb: "Reiki, chakra balancing, meditation and Satya's own Human Healing.",
    spiritualNote: true,
  },
  {
    id: "guidance",
    name: "Personal guidance",
    blurb: "Someone to talk to about relationships, stress and direction.",
    spiritualNote: false,
  },
];

export type Session = {
  slug: string;
  name: string;
  group: GroupId;
  kind: KindId;
  description: string;
  modes: Mode[];
  birthDetails?: boolean;
  /** Kundli matching: the booking also asks for the other person's birth details, and whether they agree. */
  twoPeople?: boolean;
  upload?: string;
};

const all: Mode[] = ["video", "voice", "chat"];

export const sessions: Session[] = [
  // Astrology and readings
  {
    slug: "kundli-reading",
    name: "Kundli Reading & Astrology",
    group: "astrology",
    kind: "astrologer",
    description:
      "A reading of your birth chart from your date, time and place of birth: your nature, your strengths and the themes of this period in your life.",
    modes: all,
    birthDetails: true,
  },
  {
    slug: "career-job-guidance",
    name: "Career & Job Guidance",
    group: "astrology",
    kind: "astrologer",
    description: "What your chart suggests about work and timing, to help you weigh a decision.",
    modes: all,
    birthDetails: true,
  },
  {
    slug: "dosha-guidance",
    name: "Spiritual Cleansing & Dosha Guidance",
    group: "astrology",
    kind: "astrologer",
    description: "A calm explanation of any doshas in your chart, with simple practices you can do yourself.",
    modes: all,
    birthDetails: true,
  },
  {
    slug: "marriage-compatibility",
    name: "Marriage & Compatibility Guidance",
    group: "astrology",
    kind: "astrologer",
    description: "Kundli matching for two people, and a talk about where you fit well and where you may need patience.",
    modes: all,
    birthDetails: true,
    twoPeople: true,
  },
  {
    slug: "numerology",
    name: "Numerology",
    group: "astrology",
    kind: "astrologer",
    description: "What the numbers in your date of birth and your name suggest about your nature and the period ahead.",
    modes: all,
    birthDetails: true,
  },
  {
    slug: "tarot-card-reading",
    name: "Tarot Card Reading",
    group: "astrology",
    kind: "astrologer",
    description: "A card reading on a question you bring, to help you see your situation from a new angle.",
    modes: all,
  },
  {
    slug: "palm-reading",
    name: "Palm Reading",
    group: "astrology",
    kind: "astrologer",
    description: "A reading of the lines and shape of your hands. You show your palms on video, or send photos when you book.",
    modes: ["video"],
    upload: "Photos of both palms (optional)",
  },
  {
    slug: "face-reading",
    name: "Face Reading",
    group: "astrology",
    kind: "astrologer",
    description: "A reading of character from the features of your face, on a video session.",
    modes: ["video"],
  },
  {
    slug: "psychic-reading",
    name: "Psychic Reading",
    group: "astrology",
    kind: "astrologer",
    description: "An intuitive reading on a question you bring. It offers an impression to reflect on, not a prediction or a promise.",
    modes: all,
  },
  {
    slug: "vastu-consultation",
    name: "Vastu Consultation",
    group: "astrology",
    kind: "astrologer",
    description:
      "Guidance on the layout and directions of your home or workplace, with simple changes you can make yourself. You can send a floor plan when you book.",
    modes: all,
    upload: "A floor plan or photos of the rooms (optional)",
  },
  // Aura and energy
  {
    slug: "aura-reading",
    name: "Aura Reading & Scanning",
    group: "aura",
    kind: "aura",
    description: "A reading of your aura and what it suggests about how you are at present.",
    modes: all,
  },
  {
    slug: "aura-cleansing",
    name: "Aura Cleansing",
    group: "aura",
    kind: "aura",
    description: "Mantra chanting, meditation and spiritual counselling, for times when you feel heavy or drained.",
    modes: all,
  },
  {
    slug: "aura-protection",
    name: "Aura Protection",
    group: "aura",
    kind: "aura",
    description: "Practices to help you stay steady and grounded around demanding people and places.",
    modes: all,
  },
  {
    slug: "negative-energy-management",
    name: "Negative Energy Management",
    group: "aura",
    kind: "aura",
    description: "For when you feel stuck or weighed down.",
    modes: all,
  },
  {
    slug: "personal-energy-protection",
    name: "Personal Energy & Protection",
    group: "aura",
    kind: "aura",
    description: "A longer session on keeping your own energy steady day to day.",
    modes: all,
  },
  // Healing sessions
  {
    slug: "reiki-healing",
    name: "Reiki Healing",
    group: "healing",
    kind: "aura",
    description: "A gentle, restful Reiki session to help you relax and unwind.",
    modes: all,
  },
  {
    slug: "emotional-inner-healing",
    name: "Emotional & Inner Healing",
    group: "healing",
    kind: "guide",
    description:
      "Time to talk through what is weighing on you and to find some ease. This is supportive conversation, not therapy.",
    modes: all,
  },
  {
    slug: "chakra-balancing",
    name: "Chakra Balancing",
    group: "healing",
    kind: "aura",
    description: "A session that works through the seven chakras, to help you feel more balanced.",
    modes: all,
  },
  {
    slug: "crystal-healing",
    name: "Crystal Healing & Guidance",
    group: "healing",
    kind: "aura",
    description: "A session that uses crystals as a focus for calm and intention, with simple practices to continue at home.",
    modes: all,
  },
  {
    slug: "human-healing",
    name: "Human Healing – Mind, Body & Soul",
    group: "healing",
    kind: "guide",
    description:
      "Satya's own approach, which brings listening, energy awareness and spiritual guidance together for the whole person.",
    modes: all,
  },
  {
    slug: "personalized-healing",
    name: "Personalized Healing Sessions",
    group: "healing",
    kind: "aura",
    description: "A session planned around you, combining the practices that suit your situation.",
    modes: all,
  },
  {
    slug: "meditation-mindfulness",
    name: "Meditation & Mindfulness",
    group: "healing",
    kind: "meditation",
    description: "A guided practice to quiet the mind.",
    modes: ["video", "voice"],
  },
  // Personal guidance
  {
    slug: "relationship-love-guidance",
    name: "Relationship & Love Guidance",
    group: "guidance",
    kind: "guide",
    description: "Talk through what is happening in your relationship and look at it with fresh eyes.",
    modes: all,
  },
  {
    slug: "stress-fear-anxiety",
    name: "Stress, Fear & Anxiety Management",
    group: "guidance",
    kind: "guide",
    description: "A listening ear and calming practices for stressful times.",
    modes: all,
  },
  {
    slug: "negative-thoughts",
    name: "Negative Thoughts & Emotional Release",
    group: "guidance",
    kind: "guide",
    description: "Simple ways to step back from thoughts that keep returning, and to let go of what you are holding.",
    modes: all,
  },
  {
    slug: "money-guidance",
    name: "Financial & Money Blockage Guidance",
    group: "guidance",
    kind: "guide",
    description: "A conversation about your worries around money and work. This is not financial advice.",
    modes: all,
  },
  {
    slug: "self-discovery",
    name: "Self-Discovery & Inner Transformation",
    group: "guidance",
    kind: "guide",
    description: "A deeper session on who you are, what you want and what holds you back.",
    modes: all,
  },
  {
    slug: "spiritual-counselling",
    name: "Spiritual Counselling",
    group: "guidance",
    kind: "guide",
    description: "A conversation about what is on your mind, from a spiritual point of view.",
    modes: all,
  },
  {
    slug: "confidence-self-belief",
    name: "Confidence & Self-Belief Guidance",
    group: "guidance",
    kind: "guide",
    description: "A session on trusting yourself.",
    modes: all,
  },
];

export type Practitioner = {
  slug: string;
  name: string;
  monogram: string;
  title: string;
  sample: boolean;
  /** True only for Satya, who owns the website and also practises on it. */
  founder?: boolean;
  kinds: KindId[];
  languages: string[];
  years: number;
  specialities: string[];
  about: string;
  hours: string;
  tones: [string, string];
  /** A picture in the public folder, for example "/satya.jpg". Without it the person's initials are shown. */
  photo?: string;
};

// Adapted from Satya's biography and her earlier account of her years of study.
// The short quotation on the homepage is verbatim from her introduction.
export const bio = {
  short:
    "Satya Bhavna is an astrologer and spiritual guide based in Udaipur. Her approach draws on about 35 years of personal study and practice, including time with her Guruji in Rishikesh.",
  approach: "I believe that healing begins with listening.",
  intro:
    "You can be ready to leave a job and still love the people you work with. You can care deeply for someone and feel unsure about a future together. When we talk, I want to hear both parts of your story.",
  listening:
    "If you’re still finding the words for what you feel, we can begin with a moment you keep coming back to. We’ll take it at your pace. You decide how much to share.",
  education:
    "At Bundelkhand University in Jhansi, I studied psychology as one of my BA subjects and went on to earn an MA in History. Both subjects made me curious about how people’s circumstances shape the choices they make.",
  path:
    "I was drawn to spirituality as a child. I’ve spent about 35 years reading, meditating and exploring astrology through my own practice. Some of the most important lessons came from my Guruji in Rishikesh.",
  nature:
    "I feel most at peace in nature. The quiet gives me room to think creatively and to see a familiar problem from a new angle. I try to bring that same openness to our conversations.",
  practice:
    "In a Kundli reading, we look at your birth chart together and relate it to the question you brought. My practice also includes palm and face reading, Reiki and chakra balancing. I’m interested in how people use colour and sound in spiritual practice.",
  healing:
    "I call my own approach Human Healing. We begin by talking about what’s weighing on you and when you notice it most. If you feel comfortable, I may guide you through a short meditation or an aura practice.",
  choice:
    "I believe in free will. My role is to help you see your choices more clearly. The decision is yours, and I respect that same freedom in everyone involved.",
  scope:
    "I offer spiritual guidance. I’m not a doctor or a psychologist. If you need medical or mental health care, I’ll encourage you to speak with a qualified professional.",
  directory:
    "Satya offers Vedic astrology, meditation and personal guidance for people facing changes at work or in their relationships.",
  profile:
    "For a Kundli reading, bring one question you’d like to explore. I’ll walk you through your birth chart in everyday language, and you can pause to ask about anything that catches your attention.",
  invitation:
    "If you’d rather talk without a chart, choose personal guidance. You can start by telling me about the last time the question came up and what you wish had gone differently.",
};

// Satya is real. The other three are invented, so that the directory can be judged with several people in it.
export const practitioners: Practitioner[] = [
  {
    slug: "satya-bhavna",
    name: "Satya Bhavna",
    monogram: "SB",
    title: "Astrologer and Spiritual Guide",
    sample: false,
    founder: true,
    kinds: ["astrologer", "guide", "aura", "meditation"],
    languages: ["Hindi", "English", "Urdu", "Sanskrit"],
    years: 35,
    specialities: ["Vedic astrology", "Aura reading", "Human Healing", "Meditation"],
    about: bio.directory,
    hours: "Every day, 10 am to 10 pm",
    tones: ["#f5a8e8", "#7c83ff"],
    // The file is in the public folder. Give a new photo a new file name, or visitors may see the old one for some hours.
    photo: "/satya.webp",
  },
  {
    slug: "sample-astrologer",
    name: "Acharya Dev",
    monogram: "AD",
    title: "Astrologer",
    sample: true,
    kinds: ["astrologer"],
    languages: ["Hindi", "English"],
    years: 12,
    specialities: ["Vedic astrology", "Numerology", "Vastu"],
    about: "An invented profile, here to show how an astrologer's card will look.",
    hours: "Mon to Sat, 11 am to 7 pm",
    tones: ["#f7d386", "#f5a8e8"],
  },
  {
    slug: "sample-energy",
    name: "Meera",
    monogram: "M",
    title: "Aura and energy practitioner",
    sample: true,
    kinds: ["aura"],
    languages: ["Hindi", "English", "Gujarati"],
    years: 8,
    specialities: ["Reiki", "Chakra balancing", "Crystals"],
    about: "An invented profile, here to show how an energy practitioner's card will look.",
    hours: "Every day, 4 pm to 9 pm",
    tones: ["#6ee7f5", "#a78bfa"],
  },
  {
    slug: "sample-meditation",
    name: "Kabir",
    monogram: "K",
    title: "Meditation teacher",
    sample: true,
    kinds: ["meditation", "guide"],
    languages: ["Hindi", "English"],
    years: 6,
    specialities: ["Guided meditation", "Mindfulness", "Breath practice"],
    about: "An invented profile, here to show how a meditation teacher's card will look.",
    hours: "Tue to Sun, 6 am to 12 noon",
    tones: ["#a78bfa", "#6ee7f5"],
  },
];

export const sessionsFor = (p: Practitioner) => sessions.filter((s) => p.kinds.includes(s.kind));

export const faqs: { q: string; a: string }[] = [
  {
    q: "Is a free Kundli the same as a session?",
    a: "The free chart shows where the planets were at your birth. In a paid session, you and Satya look at the chart together and discuss your own question. You can also choose a session that doesn’t involve a chart.",
  },
  {
    q: "Can I book an online session now?",
    a: "You can try the booking steps with sample details, including a choice of video, voice or chat for a Kundli reading. This preview doesn’t reserve a time or take payment. To ask about availability, contact Satya directly.",
  },
  {
    q: "What does a session cost, and how long is it?",
    a: `A session costs ${rupees(rates[0].price)} for ${rates[0].minutes} minutes or ${rupees(rates[1].price)} for ${rates[1].minutes} minutes.`,
  },
  {
    q: "What if I don’t know my exact time of birth?",
    a: "Choose “About right” or “I do not know it” when entering your details for a reading. The rising sign and houses depend on the time, so the free chart needs an exact time. Numerology only needs your birth date.",
  },
  {
    q: "Can a reading tell me my future?",
    a: "A birth chart, numerology, tarot, palm, face or psychic reading offers a view of your nature and of the choices in front of you. It can give you perspective for your decisions. It cannot promise what will happen, and no reading here predicts death, illness or the sex of an unborn child.",
  },
  {
    q: "How does a palm or face reading work online?",
    a: "On a video call you can show your palms or face to the practitioner. Please keep personal photos out of this booking preview.",
  },
  {
    q: "Is counselling by psychologists available?",
    a: "Not yet. If you need psychological help, please see a qualified mental-health professional. In distress, call Tele-MANAS on 14416. Satya and the practitioners here offer spiritual guidance, and do not treat psychological conditions.",
  },
  {
    q: "What is aura cleansing?",
    a: "Aura cleansing is done through the chanting of spiritual mantras, meditation and spiritual counselling. People come to it when they feel heavy or drained, and want to feel lighter and calmer.",
  },
];

export const promises: { title: string; text: string }[] = [
  { title: "A real person", text: "You speak with Satya, or with a practitioner she has personally checked." },
  { title: "A fixed price", text: "You see the price before you book. Nothing is added at payment." },
  {
    title: "Privacy",
    text: "Video and voice sessions are never recorded. Chat messages are stored securely. Only you and your practitioner can read them, unless there is a complaint, a legal order, or a fear for someone's life.",
  },
  { title: "No fear and no pressure", text: "We do not frighten people, and we do not sell gemstones, pooja or other remedies." },
  { title: "Honesty about limits", text: "We offer guidance, not guarantees." },
];
