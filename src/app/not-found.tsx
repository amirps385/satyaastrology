import Link from "next/link";
import { Disc } from "@/components/sky/Disc";

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-3xl place-items-center px-5 pt-16 text-center sm:px-8">
      <div className="w-56" aria-hidden>
        <Disc sizes="16rem" />
      </div>
      <p className="eyebrow mt-4">Page not found</p>
      <h1 className="display mt-4 text-[clamp(2.2rem,5vw,3.6rem)] font-normal text-mist-50">This page is not here.</h1>
      <p className="mt-4 text-mist-300">The address may be wrong, or the page may have moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-gold">
          Go to the home page
        </Link>
        <Link href="/practitioners" className="btn btn-ghost">
          Find a practitioner
        </Link>
      </div>
    </div>
  );
}
