"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleUserRound, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { Brand } from "./Brand";

const links = [
  { href: "/services", label: "Sessions" },
  { href: "/practitioners", label: "Practitioners" },
  { href: "/kundli", label: "Free Kundli" },
  { href: "/today", label: "Today’s sky" },
  { href: "/tools", label: "Tools" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
];
const mobileLinks = [...links, { href: "/#how-it-works", label: "How it works" }, { href: "/contact", label: "Contact" }];

/** A menu link counts as "here" on its own page and on the pages under it, such as one practitioner's profile. */
const isHere = (href: string, path?: string) => path === href || Boolean(path?.startsWith(`${href}/`));

function Links({ path }: { path?: string }) {
  return (
    <ul className="hidden items-center whitespace-nowrap min-[72rem]:flex">
      {links.map((link) => {
        const here = isHere(link.href, path);
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={here ? "page" : undefined}
              className={`relative block rounded-full px-2 xl:px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-[#f8ebe4] hover:text-[#822344] ${
                here ? "text-[#822344]" : "text-[#3e2c33]"
              }`}
            >
              {link.label}
              {here && <span className="absolute inset-x-4 bottom-1 h-0.5 rounded-full bg-[#b87930]" aria-hidden />}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function LinksHere() {
  return <Links path={usePathname()} />;
}

function MobileMenu() {
  const path = usePathname();
  return (
    <motion.div
      id="mobile-menu"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2 }}
      className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-white/10 bg-ink-950/95 px-5 pb-8 pt-4 backdrop-blur-xl min-[72rem]:hidden"
    >
      <ul className="flex flex-col">
        {mobileLinks.map((link) => {
          const here = isHere(link.href, path);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={here ? "page" : undefined}
                className={`display-sm flex items-center justify-between border-b border-white/5 py-3 text-xl ${here ? "text-gold-200" : "text-mist-50"}`}
              >
                {link.label}
                {here && <span className="h-2 w-2 rounded-full bg-gold-300" aria-hidden />}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <Link href="/sign-in" className="btn btn-ghost">
          Sign in
        </Link>
        <Link href="/book" className="btn btn-gold">
          Book a session
        </Link>
      </div>
    </motion.div>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  // While the phone menu is open, the page behind it stays still. Escape closes it, and so does turning the phone
  // or widening the window far enough for the full menu to appear.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 72rem)");
    const onWide = () => wide.matches && setOpen(false);
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = before;
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header
      className="site-header sticky top-0 z-50"
      onClick={(event) => {
        // Any link in here leads somewhere else, so the phone menu closes with it.
        if ((event.target as HTMLElement).closest("a")) setOpen(false);
      }}
    >
      <div className="border-b border-[#e9d9c9] bg-[#fffaf3] text-[#331e28]">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8" aria-label="Main">
          <Brand className="text-[#621b37] [&>svg]:text-[#ad6c27]" />

          {/* The current page is only known once the address is, so the plain list stands in until then. */}
          <Suspense fallback={<Links />}>
            <LinksHere />
          </Suspense>

          <div className="hidden items-center gap-2 whitespace-nowrap min-[72rem]:flex">
            <Link href="/sign-in" className="flex items-center gap-2 rounded-full px-2 xl:px-4 py-2.5 text-sm font-semibold hover:text-[#822344]">
              <CircleUserRound size={18} aria-hidden />
              Sign in
            </Link>
            <Link href="/book" className="rounded-full bg-[#822344] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#66142f]">
              Book a session
            </Link>
          </div>

          <button
            ref={button}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-[#ddc7bb] text-[#822344] min-[72rem]:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="shade"
            aria-hidden
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 -z-10 bg-ink-950/70 min-[72rem]:hidden"
          />
        )}
        {open && <MobileMenu key="menu" />}
      </AnimatePresence>
    </header>
  );
}
