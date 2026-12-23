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

/*
 * Satya's own words. The home page, the About page and her profile all read from here,
 * so when her new introduction arrives it is changed in this one place.
 * These sentences come from her answers of 13 December 2026.
 */
export const bio = {
  // on the home page
  short:
    "Satya Bhavna has been connected with astrology and spiritual knowledge since childhood, and has about 35 years of practice and study behind her.",
  // on her profile and the About page
  intro:
    "I have been connected with astrology and spiritual knowledge since childhood. What I offer comes from about 35 years of practice and study, from my own understanding and intuition, and from listening closely to the people who come to me.",
  // on the About page
  path: "My knowledge has grown through my own journey and practical experience of life, not through a formal course.",
  help: "At Universal Aura Hub, I help people navigate relationship challenges, emotional struggles, loneliness and life’s uncertainties through empathetic conversations, spiritual insights, astrology and aura guidance.",
  // on all three
  approach:
    "My approach is not about giving ready-made answers, but helping you understand yourself, find clarity and discover your own path forward.",
  closing: "No judgment. No pretence. Just understanding, connection and guidance.",
};

// Satya is real. The other three are invented, so that the directory can be judged with several people in it.
export const practitioners: Practitioner[] = [
  {
    slug: "satya-bhavna",
    name: "Satya Bhavna",
    monogram: "SB",
    title: "Astrologer and Spiritual Guide",
    sample: false,
    kinds: ["astrologer", "guide", "aura", "meditation"],
    languages: ["Hindi", "English", "Urdu", "Sanskrit"],
    years: 35,
    specialities: ["Vedic astrology", "Aura reading", "Human Healing", "Meditation"],
    about:
      "Connected with astrology and spiritual knowledge since childhood, with about 35 years of practice and study behind her.",
    hours: "Every day, 10 am to 10 pm",
    tones: ["#f5a8e8", "#7c83ff"],
    // Her photo is left empty for now. To add it: put the file in web/public and name it here.
    // photo: "/satya.jpg",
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
    q: "Are sessions online?",
    a: "Yes. All sessions are online, by video, voice or chat, here on the website, so you can join from home.",
  },
  {
    q: "How do I book?",
    a: "Choose who you would like to speak with, pick a session and a time, and pay. Your confirmation and link arrive by email straight away.",
  },
  {
    q: "What does a session cost, and how long is it?",
    a: "A session costs ₹500 for 30 minutes or ₹1,000 for one hour. Nothing is added at payment.",
  },
  {
    q: "Can I talk openly about personal problems?",
    a: "Yes. Video and voice sessions are not recorded. Chat messages, and anything you write when you book, are stored securely, and only you and your practitioner can read them. The owner of this website can open them in three cases only: when you or your practitioner make a complaint, when the law requires it, or when there is reason to fear for someone's life. Each opening is recorded. You can ask us to delete your messages. We stop using them at once, and erase them fully when the time the law requires us to keep records has passed.",
  },
  {
    q: "Can a reading tell me my future?",
    a: "A birth chart, numerology, tarot, palm, face or psychic reading offers a view of your nature and of the choices in front of you. It can give you perspective for your decisions. It cannot promise what will happen, and no reading here predicts death, illness or the sex of an unborn child.",
  },
  {
    q: "How does a palm or face reading work online?",
    a: "On a video session you show your palms or your face to the practitioner. For a palm reading you can also send clear photos of both palms when you book. Only your practitioner sees them, and they are removed 30 days after the session.",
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
