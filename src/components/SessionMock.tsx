"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MessageCircle, Mic, PhoneOff, Video } from "lucide-react";
import { useRef } from "react";

/** A picture of the session room, standing in 3D. It settles flat as it scrolls into view. */
export function SessionMock() {
  const wrap = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [26, 4]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [-18, -8]);
  const y = useTransform(scrollYProgress, [0, 1], [70, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [10, 70]);

  return (
    <div ref={wrap} className="relative min-w-0" style={{ perspective: 1400 }}>
      <div className="absolute -inset-10 rounded-full bg-aura-indigo/20 blur-[100px]" aria-hidden />
      <motion.div
        style={reduce ? undefined : { rotateX, rotateY, y, transformStyle: "preserve-3d" }}
        className="edge relative mx-auto w-full max-w-[560px] p-3"
      >
        {/* window bar */}
        <div className="flex items-center justify-between px-3 pb-3 pt-1">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <p className="text-[0.7rem] font-semibold tracking-wide text-mist-300">Session room</p>
          <p className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-[0.68rem] font-bold text-emerald-300">24:10 left</p>
        </div>

        {/* the call */}
        <div className="relative aspect-[16/10] overflow-hidden rounded-[1.2rem] bg-gradient-to-br from-[#2a1f73] via-[#1a1450] to-[#0c0a2c]">
          <div className="absolute inset-0 opacity-60 [background:radial-gradient(60%_60%_at_30%_20%,rgba(245,168,232,0.35),transparent_70%),radial-gradient(50%_60%_at_80%_90%,rgba(110,231,245,0.25),transparent_70%)]" />
          <div className="absolute inset-0 grid place-items-center">
            <div className="relative grid h-28 w-28 place-items-center sm:h-32 sm:w-32">
              <span className="absolute inset-0 animate-breathe rounded-full bg-gradient-to-br from-aura-rose/70 to-aura-indigo/70 blur-md" />
              <span className="absolute inset-1 rounded-full bg-ink-800" />
              <span className="display relative text-4xl text-mist-50">SB</span>
            </div>
          </div>
          <p className="absolute left-3 top-3 rounded-full bg-black/35 px-3 py-1.5 text-[0.7rem] font-semibold text-white backdrop-blur">
            Kundli Reading · 30 minutes
          </p>
          <p className="absolute bottom-3 left-3 rounded-full bg-black/35 px-3 py-1.5 text-[0.7rem] font-semibold text-white backdrop-blur">
            Satya Bhavna
          </p>

          {/* your own picture, floating above the call */}
          <motion.div
            style={reduce ? undefined : { z: lift }}
            className="absolute bottom-3 right-3 grid h-14 w-20 place-items-center rounded-xl border border-white/20 bg-gradient-to-br from-[#3b2a8f] to-[#151040] shadow-2xl sm:h-24 sm:w-36"
          >
            <span className="text-xs font-semibold text-mist-200">You</span>
          </motion.div>
        </div>

        {/* controls */}
        <div className="flex items-center justify-between gap-2 px-1 pb-1 pt-3 sm:gap-3 sm:px-2">
          <div className="flex gap-0.5 rounded-full bg-white/5 p-1 text-[0.7rem] font-bold sm:gap-1">
            <span className="rounded-full bg-white/15 px-2.5 py-1.5 text-white sm:px-3">Video</span>
            <span className="px-2.5 py-1.5 text-mist-400 sm:px-3">Voice</span>
            <span className="px-2.5 py-1.5 text-mist-400 sm:px-3">Chat</span>
          </div>
          <div className="flex gap-1.5 sm:gap-2" aria-hidden>
            {[Mic, Video, MessageCircle].map((Icon, i) => (
              <span
                key={i}
                className={`h-9 w-9 place-items-center rounded-full bg-white/10 text-mist-50 ${i === 2 ? "hidden sm:grid" : "grid"}`}
              >
                <Icon className="h-4 w-4" />
              </span>
            ))}
            <span className="grid h-9 w-9 place-items-center rounded-full bg-rose-500/90 text-white">
              <PhoneOff className="h-4 w-4" />
            </span>
          </div>
        </div>

        {/* two chat messages standing off the surface */}
        <motion.div
          style={reduce ? undefined : { z: lift }}
          className="absolute -left-4 top-[38%] border border-white/15 bg-[#1d1850] shadow-2xl hidden max-w-[13rem] rounded-2xl rounded-bl-sm px-4 py-3 text-[0.78rem] leading-snug text-mist-50 sm:block xl:-left-12"
        >
          Namaste. Can you hear me well?
        </motion.div>
        <motion.div
          style={reduce ? undefined : { z: lift }}
          className="absolute -right-3 top-[58%] hidden max-w-[11rem] rounded-2xl rounded-br-sm bg-gradient-to-br from-gold-200 to-gold-400 px-4 py-3 text-[0.78rem] font-semibold leading-snug text-ink-900 shadow-2xl sm:block xl:-right-10"
        >
          Yes, clearly. Thank you.
        </motion.div>
      </motion.div>
    </div>
  );
}
