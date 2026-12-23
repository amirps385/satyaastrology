"use client";

import { motion, useMotionValue, useTransform, type MotionValue } from "framer-motion";
import { useId } from "react";
import { signOf, type Sky } from "@/lib/zodiac";
import { Brass, Light } from "./Disc";
import { homeAngle, houses, lines, polar, stage, tokensFor, type Token } from "./layout";
import { TokenArt, TokenPaint, UNIT } from "./TokenArt";

/*
 * The wheel without 3D code, for phones and for any computer that cannot draw 3D. It is made of two pictures and
 * a drawing, and it follows the same two numbers as the 3D wheel: "face" turns it towards you, and "chart" makes
 * the chart and moves the planets into it.
 */
export function LightWheel({
  sky,
  face,
  chart,
  sizes,
  near = 1.1,
  planets = true,
  eager,
}: {
  sky?: Sky;
  face: MotionValue<number>;
  chart: MotionValue<number>;
  sizes: string;
  /** How much larger the wheel is when the chart is finished. */
  near?: number;
  /** Off while the 3D wheel is on its way, because the planets arrive with that one. */
  planets?: boolean;
  eager?: boolean;
}) {
  const paint = useId();
  const home = sky ? homeAngle(sky) : 0;
  const rotateX = useTransform(face, (f) => 31 * (1 - f));
  const rotateY = useTransform(face, (f) => 24 * (1 - f));
  const scale = useTransform(chart, (c) => 1 + (near - 1) * stage(c, 0, 0.9));
  const angle = useTransform(face, (f) => home + 24 * (1 - f));
  const aside = useTransform(face, (f) => -24 * (1 - f));
  const aura = useTransform(chart, (c) => 1 - stage(c, 0, 0.45));
  const quiet = useTransform(chart, (c) => stage(c, 0.1, 0.8) * 0.42);

  return (
    <div className="absolute inset-0" style={{ perspective: 1800 }} aria-hidden>
      <motion.div style={{ rotateX, rotateY, scale }} className="absolute inset-0">
        <div className="absolute -inset-[30%] rounded-full bg-[radial-gradient(closest-side,rgba(134,98,255,0.42)_38%,rgba(120,70,220,0.16)_66%,transparent)]" />
        <div className="wheel-settle absolute inset-0" style={{ transform: `rotate(${-home}deg)` }}>
          <motion.div style={{ rotate: aside }} className="absolute inset-0">
            <Brass sizes={sizes} eager={eager} />
          </motion.div>
        </div>
        <Light eager={eager} />
        {/* the dial grows quiet, so that the chart can be read */}
        <motion.div style={{ opacity: quiet }} className="absolute inset-[13%] rounded-full bg-[radial-gradient(closest-side,#0b0634_55%,rgba(11,6,52,0.5)_92%,transparent)]" />
        <svg viewBox={`${-UNIT} ${-UNIT} ${UNIT * 2} ${UNIT * 2}`} className="absolute inset-0 h-full w-full overflow-visible">
          <TokenPaint id={paint} />
          <linearGradient id={`${paint}-rod`} gradientUnits="userSpaceOnUse" x1={-UNIT / 2} y1={-UNIT / 2} x2={UNIT / 2} y2={UNIT / 2}>
            <stop offset="0" stopColor="#ffeab8" />
            <stop offset="0.5" stopColor="#e2aa55" />
            <stop offset="1" stopColor="#c98a3a" />
          </linearGradient>
          <g fill="none" stroke={`url(#${paint}-rod)`} strokeWidth="6" strokeLinecap="round">
            {lines.map(([a, b], i) => (
              <Rod key={i} chart={chart} d={`M${a.x * UNIT} ${-a.y * UNIT}L${b.x * UNIT} ${-b.y * UNIT}`} from={i < 4 ? i * 0.07 : i < 6 ? 0.26 + (i - 4) * 0.05 : 0.36 + (i - 6) * 0.05} />
            ))}
          </g>
          {sky && houses.map(({ number }, i) => <HouseNumber key={i} chart={chart} sign={((signOf(sky.ascendant) + i) % 12) + 1} x={number.x * UNIT} y={-number.y * UNIT} from={0.62 + i * 0.018} />)}
          {sky && planets && tokensFor(sky).map((token, i) => <Planet key={token.id} token={token} index={i} chart={chart} angle={angle} paint={paint} />)}
        </svg>
      </motion.div>
      {/* the ball of light stands in front of the leaning wheel, so that it is always round */}
      <motion.span style={{ opacity: aura, scale: aura }} className="orb orb-lit absolute left-[42.5%] top-[42.5%] w-[15%]" />
    </div>
  );
}

function Rod({ chart, d, from }: { chart: MotionValue<number>; d: string; from: number }) {
  const pathLength = useTransform(chart, (c) => stage(c, from, from + 0.34));
  const opacity = useTransform(pathLength, (length) => (length > 0.001 ? 1 : 0));
  return <motion.path d={d} style={{ pathLength, opacity }} />;
}

function HouseNumber({ chart, sign, x, y, from }: { chart: MotionValue<number>; sign: number; x: number; y: number; from: number }) {
  const opacity = useTransform(chart, (c) => stage(c, from, from + 0.16));
  return (
    <motion.text style={{ opacity }} x={x} y={y + 9} textAnchor="middle" fontSize="27" fontWeight="700" fill="#ffe9bd">
      {sign}
    </motion.text>
  );
}

function Planet({ token, index, chart, angle, paint }: { token: Token; index: number; chart: MotionValue<number>; angle: MotionValue<number>; paint: string }) {
  const arrived = useMotionValue(0);
  const move = useTransform(chart, (c) => stage(c, 0.3 + index * 0.03, 0.72 + index * 0.03));
  const x = useTransform([move, angle], ([m, a]: number[]) => {
    const from = polar(token.onWheel.angle + a, token.onWheel.radius).x;
    return (from + (token.inChart.x - from) * m) * UNIT;
  });
  const y = useTransform([move, angle], ([m, a]: number[]) => {
    const from = polar(token.onWheel.angle + a, token.onWheel.radius).y;
    return -(from + (token.inChart.y - from) * m) * UNIT;
  });
  const size = useTransform(move, (m) => 1 + (token.size - 1) * m);
  return (
    <motion.g style={{ x, y }}>
      <motion.g style={{ opacity: arrived }} initial={false} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 1.1 + index * 0.07 }}>
        <motion.g style={{ scale: size }}>
          <TokenArt planet={token.id} paint={paint} />
        </motion.g>
      </motion.g>
    </motion.g>
  );
}
