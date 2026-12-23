# Universal Aura Hub: website (design preview)

This folder holds the design of the whole website. It is a preview to look at and to show Satya. Sign-in, the database, payments and calls are not connected yet, so nothing is saved and no money is taken.

## What is in it

- **16 pages:** home, practitioners, a profile for each practitioner, sessions and prices, About, the five booking steps, sign-in, joining as a practitioner, contact, and four policy pages.
- **Two previews of the working screens,** linked from the strip at the top of every page: the astrologer's session room, and Satya's admin area with the rate chart.
- **The brass wheel** on the home page shows the real sky over Udaipur and turns into a kundli as you scroll. See [art/README.md](art/README.md).
- **Built with** Next.js 16, React 19, Tailwind CSS 4, Framer Motion, three.js for the 3D wheel, and astronomy-engine for the positions of the planets.

## What is real and what is invented

- Satya's name, words, contact details, sessions and prices are real. Her words are from her answers of 13 December 2026; a new introduction from her is still to come.
- Three of the four practitioners are invented and marked "Sample profile".
- Everything in the session room and the admin area is invented, and each page says so. The birth chart there is not calculated.
- The times shown as taken in the booking steps follow a fixed pattern. They are not real bookings.
- Buttons that need a server (sign-in, applying to join, the call controls, paying) say what the finished site does at that point.

## Run it on this computer

```powershell
npm install
```

```powershell
npm run dev
```

Then open http://localhost:3000.

Three checks to run before sharing a change:

```powershell
npx tsc --noEmit
```

```powershell
npm run lint
```

```powershell
npm run build
```

## Put it on Vercel

The Git repository is **this folder (`web`)**, not the folder above it. The folder above also holds Satya's answers, the plans and the reports, and those must not be uploaded. Keep the repository **private** and under a personal GitHub account: Vercel's free plan does not deploy private repositories of a GitHub organization.

Commit, publish and push with **GitHub Desktop**, signed in to the account that owns this project. Do not use `gh` or `git push` on the command line: they can be signed in to a different account.

Then open [vercel.com/new](https://vercel.com/new) in a private browser window, sign in with **the same GitHub account**, import the repository and press **Deploy**. Change no settings: the repository starts at this folder, Vercel detects Next.js by itself, and no environment variables are needed yet. After that, every push to `main` puts the new version online.

Things to know:

- **Which address to send:** the short one listed in the Vercel project under Settings > Domains, such as `project-name.vercel.app`. It comes from the project name on Vercel's import page. Everyone who has it can open the site. The longer addresses, with extra letters or an account name in them, ask the visitor to sign in to Vercel.
- The site tells search engines not to list it (`robots` in `src/app/layout.tsx`). Change that when the real site opens.
- Vercel's free Hobby plan is for personal or non-commercial use. Once the site takes payments it needs the Pro plan. The figures and their sources are in `reports/Build plan.md`, in the folder above.
- `engines` in `package.json` keeps Vercel on Node 22, the version this site was built and tested with. Without it, Vercel takes its newest one.

## Where to change things

| To change | Open |
|---|---|
| Satya's introduction, everywhere it appears | `bio` in `src/lib/content.ts` |
| The prices, the sessions, the practitioners, the questions, the notices, the contact details | `src/lib/content.ts` |
| Headings and the other text of one page | that page's file in `src/app/`, or its section in `src/components/home/` |
| Colours and the look of cards and buttons | `src/app/globals.css` |
| The fonts | "The fonts" in [art/README.md](art/README.md) |
| The brass wheel | `src/components/sky/`, and the names on it in `src/lib/zodiac.ts` |
| The words beside the wheel | `src/components/home/Hero.tsx` |
| The booking steps | `src/components/booking/BookingFlow.tsx` |
| The home page sections | `src/components/home/` |

### Adding Satya's new introduction

In `src/lib/content.ts`, find `bio` and replace the sentences between the quotation marks. The home page, the About page and her profile all read from there.

### Adding Satya's photo

Her photo is left empty for now, and her initials show in its place. When the photo is ready:

1. Put the file in `public`, for example `public/satya.jpg`. A portrait shape, taller than wide, fits best.
2. In `src/lib/content.ts`, find the line `// photo: "/satya.jpg",` in her entry and remove the two slashes.

## Rules the wording follows

- "We do not give medical advice." is on every page, with the line that sessions are spiritual practices and not a treatment.
- No session is free. The word "free" is used only for the Tele-MANAS helpline.
- Counselling by psychologists is shown as not available yet.
- A practitioner's contact details are never shown.
- Readings and spiritual sessions ask one open question before a session, and no health question.

## How the booking remembers

- The step is in the address (`/book?step=3`). The phone's Back button goes one step back.
- The choices (person, session, length, day, time) are kept with the browser's own history, so a refresh keeps them. They are not in the address, except that a link from a session card names its session.
- Birth details and the question are personal. They are kept nowhere, so a refresh clears them.

## What keeps phones quick

**The top of a page does not wait.** It is written `<Reveal opening>`. It is there with the first picture of the page, faint, and brightens by itself. A plain `<Reveal>` waits for a script, so on a slow phone the page would look empty for a second or two. Use `opening` only for the first block of a page.

**Pages arrive with their content in them.** The list of practitioners and the top of the booking page are in the page itself, before any script runs. An address with choices in it, such as `/book?step=3` or `/practitioners?kind=astrologer`, leads to something else, so there this first content stays unseen until the script knows what to show (class `plain-address-only`).

**A quick swipe shows no empty screens.** Pieces further down fade in when they come into view. On a touch screen a quick swipe is faster than the fade, so then they are simply there. Calm scrolling and laptops keep the fade. The rule is in `src/components/RevealScript.tsx`.

**The lower blocks of the home page wait until they come near.** A phone lays out a whole page at once, also the parts far below the screen, and the home page is about 13,000 pixels tall. Each waiting block has the class `when-near` and says how tall it is on a phone, for example `[--tall:1064px]`. The rule is in `src/app/globals.css`. Laptops and tablets are not affected. Older phones that do not know the rule open the page the usual way.

After a larger change to one of these blocks, measure it again:

1. Open the page in Chrome, press F12, and choose a phone 390 pixels wide.
2. Scroll down to the block, select its `<section>`, and read its height without the padding.
3. Write that height after `--tall:`. A little too small is safer than too large.

`Kinds.tsx` has a formula instead of one number, because its text needs fewer lines on a wider phone. Measure that block at 360 and at 430 pixels.

It matters most for `Kinds.tsx` and `SessionsMarquee.tsx`. They stand above "How it works", which the menu links to. With a wrong height there, that link stops in the wrong place.

## Not built yet

MongoDB, sign-in, Razorpay payments, video and voice calls, chat, email, the AI assistant, and the real birth-chart calculation. The plan for each is in `reports/Build plan.md`.
