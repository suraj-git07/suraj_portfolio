"use client";

import Link from "next/link";
import React, { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import Reveal from "../motion/Reveal";
import MaskLines from "../motion/MaskLines";
import {
  EMAIL,
  GITHUB_URL,
  LEETCODE_URL,
  LINKEDIN_URL,
  RESUME_URL,
  TWITTER_URL,
} from "@/lib/site";

const links = [
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "GitHub", href: GITHUB_URL },
  { label: "Résumé", href: RESUME_URL },
  { label: "LeetCode", href: LEETCODE_URL },
  { label: "X / Twitter", href: TWITTER_URL },
];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section
      id="connect"
      className="section py-28 sm:py-40"
      style={{ "--ch": "#FF5A1F" } as React.CSSProperties}
    >
      <Reveal>
        <div className="flex items-center gap-4">
          <span className="label-accent tabular-nums">07</span>
          <span className="h-px w-14 bg-[var(--ch)] opacity-60" />
          <span className="label">Contact</span>
        </div>
      </Reveal>

      <MaskLines
        className="display mt-7 text-[clamp(3rem,10vw,9rem)] [&_em]:accent-serif"
        lines={[
          "Let’s build",
          <>
            something <em>good.</em>
          </>,
        ]}
      />

      <Reveal delay={260}>
        <p className="mt-9 max-w-xl text-[17px] leading-[1.65] text-[#efe9dd]/65 sm:text-lg">
          I&apos;m open to Data Engineering roles — pipelines, data quality,
          and AI-driven data operations. The fastest way to reach me is email.
        </p>
      </Reveal>

      <Reveal delay={340}>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button type="button" onClick={copy} className="btn btn-solid">
            {copied ? (
              <>
                <Check className="h-4 w-4" /> Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" /> {EMAIL}
              </>
            )}
          </button>
          <Link href={`mailto:${EMAIL}`} className="btn btn-ghost">
            Write an email
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>

      <div className="mt-20 sm:mt-28">
        {links.map((l, i) => (
          <Reveal key={l.label} delay={i * 50}>
            <Link
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between border-t border-[#efe9dd]/10 py-5 transition-colors hover:border-[var(--ch)]"
            >
              <span className="display text-[clamp(1.6rem,4vw,3rem)] transition-all duration-500 group-hover:translate-x-3 group-hover:text-[var(--ch)]">
                {l.label}
              </span>
              <ArrowUpRight className="h-6 w-6 text-[#efe9dd]/40 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--ch)]" />
            </Link>
          </Reveal>
        ))}
        <div className="border-t border-[#efe9dd]/10" />
      </div>
    </section>
  );
}
