"use client";

import { useId } from "react";
import type { Sky } from "@/lib/zodiac";
import { Brass, Light } from "./Disc";
import { homeAngle, polar, tokensFor } from "./layout";
import { TokenArt, TokenPaint, UNIT } from "./TokenArt";

/** The first thing on a phone: the top of a great wheel, rising behind the words and turning slowly. */
export function RisingWheel({ sky, className = "" }: { sky?: Sky; className?: string }) {
  const paint = useId();
  return (
    <div className={`relative overflow-hidden [mask-image:linear-gradient(#000_50%,transparent_90%)] ${className}`} aria-hidden>
      <div className="absolute left-1/2 top-3 aspect-square w-[clamp(36rem,150vw,62rem)] -translate-x-1/2" style={{ perspective: 1100 }}>
        <div className="absolute inset-0 origin-top" style={{ transform: "rotateX(20deg)" }}>
          <div className="wheel-settle absolute inset-0" style={{ transform: `rotate(${sky ? -homeAngle(sky) : 0}deg)` }}>
            <div className="wheel-turn absolute inset-0">
              <Brass sizes="(min-width: 40rem) 40rem, 20rem" eager />
              {sky && (
                <svg viewBox={`${-UNIT} ${-UNIT} ${UNIT * 2} ${UNIT * 2}`} className="fade-up absolute inset-0 h-full w-full">
                  <TokenPaint id={paint} />
                  {tokensFor(sky).map((token) => {
                    const place = polar(token.onWheel.angle, token.onWheel.radius);
                    return (
                      <g key={token.id} transform={`translate(${place.x * UNIT} ${-place.y * UNIT}) rotate(${homeAngle(sky)})`}>
                        <g className="wheel-turn-back">
                          <TokenArt planet={token.id} paint={paint} />
                        </g>
                      </g>
                    );
                  })}
                </svg>
              )}
            </div>
          </div>
          <Light eager />
        </div>
      </div>
    </div>
  );
}
