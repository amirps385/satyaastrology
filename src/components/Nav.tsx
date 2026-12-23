"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { Brand } from "./Brand";

const links = [
  { href: "/practitioners", label: "Practitioners" },
  { href: "/services", label: "Sessions" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** A menu link counts as "here" on its own page and on the pages under it, such as one practitioner's profile. */
const isHere = (href: string, path?: string) => path === href || Boolean(path?.startsWith(`${href}/`));

function Links({ path }: { path?: string }) {
  return (
    <ul className="hidden items-center gap-1 lg:flex">
      {links.map((link) => {
        const here = isHere(link.href, path);
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={here ? "page" : undefined}
              className={`relative block rounded-full px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-white/5 hover:text-white ${
                here ? "text-gold-200" : "text-mist-200"
              }`}
            >
              {link.label}
              {here && <span className="absolute inset-x-4 bottom-1 h-0.5 rounded-full bg-gold-300" aria-hidden />}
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
      className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-white/10 bg-ink-950/95 px-5 pb-8 pt-4 backdrop-blur-xl lg:hidden"
    >
      <ul className="flex flex-col">
        {links.map((link) => {
          const here = isHere(link.href, path);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={here ? "page" : undefined}
                className={`display flex items-center justify-between border-b border-white/5 py-4 text-2xl ${here ? "text-gold-200" : "text-mist-50"}`}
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
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (value) => setSolid(value > 24));

  // While the phone menu is open, the page behind it stays still. Escape closes it, and so does turning the phone
  // or widening the window far enough for the full menu to appear.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 64rem)");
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
      className="sticky top-0 z-50"
      onClick={(event) => {
        // Any link in here leads somewhere else, so the phone menu closes with it.
        if ((event.target as HTMLElement).closest("a")) setOpen(false);
      }}
    >
      <div
        className={`transition-[background,border-color,backdrop-filter] duration-500 ${
          solid || open
            ? "border-b border-white/10 bg-ink-950/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main">
          <Brand />

          {/* The current page is only known once the address is, so the plain list stands in until then. */}
          <Suspense fallback={<Links />}>
            <LinksHere />
          </Suspense>

          <div className="hidden items-center gap-2 lg:flex">
            <Link href="/sign-in" className="rounded-full px-4 py-2.5 text-sm font-semibold text-mist-200 hover:text-white">
              Sign in
            </Link>
            <Link href="/book" className="btn btn-gold btn-sm">
              Book a session
            </Link>
          </div>

          <button
            ref={button}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 lg:hidden"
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
            className="fixed inset-0 -z-10 bg-ink-950/70 lg:hidden"
          />
        )}
        {open && <MobileMenu key="menu" />}
      </AnimatePresence>
    </header>
  );
}
