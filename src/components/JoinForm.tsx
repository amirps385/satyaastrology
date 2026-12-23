"use client";

import { useState } from "react";
import { kinds } from "@/lib/content";
import { PreviewNote } from "./SignInForm";

/** The application form for practitioners. It checks what is typed, but sends nothing in this preview. */
export function JoinForm() {
  const [note, setNote] = useState("");
  return (
    <form
      className="edge p-7 sm:p-8"
      onChange={() => setNote("")}
      onSubmit={(event) => {
        event.preventDefault();
        setNote("In the finished site, this goes to Satya, and you get an email to say it arrived. Nothing was sent.");
      }}
    >
      <h2 className="display text-3xl font-normal text-mist-50">Apply to join</h2>
      <p className="mt-2 text-sm text-mist-300">Satya reads every application herself.</p>
      <div className="mt-6 space-y-4">
        <label className="block text-sm font-semibold text-mist-200">
          Your name
          <input type="text" required className="field mt-2" autoComplete="name" />
        </label>
        <label className="block text-sm font-semibold text-mist-200">
          Email
          <input type="email" required className="field mt-2" autoComplete="email" />
        </label>
        <label className="block text-sm font-semibold text-mist-200">
          What do you practise?
          <select required className="field mt-2" defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {kinds.map((kind) => (
              <option key={kind.id} value={kind.id}>
                {kind.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold text-mist-200">
          Years of practice, and who taught you
          <textarea rows={3} className="field mt-2 resize-none" />
        </label>
      </div>
      <button type="submit" className="btn btn-gold mt-6 w-full">
        Send my application
      </button>
      <PreviewNote text={note} className="mt-4" />
      <p className="mt-4 text-xs leading-relaxed text-mist-400">
        This form does not send anything in the preview. Counselling by psychologists has a separate process, and is not open
        yet.
      </p>
    </form>
  );
}
