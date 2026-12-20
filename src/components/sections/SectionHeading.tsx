"use client";

import React from "react";
import Reveal from "../motion/Reveal";
import MaskLines from "../motion/MaskLines";

interface SectionHeadingProps {
  /** Chapter number, e.g. "01". */
  index: string;
  /** Small mono label above the headline. */
  kicker: string;
  /** Headline, one entry per line. Wrap accent words in <em>. */
  lines: React.ReactNode[];
  intro?: React.ReactNode;
}

/**
 * Chapter opener: mono "01 ─── About" label, a big tight headline that rises
 * out of a mask, and an optional intro paragraph. Picks up its colour from the
 * parent section's --ch variable.
 */
export default function SectionHeading({
  index,
  kicker,
  lines,
  intro,
}: SectionHeadingProps) {
  return (
    <header>
      <Reveal>
        <div className="flex items-center gap-4">
          <span className="label-accent tabular-nums">{index}</span>
          <span className="h-px w-14 bg-[var(--ch)] opacity-60" />
          <span className="label">{kicker}</span>
        </div>
      </Reveal>

      <MaskLines
        lines={lines}
        className="display mt-7 text-[clamp(2.6rem,7.4vw,6.2rem)] [&_em]:accent-serif"
        delay={80}
      />

      {intro && (
        <Reveal delay={260}>
          <p className="mt-8 max-w-2xl text-[17px] leading-[1.65] text-[#efe9dd]/65 sm:text-lg">
            {intro}
          </p>
        </Reveal>
      )}
    </header>
  );
}
