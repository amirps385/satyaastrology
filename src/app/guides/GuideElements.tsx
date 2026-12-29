import Image from "next/image";
import type { Guide } from "@/lib/guides";

export function GuideMeta({ guide }: { guide: Guide }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="eyebrow tracking-[0.15em]">{guide.category}</span>
      <span aria-hidden className="h-px w-5 bg-gold-300/50" />
      <span className="text-xs text-mist-300">{guide.readTime}</span>
    </p>
  );
}

export function GuideImage({ guide, sizes, eager }: { guide: Guide; sizes: string; eager?: boolean }) {
  return (
    <div className="relative aspect-3/2 overflow-hidden rounded-2xl bg-ink-800 ring-1 ring-gold-200/15">
      <Image
        src={guide.image}
        alt=""
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
      />
    </div>
  );
}
