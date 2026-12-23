import { BadgeCheck, HeartHandshake, IndianRupee, Lock, UserCheck } from "lucide-react";
import { promises } from "@/lib/content";
import { Stagger, StaggerItem } from "../motion";
import { SectionHeading } from "../SectionHeading";

const icons = [UserCheck, IndianRupee, Lock, HeartHandshake, BadgeCheck];
const spans = ["lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3", "lg:col-span-3"];
const tints = ["text-gold-200", "text-aura-cyan", "text-aura-rose", "text-aura-violet", "text-gold-200"];

export function Promises() {
  return (
    <section className="when-near relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24 [--tall:1380px]">
      <SectionHeading eyebrow="What you can count on" title="Guidance you can trust, said plainly." />

      <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {promises.map((promise, i) => {
          const Icon = icons[i];
          return (
            <StaggerItem key={promise.title} className={spans[i]}>
              <div className="glass group relative h-full overflow-hidden rounded-[1.75rem] p-7 transition-transform duration-500 hover:-translate-y-1.5">
                <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-aura-violet/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
                <span className={`grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 ${tints[i]}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="display-sm mt-6 text-2xl font-normal text-mist-50">{promise.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist-300">{promise.text}</p>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}
