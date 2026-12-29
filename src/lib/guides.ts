export type Guide = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  readTime: string;
  session: string;
  sections: { heading: string; paragraphs: string[] }[];
  prompt: string;
  alsoRead: string;
};

// The home page and the guides index both feature the first three stories.
export const guides: Guide[] = [
  {
    slug: "kundli-without-birth-time",
    title: "Can I read my Kundli without a birth time?",
    category: "Vedic astrology",
    summary: "What an astrologer can still explore, which details depend on the clock and how to book with an estimate.",
    image: "/editorial/chart.webp",
    readTime: "2 min read",
    session: "kundli-reading",
    sections: [
      {
        heading: "Yes, with a few limits",
        paragraphs: [
          "“Just before breakfast” may be the clearest memory anyone in your family has of the morning you were born. You can still bring that to an astrologer. The important part is to keep the uncertainty visible.",
          "A Kundli is a chart of the sky for the date, place and time of your birth. With the date and place, an astrologer can look for planetary placements that stayed the same across the day. If a planet changed signs that day, both possibilities deserve a mention.",
        ],
      },
      {
        heading: "Where the hour matters",
        paragraphs: [
          "The ascendant, also called the Lagna, is the sign rising on the eastern horizon at the moment of birth. It shifts through the day. Without a reliable time, the ascendant and the houses built around it are uncertain. Be wary of readings that promise an exact date for a life event.",
          "If your family remembers a window of a few hours, ask which parts of the interpretation would change between the earliest and latest possible times.",
        ],
      },
      {
        heading: "What to put on the booking form",
        paragraphs: [
          "Check a hospital record or family diary if you have one. Write down where the time came from. A handwritten entry made on the day and a relative’s later recollection may differ.",
          "Choose “About right” for an estimate such as 7.30 am. If all you know is “morning”, select “I do not know it” and leave the time blank. Give your place of birth, even if you moved away as a child. You can explain the family story when the session begins.",
        ],
      },
    ],
    prompt: "Which parts of my chart would you read the same way if I had been born several hours later?",
    alsoRead: "beyond-kundli-matching",
  },
  {
    slug: "first-five-minutes-of-meditation",
    title: "Your first five minutes of meditation",
    category: "Meditation",
    summary: "Try a simple listening practice at home. A chair, a few minutes and the sounds around you are enough.",
    image: "/editorial/lotus.webp",
    readTime: "2 min read",
    session: "meditation-mindfulness",
    sections: [
      {
        heading: "First minute · Settle into your seat",
        paragraphs: [
          "Choose a spot where you can sit comfortably. A chair at the kitchen table works well. Read through these steps, then set a gentle timer for five minutes and place your phone face down. The timings are loose, so you can leave the clock alone.",
          "Let your hands rest. Feel where the chair supports you. Leave your eyes open and rest your gaze on a patch of light or the edge of a table, or close them if you prefer.",
        ],
      },
      {
        heading: "Next three minutes · Listen",
        paragraphs: [
          "Pick one sound close by. It might be the hum of a fan or a clock ticking. Follow the sound for a few moments. Does it stay steady? Can you hear the small spaces between one beat and the next?",
          "Soon you may find yourself planning dinner or replaying a conversation. When you notice, say “thinking” quietly to yourself, then listen again. Each time you come back to the sound, you are doing the practice.",
          "If the sound stops, listen for what takes its place. If listening feels uncomfortable, turn your attention to the contact between your feet and the floor. You can pause or finish whenever you like.",
        ],
      },
      {
        heading: "Last minute · Widen your attention",
        paragraphs: [
          "Let the other sounds in the room come into focus. Notice your seat again. When the timer rings, look around before you reach for your phone.",
          "If you want to repeat the practice tomorrow, choose a familiar cue, such as putting down your morning cup of tea. Even one minute of listening counts.",
        ],
      },
    ],
    prompt: "Which sound was easiest to return to when my attention wandered?",
    alsoRead: "aura-cleansing-session",
  },
  {
    slug: "beyond-kundli-matching",
    title: "Three conversations beyond Kundli matching",
    category: "Relationships",
    summary: "Explore what a shared home, family commitments and a difficult day might look like for the two of you.",
    image: "/editorial/match.webp",
    readTime: "2 min read",
    session: "marriage-compatibility",
    sections: [
      {
        heading: "What would an ordinary Tuesday look like?",
        paragraphs: [
          "Kundli matching brings two birth charts into one reading. A question it leaves to the two of you is how you want to live together. Take ten minutes each to describe a weekday, from the first alarm to the last light going off.",
          "Who leaves early? Who makes dinner, orders groceries or notices that the gas cylinder needs replacing? Circle one task you both expected the other person to handle. Talk about how you might share it during a busy week.",
        ],
      },
      {
        heading: "What do our families count on us for?",
        paragraphs: [
          "Make a list separately before you compare notes. Include visits, regular expenses, caring for relatives and time you want to spend alone as a couple. Give each other space to explain why a particular commitment matters.",
          "Now imagine both families invite you over for the same festival. How would you decide where to go? Who would make the calls? A specific example gives you something to work through together.",
        ],
      },
      {
        heading: "How do we come back after a disagreement?",
        paragraphs: [
          "Think about a small disagreement you have already had. One of you may want to talk straight away while the other needs a walk first. Agree on words either of you could use to ask for a pause and a time to return.",
          "If you choose a joint reading, ask permission before sharing your partner’s birth details. Bring one question you both want to explore. Whatever the matching score, each of you gets to decide whether the relationship is right for you.",
        ],
      },
    ],
    prompt: "What have we each assumed will stay the same after marriage, and have we told each other?",
    alsoRead: "kundli-without-birth-time",
  },
  {
    slug: "career-reading-questions",
    title: "How to prepare for a career reading",
    category: "Career",
    summary: "Turn a question about leaving a job into two real options, a useful conversation and a small experiment.",
    image: "/editorial/chart.webp",
    readTime: "2 min read",
    session: "career-job-guidance",
    sections: [
      {
        heading: "Name the decision in front of you",
        paragraphs: [
          "“Will I be successful?” is a hard question to use on Monday morning. Try finishing this sentence instead. “By the end of this month, I need to decide whether to…”",
          "Imagine you have been offered a team lead role in another city. Your current job keeps you close to family and gives you time for the design work you love. The new role offers a chance to manage people. Write down what you would gain and what you would miss in each case.",
        ],
      },
      {
        heading: "Bring an example from a good week",
        paragraphs: [
          "Pick a working day you would happily repeat. What were you actually doing? Perhaps you spent an hour helping a new colleague solve a problem. Perhaps the best part was uninterrupted time to draw.",
          "Take that example into the session. If an astrologer sees a theme of leadership in your chart, ask how it could show up in both jobs. Mentoring a junior designer in your current role might appeal to you more than managing a department.",
        ],
      },
      {
        heading: "Find one thing you can test",
        paragraphs: [
          "Mark the parts of your notes that are still guesses. If you pictured the new job as a week full of meetings, ask the hiring manager to walk you through a typical Wednesday. If you want to try mentoring, offer to lead a short workshop at work.",
          "Use the reading to explore your priorities. Check the written offer, hours and relocation arrangements directly with the employer before you decide.",
        ],
      },
    ],
    prompt: "Which part of the new role would I still want if the job title stayed the same?",
    alsoRead: "first-five-minutes-of-meditation",
  },
  {
    slug: "aura-cleansing-session",
    title: "What happens in an aura cleansing session?",
    category: "Aura & energy",
    summary: "Learn what a guided practice can involve and how to choose the parts you feel comfortable trying.",
    image: "/editorial/lotus.webp",
    readTime: "2 min read",
    session: "aura-cleansing",
    sections: [
      {
        heading: "Start with a moment from your day",
        paragraphs: [
          "You finish work, close your laptop and sit down to eat. Halfway through dinner, you are still composing a reply to the last email. If you want a ritual to mark the end of work, that small moment is enough to bring to a session.",
          "In some spiritual traditions, people use the word “aura” for the energy they picture around a person. You can ask the practitioner what that word means to them and how it shapes the practice they offer.",
        ],
      },
      {
        heading: "Choose how you take part",
        paragraphs: [
          "An online session might include a short meditation, a visualisation or repeating a mantra. Ask the practitioner to describe the exercise before you start. If a mantra is unfamiliar, you can ask for its meaning and listen once before deciding whether to join in.",
          "Some people find it easy to imagine a colour or a light. Others prefer to listen to the practitioner’s voice. Keeping your eyes open, asking for silence or skipping a step are all options. You can stop at any point.",
        ],
      },
      {
        heading: "Take one small ritual home",
        paragraphs: [
          "For the end of a working day, try writing down the first task for tomorrow. Put the page away, close the laptop and sit quietly for a moment. Choose a few words to mark the transition, such as “Work is finished for today.”",
          "After a few evenings, decide which part of the ritual you would like to keep. A vivid image or a particular sensation is never required.",
        ],
      },
    ],
    prompt: "When I step away from work, what would I like to give my attention to first?",
    alsoRead: "first-five-minutes-of-meditation",
  },
  {
    slug: "numerology-birth-date",
    title: "A first look at your number in numerology",
    category: "Numerology",
    summary: "Follow a birth date calculation on paper, then try a journal exercise with the number you get.",
    image: "/editorial/chart.webp",
    readTime: "2 min read",
    session: "numerology",
    sections: [
      {
        heading: "Try one way of adding the digits",
        paragraphs: [
          "For this exercise, take the day, month and full year of a birth date. Add every digit together. If the result has two or more digits, add those digits together again. Keep going until you have a single number.",
          "For example, write 14 August 1992 as 14 08 1992. Adding the digits gives 1 + 4 + 0 + 8 + 1 + 9 + 9 + 2 = 34. Add 3 + 4 and you get 7.",
          "Methods vary. Some readers keep numbers such as 11 and 22 intact. If you get a different result in a session, ask the reader to show you each step and explain where they stop.",
        ],
      },
      {
        heading: "Use the result as a writing prompt",
        paragraphs: [
          "Try these words for a journal entry. For 1, think about initiative. For 2, consider partnership. For 3, expression. For 4, routine. For 5, change. For 6, responsibility. For 7, curiosity. For 8, ambition. For 9, generosity.",
          "Take our example of 7. Write about a time you followed your curiosity this week. Maybe a conversation about a recipe led you to call an aunt and learn how she makes it. What did you enjoy about that exchange?",
        ],
      },
      {
        heading: "Leave room for a different story",
        paragraphs: [
          "Now choose a second word that seems unlike you. Find a moment when that word fitted you too. The point of the exercise is to notice a pattern you can explore, and you are free to set aside any interpretation that feels wrong.",
        ],
      },
    ],
    prompt: "Which story from my week surprised me most when I wrote it down?",
    alsoRead: "career-reading-questions",
  },
];
