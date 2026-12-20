"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { useInView } from "./useInView";

interface MaskLinesProps {
  /** One entry per visual line. Each slides up out of its own mask. */
  lines: React.ReactNode[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  /** Delay before the first line, in ms. */
  delay?: number;
  /** Extra delay between lines, in ms. */
  stagger?: number;
}

/** Headline whose lines rise out of a clipping mask when scrolled into view. */
export default function MaskLines({
  lines,
  className,
  as: Tag = "h2",
  delay = 0,
  stagger = 110,
}: MaskLinesProps) {
  const [ref, inView] = useInView<HTMLElement>(0.25);

  return (
    <Tag ref={ref as never} className={cn(className, inView && "is-visible")}>
      {lines.map((line, i) => (
        <span
          key={i}
          className={cn("mask-line", inView && "is-visible")}
          style={{ "--reveal-delay": `${delay + i * stagger}ms` } as React.CSSProperties}
        >
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
