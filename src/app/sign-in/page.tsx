import { ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { SignInForm } from "@/components/SignInForm";
import { Disc } from "@/components/sky/Disc";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pt-12 sm:px-8 lg:grid-cols-2 lg:pt-20">
      <div className="pointer-events-none mx-auto hidden w-full max-w-md lg:block" aria-hidden>
        <Disc sizes="28rem" />
      </div>

      <Reveal opening>
        <div className="edge mx-auto w-full max-w-md p-8 sm:p-10">
          <p className="eyebrow">Welcome</p>
          <h1 className="display mt-3 text-4xl font-normal text-mist-50">Sign in</h1>
          <p className="mt-3 text-sm leading-relaxed text-mist-300">
            No password to remember. We send a code to your email, and you type it here.
          </p>

          <SignInForm />

          <p className="mt-7 flex items-start gap-2 text-xs leading-relaxed text-mist-400">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
            For adults aged 18 and over. Sign-in is not connected in this preview.
          </p>
          <p className="mt-4 text-sm text-mist-300">
            Are you a practitioner?{" "}
            <Link href="/join" className="font-bold text-gold-200 underline-offset-4 hover:underline">
              Apply to join
            </Link>
          </p>
        </div>
      </Reveal>
    </div>
  );
}
