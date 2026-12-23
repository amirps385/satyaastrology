"use client";

import { Mail } from "lucide-react";
import { useState } from "react";

/** The sign-in form. Nothing is connected yet, so each button says what the finished site does at that point. */
export function SignInForm() {
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");

  return (
    <>
      <form
        className="mt-8 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          setNote(`In the finished site, a six-digit code goes to ${email} now, and you type it here. Nothing was sent.`);
        }}
      >
        <label className="block text-sm font-semibold text-mist-200">
          Your email
          <span className="relative mt-2 block">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist-400" />
            <input
              type="email"
              required
              className="field pl-11"
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setNote("");
              }}
            />
          </span>
        </label>
        <button type="submit" className="btn btn-gold w-full">
          Send me a code
        </button>
      </form>

      <div className="my-6 flex items-center gap-4 text-xs text-mist-400">
        <span className="hairline flex-1" />
        or
        <span className="hairline flex-1" />
      </div>

      <button
        type="button"
        className="btn btn-ghost w-full"
        onClick={() => setNote("In the finished site, Google’s own sign-in window opens here.")}
      >
        Continue with Google
      </button>

      <PreviewNote text={note} />
    </>
  );
}

/** Says, on the page and to a screen reader, what a button would do once the site is connected. */
export function PreviewNote({ text, className = "mt-5" }: { text: string; className?: string }) {
  return (
    <div role="status">
      {text && (
        <p className={`rounded-2xl border border-gold-300/30 bg-gold-300/10 px-4 py-3 text-sm leading-relaxed text-gold-100 ${className}`}>
          {text}
        </p>
      )}
    </div>
  );
}
