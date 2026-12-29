import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PreviewBar } from "@/components/PreviewBar";
import { RevealScript } from "@/components/RevealScript";
import { Sky } from "@/components/Sky";
import "./globals.css";

/*
 * Headings are set in Fraunces and text in Manrope. These files hold only what the site uses, because every font file
 * that arrives makes a phone lay out the whole page again. A new weight or an unusual letter has to be added to them
 * first: see "The fonts" in art/README.md.
 */
const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces-large.woff2", weight: "300 400", style: "normal" },
    { path: "./fonts/fraunces-large-italic.woff2", weight: "300 400", style: "italic" },
  ],
  variable: "--font-fraunces",
  adjustFontFallback: "Times New Roman",
  display: "swap",
});

const frauncesSmall = localFont({
  src: "./fonts/fraunces-small.woff2",
  weight: "400 500",
  variable: "--font-fraunces-small",
  adjustFontFallback: "Times New Roman",
  display: "swap",
});

const manrope = localFont({
  src: "./fonts/manrope.woff2",
  weight: "400 800",
  variable: "--font-manrope",
  adjustFontFallback: "Arial",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Satya Bhavna · Vedic astrology and spiritual guidance | Universal Aura Hub",
    template: "%s · Universal Aura Hub",
  },
  description:
    "Explore your Kundli with Satya Bhavna in a private online session. Discover your Moon sign, try numerology and see the sky over Udaipur today.",
  // The preview should not appear in search results. Remove this line at launch.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#fffaf3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${frauncesSmall.variable} ${manrope.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-screen overflow-x-hidden">
        <a href="#content" className="skip-link">
          Skip to the content
        </a>
        <RevealScript />
        <Sky />
        <Nav />
        {/* Anything that sticks out at the sides (a glow, a step sliding in) is cut here. Otherwise a phone makes the whole page wider. */}
        <main id="content" tabIndex={-1} className="overflow-x-clip outline-none">
          {children}
        </main>
        <PreviewBar />
        <Footer />
      </body>
    </html>
  );
}
