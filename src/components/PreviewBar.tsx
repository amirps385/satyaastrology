import Link from "next/link";

/** A thin strip that says this is a design preview, with doors to the two inside screens. Remove it at launch. */
export function PreviewBar() {
  return (
    <aside aria-label="Design preview" className="relative z-[60] border-b border-white/10 bg-ink-800/80 text-xs text-mist-200 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-5 py-2 sm:justify-between sm:px-8">
        <p>
          <span className="mr-2 rounded-full bg-gold-300 px-2 py-0.5 font-bold text-ink-900">Design preview</span>
          <span className="hidden sm:inline">Bookings and payments are not connected yet.</span>
        </p>
        <p className="flex items-center gap-3">
          <span className="text-mist-400">Look inside:</span>
          <Link href="/preview/session" className="-my-2 py-2 font-semibold text-gold-200 underline-offset-4 hover:underline">
            Session room
          </Link>
          <Link href="/preview/admin" className="-my-2 py-2 font-semibold text-gold-200 underline-offset-4 hover:underline">
            Admin
          </Link>
        </p>
      </div>
    </aside>
  );
}
